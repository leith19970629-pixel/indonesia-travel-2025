/* MapLibre interactive travel map — unified for all 3 regions */
(() => {
  let map = null, mapReady = false, currentRegion = null, currentDay = 0;
  let markers = [];
  let currentLang = localStorage.getItem('maplibre-lang') || 'zh';
  const STYLE = 'https://tiles.openfreemap.org/styles/liberty';
  const COLORS = ['#397dc1','#e77e22','#618344','#209aaa','#8865a5','#df6185'];

  // Region configs
  const REGIONS = {
    bali: { center:[115.2,-8.5], zoom:10, label:'巴厘岛' },
    komodo: { center:[119.5,-8.55], zoom:10, label:'科莫多' },
    bromo: { center:[112.9,-7.8], zoom:9, label:'Bromo火山' }
  };

  function createMap() {
    if (map) return;
    const c = document.getElementById('maplibre-map');
    if (!c) return;
    map = new maplibregl.Map({ container:'maplibre-map', style:STYLE, center:[115.2,-8.5], zoom:9, attributionControl:false });
    window.__mlMap = map;
    map.addControl(new maplibregl.NavigationControl({showCompass:false}),'bottom-right');
    map.addControl(new maplibregl.AttributionControl({compact:true}),'bottom-right');
    map.on('style.load', () => { mapReady = true; if (currentRegion) loadRegion(currentRegion, currentDay); removeMapLoading(); });
  }

  function loadRegion(regionId, dayNum) {
    if (!map || !mapReady) return;
    const data = window.TRAVEL_PLAN_DATA;
    if (!data) return;
    const cfg = REGIONS[regionId];
    if (!cfg) return;
    currentRegion = regionId; currentDay = dayNum;

    // Remove old layers FIRST, then sources (MapLibre requires layers removed before their source)
    ['routes-line','routes-glow','routes-arrows','routes-arrows-casing','labels-text'].forEach(id => {
      try { if (map.getLayer(id)) map.removeLayer(id); } catch(e){}
    });
    ['routes-src','labels-src','legend-src'].forEach(id => {
      try { if (map.getSource(id)) map.removeSource(id); } catch(e){}
    });
    // Remove old markers
    markers.forEach(mk => { try { mk.remove(); } catch(e){} });
    markers = [];

    // Collect places in this region
    const regionPlaceIds = (data.map.places||[]).filter(p=>p.mapRegionId===regionId).map(p=>p.id);
    const geoById = {};
    (data.map.places||[]).forEach(p => { if (p.geo) geoById[p.id] = [p.geo.lng, p.geo.lat]; });
    const nameById = {};
    (data.places||[]).forEach(p => { nameById[p.id] = { zh:p.nameZh||p.id, en:p.nameEn||p.id }; });

    // Routes (filter to this region and optionally day; keep only in-region places)
    const allRoutes = (data.map.routes||[]).filter(r => r.placeIds.some(pid => regionPlaceIds.includes(pid)))
      .map(r => ({ ...r, placeIds: r.placeIds.filter(pid => regionPlaceIds.includes(pid)) }));
    const activeRoutes = dayNum > 0 ? allRoutes.filter(r => r.day === dayNum) : allRoutes;
    if (!activeRoutes.length) return;

    // Fit map to active route places (day view zooms into that day, overview fits whole region)
    const activePlaceIds = [...new Set(activeRoutes.flatMap(r => r.placeIds))].filter(id => geoById[id]);
    const activeCoords = activePlaceIds.map(id => geoById[id]);
    if (activeCoords.length > 1) {
      const lngs = activeCoords.map(c=>c[0]), lats = activeCoords.map(c=>c[1]);
      const sw = [Math.min(...lngs), Math.min(...lats)];
      const ne = [Math.max(...lngs), Math.max(...lats)];
      map.resize();
      map.fitBounds([sw, ne], { padding: {top:60, bottom:60, left:40, right:40}, maxZoom: 13, duration: 900 });
    } else if (activeCoords.length === 1) {
      map.resize();
      map.flyTo({ center: activeCoords[0], zoom: 13, duration: 900 });
    }

    // Build route GeoJSON
    const features = activeRoutes.map(route => {
      const coords = route.placeIds.map(id => geoById[id]).filter(Boolean);
      if (coords.length < 2) return null;
      return { type:'Feature', properties:{day:route.day}, geometry:{type:'LineString',coordinates:coords} };
    }).filter(Boolean);

    map.addSource('routes-src', { type:'geojson', data:{ type:'FeatureCollection', features } });
    map.addLayer({ id:'routes-glow', type:'line', source:'routes-src', layout:{'line-cap':'round','line-join':'round'}, paint:{'line-color':'#ffffff','line-width':6,'line-opacity':0.35} });
    const DAY_COLOR = ['match',['get','day'],1,'#397dc1',2,'#e77e22',3,'#618344',4,'#209aaa',5,'#8865a5',6,'#df6185',7,'#397dc1',8,'#e77e22',9,'#618344',10,'#209aaa','#397dc1'];
    map.addLayer({ id:'routes-line', type:'line', source:'routes-src', layout:{'line-cap':'round','line-join':'round'}, paint:{'line-color':DAY_COLOR,'line-width':3,'line-opacity':0.88} });

    // Direction arrows along routes (SDF icon colored by day; casing underneath)
    ensureArrowIcon();
    map.addLayer({ id:'routes-arrows-casing', type:'symbol', source:'routes-src',
      layout:{ 'symbol-placement':'line','symbol-spacing':70,'symbol-avoid-edges':false,'icon-image':'route-arrow','icon-size':['interpolate',['linear'],['zoom'],8,0.58,14,1.02],'icon-allow-overlap':true,'icon-ignore-placement':true,'icon-rotation-alignment':'map','icon-keep-upright':false,'icon-padding':0 },
      paint:{ 'icon-color':'#ffffff','icon-opacity':0.85 } });
    map.addLayer({ id:'routes-arrows', type:'symbol', source:'routes-src',
      layout:{ 'symbol-placement':'line','symbol-spacing':70,'symbol-avoid-edges':false,'icon-image':'route-arrow','icon-size':['interpolate',['linear'],['zoom'],8,0.37,14,0.6],'icon-allow-overlap':true,'icon-ignore-placement':true,'icon-rotation-alignment':'map','icon-keep-upright':false,'icon-padding':0 },
      paint:{ 'icon-color':DAY_COLOR,'icon-opacity':1 } });

    // Place markers
    const placeIds = [...new Set(activeRoutes.flatMap(r=>r.placeIds))].filter(id=>geoById[id]);
    placeIds.forEach((pid, i) => {
      const geo = geoById[pid];
      const names = nameById[pid] || { zh:pid, en:pid };
      const color = COLORS[i % COLORS.length];
      const el = document.createElement('div');
      el.style.cssText = `width:22px;height:22px;background:${color};border:2px solid #fff;border-radius:50%;box-shadow:0 0 0 1.5px ${color},0 2px 6px rgba(0,0,0,.25);cursor:pointer;display:grid;place-items:center;color:#fff;font:700 10px/1 -apple-system,sans-serif;`;
      el.textContent = String(i+1);
      const mk = new maplibregl.Marker({element:el,anchor:'center'}).setLngLat(geo).addTo(map);
      markers.push(mk);
      mk.setPopup(new maplibregl.Popup({offset:12,closeButton:true,maxWidth:'260px'}).setHTML(
        '<strong>'+esc(names.zh)+'</strong><small style="color:#66757a;display:block">'+esc(names.en)+'</small>'+
        '<div class="popup-nav">'+
        '<a class="nav-google" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(names.zh)+'" target="_blank" rel="noopener">Google Maps ↗</a>'+
        '<a class="nav-amap" href="https://uri.amap.com/search?keyword='+encodeURIComponent(names.zh)+'" target="_blank" rel="noopener">高德地图 ↗</a></div>'));
    });

    // Hotel/accommodation markers (square, bronze style)
    const accs = (data.accommodations||[]).filter(a=>a.geo);
    accs.forEach(a=>{
      const el = document.createElement('div');
      el.style.cssText = 'width:20px;height:20px;background:#8b7355;border:2px solid #fff;border-radius:4px;box-shadow:0 0 0 1.5px #8b7355,0 2px 6px rgba(0,0,0,.25);cursor:pointer;display:grid;place-items:center;color:#fff;font-size:13px;line-height:1;';
      el.textContent = '🏨';
      const mk = new maplibregl.Marker({element:el,anchor:'center'}).setLngLat([a.geo.lng,a.geo.lat]).addTo(map);
      markers.push(mk);
      mk.setPopup(new maplibregl.Popup({offset:14,closeButton:true,maxWidth:'240px'}).setHTML(
        '<strong>'+esc(a.nameZh)+'</strong><small style="color:#66757a;display:block">'+esc(a.price||'')+(a.rating?' · '+esc(a.rating):'')+'</small>'));
    });

    // Place labels as symbol layer
    const lblFeatures = placeIds.map(pid => {
      const geo = geoById[pid];
      if (!geo) return null;
      const names = nameById[pid]||{zh:pid,en:pid};
      return {type:'Feature',properties:{nameZh:names.zh,nameEn:names.en},geometry:{type:'Point',coordinates:geo}};
    }).filter(Boolean);
    map.addSource('labels-src',{type:'geojson',data:{type:'FeatureCollection',features:lblFeatures}});
    map.addLayer({id:'labels-text',type:'symbol',source:'labels-src',
      layout:{'text-field':currentLang==='zh'?['get','nameZh']:['get','nameEn'],'text-font':['Noto Sans Regular'],'text-size':11,'text-offset':[0,1.5],'text-anchor':'top','text-allow-overlap':false,'text-optional':true},
      paint:{'text-color':'#13262f','text-halo-color':'#ffffff','text-halo-width':1.8,'text-halo-blur':0.8}});

    // Legend
    buildLegend(allRoutes, activeRoutes);
  }

  function buildLegend(allRoutes, activeRoutes) {
    const c = document.getElementById('maplibre-travel');
    if (!c) return;
    let leg = document.getElementById('maplibre-legend');
    if (!leg) { leg = document.createElement('div'); leg.id = 'maplibre-legend'; c.appendChild(leg); }
    const days = (window.TRAVEL_PLAN_DATA?.days||[]);
    leg.innerHTML = '<button class="maplibre-legend__toggle" aria-label="展开图例">📋 图例</button>'+
      '<div class="maplibre-legend__body">'+
      allRoutes.map(r => {
        const d = days.find(x=>x.day===r.day);
        const date = d ? Number(d.date.slice(5,7))+'/'+Number(d.date.slice(8)) : '';
        const active = activeRoutes.some(a=>a.day===r.day);
        return '<div class="legend-item" style="opacity:'+(active?1:0.3)+'">'+
          '<span class="legend-line" style="background:'+COLORS[(r.day-1)%COLORS.length]+'"></span>'+
          '<span>Day '+r.day+(date?' · '+date:'')+'</span></div>';
      }).join('') + '<div class="legend-hint">数字=顺序 · ▶=方向</div>'+
      '</div>';
    if (window.matchMedia('(max-width: 699px)').matches) leg.classList.add('is-collapsed');
    leg.querySelector('.maplibre-legend__toggle').onclick = function() {
      leg.classList.toggle('is-collapsed');
      this.textContent = leg.classList.contains('is-collapsed') ? '📋 图例' : '✕';
    }','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'})[c]); }
  function removeMapLoading() {
    const loader = document.querySelector('.maplibre-loading');
    if (loader) { loader.style.display = 'none'; }
  }

  function ensureArrowIcon() {
    if (map.hasImage('route-arrow')) return;
    const c = document.createElement('canvas'); c.width = 64; c.height = 64;
    const g = c.getContext('2d');
    g.translate(32,32); g.beginPath(); g.moveTo(24,0); g.lineTo(-14,-17); g.lineTo(-6,0); g.lineTo(-14,17); g.closePath();
    g.fillStyle = '#fff'; g.fill();
    map.addImage('route-arrow', g.getImageData(0,0,64,64), { sdf: true, pixelRatio: 2 });
  }

  // Hook called by route-ui.js after render
  window.__onRouteRender = function(regionId, dayNum) {
    const ml = document.getElementById('maplibre-travel');
    const svgBlock = document.querySelector('#route-explorer .travel-map-block');
    const svgUtil = document.querySelector('#route-explorer .map-utility');

    if (REGIONS[regionId]) {
      // Show MapLibre, hide SVG
      if (ml) ml.hidden = false;
      if (svgBlock) svgBlock.style.display = 'none';
      if (svgUtil) svgUtil.style.display = 'none';

      if (!map) createMap();

      // Container was just un-hidden: wait a frame for layout, resize, THEN load/fit
      requestAnimationFrame(() => {
        map?.resize();
        if (mapReady) loadRegion(regionId, dayNum);
        else map?.once('style.load', () => { map.resize(); loadRegion(regionId, dayNum); });
      });
    } else {
      // Template regions: hide MapLibre
      if (ml) ml.hidden = true;
      if (svgBlock) svgBlock.style.display = '';
      if (svgUtil) svgUtil.style.display = '';
    }
  };

  // Language toggle
  document.addEventListener('click', e => {
    if (e.target.id !== 'ml-lang-btn') return;
    e.preventDefault();
    currentLang = currentLang === 'zh' ? 'en' : 'zh';
    localStorage.setItem('maplibre-lang', currentLang);
    const btn = document.getElementById('ml-lang-btn');
    if (btn) btn.textContent = currentLang === 'zh' ? 'EN' : '中文';
    // Update label layer
    try { map?.setLayoutProperty('labels-text','text-field', currentLang==='zh'?['get','nameZh']:['get','nameEn']); } catch(e){}
  });
})();