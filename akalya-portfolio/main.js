// THEME + ACCENT persistence
const root = document.documentElement;
const storedTheme = localStorage.getItem('theme');
const storedAccent = localStorage.getItem('accent');
if (storedTheme) root.setAttribute('data-theme', storedTheme);
if (storedAccent) root.setAttribute('data-accent', storedAccent);

// Mobile nav toggle + underline indicator
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.getElementById('nav-menu');
const underline = document.querySelector('.nav-underline');

function positionUnderline(target) {
  if (!underline || !target) return;
  const rect = target.getBoundingClientRect();
  const parent = target.parentElement.parentElement.getBoundingClientRect();
  underline.style.width = rect.width + 'px';
  underline.style.transform = `translateX(${rect.left - parent.left}px)`;
}

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  const links = navMenu.querySelectorAll('.nav-link');
  links.forEach(link => link.addEventListener('mouseenter', e => positionUnderline(e.currentTarget)));
  links.forEach(link => link.addEventListener('focus', e => positionUnderline(e.currentTarget)));
  window.addEventListener('resize', () => {
    const active = document.querySelector('.nav-link[aria-current="true"]');
    positionUnderline(active);
  });
}

// Active section highlight
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
function setActiveNav() {
  let currentId = '';
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top + window.scrollY;
    if (window.scrollY + 140 >= top) currentId = sec.id;
  });
  navLinks.forEach(a => {
    const isActive = a.getAttribute('href') === '#' + currentId;
    a.setAttribute('aria-current', isActive ? 'true' : 'false');
    if (isActive) positionUnderline(a);
  });
}
setActiveNav();
document.addEventListener('scroll', setActiveNav);

// Smooth scroll offset
const header = document.querySelector('.site-header');
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const id = anchor.getAttribute('href');
    if (id.length > 1) {
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const offset = (header ? header.offsetHeight : 0) + 12;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
        history.pushState(null, '', id);
      }
    }
  });
});

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// Demo form validation
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const message = form.querySelector('#message');
    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
      alert('Please complete all fields.');
      return;
    }
    alert('Thank you! This is a demo form.');
    form.reset();
  });
}

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
}

// Accent picker
const accentToggle = document.getElementById('accentToggle');
const accentMenu = document.getElementById('accentMenu');
if (accentToggle && accentMenu) {
  function closeMenu() {
    accentMenu.classList.remove('open');
    accentToggle.setAttribute('aria-expanded', 'false');
  }
  accentToggle.addEventListener('click', () => {
    const open = accentMenu.classList.toggle('open');
    accentToggle.setAttribute('aria-expanded', String(open));
  });
  accentMenu.querySelectorAll('.swatch').forEach(btn => {
    btn.addEventListener('click', () => {
      const accent = btn.getAttribute('data-accent');
      root.setAttribute('data-accent', accent);
      localStorage.setItem('accent', accent);
      closeMenu();
    });
  });
  document.addEventListener('click', e => {
    if (!accentMenu.contains(e.target) && !accentToggle.contains(e.target)) closeMenu();
  });
}
