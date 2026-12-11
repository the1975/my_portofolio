// Section Galeri: papan foto miring + lightbox (isi dari MOMENTS di data.js)
// Field opsional per momen: cat (kategori filter, bawaan = kicker), place (lokasi), images (array foto; bawaan = [image])
I18N.add({
  en: { 'gal.title': 'Gallery.', 'gal.all': 'All', 'gal.photo': 'Photo', 'gal.open': 'Open', 'gal.close': 'Close', 'gal.prev': 'Previous photo', 'gal.next': 'Next photo', 'gal.goto': 'Go to photo' },
  id: { 'gal.title': 'Galeri.', 'gal.all': 'Semua', 'gal.photo': 'Foto', 'gal.open': 'Buka', 'gal.close': 'Tutup', 'gal.prev': 'Foto sebelumnya', 'gal.next': 'Foto berikutnya', 'gal.goto': 'Ke foto' }
});

(() => {
  const root = document.getElementById('moments');
  if (typeof MOMENTS === 'undefined' || !root || !MOMENTS.length) return;
  const $ = (id) => document.getElementById(id);
  const board = $('glBoard'), fil = $('glFilter'), dlg = $('glModal');
  const lang = () => (document.documentElement.lang === 'id' ? 'id' : 'en');
  const t = (k) => I18N.dict[lang()][k] || k;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pad = (v) => String(v).padStart(2, '0');
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE = 'cubic-bezier(.22, .61, .36, 1)';

  const items = MOMENTS.map((m, i) => ({
    ...m, no: i + 1, cat: m.cat || m.kicker || '',
    photos: (m.images && m.images.length) ? m.images : (m.image ? [m.image] : [])
  }));
  const cats = [...new Set(items.map((m) => m.cat).filter(Boolean))];
  let cat = 'all', shown = items, token = 0;

  /* ---------- susunan papan (persis mockup untuk 5 foto; 4, 3, 2, 1 menyesuaikan) ---------- */
  const layout = (n) => {
    if (n === 1) return { tiles: [['S', '0%', '0%', '100%', '100%']], backs: [] };
    if (n === 2) return { tiles: [['H1', '0%', '0%', 'calc(50% + 20px)', '100%'], ['H2', 'calc(50% - 7px)', '0%', 'calc(50% + 7px)', '100%']], backs: [['0%', '0%', 'calc(50% + 20px)', '100%']] };
    const Lr = n === 3 ? '40%' : '31.95%';
    const Rl = n >= 4 ? '68.14%' : '100% + 12px';
    const mw = (o) => `calc(${Rl} - 12px - ${Lr} + ${o}px)`;
    const rw = `calc(100% - ${Rl})`;
    const tiles = [['L', '0%', '0%', Lr, '100%'], ['M1', `calc(${Lr} - 6px)`, '.2%', mw(6), '50.5%'], ['M2', `calc(${Lr} - 27px)`, '49.3%', mw(27), '50.7%']];
    const backs = [['0%', '0%', Lr, '100%']];
    if (n === 4) { tiles.push(['R', Rl, '0%', rw, '100%']); backs.push([Rl, '0%', rw, '100%']); }
    if (n === 5) { tiles.push(['R1', Rl, '.2%', rw, '37%'], ['R2', Rl, '35.5%', rw, '64.5%']); backs.push([Rl, '0%', rw, '100%']); }
    return { tiles, backs };
  };
  const rect = (a) => `--l:${a[0]};--t:${a[1]};--w:${a[2]};--h:${a[3]}`;

  const tagText = (m, lead) => `${pad(m.no)} / ${m.cat}` + (lead ? ` • ${[m.place, m.year].filter(Boolean).join(', ')}` : '');

  const renderFilter = () => {
    fil.innerHTML = ['all', ...cats].map((c) =>
      `<button type="button" class="gl-f${c === cat ? ' is-on' : ''}" data-c="${esc(c)}" aria-pressed="${c === cat}"><span>${c === 'all' ? esc(t('gal.all')) : esc(c)}</span></button>`
    ).join('');
  };

  const renderBoard = () => {
    let k = 0;
    const blocks = [];
    for (let i = 0; i < shown.length; i += 5) blocks.push(shown.slice(i, i + 5));
    board.innerHTML = blocks.map((chunk) => {
      const L = layout(chunk.length);
      const backs = L.backs.map((b) => `<span class="gl-bk" aria-hidden="true" style="${rect(b)}"></span>`).join('');
      const tiles = chunk.map((m, j) => {
        const r = L.tiles[j];
        const wide = j > 0 && j === chunk.length - 1 && (chunk.length - 1) % 2 === 1;
        return `<div class="gl-t gl-r-${r[0]}${j === 0 ? ' is-lead' : ''}${wide ? ' is-wide' : ''}" style="${rect(r.slice(1))};--i:${k++}">` +
          `<button type="button" class="gl-tb" data-i="${m.no - 1}" aria-label="${esc(t('gal.open'))}: ${esc(m.title)}">` +
          `<span class="gl-img">${m.photos[0] ? `<img src="${esc(m.photos[0])}" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : ''}</span>` +
          `<span class="gl-no">${esc(tagText(m, j === 0))}</span><span class="gl-cap">${esc(m.title)}</span></button></div>`;
      }).join('');
      return `<div class="gl-blk">${backs}${tiles}</div>`;
    }).join('');
  };

  const setFilter = async (c) => {
    if (c === cat) return;
    const id = ++token;
    cat = c;
    shown = c === 'all' ? items : items.filter((m) => m.cat === c);
    renderFilter();
    if (!calm()) {
      const old = [...board.querySelectorAll('.gl-t, .gl-bk')];
      await Promise.all(old.map((el, k) => el.animate(
        [{ opacity: 1 }, { opacity: 0, translate: '0 -12px' }],
        { duration: 280, delay: k * 30, easing: 'ease-in', fill: 'forwards' }).finished.catch(() => {})));
      if (id !== token) return;
    }
    board.classList.remove('is-in');
    renderBoard();
    void board.offsetWidth;
    requestAnimationFrame(() => board.classList.add('is-in'));
  };

  /* ---------- lightbox ---------- */
  const el = {
    mc: $('glMC'), ml: $('glML'), mn: $('glMN'), ph: $('glPh'), dots: $('glDots'), prev: $('glP'), next: $('glN'),
    ti: $('glMT'), sub: $('glMS'), de: $('glMD'), tg: $('glMG'), x: $('glX'),
    ov: dlg.querySelector('.gl-ov'), box: dlg.querySelector('.gl-box'), back: dlg.querySelector('.gl-mback')
  };
  let cur = 0, ph = 0, closing = false;

  const sync = () => {
    const m = items[cur], n = m.photos.length;
    el.mn.textContent = `${t('gal.photo')} ${ph + 1} / ${n}`;
    el.dots.querySelectorAll('.gl-dot').forEach((d, i) => d.classList.toggle('is-on', i === ph));
  };

  const fill = () => {
    const m = items[cur], n = m.photos.length;
    el.mc.textContent = `${pad(m.no)} / ${m.cat}`;
    el.ml.textContent = '• ' + [m.place, m.year].filter(Boolean).join(', ');
    el.ti.textContent = m.title;
    el.sub.textContent = (m.tags || []).join(' • ');
    el.de.textContent = m.desc || '';
    el.tg.innerHTML = [m.place, m.year, m.cat].filter(Boolean).map((s) => `<li>${esc(s)}</li>`).join('');
    el.mn.hidden = el.dots.hidden = el.prev.hidden = el.next.hidden = n < 2;
    el.dots.innerHTML = m.photos.map((_, i) => `<button type="button" class="gl-dot" data-p="${i}" aria-label="${esc(t('gal.goto'))} ${i + 1}"></button>`).join('');
    el.x.setAttribute('aria-label', t('gal.close'));
    el.prev.setAttribute('aria-label', t('gal.prev'));
    el.next.setAttribute('aria-label', t('gal.next'));
    sync();
  };

  const showPhoto = (i, dir = 0, first = false) => {
    const m = items[cur], n = m.photos.length;
    if (!n) { el.ph.innerHTML = ''; return; }
    ph = ((i % n) + n) % n;
    const old = el.ph.querySelector('img');
    const img = new Image();
    img.alt = m.title; img.decoding = 'async'; img.src = m.photos[ph];
    img.onerror = () => img.remove();
    el.ph.append(img);
    if (!calm() && !first && old) {
      const dx = 28 * (dir || 1);
      const gone = () => old.remove();
      old.animate([{ opacity: 1, translate: '0 0' }, { opacity: 0, translate: `${-dx}px 0` }], { duration: 260, easing: 'ease-in', fill: 'forwards' }).finished.then(gone, gone);
      img.animate([{ opacity: 0, translate: `${dx}px 0` }, { opacity: 1, translate: '0 0' }], { duration: 640, easing: EASE, fill: 'backwards' });
    } else if (old) old.remove();
    if (n > 1) [ph + 1, ph - 1].forEach((k) => { new Image().src = m.photos[(k + n) % n]; });
    sync();
  };
  const step = (d) => { if (items[cur].photos.length > 1) showPhoto(ph + d, d); };

  const openM = (idx) => {
    cur = idx; ph = 0; closing = false;
    dlg.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    fill(); showPhoto(0, 0, true);
    document.documentElement.classList.add('gl-lock');
    dlg.showModal();
    el.x.focus({ preventScroll: true });
    if (calm()) return;
    el.ov.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: 'ease-out' });
    el.box.animate([{ opacity: 0, translate: '0 28px', scale: .975 }, { opacity: 1, translate: '0 0', scale: 1 }], { duration: 750, easing: EASE });
    el.back.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(-2deg)' }], { duration: 1200, delay: 100, easing: EASE, fill: 'backwards' });
    el.ph.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 900, delay: 180, easing: EASE, fill: 'backwards' });
    const im = el.ph.querySelector('img');
    if (im) im.animate([{ scale: 1.14 }, { scale: 1 }], { duration: 1500, delay: 180, easing: EASE });
    dlg.querySelectorAll('.gl-mh > *, .gl-mf > *').forEach((x, k) =>
      x.animate([{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0' }], { duration: 650, delay: 280 + k * 45, easing: EASE, fill: 'backwards' }));
  };

  const closeM = () => {
    if (!dlg.open || closing) return;
    closing = true;
    const done = () => { dlg.close(); dlg.getAnimations({ subtree: true }).forEach((a) => a.cancel()); document.documentElement.classList.remove('gl-lock'); closing = false; };
    if (calm()) { done(); return; }
    el.ov.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 280, easing: 'ease-in', fill: 'forwards' });
    el.box.animate([{ opacity: 1, translate: '0 0', scale: 1 }, { opacity: 0, translate: '0 16px', scale: .985 }], { duration: 280, easing: 'ease-in', fill: 'forwards' }).finished.then(done, done);
  };

  /* ---------- event ---------- */
  fil.addEventListener('click', (e) => { const b = e.target.closest('.gl-f'); if (b) setFilter(b.dataset.c); });
  board.addEventListener('click', (e) => { const b = e.target.closest('.gl-tb'); if (b) openM(+b.dataset.i); });
  el.x.addEventListener('click', closeM);
  el.prev.addEventListener('click', () => step(-1));
  el.next.addEventListener('click', () => step(1));
  el.dots.addEventListener('click', (e) => { const b = e.target.closest('.gl-dot'); if (b) { const p = +b.dataset.p; showPhoto(p, p > ph ? 1 : -1); } });
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target === el.ov) closeM(); });
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); closeM(); });
  dlg.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1); });
  let sx = null;
  el.ph.addEventListener('pointerdown', (e) => { sx = e.clientX; });
  el.ph.addEventListener('pointerup', (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 40) step(e.clientX < sx ? 1 : -1); sx = null; });
  el.ph.addEventListener('pointercancel', () => { sx = null; });
  document.addEventListener('langchange', () => { renderFilter(); renderBoard(); board.classList.add('is-in'); if (dlg.open) fill(); });

  /* ---------- mulai ---------- */
  renderFilter();
  renderBoard();
  if ('IntersectionObserver' in window && !calm()) {
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { board.classList.add('is-in'); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(board);
  } else board.classList.add('is-in');
})();
