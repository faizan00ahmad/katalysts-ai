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

const motion = document.getElementById('motion');
if (!document.getElementById('globe')) motion.remove();
else {
  // Globe: home page only; runs while visible and not paused
  const canvas = document.getElementById('globe'), g = canvas.getContext('2d');
  canvas.width = canvas.height = 880;
  const N = 220, pts = [...Array(N)].map((_, i) => {
    const y = 1 - 2 * (i + .5) / N, q = Math.sqrt(1 - y * y), a = i * 2.39996;
    return [Math.cos(a) * q, y, Math.sin(a) * q];
  });
  const links = [];
  pts.forEach((a, i) => pts.forEach((b, j) => { if (j > i && Math.hypot(a[0]-b[0], a[1]-b[1], a[2]-b[2]) < .34) links.push([i, j]); }));

  let angle = 0, last = 0, frameId = 0, visible = true;
  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function draw() {
    g.clearRect(0, 0, 880, 880);
    const p = pts.map(([x, y, z]) => {
      const X = x * Math.cos(angle) - z * Math.sin(angle), Z = x * Math.sin(angle) + z * Math.cos(angle);
      const Y = y * .94 - Z * .34, D = y * .34 + Z * .94, k = 3 / (3 - D);
      return [440 + X * 280 * k, 440 + Y * 280 * k, (D + 1) / 2];
    });
    for (const [i, j] of links) {
      g.strokeStyle = `rgba(200,85,0,${.05 + p[i][2] * .35})`;
      g.beginPath(); g.moveTo(p[i][0], p[i][1]); g.lineTo(p[j][0], p[j][1]); g.stroke();
    }
    for (const [x, y, d] of p) {
      g.fillStyle = `rgba(225,95,0,${.15 + d * .85})`;
      g.beginPath(); g.arc(x, y, 1.5 + d * 3, 0, 7); g.fill();
    }
  }
  function frame(now) {
    angle += Math.min(now - (last || now), 50) * .00012; last = now; draw();
    frameId = requestAnimationFrame(frame);
  }
  function run() {
    cancelAnimationFrame(frameId); last = 0;
    if (!paused && visible && canvas.offsetParent) frameId = requestAnimationFrame(frame);
  }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }).observe(canvas);
  addEventListener('resize', run);

  const showMotion = () => { motion.textContent = paused ? 'Play animation' : 'Pause animation'; motion.setAttribute('aria-pressed', paused); };
  motion.addEventListener('click', () => { paused = !paused; showMotion(); run(); });
  showMotion(); draw(); run();
}
