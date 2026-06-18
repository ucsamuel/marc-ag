


/* =======================
   MARC.AG — Plan Your Visit
   visit.js
   ======================= */

/* ------------------------------------------------------------------
   GOOGLE FORM SETUP — follow these steps:

   1. Create a Google Form at forms.google.com with these 5 fields:
        - Name          (Short answer)  — mark as Required
        - Phone         (Short answer)  — mark as Required
        - Service       (Short answer)  — not required
        - Visiting Date (Short answer)  — not required
        - Note          (Paragraph)     — not required

   2. Click the 3-dot menu > "Get pre-filled link"
      Fill in dummy text in every field and click "Get link"
      The URL will contain your entry IDs e.g:
      ...&entry.111111111=Name&entry.222222222=Phone...

   3. Copy each entry.XXXXXXXXX and paste below

   4. Copy your form's base URL and change /viewform to /formResponse
      Paste it as GOOGLE_FORM_URL below
   ------------------------------------------------------------------ */

const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/1j-suT5l-YDTBZ1yVV7_dXn-z1j89G9CXPZuVVpcI44g/formResponse';

const ENTRY_IDS = {
  name:    'entry.2005620554',   // Name field
  phone:   'entry.1045781291',   // Phone field
  service: 'entry.1065046570',   // Which service field
  date:    'entry.1166974658',   // Visiting date field
  note:    'entry.839337160',   // Note field
};


/* ------------------------------------------------------------------
   DOM REFERENCES
   ------------------------------------------------------------------ */
const visitSubmit    = document.getElementById('visitSubmit');
const visitModal     = document.getElementById('visitModal');
const visitModalClose = document.getElementById('visitModalClose');
const hamburger      = document.getElementById('hamburger');
const mobileMenu     = document.getElementById('mobileMenu');


/* ------------------------------------------------------------------
   FORM SUBMISSION
   ------------------------------------------------------------------ */
visitSubmit.addEventListener('click', function () {

  const name    = document.getElementById('visitName').value.trim();
  const phone   = document.getElementById('visitPhone').value.trim();
  const service = document.getElementById('visitService').value;
  const date    = document.getElementById('visitDate').value;
  const note    = document.getElementById('visitNote').value.trim();

  // --- Validation ---
  if (!name) {
    alert('Please enter your name.');
    document.getElementById('visitName').focus();
    return;
  }
  if (!phone) {
    alert('Please enter your phone number.');
    document.getElementById('visitPhone').focus();
    return;
  }

  // --- Build form data ---
  const formData = new FormData();
  formData.append(ENTRY_IDS.name,    name);
  formData.append(ENTRY_IDS.phone,   phone);
  formData.append(ENTRY_IDS.service, service);
  formData.append(ENTRY_IDS.date,    date);
  formData.append(ENTRY_IDS.note,    note);

  // --- Disable button while sending ---
  visitSubmit.disabled     = true;
  visitSubmit.textContent  = 'Sending...';

  // --- Send silently to Google Forms ---
 console.log('date value:', date);
  fetch(GOOGLE_FORM_URL, {
   
 method: 'POST',
    body: formData,
    mode: 'no-cors', // Required — bypasses CORS restriction from Google
  })
  .then(function () {
    showModal();
    resetForm();
  })
  .catch(function () {
    // no-cors always resolves — show success anyway
    showModal();
    resetForm();
  })
  .finally(function () {
    visitSubmit.disabled    = false;
    visitSubmit.innerHTML   = '✔ &nbsp; I\'m Coming!';
  });
});


/* ------------------------------------------------------------------
   MODAL
   ------------------------------------------------------------------ */
function showModal() {
  visitModal.classList.add('show');
}

function closeModal() {
  visitModal.classList.remove('show');
}

visitModalClose.addEventListener('click', closeModal);

// Close when clicking outside the modal box
visitModal.addEventListener('click', function (e) {
  if (e.target === visitModal) closeModal();
});

// Close on Escape key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && visitModal.classList.contains('show')) closeModal();
});


/* ------------------------------------------------------------------
   RESET FORM
   ------------------------------------------------------------------ */
function resetForm() {
  document.getElementById('visitName').value    = '';
  document.getElementById('visitPhone').value   = '';
  document.getElementById('visitService').value = '';
  document.getElementById('visitDate').value    = '';
  document.getElementById('visitNote').value    = '';
}


// Mobile Navigation Toggle
const burger = document.getElementById('burger');
const navLinks = document.getElementById('nav-links');

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navLinks.classList.toggle('mobile-open');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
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