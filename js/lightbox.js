/* =====================================================
   مطعم الشيف حسن — Lightbox Module
   Full-screen image viewer: keyboard + swipe + zoom
   ===================================================== */

window.ChefHassan = window.ChefHassan || {};

ChefHassan.Lightbox = (function() {
  let overlay, img, prevBtn, nextBtn, closeBtn;
  let images = [], currentIndex = 0;
  let touchStartX = 0;
  let isOpen = false;

  function build() {
    if (document.getElementById('ch-lightbox')) return;
    overlay = document.createElement('div');
    overlay.id = 'ch-lightbox';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'عرض الصورة');
    overlay.innerHTML = `
      <button class="lb-close" id="lb-close" aria-label="إغلاق">✕</button>
      <button class="lb-nav lb-prev" id="lb-prev" aria-label="السابق">‹</button>
      <div class="lb-img-wrap">
        <img id="lb-img" src="" alt="" loading="lazy">
      </div>
      <button class="lb-nav lb-next" id="lb-next" aria-label="التالي">›</button>
    `;
    document.body.appendChild(overlay);
    img = overlay.querySelector('#lb-img');
    closeBtn = overlay.querySelector('#lb-close');
    prevBtn = overlay.querySelector('#lb-prev');
    nextBtn = overlay.querySelector('#lb-next');

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', prev);
    nextBtn.addEventListener('click', next);
    overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
    document.addEventListener('keydown', onKey);

    // Swipe
    overlay.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    overlay.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 50) { dx < 0 ? next() : prev(); }
    });
  }

  function open(allImages, startIndex = 0) {
    build();
    images = allImages;
    currentIndex = startIndex;
    show();
    overlay.classList.add('lb-open');
    isOpen = true;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function show() {
    img.src = '';
    img.classList.add('lb-loading');
    const src = images[currentIndex];
    const tmp = new Image();
    tmp.onload = () => { img.src = src; img.classList.remove('lb-loading'); };
    tmp.onerror = () => { img.src = src; img.classList.remove('lb-loading'); };
    tmp.src = src;
    prevBtn.style.visibility = images.length > 1 ? 'visible' : 'hidden';
    nextBtn.style.visibility = images.length > 1 ? 'visible' : 'hidden';
  }

  function prev() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    show();
  }

  function next() {
    currentIndex = (currentIndex + 1) % images.length;
    show();
  }

  function close() {
    if (!overlay) return;
    overlay.classList.remove('lb-open');
    isOpen = false;
    document.body.style.overflow = '';
    // Return focus
    const trigger = document.activeElement;
    if (trigger && !overlay.contains(trigger)) trigger.blur();
  }

  function onKey(e) {
    if (!isOpen) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') { document.dir === 'rtl' ? next() : prev(); }
    if (e.key === 'ArrowRight') { document.dir === 'rtl' ? prev() : next(); }
  }

  return { open, close };
})();
