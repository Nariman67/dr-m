/* Dr.M: вопросы о цене, сертификат и запись уходят в WhatsApp клиники */
const PHONE = '79604214593';
const wa = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

document.querySelectorAll('[data-ask], [data-wa]').forEach(a => {
  a.href = wa(a.dataset.wa || `Здравствуйте! Подскажите цену: ${a.dataset.ask}.`);
  a.target = '_blank';
  a.rel = 'noopener';
});

document.querySelector('#book').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target), name = f.get('name').trim(), when = f.get('when');
  window.open(wa([
    'Здравствуйте! Хочу записаться.',
    name && `Имя: ${name}.`,
    `Что нужно: ${f.get('what').toLowerCase()}.`,
    `Когда удобно: ${when[0].toLowerCase() + when.slice(1)}.`
  ].filter(Boolean).join('\n')), '_blank', 'noopener');
});

/* тихий снег на первом экране: идёт, только пока его видно */
(() => {
  const c = document.querySelector('#snow'), x = c.getContext('2d');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let W, H, k, flakes = [], run = false, last = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);
  /* одна мягкая снежинка рисуется заранее, потом только копируется */
  const dot = document.createElement('canvas'); dot.width = dot.height = 64;
  const d = dot.getContext('2d'), g = d.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,246,230,1)'); g.addColorStop(.35, 'rgba(255,246,230,.75)'); g.addColorStop(1, 'rgba(255,246,230,0)');
  d.fillStyle = g; d.fillRect(0, 0, 64, 64);

  const size = () => {
    k = Math.min(devicePixelRatio || 1, 1.5);
    W = c.clientWidth; H = c.clientHeight; c.width = W * k; c.height = H * k;
    const n = Math.round(Math.min(90, W * H / 11000));
    flakes = Array.from({ length: n }, () => { const z = Math.random(); return { x: rnd(0, W), y: rnd(0, H), r: 1.6 + z * z * 5.5, v: 16 + z * 34, p: rnd(0, 6.3), a: .35 + z * .5 }; });
  };
  const draw = t => {
    if (!run) return;
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.v * dt; f.p += dt * .7;
      if (f.y > H + 8) { f.y = -8; f.x = rnd(0, W); }
      x.globalAlpha = f.a; x.drawImage(dot, f.x + Math.sin(f.p) * 14 - f.r, f.y - f.r, f.r * 2, f.r * 2);
    }
    requestAnimationFrame(draw);
  };
  size(); addEventListener('resize', size);
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !run) { run = true; last = performance.now(); requestAnimationFrame(draw); }
    else if (!e.isIntersecting) run = false;
  }).observe(c);
})();
