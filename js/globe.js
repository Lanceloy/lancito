/**
 * Lancito 3D Vintage Editorial Globe Engine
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
    this.activeCityId = null;
    this.hoveredCountry = null;
    this.theme = document.documentElement.getAttribute('data-theme') || 'light';
    this.isAutoRotating = true;

    this.palettes = {
      light: {
        ocean: '#D4DAD7',
        oceanEmissive: '#9CA6A1',
        land: '#E6DEC9',
        landHover: '#DDD0B5',
        landSide: '#CFC3AB',
        stroke: '#B9AC93',
        atmosphere: '#DFD4BF'
      },
      dark: {
        ocean: '#1C2225',
        oceanEmissive: '#101417',
        land: '#312A24',
        landHover: '#41372F',
        landSide: '#241E1A',
        stroke: '#4B4138',
        atmosphere: '#4A3C2E'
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

    const width = this.container.clientWidth || 560;
    const height = this.container.clientHeight || 520;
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
    this.loadWorldGeometry();
    this.renderCities(this.cities);
    this.focusRegion('europe', 0);
    this.bindResize();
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
    controls.dampingFactor = 0.08;
    controls.minDistance = 125;
    controls.maxDistance = 440;

    controls.addEventListener('change', () => {
      const pov = this.globe.pointOfView();
      if (pov && this.coordsHud && Number.isFinite(pov.lat) && Number.isFinite(pov.lng)) {
        const latDir = pov.lat >= 0 ? 'N' : 'S';
        const lngDir = pov.lng >= 0 ? 'E' : 'W';
        this.coordsHud.textContent = `${Math.abs(pov.lat).toFixed(2)}° ${latDir}, ${Math.abs(pov.lng).toFixed(2)}° ${lngDir}`;
      }
    });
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
      .htmlAltitude(0.025)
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
  }

  selectCity(city, flyDuration = 1050) {
    if (!city) return;
    this.activeCityId = city.id;
    this.updateActivePinStyles();
    this.setAutoRotate(false, true);

    if (this.globe) {
      this.globe.pointOfView({ lat: city.lat, lng: city.lng, altitude: 0.55 }, flyDuration);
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

  focusRegion(region, duration = 1100) {
    if (!this.globe) return;
    const views = {
      europe: { lat: 47.2, lng: 9.2, altitude: 1.05 },
      asia: { lat: 31.23, lng: 121.47, altitude: 1.15 },
      world: { lat: 35.0, lng: 45.0, altitude: 2.15 }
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
      .polygonStrokeColor(() => palette.stroke);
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
