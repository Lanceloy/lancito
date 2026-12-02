/**
 * Lancito 3D Vintage Editorial Globe Engine (v1.2 Vintage Brass Routes & Toggle)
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

    // Curated Eurasian Flight & European Rail Corridor connecting all 22 initial cities
    this.defaultRoutePairs = [
      // Intercontinental Long-Haul Flight Arcs (Shanghai <-> Europe)
      { from: 'shanghai', to: 'paris', kind: 'flight' },
      { from: 'shanghai', to: 'berlin', kind: 'flight' },
      // Franco-German & Benelux Spine
      { from: 'paris', to: 'nancy', kind: 'rail' },
      { from: 'nancy', to: 'luxembourg', kind: 'rail' },
      { from: 'luxembourg', to: 'brussels', kind: 'rail' },
      { from: 'brussels', to: 'dusseldorf', kind: 'rail' },
      { from: 'dusseldorf', to: 'cologne', kind: 'rail' },
      { from: 'dusseldorf', to: 'harz', kind: 'rail' },
      { from: 'harz', to: 'berlin', kind: 'rail' },
      // Central Europe Imperial Loop
      { from: 'berlin', to: 'prague', kind: 'rail' },
      { from: 'prague', to: 'vienna', kind: 'rail' },
      { from: 'vienna', to: 'budapest', kind: 'rail' },
      { from: 'vienna', to: 'salzburg', kind: 'rail' },
      // Alpine & Italian Peninsula
      { from: 'salzburg', to: 'venice', kind: 'rail' },
      { from: 'venice', to: 'bologna', kind: 'rail' },
      { from: 'bologna', to: 'milan', kind: 'rail' },
      { from: 'bologna', to: 'rome', kind: 'rail' },
      { from: 'rome', to: 'naples', kind: 'rail' },
      // Mediterranean Riviera & Iberia Loop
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

  async init(cities) {
    this.cities = cities || [];
    if (!this.container || typeof window.Globe === 'undefined') {
      if (this.loadingEl) {
        this.loadingEl.textContent = '3D Globe library failed to load. Please check network connection.';
      }
      return;
    }

    const width = this.container.clientWidth || 720;
    const height = this.container.clientHeight || 640;
    const palette = this.palettes[this.theme];

    this.globe = window.Globe()(this.container)
      .width(width)
      .height(height)
      .backgroundColor('rgba(0,0,0,0)')
      .showGraticules(true)
      .showAtmosphere(true)
      .atmosphereColor(palette.atmosphere)
      .atmosphereAltitude(0.13)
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

    this.applyOceanMaterial();
    this.configureControls();
    this.bindZoomControls();
    this.loadWorldGeometry();
    this.renderCities(this.cities);
    this.renderRoutes();
    this.focusRegion('europe', 0);
    this.bindResize();

    requestAnimationFrame(() => {
      if (this.globe && this.container) {
        this.globe.width(this.container.clientWidth).height(this.container.clientHeight);
      }
    });
  }

  // Compute proportional arc altitude so short European hops stay low and Eurasia flights soar gracefully
  computeArcAltitude(lat1, lng1, lat2, lng2, kind) {
    const rad = Math.PI / 180;
    const dLat = (lat2 - lat1) * rad;
    const dLng = (lng2 - lng1) * rad;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLng / 2) ** 2;
    const angularDist = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)); // radians (0 .. PI)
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
    controls.rotateSpeed = 0.65;
    controls.minDistance = 110;
    controls.maxDistance = 420;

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
    if (!this.globe) return;
    const pov = this.globe.pointOfView();
    if (!pov) return;
    const currentAlt = Number.isFinite(pov.altitude) ? pov.altitude : 1.3;
    const nextAlt = Math.max(0.14, Math.min(3.1, currentAlt * factor));
    this.globe.pointOfView({ lat: pov.lat, lng: pov.lng, altitude: nextAlt }, 360);
  }

  async loadWorldGeometry() {
    try {
      const res = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json');
      const worldTopo = await res.json();
      const features = window.topojson.feature(worldTopo, worldTopo.objects.countries).features;
      this.countries = features;
      this.globe.polygonsData(this.countries);
    } catch (err) {
      console.error('Failed to load world-atlas geometry:', err);
    } finally {
      if (this.loadingEl) {
        this.loadingEl.classList.add('is-hidden');
      }
    }
  }

  renderCities(cities) {
    this.cities = cities || [];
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

        btn.addEventListener('mouseenter', () => {
          this.setAutoRotate(false, true);
        });

        btn.addEventListener('mouseleave', () => {
          if (!this.activeCityId && this.isAutoRotating) {
            this.setAutoRotate(true, true);
          }
        });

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

    if (this.globe) {
      this.globe.pointOfView({ lat: city.lat, lng: city.lng, altitude: 0.48 }, flyDuration);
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
    if (!this.globe) return;
    this.renderCities(this.cities);
  }

  focusRegion(region, duration = 950) {
    if (!this.globe) return;
    const views = {
      europe: { lat: 47.2, lng: 9.8, altitude: 1.32 },
      asia: { lat: 31.23, lng: 121.47, altitude: 1.35 },
      world: { lat: 38.0, lng: 58.0, altitude: 2.15 }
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
    if (!this.globe) return;
    const palette = this.palettes[theme] || this.palettes.light;
    this.applyOceanMaterial();
    this.globe
      .atmosphereColor(palette.atmosphere)
      .polygonCapColor((d) => (d === this.hoveredCountry ? palette.landHover : palette.land))
      .polygonSideColor(() => palette.landSide)
      .polygonStrokeColor(() => palette.stroke)
      .arcColor((d) => (d.kind === 'flight' ? palette.arcFlight : palette.arcRail));
  }

  bindResize() {
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(() => {
        if (!this.globe || !this.container) return;
        const w = this.container.clientWidth;
        const h = this.container.clientHeight;
        if (w > 0 && h > 0) {
          this.globe.width(w).height(h);
        }
      });
      observer.observe(this.container);
    } else {
      window.addEventListener('resize', () => {
        if (!this.globe || !this.container) return;
        this.globe.width(this.container.clientWidth).height(this.container.clientHeight);
      });
    }
  }
}

window.LancitoGlobe = LancitoGlobe;
