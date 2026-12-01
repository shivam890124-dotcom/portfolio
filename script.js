const menuButton = document.getElementById('menu');
const navLinks = document.getElementById('navlinks');
menuButton.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => navLinks.classList.remove('open')));
document.getElementById('year').textContent = new Date().getFullYear();
const topButton = document.getElementById('top');
window.addEventListener('scroll', () => topButton.classList.toggle('show', window.scrollY > 450));
topButton.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));
