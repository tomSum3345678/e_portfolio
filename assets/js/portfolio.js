/* Lightweight zero-dependency interactions for Tom SUM E-Portfolio */
(function () {
  // Mobile nav toggle
  const navToggle = document.querySelector('[data-nav-toggle]');
  const navLinks = document.querySelector('[data-nav-links]');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      const open = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Portfolio category filter (index.html)
  const filterBtns = document.querySelectorAll('[data-filter]');
  const projectCards = document.querySelectorAll('[data-category]');
  if (filterBtns.length && projectCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const target = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        projectCards.forEach(function (card) {
          const cats = (card.getAttribute('data-category') || '').split(' ');
          const match = target === 'all' || cats.includes(target);
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  // Image lightbox for app screenshots
  const zoomables = document.querySelectorAll('[data-lightbox]');
  if (zoomables.length) {
    const overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.innerHTML =
      '<button type="button" class="lightbox-close" aria-label="Close">&times;</button><img alt="Preview">';
    document.body.appendChild(overlay);

    const imgEl = overlay.querySelector('img');
    const closeBtn = overlay.querySelector('.lightbox-close');

    const close = function () {
      overlay.classList.remove('is-open');
    };

    zoomables.forEach(function (el) {
      el.addEventListener('click', function () {
        imgEl.src = el.getAttribute('src');
        imgEl.alt = el.getAttribute('alt') || 'Preview';
        overlay.classList.add('is-open');
      });
    });

    closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
  }

  // Scroll to top button
  const scrollBtn = document.createElement('button');
  scrollBtn.type = 'button';
  scrollBtn.className = 'scroll-top-btn';
  scrollBtn.setAttribute('aria-label', 'Back to top');
  scrollBtn.innerHTML = '<i class="fa fa-angle-up"></i>';
  document.body.appendChild(scrollBtn);

  window.addEventListener(
    'scroll',
    function () {
      scrollBtn.classList.toggle('is-visible', window.scrollY > 360);
    },
    { passive: true }
  );

  scrollBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
