const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const sections = document.querySelectorAll('main section');

hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', String(isOpen));
});

navLinks.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    const selectedSection = document.querySelector(link.getAttribute('href'));
    if (!selectedSection || !selectedSection.matches('main section')) return;

    sections.forEach((section) => {
        section.hidden = section !== selectedSection;
    });

    navLinks.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
});