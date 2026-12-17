(() => {
  const menuButton = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');
  const body = document.body;
  const mobileQuery = window.matchMedia('(max-width: 700px)');
  let savedScrollY = 0;
  const header = document.querySelector('.site-header');
  const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 12);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  const closeMenu = () => {
    nav?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
    body.classList.remove('menu-open');
    body.style.top = '';
    window.scrollTo(0, savedScrollY);
  };

  const openMenu = () => {
    savedScrollY = window.scrollY;
    body.style.top = `-${savedScrollY}px`;
    nav?.classList.add('open');
    menuButton?.setAttribute('aria-expanded', 'true');
    menuButton?.setAttribute('aria-label', 'Close navigation');
    body.classList.add('menu-open');
  };

  menuButton?.addEventListener('click', () => {
    if (menuButton.getAttribute('aria-expanded') === 'true') closeMenu();
    else openMenu();
  });

  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
  mobileQuery.addEventListener?.('change', event => {
    if (!event.matches) closeMenu();
  });

  const revealItems = document.querySelectorAll('.reveal');
  document.querySelectorAll('.project-card, .timeline-item, .toolkit-row').forEach((item, index) => {
    item.style.transitionDelay = (index % 4) * 70 + 'ms';
  });
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();