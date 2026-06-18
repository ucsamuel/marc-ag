
/* ============================================
   MARC.AG — Programs Page Google Sheets Integration
   program-data.js

   HOW TO USE:
   Add this line to program.html before </body>:
   <script src="program-data.js"></script>

   This replaces the hardcoded events array in
   marc-ag-programs.html with live data from
   your Google Sheet.
   ============================================ */

const SHEET_ID = '1vDRIUISpcei6wuz6zxdkKr5Stj4xMdyF2dQEbAtV_Qg';
const EVENTS_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=events`;

/* ------------------------------------------------------------------
   PARSE CSV
   ------------------------------------------------------------------ */
function parseCSV(csv) {
  const lines  = csv.trim().split('\n');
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
   RENDER EVENTS
   ------------------------------------------------------------------ */
function renderEvents(events) {
  const grid = document.getElementById('events-grid');
  if (!grid) return;

  if (!events.length) {
    grid.innerHTML = '<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:3rem 0;">No upcoming events at the moment. Check back soon!</p>';
    return;
  }

  grid.innerHTML = '';
  events.forEach((ev, i) => {
    const card = document.createElement('div');
    card.className = 'event-card' + (ev.featured === 'TRUE' || ev.featured === 'true' ? ' featured' : '');
    card.setAttribute('data-category', ev.category || 'all');
    card.style.animationDelay = (i * 0.06) + 's';
    card.innerHTML = `
      <div class="card-header">
        <div class="card-date-block">
          <div class="day">${ev.day || '--'}</div>
          <div class="month">${ev.month || '---'}</div>
        </div>
        <span class="card-tag tag-${ev.category || 'special'}">${ev.category ? ev.category.charAt(0).toUpperCase() + ev.category.slice(1) : 'Event'}</span>
      </div>
      <div class="card-body">
        <h3>${ev.title || 'Untitled Event'}</h3>
        <p>${ev.description || ''}</p>
        <div class="card-meta">
          <span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            ${ev.time || ''}
          </span>
          <span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            ${ev.location || ''}
          </span>
       `;
    grid.appendChild(card);
  });
}                                                            

/* ------------------------------------------------------------------
   BUILD DYNAMIC FILTER BUTTONS
   ------------------------------------------------------------------ */
function buildFilters(events) {
  const filterWrap = document.querySelector('.filter-wrap');
  if (!filterWrap) return;

  // Get unique categories
  const categories = [...new Set(events.map(e => e.category).filter(Boolean))];

  // Clear existing buttons except "All Events"
  filterWrap.innerHTML = '<button class="filter-btn active" onclick="filterEvents(\'all\', this)">All Events</button>';

  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'filter-btn';
    btn.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
    btn.setAttribute('onclick', `filterEvents('${cat}', this)`);
    filterWrap.appendChild(btn);
  });
}

/* ------------------------------------------------------------------
   FILTER FUNCTION
   ------------------------------------------------------------------ */
window.allEvents = [];

window.filterEvents = function (cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const filtered = cat === 'all' ? window.allEvents : window.allEvents.filter(e => e.category === cat);
  renderEvents(filtered);
};

/* ------------------------------------------------------------------
   UPDATE COUNTDOWN
   ------------------------------------------------------------------ */
function updateCountdown(events) {
  const featured = events.find(e => e.featured === 'TRUE' || e.featured === 'true');
  if (!featured) return;

  const nameEl = document.querySelector('.next-event-info h3');
  const subEl  = document.querySelector('.next-event-info p');
  if (nameEl) nameEl.textContent = featured.title;
  if (subEl)  subEl.textContent  = `${featured.day} ${featured.month} · ${featured.time} · ${featured.location}`;
}

/* ------------------------------------------------------------------
   LOADING STATE
   ------------------------------------------------------------------ */
function showLoading() {
  const grid = document.getElementById('events-grid');
  if (grid) grid.innerHTML = '<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:3rem 0;">Loading events...</p>';
}

/* ------------------------------------------------------------------
   FETCH & INIT
   ------------------------------------------------------------------ */
showLoading();

fetch(EVENTS_URL)
  .then(res => res.text())
  .then(csv => {
    const events     = parseCSV(csv);
    window.allEvents = events;
    buildFilters(events);
    renderEvents(events);
    updateCountdown(events);
  })
  .catch(err => {
    console.error('Failed to load events:', err);
    const grid = document.getElementById('events-grid');
    if (grid) grid.innerHTML = '<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:3rem 0;">Unable to load events right now. Please check back shortly.</p>';
  });