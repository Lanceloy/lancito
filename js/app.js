/**
 * Lancito Travelogue — Core Application Logic (v1.3 Contact Sheet + Auto-EXIF Studio)
 */
(() => {
  const STORAGE_KEYS = {
    lang: 'lancito_lang',
    theme: 'lancito_theme',
    routes: 'lancito_show_routes',
    drafts: 'lancito_local_travels_draft_v1'
  };

  const I18N = {
    zh: {
      brandIssue: 'ATLAS · VOL. I',
      navGlobe: '地球仪',
      navJournal: '游记目录',
      navFootprints: '城市档案',
      navContactSheet: '胶片照片墙',
      btnStudio: '记录更新',
      heroEyebrow: 'A LIVING GEOGRAPHY OF MEMORY',
      heroTitle: '把走过的经纬，<br />装订成一册<br /><em>不会褪色的纸页</em>。',
      heroSubtitle: '拖动或缩放右侧的立体地球仪，点击任意亮起的城市坐标。赤陶红锚点已收录完整游记，黄铜环则珍藏着等待续写的足迹。',
      statCities: '点亮城市',
      statCountries: '跨越国家',
      statEntries: '收录篇目',
      legendPublished: '已写游记（点击阅读）',
      legendFootprint: '已去足迹（待补长文）',
      legendRoutes: '欧亚复古航线',
      quickFocus: '快捷视角：',
      focusEurope: '欧洲星群',
      focusAsia: '东亚 · 上海',
      focusWorld: '全景视角',
      btnRoutesHide: '隐藏航线',
      btnRoutesShow: '显示航线',
      btnRotatePause: '暂停自转',
      btnRotatePlay: '开启自转',
      globeLoading: '正在绘制复古地球仪...',
      railLabel: '快速定位坐标 · QUICK PIN LOCATOR',
      railHint: '点击任意城市，地球将自动飞跃聚焦',
      journalHeading: '旅途手记目录',
      filterAll: '全部篇目',
      filterEurope: '欧洲',
      filterAsia: '亚洲',
      footprintsHeading: '全部足迹档案库',
      searchPlaceholder: '搜索城市或国家...',
      statusAll: '全部',
      statusPublished: '已成文',
      statusFootprint: '待续写',
      footerNote: '一部持续生长的个人旅行杂志与地理记忆库。每一次重返，都会留下新的页码。',
      backToTop: '返回地球仪 ↑',
      readerBack: '返回地球仪',
      locateOnGlobe: '在地球上定位',
      readStory: '阅读完整游记 →',
      badgePublished: '已收录游记',
      badgeFootprint: '记忆足迹',
      timelineHeader: '城市记忆时间轴',
      updatesCount: (n) => `共 ${n} 条记录`,
      footprintEmpty: '这座城市的坐标已点亮，长文游记正在笔记本里沉淀中。你随时可以通过「记录更新」为它写下第一篇故事。',
      appendUpdateBtn: '+ 为此城追加新记录',
      drawerOpenGallery: '打开城市胶片照片墙',
      framesCount: (n) => `${n} 帧`,
      csBack: '返回',
      csModeFilm: '35mm 底片',
      csModePolaroid: '拍立得照片墙',
      csAddPhoto: '冲印照片',
      studioTitle: '足迹与游记更新工坊',
      studioIntro: '在这里可以给已去过的城市<strong>追加新的时间轴记录</strong>、<strong>点亮一座新城市</strong>，或直接拖入实拍原图<strong>冲印胶片照片</strong>（自动读取 EXIF 焦段与光圈）。实时预览满意后，下载最新 JSON 提交到 GitHub 即可永久发布。',
      studioModeUpdate: '给已有城市追加更新',
      studioModeNew: '点亮一座新城市',
      studioModePhoto: '冲印胶片照片',
      fieldSelectCity: '选择要更新的城市',
      fieldCityZh: '城市中文名 *',
      fieldCityEn: '城市英文名 *',
      fieldCountryZh: '国家中文 *',
      fieldCountryEn: '国家英文 *',
      fieldLat: '纬度 Latitude *',
      fieldLng: '经度 Longitude *',
      fieldRegion: '所属大洲',
      fieldTaglineZh: '城市一句话印象（中）',
      fieldPhotoCity: '选择照片归属城市',
      fieldPhotoDrop: '拖入或选择本地实拍原图（自动读取 EXIF 焦段 / 光圈 / 快门 / ISO）',
      dropzoneHint: '点击选择照片或直接拖拽至此 · 自动解析原图 EXIF 参数',
      fieldPhotoSrc: '图片路径或外链 URL *（本地照片请放入仓库 assets/images/ 目录）',
      fieldPhotoCaptionZh: '照片图注（中文）',
      fieldPhotoCaptionEn: 'Caption (English)',
      fieldPhotoDate: '拍摄日期',
      fieldPhotoFilm: '胶片型号 / 色彩风格',
      fieldPhotoCamera: '相机型号（自动读取或手动填）',
      fieldPhotoFocal: '焦段 Focal Length',
      fieldPhotoAperture: '光圈 Aperture',
      fieldPhotoShutter: '快门 / ISO',
      fieldEntrySection: '新增一条旅途记录 / 游记（可选：若新城市暂不写长文，可留空正文）',
      fieldDate: '到访日期',
      fieldCover: '封面图链接（可选）',
      fieldTitleZh: '游记标题（中文）',
      fieldTitleEn: '游记标题（英文）',
      fieldExcerptZh: '简短导语 / 防忘碎碎念（中文）',
      fieldExcerptEn: 'Short Excerpt (English)',
      fieldMarkdown: '游记正文（支持 Markdown 语法，留空则仅作为轻足迹更新）',
      studioPreviewBtn: '实时应用并预览',
      studioDownloadJson: '下载最新 travels.json',
      studioDownloadMd: '下载本次 .md 文件',
      studioResetDrafts: '清除本地预览草稿',
      langFallbackNotice: '提示：该篇游记当前提供原文版本，双语译文持续补充中。',
      sameCitySeries: '同城更多更新记录',
      noResults: '暂无符合条件的记录。',
      fileProtocolWarn: '检测到当前通过本地 file:// 直接打开，浏览器会拦截 Markdown 读取。请上传至 GitHub Pages 后即可完整浏览正文。'
    },
    en: {
      brandIssue: 'ATLAS · VOL. I',
      navGlobe: 'Globe',
      navJournal: 'Journal',
      navFootprints: 'Gazetteer',
      navContactSheet: 'Contact Sheet',
      btnStudio: 'Log Update',
      heroEyebrow: 'A LIVING GEOGRAPHY OF MEMORY',
      heroTitle: 'Coordinates walked,<br />bound into pages<br /><em>that never fade</em>.',
      heroSubtitle: 'Drag or zoom the 3D globe and click any lit city. Terracotta pins hold full editorial dispatches; brass rings preserve footprints awaiting their chapters.',
      statCities: 'Cities Lit',
      statCountries: 'Countries',
      statEntries: 'Dispatches',
      legendPublished: 'Published Story (Click to Read)',
      legendFootprint: 'Visited Footprint (Story Pending)',
      legendRoutes: 'Brass Route Arcs',
      quickFocus: 'Quick View:',
      focusEurope: 'Europe Cluster',
      focusAsia: 'East Asia · Shanghai',
      focusWorld: 'World View',
      btnRoutesHide: 'Hide Routes',
      btnRoutesShow: 'Show Routes',
      btnRotatePause: 'Pause Spin',
      btnRotatePlay: 'Resume Spin',
      globeLoading: 'Drafting vintage globe...',
      railLabel: 'QUICK PIN LOCATOR',
      railHint: 'Click any city to glide the globe directly to its coordinates',
      journalHeading: 'Editorial Dispatches',
      filterAll: 'All Stories',
      filterEurope: 'Europe',
      filterAsia: 'Asia',
      footprintsHeading: 'The Complete Gazetteer',
      searchPlaceholder: 'Search city or country...',
      statusAll: 'All',
      statusPublished: 'Published',
      statusFootprint: 'Footprint',
      footerNote: 'An ever-growing personal travel magazine and memory atlas. Every return adds a new page.',
      backToTop: 'Back to Globe ↑',
      readerBack: 'Back to Globe',
      locateOnGlobe: 'Locate on Globe',
      readStory: 'Read Dispatch →',
      badgePublished: 'Published',
      badgeFootprint: 'Footprint',
      timelineHeader: 'City Memory Timeline',
      updatesCount: (n) => `${n} ${n === 1 ? 'Entry' : 'Entries'}`,
      footprintEmpty: 'This coordinate is lit on the globe while its full story simmers in the notebook. Use "Log Update" anytime to add its first chapter.',
      appendUpdateBtn: '+ Append Update to City',
      drawerOpenGallery: 'Open Visual Contact Sheet',
      framesCount: (n) => `${n} ${n === 1 ? 'Frame' : 'Frames'}`,
      csBack: 'Close',
      csModeFilm: '35mm Film',
      csModePolaroid: 'Polaroid Wall',
      csAddPhoto: 'Add Photo',
      studioTitle: 'Memory & Film Publishing Studio',
      studioIntro: 'Append a <strong>new dated chapter</strong>, <strong>pin a new city</strong>, or drop raw travel photos to <strong>develop onto the Contact Sheet</strong> with automatic EXIF focal length &amp; aperture reading. Preview live, then export your updated JSON for GitHub.',
      studioModeUpdate: 'Update City',
      studioModeNew: 'New City',
      studioModePhoto: 'Add Film Photo',
      fieldSelectCity: 'Select City to Update',
      fieldCityZh: 'City Name (ZH) *',
      fieldCityEn: 'City Name (EN) *',
      fieldCountryZh: 'Country (ZH) *',
      fieldCountryEn: 'Country (EN) *',
      fieldLat: 'Latitude *',
      fieldLng: 'Longitude *',
      fieldRegion: 'Region',
      fieldTaglineZh: 'One-line Impression (ZH)',
      fieldPhotoCity: 'Destination City',
      fieldPhotoDrop: 'Drop or pick an original photo (Auto-reads EXIF focal length, aperture, shutter & ISO)',
      dropzoneHint: 'Click or drag a photo here · Automatic local EXIF extraction',
      fieldPhotoSrc: 'Image Path or URL * (Place local files in assets/images/)',
      fieldPhotoCaptionZh: 'Photo Caption (ZH)',
      fieldPhotoCaptionEn: 'Caption (English)',
      fieldPhotoDate: 'Capture Date',
      fieldPhotoFilm: 'Film Stock / Color Profile',
      fieldPhotoCamera: 'Camera Model (Auto-filled or manual)',
      fieldPhotoFocal: 'Focal Length',
      fieldPhotoAperture: 'Aperture',
      fieldPhotoShutter: 'Shutter / ISO',
      fieldEntrySection: 'Add a Journey Update / Essay (Optional for footprint-only pins)',
      fieldDate: 'Visit Date',
      fieldCover: 'Cover Image URL (Optional)',
      fieldTitleZh: 'Story Title (ZH)',
      fieldTitleEn: 'Story Title (EN)',
      fieldExcerptZh: 'Short Excerpt (ZH)',
      fieldExcerptEn: 'Short Excerpt (EN)',
      fieldMarkdown: 'Essay Body (Markdown supported; leave blank for a brief timeline note)',
      studioPreviewBtn: 'Apply & Preview Live',
      studioDownloadJson: 'Download Updated travels.json',
      studioDownloadMd: 'Download .md File',
      studioResetDrafts: 'Reset Local Drafts',
      langFallbackNotice: 'Note: Displaying available original edition while bilingual translation is in progress.',
      sameCitySeries: 'More Updates From This City',
      noResults: 'No matching entries found.',
      fileProtocolWarn: 'Local file:// mode detected. Browsers block fetch() for local Markdown files—publish on GitHub Pages to read full articles.'
    }
  };

  const savedRoutesPref = localStorage.getItem(STORAGE_KEYS.routes);

  const state = {
    lang: localStorage.getItem(STORAGE_KEYS.lang) || 'zh',
    theme: localStorage.getItem(STORAGE_KEYS.theme) || 'light',
    showRoutes: savedRoutesPref === null ? true : savedRoutesPref === 'true',
    cities: [],
    selectedCityId: null,
    activeReaderContext: null,
    journalFilter: 'all',
    gazetteerStatus: 'all',
    gazetteerSearch: '',
    studioMode: 'update',
    lastGeneratedMd: null,
    pendingPhotoPreviewUrl: null,
    lightboxRoll: [],
    lightboxIndex: 0
  };

  let globeEngine = null;
  let contactSheet = null;

  const t = (key, arg) => {
    const dict = I18N[state.lang] || I18N.zh;
    const val = dict[key];
    return typeof val === 'function' ? val(arg) : (val || key);
  };

  const localize = (obj, fallback = '') => {
    if (!obj) return fallback;
    if (typeof obj === 'string') return obj;
    return obj[state.lang] || obj.zh || obj.en || fallback;
  };

  const escapeHtml = (str = '') =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const isCityPublished = (city) => {
    if (!city || !Array.isArray(city.entries)) return false;
    return city.entries.some((entry) => Boolean(entry.markdown || entry.inlineMarkdown));
  };

  const formatCoords = (lat, lng) => {
    const latDir = lat >= 0 ? 'N' : 'S';
    const lngDir = lng >= 0 ? 'E' : 'W';
    return `${Math.abs(lat).toFixed(2)}° ${latDir}, ${Math.abs(lng).toFixed(2)}° ${lngDir}`;
  };

  const buildFallbackCover = (label) =>
    `<div class="cover-fallback">${escapeHtml(label)}</div>`;

  function attachImageFallbacks(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll('img[data-fallback-label]').forEach((img) => {
      img.addEventListener('error', () => {
        const label = img.getAttribute('data-fallback-label') || 'Lancito';
        if (img.parentElement) {
          img.parentElement.innerHTML = buildFallbackCover(label);
        }
      });
    });
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
    const icon = document.getElementById('theme-icon');
    if (icon) icon.textContent = theme === 'light' ? '☽' : '☀';
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'light' ? '#F7F3EB' : '#171411');
    if (globeEngine) globeEngine.setTheme(theme);
  }

  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    localStorage.setItem(STORAGE_KEYS.lang, lang);

    const langLabel = document.getElementById('lang-label');
    if (langLabel) langLabel.textContent = lang === 'zh' ? 'EN' : '中';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key === 'heroTitle' || key === 'studioIntro') {
        el.innerHTML = t(key);
      } else {
        el.textContent = t(key);
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });

    updateRotateButtonLabel();
    updateRoutesButtonState();
    renderStats();
    renderCityRail();
    renderJournalGrid();
    renderGazetteer();
    populateStudioCitySelect();
    if (globeEngine) globeEngine.refreshLabels();
    if (contactSheet) contactSheet.refresh();

    if (state.selectedCityId) {
      const city = state.cities.find((c) => c.id === state.selectedCityId);
      if (city) renderCityDrawer(city);
    }

    if (state.activeReaderContext) {
      openReader(state.activeReaderContext.cityId, state.activeReaderContext.entryId, false);
    }
  }

  function updateRotateButtonLabel() {
    const btn = document.getElementById('btn-toggle-rotate');
    if (!btn || !globeEngine) return;
    btn.textContent = globeEngine.isAutoRotating ? t('btnRotatePause') : t('btnRotatePlay');
  }

  function updateRoutesButtonState() {
    const btn = document.getElementById('btn-toggle-routes');
    if (!btn) return;
    btn.textContent = state.showRoutes ? t('btnRoutesHide') : t('btnRoutesShow');
    btn.classList.toggle('is-active', state.showRoutes);
    btn.setAttribute('aria-pressed', String(state.showRoutes));
  }

  async function loadTravelsData() {
    const savedDraft = localStorage.getItem(STORAGE_KEYS.drafts);
    if (savedDraft) {
      try {
        const parsed = JSON.parse(savedDraft);
        if (Array.isArray(parsed) && parsed.length > 0) {
          state.cities = parsed;
          return;
        }
      } catch (_) {
        localStorage.removeItem(STORAGE_KEYS.drafts);
      }
    }

    try {
      const res = await fetch('./data/travels.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      state.cities = Array.isArray(data.cities) ? data.cities : [];
    } catch (err) {
      console.error('Failed to load ./data/travels.json:', err);
      state.cities = [];
    }
  }

  function renderStats() {
    const citiesCount = state.cities.length;
    const countrySet = new Set(state.cities.map((c) => c.country && c.country.en));
    const entriesCount = state.cities.reduce((sum, c) => sum + (Array.isArray(c.entries) ? c.entries.length : 0), 0);

    document.getElementById('stat-cities').textContent = citiesCount;
    document.getElementById('stat-countries').textContent = countrySet.size;
    document.getElementById('stat-entries').textContent = entriesCount;
  }

  function renderCityRail() {
    const rail = document.getElementById('city-rail');
    if (!rail) return;

    const sorted = [...state.cities].sort((a, b) => Number(isCityPublished(b)) - Number(isCityPublished(a)));

    rail.innerHTML = sorted
      .map((city) => {
        const published = isCityPublished(city);
        const active = city.id === state.selectedCityId ? ' is-active' : '';
        return `
          <button type="button" class="rail-pill${active}" data-city-id="${escapeHtml(city.id)}" role="listitem">
            <span class="dot ${published ? 'dot-published' : 'dot-footprint'}"></span>
            <span>${escapeHtml(localize(city.name))}</span>
          </button>
        `;
      })
      .join('');

    rail.querySelectorAll('.rail-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const city = state.cities.find((c) => c.id === btn.dataset.cityId);
        if (city && globeEngine) {
          globeEngine.selectCity(city);
        }
      });
    });
  }

  function renderCityDrawer(city) {
    const drawer = document.getElementById('city-drawer');
    const content = document.getElementById('city-drawer-content');
    if (!drawer || !content || !city) return;

    state.selectedCityId = city.id;
    renderCityRail();

    const published = isCityPublished(city);
    const entries = Array.isArray(city.entries)
      ? [...city.entries].sort((a, b) => (b.date || '').localeCompare(a.date || ''))
      : [];

    const cityLabel = localize(city.name);
    const photoCount = contactSheet ? contactSheet.getPhotoCount(city) : 0;
    const coverUrl = city.cover || (entries[0] && entries[0].cover) || '';
    const coverHtml = coverUrl
      ? `<div class="drawer-cover"><img src="${escapeHtml(coverUrl)}" alt="${escapeHtml(cityLabel)}" data-fallback-label="${escapeHtml(cityLabel)}" /></div>`
      : '';

    const timelineHtml = entries.length
      ? `
        <div class="timeline-heading">
          <span>${t('timelineHeader')}</span>
          <span>${t('updatesCount', entries.length)}</span>
        </div>
        <div class="timeline-list">
          ${entries
            .map((entry) => {
              const hasFullStory = Boolean(entry.markdown || entry.inlineMarkdown);
              return `
                <div class="timeline-card${hasFullStory ? ' is-clickable' : ''}" data-city-id="${escapeHtml(city.id)}" data-entry-id="${escapeHtml(entry.id)}">
                  <div class="timeline-date">${escapeHtml(entry.date || '')}${entry.season ? ' · ' + escapeHtml(localize(entry.season)) : ''}</div>
                  <h4 class="timeline-title">${escapeHtml(localize(entry.title))}</h4>
                  <p class="timeline-excerpt">${escapeHtml(localize(entry.excerpt))}</p>
                  ${hasFullStory ? `<span class="timeline-cta">${t('readStory')}</span>` : ''}
                </div>
              `;
            })
            .join('')}
        </div>
      `
      : `<p class="timeline-excerpt">${t('footprintEmpty')}</p>`;

    content.innerHTML = `
      ${coverHtml}
      <span class="drawer-badge ${published ? 'badge-published' : 'badge-footprint'}">
        ${published ? t('badgePublished') : t('badgeFootprint')}
      </span>
      <h3 class="drawer-city-title">${escapeHtml(cityLabel)}</h3>
      <div class="drawer-city-meta">${escapeHtml(localize(city.country))} · ${formatCoords(city.lat, city.lng)}</div>
      <p class="drawer-tagline">${escapeHtml(localize(city.tagline))}</p>
      <button type="button" class="drawer-film-btn" id="drawer-open-gallery">
        <span class="drawer-film-btn-left">
          <span aria-hidden="true">🎞</span>
          <span>${t('drawerOpenGallery')}</span>
        </span>
        <span class="drawer-film-count">${t('framesCount', photoCount)}</span>
      </button>
      ${timelineHtml}
      <div class="drawer-footer-actions">
        <button type="button" class="text-btn" id="drawer-append-btn">${t('appendUpdateBtn')}</button>
      </div>
    `;

    attachImageFallbacks(content);

    const galleryBtn = document.getElementById('drawer-open-gallery');
    if (galleryBtn && contactSheet) {
      galleryBtn.addEventListener('click', () => contactSheet.open(city.id));
    }

    content.querySelectorAll('.timeline-card.is-clickable').forEach((card) => {
      card.addEventListener('click', () => {
        openReader(card.dataset.cityId, card.dataset.entryId);
      });
    });

    const appendBtn = document.getElementById('drawer-append-btn');
    if (appendBtn) {
      appendBtn.addEventListener('click', () => openStudio('update', city.id));
    }

    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
  }

  function closeCityDrawer() {
    const drawer = document.getElementById('city-drawer');
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    state.selectedCityId = null;
    if (globeEngine) globeEngine.clearSelection();
    renderCityRail();
  }

  function renderJournalGrid() {
    const grid = document.getElementById('journal-grid');
    if (!grid) return;

    const allStories = [];
    state.cities.forEach((city) => {
      if (!Array.isArray(city.entries)) return;
      city.entries.forEach((entry) => {
        if (entry.markdown || entry.inlineMarkdown) {
          allStories.push({ city, entry });
        }
      });
    });

    const filtered = allStories
      .filter(({ city }) => state.journalFilter === 'all' || city.region === state.journalFilter)
      .sort((a, b) => (b.entry.date || '').localeCompare(a.entry.date || ''));

    if (!filtered.length) {
      grid.innerHTML = `<p class="timeline-excerpt">${t('noResults')}</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map(({ city, entry }) => {
        const cover = entry.cover || city.cover || '';
        const cityLabel = localize(city.name);
        return `
          <article class="journal-card">
            <div class="journal-cover" data-open-city="${escapeHtml(city.id)}" data-open-entry="${escapeHtml(entry.id)}">
              ${
                cover
                  ? `<img src="${escapeHtml(cover)}" alt="${escapeHtml(localize(entry.title))}" loading="lazy" data-fallback-label="${escapeHtml(cityLabel)}" />`
                  : buildFallbackCover(cityLabel)
              }
            </div>
            <div class="journal-body">
              <div>
                <div class="journal-meta">
                  <span class="journal-city-tag">${escapeHtml(cityLabel)}</span>
                  <span>·</span>
                  <span>${escapeHtml(entry.date || '')}</span>
                  ${entry.season ? `<span>· ${escapeHtml(localize(entry.season))}</span>` : ''}
                </div>
                <h3 class="journal-title" data-open-city="${escapeHtml(city.id)}" data-open-entry="${escapeHtml(entry.id)}">
                  ${escapeHtml(localize(entry.title))}
                </h3>
                <p class="journal-excerpt">${escapeHtml(localize(entry.excerpt))}</p>
              </div>
              <div class="journal-footer">
                <button type="button" class="text-btn" data-open-city="${escapeHtml(city.id)}" data-open-entry="${escapeHtml(entry.id)}">
                  ${t('readStory')}
                </button>
                <button type="button" class="chip-btn" data-locate-city="${escapeHtml(city.id)}">
                  ${t('locateOnGlobe')}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    attachImageFallbacks(grid);

    grid.querySelectorAll('[data-open-entry]').forEach((el) => {
      el.addEventListener('click', () => openReader(el.dataset.openCity, el.dataset.openEntry));
    });

    grid.querySelectorAll('[data-locate-city]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const city = state.cities.find((c) => c.id === btn.dataset.locateCity);
        if (city && globeEngine) {
          document.getElementById('atlas-hero').scrollIntoView({ behavior: 'smooth' });
          setTimeout(() => globeEngine.selectCity(city), 350);
        }
      });
    });
  }

  function renderGazetteer() {
    const grid = document.getElementById('gazetteer-grid');
    if (!grid) return;

    const query = state.gazetteerSearch.trim().toLowerCase();
    const filtered = state.cities.filter((city) => {
      const published = isCityPublished(city);
      if (state.gazetteerStatus === 'published' && !published) return false;
      if (state.gazetteerStatus === 'footprint' && published) return false;
      if (!query) return true;
      const haystack = [
        city.name.zh,
        city.name.en,
        city.country.zh,
        city.country.en,
        city.tagline && city.tagline.zh,
        city.tagline && city.tagline.en
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });

    if (!filtered.length) {
      grid.innerHTML = `<p class="timeline-excerpt">${t('noResults')}</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map((city) => {
        const published = isCityPublished(city);
        const count = Array.isArray(city.entries) ? city.entries.length : 0;
        const photoCount = contactSheet ? contactSheet.getPhotoCount(city) : 0;
        return `
          <div class="gazetteer-card" data-gazetteer-city="${escapeHtml(city.id)}" tabindex="0" role="button">
            <div>
              <div class="gazetteer-top">
                <div>
                  <h3 class="gazetteer-city">${escapeHtml(localize(city.name))}</h3>
                  <div class="gazetteer-country">${escapeHtml(localize(city.country))}</div>
                </div>
                <span class="drawer-badge ${published ? 'badge-published' : 'badge-footprint'}">
                  ${published ? t('badgePublished') : t('badgeFootprint')}
                </span>
              </div>
              <p class="gazetteer-tagline">${escapeHtml(localize(city.tagline))}</p>
            </div>
            <div class="gazetteer-bottom">
              <span class="gazetteer-coords">${formatCoords(city.lat, city.lng)}</span>
              <div class="gazetteer-bottom-actions">
                <button type="button" class="gazetteer-film-btn${photoCount > 0 ? ' has-photos' : ''}" data-gallery-city="${escapeHtml(city.id)}" title="${t('drawerOpenGallery')}">
                  <span>🎞</span>
                  <span>${photoCount > 0 ? photoCount : '+'}</span>
                </button>
                <span>${count > 0 ? t('updatesCount', count) : '→'}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-gallery-city]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (contactSheet) contactSheet.open(btn.dataset.galleryCity);
      });
    });

    grid.querySelectorAll('.gazetteer-card').forEach((card) => {
      const activate = () => {
        const city = state.cities.find((c) => c.id === card.dataset.gazetteerCity);
        if (city && globeEngine) {
          document.getElementById('atlas-hero').scrollIntoView({ behavior: 'smooth' });
          setTimeout(() => globeEngine.selectCity(city), 350);
        }
      };
      card.addEventListener('click', activate);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });
    });
  }

  async function openReader(cityId, entryId, updateHash = true) {
    const city = state.cities.find((c) => c.id === cityId);
    if (!city || !Array.isArray(city.entries)) return;
    const entry = city.entries.find((e) => e.id === entryId);
    if (!entry) return;

    state.activeReaderContext = { cityId, entryId };
    if (updateHash) {
      history.replaceState(null, '', `#/post/${encodeURIComponent(cityId)}/${encodeURIComponent(entryId)}`);
    }

    const modal = document.getElementById('reader-modal');
    const articleEl = document.getElementById('reader-article');
    const topMeta = document.getElementById('reader-topbar-meta');
    const locateBtn = document.getElementById('reader-locate-btn');

    topMeta.textContent = `${localize(city.name)} · ${localize(city.country)}`;
    locateBtn.onclick = () => {
      closeReader();
      document.getElementById('atlas-hero').scrollIntoView({ behavior: 'smooth' });
      if (globeEngine) globeEngine.selectCity(city);
    };

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    let rawMd = '';
    let usedFallbackLang = false;

    if (entry.inlineMarkdown) {
      rawMd = entry.inlineMarkdown;
    } else if (entry.markdown) {
      const preferredPath = entry.markdown[state.lang];
      const fallbackPath = entry.markdown[state.lang === 'zh' ? 'en' : 'zh'];
      const targetPath = preferredPath || fallbackPath;
      if (!preferredPath && fallbackPath) usedFallbackLang = true;

      try {
        const res = await fetch(targetPath);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        rawMd = await res.text();
      } catch (err) {
        if (window.location.protocol === 'file:') {
          rawMd = `> ${t('fileProtocolWarn')}`;
        } else {
          rawMd = `> Failed to load markdown file: \`${targetPath}\``;
        }
      }
    }

    const renderedBody = window.marked ? window.marked.parse(rawMd) : `<p>${escapeHtml(rawMd)}</p>`;
    const cover = entry.cover || city.cover || '';

    const siblingEntries = city.entries.filter((e) => e.id !== entry.id && (e.markdown || e.inlineMarkdown));
    const seriesHtml = siblingEntries.length
      ? `
        <section class="article-city-series">
          <div class="timeline-heading"><span>${t('sameCitySeries')}</span></div>
          <div class="timeline-list">
            ${siblingEntries
              .map(
                (sib) => `
              <div class="timeline-card is-clickable" data-series-city="${escapeHtml(city.id)}" data-series-entry="${escapeHtml(sib.id)}">
                <div class="timeline-date">${escapeHtml(sib.date || '')}</div>
                <h4 class="timeline-title">${escapeHtml(localize(sib.title))}</h4>
                <p class="timeline-excerpt">${escapeHtml(localize(sib.excerpt))}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      `
      : '';

    articleEl.innerHTML = `
      <div class="article-kicker">${escapeHtml(localize(city.name))} · ${escapeHtml(localize(city.country))}</div>
      <h1 class="article-title">${escapeHtml(localize(entry.title))}</h1>
      <div class="article-meta-bar">
        <span>${escapeHtml(entry.date || '')}</span>
        ${entry.season ? `<span>${escapeHtml(localize(entry.season))}</span>` : ''}
        <span>${formatCoords(city.lat, city.lng)}</span>
      </div>
      ${usedFallbackLang ? `<div class="article-lang-notice">${t('langFallbackNotice')}</div>` : ''}
      ${cover ? `<img class="article-hero-img" src="${escapeHtml(cover)}" alt="${escapeHtml(localize(entry.title))}" />` : ''}
      <div class="prose">${renderedBody}</div>
      ${seriesHtml}
    `;

    articleEl.querySelectorAll('img').forEach((img) => {
      img.addEventListener('click', () => openLightboxSingle(img.src, img.alt));
    });

    articleEl.querySelectorAll('[data-series-entry]').forEach((card) => {
      card.addEventListener('click', () => {
        openReader(card.dataset.seriesCity, card.dataset.seriesEntry);
        modal.querySelector('.reader-shell').scrollTop = 0;
      });
    });

    modal.querySelector('.reader-shell').scrollTop = 0;
  }

  function closeReader() {
    const modal = document.getElementById('reader-modal');
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    state.activeReaderContext = null;
    if (window.location.hash.startsWith('#/post/')) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  // ---------- Enhanced Lightbox (Single Image or Multi-Frame Film Roll) ----------
  function openLightboxSingle(src, caption = '') {
    openLightboxRoll([{ src, caption, exif: null, film: '' }], 0);
  }

  function openLightboxRoll(items, startIndex = 0) {
    if (!Array.isArray(items) || !items.length) return;
    state.lightboxRoll = items;
    state.lightboxIndex = Math.max(0, Math.min(items.length - 1, startIndex));
    renderLightboxFrame();

    const lb = document.getElementById('lightbox');
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
  }

  function renderLightboxFrame() {
    const item = state.lightboxRoll[state.lightboxIndex];
    if (!item) return;

    const total = state.lightboxRoll.length;
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    const counterEl = document.getElementById('lightbox-counter');
    const exifEl = document.getElementById('lightbox-exif');

    document.getElementById('lightbox-img').src = item.src;
    document.getElementById('lightbox-caption').textContent = item.caption || '';

    const multi = total > 1;
    prevBtn.hidden = !multi;
    nextBtn.hidden = !multi;

    if (multi) {
      counterEl.hidden = false;
      counterEl.textContent = `FRAME ${item.frameCode || String(state.lightboxIndex + 1).padStart(2, '0')} · ${state.lightboxIndex + 1} / ${total}`;
    } else {
      counterEl.hidden = true;
    }

    if (contactSheet && (item.exif || item.film)) {
      const pills = contactSheet.buildExifPillsHtml(item.exif, item.film);
      if (pills) {
        exifEl.innerHTML = pills;
        exifEl.hidden = false;
      } else {
        exifEl.hidden = true;
      }
    } else {
      exifEl.hidden = true;
    }
  }

  function stepLightbox(delta) {
    if (state.lightboxRoll.length <= 1) return;
    const total = state.lightboxRoll.length;
    state.lightboxIndex = (state.lightboxIndex + delta + total) % total;
    renderLightboxFrame();
  }

  function closeLightbox() {
    const lb = document.getElementById('lightbox');
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
  }

  // ---------- Publishing Studio (Update City, New City, Add Film Photo) ----------
  function populateStudioCitySelect(preselectId = null) {
    const optionsHtml = state.cities
      .map(
        (c) =>
          `<option value="${escapeHtml(c.id)}">${escapeHtml(localize(c.name))} (${escapeHtml(localize(c.country))})</option>`
      )
      .join('');

    ['studio-city-select', 'photo-city-select'].forEach((id) => {
      const select = document.getElementById(id);
      if (!select) return;
      select.innerHTML = optionsHtml;
      if (preselectId) select.value = preselectId;
    });
  }

  function openStudio(mode = 'update', preselectCityId = null) {
    setStudioMode(mode);
    populateStudioCitySelect(preselectCityId);
    const today = new Date().toISOString().slice(0, 10);
    const dateInput = document.getElementById('entry-date');
    if (dateInput && !dateInput.value) dateInput.value = today;
    const photoDate = document.getElementById('photo-date');
    if (photoDate && !photoDate.value) photoDate.value = today;

    const modal = document.getElementById('studio-modal');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeStudio() {
    const modal = document.getElementById('studio-modal');
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  function setStudioMode(mode) {
    state.studioMode = mode;
    document.querySelectorAll('[data-studio-mode]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.studioMode === mode);
    });
    document.getElementById('studio-existing-fields').hidden = mode !== 'update';
    document.getElementById('studio-new-fields').hidden = mode !== 'new-city';
    document.getElementById('studio-photo-fields').hidden = mode !== 'photo';
    document.getElementById('studio-entry-wrapper').hidden = mode === 'photo';
  }

  async function handleLocalPhotoSelected(file) {
    if (!file) return;
    const promptEl = document.getElementById('photo-dropzone-prompt');
    const previewRow = document.getElementById('photo-preview-row');
    const thumbEl = document.getElementById('photo-preview-thumb');
    const nameEl = document.getElementById('photo-preview-name');
    const statusEl = document.getElementById('photo-exif-status');

    // Create live preview URL
    if (state.pendingPhotoPreviewUrl && state.pendingPhotoPreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(state.pendingPhotoPreviewUrl);
    }
    state.pendingPhotoPreviewUrl = URL.createObjectURL(file);

    thumbEl.src = state.pendingPhotoPreviewUrl;
    nameEl.textContent = file.name;
    promptEl.hidden = true;
    previewRow.hidden = false;

    // Suggest relative GitHub Pages asset path
    const safeFilename = file.name.replace(/\s+/g, '-');
    document.getElementById('photo-src').value = `./assets/images/${safeFilename}`;

    statusEl.textContent = state.lang === 'zh' ? '正在解析 EXIF 参数...' : 'Scanning EXIF metadata...';

    const exif = contactSheet ? await contactSheet.extractExifFromFile(file) : null;
    if (exif) {
      if (exif.camera) document.getElementById('photo-camera').value = exif.camera;
      if (exif.focal) document.getElementById('photo-focal').value = exif.focal;
      if (exif.aperture) document.getElementById('photo-aperture').value = exif.aperture;
      if (exif.shutter) document.getElementById('photo-shutter').value = exif.shutter;
      if (exif.iso) document.getElementById('photo-iso').value = exif.iso;
      if (exif.date) document.getElementById('photo-date').value = exif.date;

      const summary = [exif.camera, exif.focal, exif.aperture, exif.shutter, exif.iso].filter(Boolean).join(' · ');
      statusEl.textContent =
        state.lang === 'zh'
          ? `✓ 已自动读取 EXIF：${summary}`
          : `✓ EXIF extracted: ${summary}`;
    } else {
      statusEl.textContent =
        state.lang === 'zh'
          ? '未检测到 EXIF 参数（微信/压缩图常会抹除），可手动补填下方焦段与光圈'
          : 'No embedded EXIF found (compressed images strip metadata). You can enter specs below.';
    }
  }

  function downloadFile(filename, content, mimeType = 'text/plain;charset=utf-8') {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function persistLocalDrafts() {
    // Strip transient blob URLs before saving to localStorage so JSON stays serializable
    const serializable = state.cities.map((city) => ({
      ...city,
      photos: (city.photos || []).map(({ previewDataUrl, ...p }) => p)
    }));
    try {
      localStorage.setItem(STORAGE_KEYS.drafts, JSON.stringify(serializable));
    } catch (_) {}
  }

  function handleStudioSubmit(e) {
    e.preventDefault();
    const statusEl = document.getElementById('studio-status');
    const downloadMdBtn = document.getElementById('btn-download-md');

    // Mode 3: Add Film Photo to a City's Visual Contact Sheet
    if (state.studioMode === 'photo') {
      const cityId = document.getElementById('photo-city-select').value;
      const targetCity = state.cities.find((c) => c.id === cityId);
      const src = document.getElementById('photo-src').value.trim();

      if (!targetCity || (!src && !state.pendingPhotoPreviewUrl)) {
        statusEl.textContent =
          state.lang === 'zh'
            ? '请拖入一张本地照片，或填写图片路径/链接。'
            : 'Please select a local photo or provide an image path/URL.';
        return;
      }

      if (!Array.isArray(targetCity.photos)) targetCity.photos = [];

      const captionZh = document.getElementById('photo-caption-zh').value.trim();
      const captionEn = document.getElementById('photo-caption-en').value.trim();
      const date = document.getElementById('photo-date').value || new Date().toISOString().slice(0, 10);
      const film = document.getElementById('photo-film').value.trim() || 'Kodak Portra 400';

      const exif = {};
      const camera = document.getElementById('photo-camera').value.trim();
      const focal = document.getElementById('photo-focal').value.trim();
      const aperture = document.getElementById('photo-aperture').value.trim();
      const shutter = document.getElementById('photo-shutter').value.trim();
      const iso = document.getElementById('photo-iso').value.trim();
      if (camera) exif.camera = camera;
      if (focal) exif.focal = focal;
      if (aperture) exif.aperture = aperture;
      if (shutter) exif.shutter = shutter;
      if (iso) exif.iso = iso;

      const newPhoto = {
        id: `${targetCity.id}-f-${Date.now().toString().slice(-5)}`,
        src: src || './assets/images/photo.jpg',
        caption: {
          zh: captionZh || captionEn || `${targetCity.name.zh}胶片切片`,
          en: captionEn || captionZh || `${targetCity.name.en} Film Frame`
        },
        date,
        film,
        exif
      };

      if (state.pendingPhotoPreviewUrl) {
        newPhoto.previewDataUrl = state.pendingPhotoPreviewUrl;
      }

      targetCity.photos.unshift(newPhoto);
      persistLocalDrafts();

      renderGazetteer();
      if (state.selectedCityId === targetCity.id) {
        renderCityDrawer(targetCity);
      }

      statusEl.textContent =
        state.lang === 'zh'
          ? `已冲印到「${targetCity.name.zh}」胶片墙！请点击“下载最新 travels.json”覆盖到 data/，并把原图放入 assets/images/ 目录。`
          : `Added to ${targetCity.name.en}'s Contact Sheet! Download travels.json to data/ and copy your photo into assets/images/.`;

      // Open the city's Contact Sheet live after a short beat so user sees their new frame
      setTimeout(() => {
        closeStudio();
        if (contactSheet) contactSheet.open(targetCity.id);
      }, 650);
      return;
    }

    // Mode 1 & 2: Update City or Add New City
    const date = document.getElementById('entry-date').value || new Date().toISOString().slice(0, 10);
    const cover = document.getElementById('entry-cover').value.trim();
    const titleZh = document.getElementById('entry-title-zh').value.trim();
    const titleEn = document.getElementById('entry-title-en').value.trim();
    const excerptZh = document.getElementById('entry-excerpt-zh').value.trim();
    const excerptEn = document.getElementById('entry-excerpt-en').value.trim();
    const mdText = document.getElementById('entry-markdown').value.trim();

    let targetCity = null;

    if (state.studioMode === 'new-city') {
      const cityZh = document.getElementById('new-city-zh').value.trim();
      const cityEn = document.getElementById('new-city-en').value.trim();
      const countryZh = document.getElementById('new-country-zh').value.trim();
      const countryEn = document.getElementById('new-country-en').value.trim();
      const lat = parseFloat(document.getElementById('new-city-lat').value);
      const lng = parseFloat(document.getElementById('new-city-lng').value);
      const region = document.getElementById('new-city-region').value;
      const taglineZh = document.getElementById('new-tagline-zh').value.trim();

      if (!cityZh || !cityEn || !countryZh || !countryEn || Number.isNaN(lat) || Number.isNaN(lng)) {
        statusEl.textContent = state.lang === 'zh' ? '请完整填写新城市的名称、国家与经纬度。' : 'Please fill in city name, country, and valid coordinates.';
        return;
      }

      const id = cityEn.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      targetCity = {
        id,
        name: { zh: cityZh, en: cityEn },
        country: { zh: countryZh, en: countryEn },
        region,
        lat,
        lng,
        cover: cover || '',
        tagline: {
          zh: taglineZh || `${cityZh}，待续写的旅途坐标。`,
          en: `${cityEn}, a new coordinate pinned to the atlas.`
        },
        entries: [],
        photos: []
      };
      state.cities.push(targetCity);
    } else {
      const selectedId = document.getElementById('studio-city-select').value;
      targetCity = state.cities.find((c) => c.id === selectedId);
      if (!targetCity) return;
      if (!Array.isArray(targetCity.entries)) targetCity.entries = [];
    }

    if (titleZh || titleEn || mdText) {
      const slug = `${targetCity.id}-${date}`;
      const newEntry = {
        id: `${slug}-${Date.now().toString().slice(-4)}`,
        date,
        season: {
          zh: `更新 · Vol.${targetCity.entries.length + 1}`,
          en: `Update · Vol.${targetCity.entries.length + 1}`
        },
        title: {
          zh: titleZh || titleEn || `${targetCity.name.zh}游记更新`,
          en: titleEn || titleZh || `${targetCity.name.en} Journal Update`
        },
        excerpt: {
          zh: excerptZh || excerptEn || '新增旅途记录。',
          en: excerptEn || excerptZh || 'New travelogue chapter.'
        },
        cover: cover || targetCity.cover || ''
      };

      if (mdText) {
        const mdFilename = `${slug}-zh.md`;
        newEntry.markdown = { zh: `./posts/${mdFilename}` };
        newEntry.inlineMarkdown = mdText;
        state.lastGeneratedMd = { filename: mdFilename, content: mdText };
        downloadMdBtn.hidden = false;
      }

      targetCity.entries.unshift(newEntry);
    }

    persistLocalDrafts();

    renderStats();
    renderCityRail();
    renderJournalGrid();
    renderGazetteer();
    populateStudioCitySelect(targetCity.id);
    if (globeEngine) {
      globeEngine.renderCities(state.cities);
      globeEngine.selectCity(targetCity);
    }

    statusEl.textContent =
      state.lang === 'zh'
        ? `已实时更新到地球仪（${targetCity.name.zh}）！点击下方按钮下载最新的 travels.json 与 .md 文件提交到 GitHub 即可永久生效。`
        : `Updated live on the globe (${targetCity.name.en})! Download the updated travels.json and .md file below to publish permanently on GitHub.`;
  }

  function exportCleanTravelsJson() {
    const cleanCities = state.cities.map((city) => ({
      ...city,
      entries: (city.entries || []).map(({ inlineMarkdown, ...rest }) => rest),
      photos: (city.photos || []).map(({ previewDataUrl, ...rest }) => rest)
    }));
    const payload = JSON.stringify({ cities: cleanCities }, null, 2);
    downloadFile('travels.json', payload, 'application/json;charset=utf-8');
  }

  function handleInitialHash() {
    const hash = window.location.hash;
    if (hash.startsWith('#/post/')) {
      const parts = hash.replace('#/post/', '').split('/');
      if (parts.length >= 2) {
        openReader(decodeURIComponent(parts[0]), decodeURIComponent(parts[1]), false);
      }
    }
  }

  function bindEvents() {
    document.getElementById('btn-lang-toggle').addEventListener('click', () => {
      applyLanguage(state.lang === 'zh' ? 'en' : 'zh');
    });

    document.getElementById('btn-theme-toggle').addEventListener('click', () => {
      applyTheme(state.theme === 'light' ? 'dark' : 'light');
    });

    const mobileBtn = document.getElementById('btn-mobile-menu');
    const mobileNav = document.getElementById('mobile-nav');
    mobileBtn.addEventListener('click', () => {
      const isHidden = mobileNav.hidden;
      mobileNav.hidden = !isHidden;
      mobileBtn.setAttribute('aria-expanded', String(isHidden));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Contact Sheet Nav triggers
    ['nav-contact-sheet', 'mobile-contact-sheet'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('click', () => {
          mobileNav.hidden = true;
          mobileBtn.setAttribute('aria-expanded', 'false');
          if (contactSheet) contactSheet.open(state.selectedCityId);
        });
      }
    });

    document.querySelectorAll('[data-focus]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-focus]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        if (globeEngine) globeEngine.focusRegion(btn.dataset.focus);
      });
    });

    document.getElementById('btn-toggle-routes').addEventListener('click', () => {
      if (globeEngine) {
        state.showRoutes = globeEngine.toggleRoutes();
        localStorage.setItem(STORAGE_KEYS.routes, String(state.showRoutes));
        updateRoutesButtonState();
      }
    });

    document.getElementById('btn-toggle-rotate').addEventListener('click', () => {
      if (globeEngine) {
        globeEngine.toggleAutoRotate();
        updateRotateButtonLabel();
      }
    });

    document.getElementById('drawer-close').addEventListener('click', closeCityDrawer);

    document.querySelectorAll('#journal-filters .filter-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#journal-filters .filter-tab').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        state.journalFilter = btn.dataset.filter;
        renderJournalGrid();
      });
    });

    document.getElementById('city-search').addEventListener('input', (e) => {
      state.gazetteerSearch = e.target.value;
      renderGazetteer();
    });

    document.querySelectorAll('#status-filters .filter-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#status-filters .filter-tab').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        state.gazetteerStatus = btn.dataset.status;
        renderGazetteer();
      });
    });

    document.getElementById('reader-close').addEventListener('click', closeReader);
    document.getElementById('reader-modal').addEventListener('click', (e) => {
      if (e.target.id === 'reader-modal') closeReader();
    });

    // Enhanced Lightbox Events
    document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
    document.getElementById('lightbox-prev').addEventListener('click', (e) => {
      e.stopPropagation();
      stepLightbox(-1);
    });
    document.getElementById('lightbox-next').addEventListener('click', (e) => {
      e.stopPropagation();
      stepLightbox(1);
    });
    document.getElementById('lightbox').addEventListener('click', (e) => {
      if (e.target.id === 'lightbox') closeLightbox();
    });

    // Studio & EXIF Dropzone Events
    ['btn-open-studio', 'btn-open-studio-mobile', 'btn-footer-studio'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', () => openStudio('update'));
    });

    document.getElementById('studio-close').addEventListener('click', closeStudio);
    document.getElementById('studio-modal').addEventListener('click', (e) => {
      if (e.target.id === 'studio-modal') closeStudio();
    });

    document.querySelectorAll('[data-studio-mode]').forEach((btn) => {
      btn.addEventListener('click', () => setStudioMode(btn.dataset.studioMode));
    });

    const photoInput = document.getElementById('photo-file-input');
    const dropzone = document.getElementById('photo-dropzone');
    if (photoInput) {
      photoInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
          handleLocalPhotoSelected(e.target.files[0]);
        }
      });
    }
    if (dropzone) {
      ['dragenter', 'dragover'].forEach((evt) => {
        dropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          dropzone.classList.add('is-dragover');
        });
      });
      ['dragleave', 'drop'].forEach((evt) => {
        dropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          dropzone.classList.remove('is-dragover');
        });
      });
      dropzone.addEventListener('drop', (e) => {
        const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (file) handleLocalPhotoSelected(file);
      });
    }

    document.getElementById('studio-form').addEventListener('submit', handleStudioSubmit);
    document.getElementById('btn-download-json').addEventListener('click', exportCleanTravelsJson);
    document.getElementById('btn-download-md').addEventListener('click', () => {
      if (state.lastGeneratedMd) {
        downloadFile(state.lastGeneratedMd.filename, state.lastGeneratedMd.content, 'text/markdown;charset=utf-8');
      }
    });

    document.getElementById('btn-reset-drafts').addEventListener('click', async () => {
      localStorage.removeItem(STORAGE_KEYS.drafts);
      await loadTravelsData();
      renderStats();
      renderCityRail();
      renderJournalGrid();
      renderGazetteer();
      populateStudioCitySelect();
      if (globeEngine) globeEngine.renderCities(state.cities);
      if (contactSheet) contactSheet.refresh();
      document.getElementById('studio-status').textContent =
        state.lang === 'zh' ? '已恢复为仓库中的原始 travels.json 数据。' : 'Restored original repository travels.json data.';
    });

    // Keyboard shortcuts (ESC closes topmost modal; Left/Right arrows navigate Lightbox roll)
    document.addEventListener('keydown', (e) => {
      const lbOpen = document.getElementById('lightbox').classList.contains('is-open');
      if (lbOpen && e.key === 'ArrowLeft') {
        stepLightbox(-1);
        return;
      }
      if (lbOpen && e.key === 'ArrowRight') {
        stepLightbox(1);
        return;
      }
      if (e.key !== 'Escape') return;
      if (lbOpen) {
        closeLightbox();
      } else if (document.getElementById('reader-modal').classList.contains('is-open')) {
        closeReader();
      } else if (document.getElementById('studio-modal').classList.contains('is-open')) {
        closeStudio();
      } else if (contactSheet && contactSheet.isOpen()) {
        contactSheet.close();
      } else if (document.getElementById('city-drawer').classList.contains('is-open')) {
        closeCityDrawer();
      }
    });

    document.getElementById('current-year').textContent = new Date().getFullYear();
  }

  async function init() {
    applyTheme(state.theme);
    bindEvents();
    await loadTravelsData();

    contactSheet = new window.LancitoContactSheet({
      getCities: () => state.cities,
      getLang: () => state.lang,
      onOpenLightboxRoll: (items, idx) => openLightboxRoll(items, idx),
      onRequestAddPhoto: (cityId) => openStudio('photo', cityId)
    });

    globeEngine = new window.LancitoGlobe('globe-container', {
      getLang: () => state.lang,
      isPublished: isCityPublished,
      initialShowRoutes: state.showRoutes,
      onCitySelect: (city) => renderCityDrawer(city)
    });

    applyLanguage(state.lang);
    await globeEngine.init(state.cities);
    handleInitialHash();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
