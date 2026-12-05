// Section About: teks dua bahasa + daftar teknologi diambil dari data.js
I18N.add({
  en: {
    'about.eyebrow': '01 / About me',
    'about.title': 'About.',
    'about.bio': 'Information Systems student at UNP Kediri focused on fullstack web development and data processing. I turn real problems into clean, working systems.',
    'about.since': '2025 — Now',
    'about.stack': 'Stack',
    'about.focus': 'Focus',
    'about.focus1': 'Web Development',
    'about.focus2': 'Data Processing',
    'about.focus3': 'System Design'
  },
  id: {
    'about.eyebrow': '01 / Tentang saya',
    'about.title': 'Tentang.',
    'about.bio': 'Mahasiswa Sistem Informasi UNP Kediri yang berfokus pada pengembangan web fullstack dan pengolahan data. Saya mengubah masalah nyata menjadi sistem yang rapi dan berfungsi.',
    'about.since': '2025 — Sekarang',
    'about.stack': 'Teknologi',
    'about.focus': 'Fokus',
    'about.focus1': 'Pengembangan Web',
    'about.focus2': 'Pengolahan Data',
    'about.focus3': 'Perancangan Sistem'
  }
});

const stackList = document.getElementById('stackList');
if (stackList && typeof SITE !== 'undefined') {
  stackList.innerHTML = SITE.stack.map((s) =>
    `<li class="inline-flex h-8 items-center rounded-full border border-ink/20 bg-cream px-3 font-mono text-xs uppercase tracking-widest transition-colors duration-200 hover:bg-sage-light">${s}</li>`
  ).join('');
}
