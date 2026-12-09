// Section Hero: teks dua bahasa + efek foto miring
I18N.add({
  en: {
    'hero.eyebrow': 'Information Systems / Fullstack & Data',
    'hero.eb1': 'Information Systems',
    'hero.eb2': '/ Fullstack & Data',
    'hero.hello': "Hello, I'm",
    'hero.sub': 'I collect and explore data, then build the web apps around it, from *scraping and EDA* to *full-stack*.',
    'hero.cta1': 'View Projects',
    'hero.cv': 'Download CV',
  },
  id: {
    'hero.eyebrow': 'Sistem Informasi / Fullstack & Data',
    'hero.eb1': 'Sistem Informasi',
    'hero.eb2': '/ Fullstack & Data',
    'hero.hello': 'Halo, saya',
    'hero.sub': 'Saya mengumpulkan dan menjelajahi data, lalu membangun aplikasi webnya, dari *scraping dan EDA* sampai *full-stack*.',
    'hero.cta1': 'Lihat Proyek',
    'hero.cv': 'Unduh CV',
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


