/* =====================================================
   مطعم الشيف حسن — Cart Module
   Instant state management with localStorage persistence
   ===================================================== */

window.ChefHassan = window.ChefHassan || {};

ChefHassan.Cart = (function() {
  const STORAGE_KEY = 'ch_cart';
  let items = [];
  let listeners = [];

  // Load from storage
  function load() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      items = saved ? JSON.parse(saved) : [];
    } catch(e) { items = []; }
  }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch(e) {}
  }

  function notify() {
    listeners.forEach(fn => fn(items));
    updateBadge();
  }

  function on(fn) { listeners.push(fn); }

  function add(menuItem, qty = 1, note = '') {
    const existing = items.find(i => i.id === menuItem.id && i.note === note);
    if (existing) {
      existing.qty += qty;
    } else {
      items.push({
        id: menuItem.id,
        name: menuItem.name,
        price: menuItem.price,
        image: menuItem.image,
        qty,
        note
      });
    }
    save();
    notify();
  }

  function remove(id, note = '') {
    items = items.filter(i => !(i.id === id && i.note === note));
    save();
    notify();
  }

  function setQty(id, note = '', qty) {
    const item = items.find(i => i.id === id && i.note === note);
    if (!item) return;
    if (qty <= 0) { remove(id, note); return; }
    item.qty = qty;
    save();
    notify();
  }

  function clear() { items = []; save(); notify(); }

  function getItems() { return [...items]; }

  function getTotal() {
    return items.reduce((sum, i) => sum + i.price * i.qty, 0);
  }

  function getCount() {
    return items.reduce((sum, i) => sum + i.qty, 0);
  }

  function isEmpty() { return items.length === 0; }

  function updateBadge() {
    const count = getCount();
    document.querySelectorAll('.cart-badge').forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'flex' : 'none';
    });
  }

  function rebuildFromHistory(historyItems) {
    items = historyItems.map(i => ({ ...i }));
    save();
    notify();
  }

  load();

  return { add, remove, setQty, clear, getItems, getTotal, getCount, isEmpty, on, load, rebuildFromHistory };
})();
