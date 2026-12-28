// Live IST clock (updates quietly once a minute)
function updateISTClock() {
  const els = document.querySelectorAll('[data-ist-clock]');
  if (!els.length) return;
  const now = new Date();
  const fmt = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
  const formatted = `${fmt.format(now)} IST`;
  els.forEach((el) => {
    el.textContent = formatted;
  });
}
updateISTClock();
setInterval(updateISTClock, 30000);

// Mobile menu toggle
const menuBtn = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'Close' : 'Menu';
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.textContent = 'Menu';
      document.body.style.overflow = '';
    });
  });
}

// Toast helper
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

// Copy email triggers
document.querySelectorAll('[data-copy]').forEach((el) => {
  el.addEventListener('click', (e) => {
    const val = el.getAttribute('data-copy');
    if (!val || !navigator.clipboard) return;
    e.preventDefault();
    navigator.clipboard.writeText(val).then(
      () => showToast(`Copied ${val}`),
      () => {
        window.location.href = `mailto:${val}`;
      }
    );
  });
});

// Project bucket filter on projects.html
const filterBtns = document.querySelectorAll('.filter-btn');
const dirCards = document.querySelectorAll('.dir-card');
if (filterBtns.length && dirCards.length) {
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      dirCards.forEach((card) => {
        const show = target === 'all' || card.getAttribute('data-bucket') === target;
        card.classList.toggle('hidden', !show);
      });
    });
  });
}

// Contact form validation and mailto handoff
const form = document.getElementById('contact-form');
if (form) {
  form.setAttribute('novalidate', 'true');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameEl = form.querySelector('#name');
    const emailEl = form.querySelector('#email');
    const phoneEl = form.querySelector('#phone');
    const msgEl = form.querySelector('#message');

    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const phone = phoneEl.value.trim();
    const message = msgEl.value.trim();

    let ok = true;
    const setErr = (id, text) => {
      const el = form.querySelector(`[data-err="${id}"]`);
      if (el) el.textContent = text;
    };

    setErr('name', '');
    setErr('email', '');
    setErr('message', '');

    if (!name) {
      setErr('name', 'Add your name');
      ok = false;
    }
    if (!email || !email.includes('@')) {
      setErr('email', 'Enter a valid email address');
      ok = false;
    }
    if (!message) {
      setErr('message', 'Write a short note about what you are building');
      ok = false;
    }
    if (!ok) return;

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\n\n${message}`
    );
    showToast('Opening your email app');
    window.location.href = `mailto:udaylal2005@gmail.com?subject=${subject}&body=${body}`;
  });
}
