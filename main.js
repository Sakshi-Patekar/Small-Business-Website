/* Business Arcade – shared scripts (each block only runs if its elements exist on the page) */

// ======================================================================
// ENQUIRY FORM SETUP
// 1. Sign up free at https://formspree.io and create a new form.
// 2. It gives you an endpoint like https://formspree.io/f/abcdwxyz
// 3. Paste the last part (abcdwxyz) below, between the quotes.
// Until you do, the form falls back to opening the visitor's email app.
// ======================================================================
const FORMSPREE_ID = 'YOUR_FORM_ID';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

// Mobile menu
const menuBtn = document.getElementById('menuBtn'), nav = document.getElementById('nav');
if (menuBtn) menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});

// ---------- Scroll effects: progress bar, glassy header, hero parallax ----------
const header = document.querySelector('.site-header');
const bar = document.createElement('div');
bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true');
document.body.appendChild(bar);
const heroPics = document.querySelector('.hero-pics');
let ticking = false;
const onScroll = () => {
  const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
  bar.style.setProperty('--p', max > 0 ? Math.min(y / max, 1) : 0);
  if (header) header.classList.toggle('scrolled', y > 20);
  if (heroPics && !reduceMotion && y < innerHeight) heroPics.style.setProperty('--py', (y * 0.12).toFixed(1) + 'px');
  ticking = false;
};
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

// ---------- Scroll reveal: tag elements, then fade them in as they enter the screen ----------
const tag = (selector, cls = 'reveal', step = 0.08) =>
  document.querySelectorAll(selector).forEach((el, i, all) => {
    el.classList.add(...cls.split(' '));
    // stagger siblings in the same group
    const idx = [...el.parentElement.children].indexOf(el);
    if (all.length > 1) el.style.setProperty('--d', (Math.min(idx, 6) * step).toFixed(2) + 's');
  });
tag('.head');
tag('.facts li');
tag('.rows .row-item .txt');
tag('.rows .row-item > img, .rows .contain, .section.dark img', 'reveal-img');
tag('.mosaic > a', 'reveal zoom');
tag('.gallery .g-item', 'reveal zoom', 0.06);
tag('.spec', 'reveal left');
tag('.list-card', 'reveal right');
tag('.section.dark .two > div:first-child');
tag('.person');
tag('.form', 'reveal left');
tag('#location', 'reveal right');
tag('.floor-panel, .stack', 'reveal');
tag('.band h2, .band .btn');
tag('.why-card', 'reveal', 0.1);
tag('.faq details', 'reveal', 0.05);
tag('.foot > div');

const revealables = document.querySelectorAll('.reveal, .reveal-img');
if ('IntersectionObserver' in window && !reduceMotion) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  revealables.forEach(el => io.observe(el));
} else {
  revealables.forEach(el => el.classList.add('in'));
}

// ---------- Count-up numbers in the facts strip ----------
const counters = document.querySelectorAll('[data-count]');
if (counters.length && 'IntersectionObserver' in window && !reduceMotion) {
  const run = el => {
    const end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), t0 = performance.now(), dur = 1600;
    const step = now => {
      const k = Math.min((now - t0) / dur, 1), eased = 1 - Math.pow(1 - k, 4);
      el.textContent = (end * eased).toLocaleString('en-IN', { minimumFractionDigits: dec, maximumFractionDigits: dec });
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const co = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { run(e.target); co.unobserve(e.target); }
  }), { threshold: 0.6 });
  counters.forEach(el => co.observe(el));
}

// ---------- Hover captions on image tiles ----------
document.querySelectorAll('.mosaic > a, .g-item').forEach(el => {
  if (!el.dataset.cap) return;
  const c = document.createElement('span'); c.className = 'cap'; c.setAttribute('aria-hidden', 'true');
  c.textContent = el.dataset.cap; el.appendChild(c);
});

