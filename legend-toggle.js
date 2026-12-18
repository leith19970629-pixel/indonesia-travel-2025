// Collapsible legend for MapLibre — runs after map renders
(function() {
  var done = false;
  var obs = new MutationObserver(function() {
    if (done) return;
    var leg = document.getElementById('maplibre-legend');
    if (!leg || !leg.children.length) return;
    done = true;

    var isMobile = window.matchMedia('(max-width: 699px)').matches;
    var body = document.createElement('div');
    body.className = 'maplibre-legend__body';
    while (leg.firstChild) body.appendChild(leg.firstChild);

    var btn = document.createElement('button');
    btn.className = 'maplibre-legend__toggle';
    btn.textContent = isMobile ? '📋 图例' : '✕';
    btn.setAttribute('aria-label', isMobile ? '展开图例' : '收起图例');

    leg.appendChild(btn);
    leg.appendChild(body);

    if (isMobile) leg.classList.add('is-collapsed');

    btn.onclick = function() {
      leg.classList.toggle('is-collapsed');
      var c = leg.classList.contains('is-collapsed');
      btn.textContent = c ? '📋 图例' : '✕';
      btn.setAttribute('aria-label', c ? '展开图例' : '收起图例');
    };
  });

  obs.observe(document.body, { childList: true, subtree: true });
})();