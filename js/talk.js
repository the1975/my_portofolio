// Mesin percakapan karakter: bubble di luar foto sejajar wajah, buntut bergerigi menunjuk ke wajah.
// Putaran bertema: intro -> skill -> personality -> di luar topik, tiap tema dipisah jeda diam 5-7 detik.
const talkStage = document.getElementById('sayStage');
if (talkStage) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const figure = talkStage.closest('figure');
  const NS = 'http://www.w3.org/2000/svg';
  const BG = '<svg class="say-bg" viewBox="0 0 320 100" preserveAspectRatio="none" aria-hidden="true"><polygon points="24,16 304,6 296,90 14,98" fill="#1C1C1C"/><polygon points="300,24 330,-12 312,70" fill="#F4F3EE" stroke="#1C1C1C" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>';
  const tail = document.createElementNS(NS, 'svg');
  tail.setAttribute('class', 'say-tail');
  const tailPoly = document.createElementNS(NS, 'polygon');
  tailPoly.setAttribute('fill', '#1C1C1C');
  tailPoly.setAttribute('stroke', '#F4F3EE');
  tailPoly.setAttribute('stroke-width', '2');
  tailPoly.setAttribute('stroke-linejoin', 'round');
  tail.appendChild(tailPoly);
  talkStage.appendChild(tail);
  const box = document.createElement('div');
  box.className = 'say';
  box.innerHTML = BG + '<span class="say-tag"><span class="say-tag-t"></span></span><p class="say-text"><span class="say-ghost" aria-hidden="true"></span><span class="say-typed"></span></p>';
  talkStage.appendChild(box);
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
  let queue = [], bi = 0, introDone = false, lastPos = 0, curPos = 1, wait = 0, typer = 0, heroOn = true;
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

  // buntut bergerigi: dari banner menuju wajah (dahi untuk slot atas, pipi/mulut untuk slot samping)
  const TARGET = { 1: [0.38, 0.2], 2: [0.2, 0.4], 3: [0.19, 0.5], 4: [0.19, 0.46] };
  const placeTail = (pos) => {
    const W = talkStage.offsetWidth, H = talkStage.offsetHeight;
    const tx = W * TARGET[pos][0], ty = H * TARGET[pos][1];
    const left = box.offsetLeft, top = box.offsetTop, w = box.offsetWidth, h = box.offsetHeight;
    const rx = pos === 1 ? left + w * 0.78 : left + w - 12;
    const ry = pos === 1 ? top + h - 8 : top + h * 0.64;
    const dx = tx - rx, dy = ty - ry, len = Math.hypot(dx, dy) || 1;
    const px = -dy / len, py = dx / len;
    const at = (t, o) => (rx + dx * t + px * o).toFixed(1) + ',' + (ry + dy * t + py * o).toFixed(1);
    const up = [[0, 14], [0.26, 20], [0.4, 8], [0.56, 14], [0.72, 4]];
    const lo = [[0.62, -9], [0.46, -3], [0.32, -16], [0.16, -9], [0, -14]];
    tailPoly.setAttribute('points', up.map((p) => at(p[0], p[1])).concat([at(1, 0)], lo.map((p) => at(p[0], p[1]))).join(' '));
  };

  const stop = () => {
    clearTimeout(wait); clearInterval(typer);
    figure.classList.remove('is-talking');
    box.classList.remove('is-typing');
  };
  const hide = () => {
    clearTimeout(wait);
    box.classList.remove('is-in', 'is-typing');
    tail.classList.remove('is-in');
    wait = setTimeout(show, queue.length ? GAP : SILENCE());
  };
  const show = () => {
    stop();
    if (!queue.length) queue = build();
    const line = queue.shift();
    let pos = 4;
    if (!line.mini) { const opts = [1, 2, 3].filter((p) => p !== lastPos); pos = opts[Math.floor(Math.random() * opts.length)]; }
    lastPos = pos; curPos = pos;
    const us = units(line.item[1]);
    box.className = 'say say--' + pos + (line.item[0] ? '' : ' no-tag');
    void box.offsetWidth;
    tagEl.textContent = line.item[0];
    ghostEl.innerHTML = render(us);
    typedEl.innerHTML = '';
    placeTail(pos);
    box.classList.add('is-in');
    tail.classList.add('is-in');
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
  const play = () => { stop(); queue = []; bi = 0; introDone = false; box.className = 'say'; tail.classList.remove('is-in'); wait = setTimeout(show, 400); };
  const pause = () => { stop(); box.className = 'say'; tail.classList.remove('is-in'); };
  const resume = () => { clearTimeout(wait); wait = setTimeout(show, 600); };

  box.addEventListener('click', () => {
    if (calm) { show(); return; }
    if (!box.classList.contains('is-in')) return;
    if (box.classList.contains('is-typing')) { stop(); typedEl.innerHTML = ghostEl.innerHTML; wait = setTimeout(hide, 900); } else hide();
  });
  document.addEventListener('langchange', play);
  window.addEventListener('resize', () => { if (box.classList.contains('is-in')) placeTail(curPos); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); else if (heroOn) resume(); });
  const home = document.getElementById('home');
  if (home && 'IntersectionObserver' in window) {
    new IntersectionObserver((es) => {
      heroOn = es[0].isIntersecting;
      if (heroOn && !document.hidden) resume(); else pause();
    }, { threshold: 0.2 }).observe(home);
  }
}
