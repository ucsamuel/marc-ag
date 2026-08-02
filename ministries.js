/* ========================
   MARC.AG — Ministries Page
   ministries.js (redesign)
   ======================== */

/* ------------------------------------------------------------------
   GOOGLE FORM CONFIG
   ------------------------------------------------------------------
   1. Create a Google Form with these 4 fields (all Short Answer):
        - Name       (not required)
        - Phone      (not required)
        - Ministry   (not required — pre-filled by JS)
        - Note       (Paragraph — not required)
   2. Get entry IDs via the pre-filled link method
   3. Replace GOOGLE_FORM_URL and all entry IDs below
   ------------------------------------------------------------------ */
const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse';
const ENTRY_IDS = {
  name:     'entry.XXXXXXXXX',
  phone:    'entry.XXXXXXXXX',
  ministry: 'entry.XXXXXXXXX',
  note:     'entry.XXXXXXXXX',
};


/* ------------------------------------------------------------------
   DOM REFERENCES
   ------------------------------------------------------------------ */
const joinOverlay  = document.getElementById('joinOverlay');
const joinSheet    = document.getElementById('joinSheet');
const sheetClose   = document.getElementById('sheetClose');
const sheetSubmit  = document.getElementById('sheetSubmit');
const sheetForm    = document.getElementById('sheetForm');
const sheetSuccess = document.getElementById('sheetSuccess');
const successClose = document.getElementById('successClose');
const sheetMinName = document.getElementById('sheetMinistryName');
const successMin   = document.getElementById('successMinistry');
const joinMinistry = document.getElementById('joinMinistry');
const burger       = document.getElementById('burger');
const navLinks     = document.getElementById('nav-links');


/* ------------------------------------------------------------------
   FILTER
   ------------------------------------------------------------------ */
document.querySelectorAll('.filter-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');

    const filter = this.getAttribute('data-filter');

    // Show/hide ministry sections
    document.querySelectorAll('.ministry-section').forEach(function (section) {
      if (filter === 'all' || section.getAttribute('data-ministry') === filter) {
        section.classList.remove('hidden');
      } else {
        section.classList.add('hidden');
      }
    });

    // Show/hide dividers — only show when all ministries visible
    document.querySelectorAll('[data-divider]').forEach(function (divider) {
      divider.style.display = filter === 'all' ? 'block' : 'none';
    });

    // Smooth scroll to top of ministries wrap
    document.querySelector('.ministries-wrap').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});


/* ------------------------------------------------------------------
   JOIN BOTTOM SHEET — OPEN
   ------------------------------------------------------------------ */
document.querySelectorAll('.join-ministry-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    const ministry = this.getAttribute('data-ministry');

    sheetMinName.textContent = ministry;
    joinMinistry.value       = ministry;

    resetSheet();
    joinOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  });
});


/* ------------------------------------------------------------------
   JOIN BOTTOM SHEET — CLOSE
   ------------------------------------------------------------------ */
function closeSheet() {
  joinSheet.style.transform = 'translateY(100%)';
  setTimeout(function () {
    joinOverlay.classList.remove('show');
    joinSheet.style.transform = '';
    document.body.style.overflow = '';
    resetSheet();
  }, 350);
}

sheetClose.addEventListener('click', closeSheet);

joinOverlay.addEventListener('click', function (e) {
  if (e.target === joinOverlay) closeSheet();
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && joinOverlay.classList.contains('show')) closeSheet();
});


/* ------------------------------------------------------------------
   JOIN FORM — SUBMIT
   ------------------------------------------------------------------ */
sheetSubmit.addEventListener('click', function () {
  const name     = document.getElementById('joinName').value.trim();
  const phone    = document.getElementById('joinPhone').value.trim();
  const ministry = joinMinistry.value;
  const note     = document.getElementById('joinNote').value.trim();

  if (!name) {
    alert('Please enter your name.');
    document.getElementById('joinName').focus();
    return;
  }
  if (!phone) {
    alert('Please enter your phone number.');
    document.getElementById('joinPhone').focus();
    return;
  }

  const formData = new FormData();
  formData.append(ENTRY_IDS.name,     name);
  formData.append(ENTRY_IDS.phone,    phone);
  formData.append(ENTRY_IDS.ministry, ministry);
  formData.append(ENTRY_IDS.note,     note);

  sheetSubmit.disabled    = true;
  sheetSubmit.textContent = 'Sending...';

  fetch(GOOGLE_FORM_URL, {
    method: 'POST',
    body: formData,
    mode: 'no-cors',
  })
  .then(function () { showSuccess(ministry); })
  .catch(function () { showSuccess(ministry); })
  .finally(function () {
    sheetSubmit.disabled    = false;
    sheetSubmit.innerHTML   = '✔ &nbsp; Submit &amp; Join';
  });
});


/* ------------------------------------------------------------------
   SUCCESS STATE
   ------------------------------------------------------------------ */
function showSuccess(ministry) {
  successMin.textContent      = ministry;
  sheetForm.style.display     = 'none';
  sheetSuccess.classList.add('show');
}

successClose.addEventListener('click', closeSheet);


/* ------------------------------------------------------------------
   RESET SHEET
   ------------------------------------------------------------------ */
function resetSheet() {
  document.getElementById('joinName').value  = '';
  document.getElementById('joinPhone').value = '';
  document.getElementById('joinNote').value  = '';
  sheetForm.style.display = 'block';
  sheetSuccess.classList.remove('show');
  sheetSubmit.disabled    = false;
  sheetSubmit.innerHTML   = '✔ &nbsp; Submit &amp; Join';
}


/* ------------------------------------------------------------------
   MOBILE NAV
   ------------------------------------------------------------------ */
burger.addEventListener('click', function () {
  burger.classList.toggle('open');
  navLinks.classList.toggle('mobile-open');
});

navLinks.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    burger.classList.remove('open');
    navLinks.classList.remove('mobile-open');
  });
});


/* ------------------------------------------------------------------
   AUTO HIGHLIGHT ACTIVE NAV LINK
   ------------------------------------------------------------------ */
const currentPage = window.location.pathname.split('/').pop();
document.querySelectorAll('.nav-links a').forEach(function (link) {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});