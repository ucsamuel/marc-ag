
/* ============================================
   MARC.AG — Sermons Page Google Sheets Integration
   sermons-data.js

   HOW TO USE:
   Add this line to sermons.html before sermons.js:
   <script src="sermons-data.js"></script>
   <script src="sermons.js"></script>

   SHEET COLUMNS (sermons tab):
   videoId | title | speaker | series | category | featured | platform

   - platform: "youtube" or "facebook"
   - For YouTube: paste just the video ID e.g. y85LEmTdlME
   - For Facebook: paste just the video ID number from the Facebook video URL
     e.g. from https://www.facebook.com/watch/?v=1234567890 → paste 1234567890
   ============================================ */

const SHEET_ID    = '1vDRIUISpcei6wuz6zxdkKr5Stj4xMdyF2dQEbAtV_Qg';
const SERMONS_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=sermons`;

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
   BUILD EMBED URL
   Handles both YouTube and Facebook
   ------------------------------------------------------------------ */
function buildEmbedUrl(sermon) {
  const platform = (sermon.platform || 'youtube').toLowerCase().trim();

  if (platform === 'facebook') {
    // Facebook video embed URL
    return `https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Fvideo%2F${sermon.videoid}%2F&show_text=false&width=560`;
  } else {
    // Default — YouTube
    return `https://www.youtube.com/embed/${sermon.videoid}`;
  }
}

/* ------------------------------------------------------------------
   BUILD THUMBNAIL URL
   YouTube has auto thumbnails, Facebook doesn't — use a placeholder
   ------------------------------------------------------------------ */
function buildThumbnail(sermon) {
  const platform = (sermon.platform || 'youtube').toLowerCase().trim();

  if (platform === 'facebook') {
    // No auto thumbnail for Facebook — return null to show placeholder
    return null;
  } else {
    return `https://img.youtube.com/vi/${sermon.videoid}/mqdefault.jpg`;
  }
}

/* ------------------------------------------------------------------
   BUILD WATCH LINK
   ------------------------------------------------------------------ */
function buildWatchLink(sermon) {
  const platform = (sermon.platform || 'youtube').toLowerCase().trim();

  if (platform === 'facebook') {
    return `https://www.facebook.com/watch/?v=${sermon.videoid}`;
  } else {
    return `https://www.youtube.com/watch?v=${sermon.videoid}`;
  }
}

/* ------------------------------------------------------------------
   PLATFORM BADGE
   ------------------------------------------------------------------ */
function buildPlatformBadge(sermon) {
  const platform = (sermon.platform || 'youtube').toLowerCase().trim();
  if (platform === 'facebook') {
    return `<span style="font-size:0.6rem;letter-spacing:1px;text-transform:uppercase;background:#1877F2;color:#fff;padding:0.15rem 0.5rem;border-radius:3px;margin-left:0.4rem;">Facebook</span>`;
  }
  return '';
}

/* ------------------------------------------------------------------
   RENDER FEATURED SERMON
   ------------------------------------------------------------------ */
function renderFeatured(sermon) {
  const videoEl = document.querySelector('.featured-video iframe');
  const titleEl = document.querySelector('.featured-info h3');
  const metaEl  = document.querySelector('.featured-meta');
  const descEl  = document.querySelector('.featured-info p');
  const linkEl  = document.querySelector('.watch-btn');

  if (videoEl) {
    videoEl.src = buildEmbedUrl(sermon);
    // Facebook embeds need extra attributes
    if ((sermon.platform || '').toLowerCase() === 'facebook') {
      videoEl.setAttribute('allow', 'autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share');
      videoEl.setAttribute('scrolling', 'no');
    }
  }
  if (titleEl) titleEl.innerHTML = (sermon.title || 'Latest Sermon') + buildPlatformBadge(sermon);
  if (metaEl)  metaEl.textContent = `${sermon.speaker || 'Pastor'} · MARC.AG · ${sermon.series || ''}`;
  if (descEl)  descEl.textContent = sermon.description || 'Watch our latest message from MARC.AG.';
  if (linkEl) {
    linkEl.href   = buildWatchLink(sermon);
    linkEl.target = '_blank';
    linkEl.textContent = '▶ Watch Full Message';
  }
}

