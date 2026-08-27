/* =====================================================
   مطعم الشيف حسن — App Init & Orchestration
   ===================================================== */

window.ChefHassan = window.ChefHassan || {};

ChefHassan.App = (function() {

  function init() {
    // 1. Language first (affects all rendering)
    ChefHassan.Lang.init();

    // 2. Toast system
    ChefHassan.Toast.init();

    // 3. Navigation
    ChefHassan.Navigation.init();
    ChefHassan.Navigation.initRestaurantStatus();

    // 4. Menu (core feature)
    ChefHassan.Menu.init();

    // 5. Cart & Checkout
    ChefHassan.Checkout.init();
    ChefHassan.Location.initButton();

    // 6. Reviews (deferred slightly)
    requestIdleCallback(() => {
      ChefHassan.Reviews.init();
    }, { timeout: 2000 });

    // 7. PWA Install prompt
    initPWA();

    // 8. Offline detection
    initOfflineDetect();

    // 9. Floating buttons
    initFloatingButtons();

    // 10. Cart panel drawer
    initCartDrawer();

    // 11. Favorites section (on click)
    document.getElementById('tab-favorites')?.addEventListener('click', () => {
      ChefHassan.Favorites.render();
    });
  }

  function initCartDrawer() {
    const openBtns = document.querySelectorAll('[data-open-cart]');
    const closeBtn = document.getElementById('close-cart-drawer');
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');

    function openDrawer() {
      if (!drawer) return;
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      if (overlay) overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      ChefHassan.Checkout.renderCartPanel();
    }
    function closeDrawer() {
      if (!drawer) return;
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      if (overlay) overlay.classList.remove('active');
      document.body.style.overflow = '';
    }

    openBtns.forEach(btn => btn.addEventListener('click', openDrawer));
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (overlay) overlay.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && drawer?.classList.contains('open')) closeDrawer();
    });
  }

  let deferredPWAPrompt = null;
  function initPWA() {
    window.addEventListener('beforeinstallprompt', e => {
      e.preventDefault();
      deferredPWAPrompt = e;
      const bar = document.getElementById('pwa-install-bar');
      if (bar) bar.style.display = 'flex';
    });

    const installBtn = document.getElementById('pwa-install-btn');
    if (installBtn) {
      installBtn.addEventListener('click', () => {
        if (!deferredPWAPrompt) return;
        deferredPWAPrompt.prompt();
        deferredPWAPrompt.userChoice.then(() => {
          deferredPWAPrompt = null;
          const bar = document.getElementById('pwa-install-bar');
          if (bar) bar.style.display = 'none';
        });
      });
    }

    const dismissBtn = document.getElementById('pwa-dismiss-btn');
    if (dismissBtn) {
      dismissBtn.addEventListener('click', () => {
        const bar = document.getElementById('pwa-install-bar');
        if (bar) bar.style.display = 'none';
      });
    }
  }

  function initOfflineDetect() {
    const banner = document.getElementById('offline-banner');
    function updateStatus() {
      if (banner) banner.style.display = navigator.onLine ? 'none' : 'flex';
    }
    window.addEventListener('online', updateStatus);
    window.addEventListener('offline', updateStatus);
    updateStatus();
  }

  function initFloatingButtons() {
    // Scroll-to-top
    const scrollTopBtn = document.getElementById('scroll-top-btn');
    if (scrollTopBtn) {
      window.addEventListener('scroll', () => {
        scrollTopBtn.style.opacity = window.scrollY > 400 ? '1' : '0';
        scrollTopBtn.style.pointerEvents = window.scrollY > 400 ? 'auto' : 'none';
      }, { passive: true });
      scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
  }

  // requestIdleCallback polyfill
  if (!window.requestIdleCallback) {
    window.requestIdleCallback = (cb, opts) => setTimeout(cb, opts?.timeout || 50);
  }

  return { init };
})();

// Bootstrap when DOM is ready
document.addEventListener('DOMContentLoaded', ChefHassan.App.init);
