// Mesin percakapan karakter: satu banner di luar foto (kiri wajah), buntut menunjuk ke wajah, kalimat diketik dengan emote pixel.
const talkStage = document.getElementById('sayStage');
if (talkStage) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const figure = talkStage.closest('figure');
  const BG = '<svg class="say-bg" viewBox="0 0 320 100" preserveAspectRatio="none" aria-hidden="true"><polygon points="28,14 300,8 292,92 20,96" fill="#1C1C1C"/><polygon points="296,30 332,-8 304,76" fill="#F4F3EE" stroke="#1C1C1C" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>';
  const NS = 'http://www.w3.org/2000/svg';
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

  const cycle = ['skill', 'mini', 'hobby', 'random', 'mini', 'rant'];
  const introPos = [2, 2, 1, 3];
  const pointer = { skill: 0, hobby: 0, random: 0, tease: 0, rant: 0, mini: 0 };
  let step = 0, round = 0, beat = 0, lastPos = 0, wait = 0, typer = 0, heroOn = true;
  const data = () => TALK[document.documentElement.lang] || TALK.en;

  // buntut: dari sisi kanan banner menuju pipi/mulut karakter
  const placeTail = () => {
    const W = talkStage.offsetWidth, H = talkStage.offsetHeight;
    const tx = W * 0.17, ty = H * 0.47;
    const bx = box.offsetLeft + box.offsetWidth * 0.86;
    const top = box.offsetTop, bottom = top + box.offsetHeight;
    const yc = Math.max(top + 24, Math.min(bottom - 24, ty));
    tailPoly.setAttribute('points', bx + ',' + (yc - 12) + ' ' + tx + ',' + ty + ' ' + bx + ',' + (yc + 12));
  };

  const pick = () => {
    const d = data();
    if (step < d.intro.length) { const i = step; step += 1; return { kind: 'intro', item: d.intro[i], pos: introPos[i] }; }
    beat += 1;
    const idle = performance.now() > 25000 && window.scrollY < 80;
    let kind;
    if (idle && beat % 2 === 0) kind = 'tease';
    else { kind = cycle[round % cycle.length]; round += 1; }
    const list = d[kind];
    const item = list[pointer[kind] % list.length];
    pointer[kind] += 1;
    let pos = kind === 'skill' ? 1 : kind === 'hobby' ? 2 : kind === 'mini' ? 4 : 0;
    if (!pos) { const opts = [1, 2, 3].filter((p) => p !== lastPos); pos = opts[Math.floor(Math.random() * opts.length)]; }
    return { kind, item, pos };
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
    wait = setTimeout(show, 1500);
  };
  const show = () => {
    stop();
    const line = pick();
    lastPos = line.pos;
    const us = units(line.item[1]);
    box.className = 'say say--' + line.pos + (line.item[0] ? '' : ' no-tag');
    void box.offsetWidth;
    tagEl.textContent = line.item[0];
    ghostEl.innerHTML = render(us);
    typedEl.innerHTML = '';
    placeTail();
    box.classList.add('is-in');
    tail.classList.add('is-in');
    document.dispatchEvent(new CustomEvent('hero:say', { detail: { kind: line.kind, tag: line.item[0], text: line.item[1], pos: line.pos } }));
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
  const play = () => { stop(); step = 0; round = 0; beat = 0; box.className = 'say'; tail.classList.remove('is-in'); wait = setTimeout(show, 400); };
  const pause = () => { stop(); box.className = 'say'; tail.classList.remove('is-in'); };
  const resume = () => { clearTimeout(wait); wait = setTimeout(show, 600); };

  box.addEventListener('click', () => {
    if (calm) { show(); return; }
    if (!box.classList.contains('is-in')) return;
    if (box.classList.contains('is-typing')) { stop(); typedEl.innerHTML = ghostEl.innerHTML; wait = setTimeout(hide, 900); } else hide();
  });
  document.addEventListener('langchange', play);
  window.addEventListener('resize', placeTail);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); else if (heroOn) resume(); });
  const home = document.getElementById('home');
  if (home && 'IntersectionObserver' in window) {
    new IntersectionObserver((es) => {
      heroOn = es[0].isIntersecting;
      if (heroOn && !document.hidden) resume(); else pause();
    }, { threshold: 0.2 }).observe(home);
  }
}
