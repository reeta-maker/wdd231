export function initNavigation() {
    const menuBtn = document.querySelector('#menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            menuBtn.setAttribute('aria-expanded', String(isOpen));
            menuBtn.textContent = isOpen ? '✕' : '☰';
        });
    }
}

export function initFooter() {
    const yearEl = document.querySelector('#current-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}

initNavigation();
initFooter();