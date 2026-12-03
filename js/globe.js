/**
 * Lancito 3D Vintage Editorial Globe Engine (v1.5.2 Mobile WebGL Hardened + 2D Fallback)
 */
class LancitoGlobe {
  constructor(containerId, options = {}) {
    this.container = document.getElementById(containerId);
    this.loadingEl = document.getElementById('globe-loading');
    this.coordsHud = document.getElementById('globe-hud-coords');

    this.onCitySelect = options.onCitySelect || (() => {});
    this.getLang = options.getLang || (() => 'zh');
    this.isPublished = options.isPublished || ((c) => Boolean(c.entries && c.entries.length));

    this.globe = null;
    this.countries = [];
    this.cities = [];
    this.routes = [];
    this.activeCityId = null;
    this.hoveredCountry = null;
    this.theme = document.documentElement.getAttribute('data-theme') || 'light';
    this.isAutoRotating = true;
    this.showRoutes = options.initialShowRoutes !== undefined ? options.initialShowRoutes : true;
    this.isMobile = this.detectMobile();
    this.isFallback2D = false;
    this.fallbackCanvas = null;

    // Curated Eurasian Flight & European Rail Corridor
    this.defaultRoutePairs = [
      { from: 'shanghai', to: 'paris', kind: 'flight' },
      { from: 'shanghai', to: 'berlin', kind: 'flight' },
      { from: 'paris', to: 'nancy', kind: 'rail' },
      { from: 'nancy', to: 'luxembourg', kind: 'rail' },
      { from: 'luxembourg', to: 'brussels', kind: 'rail' },
      { from: 'brussels', to: 'dusseldorf', kind: 'rail' },
      { from: 'dusseldorf', to: 'cologne', kind: 'rail' },
      { from: 'dusseldorf', to: 'harz', kind: 'rail' },
      { from: 'harz', to: 'berlin', kind: 'rail' },
      { from: 'berlin', to: 'prague', kind: 'rail' },
      { from: 'prague', to: 'vienna', kind: 'rail' },
      { from: 'vienna', to: 'budapest', kind: 'rail' },
      { from: 'vienna', to: 'salzburg', kind: 'rail' },
      { from: 'salzburg', to: 'venice', kind: 'rail' },
      { from: 'venice', to: 'bologna', kind: 'rail' },
      { from: 'bologna', to: 'milan', kind: 'rail' },
      { from: 'bologna', to: 'rome', kind: 'rail' },
      { from: 'rome', to: 'naples', kind: 'rail' },
      { from: 'milan', to: 'nice', kind: 'rail' },
      { from: 'nice', to: 'cannes', kind: 'rail' },
      { from: 'cannes', to: 'marseille', kind: 'rail' },
      { from: 'marseille', to: 'barcelona', kind: 'rail' },
      { from: 'barcelona', to: 'paris', kind: 'flight' }
    ];

    this.palettes = {
      light: {
        ocean: '#D4DAD7',
        oceanEmissive: '#9CA6A1',
        land: '#E6DEC9',
        landHover: '#DDD0B5',
        landSide: '#CFC3AB',
        stroke: '#B9AC93',
        atmosphere: '#DFD4BF',
        arcFlight: ['rgba(184, 93, 59, 0.92)', 'rgba(181, 142, 82, 0.9)'],
        arcRail: ['rgba(181, 142, 82, 0.9)', 'rgba(154, 114, 56, 0.72)']
      },
      dark: {
        ocean: '#1C2225',
        oceanEmissive: '#101417',
        land: '#312A24',
        landHover: '#41372F',
        landSide: '#241E1A',
        stroke: '#4B4138',
        atmosphere: '#4A3C2E',
        arcFlight: ['rgba(229, 137, 102, 0.94)', 'rgba(218, 182, 118, 0.92)'],
        arcRail: ['rgba(218, 182, 118, 0.88)', 'rgba(186, 148, 86, 0.74)']
      }
    };
  }

  detectMobile() {
    const ua = navigator.userAgent || '';
    const coarse = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
    return coarse || /Android|iPhone|iPad|iPod|Mobile|MicroMessenger|MiuiBrowser/i.test(ua) || window.innerWidth <= 768;
  }

