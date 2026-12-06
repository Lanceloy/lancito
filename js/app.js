/**
 * Lancito Travelogue — Core Application Logic (v1.4 GitHub Direct Cloud Publishing)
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
      btnMode2D: '切换 2D 地图',
      btnMode3D: '切换 3D 地球',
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
      studioIntro: '配置一次 GitHub 令牌后，即可在网页端<strong>直接上传实拍照片、发布游记并同步上线</strong>，无需再手动下载替换文件。也随时支持仅本地预览或导出备份。',
      relayDetected: '☁️ 云端安全中转已就绪（API 密钥已隐藏在服务端）',
      relayPasscodeLabel: '站长发布口令 / 好友投稿邀请码 *',
      relayAuthorLabel: '作者署名（好友投稿建议填写，如：Zeqing）',
      relayVerifyBtn: '验证并保存口令',
      relayClearBtn: '清除本地口令',
      relaySwitchLegacy: '高级：使用本地 GitHub 令牌',
      relaySwitchBack: '返回云端中转模式',
      relaySecurityNote: '🛡️ 站长口令将直接发布上线；好友邀请码提交后会自动生成审核单 (Pull Request)，经站长批准后才会展示到主站。',
      studioSubmitGuestBtn: '寄出旅途明信片',
      guestStudioTitle: '寄一张旅途明信片',
      guestStudioIntro: '选一座城市、放一张照片、写几句当时的心情——寄往 Lancito 编辑部，主编盖章收录后即刻点亮星图。',
      guestModeUpdate: '追加城市回忆',
      guestModeNew: '点亮一座新城市',
      guestModePhoto: '寄一张胶片照片',
      guestFieldMarkdown: '当时的故事或碎碎念（可选，留空也可直接寄出；系统会自动帮你翻译双语）',
      relaySwitchAccount: '修改署名 / 切换口令',
      adminInviteSummary: '✉️ 生成好友魔法邀请链接（微信直发，免输口令）',
      adminInviteCodeLabel: '好友邀请码（你在 Cloudflare 设置的 GUEST_PASSCODES）',
      adminInviteNameLabel: '好友昵称（可选，打开链接自动带入署名）',
      btnCopyMagicLink: '📋 一键复制专属邀请链接',
      btnTweakCoords: '微调坐标 ▾',
      photoExifSummary: '📷 拍摄日期与相机 EXIF 参数（选图后自动读取，可选展开微调）',
      receiptDispatchMsg: '你的明信片已安全寄往 Lancito 编辑部，待主编盖章收录后将正式点亮在主星图上。',
      receiptFlyBtn: '🌍 在星图上看看这个位置',
      receiptAnotherBtn: '✉️ 再寄一张明信片',
      magicOpenStudioBtn: '写一张明信片',
      ghDisconnected: 'GitHub 云端直传：未配置（点此展开绑定）',
      ghConnected: (repo) => `已连接云端仓库：${repo}`,
      ghConfigToggle: '配置令牌 ▾',
      ghOwner: 'GitHub 用户名',
      ghRepo: '仓库名 Repository',
      ghBranch: '分支 Branch',
      ghTokenLabel: 'Fine-grained 访问令牌 (Personal Access Token)',
      aiKeyLabel: '杂志风 AI 润色翻译 Key（Gemini API Key · 可选，不填默认用内置免费自动翻译）',
      ghCompressLabel: '上传前智能压缩大图至 2K（自动保留已读取的 EXIF 焦段与光圈，加载更快）',
      ghTestBtn: '保存并测试连接',
      ghPullBtn: '拉取云端最新数据',
      ghClearBtn: '清除本地令牌',
      ghSecurityNote: '🔒 令牌仅保存在你当前设备的浏览器本地，绝不会上传至代码库或任何第三方服务器。',
      studioModeUpdate: '给已有城市追加更新',
      studioModeNew: '点亮一座新城市',
      studioModePhoto: '冲印胶片照片',
      fieldSelectCity: '选择要更新的城市',
      fieldCityLookup: '自动查询城市经纬度（输入中/英文城市名或景点，回车或点击查询）',
      lookupPlaceholder: '例如：汉堡、京都、苏黎世、Hallstatt...',
      btnGeocode: '自动查坐标',
      fieldCityZh: '城市中文名 *',
      fieldCityEn: '城市英文名 *',
      fieldCountryZh: '国家中文 *',
      fieldCountryEn: '国家英文 *',
      fieldLat: '纬度 Latitude *',
      fieldLng: '经度 Longitude *',
      fieldRegion: '所属大洲',
      fieldTaglineZh: '城市一句话印象（中）',
      fieldTaglineEn: '城市一句话印象（英 · 留空则发布时自动翻译）',
      fieldPhotoCity: '选择照片归属城市',
      fieldPhotoDrop: '拖入或选择本地实拍原图（自动读取 EXIF 焦段 / 光圈 / 快门 / ISO）',
      dropzoneHint: '点击选择照片或直接拖拽至此 · 自动解析原图 EXIF 参数',
      fieldPhotoSrc: '图片路径或外链 URL *（直传发布时自动生成，也可填外链）',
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
      fieldCover: '封面图（可直接选本地图上传，或填链接）',
      btnPickCover: '选图',
      fieldTitleZh: '游记标题（中文）',
      fieldTitleEn: '游记标题（英文）',
      fieldExcerptZh: '简短导语 / 防忘碎碎念（中文）',
      fieldExcerptEn: 'Short Excerpt (English)',
      fieldMarkdownDual: '游记正文（只需写一种语言，自动注入城市地理语境进行杂志级双语翻译）',
      aiStyleLabel: '文风',
      aiStyleWarm: '暖色叙事 · Kinfolk',
      aiStyleMinimal: '克制极简 · Cereal',
      aiStyleLiterary: '诗意散文 · Literary',
      aiModelLabel: '模型',
      aiModelFlash: '2.5 Flash · 极速',
      aiModelPro: '2.5 Pro · 文学精修',
      btnAutoTranslateNow: '一键互译补全空白',
      btnPolishTranslation: '按当前风格精修译文',
      btnAutoTranslateCaption: '一键互译补全图注',
      btnPolishCaption: '杂志风精修图注',
      autoTranslateOnPublish: '发布或预览时，自动翻译补全空白的另一语言（标题、导语、正文、图注）',
      mdPaneZh: '中文正文 · -zh.md',
      mdPaneEn: '英文正文 · -en.md',
      mdViewWrite: '✎ 写作',
      mdViewSplit: '◫ 分屏',
      mdViewPreview: '👁 预览',
      mdFullscreenEnter: '专注',
      mdFullscreenExit: '退出专注',
      mdPreviewEmpty: '开始输入正文后，这里将实时呈现 Lancito 暖纸杂志排版效果…',
      studioPublishBtn: '一键直接发布到 GitHub',
      studioPreviewBtn: '仅本地实时预览',
      studioFallbackLabel: '手动备份：',
      studioDownloadJson: '下载 travels.json',
      studioDownloadMdZh: '下载中文 .md',
      studioDownloadMdEn: '下载英文 .md',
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
      btnMode2D: '2D Atlas',
      btnMode3D: '3D Globe',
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
      studioIntro: 'Connect your GitHub token once to <strong>upload photos and publish dispatches directly from this page</strong>—no manual downloads required. Local preview and JSON export remain available anytime.',
      relayDetected: '☁️ Cloud Relay Active (API keys safely hidden on server)',
      relayPasscodeLabel: 'Admin Passcode / Friend Invite Code *',
      relayAuthorLabel: 'Author Name (Recommended for guest submissions)',
      relayVerifyBtn: 'Verify & Save Passcode',
      relayClearBtn: 'Forget Passcode',
      relaySwitchLegacy: 'Advanced: Use Local GitHub Token',
      relaySwitchBack: 'Back to Cloud Relay',
      relaySecurityNote: '🛡️ Admin passcode publishes directly; Friend invite codes submit a Pull Request for review before going live.',
      studioSubmitGuestBtn: 'Send Travel Postcard',
      guestStudioTitle: 'Send a Travel Postcard',
      guestStudioIntro: 'Pick a city, attach a photo, and jot down a moment—sent to the Lancito editorial desk to be pinned onto the atlas.',
      guestModeUpdate: 'Add a City Memory',
      guestModeNew: 'Pin a New City',
      guestModePhoto: 'Send a Film Photo',
      guestFieldMarkdown: 'Your Story or Note (optional — counterpart language auto-translates on send)',
      relaySwitchAccount: 'Edit Name / Passcode',
      adminInviteSummary: '✉️ Generate Friend Magic Invite Link (Zero-friction direct access)',
      adminInviteCodeLabel: 'Friend Invite Code (from Cloudflare GUEST_PASSCODES)',
      adminInviteNameLabel: 'Friend Name (optional, auto-fills author signature)',
      btnCopyMagicLink: '📋 Copy Magic Invite Link',
      btnTweakCoords: 'Adjust Coords ▾',
      photoExifSummary: '📷 Date & Camera EXIF Metadata (auto-read on upload, optional)',
      receiptDispatchMsg: 'Your postcard has safely arrived at the Lancito editorial desk. Once stamped by the editor, it will light up on the atlas.',
      receiptFlyBtn: '🌍 Fly to This Spot on Globe',
      receiptAnotherBtn: '✉️ Send Another Postcard',
      magicOpenStudioBtn: 'Write a Postcard',
      ghDisconnected: 'GitHub Cloud Sync: Not Connected (Click to Configure)',
      ghConnected: (repo) => `Connected to GitHub: ${repo}`,
      ghConfigToggle: 'Settings ▾',
      ghOwner: 'GitHub Username',
      ghRepo: 'Repository Name',
      ghBranch: 'Branch',
      ghTokenLabel: 'Fine-grained Personal Access Token',
      aiKeyLabel: 'Editorial AI Translation Key (Gemini API Key · Optional; uses built-in free translator if blank)',
      ghCompressLabel: 'Smart-compress large photos to 2K before upload (keeps extracted EXIF intact)',
      ghTestBtn: 'Save & Test Connection',
      ghPullBtn: 'Pull Latest from Cloud',
      ghClearBtn: 'Forget Token',
      ghSecurityNote: '🔒 Your token is stored only in this browser locally and is never sent to any third-party server.',
      studioModeUpdate: 'Update City',
      studioModeNew: 'New City',
      studioModePhoto: 'Add Film Photo',
      fieldSelectCity: 'Select City to Update',
      fieldCityLookup: 'Auto-Lookup Coordinates (Enter city or landmark in Chinese/English)',
      lookupPlaceholder: 'e.g. Hamburg, Kyoto, Zurich, Hallstatt...',
      btnGeocode: 'Find Coords',
      fieldCityZh: 'City Name (ZH) *',
      fieldCityEn: 'City Name (EN) *',
      fieldCountryZh: 'Country (ZH) *',
      fieldCountryEn: 'Country (EN) *',
      fieldLat: 'Latitude *',
      fieldLng: 'Longitude *',
      fieldRegion: 'Region',
      fieldTaglineZh: 'One-line Impression (ZH)',
      fieldTaglineEn: 'One-line Impression (EN · Auto-translated if blank)',
      fieldPhotoCity: 'Destination City',
      fieldPhotoDrop: 'Drop or pick an original photo (Auto-reads EXIF focal length, aperture, shutter & ISO)',
      dropzoneHint: 'Click or drag a photo here · Automatic local EXIF extraction',
      fieldPhotoSrc: 'Image Path or URL * (Auto-filled on direct upload)',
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
      fieldCover: 'Cover Photo (Pick local file to upload, or paste URL)',
      btnPickCover: 'Pick',
      fieldTitleZh: 'Story Title (ZH)',
      fieldTitleEn: 'Story Title (EN)',
      fieldExcerptZh: 'Short Excerpt (ZH)',
      fieldExcerptEn: 'Short Excerpt (EN)',
      fieldMarkdownDual: 'Essay Body (Write in one language—city context auto-injected for editorial translation)',
      aiStyleLabel: 'Tone',
      aiStyleWarm: 'Warm Narrative · Kinfolk',
      aiStyleMinimal: 'Restrained · Cereal',
      aiStyleLiterary: 'Literary Essay',
      aiModelLabel: 'Model',
      aiModelFlash: '2.5 Flash · Fast',
      aiModelPro: '2.5 Pro · Literary',
      btnAutoTranslateNow: 'Auto-Translate Blanks',
      btnPolishTranslation: 'Polish in Style',
      btnAutoTranslateCaption: 'Auto-Translate Caption',
      btnPolishCaption: 'Editorial Polish',
      autoTranslateOnPublish: 'Auto-translate blank counterpart language on publish/preview (Title, Excerpt, Body, Caption)',
      mdPaneZh: 'Chinese Body · -zh.md',
      mdPaneEn: 'English Body · -en.md',
      mdViewWrite: '✎ Write',
      mdViewSplit: '◫ Split',
      mdViewPreview: '👁 Preview',
      mdFullscreenEnter: 'Focus',
      mdFullscreenExit: 'Exit Focus',
      mdPreviewEmpty: 'Start writing to see your live Lancito magazine typesetting here…',
      studioPublishBtn: 'Publish Directly to GitHub',
      studioPreviewBtn: 'Local Preview Only',
      studioFallbackLabel: 'Manual Backup:',
      studioDownloadJson: 'Download travels.json',
      studioDownloadMdZh: 'Download ZH .md',
      studioDownloadMdEn: 'Download EN .md',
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
    remoteFingerprint: '',
    selectedCityId: null,
    activeReaderContext: null,
    journalFilter: 'all',
    gazetteerStatus: 'all',
    gazetteerSearch: '',
    studioMode: 'update',
    lastGeneratedMds: { zh: null, en: null },
    pendingPhotoFile: null,
    pendingPhotoPreviewUrl: null,
    pendingCoverFile: null,
    pendingCoverPreviewUrl: null,
    isPublishing: false,
    lightboxRoll: [],
    lightboxIndex: 0,
    showCityTechFields: false,
    relayBodyExpanded: false,
    lastReceiptTarget: null,
    activeMdTextareaId: 'entry-markdown-zh',
    mdViewMode: 'write',
    mdFullscreen: false
  };

  let globeEngine = null;
  let contactSheet = null;
  let ghSync = null;
  let translator = null;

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
    updateMapModeButtonLabel();
    syncRelayUI();
    syncGitHubStatusUI();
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

  function updateMapModeButtonLabel() {
    const btn = document.getElementById('btn-toggle-map-mode');
    const rotBtn = document.getElementById('btn-toggle-rotate');
    if (!btn || !globeEngine) return;
    const is2D = Boolean(globeEngine.isFallback2D);
    btn.textContent = is2D ? t('btnMode3D') : t('btnMode2D');
    btn.classList.toggle('is-active', is2D);
    if (rotBtn) rotBtn.hidden = is2D;
  }

  function updateRoutesButtonState() {
    const btn = document.getElementById('btn-toggle-routes');
    if (!btn) return;
    btn.textContent = state.showRoutes ? t('btnRoutesHide') : t('btnRoutesShow');
    btn.classList.toggle('is-active', state.showRoutes);
    btn.setAttribute('aria-pressed', String(state.showRoutes));
  }

  function isGuestPostcardMode() {
    return Boolean(ghSync && ghSync.isRelayActive() && ghSync.getRelayRole() === 'guest');
  }

  function updateNewCityTechVisibility() {
    const techWrap = document.getElementById('new-city-tech-fields');
    const toggleBtn = document.getElementById('btn-toggle-city-tech');
    if (!techWrap) return;
    const isGuest = isGuestPostcardMode();
    if (!isGuest) {
      techWrap.hidden = false;
    } else {
      techWrap.hidden = !state.showCityTechFields;
    }
    if (toggleBtn) {
      toggleBtn.textContent = state.showCityTechFields
        ? (state.lang === 'zh' ? '收起坐标 ▴' : 'Hide Coords ▴')
        : t('btnTweakCoords');
    }
  }

  function applyGuestPostcardModeUI() {
    const modal = document.getElementById('studio-modal');
    if (!modal) return;
    const isGuest = isGuestPostcardMode();
    modal.classList.toggle('is-guest-mode', isGuest);
    modal.classList.toggle('guest-lang-zh', isGuest && state.lang === 'zh');
    modal.classList.toggle('guest-lang-en', isGuest && state.lang !== 'zh');

    const kicker = document.getElementById('studio-kicker');
    const titleEl = document.getElementById('studio-title');
    const introEl = document.getElementById('studio-intro');
    const mdLabel = document.getElementById('field-markdown-label');
    const pubIcon = document.getElementById('publish-btn-icon');
    const photoExifDetails = document.getElementById('photo-exif-details');

    if (kicker) kicker.textContent = isGuest ? 'LANCITO POSTCARD STUDIO' : 'LANCITO PUBLISHING STUDIO';
    if (titleEl) titleEl.textContent = isGuest ? t('guestStudioTitle') : t('studioTitle');
    if (introEl) introEl.innerHTML = isGuest ? escapeHtml(t('guestStudioIntro')) : t('studioIntro');
    if (mdLabel) mdLabel.textContent = isGuest ? t('guestFieldMarkdown') : t('fieldMarkdownDual');
    if (pubIcon) pubIcon.textContent = isGuest ? '✉' : '☁';
    if (photoExifDetails && !photoExifDetails.dataset.userToggled) {
      photoExifDetails.open = !isGuest;
    }

    // Friendly mode tab labels for guests
    const tabMap = {
      update: isGuest ? t('guestModeUpdate') : t('studioModeUpdate'),
      'new-city': isGuest ? t('guestModeNew') : t('studioModeNew'),
      photo: isGuest ? t('guestModePhoto') : t('studioModePhoto')
    };
    document.querySelectorAll('[data-studio-mode]').forEach((btn) => {
      const m = btn.dataset.studioMode;
      if (tabMap[m]) btn.textContent = tabMap[m];
    });

    if (isGuest && state.mdViewMode === 'split') {
      setMarkdownViewMode('write');
    }
    updateNewCityTechVisibility();
  }

  function syncRelayUI() {
    if (!ghSync) return;
    const relayCard = document.getElementById('relay-auth-card');
    const relayBody = document.getElementById('relay-auth-body');
    const relayLabel = document.getElementById('relay-status-label');
    const relayToggleBtn = document.getElementById('btn-relay-toggle-body');
    const adminInvitePanel = document.getElementById('admin-invite-panel');
    const ghPanel = document.getElementById('gh-sync-panel');
    const publishBtnSpan = document.querySelector('#btn-gh-publish [data-i18n]');
    const relayAvailable = Boolean(ghSync.relayStatus && ghSync.relayStatus.relayAvailable && ghSync.relayStatus.configured);
    const useRelay = ghSync.isRelayActive();

    if (relayCard) relayCard.hidden = !useRelay;
    if (ghPanel) ghPanel.hidden = useRelay;

    if (relayAvailable && useRelay) {
      const dot = document.getElementById('relay-status-dot');
      const roleBadge = document.getElementById('relay-role-badge');
      const passInput = document.getElementById('relay-passcode');
      const authorInput = document.getElementById('relay-author');
      const compressCheck = document.getElementById('relay-compress');

      if (passInput && !passInput.value && ghSync.relayAuth && ghSync.relayAuth.passcode) {
        passInput.value = ghSync.relayAuth.passcode;
      }
      if (authorInput && !authorInput.value && ghSync.relayAuth && ghSync.relayAuth.author) {
        authorInput.value = ghSync.relayAuth.author;
      }
      if (compressCheck) compressCheck.checked = ghSync.config.autoCompress;

      const role = ghSync.getRelayRole();
      const authorName = (ghSync.relayAuth && ghSync.relayAuth.author) || '';
      if (dot) dot.classList.toggle('is-connected', Boolean(role));

      if (roleBadge) {
        if (role === 'admin') {
          roleBadge.hidden = false;
          roleBadge.className = 'relay-role-badge is-admin';
          roleBadge.textContent = state.lang === 'zh' ? '👑 站长直发模式' : '👑 Admin Direct';
        } else if (role === 'guest') {
          roleBadge.hidden = false;
          roleBadge.className = 'relay-role-badge is-guest';
          roleBadge.textContent = state.lang === 'zh' ? '✉️ 好友明信片模式' : '✉️ Guest Postcard';
        } else {
          roleBadge.hidden = true;
        }
      }

      // Show warm compact header & collapse password form automatically for verified guests
      if (relayLabel) {
        if (role === 'guest') {
          relayLabel.textContent =
            state.lang === 'zh'
              ? `✉️ 已以「${authorName || '旅途好友'}」身份连接`
              : `✉️ Signed in as ${authorName || 'Travel Friend'}`;
        } else {
          relayLabel.textContent = t('relayDetected');
        }
      }

      if (relayToggleBtn) {
        relayToggleBtn.hidden = role !== 'guest';
        relayToggleBtn.textContent = state.relayBodyExpanded
          ? (state.lang === 'zh' ? '收起' : 'Hide')
          : t('relaySwitchAccount');
      }

      if (relayBody) {
        relayBody.hidden = role === 'guest' && !state.relayBodyExpanded;
      }

      if (adminInvitePanel) {
        adminInvitePanel.hidden = role !== 'admin';
      }

      if (publishBtnSpan) {
        publishBtnSpan.textContent = role === 'guest' ? t('studioSubmitGuestBtn') : t('studioPublishBtn');
      }
    } else if (publishBtnSpan) {
      publishBtnSpan.textContent = t('studioPublishBtn');
    }

    applyGuestPostcardModeUI();
  }

  function readRelayFormIntoConfig() {
    if (!ghSync || !ghSync.isRelayActive()) return;
    const passInput = document.getElementById('relay-passcode');
    const authorInput = document.getElementById('relay-author');
    const compressCheck = document.getElementById('relay-compress');
    const passcode = passInput ? passInput.value.trim() : '';
    const author = authorInput ? authorInput.value.trim() : '';
    if (compressCheck) ghSync.saveConfig({ autoCompress: Boolean(compressCheck.checked) });
    ghSync.saveRelayState({ passcode, author });
  }

  function syncGitHubStatusUI() {
    if (!ghSync) return;
    syncRelayUI();
    const dot = document.getElementById('gh-status-dot');
    const label = document.getElementById('gh-status-label');
    const ownerInput = document.getElementById('gh-owner');
    const repoInput = document.getElementById('gh-repo');
    const branchInput = document.getElementById('gh-branch');
    const tokenInput = document.getElementById('gh-token');
    const compressInput = document.getElementById('gh-compress');

    if (ownerInput && !ownerInput.value) ownerInput.value = ghSync.config.owner || '';
    if (repoInput && !repoInput.value) repoInput.value = ghSync.config.repo || 'lancito';
    if (branchInput && !branchInput.value) branchInput.value = ghSync.config.branch || 'main';
    if (tokenInput && !tokenInput.value && ghSync.config.token) tokenInput.value = ghSync.config.token;
    if (compressInput) compressInput.checked = ghSync.config.autoCompress;

    const connected = ghSync.isConfigured();
    if (dot) dot.classList.toggle('is-connected', connected);
    if (label) {
      label.textContent = connected
        ? t('ghConnected', `${ghSync.config.owner}/${ghSync.config.repo} (${ghSync.config.branch})`)
        : t('ghDisconnected');
    }
    syncTranslatorUI();
  }

  function inferSeasonFromDateAndLat(dateStr, lat = 45) {
    if (!dateStr) return '';
    const match = String(dateStr).match(/\d{4}-(\d{2})/);
    if (!match) return '';
    const m = parseInt(match[1], 10);
    const north = Number(lat) >= 0;
    if (m >= 3 && m <= 5) return north ? 'Spring / 春季' : 'Autumn / 秋季';
    if (m >= 6 && m <= 8) return north ? 'Summer / 夏季' : 'Winter / 冬季';
    if (m >= 9 && m <= 11) return north ? 'Autumn / 秋季' : 'Spring / 春季';
    return north ? 'Winter / 冬季' : 'Summer / 夏季';
  }

  function getActiveTranslationContext() {
    if (state.studioMode === 'new-city') {
      const cityZh = (document.getElementById('new-city-zh') && document.getElementById('new-city-zh').value.trim()) || '';
      const cityEn = (document.getElementById('new-city-en') && document.getElementById('new-city-en').value.trim()) || '';
      const countryZh = (document.getElementById('new-country-zh') && document.getElementById('new-country-zh').value.trim()) || '';
      const countryEn = (document.getElementById('new-country-en') && document.getElementById('new-country-en').value.trim()) || '';
      const lat = parseFloat((document.getElementById('new-city-lat') && document.getElementById('new-city-lat').value) || '45');
      const date = (document.getElementById('entry-date') && document.getElementById('entry-date').value) || '';
      return {
        cityZh,
        cityEn,
        countryZh,
        countryEn,
        date,
        season: inferSeasonFromDateAndLat(date, Number.isFinite(lat) ? lat : 45)
      };
    }

    const selectId = state.studioMode === 'photo' ? 'photo-city-select' : 'studio-city-select';
    const sel = document.getElementById(selectId);
    const city = sel ? state.cities.find((c) => c.id === sel.value) : null;
    const dateEl = document.getElementById(state.studioMode === 'photo' ? 'photo-date' : 'entry-date');
    const date = (dateEl && dateEl.value) || '';

    const ctx = {
      cityZh: (city && city.name && city.name.zh) || '',
      cityEn: (city && city.name && city.name.en) || '',
      countryZh: (city && city.country && city.country.zh) || '',
      countryEn: (city && city.country && city.country.en) || '',
      taglineZh: (city && city.tagline && city.tagline.zh) || '',
      taglineEn: (city && city.tagline && city.tagline.en) || '',
      date,
      season: inferSeasonFromDateAndLat(date, city ? city.lat : 45)
    };

    if (state.studioMode === 'photo') {
      ctx.film = (document.getElementById('photo-film') && document.getElementById('photo-film').value.trim()) || '';
      ctx.camera = (document.getElementById('photo-camera') && document.getElementById('photo-camera').value.trim()) || '';
    }
    return ctx;
  }

  function updateContextPill() {
    const pill = document.getElementById('ai-context-pill');
    if (!pill) return;
    const ctx = getActiveTranslationContext();
    const cityLabel = state.lang === 'zh' ? (ctx.cityZh || ctx.cityEn) : (ctx.cityEn || ctx.cityZh);
    if (!cityLabel) {
      pill.hidden = true;
      return;
    }
    pill.hidden = false;
    const seasonShort = ctx.season ? (state.lang === 'zh' ? ctx.season.split('/')[1].trim() : ctx.season.split('/')[0].trim()) : '';
    const parts = [cityLabel, seasonShort].filter(Boolean).join(' · ');
    pill.textContent = state.lang === 'zh' ? `语境已注入：${parts}` : `Context: ${parts}`;
  }

  function syncTranslatorUI() {
    if (!translator) return;
    const keyInput = document.getElementById('ai-gemini-key');
    const autoCheck = document.getElementById('studio-auto-translate-toggle');
    const styleSelect = document.getElementById('ai-style-select');
    const modelSelect = document.getElementById('ai-model-select');
    const badge = document.getElementById('translate-engine-badge');
    if (keyInput && !keyInput.value && translator.config.geminiKey) {
      keyInput.value = translator.config.geminiKey;
    }
    if (autoCheck) {
      autoCheck.checked = translator.config.autoOnPublish;
    }
    if (styleSelect) {
      styleSelect.value = translator.config.style;
    }
    if (modelSelect) {
      modelSelect.value = translator.config.model;
    }
    if (badge) {
      badge.textContent = translator.getEngineLabel(state.lang);
      badge.classList.toggle('is-ai', translator.hasGeminiKey());
    }
    updateContextPill();
  }

  function readTranslatorConfigFromForm() {
    if (!translator) return;
    const keyInput = document.getElementById('ai-gemini-key');
    const autoCheck = document.getElementById('studio-auto-translate-toggle');
    const styleSelect = document.getElementById('ai-style-select');
    const modelSelect = document.getElementById('ai-model-select');
    const geminiKey = keyInput ? keyInput.value.trim() : translator.config.geminiKey;
    const autoOnPublish = autoCheck ? Boolean(autoCheck.checked) : translator.config.autoOnPublish;
    const style = styleSelect ? styleSelect.value : translator.config.style;
    const model = modelSelect ? modelSelect.value : translator.config.model;
    translator.saveConfig({ geminiKey, autoOnPublish, style, model });
    syncTranslatorUI();
  }

  function readGitHubFormIntoConfig() {
    if (!ghSync) return;
    const owner = (document.getElementById('gh-owner').value || '').trim();
    const repo = (document.getElementById('gh-repo').value || '').trim();
    const branch = (document.getElementById('gh-branch').value || 'main').trim() || 'main';
    const token = (document.getElementById('gh-token').value || '').trim();
    const autoCompress = Boolean(document.getElementById('gh-compress').checked);
    ghSync.saveConfig({ owner, repo, branch, token, autoCompress });
    readTranslatorConfigFromForm();
    syncGitHubStatusUI();
  }

  function computeCitiesFingerprint(citiesArr = []) {
    if (!Array.isArray(citiesArr)) return 'empty';
    return citiesArr
      .map((c) => {
        const eCount = Array.isArray(c.entries) ? c.entries.length : 0;
        const pCount = Array.isArray(c.photos) ? c.photos.length : 0;
        return `${c.id}:${Number(c.lat).toFixed(2)},${Number(c.lng).toFixed(2)}:${eCount}:${pCount}`;
      })
      .join('|');
  }

  async function loadTravelsData() {
    let remoteCities = [];
    let remoteOk = false;

    try {
      const res = await fetch(`./data/travels.json?v=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      remoteCities = Array.isArray(data.cities) ? data.cities : [];
      repairBrokenCityIds(remoteCities);
      state.remoteFingerprint = computeCitiesFingerprint(remoteCities);
      remoteOk = true;
    } catch (err) {
      console.error('Failed to load ./data/travels.json:', err);
    }

    const savedDraft = localStorage.getItem(STORAGE_KEYS.drafts);
    if (savedDraft) {
      try {
        const parsed = JSON.parse(savedDraft);
        // Only apply a local preview draft if it matches the latest live remote snapshot;
        // if remote travels.json updated (e.g. after merging a friend's PR), auto-discard stale draft!
        if (
          parsed &&
          !Array.isArray(parsed) &&
          Array.isArray(parsed.cities) &&
          parsed.cities.length > 0 &&
          (!remoteOk || parsed.baseFingerprint === state.remoteFingerprint)
        ) {
          state.cities = parsed.cities;
          repairBrokenCityIds(state.cities);
          return;
        }
        if (remoteOk) {
          localStorage.removeItem(STORAGE_KEYS.drafts);
        } else if (Array.isArray(parsed) && parsed.length > 0) {
          state.cities = parsed;
          repairBrokenCityIds(state.cities);
          return;
        }
      } catch (_) {
        localStorage.removeItem(STORAGE_KEYS.drafts);
      }
    }

    state.cities = remoteCities;
  }

  function renderAllViews(selectedCity = null) {
    renderStats();
    renderCityRail();
    renderJournalGrid();
    renderGazetteer();
    populateStudioCitySelect(selectedCity ? selectedCity.id : null);
    if (globeEngine) {
      globeEngine.renderCities(state.cities);
      if (selectedCity) globeEngine.selectCity(selectedCity);
    }
    if (contactSheet) contactSheet.refresh();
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
        const cover = entry.coverPreviewUrl || entry.cover || city.cover || '';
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
                  ${entry.season ? `<span>· ${escapeHtml(localize(entry.season))}</span>` : ''}${entry.author ? `<span class="author-credit">· by ${escapeHtml(entry.author)}</span>` : ''}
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
      if (typeof entry.inlineMarkdown === 'string') {
        rawMd = entry.inlineMarkdown;
      } else {
        const prefInline = entry.inlineMarkdown[state.lang];
        const fallbackInline = entry.inlineMarkdown[state.lang === 'zh' ? 'en' : 'zh'];
        rawMd = prefInline || fallbackInline || '';
        if (!prefInline && fallbackInline) usedFallbackLang = true;
      }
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
    const cover = entry.coverPreviewUrl || entry.cover || city.cover || '';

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
        ${entry.season ? `<span>${escapeHtml(localize(entry.season))}</span>` : ''}${entry.author ? `<span class="author-credit">by ${escapeHtml(entry.author)}</span>` : ''}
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

  // ---------- Enhanced Lightbox ----------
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

  // ---------- Publishing Studio & GitHub Direct Sync ----------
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
      const prev = select.value;
      select.innerHTML = optionsHtml;
      if (preselectId) {
        select.value = preselectId;
      } else if (prev) {
        select.value = prev;
      }
    });
  }

  function setStudioStatus(htmlOrText, { isSuccess = false, isHtml = false } = {}) {
    const statusEl = document.getElementById('studio-status');
    if (!statusEl) return;
    statusEl.classList.toggle('is-success', isSuccess);
    if (isHtml) {
      statusEl.innerHTML = htmlOrText;
    } else {
      statusEl.textContent = htmlOrText;
    }
  }

  function showPostcardReceipt(receiptData) {
    const receiptEl = document.getElementById('postcard-receipt');
    const formEl = document.getElementById('studio-form');
    const tabsEl = document.querySelector('.studio-mode-switch');
    const introEl = document.getElementById('studio-intro');
    const relayCard = document.getElementById('relay-auth-card');
    if (!receiptEl) return;

    state.lastReceiptTarget = receiptData;

    const stampEl = document.getElementById('receipt-stamp');
    const photoEl = document.getElementById('receipt-photo');
    const emblemEl = document.getElementById('receipt-emblem');
    const emblemCoordsEl = document.getElementById('receipt-emblem-coords');
    const destEl = document.getElementById('receipt-destination');
    const coordsEl = document.getElementById('receipt-coords');
    const headlineEl = document.getElementById('receipt-headline');
    const noteEl = document.getElementById('receipt-note');
    const sigEl = document.getElementById('receipt-signature');

    const coordStr =
      Number.isFinite(receiptData.lat) && Number.isFinite(receiptData.lng)
        ? formatCoords(receiptData.lat, receiptData.lng)
        : '';

    if (stampEl) stampEl.textContent = `RECEIVED · ${receiptData.date || new Date().toISOString().slice(0, 10)}`;
    if (destEl) {
      const cityLabel = state.lang === 'zh' ? receiptData.cityZh : receiptData.cityEn;
      const countryLabel = state.lang === 'zh' ? receiptData.countryZh : receiptData.countryEn;
      destEl.textContent = [cityLabel, countryLabel].filter(Boolean).join(' · ');
    }
    if (coordsEl) coordsEl.textContent = coordStr;
    if (headlineEl) {
      headlineEl.textContent =
        receiptData.title ||
        (state.lang === 'zh'
          ? `来自${receiptData.cityZh}的一枚足迹`
          : `A memory pinned in ${receiptData.cityEn}`);
    }
    if (noteEl) {
      noteEl.textContent = receiptData.note || '';
      noteEl.hidden = !receiptData.note;
    }
    if (sigEl) {
      sigEl.textContent = `From ${receiptData.author || (state.lang === 'zh' ? '旅途好友' : 'A Travel Friend')}`;
    }

    if (receiptData.photoUrl && photoEl && emblemEl) {
      photoEl.src = receiptData.photoUrl;
      photoEl.hidden = false;
      emblemEl.hidden = true;
    } else if (photoEl && emblemEl) {
      photoEl.hidden = true;
      emblemEl.hidden = false;
      if (emblemCoordsEl) emblemCoordsEl.textContent = coordStr || 'LANCITO ATLAS';
    }

    if (formEl) formEl.hidden = true;
    if (tabsEl) tabsEl.hidden = true;
    if (introEl) introEl.hidden = true;
    if (relayCard) relayCard.hidden = true;
    receiptEl.hidden = false;
  }

  function hidePostcardReceipt() {
    const receiptEl = document.getElementById('postcard-receipt');
    const formEl = document.getElementById('studio-form');
    const tabsEl = document.querySelector('.studio-mode-switch');
    const introEl = document.getElementById('studio-intro');
    if (receiptEl) receiptEl.hidden = true;
    if (formEl) formEl.hidden = false;
    if (tabsEl) tabsEl.hidden = false;
    if (introEl) introEl.hidden = false;
    syncRelayUI();
  }

  function flyGlobeToReceiptSpot() {
    const target = state.lastReceiptTarget;
    closeStudio();
    if (!target || !Number.isFinite(target.lat) || !Number.isFinite(target.lng)) return;

    // Temporarily render a preview pin on the globe if this was a brand-new city
    if (target.mode === 'new-city' && target.tempCityObj) {
      const exists = state.cities.some((c) => c.id === target.tempCityObj.id);
      if (!exists) {
        state.cities.push(target.tempCityObj);
        if (globeEngine) globeEngine.renderCities(state.cities);
      }
    }

    const hero = document.getElementById('atlas-hero');
    if (hero) hero.scrollIntoView({ behavior: 'smooth' });

    if (globeEngine) {
      if (globeEngine.isFallback2D) {
        globeEngine.selectCity({
          id: target.cityId || 'temp-pin',
          lat: target.lat,
          lng: target.lng,
          name: { zh: target.cityZh, en: target.cityEn }
        });
      } else if (globeEngine.globe) {
        globeEngine.setAutoRotate(false, true);
        globeEngine.globe.pointOfView({ lat: target.lat, lng: target.lng, altitude: 0.65 }, 1100);
      }
    }
  }

  // Foolproof safety net: if user typed a city name in lookup box and hit Submit directly without clicking "自动查坐标", resolve it automatically!
  async function ensureNewCityGeocodedBeforeSubmit() {
    if (state.studioMode !== 'new-city') return;
    const latVal = document.getElementById('new-city-lat').value.trim();
    const lngVal = document.getElementById('new-city-lng').value.trim();
    const lookupVal = (document.getElementById('new-city-lookup') && document.getElementById('new-city-lookup').value.trim()) || '';
    const zhVal = (document.getElementById('new-city-zh') && document.getElementById('new-city-zh').value.trim()) || '';
    const query = lookupVal || zhVal;

    if ((!latVal || !lngVal) && query) {
      setStudioStatus(
        state.lang === 'zh'
          ? `⌖ 正在为「${query}」自动匹配经纬度坐标...`
          : `⌖ Auto-locating coordinates for "${query}"...`
      );
      let candidates = await queryCloudflareGeocode(query);
      if (candidates === null) {
        candidates = await queryOpenMeteoBilingual(query);
        if (!candidates.length) candidates = await queryNominatimFallback(query);
      }
      if (candidates && candidates.length > 0) {
        await applyGeocodeCandidate(candidates[0]);
      } else if (isGuestPostcardMode()) {
        state.showCityTechFields = true;
        updateNewCityTechVisibility();
      }
    }
  }

  async function handleMagicInviteLink() {
    if (!ghSync || !ghSync.isRelayActive()) return;
    let params;
    try {
      params = new URLSearchParams(window.location.search);
    } catch (_) {
      return;
    }

    const inviteCode = (params.get('invite') || '').trim();
    const byName = (params.get('by') || params.get('name') || '').trim();
    if (!inviteCode) return;

    // Immediately scrub sensitive invite code from the browser address bar
    try {
      params.delete('invite');
      params.delete('by');
      params.delete('name');
      const remaining = params.toString();
      const cleanUrl = `${window.location.pathname}${remaining ? '?' + remaining : ''}${window.location.hash || ''}`;
      window.history.replaceState({}, document.title, cleanUrl);
    } catch (_) {}

    try {
      const v = await ghSync.verifyRelayPasscode(inviteCode);
      const author = byName || v.label || (ghSync.relayAuth && ghSync.relayAuth.author) || '';
      ghSync.saveRelayState({ passcode: inviteCode, role: v.role, author, forceLegacy: false });
      state.relayBodyExpanded = false;
      syncGitHubStatusUI();

      // Show warm floating welcome bar
      const bar = document.getElementById('magic-welcome-bar');
      const textEl = document.getElementById('magic-welcome-text');
      if (bar && textEl) {
        if (v.role === 'guest') {
          textEl.textContent =
            state.lang === 'zh'
              ? `欢迎${author ? ' ' + author : ''}！已为你开启 Lancito 好友寄信通道`
              : `Welcome${author ? ', ' + author : ''}! Your Lancito postcard invite is ready.`;
        } else {
          textEl.textContent =
            state.lang === 'zh'
              ? '欢迎回来，主编！已自动进入站长直发模式'
              : 'Welcome back! Admin direct publishing is ready.';
        }
        bar.hidden = false;
      }
    } catch (err) {
      console.warn('Magic invite link verification failed:', err);
    }
  }

  function openStudio(mode = 'update', preselectCityId = null) {
    hidePostcardReceipt();
    setStudioMode(mode);
    populateStudioCitySelect(preselectCityId);
    syncGitHubStatusUI();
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
    if (state.mdFullscreen) toggleMarkdownFullscreen(false);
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
    updateContextPill();
  }

  // ---------- Safe City ID / Slug Builder & Automatic Bilingual Geocoding (v1.5.1) ----------
  function hasLatinLetters(str = '') {
    return /[a-zA-Z]/.test(String(str));
  }

  function hasNonAscii(str = '') {
    return /[^\u0000-\u007F]/.test(String(str));
  }

  function toAsciiSlug(str = '') {
    return String(str || '')
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function buildCitySlug(nameEn, lat, lng, existingCities = []) {
    let base = toAsciiSlug(nameEn);
    if (!base || base.length < 2 || !/[a-z]/.test(base)) {
      const latNum = Number.isFinite(Number(lat)) ? Number(lat) : 0;
      const lngNum = Number.isFinite(Number(lng)) ? Number(lng) : 0;
      const latTag = `${Math.abs(latNum).toFixed(2).replace('.', '')}${latNum >= 0 ? 'n' : 's'}`;
      const lngTag = `${Math.abs(lngNum).toFixed(2).replace('.', '')}${lngNum >= 0 ? 'e' : 'w'}`;
      base = `city-${latTag}-${lngTag}`;
    }

    const usedIds = new Set(
      (existingCities || [])
        .map((c) => c && c.id)
        .filter((id) => typeof id === 'string' && /[a-z0-9]/.test(id))
    );

    if (!usedIds.has(base)) return base;
    let suffix = 2;
    while (usedIds.has(`${base}-${suffix}`)) {
      suffix += 1;
    }
    return `${base}-${suffix}`;
  }

  function repairBrokenCityIds(citiesArr) {
    if (!Array.isArray(citiesArr)) return;
    const seen = new Set();
    citiesArr.forEach((city) => {
      if (!city) return;
      const valid = typeof city.id === 'string' && /[a-z0-9]/.test(city.id) && !seen.has(city.id);
      if (!valid) {
        const nameEn = (city.name && city.name.en) || '';
        const candidate = buildCitySlug(nameEn, city.lat, city.lng, citiesArr.filter((c) => c !== city));
        city.id = candidate;
      }
      seen.add(city.id);
    });
  }

  function getLocalizedCountryName(countryCode, fallback, lang) {
    if (countryCode && typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function') {
      try {
        const dn = new Intl.DisplayNames([lang === 'zh' ? 'zh-CN' : 'en'], { type: 'region' });
        const resolved = dn.of(String(countryCode).toUpperCase());
        if (resolved) return resolved;
      } catch (_) {}
    }
    return fallback || '';
  }

  function inferRegionFromGeo(timezone = '', countryCode = '', lat = 0, lng = 0) {
    const tz = String(timezone || '');
    if (tz.startsWith('Europe/')) return 'europe';
    if (tz.startsWith('Asia/')) return 'asia';
    if (tz.startsWith('America/')) return 'americas';

    const cc = String(countryCode || '').toUpperCase();
    const europeCodes = new Set([
      'DE','FR','IT','ES','PT','GB','IE','NL','BE','LU','CH','AT','CZ','PL','HU','SK','SI',
      'HR','GR','DK','SE','NO','FI','IS','RO','BG','RS','UA','EE','LV','LT','MC','AD','MT','CY','LI','VA','SM'
    ]);
    const asiaCodes = new Set([
      'CN','JP','KR','TW','HK','MO','SG','TH','VN','MY','ID','PH','IN','LK','NP','KH','LA','MM','MN','AE','TR','QA','OM','JO','IL','KZ','UZ','GE','AM','AZ'
    ]);
    const americasCodes = new Set([
      'US','CA','MX','BR','AR','CL','PE','CO','CR','PA','CU','EC','UY','BO','PY','DO','JM','BS'
    ]);
    if (europeCodes.has(cc)) return 'europe';
    if (asiaCodes.has(cc)) return 'asia';
    if (americasCodes.has(cc)) return 'americas';

    if (lng >= -25 && lng <= 45 && lat >= 34 && lat <= 72) return 'europe';
    if (lng > 45 && lng <= 155 && lat >= -12 && lat <= 56) return 'asia';
    if (lng >= -170 && lng <= -30) return 'americas';
    return 'other';
  }

  function setGeocodeStatus(textOrHtml, { tone = 'muted', isHtml = false } = {}) {
    const el = document.getElementById('geocode-status');
    if (!el) return;
    el.classList.remove('is-ok', 'is-warn');
    if (tone === 'ok') el.classList.add('is-ok');
    if (tone === 'warn') el.classList.add('is-warn');
    if (isHtml) {
      el.innerHTML = textOrHtml;
    } else {
      el.textContent = textOrHtml;
    }
  }

  function cleanEnglishCityName(raw = '', countryCode = '') {
    let name = String(raw || '').trim();
    if (!name) return '';
    const cc = String(countryCode || '').toUpperCase();
    if (['CN', 'TW', 'JP', 'KR'].includes(cc)) {
      name = name
        .replace(/\s+(Prefecture-level\s+)?City$/i, '')
        .replace(/\s+Municipality$/i, '')
        .replace(/\s+Prefecture$/i, '')
        .replace(/\s+Autonomous\s+Prefecture$/i, '')
        .replace(/\s+Shi$/i, '')
        .trim();
    }
    return name;
  }

  function cleanChineseCityName(raw = '') {
    const name = String(raw || '').trim();
    if (!name) return '';
    if (name.length > 2 && name.endsWith('市')) return name.slice(0, -1);
    return name;
  }

  function extractNominatimCityName(item, requireLatin = false) {
    if (!item) return '';
    const addr = item.address || {};
    const cc = (addr.country_code || '').toUpperCase();
    const stateName = String(addr.state || '').trim().toLowerCase();
    const countryName = String(addr.country || '').trim().toLowerCase();
    const isStateResult = item.addresstype === 'state' || item.addresstype === 'province';

    // Prioritize item.name and city/municipality/town/county — NEVER fall back to addr.state (province)!
    const candidates = [
      item.name,
      addr.city,
      addr.municipality,
      addr.town,
      addr.county,
      addr.state_district,
      addr.village,
      (item.display_name || '').split(',')[0]
    ];

    for (const raw of candidates) {
      const val = String(raw || '').trim();
      if (!val) continue;
      const low = val.toLowerCase();
      if (!isStateResult && stateName && low === stateName) continue;
      if (countryName && low === countryName) continue;
      if (requireLatin && !hasLatinLetters(val)) continue;
      return requireLatin ? cleanEnglishCityName(val, cc) : cleanChineseCityName(val);
    }
    return '';
  }

  async function reverseLookupEnglishName(lat, lng) {
    try {
      const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lng)}&zoom=10&accept-language=en`;
      const res = await fetch(url);
      if (!res.ok) return '';
      const data = await res.json();
      const candidate = extractNominatimCityName(data, true);
      return hasLatinLetters(candidate) ? candidate : '';
    } catch (_) {
      return '';
    }
  }

  async function queryCloudflareGeocode(query) {
    if (window.location.protocol === 'file:') return null;
    try {
      const res = await fetch(`./api/geocode?q=${encodeURIComponent(query)}`, { cache: 'no-store' });
      if (!res.ok) return null;
      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('application/json')) return null;
      const data = await res.json();
      if (data && Array.isArray(data.candidates)) {
        return data.candidates;
      }
      return null;
    } catch (_) {
      return null;
    }
  }

  async function queryOpenMeteoBilingual(query) {
    const enc = encodeURIComponent(query);
    const zhUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${enc}&count=8&language=zh&format=json`;
    const enUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${enc}&count=8&language=en&format=json`;
    const requests = [
      fetch(zhUrl).then((r) => (r.ok ? r.json() : null)),
      fetch(enUrl).then((r) => (r.ok ? r.json() : null))
    ];

    const needsEnAssist = hasNonAscii(query);
    if (needsEnAssist) {
      const nomEnUrl = `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=6&accept-language=en&q=${enc}`;
      requests.push(fetch(nomEnUrl).then((r) => (r.ok ? r.json() : [])));
    }

    const settled = await Promise.allSettled(requests);
    const zhList = settled[0].status === 'fulfilled' && settled[0].value && Array.isArray(settled[0].value.results) ? settled[0].value.results : [];
    const enList = settled[1].status === 'fulfilled' && settled[1].value && Array.isArray(settled[1].value.results) ? settled[1].value.results : [];
    const nomEnList = needsEnAssist && settled[2] && settled[2].status === 'fulfilled' && Array.isArray(settled[2].value) ? settled[2].value : [];

    const enById = new Map(enList.map((item) => [item.id, item]));
    const zhById = new Map(zhList.map((item) => [item.id, item]));
    const primary = zhList.length ? zhList : enList;

    const list = primary.map((item) => {
      const zhItem = zhById.get(item.id) || item;
      const enItem = enById.get(item.id) || null;
      const cc = String(item.country_code || '').toUpperCase();
      const lat = Number(item.latitude);
      const lng = Number(item.longitude);
      const pop = Number(item.population) || 0;
      const fc = String(item.feature_code || '');

      let resolvedEn = enItem && hasLatinLetters(enItem.name) ? cleanEnglishCityName(enItem.name, cc) : '';
      if (!resolvedEn && nomEnList.length) {
        const nearMatch = nomEnList.find(
          (n) => Math.abs(Number(n.lat) - lat) < 0.35 && Math.abs(Number(n.lon) - lng) < 0.35
        );
        if (nearMatch) {
          const nomName = extractNominatimCityName(nearMatch, true);
          if (hasLatinLetters(nomName)) resolvedEn = nomName;
        }
      }

      return {
        nameZh: cleanChineseCityName(zhItem.name) || resolvedEn || query,
        nameEn: resolvedEn || (hasLatinLetters(item.name) ? cleanEnglishCityName(item.name, cc) : ''),
        countryZh: getLocalizedCountryName(cc, zhItem.country || (enItem && enItem.country), 'zh'),
        countryEn: getLocalizedCountryName(cc, (enItem && enItem.country) || zhItem.country, 'en'),
        adminZh: zhItem.admin1 || '',
        adminEn: (enItem && enItem.admin1) || item.admin1 || '',
        badgeZh: ['PPLC', 'PPLA', 'PPLA2', 'ADM2'].includes(fc) ? '城市' : '',
        badgeEn: ['PPLC', 'PPLA', 'PPLA2', 'ADM2'].includes(fc) ? 'City' : '',
        population: pop,
        isMajor: ['PPLC', 'PPLA', 'PPLA2', 'ADM2'].includes(fc) || pop >= 50000,
        lat,
        lng,
        region: inferRegionFromGeo(item.timezone, cc, lat, lng)
      };
    });

    // Prioritize major cities and prune tiny homonym villages
    list.sort((a, b) => Number(b.isMajor) - Number(a.isMajor) || b.population - a.population);
    if (list.length > 1 && list[0].isMajor) {
      const top = list[0];
      return list.filter(
        (c, idx) => idx === 0 || c.isMajor || c.population >= 25000 || !(c.nameZh === top.nameZh && c.countryEn === top.countryEn)
      );
    }
    return list.slice(0, 5);
  }

  async function queryNominatimFallback(query) {
    const enc = encodeURIComponent(query);
    const zhUrl = `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=5&accept-language=zh-CN&q=${enc}`;
    const enUrl = `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=5&accept-language=en&q=${enc}`;

    const [zhRes, enRes] = await Promise.allSettled([
      fetch(zhUrl).then((r) => (r.ok ? r.json() : [])),
      fetch(enUrl).then((r) => (r.ok ? r.json() : []))
    ]);

    const zhList = zhRes.status === 'fulfilled' && Array.isArray(zhRes.value) ? zhRes.value : [];
    const enList = enRes.status === 'fulfilled' && Array.isArray(enRes.value) ? enRes.value : [];
    const enByPlace = new Map(enList.map((item) => [item.place_id, item]));
    const primary = zhList.length ? zhList : enList;

    return primary.map((item) => {
      const enItem = enByPlace.get(item.place_id) || item;
      const cc = ((item.address && item.address.country_code) || '').toUpperCase();
      const lat = Number(item.lat);
      const lng = Number(item.lon);
      const enName = extractNominatimCityName(enItem, true);
      return {
        nameZh: extractNominatimCityName(item, false) || query,
        nameEn: hasLatinLetters(enName) ? enName : '',
        countryZh: getLocalizedCountryName(cc, item.address && item.address.country, 'zh'),
        countryEn: getLocalizedCountryName(cc, enItem.address && enItem.address.country, 'en'),
        adminZh: (item.address && (item.address.state || item.address.region)) || '',
        adminEn: (enItem.address && (enItem.address.state || enItem.address.region)) || '',
        badgeZh: '',
        badgeEn: '',
        lat,
        lng,
        region: inferRegionFromGeo('', cc, lat, lng)
      };
    });
  }

  async function applyGeocodeCandidate(cand) {
    if (!cand) return;
    const latStr = Number(cand.lat).toFixed(4);
    const lngStr = Number(cand.lng).toFixed(4);

    let resolvedEn = cand.nameEn || '';
    const zhInput = document.getElementById('new-city-zh');
    const enInput = document.getElementById('new-city-en');

    zhInput.value = cand.nameZh || resolvedEn || '';
    enInput.value = resolvedEn || cand.nameZh || '';
    document.getElementById('new-country-zh').value = cand.countryZh || '';
    document.getElementById('new-country-en').value = cand.countryEn || '';
    document.getElementById('new-city-lat').value = latStr;
    document.getElementById('new-city-lng').value = lngStr;
    document.getElementById('new-city-region').value = cand.region || 'other';

    const resultsEl = document.getElementById('geocode-results');
    if (resultsEl) resultsEl.hidden = true;

    if (globeEngine && globeEngine.globe) {
      globeEngine.setAutoRotate(false, true);
      globeEngine.globe.pointOfView({ lat: cand.lat, lng: cand.lng, altitude: 0.72 }, 900);
    }

    if (!hasLatinLetters(resolvedEn)) {
      const revEn = await reverseLookupEnglishName(cand.lat, cand.lng);
      if (revEn) {
        resolvedEn = revEn;
        cand.nameEn = revEn;
        enInput.value = revEn;
      }
    }

    updateContextPill();

    const validAsciiSlug = toAsciiSlug(resolvedEn);
    const normZh = (cand.nameZh || '').trim();
    const duplicate = state.cities.find((c) => {
      const nearCoords = Math.abs(c.lat - cand.lat) < 0.12 && Math.abs(c.lng - cand.lng) < 0.12;
      const sameValidSlug =
        validAsciiSlug.length >= 2 &&
        typeof c.id === 'string' &&
        /[a-z0-9]/.test(c.id) &&
        c.id === validAsciiSlug;
      const sameZhName = normZh && c.name && c.name.zh && c.name.zh.trim() === normZh;
      return nearCoords || sameValidSlug || sameZhName;
    });

    if (duplicate) {
      const dupName = escapeHtml(localize(duplicate.name));
      setGeocodeStatus(
        state.lang === 'zh'
          ? `⚠️ 已填入坐标（${formatCoords(cand.lat, cand.lng)}），但地球仪上似乎已点亮「${dupName}」<button type="button" class="text-btn" id="btn-switch-existing">直接给它追加更新 →</button>`
          : `⚠️ Coords filled (${formatCoords(cand.lat, cand.lng)}), but "${dupName}" already exists on the atlas. <button type="button" class="text-btn" id="btn-switch-existing">Update it instead →</button>`,
        { tone: 'warn', isHtml: true }
      );
      const switchBtn = document.getElementById('btn-switch-existing');
      if (switchBtn) {
        switchBtn.addEventListener('click', () => {
          setStudioMode('update');
          populateStudioCitySelect(duplicate.id);
        });
      }
      return;
    }

    const displayName =
      state.lang === 'zh'
        ? `${cand.nameZh}${resolvedEn && resolvedEn !== cand.nameZh ? ' · ' + resolvedEn : ''} (${cand.countryZh})`
        : `${resolvedEn || cand.nameZh} (${cand.countryEn})`;

    const locatedPill = document.getElementById('new-city-located-pill');
    const locatedText = document.getElementById('new-city-located-text');
    if (locatedPill && locatedText) {
      locatedText.textContent =
        state.lang === 'zh'
          ? `✓ 已定位：${cand.nameZh} · ${cand.countryZh} (${formatCoords(cand.lat, cand.lng)})`
          : `✓ Located: ${resolvedEn || cand.nameZh} · ${cand.countryEn} (${formatCoords(cand.lat, cand.lng)})`;
      locatedPill.hidden = false;
    }

    if (isGuestPostcardMode()) {
      state.showCityTechFields = false;
      updateNewCityTechVisibility();
      setGeocodeStatus('');
    } else {
      setGeocodeStatus(
        state.lang === 'zh'
          ? `✓ 已自动填入「${displayName}」坐标：${formatCoords(cand.lat, cand.lng)}`
          : `✓ Auto-filled "${displayName}": ${formatCoords(cand.lat, cand.lng)}`,
        { tone: 'ok' }
      );
    }
  }

  function renderGeocodeResults(candidates) {
    const resultsEl = document.getElementById('geocode-results');
    if (!resultsEl) return;

    if (!candidates.length) {
      resultsEl.hidden = true;
      if (isGuestPostcardMode()) {
        state.showCityTechFields = true;
        updateNewCityTechVisibility();
      }
      setGeocodeStatus(
        state.lang === 'zh'
          ? '未找到匹配地点，请尝试输入城市标准名或英文名（也可手动填入经纬度）。'
          : 'No matching location found. Try a standard city name or enter coordinates manually.',
        { tone: 'warn' }
      );
      return;
    }

    if (candidates.length === 1) {
      applyGeocodeCandidate(candidates[0]);
      return;
    }

    setGeocodeStatus(
      state.lang === 'zh'
        ? `找到 ${candidates.length} 个匹配结果，点击下方对应城市即可自动填表：`
        : `Found ${candidates.length} matches—click one to auto-fill:`,
      { tone: 'muted' }
    );

    resultsEl.innerHTML = candidates
      .map((c, idx) => {
        const title =
          state.lang === 'zh'
            ? `${c.nameZh}${c.nameEn && c.nameEn !== c.nameZh ? ' · ' + c.nameEn : ''}`
            : `${c.nameEn || c.nameZh}${c.nameZh && c.nameZh !== c.nameEn ? ' · ' + c.nameZh : ''}`;
        const country = state.lang === 'zh' ? c.countryZh : c.countryEn;
        const admin = state.lang === 'zh' ? (c.adminZh || c.admin || '') : (c.adminEn || c.admin || '');
        const badge = state.lang === 'zh' ? (c.badgeZh || '') : (c.badgeEn || '');
        const sub = [badge, admin, country].filter(Boolean).join(' · ');
        return `
          <button type="button" class="geocode-item" data-geo-idx="${idx}">
            <span class="geocode-item-main">
              <span class="geocode-item-title">${escapeHtml(title)}</span>
              <span class="geocode-item-sub">${escapeHtml(sub)}</span>
            </span>
            <span class="geocode-item-coords">${formatCoords(c.lat, c.lng)}</span>
          </button>
        `;
      })
      .join('');

    resultsEl.hidden = false;
    resultsEl.querySelectorAll('[data-geo-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.geoIdx, 10);
        if (candidates[idx]) applyGeocodeCandidate(candidates[idx]);
      });
    });
  }

  async function handleGeocodeLookup() {
    const lookupInput = document.getElementById('new-city-lookup');
    const zhInput = document.getElementById('new-city-zh');
    const enInput = document.getElementById('new-city-en');
    const btn = document.getElementById('btn-geocode-city');
    const resultsEl = document.getElementById('geocode-results');

    const query = (
      (lookupInput && lookupInput.value.trim()) ||
      (zhInput && zhInput.value.trim()) ||
      (enInput && enInput.value.trim()) ||
      ''
    );

    if (!query) {
      setGeocodeStatus(
        state.lang === 'zh' ? '请先输入想点亮的城市名（中/英文皆可）。' : 'Please enter a city name first.',
        { tone: 'warn' }
      );
      if (lookupInput) lookupInput.focus();
      return;
    }

    if (btn) btn.disabled = true;
    if (resultsEl) resultsEl.hidden = true;
    setGeocodeStatus(state.lang === 'zh' ? `⏳ 正在查询「${query}」的经纬度...` : `⏳ Looking up "${query}"...`);

    try {
      // Primary: Cloudflare edge /api/geocode (works reliably in mainland China & mobile browsers)
      let candidates = await queryCloudflareGeocode(query);

      // Fallback: Direct browser query when running on static GitHub Pages / local preview
      if (candidates === null) {
        candidates = await queryOpenMeteoBilingual(query);
        if (!candidates.length) {
          candidates = await queryNominatimFallback(query);
        }
      }
      renderGeocodeResults(candidates);
    } catch (err) {
      console.error('Geocoding lookup failed:', err);
      setGeocodeStatus(
        state.lang === 'zh'
          ? '坐标查询服务暂时无法访问，请检查网络或手动填入经纬度。'
          : 'Geocoding service temporarily unavailable. Please enter coordinates manually.',
        { tone: 'warn' }
      );
    } finally {
      if (btn) btn.disabled = false;
    }
  }

    async function handleLocalPhotoSelected(file) {
    if (!file) return;
    state.pendingPhotoFile = file;

    const promptEl = document.getElementById('photo-dropzone-prompt');
    const previewRow = document.getElementById('photo-preview-row');
    const thumbEl = document.getElementById('photo-preview-thumb');
    const nameEl = document.getElementById('photo-preview-name');
    const statusEl = document.getElementById('photo-exif-status');

    if (state.pendingPhotoPreviewUrl && state.pendingPhotoPreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(state.pendingPhotoPreviewUrl);
    }
    state.pendingPhotoPreviewUrl = URL.createObjectURL(file);

    thumbEl.src = state.pendingPhotoPreviewUrl;
    nameEl.textContent = `${file.name} (${Math.round(file.size / 1024)} KB)`;
    promptEl.hidden = true;
    previewRow.hidden = false;

    const safeFilename = window.LancitoGitHubSync
      ? window.LancitoGitHubSync.sanitizeImageFilename(file.name, 'film')
      : file.name.replace(/\s+/g, '-');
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
          ? '未检测到 EXIF 参数（压缩图常会抹除），可手动补填下方焦段与光圈'
          : 'No embedded EXIF found (compressed images strip metadata). You can enter specs below.';
    }
  }

  function handleLocalCoverSelected(file) {
    if (!file) return;
    state.pendingCoverFile = file;
    if (state.pendingCoverPreviewUrl && state.pendingCoverPreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(state.pendingCoverPreviewUrl);
    }
    state.pendingCoverPreviewUrl = URL.createObjectURL(file);

    const safeName = window.LancitoGitHubSync
      ? window.LancitoGitHubSync.sanitizeImageFilename(file.name, 'cover')
      : file.name.replace(/\s+/g, '-');
    document.getElementById('entry-cover').value = `./assets/images/${safeName}`;

    const hint = document.getElementById('entry-cover-hint');
    if (hint) {
      hint.hidden = false;
      hint.textContent =
        state.lang === 'zh'
          ? `已选择本地封面图：${file.name}（点击发布时自动直传到 GitHub）`
          : `Selected local cover: ${file.name} (auto-uploads on publish)`;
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
    const serializable = state.cities.map((city) => ({
      ...city,
      entries: (city.entries || []).map(({ coverPreviewUrl, ...e }) => e),
      photos: (city.photos || []).map(({ previewDataUrl, ...p }) => p)
    }));
    try {
      localStorage.setItem(
        STORAGE_KEYS.drafts,
        JSON.stringify({
          baseFingerprint: state.remoteFingerprint || '',
          cities: serializable
        })
      );
    } catch (_) {}
  }

  // Collect structured form payload cleanly for both Local Preview and GitHub Direct Publish
  function collectStudioPayload() {
    if (state.studioMode === 'photo') {
      const cityId = document.getElementById('photo-city-select').value;
      const targetCity = state.cities.find((c) => c.id === cityId);
      const src = document.getElementById('photo-src').value.trim();

      if (!targetCity || (!src && !state.pendingPhotoFile)) {
        throw new Error(
          state.lang === 'zh'
            ? '请先拖入一张本地照片，或填写图片路径/链接。'
            : 'Please select a local photo or provide an image URL.'
        );
      }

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

      const photoRecord = {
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

      return {
        mode: 'photo',
        cityId: targetCity.id,
        cityMeta: targetCity,
        photoRecord,
        photoFile: state.pendingPhotoFile
      };
    }

    // Mode: update or new-city
    const date = document.getElementById('entry-date').value || new Date().toISOString().slice(0, 10);
    const cover = document.getElementById('entry-cover').value.trim();
    const titleZh = document.getElementById('entry-title-zh').value.trim();
    const titleEn = document.getElementById('entry-title-en').value.trim();
    const excerptZh = document.getElementById('entry-excerpt-zh').value.trim();
    const excerptEn = document.getElementById('entry-excerpt-en').value.trim();
    const mdZh = document.getElementById('entry-markdown-zh').value.trim();
    const mdEn = document.getElementById('entry-markdown-en').value.trim();
    const hasMd = Boolean(mdZh || mdEn);

    let newCityObj = null;
    let cityId = null;
    let cityMeta = null;

    if (state.studioMode === 'new-city') {
      const cityZh = document.getElementById('new-city-zh').value.trim();
      const cityEn = document.getElementById('new-city-en').value.trim();
      const countryZh = document.getElementById('new-country-zh').value.trim();
      const countryEn = document.getElementById('new-country-en').value.trim();
      const lat = parseFloat(document.getElementById('new-city-lat').value);
      const lng = parseFloat(document.getElementById('new-city-lng').value);
      const region = document.getElementById('new-city-region').value;
      const taglineZh = document.getElementById('new-tagline-zh', 'new-tagline-en').value.trim();
      const taglineEn = (document.getElementById('new-tagline-en') && document.getElementById('new-tagline-en').value.trim()) || '';

      if (!cityZh || !cityEn || !countryZh || !countryEn || Number.isNaN(lat) || Number.isNaN(lng)) {
        throw new Error(
          state.lang === 'zh'
            ? '请完整填写新城市的中文名、英文名、国家与经纬度。'
            : 'Please fill in city name (ZH/EN), country, and valid coordinates.'
        );
      }

      cityId = buildCitySlug(cityEn, lat, lng, state.cities);
      newCityObj = {
        id: cityId,
        name: { zh: cityZh, en: cityEn },
        country: { zh: countryZh, en: countryEn },
        region,
        lat,
        lng,
        cover: cover || '',
        tagline: {
          zh: taglineZh || taglineEn || `${cityZh}，待续写的旅途坐标。`,
          en: taglineEn || `${cityEn}, a new coordinate pinned to the atlas.`
        },
        entries: [],
        photos: []
      };
      cityMeta = newCityObj;
    } else {
      cityId = document.getElementById('studio-city-select').value;
      cityMeta = state.cities.find((c) => c.id === cityId);
      if (!cityMeta) {
        throw new Error(state.lang === 'zh' ? '请先选择要更新的城市。' : 'Please select a city.');
      }
      if (!titleZh && !titleEn && !hasMd) {
        throw new Error(
          state.lang === 'zh'
            ? '请至少填写游记标题或正文内容。'
            : 'Please enter a story title or body text.'
        );
      }
    }

    let entryRecord = null;
    const mdUploads = [];
    let inlineMdObj = null;

    if (titleZh || titleEn || hasMd) {
      const stamp = Date.now().toString().slice(-4);
      const slug = `${cityId}-${date}-${stamp}`;
      const existingLen = Array.isArray(cityMeta.entries) ? cityMeta.entries.length : 0;

      entryRecord = {
        id: slug,
        date,
        season: {
          zh: `更新 · Vol.${existingLen + 1}`,
          en: `Update · Vol.${existingLen + 1}`
        },
        title: {
          zh: titleZh || titleEn || `${cityMeta.name.zh}游记更新`,
          en: titleEn || titleZh || `${cityMeta.name.en} Journal Update`
        },
        excerpt: {
          zh: excerptZh || excerptEn || '新增旅途记录。',
          en: excerptEn || excerptZh || 'New travelogue chapter.'
        },
        cover: cover || cityMeta.cover || ''
      };

      if (hasMd) {
        entryRecord.markdown = {};
        inlineMdObj = {};
        if (mdZh) {
          const zhFilename = `${slug}-zh.md`;
          entryRecord.markdown.zh = `./posts/${zhFilename}`;
          mdUploads.push({ lang: 'zh', filename: zhFilename, repoPath: `posts/${zhFilename}`, content: mdZh });
          inlineMdObj.zh = mdZh;
        }
        if (mdEn) {
          const enFilename = `${slug}-en.md`;
          entryRecord.markdown.en = `./posts/${enFilename}`;
          mdUploads.push({ lang: 'en', filename: enFilename, repoPath: `posts/${enFilename}`, content: mdEn });
          inlineMdObj.en = mdEn;
        }
      }
    }

    return {
      mode: state.studioMode,
      cityId,
      cityMeta,
      newCityObj,
      entryRecord,
      mdUploads,
      inlineMdObj,
      coverFile: state.pendingCoverFile
    };
  }

  function applyPayloadToCitiesArray(citiesArr, payload, { attachTransientPreviews = false } = {}) {
    // Auto-heal any legacy broken city IDs (e.g., "-" from non-ASCII slugs) before matching
    repairBrokenCityIds(citiesArr);

    let targetCity = null;
    if (payload.mode === 'new-city') {
      const freshCity = JSON.parse(JSON.stringify(payload.newCityObj));
      // Guarantee a unique, valid ASCII ID against the latest remote array
      freshCity.id = buildCitySlug(freshCity.name.en, freshCity.lat, freshCity.lng, citiesArr);
      payload.cityId = freshCity.id;
      citiesArr.push(freshCity);
      targetCity = freshCity;
    } else {
      targetCity = citiesArr.find((c) => c.id === payload.cityId);
    }

    if (!targetCity) return null;

    if (payload.mode === 'photo') {
      if (!Array.isArray(targetCity.photos)) targetCity.photos = [];
      const photoCopy = JSON.parse(JSON.stringify(payload.photoRecord));
      if (attachTransientPreviews && state.pendingPhotoPreviewUrl) {
        photoCopy.previewDataUrl = state.pendingPhotoPreviewUrl;
      }
      targetCity.photos.unshift(photoCopy);
      return targetCity;
    }

    if (payload.entryRecord) {
      if (!Array.isArray(targetCity.entries)) targetCity.entries = [];
      const entryCopy = JSON.parse(JSON.stringify(payload.entryRecord));
      if (attachTransientPreviews) {
        if (payload.inlineMdObj) entryCopy.inlineMarkdown = payload.inlineMdObj;
        if (state.pendingCoverPreviewUrl) entryCopy.coverPreviewUrl = state.pendingCoverPreviewUrl;
      }
      targetCity.entries.unshift(entryCopy);
    }
    return targetCity;
  }

  // ---------- Smart Context-Aware Auto-Translation & Editorial Re-Polish (v1.6.1) ----------
  function setTranslateButtonsDisabled(disabled) {
    ['btn-auto-translate', 'btn-polish-translation', 'btn-auto-translate-photo', 'btn-polish-photo'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.disabled = disabled;
    });
  }

  function applyTranslatedFieldsToForm(tr, targetLang) {
    if (!tr || typeof tr !== 'object') return;
    if (state.studioMode === 'photo') {
      if (tr.caption) {
        const el = document.getElementById(targetLang === 'en' ? 'photo-caption-en' : 'photo-caption-zh');
        if (el) el.value = tr.caption;
      }
      return;
    }
    if (targetLang === 'en') {
      if (tr.title) document.getElementById('entry-title-en').value = tr.title;
      if (tr.excerpt) document.getElementById('entry-excerpt-en').value = tr.excerpt;
      if (tr.body) document.getElementById('entry-markdown-en').value = tr.body;
      if (tr.tagline && document.getElementById('new-tagline-en')) {
        document.getElementById('new-tagline-en').value = tr.tagline;
      }
    } else {
      if (tr.title) document.getElementById('entry-title-zh').value = tr.title;
      if (tr.excerpt) document.getElementById('entry-excerpt-zh').value = tr.excerpt;
      if (tr.body) document.getElementById('entry-markdown-zh').value = tr.body;
      if (tr.tagline && document.getElementById('new-tagline-zh')) {
        document.getElementById('new-tagline-zh').value = tr.tagline;
      }
    }
  }

  async function autoTranslateMissingStudioFields({ triggeredManually = false } = {}) {
    if (!translator) return { translatedCount: 0 };
    readTranslatorConfigFromForm();

    const lang = state.lang;
    const context = getActiveTranslationContext();
    const toEn = {};
    const toZh = {};

    if (state.studioMode === 'photo') {
      const capZh = document.getElementById('photo-caption-zh').value.trim();
      const capEn = document.getElementById('photo-caption-en').value.trim();
      if (capZh && !capEn) toEn.caption = capZh;
      else if (capEn && !capZh) toZh.caption = capEn;
    } else {
      const titleZh = document.getElementById('entry-title-zh').value.trim();
      const titleEn = document.getElementById('entry-title-en').value.trim();
      const excerptZh = document.getElementById('entry-excerpt-zh').value.trim();
      const excerptEn = document.getElementById('entry-excerpt-en').value.trim();
      const bodyZh = document.getElementById('entry-markdown-zh').value.trim();
      const bodyEn = document.getElementById('entry-markdown-en').value.trim();

      if (titleZh && !titleEn) toEn.title = titleZh;
      else if (titleEn && !titleZh) toZh.title = titleEn;

      if (excerptZh && !excerptEn) toEn.excerpt = excerptZh;
      else if (excerptEn && !excerptZh) toZh.excerpt = excerptEn;

      if (bodyZh && !bodyEn) toEn.body = bodyZh;
      else if (bodyEn && !bodyZh) toZh.body = bodyEn;

      if (state.studioMode === 'new-city') {
        const tagZh = document.getElementById('new-tagline-zh').value.trim();
        const tagEn = (document.getElementById('new-tagline-en') && document.getElementById('new-tagline-en').value.trim()) || '';
        if (tagZh && !tagEn) toEn.tagline = tagZh;
        else if (tagEn && !tagZh) toZh.tagline = tagEn;
      }
    }

    const totalToTranslate = Object.keys(toEn).length + Object.keys(toZh).length;
    if (totalToTranslate === 0) {
      if (triggeredManually) {
        setStudioStatus(
          lang === 'zh'
            ? '中英文栏位均已填写（或均为空）。如需按新文风重新优化已有译文，请点击右侧「✦ 按当前风格精修译文」。'
            : 'Both languages are already filled. Click "✦ Polish in Style" to refine existing translations.',
          { isSuccess: true }
        );
      }
      return { translatedCount: 0 };
    }

    setTranslateButtonsDisabled(true);

    try {
      const dirHint =
        Object.keys(toEn).length && Object.keys(toZh).length
          ? (lang === 'zh' ? '中英双语' : 'ZH & EN')
          : Object.keys(toEn).length
            ? (lang === 'zh' ? '英文版本' : 'English edition')
            : (lang === 'zh' ? '中文版本' : 'Chinese edition');
      const cityNote = context.cityZh || context.cityEn ? ` · ${lang === 'zh' ? (context.cityZh || context.cityEn) : (context.cityEn || context.cityZh)}` : '';

      setStudioStatus(
        lang === 'zh'
          ? `✨ 正在自动翻译补全${dirHint}${cityNote}（${translator.getEngineLabel(lang)}）...`
          : `✨ Auto-translating ${dirHint}${cityNote} (${translator.getEngineLabel(lang)})...`
      );

      let usedEngine = 'free';
      let modelUsed = '';

      if (Object.keys(toEn).length) {
        const res = await translator.translateFields(toEn, 'zh', 'en', context);
        usedEngine = res.engine || usedEngine;
        modelUsed = res.modelUsed || modelUsed;
        applyTranslatedFieldsToForm(res.translated, 'en');
      }

      if (Object.keys(toZh).length) {
        const res = await translator.translateFields(toZh, 'en', 'zh', context);
        usedEngine = res.engine || usedEngine;
        modelUsed = res.modelUsed || modelUsed;
        applyTranslatedFieldsToForm(res.translated, 'zh');
      }

      updateMdCounters();

      if (triggeredManually) {
        const stMeta = translator.getStyleMeta();
        const engineTag =
          usedEngine === 'gemini'
            ? `Gemini ${translator.getModelShortName(modelUsed)}（${lang === 'zh' ? stMeta.labelZh : stMeta.labelEn}）`
            : (lang === 'zh' ? '内置免费引擎' : 'Built-in engine');
        setStudioStatus(
          lang === 'zh'
            ? `✨ 已用 ${engineTag} 补全 ${totalToTranslate} 项内容！你可以切风格点击「✦ 精修译文」，或直接一键发布。`
            : `✨ Auto-filled ${totalToTranslate} field(s) via ${engineTag}! Tweak, re-polish, or publish directly.`,
          { isSuccess: true }
        );
      }
      return { translatedCount: totalToTranslate, engine: usedEngine, modelUsed };
    } catch (err) {
      console.error('Auto-translation failed:', err);
      if (triggeredManually) {
        setStudioStatus(
          lang === 'zh'
            ? `自动翻译暂时失败（${err.message}），你可以检查网络或手动填写。`
            : `Auto-translation failed (${err.message}). Check connection or fill manually.`
        );
      }
      return { translatedCount: 0, error: err };
    } finally {
      setTranslateButtonsDisabled(false);
    }
  }

  async function handleEditorialPolish() {
    if (!translator) return;
    readTranslatorConfigFromForm();
    const lang = state.lang;

    if (!translator.hasGeminiKey()) {
      const panel = document.getElementById('gh-sync-panel');
      if (panel) panel.open = true;
      const keyInput = document.getElementById('ai-gemini-key');
      if (keyInput) keyInput.focus();
      setStudioStatus(
        lang === 'zh'
          ? '💡 请先在上方展开的面板里粘贴免费 Gemini API Key，即可解锁 2.5 Pro 与杂志风格精修（不填也可继续用「✨ 一键互译补全空白」）。'
          : '💡 Paste a free Gemini API Key in the settings panel above to unlock 2.5 Pro & editorial style polishing.'
      );
      return;
    }

    const context = getActiveTranslationContext();
    let zhFields = {};
    let enFields = {};

    if (state.studioMode === 'photo') {
      const capZh = document.getElementById('photo-caption-zh').value.trim();
      const capEn = document.getElementById('photo-caption-en').value.trim();
      if (capZh) zhFields.caption = capZh;
      if (capEn) enFields.caption = capEn;
    } else {
      const tZh = document.getElementById('entry-title-zh').value.trim();
      const tEn = document.getElementById('entry-title-en').value.trim();
      const eZh = document.getElementById('entry-excerpt-zh').value.trim();
      const eEn = document.getElementById('entry-excerpt-en').value.trim();
      const bZh = document.getElementById('entry-markdown-zh').value.trim();
      const bEn = document.getElementById('entry-markdown-en').value.trim();
      if (tZh) zhFields.title = tZh;
      if (tEn) enFields.title = tEn;
      if (eZh) zhFields.excerpt = eZh;
      if (eEn) enFields.excerpt = eEn;
      if (bZh) zhFields.body = bZh;
      if (bEn) enFields.body = bEn;

      if (state.studioMode === 'new-city') {
        const gZh = document.getElementById('new-tagline-zh').value.trim();
        const gEn = (document.getElementById('new-tagline-en') && document.getElementById('new-tagline-en').value.trim()) || '';
        if (gZh) zhFields.tagline = gZh;
        if (gEn) enFields.tagline = gEn;
      }
    }

    const hasZh = Object.keys(zhFields).length > 0;
    const hasEn = Object.keys(enFields).length > 0;
    if (!hasZh && !hasEn) {
      setStudioStatus(
        lang === 'zh' ? '请先在中文或英文栏写下内容，再点击精修。' : 'Please write some content in Chinese or English before polishing.'
      );
      return;
    }

    // Determine source of truth & target language to polish:
    // If Chinese exists, anchor on Chinese and polish English; otherwise anchor on English and polish Chinese.
    const fromLang = hasZh ? 'zh' : 'en';
    const toLang = hasZh ? 'en' : 'zh';
    const sourceFields = hasZh ? zhFields : enFields;
    const existingTargetFields = hasZh ? enFields : zhFields;

    const stMeta = translator.getStyleMeta();
    const styleLabel = lang === 'zh' ? stMeta.labelZh : stMeta.labelEn;
    const modelLabel = translator.getModelShortName();

    setTranslateButtonsDisabled(true);
    setStudioStatus(
      lang === 'zh'
        ? `✦ 正在调用 Gemini ${modelLabel} 按「${styleLabel}」精修${toLang === 'en' ? '英文' : '中文'}译文...`
        : `✦ Polishing ${toLang === 'en' ? 'English' : 'Chinese'} copy with Gemini ${modelLabel} (${styleLabel})...`
    );

    try {
      const res = await translator.polishFields(sourceFields, existingTargetFields, fromLang, toLang, context);
      applyTranslatedFieldsToForm(res.translated, toLang);
      updateMdCounters();
      const actualModel = translator.getModelShortName(res.modelUsed);
      setStudioStatus(
        lang === 'zh'
          ? `✦ 已通过 Gemini ${actualModel}（${styleLabel}）完成${toLang === 'en' ? '英文' : '中文'}杂志级精修！不满意可切换文风再点一次。`
          : `✦ Polished ${toLang === 'en' ? 'English' : 'Chinese'} edition via Gemini ${actualModel} (${styleLabel})! Switch tone anytime to iterate.`,
        { isSuccess: true }
      );
    } catch (err) {
      console.error('Editorial polish failed:', err);
      setStudioStatus(
        lang === 'zh'
          ? `❌ 精修失败：${err.message}（请检查 Gemini API Key 是否有效或额度是否充足）`
          : `❌ Polish failed: ${err.message} (check your Gemini API Key or quota)`
      );
    } finally {
      setTranslateButtonsDisabled(false);
    }
  }

    // Local Preview Only Submit
  async function handleLocalPreviewSubmit(e) {
    e.preventDefault();
    const downloadZhBtn = document.getElementById('btn-download-md-zh');
    const downloadEnBtn = document.getElementById('btn-download-md-en');

    try {
      readTranslatorConfigFromForm();
      if (translator && translator.config.autoOnPublish) {
        await autoTranslateMissingStudioFields({ triggeredManually: false });
      }
      const payload = collectStudioPayload();
      const targetCity = applyPayloadToCitiesArray(state.cities, payload, { attachTransientPreviews: true });
      if (!targetCity) return;

      state.lastGeneratedMds = { zh: null, en: null };
      if (downloadZhBtn) downloadZhBtn.hidden = true;
      if (downloadEnBtn) downloadEnBtn.hidden = true;

      if (Array.isArray(payload.mdUploads)) {
        payload.mdUploads.forEach((item) => {
          state.lastGeneratedMds[item.lang] = { filename: item.filename, content: item.content };
          if (item.lang === 'zh' && downloadZhBtn) downloadZhBtn.hidden = false;
          if (item.lang === 'en' && downloadEnBtn) downloadEnBtn.hidden = false;
        });
      }

      persistLocalDrafts();
      renderAllViews(payload.mode === 'photo' ? null : targetCity);

      if (payload.mode === 'photo') {
        if (state.selectedCityId === targetCity.id) renderCityDrawer(targetCity);
        setStudioStatus(
          state.lang === 'zh'
            ? `已本地预览至「${targetCity.name.zh}」胶片墙！若要全网生效，请点击左侧「一键直接发布到 GitHub」。`
            : `Previewed locally in ${targetCity.name.en}'s Contact Sheet! Click "Publish Directly to GitHub" to push live.`,
          { isSuccess: true }
        );
        setTimeout(() => {
          closeStudio();
          if (contactSheet) contactSheet.open(targetCity.id);
        }, 650);
      } else {
        setStudioStatus(
          state.lang === 'zh'
            ? `已本地预览到地球仪（${targetCity.name.zh}）！若要永久上线，请点击左侧「一键直接发布到 GitHub」。`
            : `Previewed locally on the globe (${targetCity.name.en})! Click "Publish Directly to GitHub" to publish live.`,
          { isSuccess: true }
        );
      }
    } catch (err) {
      setStudioStatus(err.message || String(err), { isSuccess: false });
    }
  }

  async function handleCloudflareRelayPublish() {
    readRelayFormIntoConfig();
    const lang = state.lang;

    if (!ghSync.hasRelayPasscode()) {
      const passEl = document.getElementById('relay-passcode');
      if (passEl) passEl.focus();
      setStudioStatus(
        lang === 'zh'
          ? '请先在上方填入「站长发布口令」或「好友投稿邀请码」。'
          : 'Please enter your Admin Passcode or Friend Invite Code above first.'
      );
      return;
    }

    const publishBtn = document.getElementById('btn-gh-publish');
    state.isPublishing = true;
    publishBtn.disabled = true;

    try {
      // Step 0: Verify passcode role before uploading
      if (!ghSync.getRelayRole()) {
        setStudioStatus(lang === 'zh' ? '🔐 正在验证口令身份...' : '🔐 Verifying passcode...');
        const v = await ghSync.verifyRelayPasscode(ghSync.relayAuth.passcode);
        ghSync.saveRelayState({ role: v.role, author: ghSync.relayAuth.author || v.label || '' });
        syncRelayUI();
        syncTranslatorUI();
      }

      // Step 0.5: Auto-geocode new city if user typed city name and clicked send directly
      await ensureNewCityGeocodedBeforeSubmit();

      // Step 1: Validate input & auto-translate blank counterpart language (always on for Guest Postcard Mode)
      collectStudioPayload();
      const shouldAutoTranslate = Boolean(
        translator && (isGuestPostcardMode() || translator.config.autoOnPublish)
      );
      if (shouldAutoTranslate) {
        await autoTranslateMissingStudioFields({ triggeredManually: false });
      }
      const payload = collectStudioPayload();

      // Step 2: Prepare compressed image base64 if a local file was picked
      let imageUpload = null;
      if (payload.mode === 'photo' && payload.photoFile) {
        setStudioStatus(lang === 'zh' ? '⏳ 正在 2K 智能压缩照片准备上传...' : '⏳ Compressing photo for upload...');
        const prepared = await ghSync.prepareImageForUpload(payload.photoFile, { prefix: payload.cityId });
        imageUpload = {
          repoPath: prepared.repoPath,
          relativeSrc: prepared.relativeSrc,
          filename: prepared.filename,
          base64: prepared.base64
        };
      } else if (payload.coverFile) {
        setStudioStatus(lang === 'zh' ? '⏳ 正在 2K 智能压缩封面图...' : '⏳ Compressing cover image...');
        const prepared = await ghSync.prepareImageForUpload(payload.coverFile, { prefix: `${payload.cityId}-cover` });
        imageUpload = {
          repoPath: prepared.repoPath,
          relativeSrc: prepared.relativeSrc,
          filename: prepared.filename,
          base64: prepared.base64
        };
      }

      const role = ghSync.getRelayRole();
      setStudioStatus(
        role === 'guest'
          ? (lang === 'zh' ? '✉ 正在将你的明信片寄往 Lancito 编辑部...' : '✉ Sending your postcard to the Lancito editorial desk...')
          : (lang === 'zh' ? '⏳ 正在通过云端中转发布到主站...' : '⏳ Publishing directly via Cloudflare relay...')
      );

      // Strip non-serializable File handles before sending JSON
      const cleanPayload = {
        mode: payload.mode,
        cityId: payload.cityId,
        cityMeta: { id: payload.cityMeta.id, name: payload.cityMeta.name },
        newCityObj: payload.newCityObj || null,
        entryRecord: payload.entryRecord || null,
        mdUploads: payload.mdUploads || [],
        photoRecord: payload.photoRecord || null
      };

      const result = await ghSync.publishViaRelay({
        payload: cleanPayload,
        imageUpload,
        contributorName: (ghSync.relayAuth && ghSync.relayAuth.author) || '',
        lang
      });

      const cityEn = payload.cityMeta.name.en || payload.cityId;
      const cityZh = payload.cityMeta.name.zh || cityEn;

      if (result.role === 'guest') {
        // Capture postcard receipt snapshot before resetting inputs
        const receiptPhotoUrl =
          payload.mode === 'photo'
            ? state.pendingPhotoPreviewUrl || (payload.photoRecord && payload.photoRecord.src) || ''
            : state.pendingCoverPreviewUrl || (payload.entryRecord && payload.entryRecord.cover) || (payload.cityMeta && payload.cityMeta.cover) || '';

        const receiptTitle =
          payload.mode === 'photo' && payload.photoRecord
            ? localize(payload.photoRecord.caption)
            : (payload.entryRecord && localize(payload.entryRecord.title)) || '';

        const receiptNote =
          payload.mode === 'photo'
            ? ''
            : (payload.entryRecord && localize(payload.entryRecord.excerpt)) ||
              (payload.newCityObj && localize(payload.newCityObj.tagline)) ||
              '';

        const receiptDate =
          payload.mode === 'photo' && payload.photoRecord
            ? payload.photoRecord.date
            : (payload.entryRecord && payload.entryRecord.date) || new Date().toISOString().slice(0, 10);

        const cityMetaFull = payload.newCityObj || state.cities.find((c) => c.id === payload.cityId) || payload.cityMeta;

        const receiptData = {
          mode: payload.mode,
          cityId: payload.cityId,
          cityZh,
          cityEn,
          countryZh: (cityMetaFull && cityMetaFull.country && cityMetaFull.country.zh) || '',
          countryEn: (cityMetaFull && cityMetaFull.country && cityMetaFull.country.en) || '',
          lat: cityMetaFull ? Number(cityMetaFull.lat) : NaN,
          lng: cityMetaFull ? Number(cityMetaFull.lng) : NaN,
          title: receiptTitle,
          note: receiptNote,
          date: receiptDate,
          author: result.authorName || (ghSync.relayAuth && ghSync.relayAuth.author) || '',
          photoUrl: receiptPhotoUrl,
          tempCityObj: payload.newCityObj ? JSON.parse(JSON.stringify(payload.newCityObj)) : null
        };

        state.pendingPhotoFile = null;
        state.pendingCoverFile = null;
        resetStudioTextInputs(payload.mode);
        setStudioStatus('');
        showPostcardReceipt(receiptData);
      } else {
        // Admin direct publish succeeded
        if (Array.isArray(result.cities) && result.cities.length) {
          state.cities = result.cities;
        }
        const liveTargetCity = state.cities.find((c) => c.id === (result.cityId || payload.cityId));
        if (liveTargetCity) {
          if (payload.mode === 'photo' && state.pendingPhotoPreviewUrl && liveTargetCity.photos && liveTargetCity.photos[0]) {
            liveTargetCity.photos[0].previewDataUrl = state.pendingPhotoPreviewUrl;
          }
          if (payload.entryRecord && liveTargetCity.entries && liveTargetCity.entries[0]) {
            if (payload.inlineMdObj) liveTargetCity.entries[0].inlineMarkdown = payload.inlineMdObj;
            if (state.pendingCoverPreviewUrl) liveTargetCity.entries[0].coverPreviewUrl = state.pendingCoverPreviewUrl;
          }
        }
        localStorage.removeItem(STORAGE_KEYS.drafts);
        state.pendingPhotoFile = null;
        state.pendingCoverFile = null;
        resetStudioTextInputs(payload.mode);
        renderAllViews(payload.mode === 'photo' ? null : liveTargetCity);
        if (liveTargetCity && state.selectedCityId === liveTargetCity.id) {
          renderCityDrawer(liveTargetCity);
        }

        const commitLink = result.commitUrl
          ? ` <a href="${escapeHtml(result.commitUrl)}" target="_blank" rel="noopener">${lang === 'zh' ? '查看本次提交 ↗' : 'View Commit ↗'}</a>`
          : '';
        setStudioStatus(
          lang === 'zh'
            ? `✅ 已通过云端安全中转发布「${escapeHtml(cityZh)}」！Cloudflare Pages 将在约 30 秒内刷新上线。${commitLink}`
            : `✅ Published "${escapeHtml(cityEn)}" via Cloud Relay! Live in ~30s.${commitLink}`,
          { isSuccess: true, isHtml: true }
        );
        if (payload.mode === 'photo' && liveTargetCity) {
          setTimeout(() => {
            closeStudio();
            if (contactSheet) contactSheet.open(liveTargetCity.id);
          }, 1200);
        }
      }
    } catch (err) {
      setStudioStatus(`❌ ${err.message || String(err)}`, { isSuccess: false });
    } finally {
      state.isPublishing = false;
      publishBtn.disabled = false;
    }
  }

  // Direct Cloud Publish (Auto-routes via Cloudflare Secure Relay if active, else Browser Direct GitHub API)
  async function handleDirectGitHubPublish() {
    if (state.isPublishing || !ghSync) return;

    if (ghSync.isRelayActive()) {
      await handleCloudflareRelayPublish();
      return;
    }

    readGitHubFormIntoConfig();

    if (!ghSync.isConfigured()) {
      const panel = document.getElementById('gh-sync-panel');
      if (panel) panel.open = true;
      setStudioStatus(
        state.lang === 'zh'
          ? '请先在上方展开的「GitHub 云端直传」面板中填入用户名、仓库名和访问令牌（Token）。'
          : 'Please enter your GitHub username, repository, and token in the Cloud Sync panel above first.'
      );
      return;
    }

    const publishBtn = document.getElementById('btn-gh-publish');
    state.isPublishing = true;
    publishBtn.disabled = true;

    let payload;
    try {
      // Step 0: Validate minimal input, then auto-translate any blank counterpart language fields!
      collectStudioPayload();
      if (translator && translator.config.autoOnPublish) {
        await autoTranslateMissingStudioFields({ triggeredManually: false });
      }
      payload = collectStudioPayload();
    } catch (err) {
      setStudioStatus(err.message || String(err));
      state.isPublishing = false;
      publishBtn.disabled = false;
      return;
    }

    try {
      const lang = state.lang;
      const cityEn = payload.cityMeta.name.en || payload.cityId;
      const cityZh = payload.cityMeta.name.zh || cityEn;

      const mdUploads = Array.isArray(payload.mdUploads) ? payload.mdUploads : [];
      const hasImageUpload = Boolean((payload.mode === 'photo' && payload.photoFile) || payload.coverFile);
      const totalSteps = (hasImageUpload ? 1 : 0) + mdUploads.length + 1;
      let stepIdx = 0;

      // Step 1: Upload Photo or Cover Image if local file was selected
      if (payload.mode === 'photo' && payload.photoFile) {
        stepIdx += 1;
        setStudioStatus(
          lang === 'zh' ? `⏳ [${stepIdx}/${totalSteps}] 正在优化并上传实拍照片至 GitHub...` : `⏳ [${stepIdx}/${totalSteps}] Optimizing & uploading photo to GitHub...`
        );
        const prepared = await ghSync.prepareImageForUpload(payload.photoFile, { prefix: payload.cityId });
        await ghSync.upsertFile(
          prepared.repoPath,
          prepared.base64,
          `feat(photos): upload ${cityEn} film frame (${prepared.filename})`,
          lang
        );
        payload.photoRecord.src = prepared.relativeSrc;
        document.getElementById('photo-src').value = prepared.relativeSrc;
      } else if (payload.coverFile) {
        stepIdx += 1;
        setStudioStatus(
          lang === 'zh' ? `⏳ [${stepIdx}/${totalSteps}] 正在上传封面图片至 GitHub...` : `⏳ [${stepIdx}/${totalSteps}] Uploading cover image to GitHub...`
        );
        const prepared = await ghSync.prepareImageForUpload(payload.coverFile, { prefix: `${payload.cityId}-cover` });
        await ghSync.upsertFile(
          prepared.repoPath,
          prepared.base64,
          `feat(assets): upload cover photo for ${cityEn}`,
          lang
        );
        if (payload.entryRecord) payload.entryRecord.cover = prepared.relativeSrc;
        if (payload.newCityObj) payload.newCityObj.cover = prepared.relativeSrc;
        document.getElementById('entry-cover').value = prepared.relativeSrc;
      }

      // Step 2: Upload Bilingual Markdown Posts (ZH and/or EN)
      for (const mdItem of mdUploads) {
        stepIdx += 1;
        const langTag = mdItem.lang === 'zh' ? (lang === 'zh' ? '中文正文' : 'Chinese body') : (lang === 'zh' ? '英文正文' : 'English body');
        setStudioStatus(
          lang === 'zh'
            ? `⏳ [${stepIdx}/${totalSteps}] 正在发布${langTag} (${mdItem.filename})...`
            : `⏳ [${stepIdx}/${totalSteps}] Publishing ${langTag} (${mdItem.filename})...`
        );
        const mdBase64 = window.LancitoGitHubSync.textToBase64(mdItem.content);
        await ghSync.upsertFile(
          mdItem.repoPath,
          mdBase64,
          `feat(posts): publish ${cityEn} ${mdItem.lang.toUpperCase()} travelogue (${mdItem.filename})`,
          lang
        );
      }

      // Step 3: Pull latest remote data/travels.json to prevent cross-device overwrites, merge & commit
      stepIdx += 1;
      setStudioStatus(
        lang === 'zh'
          ? `⏳ [${stepIdx}/${totalSteps}] 正在同步并更新云端 data/travels.json...`
          : `⏳ [${stepIdx}/${totalSteps}] Merging & committing data/travels.json...`
      );
      const remoteCities = await ghSync.fetchLatestTravels(lang);
      const mergedCities = Array.isArray(remoteCities) && remoteCities.length > 0
        ? remoteCities
        : JSON.parse(JSON.stringify(state.cities));

      applyPayloadToCitiesArray(mergedCities, payload, { attachTransientPreviews: false });

      const commitMsg =
        payload.mode === 'photo'
          ? `feat(gallery): add film frame to ${cityEn}`
          : payload.mode === 'new-city'
            ? `feat(atlas): pin new city ${cityEn}`
            : `feat(journal): update ${cityEn} travelogue`;

      const commitResult = await ghSync.publishTravelsJson(mergedCities, commitMsg, lang);

      // Update live in-memory state cleanly (keeping instant local preview until GitHub Pages CDN catches up in ~45s)
      state.cities = mergedCities;
      const liveTargetCity = state.cities.find((c) => c.id === payload.cityId);
      if (liveTargetCity) {
        if (payload.mode === 'photo' && state.pendingPhotoPreviewUrl && liveTargetCity.photos && liveTargetCity.photos[0]) {
          liveTargetCity.photos[0].previewDataUrl = state.pendingPhotoPreviewUrl;
        }
        if (payload.entryRecord && liveTargetCity.entries && liveTargetCity.entries[0]) {
          if (payload.inlineMdObj) liveTargetCity.entries[0].inlineMarkdown = payload.inlineMdObj;
          if (state.pendingCoverPreviewUrl) liveTargetCity.entries[0].coverPreviewUrl = state.pendingCoverPreviewUrl;
        }
      }

      // Remove stale local draft since GitHub is now the source of truth
      localStorage.removeItem(STORAGE_KEYS.drafts);

      // Reset transient file handles & clear entry text inputs for next publish
      state.pendingPhotoFile = null;
      state.pendingCoverFile = null;
      resetStudioTextInputs(payload.mode);

      renderAllViews(payload.mode === 'photo' ? null : liveTargetCity);
      if (liveTargetCity && state.selectedCityId === liveTargetCity.id) {
        renderCityDrawer(liveTargetCity);
      }

      const linkHtml = commitResult.commitUrl
        ? ` <a href="${escapeHtml(commitResult.commitUrl)}" target="_blank" rel="noopener">${lang === 'zh' ? '查看本次提交 ↗' : 'View Commit ↗'}</a>`
        : '';

      const bilingualTag =
        mdUploads.length === 2
          ? (lang === 'zh' ? '（中英双正文已同步发布）' : ' (Bilingual ZH + EN published)')
          : '';

      setStudioStatus(
        lang === 'zh'
          ? `✅ 已直接发布「${escapeHtml(cityZh)}」${bilingualTag}到 GitHub！GitHub Pages 将在 30–60 秒后自动刷新上线。${linkHtml}`
          : `✅ Published "${escapeHtml(cityEn)}"${bilingualTag} directly to GitHub! GitHub Pages will refresh in 30–60s.${linkHtml}`,
        { isSuccess: true, isHtml: true }
      );

      if (payload.mode === 'photo' && liveTargetCity) {
        setTimeout(() => {
          closeStudio();
          if (contactSheet) contactSheet.open(liveTargetCity.id);
        }, 1200);
      }
    } catch (err) {
      setStudioStatus(`❌ ${err.message || String(err)}`, { isSuccess: false });
    } finally {
      state.isPublishing = false;
      publishBtn.disabled = false;
    }
  }

  function updateMdCounters() {
    const zhEl = document.getElementById('entry-markdown-zh');
    const enEl = document.getElementById('entry-markdown-en');
    const zhBadge = document.getElementById('md-count-zh');
    const enBadge = document.getElementById('md-count-en');
    if (zhEl && zhBadge) {
      const zhChars = zhEl.value.replace(/\s+/g, '').length;
      const mins = zhChars > 0 ? Math.max(1, Math.round(zhChars / 350)) : 0;
      zhBadge.textContent = mins ? `${zhChars} 字 · 约 ${mins} 分钟` : '0 字';
    }
    if (enEl && enBadge) {
      const words = enEl.value.trim() ? enEl.value.trim().split(/\s+/).length : 0;
      const mins = words > 0 ? Math.max(1, Math.round(words / 200)) : 0;
      enBadge.textContent = mins ? `${words} ${words === 1 ? 'word' : 'words'} · ~${mins}m` : '0 words';
    }
    if (state.mdViewMode !== 'write') {
      renderLiveMarkdownPreviews();
    }
  }

  // ---------- Editorial Markdown Studio: Toolbar, Smart Typing & Live Preview (v2.2) ----------
  function sanitizePreviewHtml(html = '') {
    return String(html || '')
      .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
      .replace(/\son\w+="[^"]*"/gi, '')
      .replace(/\son\w+='[^']*'/gi, '');
  }

  function renderSingleMarkdownPreview(langKey) {
    const ta = document.getElementById(langKey === 'zh' ? 'entry-markdown-zh' : 'entry-markdown-en');
    const box = document.getElementById(langKey === 'zh' ? 'md-preview-zh' : 'md-preview-en');
    if (!ta || !box) return;

    const raw = ta.value.trim();
    const titleEl = document.getElementById(langKey === 'zh' ? 'entry-title-zh' : 'entry-title-en');
    const excerptEl = document.getElementById(langKey === 'zh' ? 'entry-excerpt-zh' : 'entry-excerpt-en');
    const titleVal = titleEl ? titleEl.value.trim() : '';
    const excerptVal = excerptEl ? excerptEl.value.trim() : '';

    if (!raw && !titleVal && !excerptVal) {
      box.innerHTML = `<div class="md-preview-empty">${escapeHtml(t('mdPreviewEmpty'))}</div>`;
      return;
    }

    const headerHtml =
      titleVal || excerptVal
        ? `
          <div class="md-preview-header">
            ${titleVal ? `<h3 class="md-preview-title">${escapeHtml(titleVal)}</h3>` : ''}
            ${excerptVal ? `<p class="md-preview-excerpt">${escapeHtml(excerptVal)}</p>` : ''}
          </div>
        `
        : '';

    const parsedBody = raw
      ? sanitizePreviewHtml(window.marked ? window.marked.parse(raw) : `<p>${escapeHtml(raw)}</p>`)
      : `<div class="md-preview-empty">${escapeHtml(t('mdPreviewEmpty'))}</div>`;

    box.innerHTML = `${headerHtml}<div class="prose">${parsedBody}</div>`;
  }

  function renderLiveMarkdownPreviews() {
    renderSingleMarkdownPreview('zh');
    renderSingleMarkdownPreview('en');
  }

  function setActiveMdTextarea(textareaId) {
    state.activeMdTextareaId = textareaId;
    document.querySelectorAll('.md-pane[data-md-pane]').forEach((pane) => {
      const match =
        (textareaId === 'entry-markdown-zh' && pane.dataset.mdPane === 'zh') ||
        (textareaId === 'entry-markdown-en' && pane.dataset.mdPane === 'en');
      pane.classList.toggle('is-active-pane', match);
    });
  }

  function getTargetMdTextarea() {
    if (isGuestPostcardMode()) {
      return document.getElementById(state.lang === 'zh' ? 'entry-markdown-zh' : 'entry-markdown-en');
    }
    return (
      document.getElementById(state.activeMdTextareaId) ||
      document.getElementById('entry-markdown-zh')
    );
  }

  function setMarkdownViewMode(mode = 'write') {
    const safeMode = ['write', 'split', 'preview'].includes(mode) ? mode : 'write';
    state.mdViewMode = safeMode;
    const box = document.getElementById('md-studio-box');
    if (box) box.dataset.mdView = safeMode;

    document.querySelectorAll('[data-md-view-btn]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.mdViewBtn === safeMode);
    });

    if (safeMode !== 'write') {
      renderLiveMarkdownPreviews();
    }
  }

  function toggleMarkdownFullscreen(forceState = null) {
    const box = document.getElementById('md-studio-box');
    const btn = document.getElementById('btn-md-fullscreen');
    if (!box) return;
    const next = forceState === null ? !state.mdFullscreen : Boolean(forceState);
    state.mdFullscreen = next;
    box.classList.toggle('is-fullscreen', next);

    if (btn) {
      const iconSpan = btn.querySelector('span[aria-hidden]');
      const labelSpan = btn.querySelector('[data-i18n]');
      if (iconSpan) iconSpan.textContent = next ? '✕' : '⛶';
      if (labelSpan) labelSpan.textContent = next ? t('mdFullscreenExit') : t('mdFullscreenEnter');
    }

    if (state.mdViewMode !== 'write') {
      renderLiveMarkdownPreviews();
    }
  }

  function replaceTextareaSelection(ta, replacement, selectOffsetStart = 0, selectOffsetEnd = 0) {
    ta.focus();
    const start = ta.selectionStart;
    const end = ta.selectionEnd;

    // Prefer execCommand('insertText') so native Ctrl+Z undo works seamlessly
    let insertedViaExec = false;
    try {
      insertedViaExec = document.execCommand('insertText', false, replacement);
    } catch (_) {
      insertedViaExec = false;
    }

    if (!insertedViaExec) {
      if (typeof ta.setRangeText === 'function') {
        ta.setRangeText(replacement, start, end, 'end');
      } else {
        ta.value = ta.value.slice(0, start) + replacement + ta.value.slice(end);
      }
    }

    const newStart = start + selectOffsetStart;
    const newEnd = start + replacement.length - selectOffsetEnd;
    ta.setSelectionRange(newStart, Math.max(newStart, newEnd));
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function applyMarkdownCommand(cmd) {
    const ta = getTargetMdTextarea();
    if (!ta) return;

    // If currently in pure preview mode, automatically switch to split (desktop) or write (mobile/guest)
    if (state.mdViewMode === 'preview') {
      const useSplit = window.innerWidth > 760 && !isGuestPostcardMode();
      setMarkdownViewMode(useSplit ? 'split' : 'write');
    }

    const isZh = ta.id === 'entry-markdown-zh';
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const selected = ta.value.slice(start, end);
    const beforeChar = start > 0 ? ta.value[start - 1] : '';
    const needLeadNewline = start > 0 && beforeChar !== '\n';

    if (cmd === 'bold') {
      const inner = selected || (isZh ? '重点文字' : 'bold text');
      replaceTextareaSelection(ta, `**${inner}**`, 2, 2);
      return;
    }

    if (cmd === 'italic') {
      const inner = selected || (isZh ? '斜体细节' : 'italic text');
      replaceTextareaSelection(ta, `*${inner}*`, 1, 1);
      return;
    }

    if (cmd === 'h2' || cmd === 'h3') {
      const prefix = cmd === 'h2' ? '## ' : '### ';
      const inner = selected || (isZh ? '章节小标题' : 'Section Heading');
      const lead = needLeadNewline ? '\n\n' : '';
      replaceTextareaSelection(ta, `${lead}${prefix}${inner}`, lead.length + prefix.length, 0);
      return;
    }

    if (cmd === 'quote') {
      const inner = selected || (isZh ? '记下一句难忘的旅途引语或瞬间…' : 'A memorable line from the road…');
      const quoted = inner
        .split('\n')
        .map((line) => (line.startsWith('> ') ? line : `> ${line}`))
        .join('\n');
      const lead = needLeadNewline ? '\n\n' : '';
      replaceTextareaSelection(ta, `${lead}${quoted}`, lead.length + 2, 0);
      return;
    }

    if (cmd === 'ul') {
      const inner = selected || (isZh ? '旅途小记' : 'Travel note');
      const listed = inner
        .split('\n')
        .map((line) => (line.startsWith('- ') ? line : `- ${line}`))
        .join('\n');
      const lead = needLeadNewline ? '\n' : '';
      replaceTextareaSelection(ta, `${lead}${listed}`, lead.length + 2, 0);
      return;
    }

    if (cmd === 'hr') {
      const lead = start === 0 ? '' : beforeChar === '\n' ? '\n' : '\n\n';
      const snippet = `${lead}---\n\n`;
      replaceTextareaSelection(ta, snippet, snippet.length, 0);
      return;
    }

    if (cmd === 'link') {
      const label = selected || (isZh ? '链接文字' : 'link text');
      const snippet = `[${label}](https://)`;
      // Select "https://" so user can immediately paste URL
      const urlStart = label.length + 3;
      replaceTextareaSelection(ta, snippet, urlStart, 1);
      return;
    }

    if (cmd === 'image') {
      const alt = selected || (isZh ? '图片说明' : 'Photo caption');
      const lead = needLeadNewline ? '\n\n' : '';
      const snippet = `${lead}![${alt}](./assets/images/photo.jpg)\n`;
      const pathStart = lead.length + alt.length + 4;
      replaceTextareaSelection(ta, snippet, pathStart, 2);
    }
  }

  function handleMarkdownTextareaKeydown(e) {
    const ta = e.currentTarget;
    if (!ta) return;

    // Ctrl/Cmd shortcuts: Bold, Italic, Link
    if ((e.ctrlKey || e.metaKey) && !e.altKey) {
      const k = e.key.toLowerCase();
      if (k === 'b') {
        e.preventDefault();
        setActiveMdTextarea(ta.id);
        applyMarkdownCommand('bold');
        return;
      }
      if (k === 'i') {
        e.preventDefault();
        setActiveMdTextarea(ta.id);
        applyMarkdownCommand('italic');
        return;
      }
      if (k === 'k') {
        e.preventDefault();
        setActiveMdTextarea(ta.id);
        applyMarkdownCommand('link');
        return;
      }
    }

    // Smart auto-wrap when text is selected
    const pairMap = { '*': '*', '`': '`', '"': '"', '(': ')', '「': '」', '《': '》' };
    if (pairMap[e.key] && ta.selectionStart !== ta.selectionEnd && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      const selected = ta.value.slice(ta.selectionStart, ta.selectionEnd);
      replaceTextareaSelection(ta, `${e.key}${selected}${pairMap[e.key]}`, 1, 1);
      return;
    }

    // Smart Enter continuation for lists (- , * , 1. ) and blockquotes (> )
    if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.isComposing) {
      const pos = ta.selectionStart;
      if (pos !== ta.selectionEnd) return;
      const lineStart = ta.value.lastIndexOf('\n', pos - 1) + 1;
      const currentLine = ta.value.slice(lineStart, pos);

      const match = currentLine.match(/^(\s*)([-*]|>|(\d+)\.)(\s+)(.*)$/);
      if (!match) return;

      const [, indent, marker, numStr, space, rest] = match;
      e.preventDefault();

      // If user pressed Enter on an empty bullet/quote item, clear the prefix cleanly
      if (!rest.trim()) {
        ta.setSelectionRange(lineStart, pos);
        replaceTextareaSelection(ta, '', 0, 0);
        return;
      }

      const nextMarker = numStr ? `${parseInt(numStr, 10) + 1}.` : marker;
      const insertStr = `\n${indent}${nextMarker}${space}`;
      replaceTextareaSelection(ta, insertStr, insertStr.length, 0);
    }
  }

  function resetStudioTextInputs(mode) {
    if (mode === 'photo') {
      ['photo-caption-zh', 'photo-caption-en', 'photo-src'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      const promptEl = document.getElementById('photo-dropzone-prompt');
      const previewRow = document.getElementById('photo-preview-row');
      if (promptEl) promptEl.hidden = false;
      if (previewRow) previewRow.hidden = true;
      const input = document.getElementById('photo-file-input');
      if (input) input.value = '';
    } else {
      [
        'entry-title-zh', 'entry-title-en', 'entry-excerpt-zh', 'entry-excerpt-en', 'entry-markdown-zh', 'entry-markdown-en', 'entry-cover',
        'new-city-lookup', 'new-city-zh', 'new-city-en', 'new-country-zh', 'new-country-en', 'new-city-lat', 'new-city-lng', 'new-tagline-zh'
      ].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      updateMdCounters();
      const geoResults = document.getElementById('geocode-results');
      if (geoResults) geoResults.hidden = true;
      const locatedPill = document.getElementById('new-city-located-pill');
      if (locatedPill) locatedPill.hidden = true;
      state.showCityTechFields = false;
      updateNewCityTechVisibility();
      setGeocodeStatus('');
      const hint = document.getElementById('entry-cover-hint');
      if (hint) hint.hidden = true;
      const coverInput = document.getElementById('entry-cover-file');
      if (coverInput) coverInput.value = '';
    }
  }

  function exportCleanTravelsJson() {
    const cleanCities = state.cities.map((city) => ({
      ...city,
      entries: (city.entries || []).map(({ inlineMarkdown, coverPreviewUrl, ...rest }) => rest),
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

    const mapModeBtn = document.getElementById('btn-toggle-map-mode');
    if (mapModeBtn) {
      mapModeBtn.addEventListener('click', async () => {
        if (globeEngine) {
          await globeEngine.toggleMapMode();
          updateMapModeButtonLabel();
        }
      });
    }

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

    // Studio & GitHub Cloud Sync Controls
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

    // Cloudflare Relay Auth Controls
    const relayEyeBtn = document.getElementById('btn-relay-eye');
    const relayPassInput = document.getElementById('relay-passcode');
    if (relayEyeBtn && relayPassInput) {
      relayEyeBtn.addEventListener('click', () => {
        relayPassInput.type = relayPassInput.type === 'password' ? 'text' : 'password';
      });
    }

    const relayVerifyBtn = document.getElementById('btn-relay-verify');
    if (relayVerifyBtn) {
      relayVerifyBtn.addEventListener('click', async () => {
        const status = document.getElementById('relay-test-status');
        readRelayFormIntoConfig();
        status.classList.remove('is-ok');
        if (!ghSync.hasRelayPasscode()) {
          status.textContent = state.lang === 'zh' ? '请先输入口令或邀请码。' : 'Please enter a passcode first.';
          return;
        }
        status.textContent = state.lang === 'zh' ? '正在验证身份...' : 'Verifying passcode...';
        try {
          const v = await ghSync.verifyRelayPasscode(ghSync.relayAuth.passcode);
          const authorVal = (document.getElementById('relay-author').value || '').trim() || v.label || '';
          if (authorVal) document.getElementById('relay-author').value = authorVal;
          ghSync.saveRelayState({ role: v.role, author: authorVal });
          if (v.role === 'guest') state.relayBodyExpanded = false;
          syncRelayUI();
          syncTranslatorUI();
          status.classList.add('is-ok');
          status.textContent =
            v.role === 'admin'
              ? (state.lang === 'zh' ? '✓ 验证成功！已进入「站长直发模式」，发布后直接上线。' : '✓ Verified as Admin! Direct publishing enabled.')
              : (state.lang === 'zh'
                  ? `✓ 验证成功！欢迎${authorVal ? ' ' + authorVal : ''}，已进入「好友投稿模式」，提交后将生成审核单待站长批准。`
                  : `✓ Verified as Guest${authorVal ? ' (' + authorVal + ')' : ''}! Submissions will open a review PR.`);
        } catch (err) {
          ghSync.saveRelayState({ role: null });
          syncRelayUI();
          syncTranslatorUI();
          status.textContent = `✕ ${err.message}`;
        }
      });
    }

    const relayClearBtn = document.getElementById('btn-relay-clear');
    if (relayClearBtn) {
      relayClearBtn.addEventListener('click', () => {
        ghSync.clearRelayPasscode();
        if (relayPassInput) relayPassInput.value = '';
        syncRelayUI();
        syncTranslatorUI();
        const status = document.getElementById('relay-test-status');
        if (status) {
          status.classList.remove('is-ok');
          status.textContent = state.lang === 'zh' ? '已清除当前设备保存的口令。' : 'Passcode cleared from this browser.';
        }
      });
    }

    const switchLegacyBtn = document.getElementById('btn-toggle-legacy-gh');
    if (switchLegacyBtn) {
      switchLegacyBtn.addEventListener('click', () => {
        ghSync.saveRelayState({ forceLegacy: true });
        syncGitHubStatusUI();
      });
    }

    const relayToggleBodyBtn = document.getElementById('btn-relay-toggle-body');
    if (relayToggleBodyBtn) {
      relayToggleBodyBtn.addEventListener('click', () => {
        state.relayBodyExpanded = !state.relayBodyExpanded;
        syncRelayUI();
      });
    }

    const toggleCityTechBtn = document.getElementById('btn-toggle-city-tech');
    if (toggleCityTechBtn) {
      toggleCityTechBtn.addEventListener('click', () => {
        state.showCityTechFields = !state.showCityTechFields;
        updateNewCityTechVisibility();
      });
    }

    const photoExifDetails = document.getElementById('photo-exif-details');
    if (photoExifDetails) {
      photoExifDetails.addEventListener('toggle', () => {
        photoExifDetails.dataset.userToggled = '1';
      });
    }

    // Admin Magic Invite Link Generator
    const copyMagicBtn = document.getElementById('btn-copy-magic-link');
    if (copyMagicBtn) {
      copyMagicBtn.addEventListener('click', async () => {
        const codeEl = document.getElementById('admin-invite-code');
        const nameEl = document.getElementById('admin-invite-name');
        const statusEl = document.getElementById('admin-invite-status');
        const previewEl = document.getElementById('admin-invite-preview');
        const code = (codeEl && codeEl.value.trim()) || '';
        const name = (nameEl && nameEl.value.trim()) || '';

        if (!code) {
          if (statusEl) statusEl.textContent = state.lang === 'zh' ? '请先输入你在 Cloudflare 设置的好友邀请码' : 'Please enter a guest invite code first';
          if (codeEl) codeEl.focus();
          return;
        }

        const baseUrl = `${window.location.origin}${window.location.pathname}`;
        const qs = new URLSearchParams();
        qs.set('invite', code);
        if (name) qs.set('by', name);
        const magicUrl = `${baseUrl}?${qs.toString()}`;

        if (previewEl) {
          previewEl.value = magicUrl;
          previewEl.hidden = false;
        }

        let copied = false;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(magicUrl);
            copied = true;
          }
        } catch (_) {}

        if (!copied && previewEl) {
          previewEl.select();
          try { copied = document.execCommand('copy'); } catch (_) {}
        }

        if (statusEl) {
          statusEl.textContent = copied
            ? (state.lang === 'zh'
                ? `✓ 已复制${name ? '给 ' + name + ' 的' : ''}专属链接，直接发微信即可！`
                : `✓ Copied${name ? ' for ' + name : ''}! Ready to share.`)
            : (state.lang === 'zh' ? '已生成链接，请直接复制下方框内网址' : 'Link generated below — copy to share');
        }
      });
    }

    // Postcard Receipt Actions
    const receiptFlyBtn = document.getElementById('btn-receipt-fly');
    if (receiptFlyBtn) {
      receiptFlyBtn.addEventListener('click', flyGlobeToReceiptSpot);
    }
    const receiptAnotherBtn = document.getElementById('btn-receipt-another');
    if (receiptAnotherBtn) {
      receiptAnotherBtn.addEventListener('click', () => {
        hidePostcardReceipt();
      });
    }

    // Magic Invite Floating Welcome Bar Actions
    const magicOpenBtn = document.getElementById('btn-magic-open-studio');
    if (magicOpenBtn) {
      magicOpenBtn.addEventListener('click', () => {
        const bar = document.getElementById('magic-welcome-bar');
        if (bar) bar.hidden = true;
        openStudio('new-city');
      });
    }
    const magicCloseBtn = document.getElementById('btn-magic-close');
    if (magicCloseBtn) {
      magicCloseBtn.addEventListener('click', () => {
        const bar = document.getElementById('magic-welcome-bar');
        if (bar) bar.hidden = true;
      });
    }

    const eyeBtn = document.getElementById('btn-gh-eye');
    const tokenInput = document.getElementById('gh-token');
    if (eyeBtn && tokenInput) {
      eyeBtn.addEventListener('click', () => {
        tokenInput.type = tokenInput.type === 'password' ? 'text' : 'password';
      });
    }

    const aiEyeBtn = document.getElementById('btn-ai-eye');
    const aiKeyInput = document.getElementById('ai-gemini-key');
    if (aiEyeBtn && aiKeyInput) {
      aiEyeBtn.addEventListener('click', () => {
        aiKeyInput.type = aiKeyInput.type === 'password' ? 'text' : 'password';
      });
    }
    if (aiKeyInput) {
      aiKeyInput.addEventListener('change', readTranslatorConfigFromForm);
      aiKeyInput.addEventListener('input', readTranslatorConfigFromForm);
    }

    ['studio-auto-translate-toggle', 'ai-style-select', 'ai-model-select'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('change', readTranslatorConfigFromForm);
    });

    ['studio-city-select', 'photo-city-select', 'entry-date', 'photo-date', 'new-city-zh', 'new-city-en'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('change', updateContextPill);
        el.addEventListener('input', updateContextPill);
      }
    });

    ['btn-auto-translate', 'btn-auto-translate-photo'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', () => autoTranslateMissingStudioFields({ triggeredManually: true }));
      }
    });

    ['btn-polish-translation', 'btn-polish-photo'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', handleEditorialPolish);
      }
    });

    document.getElementById('btn-gh-test').addEventListener('click', async () => {
      const status = document.getElementById('gh-test-status');
      readGitHubFormIntoConfig();
      status.classList.remove('is-ok');
      status.textContent = state.lang === 'zh' ? '正在验证 GitHub 仓库与令牌权限...' : 'Verifying repository & token...';
      try {
        const info = await ghSync.testConnection(state.lang);
        status.classList.add('is-ok');
        status.textContent =
          state.lang === 'zh'
            ? `✓ 连接成功！已锁定仓库 ${info.fullName}（分支 ${ghSync.config.branch}），现在可以直接点击下方按钮一键发布了。`
            : `✓ Connected to ${info.fullName} (${ghSync.config.branch}). Ready for direct publishing!`;
        syncGitHubStatusUI();
      } catch (err) {
        status.textContent = `✕ ${err.message}`;
      }
    });

    document.getElementById('btn-gh-pull').addEventListener('click', async () => {
      const status = document.getElementById('gh-test-status');
      readGitHubFormIntoConfig();
      status.classList.remove('is-ok');
      status.textContent = state.lang === 'zh' ? '正在从 GitHub 拉取最新 travels.json...' : 'Pulling latest travels.json from GitHub...';
      try {
        const remoteCities = await ghSync.fetchLatestTravels(state.lang);
        if (!remoteCities) throw new Error(state.lang === 'zh' ? '云端未找到 data/travels.json' : 'data/travels.json not found');
        localStorage.removeItem(STORAGE_KEYS.drafts);
        state.cities = remoteCities;
        renderAllViews();
        status.classList.add('is-ok');
        status.textContent =
          state.lang === 'zh'
            ? `✓ 已同步云端最新数据（共 ${remoteCities.length} 座城市）。`
            : `✓ Synced latest cloud data (${remoteCities.length} cities).`;
      } catch (err) {
        status.textContent = `✕ ${err.message}`;
      }
    });

    document.getElementById('btn-gh-clear').addEventListener('click', () => {
      if (ghSync) ghSync.clearToken();
      document.getElementById('gh-token').value = '';
      syncGitHubStatusUI();
      const status = document.getElementById('gh-test-status');
      status.classList.remove('is-ok');
      status.textContent = state.lang === 'zh' ? '已从当前浏览器清除访问令牌。' : 'Token cleared from this browser.';
    });

    document.getElementById('btn-gh-publish').addEventListener('click', handleDirectGitHubPublish);

    // Local Photo Dropzone & Entry Cover Picker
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

    const coverInput = document.getElementById('entry-cover-file');
    if (coverInput) {
      coverInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
          handleLocalCoverSelected(e.target.files[0]);
        }
      });
    }

    const geocodeBtn = document.getElementById('btn-geocode-city');
    if (geocodeBtn) {
      geocodeBtn.addEventListener('click', handleGeocodeLookup);
    }
    const geocodeInput = document.getElementById('new-city-lookup');
    if (geocodeInput) {
      geocodeInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleGeocodeLookup();
        }
      });
    }

    document.getElementById('studio-form').addEventListener('submit', handleLocalPreviewSubmit);
    document.getElementById('btn-download-json').addEventListener('click', exportCleanTravelsJson);
    const dlZhBtn = document.getElementById('btn-download-md-zh');
    if (dlZhBtn) {
      dlZhBtn.addEventListener('click', () => {
        if (state.lastGeneratedMds && state.lastGeneratedMds.zh) {
          downloadFile(state.lastGeneratedMds.zh.filename, state.lastGeneratedMds.zh.content, 'text/markdown;charset=utf-8');
        }
      });
    }
    const dlEnBtn = document.getElementById('btn-download-md-en');
    if (dlEnBtn) {
      dlEnBtn.addEventListener('click', () => {
        if (state.lastGeneratedMds && state.lastGeneratedMds.en) {
          downloadFile(state.lastGeneratedMds.en.filename, state.lastGeneratedMds.en.content, 'text/markdown;charset=utf-8');
        }
      });
    }
    ['entry-markdown-zh', 'entry-markdown-en'].forEach((id) => {
      const ta = document.getElementById(id);
      if (!ta) return;
      ta.addEventListener('input', updateMdCounters);
      ta.addEventListener('focus', () => setActiveMdTextarea(id));
      ta.addEventListener('keydown', handleMarkdownTextareaKeydown);
    });

    ['entry-title-zh', 'entry-title-en', 'entry-excerpt-zh', 'entry-excerpt-en'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', () => {
          if (state.mdViewMode !== 'write') renderLiveMarkdownPreviews();
        });
      }
    });

    document.querySelectorAll('[data-md-cmd]').forEach((btn) => {
      btn.addEventListener('click', () => applyMarkdownCommand(btn.dataset.mdCmd));
    });

    document.querySelectorAll('[data-md-view-btn]').forEach((btn) => {
      btn.addEventListener('click', () => setMarkdownViewMode(btn.dataset.mdViewBtn));
    });

    const mdFullBtn = document.getElementById('btn-md-fullscreen');
    if (mdFullBtn) {
      mdFullBtn.addEventListener('click', () => toggleMarkdownFullscreen());
    }

    document.getElementById('btn-reset-drafts').addEventListener('click', async () => {
      localStorage.removeItem(STORAGE_KEYS.drafts);
      await loadTravelsData();
      renderAllViews();
      setStudioStatus(
        state.lang === 'zh' ? '已恢复为仓库中的原始 travels.json 数据。' : 'Restored original repository travels.json data.'
      );
    });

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
      } else if (state.mdFullscreen) {
        toggleMarkdownFullscreen(false);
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
    ghSync = new window.LancitoGitHubSync();
    translator = new window.LancitoTranslator();
    translator.setRelayProvider({
      isAvailable: () => Boolean(
        ghSync &&
        ghSync.isRelayActive() &&
        ghSync.relayStatus &&
        ghSync.relayStatus.hasGemini &&
        ghSync.hasRelayPasscode()
      ),
      getPasscode: () => (ghSync && ghSync.relayAuth && ghSync.relayAuth.passcode) || ''
    });
    applyTheme(state.theme);
    bindEvents();
    await Promise.all([loadTravelsData(), ghSync.probeRelay()]);
    await handleMagicInviteLink();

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
      onCitySelect: (city) => renderCityDrawer(city),
      onModeChange: () => updateMapModeButtonLabel()
    });

    applyLanguage(state.lang);
    await globeEngine.init(state.cities);
    handleInitialHash();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
