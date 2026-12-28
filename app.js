const workSearch = document.querySelector('#work-search');
const workItems = [...document.querySelectorAll('.work-item')];
if (workSearch && workItems.length) {
  const params = new URLSearchParams(location.search);
  workSearch.value = params.get('q') || '';
  const filter = () => {
    const q = workSearch.value.trim().toLowerCase();
    workItems.forEach(item => {
      const text = ((item.dataset.search || '') + ' ' + item.textContent).toLowerCase();
      item.hidden = !!q && !text.includes(q);
    });
  };
  filter();
  workSearch.addEventListener('input', filter);
}

// Mark active section in top nav using passive scroll tracking (avoids IntersectionObserver hooks)
const navLinks = [...document.querySelectorAll('.nav__links a[href^="#"]')];
if (navLinks.length) {
  const pairs = navLinks
    .map(link => ({ link, el: document.querySelector(link.getAttribute('href')) }))
    .filter(x => x.el);

  const updateCurrent = () => {
    const mid = window.scrollY + window.innerHeight * 0.35;
    let active = null;
    for (const pair of pairs) {
      if (pair.el.offsetTop <= mid) active = pair;
    }
    pairs.forEach(p => p.link.classList.toggle('is-current', p === active));
  };
  window.addEventListener('scroll', updateCurrent, { passive: true });
  updateCurrent();
}
