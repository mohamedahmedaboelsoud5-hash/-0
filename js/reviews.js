/* =====================================================
   مطعم الشيف حسن — Reviews & Ratings System
   Real localStorage-based review system with pagination
   ===================================================== */

window.ChefHassan = window.ChefHassan || {};

ChefHassan.Reviews = (function() {
  const KEY = 'ch_reviews';
  const PAGE_SIZE = 5;
  let currentPage = 0;

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch(e) { return []; }
  }

  function save(reviews) {
    try { localStorage.setItem(KEY, JSON.stringify(reviews)); } catch(e) {}
  }

  function submit(name, comment, rating) {
    const reviews = load();
    const review = {
      id: Date.now().toString(),
      name: name.trim(),
      comment: comment.trim(),
      rating: parseInt(rating),
      date: new Date().toISOString(),
      status: 'pending' // requires admin approval to show
    };
    reviews.unshift(review);
    save(reviews);
    return review;
  }

  function getApproved(page = 0) {
    const all = load().filter(r => r.status === 'approved');
    const start = page * PAGE_SIZE;
    return { items: all.slice(start, start + PAGE_SIZE), total: all.length, hasMore: start + PAGE_SIZE < all.length };
  }

  function getRatingStats() {
    const approved = load().filter(r => r.status === 'approved');
    if (approved.length === 0) return { avg: 0, total: 0, dist: { 1:0, 2:0, 3:0, 4:0, 5:0 } };
    const dist = { 1:0, 2:0, 3:0, 4:0, 5:0 };
    let sum = 0;
    approved.forEach(r => { dist[r.rating] = (dist[r.rating] || 0) + 1; sum += r.rating; });
    return { avg: (sum / approved.length).toFixed(1), total: approved.length, dist };
  }

  function renderStars(rating, interactive = false, id = '') {
    let html = `<div class="stars ${interactive ? 'stars-interactive' : ''}" ${interactive ? `data-id="${id}"` : ''}>`;
    for (let i = 5; i >= 1; i--) {
      if (interactive) {
        html += `<input type="radio" name="rating-${id}" id="star-${i}-${id}" value="${i}" class="star-input">
                 <label for="star-${i}-${id}" class="star" aria-label="${i} stars">★</label>`;
      } else {
        html += `<span class="star ${i <= rating ? 'filled' : ''}">★</span>`;
      }
    }
    html += '</div>';
    return html;
  }

  function renderCard(review) {
    const date = new Date(review.date).toLocaleDateString('ar-EG', { year:'numeric', month:'long', day:'numeric' });
    return `<div class="review-card" data-id="${review.id}">
      <div class="review-header">
        <div class="review-avatar">${review.name.charAt(0).toUpperCase()}</div>
        <div class="review-meta">
          <strong class="review-name">${escHtml(review.name)}</strong>
          <span class="review-date">${date}</span>
        </div>
        ${renderStars(review.rating)}
      </div>
      <p class="review-comment">${escHtml(review.comment)}</p>
    </div>`;
  }

  function escHtml(str) {
    return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  function render(reset = false) {
    if (reset) currentPage = 0;
    const t = ChefHassan.Lang.t.bind(ChefHassan.Lang);
    const container = document.getElementById('reviews-list');
    const loadMoreBtn = document.getElementById('load-more-reviews');
    if (!container) return;

    const { items, total, hasMore } = getApproved(currentPage);
    const stats = getRatingStats();

    // Stats
    const statsEl = document.getElementById('rating-stats');
    if (statsEl) {
      if (stats.total === 0) {
        statsEl.innerHTML = `<p class="no-ratings">${t('no_ratings')}</p>`;
      } else {
        const bars = [5,4,3,2,1].map(n => {
          const pct = stats.total > 0 ? Math.round((stats.dist[n] / stats.total) * 100) : 0;
          return `<div class="rating-bar-row">
            <span class="rating-bar-label">${n}★</span>
            <div class="rating-bar-track"><div class="rating-bar-fill" style="width:${pct}%"></div></div>
            <span class="rating-bar-count">${stats.dist[n]}</span>
          </div>`;
        }).join('');
        statsEl.innerHTML = `
          <div class="rating-summary">
            <div class="rating-big">${stats.avg}</div>
            ${renderStars(Math.round(stats.avg))}
            <div class="rating-count">${stats.total} ${t('reviews_title')}</div>
          </div>
          <div class="rating-bars">${bars}</div>`;
      }
    }

    if (currentPage === 0) {
      if (items.length === 0) {
        container.innerHTML = `<div class="empty-state"><p>${t('no_reviews')}</p></div>`;
      } else {
        container.innerHTML = items.map(renderCard).join('');
      }
    } else {
      container.insertAdjacentHTML('beforeend', items.map(renderCard).join(''));
    }

    if (loadMoreBtn) {
      loadMoreBtn.style.display = hasMore ? 'block' : 'none';
    }
  }

  function loadMore() {
    currentPage++;
    render(false);
  }

  function init() {
    const t = ChefHassan.Lang.t.bind(ChefHassan.Lang);
    const form = document.getElementById('review-form');
    if (form) {
      form.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('review-name')?.value || '';
        const comment = document.getElementById('review-comment')?.value || '';
        const ratingInput = form.querySelector('input[name="rating-new"]:checked');
        const rating = ratingInput ? parseInt(ratingInput.value) : 0;

        if (!name.trim()) { ChefHassan.Toast.show(t('field_required'), 'error'); return; }
        if (!comment.trim()) { ChefHassan.Toast.show(t('field_required'), 'error'); return; }
        if (!rating) { ChefHassan.Toast.show(t('your_rating'), 'error'); return; }

        submit(name, comment, rating);
        ChefHassan.WhatsApp.sendReviewToWhatsApp(name, comment, rating);
        ChefHassan.Toast.show(t('toast_review_sent'), 'success');
        form.reset();
        render(true);
      });
    }

    const loadMoreBtn = document.getElementById('load-more-reviews');
    if (loadMoreBtn) loadMoreBtn.addEventListener('click', loadMore);

    render(true);
    document.addEventListener('langChanged', () => render(true));
  }

  return { submit, getApproved, getRatingStats, renderStars, render, loadMore, init, escHtml };
})();
