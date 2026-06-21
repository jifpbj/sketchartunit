(function () {
  const container = document.getElementById('gallery');
  if (!container) return;

  const manifestUrl = container.dataset.manifest;
  if (!manifestUrl) return;

  fetch(manifestUrl)
    .then(r => r.json())
    .then(images => {
      Lightbox.init(images);

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('loaded');
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px 80px 0px' });

      images.forEach((img, i) => {
        const figure = document.createElement('figure');
        figure.className = 'gallery-item';
        figure.tabIndex = 0;
        figure.setAttribute('role', 'button');
        figure.setAttribute('aria-label', `View ${img.alt}`);

        const el = document.createElement('img');
        el.src = img.src;
        el.alt = img.alt;
        el.loading = 'lazy';
        if (img.width && img.height) {
          el.style.aspectRatio = `${img.width} / ${img.height}`;
        }

        figure.appendChild(el);
        container.appendChild(figure);

        const openLightbox = () => Lightbox.open(i, figure);
        figure.addEventListener('click', openLightbox);
        figure.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(); }
        });

        observer.observe(figure);
      });
    })
    .catch(err => console.error('Gallery load failed:', err));
})();
