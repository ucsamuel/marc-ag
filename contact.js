
/* =====================
   MARC.AG — Contact Page
   contact.js
   ===================== */

/* ------------------------------------------------------------------
   GOOGLE FORM SETUP — follow these steps:

   1. Create a Google Form at forms.google.com with these 5 fields:
        - Name           (Short answer)
        - Phone          (Short answer)
        - Email          (Short answer)
        - Reason         (Dropdown)
        - Message        (Paragraph)

   2. Click the 3-dot menu on the form > "Get pre-filled link"
      Fill in dummy data and click "Get link"
      The URL will look like:
      https://docs.google.com/forms/d/e/FORM_ID/viewform?usp=pp_url
      &entry.111111111=Name
      &entry.222222222=Phone
      ...etc

   3. Copy each entry.XXXXXXXXX and paste them below

   4. Copy the base form URL (everything before the "?") and paste
      it as GOOGLE_FORM_URL below — replace /viewform with /formResponse

   Example:
   const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse';
   ------------------------------------------------------------------ */

const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSe5fUw6pfZ0yGa_JuXeqscFPHrb2CTJzVkTaxruXOG2RdLiHg/formResponse';

const ENTRY_IDS = {
  name:    'entry.754782193',   // Replace with your real entry ID for Name
  phone:   'entry.1102673500',   // Replace with your real entry ID for Phone
  email:   'entry.1639058796',   // Replace with your real entry ID for Email
  reason:  'entry.1359510660',   // Replace with your real entry ID for Reason
  message: 'entry.1347460930',   // Replace with your real entry ID for Message
};


/* ------------------------------------------------------------------
   DOM REFERENCES
   ------------------------------------------------------------------ */
const submitBtn     = document.getElementById('submitBtn');
const successModal  = document.getElementById('successModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const hamburger     = document.getElementById('hamburger');
const mobileMenu    = document.getElementById('mobileMenu');


/* ------------------------------------------------------------------
   FORM SUBMISSION
   ------------------------------------------------------------------ */
submitBtn.addEventListener('click', function () {

  // --- Grab values ---
  const name    = document.getElementById('inputName').value.trim();
  const phone   = document.getElementById('inputPhone').value.trim();
  const email   = document.getElementById('inputEmail').value.trim();
  const reason  = document.getElementById('inputReason').value;
  const message = document.getElementById('inputMessage').value.trim();

  // --- Basic validation ---
  if (!name) {
    alert('Please enter your name.');
    document.getElementById('inputName').focus();
    return;
  }
  if (!phone) {
    alert('Please enter your phone number.');
    document.getElementById('inputPhone').focus();
    return;
  }
  if (!email || !email.includes('@')) {
    alert('Please enter a valid email address.');
    document.getElementById('inputEmail').focus();
    return;
  }
  if (!reason) {
    alert('Please select a reason for contact.');
    document.getElementById('inputReason').focus();
    return;
  }
  if (!message) {
    alert('Please write a message.');
    document.getElementById('inputMessage').focus();
    return;
  }

  // --- Build form data ---
  const formData = new FormData();
  formData.append(ENTRY_IDS.name,    name);
  formData.append(ENTRY_IDS.phone,   phone);
  formData.append(ENTRY_IDS.email,   email);
  formData.append(ENTRY_IDS.reason,  reason);
  formData.append(ENTRY_IDS.message, message);

  // --- Disable button while sending ---
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';

  // --- Send to Google Forms silently ---
  fetch(GOOGLE_FORM_URL, {
    method: 'POST',
    body: formData,
    mode: 'no-cors',   // Required — bypasses CORS restriction from Google
  })
  .then(() => {
    showModal();
    resetForm();
  })
  .catch(() => {
    // no-cors always resolves, so this rarely fires
    // but we show success anyway since Google still receives it
    showModal();
    resetForm();
  })
  .finally(() => {
    submitBtn.disabled = false;
    submitBtn.innerHTML = '✉ &nbsp; Send Message';
  });
});


/* ------------------------------------------------------------------
   MODAL
   ------------------------------------------------------------------ */
function showModal() {
  successModal.classList.add('show');
}

function closeModal() {
  successModal.classList.remove('show');
}

modalCloseBtn.addEventListener('click', closeModal);

// Close modal when clicking outside the box
successModal.addEventListener('click', function (e) {
  if (e.target === successModal) closeModal();
});


/* ------------------------------------------------------------------
   RESET FORM AFTER SUBMIT
   ------------------------------------------------------------------ */
function resetForm() {
  document.getElementById('inputName').value    = '';
  document.getElementById('inputPhone').value   = '';
  document.getElementById('inputEmail').value   = '';
  document.getElementById('inputReason').value  = '';
  document.getElementById('inputMessage').value = '';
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