  isWebGLAvailable() {
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
        canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
        canvas.getContext('experimental-webgl');
      if (!gl) return false;
      const loseCtx = gl.getExtension('WEBGL_lose_context');
      if (loseCtx) loseCtx.loseContext();
      return true;
    } catch (_) {
      return false;
    }
  }

  async waitForGlobeLibrary(timeoutMs = 7000) {
    if (typeof window.Globe === 'function') return true;
    // Dynamically try backup CDN if primary didn't define window.Globe yet
    const start = Date.now();
    let injectedBackup = false;
    while (Date.now() - start < timeoutMs) {
      if (typeof window.Globe === 'function') return true;
      if (!injectedBackup && Date.now() - start > 2200) {
        injectedBackup = true;
        this.loadExternalScript('https://unpkg.com/globe.gl@2.32.1/dist/globe.gl.min.js');
        if (typeof window.topojson === 'undefined') {
          this.loadExternalScript('https://unpkg.com/topojson-client@3.1.0/dist/topojson-client.min.js');
        }
      }
      await new Promise((r) => setTimeout(r, 180));
    }
    return typeof window.Globe === 'function';
  }

  loadExternalScript(src) {
    return new Promise((resolve) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = () => resolve(true);
      s.onerror = () => resolve(false);
      document.head.appendChild(s);
    });
  }

  getStageDimensions() {
    const rect = this.container ? this.container.getBoundingClientRect() : null;
    const parentRect = this.container && this.container.parentElement ? this.container.parentElement.getBoundingClientRect() : null;
    const width = Math.max(260, Math.round((rect && rect.width) || (parentRect && parentRect.width) || window.innerWidth - 32));
    const height = Math.max(320, Math.round((rect && rect.height) || (parentRect && parentRect.height) || (this.isMobile ? 420 : 620)));
    return { width, height };
  }

  async init(cities) {
    this.cities = cities || [];
    if (!this.container) return;

    const webglOk = this.isWebGLAvailable();
    const libReady = webglOk ? await this.waitForGlobeLibrary() : false;

    if (!webglOk || !libReady) {
      const reason = !webglOk ? 'webgl' : 'cdn';
      await this.initFallback2DMap(reason);
      return;
    }

    const { width, height } = this.getStageDimensions();
    const palette = this.palettes[this.theme];

    try {
      this.globe = window.Globe({
        rendererConfig: {
          antialias: !this.isMobile,
          alpha: true,
          powerPreference: 'default'
        }
      })(this.container)
        .width(width)
        .height(height)
        .backgroundColor('rgba(0,0,0,0)')
        .showGraticules(true)
        .showAtmosphere(!this.isMobile)
        .atmosphereColor(palette.atmosphere)
        .atmosphereAltitude(0.13)
        .polygonAltitude((d) => (this.isMobile ? 0.006 : (d === this.hoveredCountry ? 0.015 : 0.008)))
        .polygonCapColor((d) => (!this.isMobile && d === this.hoveredCountry ? this.palettes[this.theme].landHover : this.palettes[this.theme].land))
        .polygonSideColor(() => (this.isMobile ? 'rgba(0,0,0,0)' : this.palettes[this.theme].landSide))
        .polygonStrokeColor(() => this.palettes[this.theme].stroke)
        .polygonsTransitionDuration(this.isMobile ? 0 : 240);

      // Avoid heavy polygon hover re-triangulation on touch devices
      if (!this.isMobile) {
        this.globe.onPolygonHover((hoverD) => {
          this.hoveredCountry = hoverD || null;
          this.globe.polygonCapColor(this.globe.polygonCapColor());
          this.globe.polygonAltitude(this.globe.polygonAltitude());
        });
      }

      // Cap WebGL pixel ratio on mobile to prevent GPU memory crash (3x DPR OOM on phones)
      try {
        const renderer = this.globe.renderer();
        if (renderer) {
          const maxDpr = this.isMobile ? 1.5 : 2;
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
          if (renderer.domElement) {
            renderer.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              console.warn('WebGL context lost on device; switching to 2D Atlas fallback.');
              this.initFallback2DMap('webgl');
            }, false);
          }
        }
      } catch (_) {}

      this.applyOceanMaterial();
      this.configureControls();
      this.bindZoomControls();
      this.renderCities(this.cities);
      this.renderRoutes();
      this.focusRegion('europe', 0);
      this.bindResize();
      await this.loadWorldGeometry();

      requestAnimationFrame(() => {
        if (this.globe && this.container) {
          const dims = this.getStageDimensions();
          this.globe.width(dims.width).height(dims.height);
        }
      });
    } catch (err) {
      console.error('3D Globe initialization failed, switching to 2D fallback:', err);
      await this.initFallback2DMap('webgl');
    }
  }

  // ---------- Graceful 2D Interactive Editorial Atlas Fallback ----------
  async initFallback2DMap(reason = 'webgl') {
    this.isFallback2D = true;
    this.globe = null;
    if (this.loadingEl) this.loadingEl.classList.add('is-hidden');

    // Clear container except loading overlay
    Array.from(this.container.children).forEach((child) => {
      if (child !== this.loadingEl) child.remove();
    });

    const lang = this.getLang();
    const wrap = document.createElement('div');
    wrap.className = 'atlas-2d-wrap';

    const notice = document.createElement('div');
    notice.className = 'atlas-2d-banner';
    const msg =
      reason === 'cdn'
        ? (lang === 'zh' ? '网络加载 3D 组件超时，已切换为轻量交互地图' : '3D library timed out — showing lightweight interactive atlas')
        : (lang === 'zh' ? '当前浏览器未启用 3D WebGL，已自动切换轻量地图（用 Chrome / Safari 可看 3D）' : 'WebGL unavailable in this browser — showing lightweight 2D atlas');
    notice.innerHTML = `<span>${msg}</span><button type="button" class="atlas-2d-retry">${lang === 'zh' ? '重试 3D' : 'Retry 3D'}</button>`;
    notice.querySelector('.atlas-2d-retry').addEventListener('click', () => window.location.reload());

    const mapViewport = document.createElement('div');
    mapViewport.className = 'atlas-2d-viewport';

    const canvas = document.createElement('canvas');
    canvas.className = 'atlas-2d-canvas';
    this.fallbackCanvas = canvas;

    const pinsLayer = document.createElement('div');
    pinsLayer.className = 'atlas-2d-pins';
    this.fallbackPinsLayer = pinsLayer;

    mapViewport.appendChild(canvas);
    mapViewport.appendChild(pinsLayer);
    wrap.appendChild(notice);
    wrap.appendChild(mapViewport);
    this.container.appendChild(wrap);

    // Default 2D view covers Europe & Asia where user's cities are located
    this.fallbackBounds = { minLng: -12, maxLng: 132, minLat: 10, maxLat: 62 };

    // Try loading world-atlas topology so we can draw clean continents in 2D too
    await this.loadWorldGeometry();
    this.drawFallback2D();
    this.bindZoomControls();
    this.bindResize();
  }

  project2D(lat, lng, w, h) {
    const b = this.fallbackBounds || { minLng: -12, maxLng: 132, minLat: 10, maxLat: 62 };
    const x = ((lng - b.minLng) / (b.maxLng - b.minLng)) * w;
    const y = ((b.maxLat - lat) / (b.maxLat - b.minLat)) * h;
    return { x, y };
  }

  drawFallback2D() {
    if (!this.isFallback2D || !this.fallbackCanvas || !this.fallbackPinsLayer) return;
    const viewport = this.fallbackCanvas.parentElement;
    const w = Math.max(260, viewport.clientWidth || 360);
    const h = Math.max(300, viewport.clientHeight || 380);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.fallbackCanvas.width = Math.round(w * dpr);
    this.fallbackCanvas.height = Math.round(h * dpr);
    this.fallbackCanvas.style.width = `${w}px`;
    this.fallbackCanvas.style.height = `${h}px`;

    const ctx = this.fallbackCanvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const pal = this.palettes[this.theme] || this.palettes.light;
    ctx.fillStyle = pal.ocean;
    ctx.fillRect(0, 0, w, h);

    // Subtle latitude/longitude graticules
    ctx.strokeStyle = this.theme === 'light' ? 'rgba(38,34,30,0.08)' : 'rgba(234,227,213,0.08)';
    ctx.lineWidth = 1;
    for (let lng = -180; lng <= 180; lng += 15) {
      const p1 = this.project2D(this.fallbackBounds.maxLat, lng, w, h);
      ctx.beginPath();
      ctx.moveTo(p1.x, 0);
      ctx.lineTo(p1.x, h);
      ctx.stroke();
    }
    for (let lat = -60; lat <= 75; lat += 15) {
      const p1 = this.project2D(lat, this.fallbackBounds.minLng, w, h);
      ctx.beginPath();
      ctx.moveTo(0, p1.y);
      ctx.lineTo(w, p1.y);
      ctx.stroke();
    }

    // Draw country polygons if loaded
    if (this.countries && this.countries.length) {
      ctx.fillStyle = pal.land;
      ctx.strokeStyle = pal.stroke;
      ctx.lineWidth = 0.8;

      const drawRing = (ring) => {
        if (!ring || !ring.length) return;
        ctx.beginPath();
        ring.forEach((pt, idx) => {
          const { x, y } = this.project2D(pt[1], pt[0], w, h);
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      };

      this.countries.forEach((feat) => {
        const geom = feat.geometry;
        if (!geom) return;
        if (geom.type === 'Polygon') {
          geom.coordinates.forEach(drawRing);
        } else if (geom.type === 'MultiPolygon') {
          geom.coordinates.forEach((poly) => poly.forEach(drawRing));
        }
      });
    }

    // Draw brass routes if enabled
    if (this.showRoutes) {
      const routes = this.buildRoutesFromCities();
      ctx.save();
      ctx.setLineDash([4, 4]);
      routes.forEach((r) => {
        const a = this.project2D(r.startLat, r.startLng, w, h);
        const b = this.project2D(r.endLat, r.endLng, w, h);
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2 - Math.min(48, Math.hypot(b.x - a.x, b.y - a.y) * 0.18);
        ctx.strokeStyle = r.kind === 'flight' ? pal.arcFlight[0] : pal.arcRail[0];
        ctx.lineWidth = r.kind === 'flight' ? 1.5 : 1.1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(mx, my, b.x, b.y);
        ctx.stroke();
      });
      ctx.restore();
    }

    // Render interactive HTML pins
    this.fallbackPinsLayer.innerHTML = '';
    this.cities.forEach((city) => {
      const { x, y } = this.project2D(city.lat, city.lng, w, h);
      if (x < -12 || x > w + 12 || y < -12 || y > h + 12) return;

      const wrapper = document.createElement('div');
      wrapper.className = 'globe-pin-wrapper atlas-2d-pin';
      wrapper.style.left = `${x}px`;
      wrapper.style.top = `${y}px`;

      const btn = document.createElement('button');
      btn.type = 'button';
      const published = this.isPublished(city);
      btn.className = `globe-pin ${published ? 'is-published' : 'is-footprint'}${city.id === this.activeCityId ? ' is-active' : ''}`;
      btn.dataset.cityId = city.id;

      const dot = document.createElement('span');
      dot.className = 'globe-pin-dot';

      const label = document.createElement('span');
      label.className = 'globe-pin-label';
      const count = city.entries ? city.entries.length : 0;
      const cityName = city.name[this.getLang()] || city.name.zh;
      label.textContent = count > 1 ? `${cityName} · ${count}` : cityName;

      btn.appendChild(dot);
      btn.appendChild(label);
      wrapper.appendChild(btn);

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.selectCity(city);
      });

      this.fallbackPinsLayer.appendChild(wrapper);
    });
  }

  // ---------- 3D Arc & Route Logic ----------
  computeArcAltitude(lat1, lng1, lat2, lng2, kind) {
    const rad = Math.PI / 180;
    const dLat = (lat2 - lat1) * rad;
    const dLng = (lng2 - lng1) * rad;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLng / 2) ** 2;
    const angularDist = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const normalized = angularDist / Math.PI;
    if (kind === 'flight' && normalized > 0.25) {
      return Math.min(0.32, 0.16 + normalized * 0.28);
    }
    return Math.max(0.028, Math.min(0.14, 0.022 + normalized * 0.52));
  }

  buildRoutesFromCities() {
    const cityMap = new Map(this.cities.map((c) => [c.id, c]));
    const built = [];

    this.defaultRoutePairs.forEach((pair) => {
      const start = cityMap.get(pair.from);
      const end = cityMap.get(pair.to);
      if (!start || !end) return;

      built.push({
        startLat: start.lat,
        startLng: start.lng,
        endLat: end.lat,
        endLng: end.lng,
        startCity: start,
        endCity: end,
        kind: pair.kind,
        altitude: this.computeArcAltitude(start.lat, start.lng, end.lat, end.lng, pair.kind)
      });
    });

    return built;
  }

  renderRoutes() {
    if (this.isFallback2D) {
      this.drawFallback2D();
      return;
    }
    if (!this.globe) return;
    this.routes = this.buildRoutesFromCities();
    const activeData = this.showRoutes ? this.routes : [];

    this.globe
      .arcsData(activeData)
      .arcStartLat((d) => d.startLat)
      .arcStartLng((d) => d.startLng)
      .arcEndLat((d) => d.endLat)
      .arcEndLng((d) => d.endLng)
      .arcAltitude((d) => d.altitude)
      .arcColor((d) => {
        const pal = this.palettes[this.theme] || this.palettes.light;
        return d.kind === 'flight' ? pal.arcFlight : pal.arcRail;
      })
      .arcStroke((d) => (d.kind === 'flight' ? 0.58 : 0.36))
      .arcDashLength((d) => (d.kind === 'flight' ? 0.42 : 0.62))
      .arcDashGap((d) => (d.kind === 'flight' ? 0.22 : 0.18))
      .arcDashInitialGap((d, i) => (i % 7) * 0.14)
      .arcDashAnimateTime((d) => (d.kind === 'flight' ? 4600 : 6200))
      .arcsTransitionDuration(450)
      .arcLabel((d) => {
        const lang = this.getLang();
        const fromName = (d.startCity.name && (d.startCity.name[lang] || d.startCity.name.zh)) || '';
        const toName = (d.endCity.name && (d.endCity.name[lang] || d.endCity.name.zh)) || '';
        const kindLabel =
          d.kind === 'flight'
            ? lang === 'zh' ? '跨洲航线 · FLIGHT' : 'INTERCONTINENTAL FLIGHT'
            : lang === 'zh' ? '欧陆轨迹 · CORRIDOR' : 'EUROPEAN CORRIDOR';
        const connector = d.kind === 'flight' ? ' ✈ ' : ' — ';
        return `<div class="globe-route-tip"><span class="route-kind">${kindLabel}</span>${fromName}${connector}${toName}</div>`;
      });
  }

  setRoutesVisible(visible) {
    this.showRoutes = Boolean(visible);
    if (this.isFallback2D) {
      this.drawFallback2D();
      return;
    }
    if (!this.globe) return;
    this.globe.arcsData(this.showRoutes ? this.routes : []);
  }

  toggleRoutes() {
    this.setRoutesVisible(!this.showRoutes);
    return this.showRoutes;
  }

  applyOceanMaterial() {
    if (!this.globe) return;
    const palette = this.palettes[this.theme];
    const mat = this.globe.globeMaterial();
    if (mat && mat.color) {
      mat.color.set(palette.ocean);
      if (mat.emissive) {
        mat.emissive.set(palette.oceanEmissive);
        mat.emissiveIntensity = this.theme === 'light' ? 0.22 : 0.28;
      }
      mat.shininess = 5;
    }

    try {
      const scene = this.globe.scene();
      if (scene && scene.children) {
        scene.children.forEach((child) => {
          if (child.type === 'AmbientLight') {
            child.intensity = this.theme === 'light' ? 1.15 : 0.95;
          }
        });
      }
    } catch (_) {}
  }

  configureControls() {
    const controls = this.globe.controls();
    if (!controls) return;
    controls.autoRotate = this.isAutoRotating;
    controls.autoRotateSpeed = 0.32;
    controls.enableDamping = true;
    controls.dampingFactor = 0.12;
    controls.zoomSpeed = 3.6;
    controls.rotateSpeed = this.isMobile ? 0.55 : 0.65;
    controls.minDistance = 110;
    controls.maxDistance = 460;

    controls.addEventListener('change', () => {
      const pov = this.globe.pointOfView();
      if (pov && this.coordsHud && Number.isFinite(pov.lat) && Number.isFinite(pov.lng)) {
        const latDir = pov.lat >= 0 ? 'N' : 'S';
        const lngDir = pov.lng >= 0 ? 'E' : 'W';
        this.coordsHud.textContent = `${Math.abs(pov.lat).toFixed(2)}° ${latDir}, ${Math.abs(pov.lng).toFixed(2)}° ${lngDir}`;
      }
    });
  }

  bindZoomControls() {
    if (this._zoomBound) return;
    this._zoomBound = true;
    const btnIn = document.getElementById('btn-zoom-in');
    const btnOut = document.getElementById('btn-zoom-out');
    const btnReset = document.getElementById('btn-zoom-reset');

    if (btnIn) {
      btnIn.addEventListener('click', () => this.zoomBy(0.58));
    }
    if (btnOut) {
      btnOut.addEventListener('click', () => this.zoomBy(1.65));
    }
    if (btnReset) {
      btnReset.addEventListener('click', () => this.focusRegion('europe', 700));
    }
  }

  zoomBy(factor) {
    if (this.isFallback2D) {
      const b = this.fallbackBounds;
      const cLng = (b.minLng + b.maxLng) / 2;
      const cLat = (b.minLat + b.maxLat) / 2;
      const halfW = Math.max(8, Math.min(180, ((b.maxLng - b.minLng) / 2) * factor));
      const halfH = Math.max(6, Math.min(75, ((b.maxLat - b.minLat) / 2) * factor));
      this.fallbackBounds = { minLng: cLng - halfW, maxLng: cLng + halfW, minLat: cLat - halfH, maxLat: cLat + halfH };
      this.drawFallback2D();
      return;
    }
    if (!this.globe) return;
    const pov = this.globe.pointOfView();
    if (!pov) return;
    const currentAlt = Number.isFinite(pov.altitude) ? pov.altitude : 1.5;
    const nextAlt = Math.max(0.14, Math.min(3.3, currentAlt * factor));
    this.globe.pointOfView({ lat: pov.lat, lng: pov.lng, altitude: nextAlt }, 360);
  }

  async loadWorldGeometry() {
    const urls = [
      'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json',
      'https://unpkg.com/world-atlas@2/countries-110m.json'
    ];

    for (const url of urls) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const worldTopo = await res.json();
        if (typeof window.topojson !== 'undefined') {
          this.countries = window.topojson.feature(worldTopo, worldTopo.objects.countries).features;
          if (this.globe) {
            this.globe.polygonsData(this.countries);
          }
          break;
        }
      } catch (err) {
        console.warn('World geometry mirror failed:', url, err);
      }
    }

    if (this.loadingEl) {
      this.loadingEl.classList.add('is-hidden');
    }
  }

  renderCities(cities) {
    this.cities = cities || [];
    if (this.isFallback2D) {
      this.drawFallback2D();
      return;
    }
    if (!this.globe) return;

    this.globe
      .htmlElementsData(this.cities)
      .htmlLat((d) => d.lat)
      .htmlLng((d) => d.lng)
      .htmlAltitude(0.022)
      .htmlElement((city) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'globe-pin-wrapper';
        wrapper.style.pointerEvents = 'auto';

        const btn = document.createElement('button');
        btn.type = 'button';
        const published = this.isPublished(city);
        btn.className = `globe-pin ${published ? 'is-published' : 'is-footprint'}${city.id === this.activeCityId ? ' is-active' : ''}`;
        btn.dataset.cityId = city.id;
        btn.setAttribute('aria-label', city.name[this.getLang()] || city.name.zh);

        const dot = document.createElement('span');
        dot.className = 'globe-pin-dot';

        const label = document.createElement('span');
        label.className = 'globe-pin-label';
        const count = city.entries ? city.entries.length : 0;
        const cityName = city.name[this.getLang()] || city.name.zh;
        label.textContent = count > 1 ? `${cityName} · ${count}` : cityName;

        btn.appendChild(dot);
        btn.appendChild(label);
        wrapper.appendChild(btn);

        if (!this.isMobile) {
          btn.addEventListener('mouseenter', () => {
            this.setAutoRotate(false, true);
          });

          btn.addEventListener('mouseleave', () => {
            if (!this.activeCityId && this.isAutoRotating) {
              this.setAutoRotate(true, true);
            }
          });
        }

        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.selectCity(city);
        });

        return wrapper;
      });

    this.renderRoutes();
  }

  selectCity(city, flyDuration = 950) {
    if (!city) return;
    this.activeCityId = city.id;
    this.updateActivePinStyles();
    this.setAutoRotate(false, true);

    if (this.isFallback2D) {
      this.fallbackBounds = {
        minLng: city.lng - 16,
        maxLng: city.lng + 16,
        minLat: city.lat - 12,
        maxLat: city.lat + 12
      };
      this.drawFallback2D();
      if (this.coordsHud) {
        const latDir = city.lat >= 0 ? 'N' : 'S';
        const lngDir = city.lng >= 0 ? 'E' : 'W';
        this.coordsHud.textContent = `${Math.abs(city.lat).toFixed(2)}° ${latDir}, ${Math.abs(city.lng).toFixed(2)}° ${lngDir}`;
      }
      this.onCitySelect(city);
      return;
    }

    if (this.globe) {
      const targetAlt = this.isMobile ? 0.72 : 0.48;
      this.globe.pointOfView({ lat: city.lat, lng: city.lng, altitude: targetAlt }, flyDuration);
    }

    this.onCitySelect(city);
  }

  clearSelection() {
    this.activeCityId = null;
    this.updateActivePinStyles();
    if (this.isAutoRotating) {
      this.setAutoRotate(true, true);
    }
  }

  updateActivePinStyles() {
    const pins = this.container.querySelectorAll('.globe-pin');
    pins.forEach((pin) => {
      pin.classList.toggle('is-active', pin.dataset.cityId === this.activeCityId);
    });
  }

  refreshLabels() {
    if (this.isFallback2D) {
      this.drawFallback2D();
      return;
    }
    if (!this.globe) return;
    this.renderCities(this.cities);
  }

  focusRegion(region, duration = 950) {
    if (this.isFallback2D) {
      const boundsMap = {
        europe: { minLng: -8, maxLng: 26, minLat: 36, maxLat: 56 },
        asia: { minLng: 88, maxLng: 136, minLat: 8, maxLat: 44 },
        world: { minLng: -12, maxLng: 132, minLat: 8, maxLat: 62 }
      };
      this.fallbackBounds = boundsMap[region] || boundsMap.europe;
      this.drawFallback2D();
      return;
    }

    if (!this.globe) return;
    // Scale altitude slightly higher on portrait mobile screens so the sphere frames cleanly
    const portraitBoost = this.container && this.container.clientWidth < this.container.clientHeight ? 0.42 : 0;
    const views = {
      europe: { lat: 47.2, lng: 9.8, altitude: 1.32 + portraitBoost },
      asia: { lat: 31.23, lng: 121.47, altitude: 1.35 + portraitBoost },
      world: { lat: 38.0, lng: 58.0, altitude: 2.15 + portraitBoost }
    };
    const target = views[region] || views.europe;
    this.globe.pointOfView(target, duration);
  }

  setAutoRotate(enabled, temporary = false) {
    if (!temporary) {
      this.isAutoRotating = enabled;
    }
    if (this.globe && this.globe.controls()) {
      this.globe.controls().autoRotate = enabled;
    }
  }

  toggleAutoRotate() {
    this.isAutoRotating = !this.isAutoRotating;
    this.setAutoRotate(this.isAutoRotating, false);
    return this.isAutoRotating;
  }

  setTheme(theme) {
    this.theme = theme;
    if (this.isFallback2D) {
      this.drawFallback2D();
      return;
    }
    if (!this.globe) return;
    const palette = this.palettes[theme] || this.palettes.light;
    this.applyOceanMaterial();
    this.globe
      .atmosphereColor(palette.atmosphere)
      .polygonCapColor((d) => (!this.isMobile && d === this.hoveredCountry ? palette.landHover : palette.land))
      .polygonSideColor(() => (this.isMobile ? 'rgba(0,0,0,0)' : palette.landSide))
      .polygonStrokeColor(() => palette.stroke)
      .arcColor((d) => (d.kind === 'flight' ? palette.arcFlight : palette.arcRail));
  }

  bindResize() {
    if (this._resizeBound) return;
    this._resizeBound = true;
    const onResize = () => {
      if (!this.container) return;
      if (this.isFallback2D) {
        this.drawFallback2D();
        return;
      }
      if (!this.globe) return;
      const { width, height } = this.getStageDimensions();
      this.globe.width(width).height(height);
    };

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(onResize);
      observer.observe(this.container);
    } else {
      window.addEventListener('resize', onResize);
    }
  }
}

window.LancitoGlobe = LancitoGlobe;
