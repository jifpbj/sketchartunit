(function () {
  const hamburger = document.querySelector('.nav-hamburger');
  const body = document.body;

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      const open = body.classList.toggle('nav-open');
      hamburger.setAttribute('aria-expanded', open);
    });

    document.querySelectorAll('.nav-links a').forEach(a => {
      a.addEventListener('click', () => {
        body.classList.remove('nav-open');
        hamburger.setAttribute('aria-expanded', false);
      });
    });
  }

  // Highlight active link
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href').replace(/\/$/, '') || '/';
    if (href === path) a.classList.add('active');
  });
})();
