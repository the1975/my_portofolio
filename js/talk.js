// Mesin percakapan karakter: bubble di samping wajah, badan + buntut satu siluet utuh (SVG), kalimat diketik dengan emote pixel.
// Putaran bertema: intro -> skill -> personality -> di luar topik, tiap tema dipisah jeda diam 5-7 detik.
const talkStage = document.getElementById('sayStage');
if (talkStage) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const figure = talkStage.closest('figure');
  const NS = 'http://www.w3.org/2000/svg';
  const art = document.createElementNS(NS, 'svg');
  art.setAttribute('class', 'say-art');
  talkStage.appendChild(art);
  const box = document.createElement('div');
  box.className = 'say';
  box.innerHTML = '<span class="say-tag"><span class="say-tag-t"></span></span><p class="say-text"><span class="say-ghost" aria-hidden="true"></span><span class="say-typed"></span></p>';
  talkStage.appendChild(box);
  const tagBox = box.querySelector('.say-tag');
  const tagEl = box.querySelector('.say-tag-t');
  const ghostEl = box.querySelector('.say-ghost');
  const typedEl = box.querySelector('.say-typed');

  const isTok = (s) => /^:[a-z]+:$/.test(s);
  const emote = (name) => {
    if (!ART[name]) return '';
    let r = '';
    ART[name].split('/').forEach((row, y) => {
      for (let x = 0; x < row.length; x += 1) if (row[x] !== '.') r += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + PAL[row[x]] + '"/>';
    });
    return '<svg class="px" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">' + r + '</svg>';
  };
  const split = (s) => (window.Intl && Intl.Segmenter)
    ? Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(s), (x) => x.segment)
    : Array.from(s);
  const units = (s) => s.split(/(:[a-z]+:)/).filter(Boolean).flatMap((p) => (isTok(p) ? [p] : split(p)));
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const render = (us) => us.map((u) => (isTok(u) ? emote(u.slice(1, -1)) : esc(u))).join('');

  const order = ['skill', 'persona', 'outside'];
  const pointer = { skill: 0, persona: 0, opener: 0, rant: 0, tease: 0 };
  const GAP = 1500;                                   // jeda antar kalimat dalam satu tema (ms)
  const SILENCE = () => 5000 + Math.random() * 2000;  // jeda diam antar tema: 5-7 detik
  let queue = [], bi = 0, introDone = false, lastPos = 0, curPos = 2, curTag = false, wait = 0, typer = 0, heroOn = true;
  const data = () => TALK[document.documentElement.lang] || TALK.en;
  const take = (list, key, n) => {
    const out = [];
    for (let i = 0; i < n; i += 1) { out.push(list[pointer[key] % list.length]); pointer[key] += 1; }
    return out;
  };
  const build = () => {
    const d = data();
    if (!introDone) { introDone = true; return d.intro.map((it) => ({ item: it, mini: false, kind: 'intro' })); }
    const kind = order[bi % order.length];
    bi += 1;
    if (kind === 'skill') return take(d.skill, 'skill', 3).map((it) => ({ item: it, mini: false, kind }));
    if (kind === 'persona') return take(d.persona, 'persona', 3).map((it) => ({ item: it, mini: false, kind }));
    return [
      { item: take(d.opener, 'opener', 1)[0], mini: true, kind },
      { item: take(d.rant, 'rant', 1)[0], mini: false, kind },
      { item: take(d.tease, 'tease', 1)[0], mini: false, kind }
    ];
  };

  // bubble desain awal: banner hitam miring, bendera putih di kiri, buntut pendek di kanan bawah (cermin dari kotak 320x100)
  const SK = { body: [[28, 14], [300, 8], [292, 92], [20, 96]], tail: [[34, 70], [2, 104], [48, 90]], flag: [[296, 30], [332, -8], [304, 76]] };
  const draw = (pos, hasTag) => {
    const L = box.offsetLeft, Tp = box.offsetTop, w = box.offsetWidth, h = box.offsetHeight;
    if (!w || !h) return;
    const P = (a) => a.map((v) => (L + ((320 - v[0]) / 320) * w).toFixed(1) + ',' + (Tp + (v[1] / 100) * h).toFixed(1)).join(' ');
    const ink = '#1C1C1C', paper = '#F4F3EE';
    let out = '<g transform="translate(4 4)" fill="rgba(28,28,28,0.2)"><polygon points="' + P(SK.body) + '"/><polygon points="' + P(SK.tail) + '"/></g>';
    out += '<polygon points="' + P(SK.body) + '" fill="' + ink + '"/><polygon points="' + P(SK.tail) + '" fill="' + ink + '"/>';
    out += '<polygon points="' + P(SK.flag) + '" fill="' + paper + '" stroke="' + ink + '" stroke-width="2"/>';
    if (hasTag) {
      const tw = tagBox.offsetWidth, x0 = L + 8, y0 = Tp - 20;
      out += '<polygon points="' + [[x0 + 12, y0], [x0 + tw, y0], [x0 + tw - 12, y0 + 28], [x0, y0 + 28]].map((v) => v.join(',')).join(' ') + '" fill="' + paper + '" stroke="' + ink + '" stroke-width="2" transform="rotate(-4 ' + (x0 + tw / 2) + ' ' + (y0 + 14) + ')"/>';
      tagBox.style.transform = 'rotate(-4deg)';
    }
    art.innerHTML = out;
  };

  const stop = () => {
    clearTimeout(wait); clearInterval(typer);
    figure.classList.remove('is-talking');
    box.classList.remove('is-typing');
  };
  const hide = () => {
    clearTimeout(wait);
    box.classList.remove('is-in', 'is-typing');
    art.classList.remove('is-in');
    wait = setTimeout(show, queue.length ? GAP : SILENCE());
  };
  const show = () => {
    stop();
    if (!queue.length) queue = build();
    const line = queue.shift();
    let pos = 4;
    if (!line.mini) {
      const other = lastPos === 2 ? 3 : 2;
      pos = (lastPos === 2 || lastPos === 3) && Math.random() < 0.35 ? lastPos : other;
    }
    lastPos = pos; curPos = pos; curTag = !!line.item[0];
    const us = units(line.item[1]);
    box.className = 'say say--' + pos + (curTag ? '' : ' no-tag');
    void box.offsetWidth;
    tagEl.textContent = line.item[0];
    ghostEl.innerHTML = render(us);
    typedEl.innerHTML = '';
    draw(pos, curTag);
    box.classList.add('is-in');
    art.classList.add('is-in');
    document.dispatchEvent(new CustomEvent('hero:say', { detail: { kind: line.kind, tag: line.item[0], text: line.item[1], pos } }));
    if (calm) { typedEl.innerHTML = ghostEl.innerHTML; return; }
    box.classList.add('is-typing');
    figure.classList.add('is-talking');
    let n = 0;
    typer = setInterval(() => {
      n += 1;
      typedEl.innerHTML = render(us.slice(0, n));
      if (n >= us.length) {
        clearInterval(typer);
        figure.classList.remove('is-talking');
        box.classList.remove('is-typing');
        wait = setTimeout(hide, 1800 + us.length * 35);
      }
    }, 32);
  };
  const play = () => { stop(); queue = []; bi = 0; introDone = false; box.className = 'say'; art.classList.remove('is-in'); wait = setTimeout(show, 400); };
  const pause = () => { stop(); box.className = 'say'; art.classList.remove('is-in'); };
  const resume = () => { clearTimeout(wait); wait = setTimeout(show, 600); };

  box.addEventListener('click', () => {
    if (calm) { show(); return; }
    if (!box.classList.contains('is-in')) return;
    if (box.classList.contains('is-typing')) { stop(); typedEl.innerHTML = ghostEl.innerHTML; wait = setTimeout(hide, 900); } else hide();
  });
  document.addEventListener('langchange', play);
  window.addEventListener('resize', () => { if (box.classList.contains('is-in')) draw(curPos, curTag); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); else if (heroOn) resume(); });
  const home = document.getElementById('home');
  if (home && 'IntersectionObserver' in window) {
    new IntersectionObserver((es) => {
      heroOn = es[0].isIntersecting;
      if (heroOn && !document.hidden) resume(); else pause();
    }, { threshold: 0.2 }).observe(home);
  }
}
