/* =====================================================
   مطعم الشيف حسن — Navigation Module
   Sticky nav, hamburger, scroll behavior, mobile bottom nav
   ===================================================== */

window.ChefHassan = window.ChefHassan || {};

ChefHassan.Navigation = (function() {
  let isMenuOpen = false;
  let lastScroll = 0;
  let ticking = false;

  function init() {
    const header = document.getElementById('main-header');
    const hamburger = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-nav');
    const overlay = document.getElementById('nav-overlay');

    // Hamburger toggle
    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', toggleMobileMenu);
      if (overlay) overlay.addEventListener('click', closeMobileMenu);
    }

    // Close on nav link click
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => { closeMobileMenu(); updateActiveLink(link); });
    });

    // Scroll behavior
    window.addEventListener('scroll', onScroll, { passive: true });

    // Active section highlighting on scroll
    const sections = document.querySelectorAll('section[id]');
    if (sections.length) {
      const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            document.querySelectorAll('.nav-link, .mobile-nav-link, .bottom-nav-btn').forEach(link => {
              const href = link.getAttribute('href') || link.dataset.section;
              link.classList.toggle('active', href === '#' + id);
            });
          }
        });
      }, { threshold: 0.4 });
      sections.forEach(s => sectionObserver.observe(s));
    }

    // Cart panel toggle
    const cartToggle = document.getElementById('cart-toggle-btn');
    const cartPanel = document.getElementById('cart-section');
    if (cartToggle && cartPanel) {
      cartToggle.addEventListener('click', () => {
        const open = cartPanel.classList.toggle('cart-open');
        cartToggle.setAttribute('aria-expanded', open);
        if (open) cartPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    // Bottom nav
    document.querySelectorAll('.bottom-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.section;
        if (target) {
          const el = document.querySelector(target);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // Smooth scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const id = a.getAttribute('href');
        if (id === '#') return;
        const target = document.querySelector(id);
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); closeMobileMenu(); }
      });
    });
  }

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        const header = document.getElementById('main-header');
        const current = window.scrollY;
        if (header) {
          header.classList.toggle('scrolled', current > 60);
          // Hide on scroll down, show on scroll up (only on mobile)
          if (window.innerWidth <= 768) {
            header.classList.toggle('nav-hidden', current > lastScroll && current > 200);
          }
        }
        lastScroll = current;
        ticking = false;
      });
      ticking = true;
    }
  }

  function toggleMobileMenu() {
    isMenuOpen ? closeMobileMenu() : openMobileMenu();
  }

  function openMobileMenu() {
    const mobileMenu = document.getElementById('mobile-nav');
    const hamburger = document.getElementById('hamburger-btn');
    const overlay = document.getElementById('nav-overlay');
    isMenuOpen = true;
    if (mobileMenu) mobileMenu.classList.add('open');
    if (hamburger) hamburger.classList.add('open'); hamburger.setAttribute('aria-expanded', 'true');
    if (overlay) overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    const mobileMenu = document.getElementById('mobile-nav');
    const hamburger = document.getElementById('hamburger-btn');
    const overlay = document.getElementById('nav-overlay');
    isMenuOpen = false;
    if (mobileMenu) mobileMenu.classList.remove('open');
    if (hamburger) { hamburger.classList.remove('open'); hamburger.setAttribute('aria-expanded', 'false'); }
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  function updateActiveLink(activeLink) {
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    activeLink.classList.add('active');
  }

  function initRestaurantStatus() {
    const statusEl = document.getElementById('restaurant-status');
    if (!statusEl) return;
    const t = ChefHassan.Lang.t.bind(ChefHassan.Lang);
    const { open, close } = ChefHassan.settings.workingHours;
    const now = new Date();
    const [openH, openM] = open.split(':').map(Number);
    const [closeH, closeM] = close.split(':').map(Number);
    const totalMins = now.getHours() * 60 + now.getMinutes();
    const openMins = openH * 60 + openM;
    const closeMins = closeH * 60 + closeM;
    const isOpen = closeMins > openMins
      ? (totalMins >= openMins && totalMins < closeMins)
      : (totalMins >= openMins || totalMins < closeMins); // overnight

    statusEl.textContent = isOpen ? t('open_now') : t('closed_now');
    statusEl.className = 'restaurant-status ' + (isOpen ? 'status-open' : 'status-closed');
  }

  return { init, initRestaurantStatus };
})();
