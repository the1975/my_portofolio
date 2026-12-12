// Semua isi situs ada di sini. Tambah item = salin satu blok lalu isi.
// Foto: img/certs/01.jpg, img/projects/01.jpg, img/moments/01.jpg (urut sesuai daftar)

const SITE = {
  name: 'Leonardo Yanuarianto',
  campus: 'Universitas Nusantara PGRI Kediri',
  email: 'leonardoyanuarianto907@gmail.com',
  whatsapp: '6285733283841',
  github: 'the1975',
  cv: '', // isi link CV (Google Drive atau file di repo) supaya tombol Download CV muncul
  links: {
    github: 'https://github.com/the1975',
    linkedin: 'https://linkedin.com/in/leonardoyanuarianto',
    instagram: 'https://instagram.com/leonardoyanuarianto'
  },
  stack: ['Python', 'Pandas', 'NumPy', 'Colab', 'HTML', 'CSS', 'JavaScript', 'Tailwind', 'Laravel']
};

const PROJECT_CATEGORIES = [
  { key: 'all', label: 'Semua' },
  { key: 'web', label: 'Web' },
  { key: 'data', label: 'Data' },
  { key: 'iot', label: 'IoT' },
  { key: 'statistik', label: 'Statistik' }
];

const PROJECTS = [
  {
    title: 'Freelance Skill Analytics',
    category: 'data',
    year: 2026,
    tags: ['Python', 'Colab'],
    image: 'img/projects/01.jpg',
    desc: 'Analisis peluang dan tren skill IT di pasar freelance global berdasarkan permintaan dan nilai proyek.',
    story: 'Project ini bertujuan untuk memahami peluang dan tren skill IT di pasar freelance global, dengan melihat seberapa besar peluang sebuah skill berdasarkan tingkat permintaan dan nilai proyeknya. Data dari website Freelancer dikumpulkan melalui web scraping, kemudian diolah untuk menemukan skill yang paling banyak dicari, memiliki nilai proyek tinggi, dan berpotensi menjadi sweet spot antara demand dan value.',
    links: [
      { label: 'Open Colab', url: 'https://colab.research.google.com/drive/14TdyTDhSKAlRcBkwaUGnxMaxDU43MT_z' },
      { label: 'GitHub', url: 'https://github.com/the1975/Data-Processing/blob/2e960a080a2ce43fa99c0c95393953f921428b32/Project_Data_Processing/Project_Data_Processing_Analisis_Pasar_Freelance.ipynb' }
    ]
  },
  {
    title: 'iPhone Price Scraper',
    category: 'data',
    year: 2026,
    tags: ['Scraping', 'API'],
    image: 'img/projects/02.jpg',
    desc: 'Scraping harga iPhone dari listing Google Shopping untuk melihat variasi dan pola harga antar model.',
    story: 'Project ini bertujuan untuk memahami perbedaan dan pola harga produk iPhone di pasar online, dengan melihat seberapa besar variasi harga antar model dan varian. Data harga dari berbagai listing Google Shopping dikumpulkan melalui web scraping, kemudian dibersihkan dan diolah untuk menghasilkan perbandingan harga yang lebih terstruktur serta menemukan pola harga di setiap model iPhone.',
    links: [
      { label: 'Open Colab', url: 'https://colab.research.google.com/drive/1DL0Ov7engivoRUmWcvVl5spf7mZmnSQd' },
      { label: 'GitHub', url: 'https://github.com/the1975/Data-Processing/blob/2e960a080a2ce43fa99c0c95393953f921428b32/Project_Data_Processing/scrapping_harga.ipynb' }
    ]
  },
  {
    title: 'iPhone Price Scraper',
    category: 'data',
    year: 2026,
    tags: ['Scraping', 'API'],
    image: 'img/projects/02.jpg',
    desc: 'Scraping harga iPhone dari listing Google Shopping untuk melihat variasi dan pola harga antar model.',
    story: 'Project ini bertujuan untuk memahami perbedaan dan pola harga produk iPhone di pasar online, dengan melihat seberapa besar variasi harga antar model dan varian. Data harga dari berbagai listing Google Shopping dikumpulkan melalui web scraping, kemudian dibersihkan dan diolah untuk menghasilkan perbandingan harga yang lebih terstruktur serta menemukan pola harga di setiap model iPhone.',
    links: [
      { label: 'Open Colab', url: 'https://colab.research.google.com/drive/1DL0Ov7engivoRUmWcvVl5spf7mZmnSQd' },
      { label: 'GitHub', url: 'https://github.com/the1975/Data-Processing/blob/2e960a080a2ce43fa99c0c95393953f921428b32/Project_Data_Processing/scrapping_harga.ipynb' }
    ]
  },
  {
    title: 'iPhone Price Scraper',
    category: 'data',
    year: 2026,
    tags: ['Scraping', 'API'],
    image: 'img/projects/02.jpg',
    desc: 'Scraping harga iPhone dari listing Google Shopping untuk melihat variasi dan pola harga antar model.',
    story: 'Project ini bertujuan untuk memahami perbedaan dan pola harga produk iPhone di pasar online, dengan melihat seberapa besar variasi harga antar model dan varian. Data harga dari berbagai listing Google Shopping dikumpulkan melalui web scraping, kemudian dibersihkan dan diolah untuk menghasilkan perbandingan harga yang lebih terstruktur serta menemukan pola harga di setiap model iPhone.',
    links: [
      { label: 'Open Colab', url: 'https://colab.research.google.com/drive/1DL0Ov7engivoRUmWcvVl5spf7mZmnSQd' },
      { label: 'GitHub', url: 'https://github.com/the1975/Data-Processing/blob/2e960a080a2ce43fa99c0c95393953f921428b32/Project_Data_Processing/scrapping_harga.ipynb' }
    ]
  }
];

