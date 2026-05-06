const menuBar = document.querySelector('#menuBtn');
const mobileMenu = document.querySelector('#mobileMenu');
const openIcon = document.querySelector('#openIcon');
const closeIcon = document.querySelector('#closeIcon');
const mobileLinks = document.querySelectorAll('.mobileLinks');

const toggleMenu = () => {
    mobileMenu.classList.toggle('translate-x-full');

    openIcon.classList.toggle('hidden');
    closeIcon.classList.toggle('hidden');

    document.body.classList.toggle('overflow-hidden');
}

if (menuBar) {
    menuBar.addEventListener('click', toggleMenu);
}

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (!mobileMenu.classList.contains('translate-x-full')) {
            toggleMenu();
        }
    });
});