// Section Projects: daftar kiri + panel kanan, semua isi diambil dari PROJECTS di data.js
I18N.add({
  en: {
    'proj.title': 'Projects.', 'proj.all': 'All', 'proj.featured': 'Featured', 'proj.project': 'Project',
    'proj.filter': 'Filter projects', 'proj.prev': 'Previous project', 'proj.next': 'Next project'
  },
  id: {
    'proj.title': 'Proyek.', 'proj.all': 'Semua', 'proj.featured': 'Unggulan', 'proj.project': 'Proyek',
    'proj.filter': 'Filter proyek', 'proj.prev': 'Proyek sebelumnya', 'proj.next': 'Proyek berikutnya'
  }
});

(() => {
  if (typeof PROJECTS === 'undefined' || !document.getElementById('pjList')) return;
  const $ = (id) => document.getElementById(id);
  const side = $('pjSide'), list = $('pjList'), card = $('pjCard'), panel = $('pjPanel');
  const filter = $('pjFilter'), prev = $('pjPrev'), next = $('pjNext'), count = $('pjCount');
  const desk = matchMedia('(min-width: 1024px)');
  const lang = () => (document.documentElement.lang === 'id' ? 'id' : 'en');
  const t = (k) => I18N.dict[lang()][k] || k;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pad = (n) => String(n).padStart(2, '0');
  const catLabel = (k) => (PROJECT_CATEGORIES.find((c) => c.key === k) || {}).label || k;

  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';
  // placeholder dashboard (tampil kalau foto proyek belum ada)
  const SHOT = '<svg viewBox="0 0 320 200" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><rect width="320" height="200" fill="#FAF9F6"/><rect width="320" height="22" fill="#1C1C1C"/><g fill="#8C8C88"><circle cx="12" cy="11" r="3"/><circle cx="23" cy="11" r="3"/><circle cx="34" cy="11" r="3"/></g><rect y="22" width="64" height="178" fill="#1C1C1C"/><circle cx="17" cy="40" r="7" fill="#4A6B5D"/><g fill="#8C8C88"><rect x="29" y="35" width="26" height="3" rx="1.5"/><rect x="29" y="41" width="18" height="2" rx="1"/></g><rect x="6" y="58" width="52" height="11" rx="3" fill="#4A6B5D"/><g fill="#8C8C88"><rect x="10" y="62" width="5" height="3"/><rect x="19" y="62" width="22" height="3" rx="1.5" fill="#F4F3EE"/><rect x="10" y="80" width="5" height="5"/><rect x="19" y="81" width="24" height="3" rx="1.5"/><rect x="10" y="94" width="5" height="5"/><rect x="19" y="95" width="16" height="3" rx="1.5"/><rect x="10" y="108" width="5" height="5"/><rect x="19" y="109" width="28" height="3" rx="1.5"/><rect x="10" y="122" width="5" height="5"/><rect x="19" y="123" width="20" height="3" rx="1.5"/><rect x="10" y="136" width="5" height="5"/><rect x="19" y="137" width="26" height="3" rx="1.5"/></g><text x="72" y="37" font-family="Inter,sans-serif" font-size="7.5" font-weight="700" fill="#1C1C1C">Dashboard</text><rect x="232" y="30" width="34" height="10" rx="2" fill="#fff" stroke="#CDD3CE"/><rect x="270" y="30" width="42" height="10" rx="2" fill="#4A6B5D"/><path d="M64 46h256" stroke="#E1E4DF"/><g fill="#fff" stroke="#D9DDD8"><rect x="72" y="52" width="52" height="30" rx="3"/><rect x="130" y="52" width="52" height="30" rx="3"/><rect x="188" y="52" width="52" height="30" rx="3"/><rect x="246" y="52" width="66" height="30" rx="3"/></g><g fill="#4A6B5D"><rect x="78" y="60" width="24" height="7" rx="3.5"/><rect x="136" y="60" width="16" height="7" rx="3.5"/><rect x="194" y="60" width="20" height="7" rx="3.5"/><rect x="252" y="60" width="18" height="7" rx="3.5"/></g><g fill="#B9C4BD"><rect x="78" y="72" width="30" height="2" rx="1"/><rect x="136" y="72" width="30" height="2" rx="1"/><rect x="194" y="72" width="30" height="2" rx="1"/><rect x="252" y="72" width="30" height="2" rx="1"/></g><g fill="#fff" stroke="#D9DDD8"><rect x="72" y="90" width="112" height="58" rx="3"/><rect x="190" y="90" width="122" height="58" rx="3"/></g><g fill="#4A6B5D"><rect x="82" y="124" width="5" height="16"/><rect x="98" y="116" width="5" height="24"/><rect x="114" y="120" width="5" height="20"/><rect x="130" y="108" width="5" height="32"/><rect x="146" y="118" width="5" height="22"/><rect x="162" y="104" width="5" height="36"/></g><g fill="#9DB3A7"><rect x="90" y="130" width="5" height="10"/><rect x="106" y="126" width="5" height="14"/><rect x="122" y="132" width="5" height="8"/><rect x="138" y="122" width="5" height="18"/><rect x="154" y="128" width="5" height="12"/><rect x="170" y="120" width="5" height="20"/></g><path d="M198 138l14-9 14 4 14-14 14 6 14-18 14 6 20-12v37H198z" fill="#4A6B5D" fill-opacity=".14"/><path d="M198 138l14-9 14 4 14-14 14 6 14-18 14 6 20-12" fill="none" stroke="#4A6B5D" stroke-width="1.6"/><rect x="72" y="154" width="240" height="40" rx="3" fill="#fff" stroke="#D9DDD8"/><rect x="73" y="155" width="238" height="9" fill="#E6EBE7"/><g fill="#B9C4BD"><rect x="80" y="172" width="40" height="3" rx="1.5"/><rect x="80" y="183" width="32" height="3" rx="1.5"/><rect x="150" y="172" width="30" height="3" rx="1.5"/><rect x="150" y="183" width="30" height="3" rx="1.5"/><rect x="210" y="172" width="24" height="3" rx="1.5"/><rect x="210" y="183" width="24" height="3" rx="1.5"/></g><g fill="#4A6B5D"><rect x="286" y="171" width="18" height="5" rx="2.5"/><rect x="286" y="182" width="18" height="5" rx="2.5"/></g></svg>';

  const cats = PROJECT_CATEGORIES.filter((c) => c.key === 'all' || PROJECTS.some((p) => p.category === c.key));
  let cat = 'all', shown = PROJECTS, cur = 0;

  const renderFilter = () => {
    filter.setAttribute('aria-label', t('proj.filter'));
    filter.innerHTML = cats.map((c) =>
      `<button type="button" class="pj-f${c.key === cat ? ' is-on' : ''}" data-c="${c.key}" aria-pressed="${c.key === cat}"><span>${c.key === 'all' ? esc(t('proj.all')) : esc(c.label)}</span></button>`
    ).join('');
  };

  const renderList = () => {
    list.innerHTML = shown.map((p, i) =>
      `<button type="button" role="tab" id="pj-${i}" class="pj pj--${i % 2 ? 'a' : 'b'}" data-i="${i}" aria-selected="false" aria-controls="pjPanel" tabindex="-1"><span class="pj-in"><span class="pj-n">${pad(i + 1)}</span><span class="pj-t"><span class="pj-ti">${esc(p.title)}</span><span class="pj-su">${esc(catLabel(p.category))} / ${esc(p.year)}</span></span></span><span class="pj-ar" aria-hidden="true"></span></button>`
    ).join('');
    side.classList.toggle('pj-some', shown.length > 1);
    side.classList.toggle('pj-many', shown.length > 4);
  };

  const link = (l, primary) => {
    const a = `href="${esc(l.url)}" target="_blank" rel="noopener"`;
    return primary
      ? `<span class="hb"><a class="hb-in" ${a}>${esc(l.label)}${ARROW}</a></span>`
      : `<a class="pj-lk" ${a}>${esc(l.label)}${ARROW}</a>`;
  };

  const renderPanel = (animate) => {
    const p = shown[cur];
    if (!p) { card.innerHTML = ''; return; }
    const ls = p.links || [];
    card.innerHTML =
      `<span class="pj-tag"><span>${pad(cur + 1)} / ${esc(t(cur === 0 ? 'proj.featured' : 'proj.project'))}</span></span>` +
      `<div class="pj-media"><div class="pj-shot">${SHOT}<img src="${esc(p.image || '')}" alt="${esc(p.title)}" loading="lazy" onerror="this.remove()"></div></div>` +
      `<div class="pj-body"><p class="pj-desc">${esc(p.desc)}</p>` +
      `<ul class="pj-tags">${(p.tags || []).map((x) => `<li class="pj-chip">${esc(x)}</li>`).join('')}</ul>` +
      (ls.length ? `<div class="pj-act">${link(ls[0], true)}${ls.slice(1).map((l) => link(l, false)).join('')}</div>` : '') +
      `</div>`;
    panel.setAttribute('aria-labelledby', 'pj-' + cur);
    if (animate) { card.classList.remove('is-swap'); void card.offsetWidth; card.classList.add('is-swap'); }
  };

  const edges = () => {
    const v = desk.matches;
    const pos = v ? list.scrollTop : list.scrollLeft;
    const size = v ? list.clientHeight : list.clientWidth;
    const max = v ? list.scrollHeight : list.scrollWidth;
    list.classList.toggle('has-prev', pos > 4);
    list.classList.toggle('has-next', pos + size < max - 4);
  };

  // geser daftar seperlunya saja (tanpa menggeser halaman)
  const bring = (i) => {
    const el = list.children[i];
    if (!el) return;
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (desk.matches) {
      const top = el.offsetTop - 4, bot = el.offsetTop + el.offsetHeight + 16;
      if (top < list.scrollTop) list.scrollTo({ top, behavior });
      else if (bot > list.scrollTop + list.clientHeight) list.scrollTo({ top: bot - list.clientHeight, behavior });
    } else {
      const l = el.offsetLeft - 4, r = el.offsetLeft + el.offsetWidth + 24;
      if (l < list.scrollLeft) list.scrollTo({ left: l, behavior });
      else if (r > list.scrollLeft + list.clientWidth) list.scrollTo({ left: r - list.clientWidth, behavior });
    }
  };

  const EASE = 'cubic-bezier(.22, .61, .36, 1)';
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let token = 0;

  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let swapTok = 0;

  const select = (i, o = {}) => {
    if (o.animate !== false && i === cur && card.children.length) return;
    const id = ++swapTok;
    cur = Math.max(0, Math.min(i, shown.length - 1));
    // daftar kiri langsung bereaksi (warna berpindah halus lewat CSS)
    [...list.children].forEach((el, k) => {
      const on = k === cur;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-selected', String(on));
      el.tabIndex = on ? 0 : -1;
    });
    count.innerHTML = `${pad(cur + 1)} <em>/ ${pad(shown.length)}</em>`;
    prev.disabled = cur === 0;
    next.disabled = cur === shown.length - 1;
    prev.setAttribute('aria-label', t('proj.prev'));
    next.setAttribute('aria-label', t('proj.next'));
    if (o.scroll !== false) bring(cur);
    if (o.focus) list.children[cur].focus({ preventScroll: true });

    // panel kanan: memudar sebentar, lalu isi baru naik pelan (animasinya diatur di CSS)
    if (o.animate === false || still() || !card.children.length) { renderPanel(false); return; }
    card.classList.remove('is-swap');
    card.classList.add('is-out');
    setTimeout(() => {
      if (id !== swapTok) return;
      renderPanel(false);
      card.classList.remove('is-out');
      void card.offsetWidth;
      card.classList.add('is-swap');
    }, 140);
  };

  const renderAll = (animate) => { renderFilter(); renderList(); select(cur, { animate, scroll: false }); edges(); };

  filter.addEventListener('click', (e) => {
    const b = e.target.closest('.pj-f');
    if (!b || b.dataset.c === cat) return;
    cat = b.dataset.c;
    shown = cat === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === cat);
    cur = -1;
    renderFilter(); renderList();
    list.scrollTo(0, 0);
    select(0, { scroll: false });
    edges();
    list.classList.remove('is-fresh'); void list.offsetWidth; list.classList.add('is-fresh');
  });
  list.addEventListener('click', (e) => {
    const b = e.target.closest('.pj');
    if (b) select(+b.dataset.i);
  });
  list.addEventListener('keydown', (e) => {
    const k = e.key;
    const go = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[k];
    if (go) select(cur + go, { focus: true });
    else if (k === 'Home') select(0, { focus: true });
    else if (k === 'End') select(shown.length - 1, { focus: true });
    else return;
    e.preventDefault();
  });
  prev.addEventListener('click', () => select(cur - 1));
  next.addEventListener('click', () => select(cur + 1));
  list.addEventListener('scroll', edges, { passive: true });
  desk.addEventListener('change', edges);
  document.addEventListener('langchange', () => renderAll(false));

  renderAll(false);
})();
