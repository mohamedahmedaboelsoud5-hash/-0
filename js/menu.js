/* =====================================================
   مطعم الشيف حسن — Menu Module
   Render, filter, search, categories
   ===================================================== */

window.ChefHassan = window.ChefHassan || {};

ChefHassan.Menu = (function() {
  let activeCategory = 'all';
  let searchQuery = '';
  let searchTimer = null;
  let observer = null;
  const DEBOUNCE_MS = 280;

  function getLang() { return ChefHassan.Lang.getLang(); }

  function getFilteredItems() {
    let items = ChefHassan.menuData.items;
    if (activeCategory !== 'all') items = items.filter(i => i.category === activeCategory);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      items = items.filter(i => {
        const name = i.name.ar + ' ' + i.name.en + ' ' + (i.name.fr || '');
        const desc = (i.description?.ar || '') + ' ' + (i.description?.en || '');
        return name.toLowerCase().includes(q) || desc.toLowerCase().includes(q);
      });
    }
    return items;
  }

  function getBadge(item) {
    if (item.badge) {
      const badgeMap = { 'مميز': 'badge_featured', 'جديد': 'badge_new', 'الأكثر طلبًا': 'badge_popular' };
      const key = badgeMap[item.badge] || 'badge_featured';
      return `<span class="badge badge-gold">${ChefHassan.Lang.t(key)}</span>`;
    }
    if (item.spicy) return `<span class="badge badge-spicy">${ChefHassan.Lang.t('badge_spicy')}</span>`;
    return '';
  }

  function renderCard(item) {
    const lang = getLang();
    const name = item.name[lang] || item.name.ar;
    const desc = (item.description && item.description[lang]) || (item.description && item.description.ar) || '';
    const isFav = ChefHassan.Favorites.has(item.id);
    const currency = ChefHassan.settings.currency;
    const badge = getBadge(item);
    const unavailable = !item.available;

    return `<article class="menu-card${unavailable ? ' unavailable' : ''}" data-id="${item.id}" aria-label="${name}">
      <div class="menu-card-img-wrap" role="button" tabindex="0" aria-label="عرض صورة ${name}" data-lightbox="${item.image}">
        <img
          src="${item.image}"
          alt="${name}"
          loading="lazy"
          width="300" height="200"
          class="menu-card-img"
          onerror="this.style.display='none'"
        >
        ${badge}
        <button class="fav-btn${isFav ? ' active' : ''}" data-fav="${item.id}" aria-label="${isFav ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}" aria-pressed="${isFav}">
          ${isFav ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="menu-card-body">
        <h3 class="menu-card-name">${name}</h3>
        ${desc ? `<p class="menu-card-desc">${desc}</p>` : ''}
        <div class="menu-card-footer">
          <span class="menu-card-price">${item.price} <small>${currency}</small></span>
          <div class="menu-card-actions">
            <button class="btn-share" data-share="${item.id}" aria-label="مشاركة">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
            </button>
            ${unavailable
              ? `<span class="btn-unavailable">${ChefHassan.Lang.t('unavailable')}</span>`
              : `<button class="btn-add-note" data-note="${item.id}" aria-label="إضافة ملاحظة" title="${ChefHassan.Lang.t('add_note')}">📝</button>
                 <button class="btn-add btn-gold" data-add="${item.id}" aria-label="إضافة ${name} للطلب">
                   + ${ChefHassan.Lang.t('add_to_order')}
                 </button>`
            }
          </div>
        </div>
        <div class="note-input-wrap" id="note-wrap-${item.id}" style="display:none">
          <input type="text" class="note-input" id="note-${item.id}" maxlength="200"
            placeholder="${ChefHassan.Lang.t('item_note_placeholder')}"
            aria-label="ملاحظة للوجبة">
        </div>
      </div>
    </article>`;
  }

  function renderGrid() {
    const grid = document.getElementById('menu-grid');
    const noResults = document.getElementById('menu-no-results');
    if (!grid) return;

    const items = getFilteredItems();
    if (items.length === 0) {
      grid.innerHTML = '';
      if (noResults) noResults.style.display = 'block';
      return;
    }
    if (noResults) noResults.style.display = 'none';
    grid.innerHTML = items.map(renderCard).join('');
    attachCardEvents(grid);
    initLazyObserver(grid);
  }

  function attachCardEvents(container) {
    // Use event delegation
    container.addEventListener('click', handleCardClick);
    container.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        const wrap = e.target.closest('[data-lightbox]');
        if (wrap) { e.preventDefault(); handleLightboxOpen(wrap); }
      }
    });
  }

  function handleCardClick(e) {
    const addBtn = e.target.closest('[data-add]');
    const favBtn = e.target.closest('[data-fav]');
    const shareBtn = e.target.closest('[data-share]');
    const noteBtn = e.target.closest('[data-note]');
    const lbWrap = e.target.closest('[data-lightbox]');

    if (addBtn) {
      const id = addBtn.dataset.add;
      const item = ChefHassan.menuData.items.find(i => i.id === id);
      if (!item) return;
      const noteInput = document.getElementById('note-' + id);
      const note = noteInput ? noteInput.value.trim() : '';
      ChefHassan.Cart.add(item, 1, note);
      ChefHassan.Toast.show(ChefHassan.Lang.t('toast_added'), 'success');
      // Animate button
      addBtn.classList.add('btn-pulse');
      setTimeout(() => addBtn.classList.remove('btn-pulse'), 400);
      return;
    }
    if (favBtn) {
      const id = favBtn.dataset.fav;
      const added = ChefHassan.Favorites.toggle(id);
      favBtn.textContent = added ? '❤️' : '🤍';
      favBtn.classList.toggle('active', added);
      favBtn.setAttribute('aria-pressed', added);
      ChefHassan.Toast.show(ChefHassan.Lang.t(added ? 'toast_fav_added' : 'toast_fav_removed'), added ? 'success' : 'info');
      return;
    }
    if (shareBtn) {
      const id = shareBtn.dataset.share;
      const item = ChefHassan.menuData.items.find(i => i.id === id);
      if (!item) return;
      shareItem(item);
      return;
    }
    if (noteBtn) {
      const id = noteBtn.dataset.note;
      const wrap = document.getElementById('note-wrap-' + id);
      if (wrap) { const hidden = wrap.style.display === 'none'; wrap.style.display = hidden ? 'block' : 'none'; }
      return;
    }
    if (lbWrap && !e.target.closest('button') && !e.target.closest('input')) {
      handleLightboxOpen(lbWrap);
    }
  }

  function handleLightboxOpen(wrap) {
    const src = wrap.dataset.lightbox;
    const allImages = getFilteredItems().map(i => i.image);
    const idx = allImages.indexOf(src);
    ChefHassan.Lightbox.open(allImages, idx >= 0 ? idx : 0);
  }

  function shareItem(item) {
    const lang = getLang();
    const name = item.name[lang] || item.name.ar;
    const url = window.location.href.split('#')[0] + '#menu';
    if (navigator.share) {
      navigator.share({ title: name + ' — مطعم الشيف حسن', text: `${name} — ${item.price} ${ChefHassan.settings.currency}`, url })
        .then(() => ChefHassan.Toast.show(ChefHassan.Lang.t('toast_shared'), 'success'))
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(url)
        .then(() => ChefHassan.Toast.show(ChefHassan.Lang.t('toast_copied'), 'success'))
        .catch(() => ChefHassan.Toast.show(url, 'info', 5000));
    }
  }

  function initLazyObserver(container) {
    if (observer) { observer.disconnect(); }
    if (!('IntersectionObserver' in window)) return;
    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '50px' });
    container.querySelectorAll('.menu-card').forEach(card => observer.observe(card));
  }

  function renderCategories() {
    const container = document.getElementById('category-tabs');
    if (!container) return;
    const t = ChefHassan.Lang.t.bind(ChefHassan.Lang);
    const cats = ChefHassan.menuData.categories;
    let html = `<button class="cat-tab${activeCategory === 'all' ? ' active' : ''}" data-cat="all">${t('all_categories')}</button>`;
    cats.forEach(cat => {
      const label = cat[ChefHassan.Lang.getLang()] || cat.ar;
      html += `<button class="cat-tab${activeCategory === cat.id ? ' active' : ''}" data-cat="${cat.id}">${cat.icon} ${label}</button>`;
    });
    container.innerHTML = html;

    container.querySelectorAll('.cat-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.cat;
        container.querySelectorAll('.cat-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        searchQuery = '';
        const searchEl = document.getElementById('menu-search');
        if (searchEl) searchEl.value = '';
        renderGrid();
      });
    });
  }

  function initSearch() {
    const input = document.getElementById('menu-search');
    if (!input) return;
    input.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        searchQuery = input.value.trim();
        renderGrid();
      }, DEBOUNCE_MS);
    });
  }

  function init() {
    renderCategories();
    renderGrid();
    initSearch();
    document.addEventListener('langChanged', () => { renderCategories(); renderGrid(); });
  }

  return { init, renderCard, attachCardEvents, renderGrid };
})();
