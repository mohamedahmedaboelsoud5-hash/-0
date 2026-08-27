/* =====================================================
   مطعم الشيف حسن — Location Module
   GPS detection + Manual fallback
   ===================================================== */

window.ChefHassan = window.ChefHassan || {};

ChefHassan.Location = (function() {
  let detected = null;

  function detect(onSuccess, onFail) {
    if (!navigator.geolocation) { onFail && onFail('GPS not supported'); return; }
    navigator.geolocation.getCurrentPosition(
      pos => {
        const { latitude, longitude } = pos.coords;
        detected = {
          lat: latitude, lng: longitude,
          url: `https://www.google.com/maps?q=${latitude},${longitude}`,
          text: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`
        };
        onSuccess && onSuccess(detected);
      },
      err => { onFail && onFail(err.message); },
      { timeout: 10000, maximumAge: 300000 }
    );
  }

  function get() { return detected; }
  function clear() { detected = null; }

  function initButton() {
    const btn = document.getElementById('detect-location-btn');
    const statusEl = document.getElementById('location-status');
    const mapLinkEl = document.getElementById('customer-map-link');
    if (!btn) return;

    btn.addEventListener('click', function() {
      const t = ChefHassan.Lang.t.bind(ChefHassan.Lang);
      btn.disabled = true;
      btn.textContent = '⏳';
      detect(
        (loc) => {
          btn.disabled = false;
          btn.textContent = '✓ ' + t('location_detected');
          btn.classList.add('btn-success');
          if (statusEl) { statusEl.textContent = `📍 ${loc.text}`; statusEl.style.display = 'block'; }
          if (mapLinkEl) { mapLinkEl.href = loc.url; mapLinkEl.style.display = 'inline-flex'; }
          ChefHassan.Toast.show(t('location_detected'), 'success');
        },
        () => {
          btn.disabled = false;
          btn.textContent = '📍 ' + ChefHassan.Lang.t('detect_location');
          ChefHassan.Toast.show(ChefHassan.Lang.t('location_failed'), 'error');
        }
      );
    });
  }

  return { detect, get, clear, initButton };
})();
