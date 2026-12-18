// Collapsible legend for MapLibre.
// The map rebuilds #maplibre-legend via innerHTML on every region switch,
// so we observe its childList and re-inject the toggle whenever it's wiped.
(function() {
  var isMobile = window.matchMedia('(max-width: 699px)').matches;

  function wrap(leg) {
    if (leg.querySelector('.maplibre-legend__toggle')) return;

    var body = document.createElement('div');
    body.className = 'maplibre-legend__body';
    while (leg.firstChild) body.appendChild(leg.firstChild);

    var btn = document.createElement('button');
    btn.className = 'maplibre-legend__toggle';
    btn.textContent = isMobile ? '📋 图例' : '✕';
    btn.setAttribute('aria-label', isMobile ? '展开图例' : '收起图例');

    leg.appendChild(btn);
    leg.appendChild(body);

    if (isMobile && !leg.dataset.userToggled) leg.classList.add('is-collapsed');

    btn.onclick = function() {
      leg.dataset.userToggled = '1';
      leg.classList.toggle('is-collapsed');
      var c = leg.classList.contains('is-collapsed');
      btn.textContent = c ? '📋 图例' : '✕';
      btn.setAttribute('aria-label', c ? '展开图例' : '收起图例');
    };
  }

  var observedLeg = null;
  var obs = new MutationObserver(function() {
    var leg = document.getElementById('maplibre-legend');
    if (!leg) return;
    if (leg !== observedLeg) {
      observedLeg = leg;
    }
    wrap(leg);
  });

  // Poll until legend exists, then observe it for rebuilds
  var tries = 0;
  (function wait() {
    var leg = document.getElementById('maplibre-legend');
    if (leg) {
      wrap(leg);
      obs.observe(leg, { childList: true });
      // Also observe the map container so a freshly re-created legend gets caught
      var host = document.getElementById('maplibre-travel') || document.body;
      obs.observe(host, { childList: true });
      return;
    }
    if (++tries < 60) setTimeout(wait, 500);
  })();
})();