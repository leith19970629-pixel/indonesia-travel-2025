/* Language toggle for travel plan page */
(() => {
  const STORAGE_KEY = 'travel-plan:lang';
  let currentLang = localStorage.getItem(STORAGE_KEY) || 'zh';

  function setLang(lang) {
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.setAttribute('data-lang', lang);
    applyLanguage();
    updateToggleButton();
  }

  function updateToggleButton() {
    const btn = document.getElementById('lang-toggle');
    if (btn) btn.textContent = currentLang === 'zh' ? 'EN' : '中文';
  }

  function tr(key) {
    const data = window.TRAVEL_PLAN_DATA;
    if (!data) return key;

    if (currentLang === 'en') {
      // Day titles
      const day = data.days?.find(d => d.title === key);
      if (day?.titleEn) return day.titleEn;
    } else {
      const day = data.days?.find(d => d.titleEn === key);
      if (day?.title) return day.title;
    }
    return key;
  }

  function applyLanguage() {
    if (!window.TRAVEL_PLAN_DATA) return;

    // Update day titles in timeline
    document.querySelectorAll('.day-title').forEach(el => {
      const card = el.closest('.day-card');
      if (!card) return;
      const dayNum = parseInt(card.dataset.day);
      const day = window.TRAVEL_PLAN_DATA.days?.find(d => d.day === dayNum);
      if (day) el.textContent = currentLang === 'en' ? (day.titleEn || day.title) : day.title;
    });

    // Update day locations in timeline
    document.querySelectorAll('.day-locations').forEach(el => {
      const card = el.closest('.day-card');
      if (!card) return;
      const dayNum = parseInt(card.dataset.day);
      const day = window.TRAVEL_PLAN_DATA.days?.find(d => d.day === dayNum);
      if (day) {
        const locs = currentLang === 'en' ? (day.locationsEn || day.locations) : day.locations;
        el.textContent = (locs || []).join(' → ');
      }
    });

    // Update route map labels (SVG text elements)
    const routeRoot = document.getElementById('route-explorer');
    if (!routeRoot) return;

    const svgLabels = routeRoot.querySelectorAll('[id^="overview-label-"], [id^="travel-map-"][id*="-overview-label-"]');
    svgLabels.forEach(label => {
      const id = label.id.replace(/.*-overview-label-/, '');
      const mapData = window.TRAVEL_PLAN_DATA?.routeMap?.regions;
      if (!mapData) return;

      for (const region of mapData) {
        const place = (region.places || []).find(p => p.placeId === id || p.id === id);
        if (place) {
          const lines = currentLang === 'en' ? (place.linesEn || place.lines || [id]) : (place.linesZh || place.lines || [id]);
          const tspans = label.querySelectorAll('tspan');
          lines.forEach((line, i) => {
            if (tspans[i]) tspans[i].textContent = line;
          });
          break;
        }
      }
    });

    // Apply to place map popups if open
    const popupLabel = document.querySelector('[data-popup-place-label]');
    if (popupLabel) {
      // refresh popup would need re-render; skip for now
    }
  }

  function createToggle() {
    const topbar = document.querySelector('.topbar nav');
    if (!topbar) return;
    const btn = document.createElement('button');
    btn.id = 'lang-toggle';
    btn.style.cssText = 'min-width:40px;min-height:40px;padding:0 8px;border:1px solid var(--line);border-radius:8px;background:transparent;color:var(--muted);cursor:pointer;font-size:11px;font-weight:700;margin-left:4px;';
    btn.textContent = currentLang === 'zh' ? 'EN' : '中文';
    btn.onclick = () => setLang(currentLang === 'zh' ? 'en' : 'zh');
    topbar.appendChild(btn);
  }

  // Apply on load
  document.addEventListener('travel-data-ready', () => {
    document.documentElement.setAttribute('data-lang', currentLang);
    // Apply after a short delay to let DOM render
    setTimeout(applyLanguage, 500);
  });

  // Also apply after route panel renders (travel-view:shown event)
  window.addEventListener('travel-view:shown', () => {
    setTimeout(applyLanguage, 300);
  });

  // Watch for route panel changes
  const observer = new MutationObserver(() => {
    if (document.getElementById('route-explorer')?.children.length) {
      setTimeout(applyLanguage, 100);
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });

  // Create toggle button once DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createToggle);
  } else {
    createToggle();
  }
})();