const CERTS = [
  { title: 'Dasar Pemrograman Web', issuer: 'Dicoding / Google Developers', year: 2026, image: 'img/certs/01.jpg',
    desc: 'Menyelesaikan kelas Dasar Pemrograman Web dari Dicoding dengan mempelajari dasar HTML dan CSS untuk membangun halaman web.',
    url: 'https://drive.google.com/file/d/1SHUnZHOastnwDPW0b03U6syp8VG7NEl7/view?usp=drivesdk', tag: 'Web', credId: 'QLZ9NQDKDZ5D', date: '• 12 September 2026', skills: ['HTML', 'CSS'] },
  { title: 'Dasar Pemrograman JavaScript', issuer: 'Dicoding', year: 2026, image: 'img/certs/02.jpg',
    desc: 'Menyelesaikan kelas Dasar Pemrograman JavaScript dari Dicoding dengan mempelajari fundamental JavaScript untuk membangun interaksi pada website.',
    url: 'https://drive.google.com/file/d/1hVj94UYxid7y2K5bTA0i1sCboJo9PTWk/view?usp=drivesdk', tag: 'JavaScript', credId: '2VX3VJJ8QPYQ', date: '• 13 September 2026', skills: ['JavaScript', 'ES6', 'OOP'] },
  { title: 'Membuat Front-End Web Untuk Pemula', issuer: 'Dicoding', year: 2026, image: 'img/certs/03.jpg',
    
    desc: 'Menyelesaikan kelas Belajar Membuat Front-End Web untuk Pemula dari Dicoding dengan mempelajari dasar pengembangan front-end menggunakan HTML, CSS, dan JavaScript.',
    url: 'https://drive.google.com/file/d/17J2L7T68c4_-K9LA3QaoXKJeQxhf2m8s/view?usp=drivesdk', tag: 'Frontend', credId: '53ΧΕΜΝΟEOPRN', date: '• 14 September 2026', skills: ['HTML', 'CSS', 'JavaScript'] },
  { title: 'Strategi Pengembangan Diri', issuer: 'Dicoding', year: 2026, image: 'img/certs/04.jpg',
    desc: 'Mempelajari strategi untuk mengembangkan potensi diri dan meningkatkan kesiapan menghadapi dunia profesional.',
    url: 'https://drive.google.com/file/d/1VnrJMLuFk6R4L7AbXaiVLVrh1nbeK0Fk/view?usp=drivesdk', tag: 'Frontend', credId: '53ΧΕΜΝΟEOPRN', date: '• 14 September 2026' },
  { title: 'Financial Literacy', issuer: 'Dicoding', year: 2026, image: 'img/certs/05.jpg',
    desc: 'Mempelajari dasar literasi keuangan, termasuk pengelolaan keuangan pribadi, perencanaan finansial, dan pengambilan keputusan keuangan yang bijak.',
    url: 'https://drive.google.com/file/d/1PSoQsLV6AHzc2aYxRYmeeXfKFZ70kzGV/view?usp=drivesdk' },
  { title: 'Spec-Driven Development dengan Kiro', issuer: 'Dicoding / AWS', year: 2026, image: 'img/certs/06.jpg',
    desc: 'Mempelajari pendekatan Spec-Driven Development untuk merancang dan mengembangkan perangkat lunak secara terstruktur dengan bantuan Kiro.',
    url: 'https://drive.google.com/file/d/137NBaeVzkzd7YpttS8Kox5CmnDGQ-Ow7/view?usp=drivesdk', tag: 'Frontend', credId: '53ΧΕΜΝΟEOPRN', date: '• 14 September 2026' },
  { title: 'Python Programming With RedHat', issuer: 'RedHat Academy', year: 2026, image: 'img/certs/07.jpg',
    desc: 'Mempelajari dasar pemrograman Python, termasuk sintaks, struktur data, fungsi, serta penerapan logika pemrograman untuk menyelesaikan masalah.',
    url: 'https://drive.google.com/file/d/1l0JW3VjHuyMq6YhwMUUre6qwnaWjVQT3/view?usp=drivesdk' },
  { title: 'Etika, Kesadaran, dan Identitas Manusia di Era Sistem Informasi Digital', issuer: 'UNP Kediri / UM', year: 2025, image: 'img/certs/08.jpg',
    desc: 'Mempelajari etika, kesadaran, dan identitas manusia serta penerapan etika AI dalam perspektif Sistem Informasi.',
    url: 'https://drive.google.com/file/d/1oF7OXaSraGDbcMCNdTlp7QE5U4mnXmgH/view?usp=drivesdk', tag: 'Frontend', credId: '53ΧΕΜΝΟEOPRN', date: '• 14 September 2026' }
];

