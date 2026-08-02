
/* ============================================
   MARC.AG — Home Page Google Sheets Integration
   index-data.js

   HOW TO USE:
   Add this line to index.html before </body>:
   <script src="index-data.js"></script>

   This fetches:
   - Featured sermon from the sermons tab
   - First 3 upcoming events from the events tab
   ============================================ */

const SHEET_ID    = '1vDRIUISpcei6wuz6zxdkKr5Stj4xMdyF2dQEbAtV_Qg';
const SERMONS_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=sermons`;
const EVENTS_URL  = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=events`;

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
   RENDER FEATURED SERMON
   ------------------------------------------------------------------ */
function renderFeaturedSermon(sermon) {
  const iframeEl  = document.querySelector('.sermon-embed iframe');
  const titleEl   = document.querySelector('.sermon-info h3');
  const linkEl    = document.querySelector('.btn-gold-sm');

  if (iframeEl) iframeEl.src = `https://www.youtube.com/embed/${sermon.videoid}`;
  if (titleEl)  titleEl.textContent = sermon.title || 'Latest Sermon';
  if (linkEl) {
    linkEl.href   = 'sermon.html';
    linkEl.target = '';
  }
}

/* ------------------------------------------------------------------
   EVENT TAG CLASS MAP
   ------------------------------------------------------------------ */
const tagClassMap = {
  worship:  'tag-worship',
  prayer:   'tag-prayer',
  youth:    'tag-youth',
  outreach: 'tag-outreach',
  special:  'tag-special',
  women:    'tag-women',
  men:      'tag-men',
  children: 'tag-children',
};

/* ------------------------------------------------------------------
   RENDER UPCOMING EVENTS (first 3 only)
   ------------------------------------------------------------------ */
function renderUpcomingEvents(events) {
  const grid = document.querySelector('.events-grid');
  if (!grid) return;

  const top3 = events.slice(0, 3);
  if (!top3.length) return;

  grid.innerHTML = '';

  top3.forEach(ev => {
    const tagClass = tagClassMap[ev.category] || 'tag-special';
    const card = document.createElement('div');
    card.className = 'event-card';
    card.innerHTML = `
      <div class="event-date-block">
        <div class="edb-day">${ev.day || '--'}</div>
        <div class="edb-month">${ev.month || '---'}</div>
      </div>
      <div class="event-info">
        <div class="event-tag ${tagClass}">${ev.category ? ev.category.charAt(0).toUpperCase() + ev.category.slice(1) : 'Event'}</div>
        <h4>${ev.title || 'Upcoming Event'}</h4>
        <p>${ev.time || ''} · ${ev.location || ''}</p>
      </div>`;
    grid.appendChild(card);
  });
}

/* ------------------------------------------------------------------
   FETCH BOTH & INIT
   ------------------------------------------------------------------ */
// Fetch featured sermon
fetch(SERMONS_URL)
  .then(res => res.text())
  .then(csv => {
    const sermons  = parseCSV(csv);
    const featured = sermons.find(s => s.featured === 'TRUE' || s.featured === 'true');
    if (featured) renderFeaturedSermon(featured);
  })
  .catch(err => console.error('Home: failed to load sermon:', err));

// Fetch upcoming events
fetch(EVENTS_URL)
  .then(res => res.text())
  .then(csv => {
    const events = parseCSV(csv);
    if (events.length) renderUpcomingEvents(events);
  })
  .catch(err => console.error('Home: failed to load events:', err));