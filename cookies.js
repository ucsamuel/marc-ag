
/* =============================================
   MARC.AG — Cookie Consent + Google Analytics
   cookies.js

   HOW TO USE:
   Add this single line before </body> on every page:
   <script src="cookies.js"></script>

   Add this to your footer on every page:
   <a href="#" onclick="resetCookies(); return false;">Cookie Settings</a>

   BEHAVIOUR:
   - First visit → banner appears
   - Accept → Analytics loads, banner never shows again (365 days)
   - Decline → banner just closes, comes back next visit
   - Cookie Settings → clears consent, banner reappears
   ============================================= */

const GA_ID = 'G-4KLEPPLJMT';

/* ------------------------------------------------------------------
   INJECT STYLES
   ------------------------------------------------------------------ */
const style = document.createElement('style');
style.textContent = `
  #cookieBanner {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: #0D1B3E;
    border-top: 4px solid #C9A84C;
    padding: 2.5rem 3rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2.5rem;
    z-index: 99999;
    box-shadow: 0 -8px 40px rgba(0,0,0,0.4);
    animation: slideUp 0.4s ease;
    flex-wrap: wrap;
  }

  @keyframes slideUp {
    from { transform: translateY(100%); opacity: 0; }
    to   { transform: translateY(0);   opacity: 1; }
  }

  #cookieBanner .cookie-icon {
    font-size: 2.5rem;
    flex-shrink: 0;
  }

  #cookieBanner .cookie-text {
    font-family: 'DM Sans', sans-serif;
    flex: 1;
    min-width: 200px;
  }

  #cookieBanner .cookie-text h4 {
    font-size: 1rem;
    font-weight: 700;
    color: #fff;
    margin-bottom: 0.4rem;
    font-family: 'Playfair Display', serif;
  }

  #cookieBanner .cookie-text p {
    font-size: 0.85rem;
    color: rgba(255,255,255,0.6);
    line-height: 1.65;
  }

  #cookieBanner .cookie-text p strong {
    color: #C9A84C;
  }

  #cookieBanner .cookie-actions {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    flex-shrink: 0;
    min-width: 160px;
  }

  #cookieBanner .btn-accept {
    padding: 0.75rem 1.75rem;
    background: #C9A84C;
    color: #0D1B3E;
    border: none;
    border-radius: 8px;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.88rem;
    font-weight: 700;
    cursor: pointer;
    letter-spacing: 1px;
    text-transform: uppercase;
    transition: background 0.2s, transform 0.1s;
    text-align: center;
    box-shadow: 0 4px 14px rgba(201,168,76,0.3);
  }

  #cookieBanner .btn-accept:hover {
    background: #F0D080;
    transform: translateY(-1px);
  }

  #cookieBanner .btn-decline {
    padding: 0.65rem 1.75rem;
    background: transparent;
    color: rgba(255,255,255,0.45);
    border: 1px solid rgba(255,255,255,0.15);
    border-radius: 8px;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.85rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    text-align: center;
  }

  #cookieBanner .btn-decline:hover {
    border-color: rgba(255,255,255,0.4);
    color: rgba(255,255,255,0.75);
  }

  #cookieBanner .cookie-divider {
    width: 1px;
    height: 80px;
    background: rgba(201,168,76,0.2);
    flex-shrink: 0;
  }

  @media (max-width: 768px) {
    #cookieBanner {
      padding: 1.5rem 1.25rem 2rem;
      gap: 1.25rem;
    }
    #cookieBanner .cookie-divider {
      display: none;
    }
    #cookieBanner .cookie-icon {
      display: none;
    }
    #cookieBanner .cookie-actions {
      flex-direction: row;
      width: 100%;
      min-width: unset;
    }
    #cookieBanner .btn-accept,
    #cookieBanner .btn-decline {
      flex: 1;
    }
  }
`;
document.head.appendChild(style);


/* ------------------------------------------------------------------
   COOKIE HELPERS
   ------------------------------------------------------------------ */
function setCookie(name, value, days) {
  const expires = new Date();
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = name + '=' + value + ';expires=' + expires.toUTCString() + ';path=/';
}

function getCookie(name) {
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? match[2] : null;
}


/* ------------------------------------------------------------------
   GOOGLE ANALYTICS — only loads after consent
   ------------------------------------------------------------------ */
function loadAnalytics() {
  const gaScript = document.createElement('script');
  gaScript.async = true;
  gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(gaScript);

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_ID);
}


/* ------------------------------------------------------------------
   BANNER
   ------------------------------------------------------------------ */
function showBanner() {
  // Remove existing banner if any
  const existing = document.getElementById('cookieBanner');
  if (existing) existing.remove();

  const banner = document.createElement('div');
  banner.id = 'cookieBanner';
  banner.innerHTML = `
    <div class="cookie-icon"> </div>
    <div class="cookie-text">
      <h4>We Value Your Privacy</h4>
      <p>
        MARC.AG uses cookies to analyse site traffic and improve your browsing experience.
        Accepting cookies helps us understand how visitors use our site so we can serve you better.
        You can change your preference at any time via <strong>Cookie Settings</strong> in the footer.
      </p>
    </div>
    <div class="cookie-divider"></div>
    <div class="cookie-actions">
      <button class="btn-accept" id="cookieAccept">✔ Accept Cookies</button>
      <button class="btn-decline" id="cookieDecline">Decline</button>
    </div>
  `;
  document.body.appendChild(banner);

  // Accept — save cookie, load Analytics, hide permanently
  document.getElementById('cookieAccept').addEventListener('click', function () {
    setCookie('marcag_cookie_consent', 'accepted', 365);
    loadAnalytics();
    hideBanner();
  });

  // Decline — just close, no cookie saved, banner returns next visit
  document.getElementById('cookieDecline').addEventListener('click', function () {
  setCookie('marcag_cookie_dismissed', 'true', 1); // 1 = 24 hours
  hideBanner();
});
}

function hideBanner() {
  const banner = document.getElementById('cookieBanner');
  if (banner) {
    banner.style.transition = 'transform 0.35s ease, opacity 0.35s ease';
    banner.style.transform = 'translateY(100%)';
    banner.style.opacity = '0';
    setTimeout(() => banner.remove(), 380);
  }
}


/* ------------------------------------------------------------------
   RESET COOKIES — call this from "Cookie Settings" link in footer
   ------------------------------------------------------------------ */
function resetCookies() {
  // Clear the saved consent cookie
  document.cookie = 'marcag_cookie_consent=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/';

  // Disable Analytics if it was running
  window['ga-disable-' + GA_ID] = true;

  // Show the banner again
  showBanner();
}


/* ------------------------------------------------------------------
   INIT — runs on every page load
   ------------------------------------------------------------------ */
(function init() {
  const consent   = getCookie('marcag_cookie_consent');
  const dismissed = getCookie('marcag_cookie_dismissed');

  if (consent === 'accepted') {
    loadAnalytics();
  } else if (dismissed === 'true') {
    // dismissed within last 24hrs — don't show
  } else {
    showBanner();
  }
})();