const MOMENTS = [
  { kicker: 'Building', title: 'Karang Taruna Putra Budha', year: 2026, image: 'img/moments/01.jpg',
    tags: ['Teamwork', 'Community'],
    desc: 'Karang Taruna merupakan salah satu organisasi desa yang saya ikuti untuk mendapatkan pengalaman di luar lingkungan perkuliahan. Selama bergabung, saya belajar banyak hal mengenai kerja sama dalam tim, komunikasi, pembagian tugas, serta bagaimana merencanakan dan menjalankan berbagai kegiatan atau event di lingkungan masyarakat. Pengalaman ini membantu saya menjadi lebih terbiasa bekerja bersama orang lain, menyampaikan pendapat, menyelesaikan masalah, dan bertanggung jawab terhadap tugas yang diberikan.' },
  { kicker: 'Learning', title: 'Data Processing', year: 2026, image: 'img/moments/02.jpg',
    tags: ['Data', 'Learning'],
    desc: 'Exploring how structured data can be cleaned, processed, and transformed into information that is easier to understand and analyze.' },
  { kicker: 'Campus', title: 'A Day at Campus', year: 2026, image: 'img/moments/03.jpg',
    tags: ['Campus Life', 'Personal'],
    desc: 'Small moments and experiences from everyday university life, documenting the environment behind the work and learning.' },
  { kicker: 'Reflection', title: 'A Quieter Side', year: 2026, image: 'img/moments/04.jpg',
    tags: ['Personal', 'Journal'],
    desc: 'A quieter moment away from the screen, capturing the small pauses that become part of the journey.' }
];

// ID = bagian setelah /playlist/ di link Spotify (tanpa ?si=...). Playlist harus Public.
const PLAYLISTS = [
  { name: 'Favorites', id: '0rrZvtqBxtelJycIUBh449' },
  { name: 'Chill', id: '1W5EDOA0xOYKroTcsfP8ia' },
  { name: 'Focus', id: '0QvcKY0WILLAqIZDy1wCTw' }
];

// Kartu Spotify di section Aktivitas. Spotify tidak membuka daftar lagu tanpa login, jadi diisi manual.
// url playlist boleh dikosongkan (otomatis memakai PLAYLISTS[0]). cover = foto sampul: img/spotify/01.jpg dst.
const ON_REPEAT = {
  title: 'Coding & Late Night Mix',
  url: '',
  tracks: [
    { title: 'Color Your Night', artist: 'Lotus Juice, Azumi Takahashi', time: '3:47', cover: 'img/spotify/01.jpg' },
    { title: 'Sparkle', artist: 'RADWIMPS', time: '6:48', cover: 'img/spotify/02.jpg' },
    { title: 'Full Moon Full Life', artist: 'Azumi Takahashi, Lotus Juice', time: '4:42', cover: 'img/spotify/03.jpg' },
    { title: "It's Going Down Now", artist: 'Azumi Takahashi, Lotus Juice', time: '3:06', cover: 'img/spotify/04.jpg' }
  ]
};
