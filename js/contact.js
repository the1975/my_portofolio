// Section Kontak: potret + kartu Email/WhatsApp, modal form (terkirim lewat FormSubmit), dan footer
// Pengaturan di data.js (SITE): email, whatsapp, links. Opsional: formUrl (alamat form lain, mis. Formspree) dan formKey.
I18N.add({
  en: {
    'ct.tag': 'OPEN FOR COLLABORATION', 'ct.title': "Let's Work Together.",
    'ct.desc': 'Have a web project idea, a data processing need, or just want to talk? Pick the channel that suits you best.',
    'ct.c1.t': 'Send an Email', 'ct.c1.d': 'Projects & collaboration', 'ct.c1.l': 'Open Form',
    'ct.c2.t': 'Chat on WhatsApp', 'ct.c2.d': 'Quick & short discussion', 'ct.c2.l': 'Start Chat',
    'ct.m.tag': 'SEND EMAIL', 'ct.m.t': 'Contact', 'ct.m.sub': 'Send a quick message, straight to my inbox.',
    'ct.l.name': 'Name', 'ct.l.email': 'Email', 'ct.l.msg': 'Message',
    'ct.p.name': 'Your name / organization...', 'ct.p.email': 'name@email.com...', 'ct.p.msg': 'Write your project idea or message here...',
    'ct.send': 'Send Message', 'ct.sending': 'Sending...', 'ct.note': 'Quick response • Within 24 hours',
    'ct.e.name': 'Please enter your name.', 'ct.e.email': 'Please enter your email.', 'ct.e.email2': 'That email address does not look right.',
    'ct.e.msg': 'Your message is too short (at least 10 characters).', 'ct.e.fail': 'The message could not be sent. Try again, or email me directly:',
    'ct.e.wait': 'Please wait a moment before sending another message.',
    'ct.ok.t': 'Message sent!', 'ct.ok.p': "Thanks for reaching out. I'll reply within 24 hours.", 'ct.ok.b': 'Close',
    'ct.close': 'Close', 'ct.top': 'Back to top',
    'ct.wa': 'Hi Leonardo, I saw your portfolio and would like to discuss a project.'
  },
  id: {
    'ct.tag': 'TERBUKA UNTUK KOLABORASI', 'ct.title': "Let's Work Together.",
    'ct.desc': 'Punya ide proyek web, pengolahan data, atau ingin berdiskusi? Pilih jalur yang paling nyaman untuk menghubungi saya.',
    'ct.c1.t': 'Kirim Email', 'ct.c1.d': 'Proyek & kolaborasi', 'ct.c1.l': 'Buka Form',
    'ct.c2.t': 'Chat WhatsApp', 'ct.c2.d': 'Diskusi singkat & cepat', 'ct.c2.l': 'Mulai Chat',
    'ct.m.tag': 'KIRIM EMAIL', 'ct.m.t': 'Hubungi', 'ct.m.sub': 'Kirim pesan cepat, langsung masuk ke inbox saya.',
    'ct.l.name': 'Nama', 'ct.l.email': 'Email', 'ct.l.msg': 'Pesan',
    'ct.p.name': 'Nama Anda / Organisasi...', 'ct.p.email': 'nama@email.com...', 'ct.p.msg': 'Tulis ide proyek atau pesan Anda di sini...',
    'ct.send': 'Kirim Pesan', 'ct.sending': 'Mengirim...', 'ct.note': 'Respons cepat • Dalam 24 jam',
    'ct.e.name': 'Nama wajib diisi.', 'ct.e.email': 'Email wajib diisi.', 'ct.e.email2': 'Format email belum benar.',
    'ct.e.msg': 'Pesan terlalu pendek (minimal 10 karakter).', 'ct.e.fail': 'Pesan belum bisa terkirim. Coba lagi, atau kirim langsung ke email:',
    'ct.e.wait': 'Tunggu sebentar sebelum mengirim pesan lagi.',
    'ct.ok.t': 'Pesan terkirim!', 'ct.ok.p': 'Terima kasih sudah menghubungi. Saya akan membalas dalam 24 jam.', 'ct.ok.b': 'Tutup',
    'ct.close': 'Tutup', 'ct.top': 'Kembali ke atas',
    'ct.wa': 'Halo Leonardo, saya melihat portofolio Anda dan ingin berdiskusi tentang proyek.'
  }
});

