/**
 * Lancito Visual Contact Sheet Engine (v1.3)
 * Per-city 35mm Vintage Film Strip & Polaroid Photo Wall with Automatic EXIF Reading (exifr)
 */
class LancitoContactSheet {
  constructor(options = {}) {
    this.getCities = options.getCities || (() => []);
    this.getLang = options.getLang || (() => 'zh');
    this.onOpenLightboxRoll = options.onOpenLightboxRoll || (() => {});
    this.onRequestAddPhoto = options.onRequestAddPhoto || (() => {});

    this.modal = document.getElementById('contact-sheet-modal');
    this.bodyEl = document.getElementById('cs-body');
    this.headerEl = document.getElementById('cs-roll-header');
    this.gridEl = document.getElementById('cs-grid');
    this.citySelect = document.getElementById('cs-city-select');

    this.styleStorageKey = 'lancito_cs_style';
    this.displayStyle = localStorage.getItem(this.styleStorageKey) || 'film'; // 'film' | 'polaroid'
    this.currentCityId = null;
    this.exifCache = new Map();

    this.bindEvents();
    this.syncStyleButtons();
  }

  bindEvents() {
    const closeBtn = document.getElementById('cs-close');
    if (closeBtn) closeBtn.addEventListener('click', () => this.close());

    if (this.modal) {
      this.modal.addEventListener('click', (e) => {
        if (e.target.id === 'contact-sheet-modal') this.close();
      });
    }

    if (this.citySelect) {
      this.citySelect.addEventListener('change', (e) => {
        this.open(e.target.value);
      });
    }

    document.querySelectorAll('[data-cs-style]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.setStyle(btn.dataset.csStyle);
      });
    });

    const addBtn = document.getElementById('cs-add-photo-btn');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        const targetId = this.currentCityId;
        this.close();
        this.onRequestAddPhoto(targetId);
      });
    }
  }

  // ---------- EXIF Parsing & Formatting Utilities ----------
  static formatShutter(exposureTime) {
    if (!exposureTime || !Number.isFinite(exposureTime)) return '';
    if (exposureTime >= 1) {
      return `${Number(exposureTime.toFixed(1))}s`;
    }
    const denom = Math.round(1 / exposureTime);
    return denom > 0 ? `1/${denom}s` : '';
  }

  static formatCamera(make, model) {
    const m1 = (make || '').trim();
    const m2 = (model || '').trim();
    if (!m1 && !m2) return '';
    if (!m1) return m2;
    if (!m2) return m1;
    if (m2.toLowerCase().startsWith(m1.toLowerCase())) return m2;
    return `${m1} ${m2}`;
  }

  static formatDate(dt) {
    if (!dt) return '';
    if (dt instanceof Date && !Number.isNaN(dt.getTime())) {
      return dt.toISOString().slice(0, 10);
    }
    const str = String(dt);
    const match = str.match(/(\d{4})[:-](\d{2})[:-](\d{2})/);
    return match ? `${match[1]}-${match[2]}-${match[3]}` : '';
  }

  static normalizeExif(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const focalVal = raw.FocalLengthIn35mmFormat || raw.FocalLength;
    const focal = focalVal && Number.isFinite(Number(focalVal)) ? `${Math.round(Number(focalVal))}mm` : '';
    const aperture = raw.FNumber && Number.isFinite(Number(raw.FNumber))
      ? `f/${Number(raw.FNumber.toFixed(1)).toString().replace(/\.0$/, '')}`
      : '';
    const shutter = LancitoContactSheet.formatShutter(Number(raw.ExposureTime));
    const iso = raw.ISO ? `ISO ${raw.ISO}` : '';
    const camera = LancitoContactSheet.formatCamera(raw.Make, raw.Model);
    const date = LancitoContactSheet.formatDate(raw.DateTimeOriginal || raw.CreateDate);

    if (!focal && !aperture && !shutter && !iso && !camera) return null;
    return { camera, focal, aperture, shutter, iso, date, autoParsed: true };
  }

  async extractExifFromFile(file) {
    if (!file || typeof window.exifr === 'undefined') return null;
    let normalized = null;
    let gps = null;

    try {
      const raw = await window.exifr.parse(file, {
        pick: ['Make', 'Model', 'FocalLength', 'FocalLengthIn35mmFormat', 'FNumber', 'ExposureTime', 'ISO', 'DateTimeOriginal', 'CreateDate']
      });
      normalized = LancitoContactSheet.normalizeExif(raw);
    } catch (err) {
      console.warn('EXIF camera parse skipped:', err);
    }

    try {
      if (typeof window.exifr.gps === 'function') {
        const g = await window.exifr.gps(file);
        if (g && Number.isFinite(g.latitude) && Number.isFinite(g.longitude)) {
          if (!(Math.abs(g.latitude) < 0.0001 && Math.abs(g.longitude) < 0.0001)) {
            gps = { lat: Number(g.latitude), lng: Number(g.longitude) };
          }
        }
      }
    } catch (_) {
      // Many photos do not embed GPS; ignore silently
    }

    if (!normalized && !gps) return null;
    return {
      ...(normalized || { autoParsed: true }),
      gps
    };
  }

  async extractExifFromUrl(url) {
    if (!url || typeof window.exifr === 'undefined') return null;
    if (this.exifCache.has(url)) return this.exifCache.get(url);

    try {
      const raw = await window.exifr.parse(url, {
        pick: ['Make', 'Model', 'FocalLength', 'FocalLengthIn35mmFormat', 'FNumber', 'ExposureTime', 'ISO', 'DateTimeOriginal', 'CreateDate']
      });
      const parsed = LancitoContactSheet.normalizeExif(raw);
      this.exifCache.set(url, parsed);
      return parsed;
    } catch (_) {
      this.exifCache.set(url, null);
      return null;
    }
  }

  // ---------- Helpers ----------
  localize(obj, fallback = '') {
    if (!obj) return fallback;
    if (typeof obj === 'string') return obj;
    const lang = this.getLang();
    return obj[lang] || obj.zh || obj.en || fallback;
  }

  escapeHtml(str = '') {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  formatCoords(lat, lng) {
    const latDir = lat >= 0 ? 'N' : 'S';
    const lngDir = lng >= 0 ? 'E' : 'W';
    return `${Math.abs(lat).toFixed(2)}° ${latDir}, ${Math.abs(lng).toFixed(2)}° ${lngDir}`;
  }

  getPhotosForCity(city) {
    if (!city) return [];
    if (Array.isArray(city.photos) && city.photos.length > 0) {
      return city.photos;
    }

    // Backwards-compatible fallback: derive preview frames from existing entry covers if city.photos isn't populated yet
    const derived = [];
    const seen = new Set();
    if (Array.isArray(city.entries)) {
      city.entries.forEach((entry, idx) => {
        if (entry.cover && !seen.has(entry.cover)) {
          seen.add(entry.cover);
          derived.push({
            id: `derived-${city.id}-${idx}`,
            src: entry.cover,
            caption: entry.title,
            date: entry.date || '',
            film: 'Kodak Portra 400',
            exif: {}
          });
        }
      });
    }
    if (city.cover && !seen.has(city.cover)) {
      derived.push({
        id: `derived-${city.id}-cover`,
        src: city.cover,
        caption: city.name,
        date: '',
        film: 'Kodak Portra 400',
        exif: {}
      });
    }
    return derived;
  }

  getPhotoCount(city) {
    return this.getPhotosForCity(city).length;
  }

  buildExifPillsHtml(exif, film) {
    const pills = [];
    if (exif && exif.focal) {
      pills.push(`<span class="exif-pill is-optics">${this.escapeHtml(exif.focal)}</span>`);
    }
    if (exif && exif.aperture) {
      pills.push(`<span class="exif-pill is-optics">${this.escapeHtml(exif.aperture)}</span>`);
    }
    if (exif && exif.shutter) {
      pills.push(`<span class="exif-pill">${this.escapeHtml(exif.shutter)}</span>`);
    }
    if (exif && exif.iso) {
      pills.push(`<span class="exif-pill">${this.escapeHtml(exif.iso)}</span>`);
    }
    if (exif && exif.camera) {
      pills.push(`<span class="exif-pill">${this.escapeHtml(exif.camera)}</span>`);
    }
    if (film) {
      pills.push(`<span class="exif-pill">${this.escapeHtml(film)}</span>`);
    }
    if (exif && exif.autoParsed) {
      pills.push(`<span class="exif-pill is-auto">EXIF ✓</span>`);
    }
    return pills.join('');
  }

  // ---------- Modal Control & Rendering ----------
  populateCitySelect() {
    if (!this.citySelect) return;
    const cities = this.getCities();
    this.citySelect.innerHTML = cities
      .map((c) => {
        const count = this.getPhotoCount(c);
        const suffix = count > 0 ? ` (${count})` : '';
        return `<option value="${this.escapeHtml(c.id)}">${this.escapeHtml(this.localize(c.name))}${suffix}</option>`;
      })
      .join('');
    if (this.currentCityId) {
      this.citySelect.value = this.currentCityId;
    }
  }

  setStyle(style) {
    this.displayStyle = style === 'polaroid' ? 'polaroid' : 'film';
    localStorage.setItem(this.styleStorageKey, this.displayStyle);
    this.syncStyleButtons();
    if (this.isOpen() && this.currentCityId) {
      this.renderCurrentRoll();
    }
  }

  syncStyleButtons() {
    document.querySelectorAll('[data-cs-style]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.csStyle === this.displayStyle);
    });
    if (this.bodyEl) {
      this.bodyEl.classList.toggle('theme-darkroom', this.displayStyle === 'film');
      this.bodyEl.classList.toggle('theme-polaroid', this.displayStyle === 'polaroid');
    }
    if (this.gridEl) {
      this.gridEl.classList.toggle('mode-film', this.displayStyle === 'film');
      this.gridEl.classList.toggle('mode-polaroid', this.displayStyle === 'polaroid');
    }
  }

  isOpen() {
    return Boolean(this.modal && this.modal.classList.contains('is-open'));
  }

  open(cityId = null) {
    const cities = this.getCities();
    if (!cities.length || !this.modal) return;

    let targetCity = cityId ? cities.find((c) => c.id === cityId) : null;
    if (!targetCity) {
      // Pick first city that has photos, or first city overall
      targetCity = cities.find((c) => this.getPhotoCount(c) > 0) || cities[0];
    }

    this.currentCityId = targetCity.id;
    this.populateCitySelect();
    this.syncStyleButtons();
    this.renderCurrentRoll();

    this.modal.classList.add('is-open');
    this.modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (this.bodyEl) this.bodyEl.scrollTop = 0;
  }

  close() {
    if (!this.modal) return;
    this.modal.classList.remove('is-open');
    this.modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  refresh() {
    if (this.isOpen() && this.currentCityId) {
      this.populateCitySelect();
      this.renderCurrentRoll();
    }
  }

  renderCurrentRoll() {
    const cities = this.getCities();
    const cityIndex = cities.findIndex((c) => c.id === this.currentCityId);
    const city = cities[cityIndex];
    if (!city || !this.headerEl || !this.gridEl) return;

    const lang = this.getLang();
    const photos = this.getPhotosForCity(city);
    const rollNum = String(cityIndex + 1).padStart(2, '0');
    const cityLabel = this.localize(city.name);
    const countryLabel = this.localize(city.country);

    this.headerEl.innerHTML = `
      <div>
        <div class="cs-roll-kicker">
          <span>ROLL № ${rollNum}</span>
          <span>·</span>
          <span>${this.escapeHtml(countryLabel)}</span>
          <span>·</span>
          <span>${this.formatCoords(city.lat, city.lng)}</span>
        </div>
        <h2 class="cs-roll-title">${this.escapeHtml(cityLabel)} — ${lang === 'zh' ? '胶片写真接触表' : 'Visual Contact Sheet'}</h2>
        <p class="cs-roll-sub">${this.escapeHtml(this.localize(city.tagline))}</p>
      </div>
      <div class="cs-roll-badges">
        <span class="cs-spec-badge is-amber">${photos.length} ${lang === 'zh' ? '帧底片' : (photos.length === 1 ? 'FRAME' : 'FRAMES')}</span>
        <span class="cs-spec-badge">EXIF AUTO-READ</span>
      </div>
    `;

    if (!photos.length) {
      this.gridEl.innerHTML = `
        <div class="cs-empty-state">
          <div class="cs-empty-icon">🎞</div>
          <h3 class="cs-empty-title">${lang === 'zh' ? `${this.escapeHtml(cityLabel)}的胶卷尚待显影` : `Film Roll for ${this.escapeHtml(cityLabel)} Is Unexposed`}</h3>
          <p class="cs-empty-desc">
            ${
              lang === 'zh'
                ? '点击下方按钮直接拖入你的实拍原图，系统会自动读取照片中的焦段、光圈、快门与 ISO，并套上复古底片或拍立得相纸边框。'
                : 'Drop your original travel photographs via Studio to automatically extract focal length, aperture, shutter speed, and ISO onto this contact sheet.'
            }
          </p>
          <button type="button" class="primary-btn" id="cs-empty-add-btn">
            ${lang === 'zh' ? `+ 为${this.escapeHtml(cityLabel)}冲印第一张照片` : `+ Add First Frame for ${this.escapeHtml(cityLabel)}`}
          </button>
        </div>
      `;
      const emptyBtn = document.getElementById('cs-empty-add-btn');
      if (emptyBtn) {
        emptyBtn.addEventListener('click', () => {
          this.close();
          this.onRequestAddPhoto(city.id);
        });
      }
      return;
    }

    const tilts = [-1.35, 1.1, -0.75, 1.45, -1.1, 0.85];
    const sprocketsHtml = `<div class="film-sprockets" aria-hidden="true"><div class="film-sprocket-holes">${'<span></span>'.repeat(11)}</div></div>`;

    this.gridEl.innerHTML = photos
      .map((photo, idx) => {
        const frameCode = `${String(idx + 1).padStart(2, '0')}A`;
        const src = photo.previewDataUrl || photo.src;
        const caption = this.localize(photo.caption, cityLabel);
        const filmName = photo.film || 'LANCITO 400';
        const exifHtml = this.buildExifPillsHtml(photo.exif, filmName);
        const slotId = `exif-slot-${city.id}-${idx}`;

        if (this.displayStyle === 'polaroid') {
          const tilt = tilts[idx % tilts.length];
          return `
            <article class="polaroid-card" style="--tilt: ${tilt}deg" data-frame-index="${idx}" tabindex="0">
              <span class="polaroid-tape" aria-hidden="true"></span>
              <div class="polaroid-photo-box img-skeleton-wrap">
                <img class="img-progressive" src="${this.escapeHtml(src)}" alt="${this.escapeHtml(caption)}" loading="lazy" decoding="async" />
                <span class="polaroid-frame-stamp">${frameCode}</span>
              </div>
              <div class="polaroid-chin">
                <p class="polaroid-caption">${this.escapeHtml(caption)}</p>
                <div class="exif-strip" id="${this.escapeHtml(slotId)}">${exifHtml}</div>
                <div class="polaroid-sub">
                  <span>${this.escapeHtml(this.localize(photo.location, cityLabel))}</span>
                  <span>${this.escapeHtml(photo.date || '')}</span>
                </div>
              </div>
            </article>
          `;
        }

        // Default: 35mm Vintage Film Strip Frame
        return `
          <article class="film-frame" data-frame-index="${idx}" tabindex="0">
            ${sprocketsHtml}
            <div class="film-edge-strip">
              <span>${this.escapeHtml(filmName)}</span>
              <span>▸ ${frameCode}</span>
            </div>
            <div class="film-photo-box img-skeleton-wrap">
              <img class="img-progressive" src="${this.escapeHtml(src)}" alt="${this.escapeHtml(caption)}" loading="lazy" decoding="async" />
            </div>
            <div class="film-edge-strip">
              <span>LANCITO ARCHIVE</span>
              <span>${this.escapeHtml(photo.date || city.name.en.toUpperCase())}</span>
            </div>
            <div class="film-meta-panel">
              <div class="film-caption-row">
                <p class="film-caption">${this.escapeHtml(caption)}</p>
                <span class="film-date">${this.escapeHtml(this.localize(photo.location, ''))}</span>
              </div>
              <div class="exif-strip" id="${this.escapeHtml(slotId)}">${exifHtml}</div>
            </div>
            ${sprocketsHtml}
          </article>
        `;
      })
      .join('');

    // Bind frame clicks to Enhanced Roll Lightbox
    const rollItems = photos.map((p, idx) => ({
      src: p.previewDataUrl || p.src,
      caption: this.localize(p.caption, cityLabel),
      date: p.date || '',
      film: p.film || 'LANCITO 400',
      exif: p.exif || {},
      frameCode: `${String(idx + 1).padStart(2, '0')}A`
    }));

    this.gridEl.querySelectorAll('[data-frame-index]').forEach((card) => {
      const openFrame = () => {
        const index = parseInt(card.dataset.frameIndex, 10) || 0;
        this.onOpenLightboxRoll(rollItems, index);
      };
      card.addEventListener('click', openFrame);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openFrame();
        }
      });
    });

    // Smooth progressive fade-in + skeleton release for every loaded frame
    this.gridEl.querySelectorAll('img.img-progressive').forEach((img, idx) => {
      const wrap = img.closest('.img-skeleton-wrap');
      const reveal = () => {
        img.classList.add('is-loaded');
        if (wrap) wrap.classList.add('is-loaded');
      };
      img.style.transitionDelay = `${Math.min(idx, 8) * 35}ms`;
      if (img.complete && img.naturalWidth > 0) {
        requestAnimationFrame(reveal);
      } else {
        img.addEventListener('load', reveal, { once: true });
        img.addEventListener('error', reveal, { once: true });
      }
    });

    // Trigger background auto-EXIF scan for any photo missing focal length or aperture
    this.hydrateMissingExif(city.id, photos, rollItems);
  }

  async hydrateMissingExif(cityId, photos, rollItems) {
    for (let idx = 0; idx < photos.length; idx++) {
      const photo = photos[idx];
      const existing = photo.exif || {};
      const hasCoreOptics = Boolean(existing.focal && existing.aperture);
      if (hasCoreOptics) continue;

      const sourceUrl = photo.previewDataUrl || photo.src;
      const parsed = await this.extractExifFromUrl(sourceUrl);
      if (!parsed) continue;

      // Merge auto-parsed EXIF without overwriting user-specified fields
      const merged = {
        camera: existing.camera || parsed.camera,
        focal: existing.focal || parsed.focal,
        aperture: existing.aperture || parsed.aperture,
        shutter: existing.shutter || parsed.shutter,
        iso: existing.iso || parsed.iso,
        autoParsed: true
      };

      photo.exif = merged;
      if (rollItems[idx]) rollItems[idx].exif = merged;

      // Update live DOM slot if user is still viewing this city
      if (this.currentCityId === cityId) {
        const slot = document.getElementById(`exif-slot-${cityId}-${idx}`);
        if (slot) {
          slot.innerHTML = this.buildExifPillsHtml(merged, photo.film || 'LANCITO 400');
        }
      }
    }
  }
}

window.LancitoContactSheet = LancitoContactSheet;