// ---------- Floors page ----------
const FLOORS = [
  { id:'G',  label:'Ground', area:null, plan:'plan-ground.jpg', cap:'Ground floor plan',
    desc:'Entrance foyer, double-height lobby, security cabin, DG set and the ramp down to the two parking basements.' },
  { id:'1',  label:'1st',  area:3195, plan:'plan-first.jpg',   cap:'First floor plan (all measurements in metres)' },
  { id:'2',  label:'2nd',  area:3195, plan:'plan-typical.jpg', cap:'Typical floor plan (left); fifth floor plan shown on the right' },
  { id:'3',  label:'3rd',  area:3195, plan:'plan-typical.jpg', cap:'Typical floor plan (left); fifth floor plan shown on the right' },
  { id:'4',  label:'4th',  area:3195, plan:'plan-typical.jpg', cap:'Typical floor plan (left); fifth floor plan shown on the right' },
  { id:'5',  label:'5th',  area:2237, plan:'plan-typical.jpg', cap:'Fifth floor plan is the one on the right (includes a refuge area)',
    desc:'A smaller floor because part of the plate is a refuge area. Suits a compact team.' },
  { id:'6',  label:'6th',  area:3195, plan:'plan-typical.jpg', cap:'Typical floor plan (left); fifth floor plan shown on the right' },
  { id:'7',  label:'7th',  area:3195, plan:'plan-typical.jpg', cap:'Typical floor plan (left); fifth floor plan shown on the right' },
  { id:'8',  label:'8th',  area:3195, plan:'plan-typical.jpg', cap:'Typical floor plan (left); fifth floor plan shown on the right' },
  { id:'9',  label:'9th',  area:3195, plan:'plan-typical.jpg', cap:'Typical floor plan (left); fifth floor plan shown on the right' },
  { id:'10', label:'10th', area:3195, plan:'plan-typical.jpg', cap:'Typical floor plan (left); fifth floor plan shown on the right' },
  { id:'11', label:'11th', area:3195, plan:'plan-typical.jpg', cap:'Typical floor plan (left); fifth floor plan shown on the right' },
  { id:'12', label:'12th', area:2842, plan:'plan-upper.jpg',   cap:'Twelfth floor plan is the one on the left',
    desc:'A slightly smaller upper floor with a refuge area beside the office space.' },
  { id:'13', label:'13th', area:3195, plan:'plan-typical.jpg', cap:'Typical floor plan (left); fifth floor plan shown on the right' },
  { id:'14', label:'14th', area:2195, plan:'plan-upper.jpg',   cap:'Fourteenth floor plan is the one on the right (includes a terrace)',
    desc:'The top floor, with an open terrace. The smallest floor in the building.' }
];
const fmt = n => n.toLocaleString('en-IN');
const stack = document.getElementById('stack');

if (stack) {
  const panel = document.querySelector('.floor-panel');
  const fits = a => {
    const lo = Math.floor(a / 100 / 5) * 5, hi = Math.round(a / 80 / 5) * 5;
    return [`About ${lo}–${hi} workstations`, a >= 3000 ? 'Full-floor headquarters' : 'Compact team or branch office', 'Bare shell, ready for fit-out'];
  };
  FLOORS.forEach((f, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.id = f.id;
    b.style.setProperty('--od', FLOORS.length - i); // desktop: 14th on top, ground at bottom
    b.style.setProperty('--oa', i);                 // mobile: ground first
    b.innerHTML = `${f.id === 'G' ? 'Ground' : f.label}<span>${f.area ? fmt(f.area) + ' sq ft' : 'Lobby'}</span>`;
    b.addEventListener('click', () => showFloor(f.id));
    stack.appendChild(b);
  });
  const show = id => {
    const f = FLOORS.find(x => x.id === id);
    stack.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.id === id));
    document.getElementById('fTitle').textContent = f.id === 'G' ? 'Ground floor' : f.label + ' floor';
    document.getElementById('fArea').textContent = f.area ? fmt(f.area) + ' sq ft' : 'Common areas';
    document.getElementById('fDesc').textContent = f.desc ||
      'A typical office floor: one open plate with a lift lobby, furnished toilets and a dedicated store room.';
    const chips = document.getElementById('fFit'); chips.innerHTML = '';
    (f.area ? fits(f.area) : ['Not leasable space', 'Parking in two basements']).forEach(t => {
      const s = document.createElement('span'); s.className = 'chip'; s.textContent = t; chips.appendChild(s);
    });
    const img = document.getElementById('fPlan'); img.src = f.plan; img.alt = f.cap;
    document.getElementById('fCap').textContent = f.cap;
    document.getElementById('fEnquire').href = 'contact.html' + (f.area ? '?floor=' + encodeURIComponent(f.label + ' floor') : '');
    // replay the swap animation
    panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap');
  };
  window.showFloor = show;
  show('8');
}

