// Section Sertifikat: kartu utama gelap + kartu pilihan di kanan + progress bernomor (isi dari CERTS di data.js)
// Field opsional per sertifikat (tampil otomatis kalau diisi): tag, credId, date, skills (array)
I18N.add({
  en: {
    'cert.title': 'Certificates.', 'cert.tag': 'Certificate', 'cert.open': 'Open', 'cert.pick': 'Select',
    'cert.prev': 'Previous certificate', 'cert.next': 'Next certificate', 'cert.go': 'Go to certificate'
  },
  id: {
    'cert.title': 'Sertifikat.', 'cert.tag': 'Sertifikat', 'cert.open': 'Buka', 'cert.pick': 'Pilih',
    'cert.prev': 'Sertifikat sebelumnya', 'cert.next': 'Sertifikat berikutnya', 'cert.go': 'Ke sertifikat'
  }
});

(() => {
  const root = document.getElementById('certs');
  if (typeof CERTS === 'undefined' || !root || !CERTS.length) return;
  const $ = (id) => document.getElementById(id);
  const cardEl = $('ccCard'), strip = $('ccStrip'), prog = $('ccProg'), count = $('ccCount'), prev = $('ccPrev'), next = $('ccNext');
  const n = CERTS.length;
  const lang = () => (document.documentElement.lang === 'id' ? 'id' : 'en');
  const t = (k) => I18N.dict[lang()][k] || k;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pad = (v) => String(v).padStart(2, '0');
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cur = 0, auto = !reduced && n > 1;

  const tagOf = (c) => esc(c.tag || t('cert.tag'));
  const idLine = (c) => [c.credId ? 'ID: ' + esc(c.credId) : '', c.date ? esc(c.date) : ''].filter(Boolean).join(' <i></i> ');

  const renderCard = () => {
    const c = CERTS[cur];
    const id = idLine(c);
    cardEl.innerHTML =
      `<figure class="cc-fig"><img src="${esc(c.image || '')}" alt="${esc(c.title)}" decoding="async" onerror="this.remove()"></figure>` +
      `<div class="cc-txt"><p class="cc-meta"><span class="cc-chip">${pad(cur + 1)} / ${tagOf(c)}</span><span class="cc-yr">${esc(c.year)}</span></p>` +
      `<h3 class="cc-ti">${esc(c.title)}</h3><p class="cc-is">${esc(c.issuer)}</p><p class="cc-de">${esc(c.desc)}</p>` +
      (id ? `<p class="cc-id">${id}</p>` : '') +
      ((c.skills || []).length ? `<ul class="cc-tags">${c.skills.map((s) => `<li class="cc-tg">${esc(s)}</li>`).join('')}</ul>` : '') +
      (c.url ? `<div class="cc-act"><span class="cc-bw"><a class="cc-open" href="${esc(c.url)}" target="_blank" rel="noopener">${esc(t('cert.open'))}${ARROW}</a></span></div>` : '') +
      `</div>`;
  };

  const renderStrip = () => {
    const rest = [];
    for (let k = 1; k < n; k++) rest.push((cur + k) % n);
    strip.innerHTML = rest.map((i, k) => {
      const c = CERTS[i];
      return `<button type="button" class="cc-side" data-i="${i}" style="--i:${k}" aria-label="${esc(t('cert.go'))} ${pad(i + 1)}: ${esc(c.title)}"><span class="cc-si">` +
        `<span class="cc-n" aria-hidden="true">${pad(i + 1)}</span>` +
        `<span class="cc-meta"><span class="cc-chip cc-chip--ink">${tagOf(c)}</span><span class="cc-yr">${esc(c.year)}</span></span>` +
        `<span class="cc-ti">${esc(c.title)}</span><span class="cc-is">${esc(c.issuer)}</span><span class="cc-de">${esc(c.desc)}</span>` +
        `<span class="cc-foot">${esc(t('cert.pick'))}${ARROW}</span></span></button>`;
    }).join('');
    strip.hidden = n < 2;
  };

  const buildProg = () => {
    prog.style.setProperty('--n', n);
    prog.hidden = n < 2;
    prog.innerHTML = CERTS.map((c, i) =>
      `<button type="button" class="cc-node" data-i="${i}" aria-label="${esc(t('cert.go'))} ${pad(i + 1)}: ${esc(c.title)}"><span>${pad(i + 1)}</span></button>` +
      (i < n - 1 ? '<span class="cc-seg" aria-hidden="true"><i class="cc-fill"></i></span>' : '')
    ).join('') + '<i class="cc-tick" aria-hidden="true"></i>';
  };

  const markProg = () => {
    prog.querySelectorAll('.cc-node').forEach((el, i) => {
      el.classList.toggle('is-on', i === cur);
      if (i === cur) el.setAttribute('aria-current', 'true'); else el.removeAttribute('aria-current');
    });
    prog.querySelectorAll('.cc-seg').forEach((el, i) => {
      el.classList.toggle('is-done', i < cur);
      el.classList.toggle('is-next', i === cur);
    });
    // ganti elemen penghitung waktu supaya animasinya mulai dari nol lagi
    const old = prog.querySelector('.cc-tick');
    const fresh = document.createElement('i');
    fresh.className = 'cc-tick'; fresh.setAttribute('aria-hidden', 'true');
    old ? old.replaceWith(fresh) : prog.append(fresh);
  };

  const EASE = 'cubic-bezier(.22, .61, .36, 1)';
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let token = 0;

  const draw = (i) => {
    cur = ((i % n) + n) % n;
    renderCard();
    renderStrip();
    markProg();
    count.textContent = `${pad(cur + 1)} / ${pad(n)}`;
    prev.setAttribute('aria-label', t('cert.prev'));
    next.setAttribute('aria-label', t('cert.next'));
  };

  // kartu pilihan yang masih ada meluncur ke posisi barunya (bukan muncul ulang)
  const glide = (before) => {
    [...strip.children].forEach((el) => {
      const old = before.get(el.dataset.i), r = el.getBoundingClientRect();
      if (!r.width) return;
      if (old && old.width) {
        const dx = old.left - r.left, dy = old.top - r.top;
        if (dx || dy) el.animate([{ translate: `${dx}px ${dy}px` }, { translate: '0 0' }], { duration: 700, easing: EASE });
      } else {
        el.animate([{ opacity: 0, translate: '40px 0' }, { opacity: 1, translate: '0 0' }], { duration: 700, delay: 150, easing: EASE, fill: 'backwards' });
      }
    });
  };

  const select = (i, o = {}) => {
    const id = ++token;
    if (o.animate === false || calm() || !cardEl.children.length) { draw(i); return; }
    // 1) isi lama memudar pelan ke kiri  2) isi baru masuk dari kanan
    [...cardEl.children].forEach((el) => el.animate(
      [{ opacity: 1, translate: '0 0' }, { opacity: 0, translate: '-16px 0' }],
      { duration: 200, easing: 'ease-in', fill: 'forwards' }));
    setTimeout(() => {
      if (id !== token) return;
      const before = new Map([...strip.children].map((el) => [el.dataset.i, el.getBoundingClientRect()]));
      draw(i);
      [...cardEl.children].forEach((el) => el.animate(
        [{ opacity: 0, translate: '20px 0' }, { opacity: 1, translate: '0 0' }],
        { duration: 600, easing: EASE, fill: 'backwards' }));
      glide(before);
    }, 200);
  };

  // putar otomatis: berhenti total begitu pengunjung menyentuh kontrol
  const setAuto = (on) => { auto = on; root.classList.toggle('is-auto', on); };
  const manual = (fn) => (e) => { setAuto(false); fn(e); };

  const bind = () => {
    prev.addEventListener('click', manual(() => select(cur - 1)));
    next.addEventListener('click', manual(() => select(cur + 1)));
    strip.addEventListener('click', manual((e) => { const b = e.target.closest('.cc-side'); if (b) select(+b.dataset.i); }));
    prog.addEventListener('click', manual((e) => { const b = e.target.closest('.cc-node'); if (b) select(+b.dataset.i); }));
    strip.addEventListener('touchstart', () => setAuto(false), { passive: true });
    // penghitung waktu selesai -> kartu berikutnya (berhenti di sertifikat terakhir)
    prog.addEventListener('animationend', (e) => {
      if (e.animationName !== 'ccTick' || !auto) return;
      if (cur < n - 1) select(cur + 1); else setAuto(false);
    });
    const hold = (on) => root.classList.toggle('is-hold', on);
    root.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hold(true); });
    root.addEventListener('pointerleave', () => hold(false));
    root.addEventListener('focusin', () => hold(true));
    root.addEventListener('focusout', () => hold(false));
    // hanya jalan saat section terlihat dan tab aktif
    let seen = false;
    const run = () => root.classList.toggle('is-run', seen && !document.hidden);
    new IntersectionObserver((es) => { seen = es[0].isIntersecting; run(); }, { threshold: 0.35 }).observe(root);
    document.addEventListener('visibilitychange', run);
    document.addEventListener('langchange', () => select(cur, { animate: false }));
  };

  // muat semua gambar di awal supaya tidak muncul tiba-tiba saat kartu berganti
  (window.requestIdleCallback || setTimeout)(() => CERTS.forEach((c) => { if (c.image) new Image().src = c.image; }));

  buildProg();
  setAuto(auto);
  select(0, { animate: false });
  bind();
})();
