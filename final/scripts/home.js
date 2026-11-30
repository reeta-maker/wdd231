import './main.js';

const featuredContainer = document.querySelector('#featured-events');

async function loadFeaturedEvents() {
    if (!featuredContainer) return;

    try {
        const response = await fetch('data/events.json');
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
        const data = await response.json();
        const upcoming = data.events.filter(item => item.status === 'Upcoming').slice(0, 3);

        featuredContainer.innerHTML = upcoming.map(event => `
            <article class="card">
                <div>
                    <span class="badge upcoming">${event.category}</span>
                    <h3>${event.title}</h3>
                    <p><strong>Date:</strong> ${event.date}</p>
                    <p><strong>Location:</strong> ${event.location}</p>
                </div>
                <a href="events.html" class="btn btn-secondary">View All Events</a>
            </article>
        `).join('');
    } catch (error) {
        console.error('Error loading featured programs:', error);
        featuredContainer.innerHTML = `<p>Visit our <a href="events.html">Activities &amp; Events</a> page to see upcoming programs.</p>`;
    }
}

loadFeaturedEvents();