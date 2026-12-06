// Percakapan karakter ala komik: satu banner muncul bergantian dan "ngegosipin" Leo.
// Tiap baris = [tulisan di kotak putih, kalimat]. Tambah atau ubah kalimat di sini.
const TALK = {
  en: {
    intro: [
      ['HELLO', 'Welcome! 😀'],
      ['HELLO', "Hope you're comfortable here. Take your time! 😊"],
      ['PSST', 'Wait... are you curious about Leo? 👀'],
      ['PSST', "Let me tell you what he's like. Don't tell him I said so! 🤫"]
    ],
    skill: [
      ['SYSTEMS THINKING', 'Leo never starts coding before he sees the whole picture. Very methodical! 🗺️'],
      ['PROBLEM SOLVING', 'Big problem? He chops it into tiny pieces and solves them one by one. 🧩'],
      ['TEAMWORK', 'Surprisingly good with people. He learned it organizing village events. 🤝'],
      ['FAST LEARNER', 'New tool? He reads the docs, breaks it, then fixes it. That is how he learns. 📚'],
      ['ATTENTION TO DETAIL', 'He can spot a 1-pixel misalignment from across the room. Seriously. 🔍']
    ],
    hobby: [
      ['MUSIC', 'He codes with headphones on. Arctic Monkeys on repeat. 🎧'],
      ['WEEKEND BUILDS', 'Weekends? Side projects. Always side projects. 🛠️'],
      ['DATA', 'He gets weirdly excited about messy datasets. Weird, right? 📊']
    ],
    random: [
      ['BTW', 'One missing semicolon. Three hours. He still talks about it. 😭'],
      ['COMPLAINT', 'His CSS only behaves when nobody is watching. 🙃'],
      ['RANDOM', 'Coding on a phone is a sport. His thumbs deserve a medal. 🏅'],
      ['BTW', 'He says "five more minutes" about everything. Everything. ⏰'],
      ['COMPLAINT', 'The coffee is cold again. Classic Leo. ☕']
    ]
  },
  id: {
    intro: [
      ['HALO', 'Selamat datang! 😀'],
      ['HALO', 'Semoga betah dan nyaman ya. Santai aja! 😊'],
      ['PSST', 'Eh... kamu penasaran sama Leo ya? 👀'],
      ['PSST', 'Sini aku ceritain orangnya. Jangan bilang-bilang ya! 🤫']
    ],
    skill: [
      ['BERPIKIR SISTEM', 'Leo nggak pernah mulai ngoding sebelum lihat gambaran besarnya. Rapi banget! 🗺️'],
      ['PEMECAHAN MASALAH', 'Masalah besar? Dipecah kecil-kecil, lalu diberesin satu-satu. 🧩'],
      ['KERJA TIM', 'Ternyata jago kerja bareng orang. Belajarnya dari ngurus acara desa. 🤝'],
      ['CEPAT BELAJAR', 'Alat baru? Baca dokumentasi, dibongkar, lalu dibenerin. Gitu cara belajarnya. 📚'],
      ['TELITI', 'Geser satu pixel aja dia sadar dari jauh. Serius. 🔍']
    ],
    hobby: [
      ['MUSIK', 'Ngoding sambil pakai headphone. Arctic Monkeys terus diputar ulang. 🎧'],
      ['WEEKEND BUILDS', 'Akhir pekan? Proyek sampingan. Selalu proyek sampingan. 🛠️'],
      ['DATA', 'Anehnya dia senang banget lihat data yang berantakan. Aneh kan? 📊']
    ],
    random: [
      ['BTW', 'Kurang satu titik koma. Tiga jam. Sampai sekarang masih dibahas. 😭'],
      ['CURHAT', 'CSS-nya cuma nurut kalau nggak diawasi. 🙃'],
      ['RANDOM', 'Ngoding di HP itu olahraga. Jempolnya pantas dapat medali. 🏅'],
      ['BTW', 'Selalu bilang "lima menit lagi" soal apa pun. Apa pun. ⏰'],
      ['CURHAT', 'Kopinya dingin lagi. Khas Leo. ☕']
    ]
  }
};

const talkStage = document.getElementById('sayStage');
if (talkStage) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const figure = talkStage.closest('figure');
  const BG = '<svg class="say-bg" viewBox="0 0 320 100" preserveAspectRatio="none" aria-hidden="true"><polygon points="28,14 300,8 292,92 20,96" fill="#1C1C1C"/><polygon points="34,70 2,104 48,90" fill="#1C1C1C"/><polygon points="296,30 332,-8 304,76" fill="#F4F3EE" stroke="#1C1C1C" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>';
  const box = document.createElement('div');
  box.className = 'say';
  box.innerHTML = BG + '<span class="say-tag"><span class="say-tag-t"></span></span><p class="say-text"><span class="say-ghost" aria-hidden="true"></span><span class="say-typed"></span></p>';
  talkStage.appendChild(box);
  const tagEl = box.querySelector('.say-tag-t');
  const ghostEl = box.querySelector('.say-ghost');
  const typedEl = box.querySelector('.say-typed');

  const kinds = ['skill', 'hobby', 'random'];
  const introPos = [2, 2, 1, 3];
  const pointer = { skill: 0, hobby: 0, random: 0 };
  let step = 0, round = 0, lastPos = 0, wait = 0, typer = 0;
  const data = () => TALK[document.documentElement.lang] || TALK.en;
  const split = (s) => (window.Intl && Intl.Segmenter)
    ? Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(s), (x) => x.segment)
    : Array.from(s);

  const pick = () => {
    const d = data();
    if (step < d.intro.length) { const i = step; step += 1; return { kind: 'intro', item: d.intro[i], pos: introPos[i] }; }
    const kind = kinds[round % kinds.length];
    round += 1;
    const list = d[kind];
    const item = list[pointer[kind] % list.length];
    pointer[kind] += 1;
    let pos = kind === 'skill' ? 1 : kind === 'hobby' ? 2 : 0;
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
    wait = setTimeout(show, 1500);
  };
  const show = () => {
    stop();
    const line = pick();
    lastPos = line.pos;
    box.className = 'say say--' + line.pos;
    void box.offsetWidth;
    tagEl.textContent = line.item[0];
    ghostEl.textContent = line.item[1];
    typedEl.textContent = '';
    box.classList.add('is-in');
    document.dispatchEvent(new CustomEvent('hero:say', { detail: { kind: line.kind, tag: line.item[0], text: line.item[1], pos: line.pos } }));
    if (calm) { typedEl.textContent = line.item[1]; return; }
    const chars = split(line.item[1]);
    box.classList.add('is-typing');
    figure.classList.add('is-talking');
    let n = 0;
    typer = setInterval(() => {
      n += 1;
      typedEl.textContent = chars.slice(0, n).join('');
      if (n >= chars.length) {
        clearInterval(typer);
        figure.classList.remove('is-talking');
        box.classList.remove('is-typing');
        wait = setTimeout(hide, 1800 + chars.length * 35);
      }
    }, 32);
  };
  const play = () => { stop(); step = 0; round = 0; box.className = 'say'; wait = setTimeout(show, 400); };

  box.addEventListener('click', () => {
    if (calm) { show(); return; }
    if (!box.classList.contains('is-in')) return;
    if (box.classList.contains('is-typing')) { stop(); typedEl.textContent = ghostEl.textContent; wait = setTimeout(hide, 900); } else hide();
  });
  document.addEventListener('langchange', play);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { stop(); box.className = 'say'; } else { clearTimeout(wait); wait = setTimeout(show, 600); }
  });
}
