
/* ============================================
   MARC.AG — About Page Google Sheets Integration
   about-data.js

   HOW TO USE:
   Add this line to about.html before </body>:
   <script src="about-data.js"></script>

   This fetches leadership data from your Google Sheet
   and renders the senior leadership and deacons sections.

   SHEET COLUMNS (leadership tab):
   name | title | role | honours | bio | quote | initials | photo

   - honours: separate with | e.g. "B.Th|Ordained Minister|AG Ghana"
   - bio: separate paragraphs with // e.g. "Para 1//Para 2//Para 3"
   - role: "Senior Pastor" or "First Lady" = senior card
           "Deacon" or "Deaconess" = deacon card
   ============================================ */

const SHEET_ID       = '1vDRIUISpcei6wuz6zxdkKr5Stj4xMdyF2dQEbAtV_Qg';
const LEADERSHIP_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=leadership`;

/* ------------------------------------------------------------------
   PARSE CSV
   ------------------------------------------------------------------ */
function parseCSV(csv) {
  const lines   = csv.trim().split('\n');
  const headers = lines[0].split(',').map(h => h.replace(/"/g, '').trim().toLowerCase());
  return lines.slice(1).map(line => {
    const values = line.match(/(".*?"|[^,]+)(?=,|$)/g) || [];
    const obj    = {};
    headers.forEach((h, i) => {
      obj[h] = values[i] ? values[i].replace(/"/g, '').trim() : '';
    });
    return obj;
  });
}

/* ------------------------------------------------------------------
   BUILD SENIOR PORTRAIT CARD (Pastor & First Lady)
   ------------------------------------------------------------------ */
function buildSeniorCard(person) {
  const honours = person.honours
    ? person.honours.split('|').map(h => `<span class="honour-badge">${h.trim()}</span>`).join('')
    : '';

  const bioParagraphs = person.bio
    ? person.bio.split('//').map(p => `<p>${p.trim()}</p>`).join('')
    : '';

  const photoHTML = person.photo
    ? `<img src="${person.photo}" alt="${person.name}" style="width:100%;height:100%;object-fit:cover;display:block;">`
    : `<div class="portrait-initials-lg">${person.initials || '??'}</div>`;

  return `
    <div class="portrait-card-lg">
      <div class="portrait-photo-lg">
        <div class="gold-bar"></div>
        ${photoHTML}
      </div>
      <div class="portrait-body">
        <div class="portrait-tag">${person.title || ''}</div>
        <div class="portrait-name">${person.name || ''}</div>
        <div class="portrait-role">${person.role || ''}</div>
        ${honours ? `<div class="honours-row">${honours}</div>` : ''}
        <div class="portrait-bio">${bioParagraphs}</div>
        ${person.quote ? `<div class="portrait-quote"><p>"${person.quote}"</p></div>` : ''}
      </div>
    </div>`;
}

/* ------------------------------------------------------------------
   BUILD DEACON CARD
   ------------------------------------------------------------------ */
function buildDeaconCard(person) {
  const photoHTML = person.photo
    ? `<img src="${person.photo}" alt="${person.name}" style="width:100%;height:100%;object-fit:cover;display:block;">`
    : `<div class="portrait-initials-sm">${person.initials || '??'}</div>`;

  return `
    <div class="portrait-card-sm">
      <div class="portrait-photo-sm">
        ${photoHTML}
      </div>
      <div class="portrait-info-sm">
        <div class="portrait-name-sm">${person.name || ''}</div>
        <div class="portrait-role-sm">${person.title || ''}</div>
        <div class="portrait-note-sm">${person.bio || ''}</div>
      </div>
    </div>`;
}

/* ------------------------------------------------------------------
   RENDER LEADERSHIP
   ------------------------------------------------------------------ */
function renderLeadership(people) {
  const seniorRow  = document.querySelector('.senior-row');
  const deaconsRow = document.querySelector('.deacons-row');

  if (!seniorRow || !deaconsRow) return;

  const seniors = people.filter(p =>
    p.role === 'Senior Pastor' || p.role === 'First Lady' ||
    p.title === 'Senior Pastor' || p.title === 'First Lady'
  );

  const deacons = people.filter(p =>
    p.role === 'Deacon' || p.role === 'Deaconess' ||
    p.title === 'Deacon' || p.title === 'Deaconess'
  );

  seniorRow.innerHTML  = seniors.map(buildSeniorCard).join('');
  deaconsRow.innerHTML = deacons.map(buildDeaconCard).join('');
}

/* ------------------------------------------------------------------
   LOADING STATE
   ------------------------------------------------------------------ */
function showLoading() {
  const seniorRow = document.querySelector('.senior-row');
  if (seniorRow) seniorRow.innerHTML = '<p style="color:var(--text-muted);padding:2rem;text-align:center;">Loading leadership...</p>';
}

/* ------------------------------------------------------------------
   FETCH & INIT
   ------------------------------------------------------------------ */
showLoading();

fetch(LEADERSHIP_URL)
  .then(res => res.text())
  .then(csv => {
    const people = parseCSV(csv);
    renderLeadership(people);
  })
  .catch(err => {
    console.error('Failed to load leadership:', err);
    const seniorRow = document.querySelector('.senior-row');
    if (seniorRow) seniorRow.innerHTML = '<p style="color:var(--text-muted);padding:2rem;text-align:center;">Unable to load leadership right now.</p>';
  });