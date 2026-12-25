const root = document.documentElement;
const header = document.querySelector('.header');
const nav = document.querySelector('.nav');
const burger = document.querySelector('.burger');
const themeButton = document.querySelector('.theme');
const themeColor = document.querySelector('meta[name="theme-color"]');

// Theme
function syncTheme() {
  const dark = root.dataset.theme === 'dark';
  themeButton.setAttribute('aria-pressed', dark);
  themeColor.content = dark ? '#060b22' : '#f3f5fe';
}
themeButton.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch { /* storage blocked */ }
  syncTheme();
});
syncTheme();

// Mobile menu
function setMenu(open) {
  nav.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
}
burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('click', (e) => { if (!header.contains(e.target)) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); burger.focus(); }
});

// Active link: the last section whose top has passed the upper third of the
// screen. At the page end, sections too low to get there share the remainder,
// so the link just clicked wins.
// Project pages link back to the home page, so they have no section to follow.
const links = [...nav.querySelectorAll('a[href^="#"]')];
const sections = links.map((a) => document.querySelector(a.hash));
let clicked = null;
function onScroll() {
  header.classList.toggle('scrolled', scrollY > 20);
  const atEnd = innerHeight + scrollY >= root.scrollHeight - 4;
  let index = 0;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight / 3) index = i; });
  if (atEnd && scrollY > 0) index = clicked ?? sections.length - 1;
  links.forEach((a, i) => {
    a.classList.toggle('active', i === index);
    if (i === index) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
}
document.addEventListener('click', (e) => {
  const hash = e.target.closest('a[href^="#"]')?.hash;
  const i = links.findIndex((a) => a.hash === hash);
  if (i >= 0) { clicked = i; onScroll(); }
});
['wheel', 'touchmove', 'keydown'].forEach((t) => addEventListener(t, () => { clicked = null; }, { passive: true }));
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();

// Reveal cards on scroll
const observer = new IntersectionObserver((entries) => {
  entries.filter((e) => e.isIntersecting).forEach((e) => {
    e.target.classList.add('in');
    observer.unobserve(e.target);
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
