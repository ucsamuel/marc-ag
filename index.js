
/* ===================
   MARC.AG — Home Page
   index.js
   =================== */

/* ------------------------------------------------------------------
   MOBILE NAV
   ------------------------------------------------------------------ */
const burger   = document.getElementById('burger');
const navLinks = document.getElementById('nav-links');

burger.addEventListener('click', function () {
  burger.classList.toggle('open');
  navLinks.classList.toggle('mobile-open');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    burger.classList.remove('open');
    navLinks.classList.remove('mobile-open');
  });
});


/* ------------------------------------------------------------------
   SMOOTH SCROLL for hero scroll indicator
   ------------------------------------------------------------------ */
document.querySelector('.hero-scroll').addEventListener('click', function () {
  document.querySelector('.services-strip').scrollIntoView({ behavior: 'smooth' });
});


/* ------------------------------------------------------------------
   FADE IN ON SCROLL
   Simple intersection observer to animate sections as they come
   into view
   ------------------------------------------------------------------ */
const observerOptions = { threshold: 0.1 };

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.style.opacity   = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Apply to all major sections
document.querySelectorAll(
  '.about-snapshot, .ministries-preview, .sermon-preview, .events-preview, .visit-cta'
).forEach(function (section) {
  section.style.opacity   = '0';
  section.style.transform = 'translateY(20px)';
  section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(section);
});


// Auto highlight active nav link
const currentPage = window.location.pathname.split('/').pop();
document.querySelectorAll('.nav-links a').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});