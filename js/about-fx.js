// About: efek mikro. Paralaks foto (mouse), nomor chip, hitung angka teknologi
(() => {
  const root = document.querySelector('.ab');
  if (!root) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const photo = root.querySelector('.ab-photo');
  document.querySelectorAll('#stackList .ab-chip').forEach((el, i) => el.style.setProperty('--i', i));
  if (calm) return;
  if (fine && photo) {
    const clamp = (v) => Math.max(-1, Math.min(1, v));
    root.addEventListener('pointermove', (e) => {
      const r = photo.getBoundingClientRect();
      photo.style.setProperty('--px', clamp((e.clientX - r.left - r.width / 2) / (innerWidth / 2)).toFixed(3));
      photo.style.setProperty('--py', clamp((e.clientY - r.top - r.height / 2) / (innerHeight / 2)).toFixed(3));
      photo.classList.add('is-tilt');
    });
    root.addEventListener('pointerleave', () => {
      photo.classList.remove('is-tilt');
      photo.style.setProperty('--px', 0);
      photo.style.setProperty('--py', 0);
    });
  }
  const cnt = document.getElementById('stackCount');
  const tech = root.querySelector('.ab-tech');
  if (!cnt || !tech) return;
  const to = parseInt(cnt.textContent.replace(/\D/g, ''), 10) || 0;
  const fmt = (n) => '/ ' + String(n).padStart(2, '0');
  cnt.textContent = fmt(0);
  const run = () => {
    const t0 = performance.now() + 800;
    const tick = (t) => {
      const k = Math.min(1, Math.max(0, (t - t0) / 700));
      cnt.textContent = fmt(Math.round(to * k));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (tech.classList.contains('is-visible')) run();
  else new MutationObserver((_, mo) => { if (tech.classList.contains('is-visible')) { mo.disconnect(); run(); } }).observe(tech, { attributes: true, attributeFilter: ['class'] });
})();
