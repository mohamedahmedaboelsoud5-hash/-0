/* =====================================================
   مطعم الشيف حسن — Checkout Module
   Order form, validation, GPS, WhatsApp submission
   ===================================================== */

window.ChefHassan = window.ChefHassan || {};

ChefHassan.Checkout = (function() {

  function renderCartPanel() {
    const panel = document.getElementById('cart-panel');
    if (!panel) return;
    const items = ChefHassan.Cart.getItems();
    const t = ChefHassan.Lang.t.bind(ChefHassan.Lang);
    const lang = ChefHassan.Lang.getLang();
    const currency = ChefHassan.settings.currency;
    const deliveryMethod = document.querySelector('input[name="delivery-method"]:checked')?.value || 'delivery';
    const deliveryFee = deliveryMethod === 'delivery' ? (ChefHassan.settings.deliveryFee || 0) : 0;
    const subtotal = ChefHassan.Cart.getTotal();
    const total = subtotal + deliveryFee;

    const cartList = document.getElementById('cart-items');
    const cartEmpty = document.getElementById('cart-empty');
    const cartFooter = document.getElementById('cart-footer');

    if (items.length === 0) {
      if (cartList) cartList.innerHTML = '';
      if (cartEmpty) cartEmpty.style.display = 'block';
      if (cartFooter) cartFooter.style.display = 'none';
      return;
    }
    if (cartEmpty) cartEmpty.style.display = 'none';
    if (cartFooter) cartFooter.style.display = 'block';

    if (cartList) {
      cartList.innerHTML = items.map(item => {
        const name = item.name[lang] || item.name.ar;
        return `<div class="cart-item" data-id="${item.id}" data-note="${item.note || ''}">
          <img src="${item.image}" alt="${name}" width="60" height="60" class="cart-item-img" loading="lazy" onerror="this.style.display='none'">
          <div class="cart-item-info">
            <span class="cart-item-name">${name}</span>
            ${item.note ? `<span class="cart-item-note">📝 ${item.note}</span>` : ''}
            <span class="cart-item-price">${item.price} ${currency}</span>
          </div>
          <div class="cart-item-qty">
            <button class="qty-btn" data-qty-dec="${item.id}" data-note="${item.note || ''}" aria-label="تقليل">−</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" data-qty-inc="${item.id}" data-note="${item.note || ''}" aria-label="زيادة">+</button>
          </div>
          <div class="cart-item-total">${item.price * item.qty} ${currency}</div>
          <button class="cart-item-remove" data-remove="${item.id}" data-note="${item.note || ''}" aria-label="حذف">✕</button>
        </div>`;
      }).join('');
    }

    // Update totals
    const subtotalEl = document.getElementById('cart-subtotal');
    const feeEl = document.getElementById('cart-delivery-fee');
    const totalEl = document.getElementById('cart-total');
    if (subtotalEl) subtotalEl.textContent = `${subtotal} ${currency}`;
    if (feeEl) feeEl.textContent = deliveryFee === 0 ? t('free') : `${deliveryFee} ${currency}`;
    if (totalEl) totalEl.textContent = `${total} ${currency}`;
  }

  function attachCartEvents() {
    const cartList = document.getElementById('cart-items');
    if (!cartList) return;

    // Use event delegation — no memory leaks from repeated listeners
    if (cartList._chEvt) return; // already attached
    cartList._chEvt = true;

    cartList.addEventListener('click', e => {
      const incBtn = e.target.closest('[data-qty-inc]');
      const decBtn = e.target.closest('[data-qty-dec]');
      const removeBtn = e.target.closest('[data-remove]');
      const t = ChefHassan.Lang.t.bind(ChefHassan.Lang);

      if (incBtn) {
        const id = incBtn.dataset.qtyInc, note = incBtn.dataset.note || '';
        const item = ChefHassan.Cart.getItems().find(i => i.id === id && i.note === note);
        if (item) { ChefHassan.Cart.setQty(id, note, item.qty + 1); ChefHassan.Toast.show(t('toast_qty_updated'), 'info'); }
        return;
      }
      if (decBtn) {
        const id = decBtn.dataset.qtyDec, note = decBtn.dataset.note || '';
        const item = ChefHassan.Cart.getItems().find(i => i.id === id && i.note === note);
        if (item) { ChefHassan.Cart.setQty(id, note, item.qty - 1); if (item.qty - 1 <= 0) ChefHassan.Toast.show(t('toast_removed'), 'info'); else ChefHassan.Toast.show(t('toast_qty_updated'), 'info'); }
        return;
      }
      if (removeBtn) {
        const id = removeBtn.dataset.remove, note = removeBtn.dataset.note || '';
        ChefHassan.Cart.remove(id, note);
        ChefHassan.Toast.show(t('toast_removed'), 'info');
        return;
      }
    });
  }

  function validateForm() {
    const t = ChefHassan.Lang.t.bind(ChefHassan.Lang);
    const name = document.getElementById('checkout-name')?.value.trim();
    const phone = document.getElementById('checkout-phone')?.value.trim();
    const deliveryMethod = document.querySelector('input[name="delivery-method"]:checked')?.value;
    const address = document.getElementById('checkout-address')?.value.trim();

    if (!name) { focusError('checkout-name', t('field_required')); return false; }
    if (!phone || !/^[\d\s\+\-]{7,15}$/.test(phone)) { focusError('checkout-phone', t('invalid_phone')); return false; }
    if (deliveryMethod === 'delivery' && !address) { focusError('checkout-address', t('field_required')); return false; }
    if (ChefHassan.Cart.isEmpty()) { ChefHassan.Toast.show(t('cart_empty_checkout'), 'error'); return false; }
    return true;
  }

  function focusError(fieldId, msg) {
    const el = document.getElementById(fieldId);
    if (el) { el.focus(); el.classList.add('input-error'); setTimeout(() => el.classList.remove('input-error'), 2000); }
    ChefHassan.Toast.show(msg, 'error');
  }

  function submit() {
    if (!validateForm()) return;
    const t = ChefHassan.Lang.t.bind(ChefHassan.Lang);
    const name = document.getElementById('checkout-name').value.trim();
    const phone = document.getElementById('checkout-phone').value.trim();
    const deliveryMethod = document.querySelector('input[name="delivery-method"]:checked')?.value || 'delivery';
    const address = document.getElementById('checkout-address')?.value.trim() || '';
    const notes = document.getElementById('checkout-notes')?.value.trim() || '';
    const items = ChefHassan.Cart.getItems();
    const deliveryFee = deliveryMethod === 'delivery' ? (ChefHassan.settings.deliveryFee || 0) : 0;
    const total = ChefHassan.Cart.getTotal();
    const orderNum = ChefHassan.WhatsApp.generateOrderNumber();
    const location = ChefHassan.Location.get();

    const orderData = { orderNum, customer: { name, phone }, address, deliveryMethod, items, deliveryFee, total, location, notes };

    // Show success modal
    const modal = document.getElementById('order-success-modal');
    if (modal) {
      modal.querySelector('.order-num-display').textContent = orderNum;
      modal.style.display = 'flex';
      modal.setAttribute('aria-hidden', 'false');
    }

    // Save to history
    ChefHassan.WhatsApp.saveOrderToHistory(orderData);

    // Send to WhatsApp after short delay (let user see modal)
    setTimeout(() => {
      ChefHassan.WhatsApp.sendOrder(orderData);
      ChefHassan.Cart.clear();
    }, 1200);
  }

  function initDeliveryToggle() {
    const radios = document.querySelectorAll('input[name="delivery-method"]');
    const addressWrap = document.getElementById('address-section');
    const locationWrap = document.getElementById('location-section');

    function toggle() {
      const val = document.querySelector('input[name="delivery-method"]:checked')?.value;
      const isDelivery = val === 'delivery';
      if (addressWrap) addressWrap.style.display = isDelivery ? 'block' : 'none';
      if (locationWrap) locationWrap.style.display = isDelivery ? 'block' : 'none';
      renderCartPanel(); // update delivery fee display
    }

    radios.forEach(r => r.addEventListener('change', toggle));
    toggle();
  }

  function initOrderHistoryPanel() {
    const historyList = document.getElementById('order-history-list');
    if (!historyList) return;
    const t = ChefHassan.Lang.t.bind(ChefHassan.Lang);
    const orders = ChefHassan.WhatsApp.getOrderHistory();
    if (orders.length === 0) { historyList.innerHTML = `<p class="empty-state">${t('no_history')}</p>`; return; }
    const lang = ChefHassan.Lang.getLang();
    const currency = ChefHassan.settings.currency;
    historyList.innerHTML = orders.slice(0, 5).map(o => `
      <div class="history-item">
        <div class="history-header">
          <span class="history-num">${o.orderNum}</span>
          <span class="history-date">${new Date(o.timestamp).toLocaleDateString('ar-EG')}</span>
          <span class="history-status">${o.status || 'جديد'}</span>
        </div>
        <div class="history-items">${o.items.map(i => `${i.name[lang]||i.name.ar} ×${i.qty}`).join(' • ')}</div>
        <div class="history-footer">
          <span class="history-total">${o.total + (o.deliveryFee||0)} ${currency}</span>
          <button class="btn-reorder" data-order-idx="${orders.indexOf(o)}">${t('repeat_order')}</button>
        </div>
      </div>`).join('');

    historyList.querySelectorAll('.btn-reorder').forEach(btn => {
      btn.addEventListener('click', () => {
        const order = orders[parseInt(btn.dataset.orderIdx)];
        ChefHassan.Cart.rebuildFromHistory(order.items);
        ChefHassan.Toast.show(t('toast_added'), 'success');
        document.getElementById('cart-section')?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function init() {
    // Cart listeners
    ChefHassan.Cart.on(() => { renderCartPanel(); });
    renderCartPanel();
    attachCartEvents();
    initDeliveryToggle();
    initOrderHistoryPanel();

    // Submit
    const submitBtn = document.getElementById('confirm-order-btn');
    if (submitBtn) submitBtn.addEventListener('click', submit);

    // Close success modal
    const closeModal = document.getElementById('close-success-modal');
    if (closeModal) closeModal.addEventListener('click', () => {
      const modal = document.getElementById('order-success-modal');
      if (modal) { modal.style.display = 'none'; modal.setAttribute('aria-hidden', 'true'); }
    });

    document.addEventListener('langChanged', () => { renderCartPanel(); initOrderHistoryPanel(); });
  }

  return { init, renderCartPanel };
})();
