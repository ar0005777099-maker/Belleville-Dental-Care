/* main script */

document.addEventListener('DOMContentLoaded', () => {

  loadCards('json/products.json', 'productsGrid', true);
  loadCards('json/professional-education.json', 'peGrid', false);

  initVisitorCount();
  initDateTime();
  initGeolocation();

  initRouter();
  initMobileMenu();
  initContactFormValidation();
});


/* section 1: marquee, date, location & counter */

// function 1: visitor count (uses localstorage)
function initVisitorCount() {
  let count = localStorage.getItem("visits");

  if (count == null) {
    count = 0;
  }
  count++;

  localStorage.setItem("visits", count);
  document.getElementById("visits").innerHTML = count;
} // end initVisitorCount


// function 2: date and time (updates the marquee every second)
function initDateTime() {
  function updateTime() {
    let now = new Date().toLocaleString();
    document.getElementById("datetime").innerHTML = now;
  }

  updateTime();
  setInterval(updateTime, 1000);
} // end initDateTime


// function 3: geolocation (fetches address from openstreetmap)
function initGeolocation() {
  navigator.geolocation.getCurrentPosition(function (pos) {
    let lati = pos.coords.latitude;
    let long = pos.coords.longitude;

    fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lati}&lon=${long}`)
      .then(response => response.json())
      .then(data => {
        document.getElementById("location").innerHTML = data.display_name;
      });

  }, function () {
    document.getElementById("location").innerHTML = "Location permission not granted";
  });
} // end initGeolocation


/* section 2: spa router & navigation */

// function 4: router (listens for clicks and changes the url hash)
function initRouter() {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const hash = link.getAttribute('href').slice(1);
    const validSections = ['home', 'professional-education', 'patient-education', 'research', 'products', 'gallery', 'queries', 'about', 'contact', 'sitemap'];

    if (!validSections.includes(hash)) return;

    e.preventDefault();

    document.getElementById('navMenu').classList.remove('open');
    document.getElementById('navToggle').classList.remove('open');

    if (window.location.hash !== '#' + hash) {
      history.pushState(null, '', '#' + hash);
    }

    showSection(hash);
  });

  window.addEventListener('popstate', () => {
    const hash = window.location.hash.replace('#', '') || 'home';
    showSection(hash);
  });

  const initialHash = window.location.hash.replace('#', '') || 'home';
  showSection(initialHash);
} // end initRouter


// function 5: show section (hides all pages, shows the selected one)
function showSection(sectionId) {
  document.querySelectorAll('.page').forEach((page) => {
    page.classList.remove('active');
  });

  const target = document.getElementById(sectionId);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-link').forEach((link) => {
    const href = link.getAttribute('href').replace('#', '');
    link.classList.toggle('active', href === sectionId);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
} // end showSection


// function 6: hamburger toggle (opens/closes mobile menu)
function initMobileMenu() {
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
} // end initMobileMenu


/* section 3: dynamic content (cards, filters, modals) */

// function 7: load cards (fetches json and creates html cards)
function loadCards(jsonFile, containerId, isProduct) {
  fetch(jsonFile)
    .then(function (response) { return response.json(); })
    .then(function (data) {
      let container = document.getElementById(containerId);
      let htmlContent = "";

      data.forEach(function (item) {
        let cardContent = "";

        if (isProduct) {
          let starsHTML = "";
          for (let i = 1; i <= 5; i++) {
            starsHTML += `<span class="star" onclick="rateProduct(this, ${i})">★</span>`;
          }

          cardContent = `
            <article class="service-card" data-category="${item.category}">
              <div class="card-img-wrap">
                <img src="${item.img}" alt="${item.name}">
              </div>
              <div class="card-content">
                <span class="product-tag">${item.category}</span>
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
                <div class="product-rating">
                  ${starsHTML} 
                  <span class="rating-number">${item.rating}</span>
                </div>
                <span class="card-price">Rs. ${item.price}</span>
              </div>
            </article>
          `;
        }

        else {
          let actionButton = "";
          if (item.enroll === true) {
            actionButton = `<button class="btn btn-primary research-btn" onclick="showCourseDetails('${item.title}', '${item.description}')">${item.button}</button>`;
          } else {
            actionButton = `<a href="${item.link}" target="_blank" class="btn btn-primary research-btn">${item.button}</a>`;
          }

          cardContent = `
            <article class="service-card" data-category="${item.category}">
              <div class="card-img-wrap">
                <img src="${item.img}" alt="${item.title}">
              </div>
              <div class="card-content">
                <span class="pe-tag">${item.tag || ''}</span>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <span class="pe-meta">${item.meta || ''}</span>
                ${actionButton}
              </div>
            </article>
          `;
        }

        htmlContent += cardContent;
      });

      container.innerHTML = htmlContent;
    })
    .catch(function (error) { console.log("Error loading data:", error); });
} // end loadCards


// function 8: rate product (handles the star clicking)
function rateProduct(starElement, ratingValue) {
  const ratingContainer = starElement.parentElement;
  const stars = ratingContainer.querySelectorAll('.star');

  stars.forEach(function (star, index) {
    if (index < ratingValue) {
      star.style.color = 'var(--color-gold)';
    } else {
      star.style.color = '#ccc';
    }
  });

  let msg = ratingContainer.querySelector('.rating-msg');
  if (!msg) {
    msg = document.createElement('span');
    msg.className = 'rating-msg';
    ratingContainer.appendChild(msg);
  }

  msg.innerText = "Thanks for rating!";
  setTimeout(function () { msg.innerText = ""; }, 2000);
} // end rateProduct


// function 9: filter cards (shows/hides cards based on category)
function filterCards(buttonElement, gridId) {
  const selectedCategory = buttonElement.getAttribute('data-filter');

  const parentContainer = buttonElement.parentElement;
  const allButtons = parentContainer.querySelectorAll('.filter-btn');
  allButtons.forEach(function (btn) { btn.classList.remove('active'); });
  buttonElement.classList.add('active');

  const grid = document.getElementById(gridId);
  const cards = grid.querySelectorAll('.service-card');

  cards.forEach(function (card) {
    const cardCategory = card.getAttribute('data-category');
    if (selectedCategory === 'all' || cardCategory === selectedCategory) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
} // end filterCards


// function 10: show course details (opens the modal)
function showCourseDetails(title, desc) {
  document.getElementById('modalTitle').innerText = title;
  document.getElementById('modalDesc').innerText = desc;
  document.getElementById('courseModal').classList.add('open');
} // end showCourseDetails


// function 11: close modal
function closeModal() {
  document.getElementById('courseModal').classList.remove('open');
} // end closeModal


/* section 4: form validation (contact us) */

// function 12: contact form validation
function initContactFormValidation() {
  const form = document.getElementById('contactForm');
  const msg = document.getElementById('formMessage');

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (name === "" || email === "" || message === "") {
      msg.style.display = 'block';
      msg.style.color = 'red';
      msg.innerText = 'Error: Please fill in all required fields.';
      return;
    }

    msg.style.display = 'block';
    msg.style.color = 'var(--color-teal-green)';
    msg.innerText = 'Success! Your message has been sent.';
    form.reset();
  });
} // end initContactFormValidation