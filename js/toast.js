/* =====================================================
   مطعم الشيف حسن — Toast Notifications
   Lightweight, zero-dependency toast system
   ===================================================== */

window.ChefHassan = window.ChefHassan || {};

ChefHassan.Toast = (function() {
  let container = null;

  function init() {
    if (container) return;
    container = document.createElement('div');
    container.id = 'toast-container';
    container.setAttribute('aria-live', 'polite');
    container.setAttribute('aria-atomic', 'false');
    document.body.appendChild(container);
  }

  function show(message, type = 'success', duration = 3000) {
    if (!container) init();

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.setAttribute('role', 'status');

    const icons = { success: '✓', error: '✕', info: 'ℹ', warning: '⚠' };
    toast.innerHTML = `<span class="toast-icon">${icons[type] || icons.success}</span><span class="toast-msg">${message}</span>`;

    container.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
      requestAnimationFrame(() => { toast.classList.add('toast-show'); });
    });

    // Auto remove
    const timer = setTimeout(() => remove(toast), duration);
    toast.addEventListener('click', () => { clearTimeout(timer); remove(toast); });
  }

  function remove(toast) {
    toast.classList.remove('toast-show');
    toast.classList.add('toast-hide');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
  }

  return { show, init };
})();
