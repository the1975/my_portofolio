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

  // bubble = template p5-dialogue (dicerminkan): badan miring, spike memanjang ke wajah, kotak teks = area teks template
  const TARGET = { 2: [0.2, 0.4], 3: [0.19, 0.5], 4: [0.19, 0.46] };
  const BODY = [[128, 96], [686, 54], [712, 204], [160, 162], [138, 180], [98, 146], [78, 160], [42, 124], [78, 132], [86, 114], [118, 130]];
  const NAMEBOX = [[32, 108], [88, 80], [76, 62], [294, 14], [326, 62], [142, 92], [148, 103]];
  const FLAG = [[608, 176], [718, 86], [774, 132]];
  const pts = (a) => a.map((v) => v[0].toFixed(1) + ',' + v[1].toFixed(1)).join(' ');
  const draw = (pos, hasTag) => {
    const W = talkStage.offsetWidth, H = talkStage.offsetHeight;
    const L = box.offsetLeft, Tp = box.offsetTop, w = box.offsetWidth, h = box.offsetHeight;
    if (!w || !h) return;
    const sx = w / 424, sy = h / 97, k = Math.max(0.45, Math.min(1, (sx + sy) / 2));
    const T = (v) => [L + (600 - v[0]) * sx, Tp + (v[1] - 92) * sy];
    const body = BODY.map(T);
    const d = [W * TARGET[pos][0] - body[7][0], H * TARGET[pos][1] - body[7][1]];
    for (let i = 4; i < 11; i += 1) {
      const t = Math.max(0, Math.min(1, (160 - BODY[i][0]) / 118));
      body[i] = [body[i][0] + d[0] * t, body[i][1] + d[1] * t];
    }
    const P = pts(body);
    const m = 'stroke-linejoin="miter" stroke-miterlimit="5"';
    let out = '<polygon points="' + P + '" fill="#0d0d0d" stroke="#0d0d0d" stroke-width="' + 20 * k + '" ' + m + '/>';
    out += '<polygon points="' + P + '" fill="#fff" stroke="#fff" stroke-width="' + 10 * k + '" ' + m + '/>';
    out += '<polygon points="' + P + '" fill="#0d0d0d"/>';
    const edge = 'fill="#fff" stroke="#0d0d0d" stroke-width="' + 9 * k + '" stroke-linejoin="miter" stroke-miterlimit="6"';
    out += '<polygon points="' + pts(FLAG.map(T)) + '" ' + edge + '/>';
    if (hasTag) {
      out += '<polygon points="' + pts(NAMEBOX.map(T)) + '" ' + edge + '/>';
      const c = T([205, 56]), a = T([294, 14]), b = T([76, 62]);
      tagBox.style.left = (c[0] - L - tagBox.offsetWidth / 2) + 'px';
      tagBox.style.top = (c[1] - Tp - tagBox.offsetHeight / 2) + 'px';
      tagBox.style.transform = 'rotate(' + (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI).toFixed(1) + 'deg)';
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
    box.className = 'say say--' + pos + (curTag ? '' : ' no-tag') + (!line.mini && us.length > 70 ? ' say--lg' : '');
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
