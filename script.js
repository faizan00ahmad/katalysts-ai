// Fill these in before launch.
const BOOKING_URL = '';   // e.g. your calendar booking page
const FORM_ENDPOINT = ''; // a form service or your own backend

document.documentElement.classList.add('js');
document.getElementById('year').textContent = new Date().getFullYear();

if (BOOKING_URL) {
  document.querySelectorAll('.book').forEach(a => { a.href = BOOKING_URL; a.textContent = 'Book a 20-min call'; });
}

// Mobile menu
const menu = document.getElementById('menu'), nav = document.getElementById('nav');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });

// Enquiry form
const form = document.getElementById('form'), status = document.getElementById('status');
form?.addEventListener('submit', async e => {
  e.preventDefault();
  if (form.elements.website.value) return; // spam trap
  if (!FORM_ENDPOINT) { status.textContent = 'Preview only: this form is not connected yet, so nothing was sent.'; return; }
  const button = form.querySelector('button');
  button.disabled = true; status.textContent = 'Sending…';
  try {
    const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(res.status);
    form.reset(); status.textContent = 'Thank you. We will reply within 1 business day.';
  } catch {
    status.textContent = 'That did not send. Please email us instead.';
  }
  button.disabled = false;
});

// Stacking steps and scroll progress
document.querySelectorAll('#process li').forEach((li, i) => li.style.setProperty('--i', i));
const bar = document.getElementById('bar');
const progress = () => { bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`; };
addEventListener('scroll', progress, { passive: true }); progress();

// Workflow diagram: highlights one step at a time while visible and not paused
const motion = document.getElementById('motion'), flow = document.getElementById('flow');
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches, step = 0;
if (!flow) motion.remove();
else {
  const show = () => { motion.textContent = paused ? 'Play animation' : 'Pause animation'; motion.setAttribute('aria-pressed', paused); };
  motion.addEventListener('click', () => { paused = !paused; show(); });
  const light = () => [...flow.children].forEach((li, i) => li.classList.toggle('on', i === step));
  setInterval(() => {
    const r = flow.getBoundingClientRect();
    if (!paused && r.height && r.bottom > 0 && r.top < innerHeight) { step = (step + 1) % flow.children.length; light(); }
  }, 1600);
  show(); light();
}

// Project filter
document.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(o => o.setAttribute('aria-pressed', o === b));
  document.querySelectorAll('.cases article').forEach(a => { a.hidden = b.dataset.filter !== 'All' && a.dataset.kind !== b.dataset.filter; });
}));

// Scripted chat demo
const log = document.getElementById('log');
document.querySelectorAll('[data-ask]').forEach(b => b.addEventListener('click', () => {
  for (const [cls, text] of [['me', b.dataset.ask], ['bot', b.dataset.answer]]) {
    const p = document.createElement('p'); p.className = cls; p.textContent = text; log.append(p);
  }
  while (log.children.length > 7) log.children[1].remove();
}));

// Estimate
const estimate = document.getElementById('estimate');
estimate?.addEventListener('change', () => {
  const kind = estimate.elements.kind, total = kind.value * estimate.elements.size.value;
  document.getElementById('total').textContent = 'From £' + total.toLocaleString('en-GB') + (kind.value === '500' ? ' a month' : '');
});

document.getElementById('print')?.addEventListener('click', () => print());

// Phone button: appears after the first screen, hidden near the form
const dock = document.querySelector('.dock');
const docked = () => {
  const f = document.getElementById('form');
  const r = f?.getBoundingClientRect();
  dock.classList.toggle('show', scrollY > innerHeight * .7 && !(r && r.height && r.top < innerHeight && r.bottom > 0));
};
addEventListener('scroll', docked, { passive: true }); docked();
