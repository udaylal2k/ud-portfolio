// Sticky header border
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  if (!header) return;
  header.classList.toggle('scrolled', window.scrollY > 12);
}, { passive: true });

// Mobile menu toggle
const menuBtn = document.querySelector('.menu-toggle');
if (menuBtn && header) {
  menuBtn.addEventListener('click', () => {
    const open = header.classList.toggle('menu-open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'Close' : 'Menu';
  });
}

// Live Bangalore (IST) clock
const clockEl = document.getElementById('ist-clock');
function updateClock() {
  if (!clockEl) return;
  const now = new Date();
  const day = new Intl.DateTimeFormat('en-IN', {
    weekday: 'short', timeZone: 'Asia/Kolkata'
  }).format(now);
  const time = new Intl.DateTimeFormat('en-IN', {
    hour: 'numeric', minute: '2-digit', second: '2-digit',
    hour12: true, timeZone: 'Asia/Kolkata'
  }).format(now).toUpperCase();
  clockEl.textContent = `${day} ~ ${time} ~ IST`;
}
updateClock();
setInterval(updateClock, 1000);

// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('visible'));
}

// Project filter tabs (projects.html)
const filterBtns = document.querySelectorAll('.filter-btn');
const dirCards = document.querySelectorAll('.dir-card');
if (filterBtns.length && dirCards.length) {
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      dirCards.forEach((card) => {
        const show = cat === 'all' || card.dataset.bucket === cat;
        card.classList.toggle('hidden', !show);
      });
    });
  });
}

// Copy email helper
const toast = document.getElementById('toast');
function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
}

document.querySelectorAll('[data-copy]').forEach((el) => {
  el.addEventListener('click', (e) => {
    const val = el.dataset.copy;
    if (navigator.clipboard && val) {
      e.preventDefault();
      navigator.clipboard.writeText(val).then(() => {
        showToast(`Copied ${val}`);
      }).catch(() => {
        window.location.href = `mailto:${val}`;
      });
    }
  });
});

// Contact form mailto handoff
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(contactForm);
    const name = data.get('name') || '';
    const phone = data.get('phone') || '';
    const email = data.get('email') || '';
    const msg = data.get('message') || '';
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${msg}`);
    window.location.href = `mailto:udaylal2005@gmail.com?subject=${subject}&body=${body}`;
    showToast('Opening your email app');
  });
}
