3. Key Features & Functionality
SPA Routing: Navigation switches between the 10 sections instantly without reloading the page, using the History API (pushState).

Dynamic JSON Data: Products and Professional Education cards are loaded dynamically from JSON files using the Fetch API.

Interactive UI: Features a working 5-star rating system for products, category filters, and an interactive FAQ accordion.

Responsive Design: Fully tested on desktops, tablets, and mobile phones. Includes a custom hamburger menu for mobile navigation.

Live Ticker: A fixed bottom marquee displaying real-time date, time, and the user's current location (via Geolocation API).

Form Validation: A contact form with custom JavaScript validation to prevent empty submissions.

4. Installation & How to Run
Since this project uses the JavaScript fetch() API to load JSON files, it cannot be opened by simply double-clicking index.html. It must be run on a local server to bypass CORS (Cross-Origin Resource Sharing) restrictions.

Steps to run:

Open the project folder in Visual Studio Code.

Install the "Live Server" extension (if not already installed).

Right-click on index.html and select "Open with Live Server".

Alternatively, if you have Python installed, open the terminal in the project folder and run: python -m http.server 8000, then visit http://localhost:8000 in your browser.

5. Assumptions Made
Contact Form: The contact form is a front-end demonstration. It validates input but does not send real emails (no backend/PHP is connected).

Products: The products are for informational showcase purposes only. There is no e-commerce checkout system.

Rating System: The 5-star rating saves visually on the screen but does not persist in a database upon page refresh.

Geolocation: If the user blocks location permissions, the ticker gracefully falls back to "Location permission not granted."

6. Technologies Used
HTML5 (Semantic structure)

CSS3 (Flexbox, CSS Grid, Multi-column Masonry, CSS Variables)

Vanilla JavaScript (DOM Manipulation, Fetch API, LocalStorage)

Bootstrap Icons (For UI icons)

Google Fonts (Poppins & Inter)

7. Browser Testing
The website was tested and verified to work flawlessly on:

Google Chrome

Microsoft Edge

Mozilla Firefox

Safari (Basic testing)

End of ReadMe