// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const navLinksAnchors = document.querySelectorAll('.nav-links a');
mobileMenuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  if(navLinks.classList.contains('active')) {
    mobileMenuBtn.textContent = 'close';
  } else {
    mobileMenuBtn.textContent = 'menu';
  }
});
navLinksAnchors.forEach(anchor => {
  anchor.addEventListener('click', () => {
    navLinks.classList.remove('active');
    mobileMenuBtn.textContent = 'menu';
  });
});
// Sticky Navbar Background on Scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});
// Scroll Animations using Intersection Observer
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15
};
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);
document.querySelectorAll('.animate-on-scroll').forEach((elem) => {
  observer.observe(elem);
});
