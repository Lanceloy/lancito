/**
 * Lancito 3D Vintage Editorial Globe Engine (v1.5.3)
 * Fixes Android Chrome WebGL compositor blank-canvas bug via:
 *  1) Opaque WebGL canvas + solid paper backdrop (no alpha/backdrop-filter conflict)
 *  2) Offscreen-Canvas rendered vintage world texture on mobile (1 lightweight mesh vs 177 polygons)
 *  3) Runtime WebGL pixel verification with automatic fallback to touch-pannable 2D Vintage Atlas
 */
class LancitoGlobe {
  constructor(containerId, options = {}) {
    this.container = document.getElementById(containerId);
    this.loadingEl = document.getElementById('globe-loading');
    this.coordsHud = document.getElementById('globe-hud-coords');

    this.onCitySelect = options.onCitySelect || (() => {});
    this.onModeChange = options.onModeChange || (() => {});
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
    this.fallbackPinsLayer = null;
    this.fallbackBounds = { minLng: -10, maxLng: 28, minLat: 35, maxLat: 57 };
    this.currentRegion = 'europe';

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
        stageBg: '#F2ECE0',
        ocean: '#D4DAD7',
        oceanEmissive: '#9CA6A1',
        land: '#E6DEC9',
        landHover: '#DDD0B5',
        landSide: '#CFC3AB',
        stroke: '#AFA187',
        graticule: 'rgba(38, 34, 30, 0.09)',
        atmosphere: '#DFD4BF',
        arcFlight: ['rgba(184, 93, 59, 0.92)', 'rgba(181, 142, 82, 0.9)'],
        arcRail: ['rgba(181, 142, 82, 0.9)', 'rgba(154, 114, 56, 0.72)']
      },
      emerald: {
        stageBg: '#101E19',
        ocean: '#132B24',
        oceanEmissive: '#0B1A15',
        land: '#28453A',
        landHover: '#34574A',
        landSide: '#1C332B',
        stroke: '#5E7C6B',
        graticule: 'rgba(201, 173, 112, 0.11)',
        atmosphere: '#2D5244',
        arcFlight: ['rgba(229, 146, 107, 0.95)', 'rgba(218, 190, 124, 0.94)'],
        arcRail: ['rgba(218, 190, 124, 0.9)', 'rgba(182, 152, 92, 0.76)']
      },
      dark: {
        stageBg: '#1D1916',
        ocean: '#1C2225',
        oceanEmissive: '#101417',
        land: '#312A24',
        landHover: '#41372F',
        landSide: '#241E1A',
        stroke: '#52473D',
        graticule: 'rgba(234, 227, 213, 0.08)',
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
    const start = Date.now();
    let injectedBackup = false;
    while (Date.now() - start < timeoutMs) {
      if (typeof window.Globe === 'function') return true;
      if (!injectedBackup && Date.now() - start > 2000) {
        injectedBackup = true;
        const isFile = window.location.protocol === 'file:';
        this.loadExternalScript(isFile ? 'https://unpkg.com/globe.gl@2.32.1/dist/globe.gl.min.js' : './vendor/globe.gl.min.js');
        if (typeof window.topojson === 'undefined') {
          this.loadExternalScript(isFile ? 'https://unpkg.com/topojson-client@3.1.0/dist/topojson-client.min.js' : './vendor/topojson-client.min.js');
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

  // Generate a crisp vintage-paper equirectangular texture on an offscreen 2D canvas.
  // Used on mobile to render all continents on ONE lightweight 3D sphere mesh instead of 177 heavy 3D polygon meshes.
  buildWorldTextureDataUrl() {
    const pal = this.palettes[this.theme] || this.palettes.light;
    const w = this.isMobile ? 2048 : 2048;
    const h = this.isMobile ? 1024 : 1024;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    // Warm muted ocean base
    ctx.fillStyle = pal.ocean;
    ctx.fillRect(0, 0, w, h);

    // Subtle equirectangular graticule grid
    ctx.strokeStyle = pal.graticule;
    ctx.lineWidth = 1;
    for (let lng = -180; lng <= 180; lng += 15) {
      const x = ((lng + 180) / 360) * w;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let lat = -75; lat <= 75; lat += 15) {
      const y = ((90 - lat) / 180) * h;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Draw continents & country outlines
    if (this.countries && this.countries.length) {
      ctx.fillStyle = pal.land;
      ctx.strokeStyle = pal.stroke;
      ctx.lineWidth = 1.1;

      const drawRing = (ring) => {
        if (!ring || ring.length < 3) return;
        ctx.beginPath();
        let prevX = null;
        for (let i = 0; i < ring.length; i++) {
          const x = ((ring[i][0] + 180) / 360) * w;
          const y = ((90 - ring[i][1]) / 180) * h;
          if (i === 0 || (prevX !== null && Math.abs(x - prevX) > w * 0.5)) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
          prevX = x;
        }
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

    try {
      return canvas.toDataURL('image/jpeg', 0.9);
    } catch (_) {
      return '';
    }
  }

  clearContainerDom() {
    if (!this.container) return;
    Array.from(this.container.children).forEach((child) => {
      if (child !== this.loadingEl) child.remove();
    });
  }

  async init(cities) {
    this.cities = cities || [];
    if (!this.container) return;

    // Fetch world geometry upfront (used by both 3D textured globe and 2D fallback)
    const geoPromise = this.fetchWorldGeometry();
    const webglOk = this.isWebGLAvailable();
    const libReady = webglOk ? await this.waitForGlobeLibrary() : false;
    await geoPromise;

    if (!webglOk || !libReady) {
      await this.initFallback2DMap(!webglOk ? 'webgl' : 'cdn');
      return;
    }

    await this.init3DGlobe();
  }

  async init3DGlobe() {
    this.isFallback2D = false;
    this.clearContainerDom();
    if (this.loadingEl) this.loadingEl.classList.remove('is-hidden');

    const { width, height } = this.getStageDimensions();
    const palette = this.palettes[this.theme] || this.palettes.light;

    try {
      // Opaque WebGL canvas + preserveDrawingBuffer avoids Android Chrome blank-compositor bugs
      const rendererConfig = this.isMobile
        ? { antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'default' }
        : { antialias: true, alpha: true, preserveDrawingBuffer: false, powerPreference: 'default' };

      const bgColor = this.isMobile ? palette.stageBg : 'rgba(0,0,0,0)';

      this.globe = window.Globe({ rendererConfig })(this.container)
        .width(width)
        .height(height)
        .backgroundColor(bgColor)
        .showGraticules(!this.isMobile)
        .showAtmosphere(!this.isMobile)
        .atmosphereColor(palette.atmosphere)
        .atmosphereAltitude(0.13);

      // Apply lightweight crisp canvas texture on mobile (1 draw call vs 177 heavy 3D polygon extrusions)
      if (this.isMobile) {
        const texUrl = this.buildWorldTextureDataUrl();
        if (texUrl) {
          this.globe.globeImageUrl(texUrl);
        }
      } else {
        this.globe
          .polygonAltitude((d) => (d === this.hoveredCountry ? 0.015 : 0.008))
          .polygonCapColor((d) => (d === this.hoveredCountry ? this.palettes[this.theme].landHover : this.palettes[this.theme].land))
          .polygonSideColor(() => this.palettes[this.theme].landSide)
          .polygonStrokeColor(() => this.palettes[this.theme].stroke)
          .polygonsTransitionDuration(240)
          .onPolygonHover((hoverD) => {
            this.hoveredCountry = hoverD || null;
            this.globe.polygonCapColor(this.globe.polygonCapColor());
            this.globe.polygonAltitude(this.globe.polygonAltitude());
          });
        if (this.countries.length) {
          this.globe.polygonsData(this.countries);
        }
      }

      // Cap WebGL pixel ratio on mobile & listen for context loss
      try {
        const renderer = this.globe.renderer();
        if (renderer) {
          const maxDpr = this.isMobile ? 1.5 : 2;
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
          if (renderer.domElement) {
            renderer.domElement.style.display = 'block';
            renderer.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              console.warn('WebGL context lost; switching to 2D Atlas.');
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
      this.focusRegion(this.currentRegion || 'europe', 0);
      this.bindResize();

      if (this.loadingEl) this.loadingEl.classList.add('is-hidden');
      this.onModeChange('3d');

      requestAnimationFrame(() => {
        if (this.globe && this.container) {
          const dims = this.getStageDimensions();
          this.globe.width(dims.width).height(dims.height);
        }
      });

      // On mobile, verify WebGL actually drew non-uniform pixels (guards against silent GPU driver blanking)
      if (this.isMobile) {
        setTimeout(() => this.verifyMobileWebGLRendered(), 1800);
      }
    } catch (err) {
      console.error('3D Globe initialization failed, switching to 2D Atlas:', err);
      await this.initFallback2DMap('webgl');
    }
  }

  verifyMobileWebGLRendered() {
    if (this.isFallback2D || !this.globe) return;
    try {
      const renderer = this.globe.renderer();
      if (!renderer || !renderer.domElement) return;
      const gl = renderer.getContext();
      if (!gl || (gl.isContextLost && gl.isContextLost())) {
        this.initFallback2DMap('webgl');
        return;
      }

      const w = gl.drawingBufferWidth;
      const h = gl.drawingBufferHeight;
      if (w < 10 || h < 10) {
        this.initFallback2DMap('webgl');
        return;
      }

      // Sample center & surrounding points; if all sampled pixels are identical, the sphere failed to draw
      const samplePts = [
        [0.5, 0.5], [0.42, 0.45], [0.58, 0.45], [0.5, 0.35], [0.5, 0.65], [0.05, 0.05]
      ];
      const pixel = new Uint8Array(4);
      let firstKey = null;
      let hasVariance = false;
      let allZero = true;

      for (const [rx, ry] of samplePts) {
        const px = Math.min(w - 1, Math.max(0, Math.floor(w * rx)));
        const py = Math.min(h - 1, Math.max(0, Math.floor(h * ry)));
        gl.readPixels(px, py, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
        if (pixel[0] || pixel[1] || pixel[2] || pixel[3]) allZero = false;
        const key = `${pixel[0]}-${pixel[1]}-${pixel[2]}-${pixel[3]}`;
        if (firstKey === null) firstKey = key;
        else if (key !== firstKey) hasVariance = true;
      }

      if (allZero || !hasVariance) {
        console.warn('Mobile WebGL blank frame detected; auto-switching to interactive 2D Vintage Atlas.');
        this.initFallback2DMap('blank');
      }
    } catch (_) {
      // Ignore readPixels security exceptions if any
    }
  }

  // ---------- Interactive 2D Vintage Paper Atlas (Touch Pan + Zoom + Pins + Routes) ----------
  async initFallback2DMap(reason = 'manual') {
    this.isFallback2D = true;
    this.globe = null;
    this.clearContainerDom();
    if (this.loadingEl) this.loadingEl.classList.add('is-hidden');

    const lang = this.getLang();
    const wrap = document.createElement('div');
    wrap.className = 'atlas-2d-wrap';

    if (reason !== 'manual') {
      const notice = document.createElement('div');
      notice.className = 'atlas-2d-banner';
      const msg =
        reason === 'cdn'
          ? (lang === 'zh' ? '3D 组件网络超时，已切换交互式 2D 复古地图' : '3D library timed out — interactive 2D Atlas active')
          : (lang === 'zh' ? '已自动切换流畅 2D 复古地图（可拖拽缩放，点击城市看游记）' : 'Switched to smooth 2D Vintage Atlas (drag to pan, tap pins)');
      notice.innerHTML = `<span>${msg}</span><button type="button" class="atlas-2d-retry">${lang === 'zh' ? '重试 3D' : 'Try 3D'}</button>`;
      notice.querySelector('.atlas-2d-retry').addEventListener('click', () => this.switchMode('3d'));
      wrap.appendChild(notice);
    }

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
    wrap.appendChild(mapViewport);
    this.container.appendChild(wrap);

    this.bindFallback2DPan(mapViewport);
    this.focusRegion(this.currentRegion || 'europe', 0);
    this.bindZoomControls();
    this.bindResize();
    this.onModeChange('2d');
  }

  bindFallback2DPan(viewport) {
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const onStart = (x, y) => {
      dragging = true;
      lastX = x;
      lastY = y;
      viewport.classList.add('is-dragging');
    };

    const onMove = (x, y) => {
      if (!dragging || !this.isFallback2D) return;
      const w = Math.max(1, viewport.clientWidth);
      const h = Math.max(1, viewport.clientHeight);
      const dx = x - lastX;
      const dy = y - lastY;
      lastX = x;
      lastY = y;

      const b = this.fallbackBounds;
      const lngSpan = b.maxLng - b.minLng;
      const latSpan = b.maxLat - b.minLat;
      const dLng = -(dx / w) * lngSpan;
      const dLat = (dy / h) * latSpan;

      let minLng = b.minLng + dLng;
      let maxLng = b.maxLng + dLng;
      let minLat = b.minLat + dLat;
      let maxLat = b.maxLat + dLat;

      if (minLat < -72) {
        maxLat += -72 - minLat;
        minLat = -72;
      }
      if (maxLat > 82) {
        minLat -= maxLat - 82;
        maxLat = 82;
      }
      if (minLng < -180) {
        maxLng += -180 - minLng;
        minLng = -180;
      }
      if (maxLng > 180) {
        minLng -= maxLng - 180;
        maxLng = 180;
      }

      this.fallbackBounds = { minLng, maxLng, minLat, maxLat };
      this.drawFallback2D();
      this.update2DHudCoords();
    };

    const onEnd = () => {
      dragging = false;
      viewport.classList.remove('is-dragging');
    };

    viewport.addEventListener('mousedown', (e) => {
      if (e.target.closest('.globe-pin')) return;
      onStart(e.clientX, e.clientY);
    });
    window.addEventListener('mousemove', (e) => onMove(e.clientX, e.clientY));
    window.addEventListener('mouseup', onEnd);

    viewport.addEventListener('touchstart', (e) => {
      if (e.target.closest('.globe-pin') || e.touches.length !== 1) return;
      onStart(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    viewport.addEventListener('touchmove', (e) => {
      if (!dragging || e.touches.length !== 1) return;
      e.preventDefault();
      onMove(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });
    viewport.addEventListener('touchend', onEnd);
  }

  update2DHudCoords() {
    if (!this.coordsHud || !this.fallbackBounds) return;
    const cLat = (this.fallbackBounds.minLat + this.fallbackBounds.maxLat) / 2;
    const cLng = (this.fallbackBounds.minLng + this.fallbackBounds.maxLng) / 2;
    const latDir = cLat >= 0 ? 'N' : 'S';
    const lngDir = cLng >= 0 ? 'E' : 'W';
    this.coordsHud.textContent = `${Math.abs(cLat).toFixed(2)}° ${latDir}, ${Math.abs(cLng).toFixed(2)}° ${lngDir}`;
  }

  project2D(lat, lng, w, h) {
    const b = this.fallbackBounds || { minLng: -10, maxLng: 28, minLat: 35, maxLat: 57 };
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

    ctx.strokeStyle = pal.graticule;
    ctx.lineWidth = 1;
    for (let lng = -180; lng <= 180; lng += 10) {
      const p1 = this.project2D(this.fallbackBounds.maxLat, lng, w, h);
      if (p1.x >= 0 && p1.x <= w) {
        ctx.beginPath();
        ctx.moveTo(p1.x, 0);
        ctx.lineTo(p1.x, h);
        ctx.stroke();
      }
    }
    for (let lat = -60; lat <= 75; lat += 10) {
      const p1 = this.project2D(lat, this.fallbackBounds.minLng, w, h);
      if (p1.y >= 0 && p1.y <= h) {
        ctx.beginPath();
        ctx.moveTo(0, p1.y);
        ctx.lineTo(w, p1.y);
        ctx.stroke();
      }
    }

    if (this.countries && this.countries.length) {
      ctx.fillStyle = pal.land;
      ctx.strokeStyle = pal.stroke;
      ctx.lineWidth = 0.85;

      const drawRing = (ring) => {
        if (!ring || ring.length < 3) return;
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
        ctx.lineWidth = r.kind === 'flight' ? 1.6 : 1.15;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(mx, my, b.x, b.y);
        ctx.stroke();
      });
      ctx.restore();
    }

    this.fallbackPinsLayer.innerHTML = '';
    this.cities.forEach((city) => {
      const { x, y } = this.project2D(city.lat, city.lng, w, h);
      if (x < -16 || x > w + 16 || y < -16 || y > h + 16) return;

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

  async switchMode(mode) {
    if (mode === '2d') {
      await this.initFallback2DMap('manual');
    } else {
      const webglOk = this.isWebGLAvailable();
      const libReady = webglOk ? await this.waitForGlobeLibrary() : false;
      if (webglOk && libReady) {
        await this.init3DGlobe();
      } else {
        await this.initFallback2DMap(!webglOk ? 'webgl' : 'cdn');
      }
    }
  }

  async toggleMapMode() {
    if (this.isFallback2D) {
      await this.switchMode('3d');
    } else {
      await this.switchMode('2d');
    }
    return this.isFallback2D ? '2d' : '3d';
  }

  // ---------- 3D Arcs, Controls & World Data ----------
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
      if (this.isMobile) {
        // White base color preserves exact vintage canvas texture tones
        mat.color.set('#FFFFFF');
        if (mat.emissive) {
          mat.emissive.set('#000000');
          mat.emissiveIntensity = 0;
        }
        mat.shininess = 2;
      } else {
        mat.color.set(palette.ocean);
        if (mat.emissive) {
          mat.emissive.set(palette.oceanEmissive);
          mat.emissiveIntensity = this.theme === 'light' ? 0.22 : 0.28;
        }
        mat.shininess = 5;
      }
    }

    try {
      const scene = this.globe.scene();
      if (scene && scene.children) {
        scene.children.forEach((child) => {
          if (child.type === 'AmbientLight') {
            child.intensity = this.isMobile ? 2.1 : (this.theme === 'light' ? 1.15 : 0.95);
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
      const halfW = Math.max(5, Math.min(180, ((b.maxLng - b.minLng) / 2) * factor));
      const halfH = Math.max(4, Math.min(75, ((b.maxLat - b.minLat) / 2) * factor));
      this.fallbackBounds = { minLng: cLng - halfW, maxLng: cLng + halfW, minLat: cLat - halfH, maxLat: cLat + halfH };
      this.drawFallback2D();
      this.update2DHudCoords();
      return;
    }
    if (!this.globe) return;
    const pov = this.globe.pointOfView();
    if (!pov) return;
    const currentAlt = Number.isFinite(pov.altitude) ? pov.altitude : 1.5;
    const nextAlt = Math.max(0.14, Math.min(3.3, currentAlt * factor));
    this.globe.pointOfView({ lat: pov.lat, lng: pov.lng, altitude: nextAlt }, 360);
  }

  async fetchWorldGeometry() {
    if (this.countries && this.countries.length) return this.countries;
    const urls =
      window.location.protocol === 'file:'
        ? [
            './vendor/countries-110m.json',
            'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json',
            'https://unpkg.com/world-atlas@2/countries-110m.json'
          ]
        : [
            './vendor/countries-110m.json',
            'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'
          ];

    for (const url of urls) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const worldTopo = await res.json();
        if (typeof window.topojson !== 'undefined') {
          this.countries = window.topojson.feature(worldTopo, worldTopo.objects.countries).features;
          break;
        }
      } catch (err) {
        console.warn('World geometry mirror failed:', url, err);
      }
    }
    return this.countries;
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
      const spanLng = this.isMobile ? 14 : 20;
      const spanLat = this.isMobile ? 13 : 12;
      this.fallbackBounds = {
        minLng: city.lng - spanLng,
        maxLng: city.lng + spanLng,
        minLat: city.lat - spanLat,
        maxLat: city.lat + spanLat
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
    this.currentRegion = region || 'europe';
    if (this.isFallback2D) {
      const boundsMap = {
        europe: { minLng: -6, maxLng: 25, minLat: 36, maxLat: 56 },
        asia: { minLng: 92, maxLng: 132, minLat: 10, maxLat: 42 },
        world: { minLng: -12, maxLng: 134, minLat: 8, maxLat: 62 }
      };
      this.fallbackBounds = boundsMap[region] || boundsMap.europe;
      this.drawFallback2D();
      this.update2DHudCoords();
      return;
    }

    if (!this.globe) return;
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

    if (this.isMobile) {
      this.globe.backgroundColor(palette.stageBg);
      const texUrl = this.buildWorldTextureDataUrl();
      if (texUrl) this.globe.globeImageUrl(texUrl);
    } else {
      this.globe
        .atmosphereColor(palette.atmosphere)
        .polygonCapColor((d) => (d === this.hoveredCountry ? palette.landHover : palette.land))
        .polygonSideColor(() => palette.landSide)
        .polygonStrokeColor(() => palette.stroke);
    }

    this.globe.arcColor((d) => (d.kind === 'flight' ? palette.arcFlight : palette.arcRail));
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