/* ------------------------------------------------------------------
   RENDER SERMON GRID
   ------------------------------------------------------------------ */
function renderSermonGrid(sermons) {
  const grid = document.getElementById('sermonsGrid');
  if (!grid) return;

  grid.innerHTML = '';

  if (!sermons.length) {
    grid.innerHTML = '<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:3rem 0;">No past sermons yet. Check back after our next service!</p>';
    return;
  }

  sermons.forEach((s, i) => {
    const thumb    = buildThumbnail(s);
    const platform = (s.platform || 'youtube').toLowerCase().trim();

    const thumbHTML = thumb
      ? `<img src="${thumb}" alt="${s.title || 'Sermon'}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"/>
         <div class="sermon-thumb-placeholder" style="display:none;"><div class="thumb-icon">🎙️</div></div>`
      : `<div class="sermon-thumb-placeholder" style="display:flex;">
           <div class="thumb-icon">${platform === 'facebook' ? '📘' : '🎙️'}</div>
         </div>`;

    const card = document.createElement('div');
    card.className = 'sermon-card';
    card.setAttribute('data-category', s.category || 'sunday');
    card.style.animationDelay = (i * 0.06) + 's';

    // Click opens modal for YouTube, opens Facebook in new tab
    if (platform === 'facebook') {
      card.onclick = function () {
        window.open(buildWatchLink(s), '_blank');
      };
    } else {
      card.onclick = function () {
        if (typeof openModal === 'function') openModal(s.videoid);
      };
    }

    card.innerHTML = `
      <div class="sermon-thumb">
        ${thumbHTML}
        <div class="play-overlay"><div class="play-btn">${platform === 'facebook' ? '📘' : '▶'}</div></div>
      </div>
      <div class="sermon-body">
        <div class="sermon-series">${s.series || 'MARC.AG'}${buildPlatformBadge(s)}</div>
        <div class="sermon-title">${s.title || 'Untitled Message'}</div>
        <div class="sermon-meta">${s.speaker || 'Pastor'} · MARC.AG</div>
      </div>`;
    grid.appendChild(card);
  });
}

/* ------------------------------------------------------------------
   BUILD DYNAMIC FILTER BUTTONS
   ------------------------------------------------------------------ */
function buildSermonFilters(sermons) {
  const filterWrap = document.querySelector('.filter-wrap');
  if (!filterWrap) return;

  const categories = [...new Set(sermons.map(s => s.category).filter(Boolean))];
  filterWrap.innerHTML = '<button class="filter-btn active" data-filter="all">All Messages</button>';

  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className   = 'filter-btn';
    btn.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
    btn.setAttribute('data-filter', cat);
    filterWrap.appendChild(btn);
  });

  filterWrap.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      filterWrap.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const filter = this.getAttribute('data-filter');
      document.querySelectorAll('.sermon-card').forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ------------------------------------------------------------------
   LOADING STATE
   ------------------------------------------------------------------ */
function showLoading() {
  const grid = document.getElementById('sermonsGrid');
  if (grid) grid.innerHTML = '<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:3rem 0;">Loading sermons...</p>';
}

/* ------------------------------------------------------------------
   FETCH & INIT
   ------------------------------------------------------------------ */
showLoading();

fetch(SERMONS_URL)
  .then(res => res.text())
  .then(csv => {
    const sermons  = parseCSV(csv);
    const featured = sermons.find(s => s.featured === 'TRUE' || s.featured === 'true');
    const library  = sermons.filter(s => s.featured !== 'TRUE' && s.featured !== 'true');

    if (featured) renderFeatured(featured);
    buildSermonFilters(library);
    renderSermonGrid(library);
  })
  .catch(err => {
    console.error('Failed to load sermons:', err);
    const grid = document.getElementById('sermonsGrid');
    if (grid) grid.innerHTML = '<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:3rem 0;">Unable to load sermons right now. Please check back shortly.</p>';
  });