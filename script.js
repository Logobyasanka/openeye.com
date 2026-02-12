// Mobile Menu Toggle
const btn = document.getElementById('mobile-menu-btn');
const menu = document.getElementById('mobile-menu');

btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
});

// Current Date
const dateElement = document.getElementById('current-date');
const options = { weekday: 'short', year: 'numeric', month: 'long', day: 'numeric' };
if(dateElement) {
    dateElement.textContent = new Date().toLocaleDateString('en-US', options);
}

// Sticky Navbar Background Change on Scroll
const nav = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('shadow-md');
        nav.classList.remove('py-4'); // If we had padding transition
    } else {
        nav.classList.remove('shadow-md');
    }
});
