// Section About: teks dua bahasa + daftar teknologi diambil dari data.js
I18N.add({
  en: {
    'about.eyebrow': '01 / About me',
    'about.title': 'About.',
    'about.bio': 'Information Systems student focused on fullstack web development and data processing. I turn real problems into clean, working systems.',
    'about.tag': 'Profile',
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
    'about.bio': 'Mahasiswa Sistem Informasi yang berfokus pada pengembangan web fullstack dan pengolahan data. Saya mengubah masalah nyata menjadi sistem yang rapi dan berfungsi.',
    'about.tag': 'Profil',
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
    `<li class="ab-chip">${s}</li>`
  ).join('');
}

const stackCount = document.getElementById('stackCount');
if (stackCount && typeof SITE !== 'undefined') stackCount.textContent = '/ ' + String(SITE.stack.length).padStart(2, '0');
