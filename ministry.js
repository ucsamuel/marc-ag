
/* ========================
   MARC.AG — Ministries Page
   ministries.js
   ======================== */

/* ------------------------------------------------------------------
   GOOGLE FORM SETUP — follow these steps:

   1. Create a Google Form at forms.google.com with these 3 fields:
        - Name           (Short answer)
        - Phone          (Short answer)
        - Ministry       (Short answer  — will be pre-filled automatically)
        - Note           (Paragraph     — optional, "Tell us about yourself")

   2. Click the 3-dot menu > "Get pre-filled link"
      Fill in dummy data and click "Get link"
      Copy each entry.XXXXXXXXX from the URL

   3. Replace GOOGLE_FORM_URL with your form's action URL
      (change /viewform to /formResponse at the end)

   4. Replace each entry ID below with your real ones
   ------------------------------------------------------------------ */

const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/16H0tG0RaiRLExIZn56oxnCFyFjZcEz09sQapSKsnjeQ/formResponse';

const ENTRY_IDS = {
  name:     'entry.224869512',  // Name field
  phone:    'entry.2005620554',  // Phone field
  ministry: 'entry.1045781291',  // Ministry name (pre-filled automatically)
  note:     'entry.1065046570',  // Tell us about yourself (optional)
};


/* ------------------------------------------------------------------
   DOM REFERENCES
   ------------------------------------------------------------------ */
const joinOverlay      = document.getElementById('joinOverlay');
const joinSheet        = document.getElementById('joinSheet');
const sheetClose       = document.getElementById('sheetClose');
const sheetSubmit      = document.getElementById('sheetSubmit');
const sheetForm        = document.getElementById('sheetForm');
const sheetSuccess     = document.getElementById('sheetSuccess');
const successClose     = document.getElementById('successClose');
const sheetMinName     = document.getElementById('sheetMinistryName');
const successMinistry  = document.getElementById('successMinistry');
const joinMinistry     = document.getElementById('joinMinistry');
const hamburger        = document.getElementById('hamburger');
const mobileMenu       = document.getElementById('mobileMenu');


/* ------------------------------------------------------------------
   OPEN SHEET — triggered by each ministry's join button
   ------------------------------------------------------------------ */
document.querySelectorAll('.join-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    const ministry = btn.getAttribute('data-ministry');

    // Set ministry name in sheet header and hidden field
    sheetMinName.textContent  = ministry;
    joinMinistry.value        = ministry;

    // Reset form and hide success state
    resetSheet();

    // Show overlay + trigger slide-up
    joinOverlay.classList.add('show');
    document.body.style.overflow = 'hidden'; // prevent background scroll
  });
});


/* ------------------------------------------------------------------
   CLOSE SHEET
   ------------------------------------------------------------------ */
function closeSheet() {
  // Slide sheet back down first
  joinSheet.style.transform = 'translateY(100%)';

  setTimeout(function () {
    joinOverlay.classList.remove('show');
    joinSheet.style.transform = ''; // reset for next open
    document.body.style.overflow = '';
    resetSheet();
  }, 350);
}

sheetClose.addEventListener('click', closeSheet);

// Close when tapping the dark overlay (outside the sheet)
joinOverlay.addEventListener('click', function (e) {
  if (e.target === joinOverlay) closeSheet();
});

// Close on Escape key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && joinOverlay.classList.contains('show')) closeSheet();
});


/* ------------------------------------------------------------------
   FORM SUBMISSION
   ------------------------------------------------------------------ */
sheetSubmit.addEventListener('click', function () {
  const name     = document.getElementById('joinName').value.trim();
  const phone    = document.getElementById('joinPhone').value.trim();
  const ministry = joinMinistry.value;
  const note     = document.getElementById('joinNote').value.trim();

  // Validation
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

  // Build form data
  const formData = new FormData();
  formData.append(ENTRY_IDS.name,     name);
  formData.append(ENTRY_IDS.phone,    phone);
  formData.append(ENTRY_IDS.ministry, ministry);
  formData.append(ENTRY_IDS.note,     note);

  // Disable button
  sheetSubmit.disabled    = true;
  sheetSubmit.textContent = 'Sending...';

  // Send silently to Google Forms
  fetch(GOOGLE_FORM_URL, {
    method: 'POST',
    body: formData,
    mode: 'no-cors', // Required for Google Forms cross-origin requests
  })
  .then(function () {
    showSuccess(ministry);
  })
  .catch(function () {
    // no-cors always resolves — show success anyway
    showSuccess(ministry);
  })
  .finally(function () {
    sheetSubmit.disabled    = false;
    sheetSubmit.innerHTML   = '✔ &nbsp; Submit &amp; Join';
  });
});


/* ------------------------------------------------------------------
   SHOW SUCCESS STATE
   ------------------------------------------------------------------ */
function showSuccess(ministry) {
  successMinistry.textContent = ministry;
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