import './main.js';

const EVENTS_URL = 'data/events.json';
const FAVORITES_KEY = 'diamondNaritaFavorites';

const eventsContainer = document.querySelector('#events-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const eventCountEl = document.querySelector('#event-count');
const modal = document.querySelector('#event-modal');
const modalBody = document.querySelector('#modal-body');

let allEvents = [];
let currentFilter = 'All';

function getEventImage(event) {
    const numericId = Number(String(event.id).replace(/\D/g, ''));
    if (numericId >= 1 && numericId <= 16) {
        return {
            src: `images/event${numericId}.webp`,
            alt: `${event.title} - ${event.category}`
        };
    }
    if (event.category === 'Football') {
        return { src: 'images/futsal-game.webp', alt: `${event.title} - Football event` };
    }
    if (event.category === 'Movie Screening') {
        return { src: 'images/movie-screening.webp', alt: `${event.title} - Movie screening` };
    }
    return { src: 'images/community-aid.webp', alt: `${event.title} - Community aid activity` };
}

function getFavorites() {
    try {
        return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
    } catch {
        return [];
    }
}

function toggleFavorite(eventId) {
    const idStr = String(eventId);
    const favorites = getFavorites();
    const index = favorites.indexOf(idStr);
    if (index === -1) {
        favorites.push(idStr);
    } else {
        favorites.splice(index, 1);
    }
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    applyFilter(currentFilter);
}

function openEventModal(event) {
    modalBody.innerHTML = `
        <div class="modal-header">
            <div>
                <span class="badge ${event.status === 'Upcoming' ? 'upcoming' : ''}">${event.category} • ${event.status}</span>
                <h2 id="modal-title">${event.title}</h2>
            </div>
            <button type="button" class="close-modal" id="modal-x" aria-label="Close modal">✕</button>
        </div>
        <p><strong>Date:</strong> ${event.date}</p>
        <p><strong>Location:</strong> ${event.location}</p>
        <p><strong>Entry / Fee:</strong> ${event.fee}</p>
        <p><strong>Organizer:</strong> ${event.organizer}</p>
        <p>${event.description}</p>
        <a href="join.html?event=${encodeURIComponent(event.title)}" class="btn">Register / Inquire</a>
    `;

    document.querySelector('#modal-x').addEventListener('click', () => modal.close());
    modal.showModal();
}

function renderEvents(eventsList) {
    const favorites = getFavorites();
    eventCountEl.textContent = `Showing ${eventsList.length} community programs`;

    if (eventsList.length === 0) {
        eventsContainer.innerHTML = `<p>No programs match this filter yet. Try selecting "All" to view all activities.</p>`;
        return;
    }

    eventsContainer.innerHTML = eventsList.map(event => {
        const idStr = String(event.id);
        const isSaved = favorites.includes(idStr);
        const img = getEventImage(event);
        return `
            <article class="card">
                <div>
                    <img src="${img.src}" alt="${img.alt}" width="600" height="400" loading="lazy" class="card-img">
                    <span class="badge ${event.status === 'Upcoming' ? 'upcoming' : ''}">${event.category} • ${event.status}</span>
                    <h3>${event.title}</h3>
                    <p><strong>Date:</strong> ${event.date}</p>
                    <p><strong>Location:</strong> ${event.location}</p>
                    <p><strong>Fee:</strong> ${event.fee}</p>
                </div>
                <div class="card-actions">
                    <button type="button" class="btn btn-secondary details-btn" data-id="${idStr}">Details</button>
                    <button type="button" class="fav-btn ${isSaved ? 'saved' : ''}" data-id="${idStr}" aria-pressed="${isSaved}">
                        ${isSaved ? '★ Saved' : '☆ Save'}
                    </button>
                </div>
            </article>
        `;
    }).join('');

    eventsContainer.querySelectorAll('.details-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const selected = allEvents.find(item => String(item.id) === btn.dataset.id);
            if (selected) openEventModal(selected);
        });
    });

    eventsContainer.querySelectorAll('.fav-btn').forEach(btn => {
        btn.addEventListener('click', () => toggleFavorite(btn.dataset.id));
    });
}

function applyFilter(category) {
    currentFilter = category;
    const favorites = getFavorites();

    let filtered = allEvents;
    if (category === 'Favorites') {
        filtered = allEvents.filter(event => favorites.includes(String(event.id)));
    } else if (category !== 'All') {
        filtered = allEvents.filter(event => event.category === category);
    }

    renderEvents(filtered);
}

async function fetchEvents() {
    if (!eventsContainer) return;

    try {
        const response = await fetch(EVENTS_URL);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        allEvents = data.events;
        renderEvents(allEvents);
    } catch (error) {
        console.error('Failed to load Diamond Narita events:', error);
        eventsContainer.innerHTML = `<p>Sorry, we could not load the community schedule right now. Please try again later.</p>`;
    }
}

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        applyFilter(button.dataset.filter);
    });
});

if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.close();
    });
}

fetchEvents();