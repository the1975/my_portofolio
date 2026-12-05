// Inti: navbar, menu HP, muncul saat scroll, lalu nyalakan bahasa (harus dimuat paling akhir)
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
addEventListener('scroll', onScroll, { passive: true });

const menuBtn = document.getElementById('menuBtn');
const menuPanel = document.getElementById('menuPanel');
const setMenu = (open) => {
  menuPanel.classList.toggle('hidden', !open);
  menuBtn.setAttribute('aria-expanded', String(open));
};
menuBtn.addEventListener('click', () => setMenu(menuPanel.classList.contains('hidden')));
menuPanel.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

const rv = document.querySelectorAll('.rv');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -48px 0px' });
  rv.forEach((el) => io.observe(el));
} else {
  rv.forEach((el) => el.classList.add('is-visible'));
}

I18N.init();

// menu aktif mengikuti section yang sedang terlihat
const navLinks = [...document.querySelectorAll('.nav-link')];
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    navLinks.forEach((l) => l.removeAttribute('aria-current'));
    const l = navLinks.find((x) => x.getAttribute('href') === '#' + e.target.id);
    if (l) l.setAttribute('aria-current', 'true');
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section[id]').forEach((s) => spy.observe(s));
