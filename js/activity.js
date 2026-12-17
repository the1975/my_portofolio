// Section Aktivitas: kontribusi GitHub + kartu Spotify "On Repeat" (3 playlist, pilih lewat tab)
// Data utama: data/activity.json (diisi otomatis GitHub Action). Cadangan GitHub: langsung dari internet.
I18N.add({
  en: {
    'act.title': 'Activity.', 'act.sub': 'CONTRIBUTIONS & PLAYLIST', 'act.sync': 'LIVE SYNC', 'act.off': 'OFFLINE',
    'act.contrib': 'Contributions', 'act.streak': 'Active streak', 'act.repos': 'Repositories', 'act.days': 'DAYS',
    'act.less': 'Less', 'act.more': 'More', 'act.gh': 'Open GitHub', 'act.sp': 'Open Spotify', 'act.repeat': 'ON REPEAT', 'act.heat': 'Contribution calendar'
  },
  id: {
    'act.title': 'Aktivitas.', 'act.sub': 'KONTRIBUSI & PLAYLIST', 'act.sync': 'LIVE SYNC', 'act.off': 'OFFLINE',
    'act.contrib': 'Kontribusi', 'act.streak': 'Streak aktif', 'act.repos': 'Repositori', 'act.days': 'HARI',
    'act.less': 'Less', 'act.more': 'More', 'act.gh': 'Buka GitHub', 'act.sp': 'Buka Spotify', 'act.repeat': 'ON REPEAT', 'act.heat': 'Kalender kontribusi'
  }
});

