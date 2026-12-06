// Percakapan karakter ala komik: satu banner muncul bergantian dan "ngegosipin" Leo.
// Tiap baris = [tulisan di kotak putih, kalimat]. Tambah atau ubah kalimat di sini.
const TALK = {
  en: {
    intro: [
      ['HELLO', 'Welcome! 😀'],
      ['HELLO', "Make yourself at home, okay? I promise I'm friendly. Mostly. 😉"],
      ['PSST', 'Oh? Are you curious about Leo? 👀'],
      ['PSST', "Fine, I'll tell you. But you didn't hear it from me! 🤫"]
    ],
    skill: [
      ['SYSTEMS THINKING', "Honestly, Leo won't write a single line before he sees the whole picture. Annoyingly organized. 🗺️"],
      ['PROBLEM SOLVING', 'Big problem? He just chops it into tiny pieces and fixes them one by one. Show-off. 🧩'],
      ['TEAMWORK', "He's actually great with people! He learned it running village events. Don't tell him I said that. 🤝"],
      ['FAST LEARNER', "New tool? He reads the docs, breaks it, then fixes it. That's his whole method. 📚"],
      ['ATTENTION TO DETAIL', 'He notices a 1-pixel misalignment from across the room. Seriously. Kind of scary. 🔍']
    ],
    hobby: [
      ['MUSIC', 'He codes with headphones on and Arctic Monkeys on repeat. Cool, I guess? 🎧'],
      ['WEEKEND BUILDS', 'Weekends? Side projects. Always side projects. Does that guy ever rest?! 🛠️'],
      ['DATA', 'He gets weirdly excited about messy datasets. Weird, right? 📊']
    ],
    random: [
      ['BTW', 'One missing semicolon. Three hours. And he STILL talks about it! 😭'],
      ['COMPLAINT', "His CSS only behaves when nobody's watching. Ugh! 🙃"],
      ['RANDOM', "He keeps 47 browser tabs open and says they're all important. All of them. 🗂️"],
      ['BTW', 'He says "five more minutes" about everything. Everything! ⏰'],
      ['COMPLAINT', 'The coffee is cold again. Classic Leo. ☕']
    ],
    tease: [
      ['HEY', 'Hm? Still here? 😏 Interested in me, or in Leo?'],
      ['HMM', "You haven't scrolled at all, you know... am I that interesting? 😳"],
      ['PSST', "Okay, okay, I know I'm charming. But there's so much more below! 👇"],
      ['REAL TALK', "Seriously, scroll down. Leo's projects are way better than my chatter. 😤"]
    ]
  },
  id: {
    intro: [
      ['HALO', 'Selamat datang! 😀'],
      ['HALO', 'Anggap aja rumah sendiri, ya. Aku ramah kok. Kebanyakan. 😉'],
      ['PSST', 'Oh? Kamu penasaran sama Leo ya? 👀'],
      ['PSST', 'Ya udah, aku cerita. Tapi jangan bilang-bilang ya! 🤫']
    ],
    skill: [
      ['BERPIKIR SISTEM', 'Jujur, Leo nggak bakal nulis satu baris pun sebelum lihat gambaran besarnya. Rapi banget, nyebelin. 🗺️'],
      ['PEMECAHAN MASALAH', 'Masalah gede? Dipecah kecil-kecil, diberesin satu-satu. Sok jago banget. 🧩'],
      ['KERJA TIM', 'Dia tuh sebenarnya jago kerja bareng orang! Belajarnya dari ngurus acara desa. Jangan bilang dia ya. 🤝'],
      ['CEPAT BELAJAR', 'Alat baru? Baca dokumentasi, dibongkar, terus dibenerin. Gitu aja metodenya. 📚'],
      ['TELITI', 'Geser satu pixel aja dia sadar dari jauh. Serius. Agak serem. 🔍']
    ],
    hobby: [
      ['MUSIK', 'Ngoding sambil pakai headphone, Arctic Monkeys diputar ulang terus. Keren sih, kayaknya. 🎧'],
      ['WEEKEND BUILDS', 'Akhir pekan? Proyek sampingan. Selalu proyek sampingan. Dia nggak pernah istirahat apa?! 🛠️'],
      ['DATA', 'Anehnya dia senang banget lihat data yang berantakan. Aneh kan? 📊']
    ],
    random: [
      ['BTW', 'Kurang satu titik koma. Tiga jam. Dan dia MASIH bahas itu! 😭'],
      ['CURHAT', 'CSS-nya cuma nurut kalau nggak diawasi. Ih! 🙃'],
      ['RANDOM', 'Tab browsernya ada 47 dan katanya semuanya penting. Semuanya. 🗂️'],
      ['BTW', 'Selalu bilang "lima menit lagi" soal apa pun. Apa pun! ⏰'],
      ['CURHAT', 'Kopinya dingin lagi. Khas Leo. ☕']
    ],
    tease: [
      ['HEI', 'Hm? Masih di sini? 😏 Tertarik sama aku, atau sama Leo?'],
      ['HMM', 'Kamu belum scroll sama sekali lho... aku semenarik itu ya? 😳'],
      ['PSST', 'Iya iya, aku tahu aku memikat. Tapi di bawah masih banyak yang harus kamu lihat! 👇'],
      ['JUJUR', 'Serius, scroll ke bawah. Proyek Leo jauh lebih keren dari ocehanku. 😤']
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
  const pointer = { skill: 0, hobby: 0, random: 0, tease: 0 };
  let step = 0, round = 0, beat = 0, lastPos = 0, wait = 0, typer = 0, heroOn = true;
  const data = () => TALK[document.documentElement.lang] || TALK.en;
  const split = (s) => (window.Intl && Intl.Segmenter)
    ? Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(s), (x) => x.segment)
    : Array.from(s);

  const pick = () => {
    const d = data();
    if (step < d.intro.length) { const i = step; step += 1; return { kind: 'intro', item: d.intro[i], pos: introPos[i] }; }
    beat += 1;
    const idle = performance.now() > 25000 && window.scrollY < 80;
    let kind;
    if (idle && beat % 2 === 0) kind = 'tease';
    else { kind = kinds[round % kinds.length]; round += 1; }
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
  const play = () => { stop(); step = 0; round = 0; beat = 0; box.className = 'say'; wait = setTimeout(show, 400); };
  const pause = () => { stop(); box.className = 'say'; };
  const resume = () => { clearTimeout(wait); wait = setTimeout(show, 600); };

  box.addEventListener('click', () => {
    if (calm) { show(); return; }
    if (!box.classList.contains('is-in')) return;
    if (box.classList.contains('is-typing')) { stop(); typedEl.textContent = ghostEl.textContent; wait = setTimeout(hide, 900); } else hide();
  });
  document.addEventListener('langchange', play);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); else if (heroOn) resume(); });
  const home = document.getElementById('home');
  if (home && 'IntersectionObserver' in window) {
    new IntersectionObserver((es) => {
      heroOn = es[0].isIntersecting;
      if (heroOn && !document.hidden) resume(); else pause();
    }, { threshold: 0.2 }).observe(home);
  }
}
