// Isi percakapan karakter (EN dan ID). Tiap baris = [tulisan di kotak putih, kalimat].
// Tulisan kosong = gelembung mini. Emote pixel ditulis :nama: (smile, blush, sad, angry, heart, note, coffee, sun, sparkle, eyes).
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
    hobby: [
      ['MUSIC', 'He codes with headphones on and Arctic Monkeys on repeat. :note:'],
      ['WEEKEND BUILDS', 'Weekends? Side projects. Always. Does that guy ever rest?! :angry:'],
      ['DATA', 'He gets weirdly excited about messy datasets. Weird, right? :eyes:']
    ],
    random: [
      ['BTW', 'One missing semicolon. Three hours. He STILL talks about it! :sad:'],
      ['COMPLAINT', "His CSS only behaves when nobody's watching. Ugh! :angry:"],
      ['RANDOM', "47 browser tabs open, and he says they're all important. :eyes:"],
      ['COMPLAINT', 'The coffee is cold again. Classic Leo. :coffee:']
    ],
    rant: [
      ['GRUMPY', 'Why am I stuck chatting here? I want coffee and music. :coffee: :note:'],
      ['LONELY', 'Where are my friends? Nobody ever visits me here... :sad:'],
      ['DREAMING', 'I want a vacation. Sun, sea, zero conversations. :sun:'],
      ['ANGRY', 'Hehhh! Scroll already! I am tired of talking all day! :angry:']
    ],
    tease: [
      ['HEY', 'Hm? Still here? Interested in me, or in Leo? :sparkle:'],
      ['HMM', "You haven't scrolled at all... am I that interesting? :blush:"],
      ['PSST', "Okay, I know I'm charming. But there's so much more below! :heart:"],
      ['REAL TALK', "Seriously, scroll down. Leo's projects beat my chatter. :angry:"]
    ],
    mini: [['', '......'], ['', 'Hmm...'], ['', ':note: La la la~'], ['', 'Ahem. :sparkle:']]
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
    hobby: [
      ['MUSIK', 'Ngoding pakai headphone, Arctic Monkeys diputar ulang terus. :note:'],
      ['WEEKEND BUILDS', 'Akhir pekan? Proyek sampingan. Terus. Dia nggak pernah istirahat?! :angry:'],
      ['DATA', 'Dia senang banget lihat data berantakan. Aneh kan? :eyes:']
    ],
    random: [
      ['BTW', 'Kurang satu titik koma. Tiga jam. Masih dibahas sampai sekarang! :sad:'],
      ['CURHAT', 'CSS-nya cuma nurut kalau nggak diawasi. Ih! :angry:'],
      ['RANDOM', 'Tab browsernya 47 dan katanya semuanya penting. :eyes:'],
      ['CURHAT', 'Kopinya dingin lagi. Khas Leo. :coffee:']
    ],
    rant: [
      ['NGAMBEK', 'Kenapa aku disuruh ngoceh lagi? Pengen ngopi sambil dengar musik. :coffee: :note:'],
      ['KANGEN', 'Temen-temenku mana ya? Nggak ada yang main ke sini... :sad:'],
      ['PENGEN', 'Pengen liburan. Matahari, pantai, nol obrolan. :sun:'],
      ['MARAH', 'Hehhh! Cepet scroll dong! Aku capek ngoceh mulu! :angry:']
    ],
    tease: [
      ['HEI', 'Hm? Masih di sini? Tertarik sama aku, atau sama Leo? :sparkle:'],
      ['HMM', 'Kamu belum scroll sama sekali lho... aku semenarik itu ya? :blush:'],
      ['PSST', 'Iya, aku tahu aku memikat. Tapi di bawah masih banyak lagi! :heart:'],
      ['JUJUR', 'Serius, scroll ke bawah. Proyek Leo lebih keren dari ocehanku. :angry:']
    ],
    mini: [['', '......'], ['', 'Hmm...'], ['', ':note: La la la~'], ['', 'Ehem. :sparkle:']]
  }
};
