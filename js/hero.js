// Section Hero: teks dua bahasa + efek foto miring
I18N.add({
  en: {
    'hero.eyebrow': 'Information Systems / Fullstack & Data',
    'hero.hello': "Hello, I'm",
    'hero.sub': 'I build *web applications* and *data systems* that are clear, reliable, and easy to use.',
    'hero.cta1': 'View Projects',
    'hero.cv': 'Download CV',
    'say.1.label': 'Systems Thinking',
    'say.1.text': 'I start with the big picture.',
    'say.2.label': 'Problem Solving',
    'say.2.text': 'Then I break it into small, solvable parts.',
    'say.3.label': 'Teamwork',
    'say.3.text': 'And I build it together with people.',
  },
  id: {
    'hero.eyebrow': 'Sistem Informasi / Fullstack & Data',
    'hero.hello': 'Halo, saya',
    'hero.sub': 'Saya membangun *aplikasi web* dan *sistem data* yang jelas, andal, dan mudah digunakan.',
    'hero.cta1': 'Lihat Proyek',
    'hero.cv': 'Unduh CV',
    'say.1.label': 'Berpikir Sistem',
    'say.1.text': 'Saya mulai dari gambaran besarnya.',
    'say.2.label': 'Pemecahan Masalah',
    'say.2.text': 'Lalu saya pecah jadi bagian kecil yang bisa diselesaikan.',
    'say.3.label': 'Kerja Tim',
    'say.3.text': 'Dan saya membangunnya bersama orang lain.',
  }
});

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('[data-tilt]').forEach((el) => {
    const max = 6;
    const set = (x, y) => {
      el.style.setProperty('--ry', (x * max).toFixed(2) + 'deg');
      el.style.setProperty('--rx', (-y * max).toFixed(2) + 'deg');
    };
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      set(((e.clientX - r.left) / r.width - 0.5) * 2, ((e.clientY - r.top) / r.height - 0.5) * 2);
    });
    el.addEventListener('pointerleave', () => set(0, 0));
  });
}

// tombol Download CV muncul hanya kalau link CV sudah diisi di data.js
const cvBtn = document.getElementById('cvBtn');
if (cvBtn && typeof SITE !== 'undefined' && SITE.cv) {
  cvBtn.href = SITE.cv;
  cvBtn.classList.replace('hidden', 'inline-flex');
}


// Percakapan karakter ala komik: 3 banner muncul berurutan di kiri foto, kalimat diketik, yang lama meredup
const sayStage = document.getElementById('sayStage');
if (sayStage) {
  const total = 3;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage = sayStage.closest('figure');
  const tr = (k) => I18N.dict[document.documentElement.lang][k] || '';
  const BG = '<svg class="say-bg" viewBox="0 0 320 100" preserveAspectRatio="none" aria-hidden="true"><polygon points="28,14 300,8 292,92 20,96" fill="#1C1C1C"/><polygon points="34,70 2,104 48,90" fill="#1C1C1C"/><polygon points="296,30 332,-8 304,76" fill="#F4F3EE" stroke="#1C1C1C" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>';
  const boxes = [];
  for (let k = 0; k < total; k += 1) {
    const b = document.createElement('div');
    b.className = 'say say--' + (k + 1);
    b.innerHTML = BG + '<span class="say-tag"><span class="say-tag-t"></span></span><p class="say-text"><span class="say-ghost" aria-hidden="true"></span><span class="say-typed"></span></p>';
    sayStage.appendChild(b);
    boxes.push(b);
  }
  let line = 0, wait = 0, typer = 0;
  const content = (k) => ({ label: tr('say.' + (k + 1) + '.label'), text: tr('say.' + (k + 1) + '.text') });
  const paint = (k) => {
    const c = content(k);
    boxes[k].querySelector('.say-tag-t').textContent = c.label;
    boxes[k].querySelector('.say-ghost').textContent = c.text;
    return c;
  };
  const stop = () => {
    clearTimeout(wait); clearInterval(typer);
    stage.classList.remove('is-talking');
    boxes.forEach((b) => b.classList.remove('is-typing'));
  };
  const advance = () => {
    if (line < total - 1) { line += 1; show(); return; }
    boxes.forEach((b) => b.classList.add('is-out'));
    wait = setTimeout(play, 700);
  };
  const show = () => {
    const c = paint(line);
    const box = boxes[line];
    boxes.forEach((b, k) => { if (k < line) b.classList.add('is-old'); });
    box.classList.add('is-in', 'is-typing');
    document.dispatchEvent(new CustomEvent('hero:say', { detail: { index: line, label: c.label, text: c.text } }));
    const typed = box.querySelector('.say-typed');
    typed.textContent = '';
    stage.classList.add('is-talking');
    let n = 0;
    typer = setInterval(() => {
      n += 1;
      typed.textContent = c.text.slice(0, n);
      if (n >= c.text.length) {
        clearInterval(typer);
        stage.classList.remove('is-talking');
        box.classList.remove('is-typing');
        wait = setTimeout(advance, line === total - 1 ? 4200 : 1400);
      }
    }, 32);
  };
  const play = () => {
    stop();
    boxes.forEach((b) => b.classList.remove('is-in', 'is-old', 'is-out'));
    if (calm) {
      boxes.forEach((b, k) => { const c = paint(k); b.querySelector('.say-typed').textContent = c.text; b.classList.add('is-in'); });
      return;
    }
    line = 0;
    show();
  };
  sayStage.addEventListener('click', () => {
    if (calm) return;
    const box = boxes[line];
    const text = content(line).text;
    const done = box.querySelector('.say-typed').textContent.length >= text.length;
    stop();
    box.querySelector('.say-typed').textContent = text;
    if (done) advance(); else wait = setTimeout(advance, 800);
  });
  document.addEventListener('langchange', play);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else play(); });
}
