// Section Hero: teks dua bahasa + efek foto miring
I18N.add({
  en: {
    'hero.eyebrow': 'Information Systems / Fullstack & Data',
    'hero.hello': "Hello, I'm",
    'hero.sub': 'I build web applications and data systems that are clear, reliable, and easy to use.',
    'hero.cta1': 'View Projects',
    'hero.cta2': 'About Me',
    'hero.scroll': 'Scroll'
  },
  id: {
    'hero.eyebrow': 'Sistem Informasi / Fullstack & Data',
    'hero.hello': 'Halo, saya',
    'hero.sub': 'Saya membangun aplikasi web dan sistem data yang jelas, andal, dan mudah digunakan.',
    'hero.cta1': 'Lihat Proyek',
    'hero.cta2': 'Tentang Saya',
    'hero.scroll': 'Gulir'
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
