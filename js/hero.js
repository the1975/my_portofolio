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

// Percakapan karakter: teks diketik, bergantian otomatis, ketuk banner untuk lanjut
const sayBtn = document.getElementById('say');
if (sayBtn) {
  const sayLabel = document.getElementById('sayLabel');
  const sayGhost = document.getElementById('sayGhost');
  const sayTyped = document.getElementById('sayTyped');
  const stage = sayBtn.closest('figure');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const total = 3;
  let line = 0, wait = 0, typer = 0;
  const tr = (k) => I18N.dict[document.documentElement.lang][k] || '';

  const say = () => {
    clearTimeout(wait); clearInterval(typer);
    const label = tr('say.' + (line + 1) + '.label');
    const text = tr('say.' + (line + 1) + '.text');
    sayBtn.classList.remove('is-in'); void sayBtn.offsetWidth; sayBtn.classList.add('is-in');
    sayLabel.textContent = label;
    sayGhost.textContent = text;
    document.dispatchEvent(new CustomEvent('hero:say', { detail: { index: line, label, text } }));
    if (calm) { sayTyped.textContent = text; return; }
    let n = 0;
    sayTyped.textContent = '';
    stage.classList.add('is-talking');
    typer = setInterval(() => {
      n += 1;
      sayTyped.textContent = text.slice(0, n);
      if (n >= text.length) {
        clearInterval(typer);
        stage.classList.remove('is-talking');
        wait = setTimeout(next, 3200);
      }
    }, 32);
  };
  const next = () => { line = (line + 1) % total; say(); };
  sayBtn.addEventListener('click', next);
  document.addEventListener('langchange', say);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { clearTimeout(wait); clearInterval(typer); stage.classList.remove('is-talking'); } else say();
  });
}
