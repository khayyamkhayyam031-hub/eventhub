// Dummy JSON event data
const eventsData = [
    {
        id: 1,
        name: "Summer Music Festival",
        date: "2026-06-15",
        time: "6:00 PM",
        location: "Central Park, New York",
        description: "Experience an unforgettable evening of live music featuring top artists from around the world. Food trucks and activities for all ages."
    },
    {
        id: 2,
        name: "Tech Innovation Conference",
        date: "2026-04-20",
        time: "9:00 AM",
        location: "Convention Center, San Francisco",
        description: "Join industry leaders and innovators for a day of inspiring talks, workshops, and networking opportunities in the tech world."
    },
    {
        id: 3,
        name: "Art & Culture Exhibition",
        date: "2026-05-10",
        time: "10:00 AM",
        location: "Modern Art Museum, Chicago",
        description: "Explore stunning contemporary art pieces from renowned artists. Interactive installations and guided tours available throughout the day."
    },
    {
        id: 4,
        name: "Food & Wine Festival",
        date: "2026-07-05",
        time: "12:00 PM",
        location: "Waterfront Plaza, Seattle",
        description: "Indulge in delicious cuisines from top chefs and sample premium wines. Live cooking demonstrations and entertainment included."
    },
    {
        id: 5,
        name: "Marathon for Charity",
        date: "2026-08-22",
        time: "7:00 AM",
        location: "City Center, Boston",
        description: "Participate in our annual charity marathon supporting local communities. Multiple distance categories available for all fitness levels."
    }
];

// DOM Elements
const eventsGrid = document.getElementById('events-grid');
const searchInput = document.getElementById('search-input');
const noResults = document.getElementById('no-results');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

// Format date to readable format
function formatDate(dateString) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', options);
}

// Create event card HTML
function createEventCard(event) {
    const card = document.createElement('div');
    card.className = 'event-card';
    card.innerHTML = `
        <div class="event-card-image"></div>
        <div class="event-card-content">
            <h3 class="event-card-title">${event.name}</h3>
            <div class="event-card-details">
                <div class="event-detail">
                    <span class="icon">📅</span>
                    <span>${formatDate(event.date)}</span>
                </div>
                <div class="event-detail">
                    <span class="icon">🕐</span>
                    <span>${event.time}</span>
                </div>
                <div class="event-detail">
                    <span class="icon">📍</span>
                    <span>${event.location}</span>
                </div>
            </div>
            <p class="event-card-description">${event.description}</p>
            <button class="event-card-btn" onclick="handleRegister('${event.name}')">Register</button>
        </div>
    `;
    return card;
}

// Render events to the grid
function renderEvents(events) {
    eventsGrid.innerHTML = '';
    
    if (events.length === 0) {
        noResults.classList.remove('hidden');
        return;
    }
    
    noResults.classList.add('hidden');
    
    events.forEach(event => {
        const card = createEventCard(event);
        eventsGrid.appendChild(card);
    });
}

// Filter events by search query
function filterEvents(query) {
    const searchTerm = query.toLowerCase().trim();
    
    if (searchTerm === '') {
        return eventsData;
    }
    
    return eventsData.filter(event => 
        event.name.toLowerCase().includes(searchTerm)
    );
}

// Handle search input
function handleSearch(event) {
    const query = event.target.value;
    const filteredEvents = filterEvents(query);
    renderEvents(filteredEvents);
}

// Handle register button click
function handleRegister(eventName) {
    alert(`Thank you for your interest in "${eventName}"! Registration functionality would be implemented here.`);
}

// Toggle mobile navigation
function toggleNav() {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
}

// Close mobile nav when clicking a link
function closeMobileNav() {
    navToggle.classList.remove('active');
    navLinks.classList.remove('active');
}

// Initialize the application
function init() {
    // Render all events on page load
    renderEvents(eventsData);
    
    // Add event listeners
    searchInput.addEventListener('input', handleSearch);
    navToggle.addEventListener('click', toggleNav);
    
    // Close mobile nav when clicking nav links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', closeMobileNav);
    });
    
    // Close mobile nav when clicking outside
    document.addEventListener('click', (event) => {
        if (!navToggle.contains(event.target) && !navLinks.contains(event.target)) {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
}

// Run initialization when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
