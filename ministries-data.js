
/* ============================================
   MARC.AG — Ministries Page Google Sheets Integration
   ministries-data.js

   HOW TO USE:
   Add this line to ministries.html before </body>:
   <script src="ministries-data.js"></script>

   This fetches ministry leaders from your Google Sheet
   and renders the leadership strips on each ministry card.

   SHEET COLUMNS (ministries tab):
   ministry | name | position | initials | photo

   - ministry: must match exactly —
       "Men's Ministry"
       "Women's Ministry"
       "Youth Ministry"
       "Children's Ministry"
   - position: "President" | "Vice President" | "Secretary"
   - photo: leave blank for initials, or paste a public image URL
   ============================================ */

const SHEET_ID        = '1vDRIUISpcei6wuz6zxdkKr5Stj4xMdyF2dQEbAtV_Qg';
const MINISTRIES_URL  = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=ministries`;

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
   AVATAR COLOR MAP
   ------------------------------------------------------------------ */
const avatarClassMap = {
  "Men's Ministry":      'av-men',
  "Women's Ministry":    'av-women',
  "Youth Ministry":      'av-youth',
  "Children's Ministry": 'av-children',
};

/* ------------------------------------------------------------------
   BUILD LEADER CARD
   ------------------------------------------------------------------ */
function buildLeaderCard(person) {
  const avatarClass = avatarClassMap[person.ministry] || 'av-men';
  const avatarHTML  = person.photo
    ? `<img src="${person.photo}" alt="${person.name}" style="width:56px;height:56px;border-radius:50%;object-fit:cover;">`
    : `<div class="avatar ${avatarClass}">${person.initials || '??'}</div>`;

  return `
    <div class="leader-card">
      ${avatarHTML}
      <div class="leader-name">${person.name || ''}</div>
      <div class="leader-role">${person.position || ''}</div>
    </div>`;
}

/* ------------------------------------------------------------------
   MINISTRY ID MAP — maps ministry name to leaders-row element
   ------------------------------------------------------------------ */
const ministryRowMap = {
  "Men's Ministry":      'leaders-men',
  "Women's Ministry":    'leaders-women',
  "Youth Ministry":      'leaders-youth',
  "Children's Ministry": 'leaders-children',
};

/* ------------------------------------------------------------------
   RENDER MINISTRY LEADERS
   ------------------------------------------------------------------ */
function renderMinistryLeaders(leaders) {
  // Group by ministry
  const grouped = {};
  leaders.forEach(person => {
    const min = person.ministry;
    if (!grouped[min]) grouped[min] = [];
    grouped[min].push(person);
  });

  // Render each group into its leaders-row
  Object.keys(grouped).forEach(ministry => {
    const rowId  = ministryRowMap[ministry];
    const rowEl  = document.getElementById(rowId);
    if (!rowEl) return;
    rowEl.innerHTML = grouped[ministry].map(buildLeaderCard).join('');
  });
}

/* ------------------------------------------------------------------
   FETCH & INIT
   ------------------------------------------------------------------ */
fetch(MINISTRIES_URL)
  .then(res => res.text())
  .then(csv => {
    const leaders = parseCSV(csv);
    renderMinistryLeaders(leaders);
  })
  .catch(err => {
    console.error('Failed to load ministry leaders:', err);
  });