(() => {
  const root = document.getElementById('contact');
  if (!root) return;
  const $ = (id) => document.getElementById(id);
  const S = typeof SITE !== 'undefined' ? SITE : {};
  const first = String(S.name || '').split(' ')[0];
  const lang = () => (document.documentElement.lang === 'id' ? 'id' : 'en');
  const t = (k) => I18N.dict[lang()][k] || k;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE = 'cubic-bezier(.22, .61, .36, 1)';

  const dlg = $('ctModal'), form = $('ctForm'), view = $('ctView'), okBox = $('ctOk'), st = $('ctSt');
  const f = { name: $('ctName'), email: $('ctEmail'), msg: $('ctMsg'), hp: form.querySelector('[name="website"]') };
  const er = { name: $('ctNameE'), email: $('ctEmailE'), msg: $('ctMsgE') };
  const btn = $('ctSend'), btnT = $('ctSendT');
  const ov = dlg.querySelector('.ct-ov'), box = dlg.querySelector('.ct-box'), back = dlg.querySelector('.ct-mb');
  let busy = false, closing = false;

  /* ---------- teks yang tidak bisa lewat data-i18n (placeholder, label aksesibilitas, nama) ---------- */
  const paintText = () => {
    f.name.placeholder = t('ct.p.name'); f.email.placeholder = t('ct.p.email'); f.msg.placeholder = t('ct.p.msg');
    $('ctMT').textContent = `${t('ct.m.t')} ${first}`.trim();
    $('ctX').setAttribute('aria-label', t('ct.close'));
    $('ctTop').setAttribute('aria-label', t('ct.top'));
    btnT.textContent = busy ? t('ct.sending') : t('ct.send');
    $('ctWa').href = `https://wa.me/${S.whatsapp || ''}?text=${encodeURIComponent(t('ct.wa'))}`;
    $('ctCopy').textContent = `© ${new Date().getFullYear()} ${first}.`;
  };

  /* ---------- tautan footer ---------- */
  const L = S.links || {};
  $('ctLinks').innerHTML = [['GITHUB', L.github], ['LINKEDIN', L.linkedin], ['INSTAGRAM', L.instagram]]
    .filter((x) => x[1]).map((x) => `<li><a href="${esc(x[1])}" target="_blank" rel="noopener">${x[0]}</a></li>`).join('');
  $('ctTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }));

  /* ---------- validasi ---------- */
  const setErr = (k, msg) => {
    er[k].textContent = msg || '';
    f[k].setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (msg) f[k].setAttribute('aria-describedby', er[k].id); else f[k].removeAttribute('aria-describedby');
  };
  const validate = () => {
    const v = { name: f.name.value.trim(), email: f.email.value.trim(), msg: f.msg.value.trim() };
    setErr('name', v.name.length < 2 ? t('ct.e.name') : '');
    setErr('email', !v.email ? t('ct.e.email') : (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email) ? t('ct.e.email2') : ''));
    setErr('msg', v.msg.length < 10 ? t('ct.e.msg') : '');
    const bad = ['name', 'email', 'msg'].find((k) => f[k].getAttribute('aria-invalid') === 'true');
    if (bad) { f[bad].focus(); return null; }
    return v;
  };
  ['name', 'email', 'msg'].forEach((k) => f[k].addEventListener('input', () => { if (f[k].getAttribute('aria-invalid') === 'true') setErr(k, ''); }));

  /* ---------- kirim ---------- */
  const showStatus = (html) => { st.innerHTML = html; st.hidden = !html; };
  const post = async (v) => {
    const url = S.formUrl || `https://formsubmit.co/ajax/${encodeURIComponent(S.email || '')}`;
    const payload = { name: v.name, email: v.email, message: v.msg, _subject: `Pesan dari portofolio: ${v.name}`, _template: 'table', _captcha: 'false' };
    if (S.formKey) Object.assign(payload, { access_key: S.formKey, subject: payload._subject, from_name: v.name });
    const c = new AbortController(), id = setTimeout(() => c.abort(), 15000);
    try {
      const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload), signal: c.signal });
      let j = null;
      try { j = await r.json(); } catch (e) { /* abaikan */ }
      if (!r.ok || (j && (j.success === false || j.success === 'false' || j.ok === false))) throw new Error((j && j.message) || r.status);
    } finally { clearTimeout(id); }
  };
  const setBusy = (on) => {
    busy = on;
    btn.disabled = on;
    [f.name, f.email, f.msg].forEach((x) => { x.disabled = on; });
    btn.querySelector('svg').hidden = on;
    let sp = btn.querySelector('.ct-spin');
    if (on && !sp) { sp = document.createElement('span'); sp.className = 'ct-spin'; sp.setAttribute('aria-hidden', 'true'); btn.append(sp); }
    if (!on && sp) sp.remove();
    btnT.textContent = on ? t('ct.sending') : t('ct.send');
  };
  const showOk = () => {
    form.hidden = true; $('ctIntro').hidden = true; okBox.hidden = false;
    form.reset();
    if (!calm()) {
      okBox.animate([{ opacity: 0, translate: '0 12px' }, { opacity: 1, translate: '0 0' }], { duration: 650, easing: EASE });
      const p = okBox.querySelector('.ct-chk path');
      if (p) p.animate([{ strokeDashoffset: 40 }, { strokeDashoffset: 0 }], { duration: 700, delay: 200, easing: EASE, fill: 'backwards' });
    }
    $('ctOkB').focus();
  };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy) return;
    showStatus('');
    const v = validate();
    if (!v) return;
    if (f.hp.value) { showOk(); return; } // jebakan untuk bot: pura-pura berhasil
    let last = 0;
    try { last = +localStorage.getItem('ct:last') || 0; } catch (x) { /* abaikan */ }
    if (Date.now() - last < 30000) { showStatus(esc(t('ct.e.wait'))); return; }
    setBusy(true);
    try {
      await post(v);
      try { localStorage.setItem('ct:last', String(Date.now())); } catch (x) { /* abaikan */ }
      setBusy(false);
      showOk();
    } catch (err) {
      setBusy(false);
      showStatus(`${esc(t('ct.e.fail'))} <a href="mailto:${esc(S.email || '')}" style="text-decoration:underline">${esc(S.email || '')}</a>`);
    }
  });

  /* ---------- buka / tutup modal ---------- */
  const resetView = () => { form.hidden = false; $('ctIntro').hidden = false; okBox.hidden = true; showStatus(''); ['name', 'email', 'msg'].forEach((k) => setErr(k, '')); };
  const openM = () => {
    closing = false;
    dlg.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    resetView(); paintText();
    document.documentElement.classList.add('ct-lock');
    dlg.showModal();
    f.name.focus({ preventScroll: true });
    if (calm()) return;
    ov.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: 'ease-out' });
    box.animate([{ opacity: 0, translate: '0 28px', scale: .975 }, { opacity: 1, translate: '0 0', scale: 1 }], { duration: 750, easing: EASE });
    back.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(-3deg)' }], { duration: 1200, delay: 100, easing: EASE, fill: 'backwards' });
    dlg.querySelectorAll('.ct-ms > .ct-mh, #ctIntro > *, .ct-f, .ct-fr2').forEach((x, k) =>
      x.animate([{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0' }], { duration: 650, delay: 250 + k * 55, easing: EASE, fill: 'backwards' }));
  };
  const closeM = () => {
    if (!dlg.open || closing || busy) return;
    closing = true;
    const done = () => { dlg.close(); dlg.getAnimations({ subtree: true }).forEach((a) => a.cancel()); document.documentElement.classList.remove('ct-lock'); closing = false; };
    if (calm()) { done(); return; }
    ov.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 280, easing: 'ease-in', fill: 'forwards' });
    box.animate([{ opacity: 1, translate: '0 0', scale: 1 }, { opacity: 0, translate: '0 16px', scale: .985 }], { duration: 280, easing: 'ease-in', fill: 'forwards' }).finished.then(done, done);
  };
  $('ctMail').addEventListener('click', openM);
  $('ctX').addEventListener('click', closeM);
  $('ctOkB').addEventListener('click', closeM);
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target === ov) closeM(); });
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); closeM(); });

  paintText();
  document.addEventListener('langchange', paintText);
})();
