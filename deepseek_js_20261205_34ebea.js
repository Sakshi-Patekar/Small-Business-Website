// Mobile nav
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
navToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

document.getElementById('galleryGrid')?.addEventListener('click', (e) => {
  const btn = e.target.closest('.gallery-item');
  if (!btn) return;
  const full = btn.dataset.full;
  if (full) { lightboxImg.src = full; lightboxImg.alt = btn.querySelector('img')?.alt || 'Gallery image'; }
  else { lightboxImg.src = ''; lightboxImg.alt = ''; }
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
});
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImg.src = '';
}
lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

// Form status (works with Formspree AJAX)
const form = document.getElementById('inquiryForm');
const formNote = document.getElementById('formNote');
form?.addEventListener('submit', async (e) => {
  if (!form.action.includes('formspree.io')) return; // let non-AJAX fallback submit normally
  e.preventDefault();
  formNote.textContent = 'Sending…';
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form),
    });
    if (res.ok) { form.reset(); formNote.textContent = 'Thank you—we’ll be in touch shortly.'; }
    else { formNote.textContent = 'Something went wrong. Please email us directly.'; }
  } catch {
    formNote.textContent = 'Network error. Please email us directly.';
  }
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();