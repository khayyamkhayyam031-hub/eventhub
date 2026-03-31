# EventHub - Discover Events Near You

A modern, responsive single-page website for discovering and browsing events.

## Technologies & Tools Used

- **HTML5** - Semantic markup for the page structure
- **CSS3** - Custom styling with CSS variables, Flexbox, and CSS Grid
- **JavaScript (ES6+)** - Dynamic event loading, search functionality, and interactive features

## Features

### Core Features
- **Responsive Navigation Bar** - Fixed header with logo and navigation links (Home, Events, Contact)
- **Hero Section** - Eye-catching landing area with call-to-action
- **Featured Events Section** - Displays 5 sample event cards with:
  - Event name
  - Date and time
  - Location
  - Short description
  - Register button
- **Contact Section** - Contact information display
- **Fully Responsive Design** - Mobile-first approach with breakpoints for tablets and desktops

### Bonus Features
- **Live Search** - Real-time filtering of events by name
- **Dynamic Event Loading** - Events loaded from JSON data via JavaScript
- **Mobile Navigation Toggle** - Hamburger menu for mobile devices
- **Smooth Animations** - Hover effects and transitions for enhanced UX
- **No Results State** - User feedback when search returns no matches

## How to Run

1. **Download/Clone** the project files
2. **Open** `index.html` in any modern web browser
   - Double-click the file, or
   - Right-click → Open with → Your preferred browser
3. **Optional**: Use a local development server for the best experience:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (npx)
   npx serve
   
   # Using PHP
   php -S localhost:8000
   ```
   Then navigate to `http://localhost:8000` in your browser

## Project Structure

```
e:\Webdev intern/
├── index.html      # Main HTML file
├── styles.css      # All CSS styles
├── script.js       # JavaScript functionality
└── README.md       # This documentation file
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Adding More Events
Edit the `eventsData` array in `script.js`:

```javascript
const eventsData = [
    {
        id: 6,
        name: "Your Event Name",
        date: "2026-09-15",
        time: "6:00 PM",
        location: "Your Location",
        description: "Your event description here."
    }
];
```

### Changing Colors
Modify the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #6366f1;    /* Main brand color */
    --secondary-color: #f59e0b;  /* Accent color */
    /* ... other variables */
}
```

## Design Principles

- **Clean & Modern UI** - Minimalist design with focus on content
- **Accessibility** - Semantic HTML, ARIA labels, keyboard navigation
- **Performance** - No external dependencies, lightweight code
- **Mobile-First** - Responsive design starting from mobile breakpoints

---

© 2026 EventHub. Built with HTML, CSS, and JavaScript.