// ---------- Lightbox (gallery + home mosaic) ----------
const lb = document.getElementById('lightbox');
if (lb) {
  const img = lb.querySelector('img'), cap = lb.querySelector('figcaption');
  document.querySelectorAll('[data-full]').forEach(el => el.addEventListener('click', e => {
    e.preventDefault();
    img.src = el.dataset.full; img.alt = el.dataset.cap; cap.textContent = el.dataset.cap; lb.hidden = false;
  }));
  const close = () => { lb.hidden = true; };
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-close')) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

// ---------- Enquiry form ----------
const form = document.getElementById('enquiry');
if (form) {
  const note = document.getElementById('formNote');
  const sel = document.getElementById('floorSelect');
  const btn = form.querySelector('button[type=submit]');
  const btnLabel = btn.innerHTML;
  FLOORS.filter(f => f.area).forEach(f => { const o = document.createElement('option'); o.textContent = f.label + ' floor'; sel.appendChild(o); });
  const qs = new URLSearchParams(location.search);
  const pre = qs.get('floor');
  if (pre) sel.value = pre;
  const typeSel = form.elements.type;
  const types = { visit: 'Schedule a site visit', plans: 'Request floor plans & brochure', lease: 'Leasing enquiry' };
  if (typeSel && types[qs.get('type')]) typeSel.value = types[qs.get('type')];

  const configured = FORMSPREE_ID && FORMSPREE_ID !== 'YOUR_FORM_ID';

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    let ok = true;
    ['name', 'email', 'phone'].forEach(k => {
      const el = form.elements[k]; el.classList.remove('invalid');
      const bad = !d[k].trim() || (k === 'email' && !/^\S+@\S+\.\S+$/.test(d[k])) || (k === 'phone' && d[k].replace(/\D/g, '').length < 8);
      if (bad) { el.classList.add('invalid'); ok = false; }
    });
    if (!ok) { note.className = 'form-note err'; note.textContent = 'Please enter a valid name, email and phone number.'; return; }
    if (d._gotcha) return; // spam bot filled the hidden field

    // Not set up yet: fall back to the visitor's email app
    if (!configured) {
      const body = [`Enquiry type: ${d.type || '-'}`, `Name: ${d.name}`, `Company: ${d.company || '-'}`, `Email: ${d.email}`, `Phone: ${d.phone}`,
        `Space needed: ${d.size || '-'}`, `Preferred floor: ${d.floor || 'Any'}`, '', d.message || ''].join('\n');
      location.href = 'mailto:sameer.patekar@ilfsindia.com?cc=eanam.khan@ilfsindia.com&subject=' +
        encodeURIComponent('Business Arcade enquiry from ' + d.name) + '&body=' + encodeURIComponent(body);
      note.className = 'form-note ok';
      note.textContent = 'Thanks! Your email app should open with the enquiry ready to send.';
      return;
    }

    btn.disabled = true; btn.innerHTML = '<span class="spin" aria-hidden="true"></span>Sending…';
    note.className = 'form-note'; note.textContent = '';
    const fd = new FormData(form);
    fd.append('_subject', 'Business Arcade enquiry from ' + d.name);
    try {
      const res = await fetch('https://formspree.io/f/' + FORMSPREE_ID, {
        method: 'POST', body: fd, headers: { Accept: 'application/json' }
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      form.innerHTML = `<div class="sent" role="status">
        <div class="tick"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
        <h3>Thank you, ${d.name.replace(/[<>&"]/g, '')}!</h3>
        <p>Your enquiry has reached our leasing team. We usually reply within one working day.</p>
        <p style="color:var(--muted);font-size:.92rem">Need it sooner? Call <a href="tel:+919820607795">+91 98206 07795</a>.</p></div>`;
    } catch (err) {
      btn.disabled = false; btn.innerHTML = btnLabel;
      note.className = 'form-note err';
      note.innerHTML = 'Sorry, the enquiry could not be sent. Please try again, or call <a href="tel:+919820607795">+91 98206 07795</a>.';
    }
  });
}
