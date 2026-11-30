/* Business Arcade – shared scripts (each block only runs if its elements exist on the page) */

// Mobile menu
const menuBtn = document.getElementById('menuBtn'), nav = document.getElementById('nav');
if (menuBtn) menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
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
    const img = document.getElementById('fPlan'); img.src = 'images/' + f.plan; img.alt = f.cap;
    document.getElementById('fCap').textContent = f.cap;
    document.getElementById('fEnquire').href = 'contact.html' + (f.area ? '?floor=' + encodeURIComponent(f.label + ' floor') : '');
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
  FLOORS.filter(f => f.area).forEach(f => { const o = document.createElement('option'); o.textContent = f.label + ' floor'; sel.appendChild(o); });
  const pre = new URLSearchParams(location.search).get('floor');
  if (pre) sel.value = pre;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    let ok = true;
    ['name', 'email', 'phone'].forEach(k => {
      const el = form.elements[k]; el.classList.remove('invalid');
      const bad = !d[k].trim() || (k === 'email' && !/^\S+@\S+\.\S+$/.test(d[k])) || (k === 'phone' && d[k].replace(/\D/g, '').length < 8);
      if (bad) { el.classList.add('invalid'); ok = false; }
    });
    if (!ok) { note.className = 'form-note err'; note.textContent = 'Please enter a valid name, email and phone number.'; return; }
    const body = [`Name: ${d.name}`, `Company: ${d.company || '-'}`, `Email: ${d.email}`, `Phone: ${d.phone}`,
      `Space needed: ${d.size || '-'}`, `Preferred floor: ${d.floor || 'Any'}`, '', d.message || ''].join('\n');
    location.href = 'mailto:sameer.patekar@ilfsindia.com?cc=eanam.khan@ilfsindia.com&subject=' +
      encodeURIComponent('Business Arcade enquiry from ' + d.name) + '&body=' + encodeURIComponent(body);
    note.className = 'form-note ok';
    note.textContent = 'Thanks! Your email app should open with the enquiry ready to send.';
  });
}
