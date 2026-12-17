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

  const closeMenu = ({ restoreScroll = true } = {}) => {
    nav?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
    body.classList.remove('menu-open');
    body.style.top = '';
    if (restoreScroll) window.scrollTo({ top: savedScrollY, left: 0, behavior: 'instant' });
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

  nav?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', event => {
      const href = link.getAttribute('href') || '';
      if (!href.startsWith('#') || href.length < 2) {
        closeMenu();
        return;
      }

      const target = document.getElementById(href.slice(1));
      if (!target) {
        closeMenu();
        return;
      }

      event.preventDefault();
      closeMenu({ restoreScroll: false });
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: savedScrollY, left: 0, behavior: 'instant' });
        window.requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (window.location.hash !== href) history.pushState(null, '', href);
        });
      });
    });
  });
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