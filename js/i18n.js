// Mesin bahasa. Tiap section mendaftarkan teksnya sendiri lewat I18N.add({ en: {...}, id: {...} })
window.I18N = {
  dict: { en: {}, id: {} },
  add(t) { Object.assign(this.dict.en, t.en); Object.assign(this.dict.id, t.id); },
  apply(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const text = this.dict[lang][el.dataset.i18n];
      if (!text) return;
      if (el.hasAttribute('data-i18n-mark')) {
        el.innerHTML = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*(.+?)\*/g, '<mark class="hl">$1</mark>');
      } else el.textContent = text;
    });
    try { localStorage.setItem('lang', lang); } catch {}
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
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