(() => {
  const root = document.getElementById('activity');
  if (!root) return;
  const $ = (id) => document.getElementById(id);
  const S = typeof SITE !== 'undefined' ? SITE : {};
  const user = S.github || '';
  const lang = () => (document.documentElement.lang === 'id' ? 'id' : 'en');
  const t = (k) => I18N.dict[lang()][k] || k;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pad = (v) => String(v).padStart(2, '0');
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = (n) => Number(n).toLocaleString(lang() === 'id' ? 'id-ID' : 'en-US');
  const MONTHS = { id: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'], en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] };
  const DAYS = { id: ['Sen', 'Rab', 'Jum'], en: ['Mon', 'Wed', 'Fri'] };
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';

  const el = {
    grid: $('acGrid'), handle: $('acHandle'), hm: $('acHm'), nums: [$('acN1'), $('acN2'), $('acN3')], langs: $('acLangs'),
    sync: $('acSync'), syncT: $('acSyncT'), gh: $('acGh'), sw: $('acSw'), pl: $('acPl'), pt: $('acPt'), tracks: $('acTracks'), sp: $('acSp')
  };
  const ghUrl = (S.links && S.links.github) || `https://github.com/${user}`;
  el.gh.href = ghUrl;
  el.handle.textContent = `@${user}`;

  /* ---------- data: file hasil GitHub Action dulu, cadangannya langsung dari internet ---------- */
  const KEY = `ac:v2:${user}`, TTL = 30 * 60 * 1000;
  const get = async (url, opt = {}) => {
    const c = new AbortController(), id = setTimeout(() => c.abort(), 9000);
    try { const r = await fetch(url, { signal: c.signal, headers: { Accept: 'application/json' }, ...opt }); if (!r.ok) throw new Error(r.status); return await r.json(); }
    finally { clearTimeout(id); }
  };
  const topLangs = (repos) => {
    const m = {};
    repos.filter((r) => !r.fork && r.language).forEach((r) => { m[r.language] = (m[r.language] || 0) + 1; });
    return Object.entries(m).sort((a, b) => b[1] - a[1]);
  };
  const fromFile = async () => {
    try { const j = await get('data/activity.json', { cache: 'no-cache' }); return j && typeof j === 'object' ? j : null; } catch (e) { return null; }
  };
  const liveGithub = async () => {
    let cache = null;
    try { cache = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* abaikan */ }
    if (cache && cache.days && Date.now() - cache.t < TTL) return cache;
    const [c, p, r] = await Promise.allSettled([
      get(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`),
      get(`https://api.github.com/users/${user}`),
      get(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`)
    ]);
    const out = {
      t: Date.now(),
      days: c.status === 'fulfilled' && c.value && c.value.contributions ? c.value.contributions.map((d) => [d.date, d.count, d.level]) : null,
      repoCount: p.status === 'fulfilled' && p.value ? p.value.public_repos : (r.status === 'fulfilled' && Array.isArray(r.value) ? r.value.length : null),
      langs: r.status === 'fulfilled' && Array.isArray(r.value) ? topLangs(r.value) : null
    };
    if (out.days) { try { localStorage.setItem(KEY, JSON.stringify(out)); } catch (e) { /* abaikan */ } } // simpan hanya kalau lengkap
    return out;
  };
  // data/activity.json bisa berisi banyak playlist ({playlists:[...]}) atau format lama satu playlist ({tracks:[...]})
  const lists = (sp) => {
    if (!sp) return null;
    const a = Array.isArray(sp.playlists) ? sp.playlists : ((sp.tracks || []).length ? [sp] : []);
    const ok = a.filter((p) => p && (p.tracks || []).length);
    return ok.length ? ok : null;
  };
  const load = async () => {
    const file = await fromFile();
    const gh = { ...((file && file.github) || {}) };
    let stale = false;
    if (!gh.days || !gh.days.length) {
      const live = await liveGithub();
      ['days', 'repoCount', 'langs'].forEach((k) => { if ((gh[k] === undefined || gh[k] === null) && live[k] != null) gh[k] = live[k]; });
    } else {
      stale = gh.days[gh.days.length - 1][0] < ymd(today()); // data file lebih lama dari hari ini -> segarkan di belakang layar
    }
    const sp = lists(file && file.spotify);
    if (!(gh.days || gh.repoCount != null || gh.langs) && !sp) return null;
    return { days: gh.days || null, repoCount: gh.repoCount != null ? gh.repoCount : null, langs: gh.langs || null, spotify: sp, live: true, stale };
  };

  /* ---------- kalender ---------- */
  const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  let map = new Map(), cols = 0, state = null;
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };

  const buildHm = () => {
    const W = el.hm.clientWidth || 600;
    const n = Math.max(12, Math.min(40, Math.floor((W - 36) / 17)));
    cols = n;
    el.hm.style.setProperty('--cols', n);
    const tdy = today();
    const first = addDays(tdy, -((tdy.getDay() + 6) % 7) - (n - 1) * 7);
    const mo = MONTHS[lang()];
    let h = '', prev = -1;
    for (let c = 0; c < n; c++) {
      const mi = addDays(first, c * 7).getMonth();
      if (mi !== prev) {
        if (mi % 2 === 0) h += `<span class="ac-mo" style="grid-column:${c + 2} / span ${Math.min(3, n - c)}">${mo[mi]}</span>`;
        prev = mi;
      }
    }
    [0, 2, 4].forEach((r, k) => { h += `<span class="ac-dy" style="grid-row:${r + 2}">${DAYS[lang()][k]}</span>`; });
    for (let c = 0; c < n; c++) for (let r = 0; r < 7; r++) {
      const d = addDays(first, c * 7 + r), key = ymd(d), v = map.get(key);
      h += `<i class="ac-c l${v ? v[2] : 0}${d > tdy ? ' is-fut' : ''}" data-d="${key}" style="--c:${c};--r:${r}"${v && v[1] ? ` title="${v[1]} ${esc(t('act.contrib').toLowerCase())} · ${key}"` : ''}></i>`;
    }
    el.hm.innerHTML = h;
  };

  const paintLevels = () => {
    el.hm.querySelectorAll('.ac-c').forEach((c) => {
      const v = map.get(c.dataset.d);
      c.className = `ac-c l${v ? v[2] : 0}${c.classList.contains('is-fut') ? ' is-fut' : ''}`;
      if (v && v[1]) c.title = `${v[1]} ${t('act.contrib').toLowerCase()} · ${c.dataset.d}`;
    });
  };

  /* ---------- angka, bahasa, label ---------- */
  const figures = () => {
    if (!state) return [null, null, null];
    const year = String(new Date().getFullYear());
    let total = 0;
    map.forEach((v, k) => { if (k.startsWith(year)) total += v[1]; });
    let last = null;
    map.forEach((v, k) => { if (!last || k > last) last = k; });
    let d = today(), streak = 0;
    if (last && last < ymd(d)) d = new Date(last + 'T00:00:00'); // data berhenti di hari lain: hitung sampai hari itu
    if (!(map.get(ymd(d)) || [0, 0])[1]) d = addDays(d, -1);
    while ((map.get(ymd(d)) || [0, 0])[1] > 0) { streak++; d = addDays(d, -1); }
    return [state.days ? total : null, state.days ? streak : null, state.repoCount];
  };

  const paintText = () => {
    const year = new Date().getFullYear();
    const labels = [`${t('act.contrib')} (${year})`, t('act.streak'), t('act.repos')];
    el.nums.forEach((n, i) => { n.closest('.ac-sti').querySelector('.ac-l').textContent = labels[i]; });
    $('acUnit').textContent = ' ' + t('act.days');
    const off = state === false || (!!state && !state.live);
    el.syncT.textContent = off ? t('act.off') : t('act.sync');
    el.sync.classList.toggle('is-off', off);
    el.hm.setAttribute('aria-label', t('act.heat'));
    $('acLess').textContent = t('act.less');
    $('acMore').textContent = t('act.more');
  };

  const paintLangs = () => {
    const ls = state && state.langs ? state.langs : [];
    const tot = ls.reduce((a, b) => a + b[1], 0);
    if (!tot) { el.langs.hidden = true; return; }
    const top = ls.slice(0, 3).map(([n, c]) => [n, Math.round((c / tot) * 100)]);
    const rest = ls.slice(3).reduce((a, b) => a + b[1], 0);
    if (rest) top.push(['Other', Math.max(0, 100 - top.reduce((a, b) => a + b[1], 0))]);
    el.langs.hidden = false;
    el.langs.innerHTML = top.map(([n, p], i) => `<li class="ac-lang" style="--k:${i}">${esc(n)} ${p}%</li>`).join('');
  };

  const countUp = (node, to) => {
    if (to === null || to === undefined) { node.textContent = '—'; return; }
    if (calm()) { node.textContent = fmt(to); return; }
    const t0 = performance.now(), ms = 1400;
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / ms);
      node.textContent = fmt(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  /* ---------- Spotify ---------- */
  // 3 playlist dari PLAYLISTS (data.js) selalu muncul sebagai tab.
  // Ada daftar lagu dari data/activity.json -> tampil sebagai daftar; ketuk lagu = putar di pemutar Spotify di dalam kartu.
  // Belum ada datanya -> otomatis tampil pemutar playlist resmi Spotify (tetap bisa diputar dari situs).
  const MANUAL = typeof ON_REPEAT !== 'undefined' ? ON_REPEAT : {};
  const PL = typeof PLAYLISTS !== 'undefined' ? PLAYLISTS : [];
  const box = document.getElementById('acPlayer');
  const EASE = 'cubic-bezier(.22, .61, .36, 1)';
  const EQ = '<span class="ac-eq" aria-hidden="true"><i></i><i></i><i></i></span>';
  let plIdx = -1, plTok = 0;
  const plUrl = (name) => {
    const p = PL.find((x) => x.name === name) || PL[0];
    return p ? `https://open.spotify.com/playlist/${p.id}` : 'https://open.spotify.com';
  };
  const trackId = (u) => { const m = /\/track\/([A-Za-z0-9]+)/.exec(u || ''); return m ? m[1] : ''; };
  const embedUrl = (kind, id) => `https://open.spotify.com/embed/${kind}/${id}?utm_source=generator&theme=0`;
  const sources = () => {
    const auto = (state && state.spotify) || [];
    if (!PL.length) return auto.length ? auto : ((MANUAL.tracks || []).length ? [{ name: MANUAL.playlist || '', title: MANUAL.title || '', url: MANUAL.url || '', tracks: MANUAL.tracks }] : []);
    const by = new Map(auto.map((p) => [p.name, p]));
    if (auto.length === 1 && !auto[0].name) by.set(PL[0].name, auto[0]); // format lama: satu playlist tanpa nama
    return PL.map((p) => { const a = by.get(p.name) || {}; return { ...a, name: p.name, id: p.id, tracks: a.tracks || [] }; });
  };
  const rowsHtml = (tracks) => tracks.slice(0, 5).map((r, i) => {
    const id = trackId(r.url);
    const tag = id ? 'button' : (r.url ? 'a' : 'div');
    const at = id ? ` type="button" data-i="${i}" data-id="${id}" aria-label="${esc(r.title)}"` : (r.url ? ` href="${esc(r.url)}" target="_blank" rel="noopener"` : '');
    return `<li class="ac-r${i === 0 ? ' is-on' : ''}" style="--k:${i}"><${tag} class="ac-ri"${at}>` +
      `<span class="ac-ix">${i === 0 ? EQ : pad(i + 1)}</span>` +
      `<span class="ac-cv">${r.cover ? `<img src="${esc(r.cover)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}</span>` +
      `<span class="ac-rt"><b>${esc(r.title)}</b><small>${esc(r.artist || '')}</small></span><span class="ac-tm">${esc(r.time || '')}</span></${tag}></li>`;
  }).join('');

  const closePlayer = () => { box.hidden = true; const f = box.querySelector('iframe'); if (f) f.remove(); };
  const showEmbed = (kind, id, h) => {
    if (!id) { closePlayer(); return; }
    const url = embedUrl(kind, id);
    let f = box.querySelector('iframe');
    if (!f) {
      f = document.createElement('iframe');
      f.title = 'Spotify'; f.loading = 'lazy';
      f.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
      box.append(f);
    }
    f.style.height = h + 'px';
    if (f.getAttribute('src') !== url) f.setAttribute('src', url);
    const was = box.hidden;
    box.hidden = false;
    if (was && !calm()) box.animate([{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0' }], { duration: 600, easing: EASE });
  };
  const markRow = (i) => {
    [...el.tracks.children].forEach((li, k) => { li.classList.toggle('is-on', k === i); const ix = li.querySelector('.ac-ix'); if (ix) ix.innerHTML = k === i ? EQ : pad(k + 1); });
  };

  const fillPlaylist = (p, many) => {
    el.pl.textContent = (!many && MANUAL.title) || p.title || p.name || '';
    el.sp.href = (!many && MANUAL.url) || p.url || plUrl(p.name);
    const has = p.tracks.length > 0;
    el.tracks.hidden = !has;
    el.tracks.innerHTML = has ? rowsHtml(p.tracks) : '';
    if (has) closePlayer(); else showEmbed('playlist', p.id, 352); // belum ada daftar lagu -> pemutar playlist resmi
  };
  const paintSpotify = () => {
    const src = sources();
    const has = src.length > 0;
    el.sw.hidden = !has;
    el.grid.classList.toggle('ac-solo', !has);
    if (!has) return;
    const many = src.length > 1;
    if (plIdx < 0 || plIdx >= src.length) { const k = src.findIndex((p) => p.name === MANUAL.playlist); plIdx = k >= 0 ? k : 0; }
    el.pt.hidden = !many;
    el.pt.innerHTML = many ? src.map((p, i) => `<button type="button" role="tab" class="ac-pt${i === plIdx ? ' is-on' : ''}" data-i="${i}" aria-selected="${i === plIdx}"><span>${esc(p.name || p.title)}</span></button>`).join('') : '';
    fillPlaylist(src[plIdx], many);
  };
  const pickPlaylist = (i) => {
    const src = sources();
    if (i === plIdx || !src[i]) return;
    const id = ++plTok;
    plIdx = i;
    el.pt.querySelectorAll('.ac-pt').forEach((b, k) => { b.classList.toggle('is-on', k === i); b.setAttribute('aria-selected', String(k === i)); });
    const swap = () => {
      if (id !== plTok) return;
      [el.pl, box].forEach((n) => n.getAnimations().forEach((a) => a.cancel())); // lepas efek memudar dari tahap keluar
      fillPlaylist(src[i], src.length > 1);
      if (!calm()) {
        el.pl.animate([{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { duration: 520, easing: EASE, fill: 'backwards' });
        el.sp.closest('.ac-bw').animate([{ opacity: .6 }, { opacity: 1 }], { duration: 400, easing: 'ease-out' });
      }
    };
    if (calm()) { swap(); return; }
    [...el.tracks.children, el.pl, box].forEach((n) => n.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, easing: 'ease-in', fill: 'forwards' }));
    setTimeout(swap, 150); // baris baru masuk bergantian lewat animasi CSS
  };
  el.pt.addEventListener('click', (e) => { const b = e.target.closest('.ac-pt'); if (b) pickPlaylist(+b.dataset.i); });
  el.pt.addEventListener('keydown', (e) => {
    const n = el.pt.querySelectorAll('.ac-pt').length, d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d || n < 2) return;
    const i = (plIdx + d + n) % n;
    pickPlaylist(i);
    el.pt.querySelectorAll('.ac-pt')[i].focus();
    e.preventDefault();
  });
  // ketuk lagu -> pemutar Spotify kecil muncul di bawah daftar (pengunjung menekan play sekali di pemutarnya)
  el.tracks.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-id]');
    if (!b) return;
    markRow(+b.dataset.i);
    showEmbed('track', b.dataset.id, 80);
  });

  /* ---------- segarkan angka GitHub kalau data file sudah lama ---------- */
  const refresh = async () => {
    const live = await liveGithub();
    if (!live || !live.days || !state) return;
    const apply = () => {
      state.days = live.days;
      if (live.repoCount != null) state.repoCount = live.repoCount;
      map = new Map(live.days.map((x) => [x[0], x]));
      paintLevels();
      figures().forEach((v, i) => { el.nums[i].textContent = v === null ? '—' : fmt(v); });
    };
    started ? setTimeout(apply, 1700) : apply(); // tunggu hitung-naik selesai supaya angka akhirnya benar
  };

  /* ---------- jalan ---------- */
  let seen = false, ready = false, started = false;
  const go = () => {
    if (!seen) return;
    root.classList.add('is-in');
    if (!started) setTimeout(() => { el.hm.dataset.a = '0'; }, 3000);
    if (ready && !started) { started = true; figures().forEach((v, i) => countUp(el.nums[i], v)); }
  };

  const rebuild = () => { buildHm(); if (state) paintLevels(); };
  el.hm.dataset.a = '1';
  buildHm();
  paintSpotify();
  paintText();
  if ('ResizeObserver' in window) {
    let w = el.hm.clientWidth;
    new ResizeObserver(() => { const nw = el.hm.clientWidth; if (Math.abs(nw - w) > 8) { w = nw; const old = cols; const n = Math.max(12, Math.min(40, Math.floor((nw - 36) / 17))); if (n !== old) rebuild(); } }).observe(el.hm);
  }
  document.addEventListener('langchange', () => { paintText(); rebuild(); paintSpotify(); if (ready) { figures().forEach((v, i) => { el.nums[i].textContent = v === null ? '—' : fmt(v); }); } });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { seen = true; io.disconnect(); go(); } }, { threshold: 0.15 });
    io.observe(el.grid);
  } else { seen = true; go(); }

  load().then((d) => {
    state = d || false;
    if (d && d.days) map = new Map(d.days.map((x) => [x[0], x]));
    ready = true;
    paintLevels(); paintText(); paintLangs(); paintSpotify();
    el.hm.setAttribute('aria-busy', 'false');
    if (started) figures().forEach((v, i) => { el.nums[i].textContent = v === null ? '—' : fmt(v); });
    go();
    if (d && d.stale) refresh();
  }).catch(() => { state = false; ready = true; paintText(); go(); });
})();
