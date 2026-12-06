// Isi percakapan karakter (EN dan ID). Tiap baris = [tulisan di kotak putih, kalimat].
// Tulisan kosong = gelembung mini. Emote pixel ditulis :nama: (smile, blush, sad, angry, heart, note, coffee, sun, sparkle, eyes).
// Urutan putaran: intro (sekali) -> skill (3 baris) -> personality (3 baris) -> di luar topik (pembuka, keluhan, godaan), lalu ulang.
const PAL = { k: '#1C1C1C', f: '#F2DDB0', r: '#C86D51', w: '#F4F3EE', y: '#E8C468' };
const ART = {
  smile: '..kkkk../.kffffk./kfkffkfk/kffffffk/kfkffkfk/kffkkffk/.kffffk./..kkkk..',
  blush: '..kkkk../.kffffk./kfkffkfk/krffffrk/kffkkffk/kffffffk/.kffffk./..kkkk..',
  sad: '..kkkk../.kffffk./kfkffkfk/kffffffk/kffkkffk/kfkffkfk/.kffffk./..kkkk..',
  angry: '..kkkk../.kkrrkk./krkrrkrk/krrrrrrk/krrkkrrk/krkrrkrk/.krrrrk./..kkkk..',
  heart: '.rr..rr./rrrrrrrr/rrrrrrrr/rrrrrrrr/.rrrrrr./..rrrr../...rr.../........',
  note: '..wwwwww/..wwwwww/..w....w/..w....w/..w....w/www..www/www..www/.w....w.',
  coffee: '.w..w.../..w..w../......../wwwwww../wrrrrwww/wrrrrw.w/wrrrrwww/.wwww...',
  sun: 'y..yy..y/.y.yy.y./..yyyy../yyyyyyyy/yyyyyyyy/..yyyy../.y.yy.y./y..yy..y',
  sparkle: '...yy.../...yy.../..yyyy../yyyyyyyy/yyyyyyyy/..yyyy../...yy.../...yy...',
  eyes: '......../......../www..www/wkw..wkw/www..www/......../......../........'
};
const TALK = {
  en: {
    intro: [
      ['HELLO', 'Welcome! :smile:'],
      ['HELLO', "Make yourself at home, okay? I promise I'm friendly. Mostly. :sparkle:"],
      ['PSST', 'Oh? Are you curious about Leo? :eyes:'],
      ['PSST', "Fine, I'll tell you. But you didn't hear it from me! :smile:"]
    ],
    skill: [
      ['SYSTEMS THINKING', "Honestly, Leo won't write a line before he sees the big picture. :smile:"],
      ['PROBLEM SOLVING', 'Big problem? He chops it into tiny pieces. Show-off. :sparkle:'],
      ['TEAMWORK', "He's great with people, learned it running village events. Shh! :heart:"],
      ['FAST LEARNER', 'New tool? He reads the docs, breaks it, then fixes it. :smile:'],
      ['ATTENTION TO DETAIL', 'He spots a 1-pixel misalignment from across the room. Scary. :eyes:']
    ],
    persona: [
      ['MUSIC LOVER', 'He codes with headphones on and Arctic Monkeys on repeat. :note:'],
      ['WORKAHOLIC', 'Weekends? Side projects. Always. Does that guy ever rest?! :angry:'],
      ['CURIOUS', 'He gets weirdly excited about messy datasets. Weird, right? :eyes:'],
      ['STUBBORN', 'One missing semicolon. Three hours. He STILL talks about it! :sad:'],
      ['DEDICATED', 'He says "five more minutes" and codes for three more hours. :sparkle:'],
      ['COFFEE FAN', 'The coffee is cold again. Classic Leo. :coffee:'],
      ['TAB HOARDER', "47 browser tabs open, and he says they're all important. :eyes:"]
    ],
    opener: [['', '......'], ['', 'Hmm...'], ['', ':note: La la la~'], ['', 'Ahem. :sparkle:']],
    rant: [
      ['GRUMPY', 'Still here? I am tired of talking all day... :angry:'],
      ['GRUMPY', 'Why am I stuck chatting here? I want coffee and music. :coffee: :note:'],
      ['LONELY', 'Where are my friends? Nobody ever visits me here... :sad:'],
      ['DREAMING', 'I want a vacation. Sun, sea, zero conversations. :sun:']
    ],
    tease: [
      ['HEY', 'Wait... have you been staring at me this whole time? :blush:'],
      ['HMM', 'Interested in me, or in Leo? :sparkle:'],
      ['PSST', "Okay, I know I'm charming. But there's so much more below! :heart:"],
      ['REAL TALK', "Seriously, scroll down. Leo's projects beat my chatter. :angry:"]
    ]
  },
  id: {
    intro: [
      ['HALO', 'Selamat datang! :smile:'],
      ['HALO', 'Anggap rumah sendiri, ya. Aku ramah kok. Kebanyakan. :sparkle:'],
      ['PSST', 'Oh? Kamu penasaran sama Leo ya? :eyes:'],
      ['PSST', 'Ya udah, aku cerita. Tapi jangan bilang-bilang ya! :smile:']
    ],
    skill: [
      ['BERPIKIR SISTEM', 'Jujur, Leo nggak mulai nulis kode sebelum lihat gambaran besarnya. :smile:'],
      ['PEMECAHAN MASALAH', 'Masalah gede? Dipecah kecil-kecil, diberesin satu-satu. Sok jago. :sparkle:'],
      ['KERJA TIM', 'Jago kerja bareng orang, belajarnya dari ngurus acara desa. Ssst! :heart:'],
      ['CEPAT BELAJAR', 'Alat baru? Baca dokumentasi, dibongkar, lalu dibenerin. :smile:'],
      ['TELITI', 'Geser satu pixel aja dia sadar dari jauh. Serem. :eyes:']
    ],
    persona: [
      ['PECINTA MUSIK', 'Ngoding pakai headphone, Arctic Monkeys diputar ulang terus. :note:'],
      ['JARANG ISTIRAHAT', 'Akhir pekan? Proyek sampingan. Terus. Dia nggak pernah istirahat?! :angry:'],
      ['PENASARAN', 'Dia senang banget lihat data berantakan. Aneh kan? :eyes:'],
      ['KERAS KEPALA', 'Kurang satu titik koma. Tiga jam. Masih dibahas sampai sekarang! :sad:'],
      ['GIGIH', 'Bilangnya "lima menit lagi", ngodingnya tiga jam lagi. :sparkle:'],
      ['PECINTA KOPI', 'Kopinya dingin lagi. Khas Leo. :coffee:'],
      ['KOLEKTOR TAB', 'Tab browsernya 47 dan katanya semuanya penting. :eyes:']
    ],
    opener: [['', '......'], ['', 'Hmm...'], ['', ':note: La la la~'], ['', 'Ehem. :sparkle:']],
    rant: [
      ['NGAMBEK', 'Masih di sini juga? Aku capek ngoceh mulu... :angry:'],
      ['NGAMBEK', 'Kenapa aku disuruh ngoceh lagi? Pengen ngopi sambil dengar musik. :coffee: :note:'],
      ['KANGEN', 'Temen-temenku mana ya? Nggak ada yang main ke sini... :sad:'],
      ['PENGEN', 'Pengen liburan. Matahari, pantai, nol obrolan. :sun:']
    ],
    tease: [
      ['HEI', 'Tunggu... dari tadi kamu mandangin aku terus ya? :blush:'],
      ['HMM', 'Tertarik sama aku, atau sama Leo? :sparkle:'],
      ['PSST', 'Iya, aku tahu aku memikat. Tapi di bawah masih banyak lagi! :heart:'],
      ['JUJUR', 'Serius, scroll ke bawah. Proyek Leo lebih keren dari ocehanku. :angry:']
    ]
  }
};
