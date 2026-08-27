/* =====================================================
   مطعم الشيف حسن — Favorites Module
   ===================================================== */

window.ChefHassan = window.ChefHassan || {};

ChefHassan.Favorites = (function() {
  const KEY = 'ch_favorites';
  let ids = new Set();

  function load() {
    try { ids = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch(e) { ids = new Set(); }
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify([...ids])); } catch(e) {}
  }

  function toggle(id) {
    if (ids.has(id)) { ids.delete(id); save(); return false; }
    else { ids.add(id); save(); return true; }
  }

  function has(id) { return ids.has(id); }
  function getAll() { return [...ids]; }

  function render() {
    const section = document.getElementById('favorites-list');
    if (!section) return;
    const favIds = getAll();
    const t = ChefHassan.Lang.t.bind(ChefHassan.Lang);
    if (favIds.length === 0) {
      section.innerHTML = `<div class="empty-state"><p>${t('favorites_empty')}</p></div>`;
      return;
    }
    const items = ChefHassan.menuData.items.filter(i => favIds.includes(i.id));
    section.innerHTML = items.map(item => ChefHassan.Menu.renderCard(item)).join('');
    ChefHassan.Menu.attachCardEvents(section);
  }

  load();
  return { toggle, has, getAll, load, render };
})();
