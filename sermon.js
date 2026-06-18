
/* =====================
   MARC.AG — Sermons Page
   sermons.js
   ===================== */

/* ------------------------------------------------------------------
   VIDEO MODAL
   ------------------------------------------------------------------ */
function openModal(videoId) {
  const modal  = document.getElementById('videoModal');
  const iframe = document.getElementById('modalIframe');
  iframe.src   = 'https://www.youtube.com/embed/' + videoId + '?autoplay=1';
  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal  = document.getElementById('videoModal');
  const iframe = document.getElementById('modalIframe');
  iframe.src   = '';
  modal.classList.remove('show');
  document.body.style.overflow = '';
}

document.getElementById('modalClose').addEventListener('click', closeModal);

// Close when clicking outside the video
document.getElementById('videoModal').addEventListener('click', function (e) {
  if (e.target === this) closeModal();
});

// Close on Escape key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeModal();
});


/* ------------------------------------------------------------------
   FILTER
   ------------------------------------------------------------------ */
document.querySelectorAll('.filter-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');

    const filter = this.getAttribute('data-filter');
    const cards  = document.querySelectorAll('.sermon-card');

    cards.forEach(function (card) {
      if (filter === 'all' || card.getAttribute('data-category') === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});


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

// Auto highlight active nav link
const currentPage = window.location.pathname.split('/').pop();
document.querySelectorAll('.nav-links a').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});