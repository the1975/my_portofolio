// Mesin bahasa. Tiap section mendaftarkan teksnya sendiri lewat I18N.add({ en: {...}, id: {...} })
window.I18N = {
  dict: { en: {}, id: {} },
  add(t) { Object.assign(this.dict.en, t.en); Object.assign(this.dict.id, t.id); },
  apply(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const text = this.dict[lang][el.dataset.i18n];
      if (text) el.textContent = text;
    });
    try { localStorage.setItem('lang', lang); } catch {}
  },
  init() {
    let saved = null;
    try { saved = localStorage.getItem('lang'); } catch {}
    this.apply(saved === 'id' ? 'id' : 'en');
    document.getElementById('langBtn').addEventListener('click', () => {
      this.apply(document.documentElement.lang === 'en' ? 'id' : 'en');
    });
  }
};
