const Lightbox = (function () {
  let images = [];
  let current = 0;
  let triggerEl = null;
  let lb, lbImg, lbPrev, lbNext, lbClose, lbCounter;

  function build() {
    lb = document.createElement('div');
    lb.id = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Image viewer');

    lb.innerHTML = `
      <div class="lb-img-wrap">
        <img id="lb-img" alt="" />
      </div>
      <button class="lb-btn" id="lb-prev" aria-label="Previous">&#8592;</button>
      <button class="lb-btn" id="lb-next" aria-label="Next">&#8594;</button>
      <button id="lb-close" aria-label="Close">&#10005;</button>
      <div id="lb-counter"></div>
    `;

    document.body.appendChild(lb);

    lbImg = document.getElementById('lb-img');
    lbPrev = document.getElementById('lb-prev');
    lbNext = document.getElementById('lb-next');
    lbClose = document.getElementById('lb-close');
    lbCounter = document.getElementById('lb-counter');

    lbPrev.addEventListener('click', prev);
    lbNext.addEventListener('click', next);
    lbClose.addEventListener('click', close);

    lb.addEventListener('click', e => {
      if (e.target === lb) close();
    });

    // Touch swipe
    let touchX = 0;
    lb.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) dx < 0 ? next() : prev();
    });
  }

  function show(index) {
    current = (index + images.length) % images.length;
    lbCounter.textContent = `${current + 1} / ${images.length}`;

    lbImg.classList.add('switching');
    setTimeout(() => {
      lbImg.src = images[current].src;
      lbImg.alt = images[current].alt;
      lbImg.classList.remove('switching');
    }, 180);
  }

  function open(index) {
    if (!lb) build();
    show(index);
    lb.classList.add('open');
    lb.focus();
    document.addEventListener('keydown', onKey);
  }

  function close() {
    lb.classList.remove('open');
    document.removeEventListener('keydown', onKey);
    if (triggerEl) triggerEl.focus();
  }

  function prev() { show(current - 1); }
  function next() { show(current + 1); }

  function onKey(e) {
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  }

  return {
    init(imgs) { images = imgs; },
    open(index, el) { triggerEl = el || null; open(index); },
  };
})();
