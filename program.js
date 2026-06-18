
const events = [
  { day:'18', month:'MAY', title:'Sunday Worship Service', desc:'Join us for a powerful time of praise, worship, and the Word of God. All are welcome.', time:'9:00 AM', location:'Main Sanctuary', category:'worship', featured:true },
  { day:'21', month:'MAY', title:'Midweek Prayer & Intercession', desc:'United prayer for our nation, families, and the body of Christ. Come expecting breakthroughs.', time:'6:30 PM', location:'Prayer Room', category:'prayer', featured:false },
  { day:'24', month:'MAY', title:'Youth Encounter Night', desc:'A dynamic evening of worship and the Word designed for the next generation. Ages 13–25.', time:'5:00 PM', location:'Youth Centre', category:'youth', featured:false },
  { day:'31', month:'MAY', title:'Community Outreach Drive', desc:'Together we serve our neighbourhood — food, prayer, and love in action. Volunteers welcome.', time:'8:00 AM', location:'Church Grounds', category:'outreach', featured:false },
  { day:'07', month:'JUN', title:'Pentecost Sunday Celebration', desc:'A landmark service marking the outpouring of the Holy Spirit. Special anointing service to follow.', time:'9:00 AM', location:'Main Sanctuary', category:'special', featured:true },
  { day:'14', month:'JUN', title:"Women's Conference – Arise", desc:'A one-day conference for women to be strengthened, refreshed, and equipped in their calling.', time:'10:00 AM', location:'Fellowship Hall', category:'women', featured:false },
  { day:'21', month:'JUN', title:'Baptism Service', desc:'Celebrate with those taking a public step of faith. Testimonies, water baptism, and worship.', time:'11:00 AM', location:'Main Sanctuary', category:'worship', featured:false },
  { day:'28', month:'JUN', title:'Evangelism Training Workshop', desc:'Equipping the saints for soul-winning. Practical tools and strategies for sharing your faith.', time:'2:00 PM', location:'Training Room', category:'outreach', featured:false },
];

const tagMap = {
  worship: 'tag-worship', prayer: 'tag-prayer', youth: 'tag-youth',
  outreach: 'tag-outreach', special: 'tag-special', women: 'tag-women'
};
const tagLabel = {
  worship:'Worship', prayer:'Prayer', youth:'Youth',
  outreach:'Outreach', special:'Special', women:'Women'
};

function renderCards(list) {
  const grid = document.getElementById('events-grid');
  grid.innerHTML = '';
  if (!list.length) {
    grid.innerHTML = '<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:3rem 0;">No events in this category right now.</p>';
    return;
  }
  list.forEach((ev, i) => {
    const card = document.createElement('div');
    card.className = 'event-card' + (ev.featured ? ' featured' : '');
    card.style.animationDelay = (i * 0.06) + 's';
    card.innerHTML = `
      <div class="card-header">
        <div class="card-date-block">
          <div class="day">${ev.day}</div>
          <div class="month">${ev.month}</div>
        </div>
        <span class="card-tag ${tagMap[ev.category]}">${tagLabel[ev.category]}</span>
      </div>
      <div class="card-body">
        <h3>${ev.title}</h3>
        <p>${ev.desc}</p>
        <div class="card-meta">
          <span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            ${ev.time}
          </span>
          <span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            ${ev.location}
          </span>
        </div>
        <!--
            <a class="card-cta" href="#">Learn More →</a>
           -->
      </div>`;
    grid.appendChild(card);
  });
}

renderCards(events);

function filter(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderCards(cat === 'all' ? events : events.filter(e => e.category === cat));
}

function toggleMenu(el) {
  const m = document.getElementById('mobile-menu');
  m.style.display = m.style.display === 'none' ? 'block' : 'none';
}

// Countdown to next Sunday service
function updateCountdown() {
  const now = new Date();
  const target = new Date('2025-05-18T09:00:00');
  const diff = target - now;
  if (diff <= 0) {
    document.getElementById('countdown').innerHTML = '<span style="color:var(--gold);font-weight:600;font-size:0.9rem;">Happening now!</span>';
    return;
  }
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById('cd-d').textContent = String(d).padStart(2,'0');
  document.getElementById('cd-h').textContent = String(h).padStart(2,'0');
  document.getElementById('cd-m').textContent = String(m).padStart(2,'0');
  document.getElementById('cd-s').textContent = String(s).padStart(2,'0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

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