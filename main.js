// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Dark/Light mode toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    if (body.classList.contains('dark-mode')) {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
});

const contactButton = document.getElementById('contact-button');
const contactCard = document.getElementById('contact-card');
const closeContact = document.getElementById('close-contact');

if (contactButton && contactCard) {
    contactButton.addEventListener('click', () => {
        contactCard.classList.toggle('hidden');
    });
}

if (closeContact && contactCard) {
    closeContact.addEventListener('click', () => {
        contactCard.classList.add('hidden');
    });
}
