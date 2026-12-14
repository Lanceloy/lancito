/**
 * Lancito Travelogue — Core Application Logic (v1.4 GitHub Direct Cloud Publishing)
 */
(() => {
  const STORAGE_KEYS = {
    lang: 'lancito_lang',
    theme: 'lancito_theme',
    routes: 'lancito_show_routes',
    drafts: 'lancito_local_travels_draft_v1',
    composerAutosave: 'lancito_composer_autosave_v1',
    gazetteerView: 'lancito_gazetteer_view_v1'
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
      gazViewCountry: '☰ 按国归档',
      gazViewCards: '⊞ 卡片墙',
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
      studioIntro: '已接入云端发布通道，可直接在网页端<strong>上传实拍照片、排印双语游记并实时上线</strong>；也支持暂存本地预览或导出文稿备份。',
      relayDetected: '☁️ 云端安全发布通道已就绪（私密存储 · 零平台留存）',
      relayPasscodeLabel: '站长发布口令 / 好友投稿邀请码 *',
      relayAuthorLabel: '作者署名（好友投稿建议填写，如：Zeqing）',
      relayVerifyBtn: '验证并保存口令',
      relayClearBtn: '清除本地口令',
      relaySwitchLegacy: '高级：使用直连密钥发布',
      relaySwitchBack: '返回云端发布通道',
      relaySecurityNote: '🛡️ 主编口令将直接发布上线；好友通过邀请码寄出的明信片会先进入主编审阅队列，确认收录后即刻点亮主星图。',
      studioSubmitGuestBtn: '寄出旅途明信片',
      guestStudioTitle: '寄一张旅途明信片',
      guestStudioIntro: '选一座城市、放一张照片、写几句当时的心情——寄往 Lancito 编辑部，主编盖章收录后即刻点亮星图。',
      guestModeUpdate: '追加城市回忆',
      guestModeNew: '点亮一座新城市',
      guestModePhoto: '寄几张胶片图',
      studioTabJournal: '写游记 / 点亮城市',
      studioTabPhoto: '冲印胶片照片',
      guestTabJournal: '✉️ 寄一张明信片',
      guestTabPhoto: '🎞 寄几张胶片图',
      fieldEntryPhotos: '📷 先挑几张照片（最多 5 张 · 自动读取拍摄日期与 GPS 地点）',
      entryPhotosHint: '点击选择或拖入 1–5 张照片 · 首张自动作为封面，其余收入城市胶片墙',
      fieldSmartDest: '📍 选择或点亮一座城市（搜地名即可：已有城市自动追加，未收录自动点亮）',
      smartDestPlaceholder: '搜城市名，如：巴黎、张家界、京都、Hallstatt...',
      btnChangeDest: '换城市',
      studioTabManage: '🗂 管理已有内容',
      btnRestoreDraft: '一键恢复草稿',
      btnDiscardDraft: '丢弃',
      btnCancelEditEntry: '退出编辑',
      manageSelectCity: '选择要管理的城市',
      manageRefreshBtn: '↻ 刷新列表',
      manageCityInfoTitle: '📍 城市信息与坐标校准',
      manageRegeocodeBtn: '⌖ 按当前中文名重查坐标',
      manageCityCoverLabel: '城市封面路径 / URL',
      manageSaveCityBtn: '💾 保存城市修改并同步上线',
      manageDeleteCityBtn: '🗑 删除整座城市',
      manageEntriesTitle: '📖 已发布游记与记录',
      managePhotosTitle: '🎞 城市胶片照片墙管理',
      studioSaveEditBtn: '💾 保存游记修改并更新上线',
      resetAtlasFilters: '重置筛选',
      btnSharePoster: '生成海报',
      posterModalTitle: '杂志明信片海报',
      posterStyleWarm: '暖纸杂志 · Kinfolk',
      posterStyleEmerald: '复古墨绿 · Emerald',
      posterStyleFilm: '暗房胶片 · Film',
      posterGenerating: '正在排印高清杂志明信片...',
      posterWechatHint: '📱 微信 / 手机端可直接长按上方海报保存或转发给好友，扫码即直达地球仪对应城市。',
      posterDownloadBtn: '⬇ 下载高清海报 (PNG)',
      posterCopyLinkBtn: '🔗 复制直达链接',
      prevStopLabel: '← 上一站',
      nextStopLabel: '下一站 →',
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
      ghDisconnected: '高级直连发布通道：未配置（点此展开）',
      ghConnected: (repo) => `直连存储库已就绪：${repo}`,
      ghConfigToggle: '连接设置 ▾',
      ghOwner: '存储账号用户名',
      ghRepo: '存储库名称',
      ghBranch: '发布分支',
      ghTokenLabel: '个人访问密钥 (Access Token)',
      aiKeyLabel: '杂志风 AI 润色翻译 Key（Gemini API Key · 可选，不填默认用内置免费自动翻译）',
      ghCompressLabel: '上传前智能压缩大图至 2K（自动保留已读取的 EXIF 焦段与光圈，加载更快）',
      ghTestBtn: '保存并测试连接',
      ghPullBtn: '同步最新线上内容',
      ghClearBtn: '清除本地密钥',
      ghSecurityNote: '🔒 访问密钥仅保存在当前设备的浏览器本地，绝不会上传至任何第三方服务器。',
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
      studioPublishBtn: '发布并同步上线',
      studioPreviewBtn: '暂存本地预览',
      studioFallbackLabel: '文稿备份：',
      studioDownloadJson: '导出全站数据 (.json)',
      studioDownloadMdZh: '导出中文文稿 (.md)',
      studioDownloadMdEn: '导出英文文稿 (.md)',
      studioResetDrafts: '重置本地预览',
      langFallbackNotice: '提示：该篇游记当前提供原文版本，双语译文持续补充中。',
      sameCitySeries: '同城更多更新记录',
      noResults: '暂无符合条件的记录。',
      fileProtocolWarn: '检测到当前通过本地文件直接打开，浏览器会拦截本地文稿读取。部署上线后即可完整浏览全文。'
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
      gazViewCountry: '☰ By Country',
      gazViewCards: '⊞ Card Wall',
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
      studioIntro: 'Publish <strong>photos and bilingual travel dispatches directly from this studio</strong>—or preview locally and export backups anytime.',
      relayDetected: '☁️ Secure Cloud Publishing Active (Private Storage · Zero Platform Retention)',
      relayPasscodeLabel: 'Admin Passcode / Friend Invite Code *',
      relayAuthorLabel: 'Author Name (Recommended for guest submissions)',
      relayVerifyBtn: 'Verify & Save Passcode',
      relayClearBtn: 'Forget Passcode',
      relaySwitchLegacy: 'Advanced: Direct Token Mode',
      relaySwitchBack: 'Back to Cloud Publishing',
      relaySecurityNote: '🛡️ Admin passcode publishes live immediately; friend postcards enter the editor review queue before lighting up on the atlas.',
      studioSubmitGuestBtn: 'Send Travel Postcard',
      guestStudioTitle: 'Send a Travel Postcard',
      guestStudioIntro: 'Pick a city, attach a photo, and jot down a moment—sent to the Lancito editorial desk to be pinned onto the atlas.',
      guestModeUpdate: 'Add a City Memory',
      guestModeNew: 'Pin a New City',
      guestModePhoto: 'Send Film Photos',
      studioTabJournal: 'Write Story / Pin City',
      studioTabPhoto: 'Develop Film Photos',
      guestTabJournal: '✉️ Send a Postcard',
      guestTabPhoto: '🎞 Send Film Photos',
      fieldEntryPhotos: '📷 Pick Photos First (Up to 5 · auto-reads date & GPS location)',
      entryPhotosHint: 'Tap or drop 1–5 photos · First becomes cover, rest join the city gallery',
      fieldSmartDest: '📍 Pick or Pin a City (Search any place: existing cities append, new ones pin)',
      smartDestPlaceholder: 'Search any city, e.g. Paris, Kyoto, Hallstatt...',
      btnChangeDest: 'Change',
      studioTabManage: '🗂 Manage Content',
      btnRestoreDraft: 'Restore Draft',
      btnDiscardDraft: 'Discard',
      btnCancelEditEntry: 'Exit Edit Mode',
      manageSelectCity: 'Select City to Manage',
      manageRefreshBtn: '↻ Refresh',
      manageCityInfoTitle: '📍 City Info & Coordinate Calibration',
      manageRegeocodeBtn: '⌖ Re-lookup Coords',
      manageCityCoverLabel: 'City Cover Path / URL',
      manageSaveCityBtn: '💾 Save City Changes',
      manageDeleteCityBtn: '🗑 Delete Entire City',
      manageEntriesTitle: '📖 Published Travelogues & Updates',
      managePhotosTitle: '🎞 City Film Gallery',
      studioSaveEditBtn: '💾 Save Edited Travelogue',
      resetAtlasFilters: 'Reset Filters',
      btnSharePoster: 'Share Poster',
      posterModalTitle: 'Editorial Postcard Poster',
      posterStyleWarm: 'Warm Paper · Kinfolk',
      posterStyleEmerald: 'Botanical · Emerald',
      posterStyleFilm: 'Darkroom · Film',
      posterGenerating: 'Typesetting high-res postcard poster...',
      posterWechatHint: '📱 On mobile / WeChat, long-press the poster above to save or share directly.',
      posterDownloadBtn: '⬇ Download PNG Poster',
      posterCopyLinkBtn: '🔗 Copy Direct Link',
      prevStopLabel: '← Previous Stop',
      nextStopLabel: 'Next Stop →',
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
      ghDisconnected: 'Direct Publishing Channel: Not Configured',
      ghConnected: (repo) => `Direct Channel Ready: ${repo}`,
      ghConfigToggle: 'Settings ▾',
      ghOwner: 'Account Username',
      ghRepo: 'Repository Name',
      ghBranch: 'Branch',
      ghTokenLabel: 'Fine-grained Personal Access Token',
      aiKeyLabel: 'Editorial AI Translation Key (Gemini API Key · Optional; uses built-in free translator if blank)',
      ghCompressLabel: 'Smart-compress large photos to 2K before upload (keeps extracted EXIF intact)',
      ghTestBtn: 'Save & Test Connection',
      ghPullBtn: 'Sync Latest Online Content',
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
      studioPublishBtn: 'Publish & Go Live',
      studioPreviewBtn: 'Preview on This Device',
      studioFallbackLabel: 'Backup:',
      studioDownloadJson: 'Export Atlas (.json)',
      studioDownloadMdZh: 'Export ZH (.md)',
      studioDownloadMdEn: 'Export EN (.md)',
      studioResetDrafts: 'Reset Local Preview',
      langFallbackNotice: 'Note: Displaying available original edition while bilingual translation is in progress.',
      sameCitySeries: 'More Updates From This City',
      noResults: 'No matching entries found.',
      fileProtocolWarn: 'Local file:// mode detected. Browsers block local file reads—deploy online to read full articles.'
    }
  };

  const savedRoutesPref = localStorage.getItem(STORAGE_KEYS.routes);

  const state = {
    lang: localStorage.getItem(STORAGE_KEYS.lang) || 'zh',
    theme: ['light', 'emerald', 'dark'].includes(localStorage.getItem(STORAGE_KEYS.theme)) ? localStorage.getItem(STORAGE_KEYS.theme) : 'light',
    showRoutes: savedRoutesPref === null ? true : savedRoutesPref === 'true',
    cities: [],
    remoteFingerprint: '',
    selectedCityId: null,
    activeReaderContext: null,
    journalFilter: 'all',
    gazetteerStatus: 'all',
    gazetteerSearch: '',
    gazetteerView: localStorage.getItem(STORAGE_KEYS.gazetteerView) === 'cards' ? 'cards' : 'country',
    gazetteerOpenCountries: null,
    gazetteerCardsExpanded: false,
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
    mdFullscreen: false,
    studioTab: 'journal',
    destTarget: { type: null, cityId: null },
    pendingEntryPhotos: [],
    pendingFilmPhotos: [],
    pendingInlineImages: [],
    editingEntry: null,
    autosaveTimer: null,
    atlasYearFilter: 'all',
    atlasAuthorFilter: 'all',
    posterContext: null,
    posterStyle: 'warm',
    posterLang: null,
    posterDataUrl: ''
  };

  let globeEngine = null;
  let contactSheet = null;
  let ghSync = null;
  let translator = null;
  let posterGen = null;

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

  function enhanceProgressiveImages(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll('img.img-progressive').forEach((img) => {
      const wrap = img.closest('.img-skeleton-wrap');
      const reveal = () => {
        img.classList.add('is-loaded');
        if (wrap) wrap.classList.add('is-loaded');
      };
      if (img.complete && img.naturalWidth > 0) {
        requestAnimationFrame(reveal);
      } else {
        img.addEventListener('load', reveal, { once: true });
        img.addEventListener('error', reveal, { once: true });
      }
    });
  }

  function attachImageFallbacks(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll('img[data-fallback-label]').forEach((img) => {
      img.addEventListener('error', () => {
        const label = img.getAttribute('data-fallback-label') || 'Lancito';
        if (img.parentElement) {
          img.parentElement.classList.remove('img-skeleton-wrap');
          img.parentElement.innerHTML = buildFallbackCover(label);
        }
      });
    });
    enhanceProgressiveImages(rootEl);
  }

  function applyTheme(theme) {
    const safeTheme = ['light', 'emerald', 'dark'].includes(theme) ? theme : 'light';
    state.theme = safeTheme;
    document.documentElement.setAttribute('data-theme', safeTheme);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, safeTheme);
    } catch (_) {}

    document.querySelectorAll('[data-theme-choice]').forEach((btn) => {
      const active = btn.dataset.themeChoice === safeTheme;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const metaColors = {
      light: '#F7F3EB',
      emerald: '#12211B',
      dark: '#171411'
    };
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', metaColors[safeTheme] || '#F7F3EB');
    if (globeEngine) globeEngine.setTheme(safeTheme);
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

    const readerLangBtn = document.getElementById('reader-lang-btn');
    if (readerLangBtn) readerLangBtn.textContent = lang === 'zh' ? 'EN' : '中';

    renderAtlasFilterBar();

    if (state.activeReaderContext) {
      openReader(state.activeReaderContext.cityId, state.activeReaderContext.entryId, false, true);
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
    const isNewDest = state.destTarget && state.destTarget.type === 'new';

    if (!isNewDest) {
      techWrap.hidden = true;
      if (toggleBtn) toggleBtn.hidden = true;
      return;
    }

    if (toggleBtn) {
      toggleBtn.hidden = false;
      toggleBtn.textContent = state.showCityTechFields
        ? (state.lang === 'zh' ? '收起坐标 ▴' : 'Hide Coords ▴')
        : t('btnTweakCoords');
    }

    techWrap.hidden = !state.showCityTechFields;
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

    // Friendly tab labels for guests vs admin
    document.querySelectorAll('[data-studio-tab]').forEach((btn) => {
      const tab = btn.dataset.studioTab;
      if (tab === 'journal') btn.textContent = isGuest ? t('guestTabJournal') : t('studioTabJournal');
      if (tab === 'photo') btn.textContent = isGuest ? t('guestTabPhoto') : t('studioTabPhoto');
      if (tab === 'manage') btn.textContent = t('studioTabManage');
    });
    if (isGuest && state.studioTab === 'manage') {
      setStudioTab('journal');
    }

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
        publishBtnSpan.textContent = state.editingEntry
          ? t('studioSaveEditBtn')
          : role === 'guest'
            ? t('studioSubmitGuestBtn')
            : t('studioPublishBtn');
      }
    } else if (publishBtnSpan) {
      publishBtnSpan.textContent = state.editingEntry ? t('studioSaveEditBtn') : t('studioPublishBtn');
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

  // ---------- v2.5 Year & Author Atlas Filter Engine ----------
  function extractYear(dateStr) {
    const m = String(dateStr || '').match(/^(\d{4})/);
    return m ? m[1] : '';
  }

  function getCityYears(city) {
    const set = new Set();
    if (!city) return set;
    (city.entries || []).forEach((e) => {
      const y = extractYear(e && e.date);
      if (y) set.add(y);
    });
    (city.photos || []).forEach((p) => {
      const y = extractYear(p && p.date);
      if (y) set.add(y);
    });
    return set;
  }

  function getCityGuestAuthors(city) {
    const set = new Set();
    if (!city) return set;
    (city.entries || []).forEach((e) => {
      if (e && e.author && String(e.author).trim()) set.add(String(e.author).trim());
    });
    (city.photos || []).forEach((p) => {
      if (p && p.author && String(p.author).trim()) set.add(String(p.author).trim());
    });
    return set;
  }

  function cityHasOwnerContent(city) {
    const entries = Array.isArray(city.entries) ? city.entries : [];
    const photos = Array.isArray(city.photos) ? city.photos : [];
    if (!entries.length && !photos.length) return true;
    const hasOwnerEntry = entries.some((e) => !e || !e.author);
    const hasOwnerPhoto = photos.some((p) => !p || !p.author);
    return hasOwnerEntry || hasOwnerPhoto;
  }

  function entryMatchesAtlasFilters(entry) {
    if (state.atlasYearFilter !== 'all') {
      if (extractYear(entry && entry.date) !== state.atlasYearFilter) return false;
    }
    if (state.atlasAuthorFilter === 'owner') {
      if (entry && entry.author) return false;
    } else if (state.atlasAuthorFilter === 'guests') {
      if (!entry || !entry.author) return false;
    } else if (state.atlasAuthorFilter !== 'all') {
      if (!entry || String(entry.author || '').trim() !== state.atlasAuthorFilter) return false;
    }
    return true;
  }

  function cityMatchesAtlasFilters(city) {
    if (state.atlasYearFilter !== 'all') {
      const years = getCityYears(city);
      if (!years.has(state.atlasYearFilter)) return false;
    }
    if (state.atlasAuthorFilter === 'owner') {
      if (!cityHasOwnerContent(city)) return false;
    } else if (state.atlasAuthorFilter === 'guests') {
      if (getCityGuestAuthors(city).size === 0) return false;
    } else if (state.atlasAuthorFilter !== 'all') {
      if (!getCityGuestAuthors(city).has(state.atlasAuthorFilter)) return false;
    }
    return true;
  }

  function getFilteredCities() {
    if (state.atlasYearFilter === 'all' && state.atlasAuthorFilter === 'all') {
      return state.cities;
    }
    return state.cities.filter(cityMatchesAtlasFilters);
  }

  function renderAtlasFilterBar() {
    const yearWrap = document.getElementById('atlas-year-filters');
    const authorWrap = document.getElementById('atlas-author-filters');
    const summaryEl = document.getElementById('atlas-filter-summary');
    const summaryText = document.getElementById('atlas-filter-summary-text');
    if (!yearWrap || !authorWrap) return;

    const yearsSet = new Set();
    const authorsSet = new Set();
    state.cities.forEach((c) => {
      getCityYears(c).forEach((y) => yearsSet.add(y));
      getCityGuestAuthors(c).forEach((a) => authorsSet.add(a));
    });

    const years = Array.from(yearsSet).sort((a, b) => b.localeCompare(a));
    const authors = Array.from(authorsSet).sort();

    if (state.atlasYearFilter !== 'all' && !yearsSet.has(state.atlasYearFilter)) {
      state.atlasYearFilter = 'all';
    }
    if (!['all', 'owner', 'guests'].includes(state.atlasAuthorFilter) && !authorsSet.has(state.atlasAuthorFilter)) {
      state.atlasAuthorFilter = 'all';
    }

    const yearLabel = state.lang === 'zh' ? '年份：' : 'Year:';
    const allYearsLabel = state.lang === 'zh' ? '全部年份' : 'All Years';
    yearWrap.innerHTML =
      `<span class="atlas-filter-label">${yearLabel}</span>` +
      `<button type="button" class="atlas-filter-chip${state.atlasYearFilter === 'all' ? ' is-active' : ''}" data-atlas-year="all">${allYearsLabel}</button>` +
      years
        .map(
          (y) =>
            `<button type="button" class="atlas-filter-chip${state.atlasYearFilter === y ? ' is-active' : ''}" data-atlas-year="${escapeHtml(y)}">${escapeHtml(y)}</button>`
        )
        .join('');

    const authorLabel = state.lang === 'zh' ? '视角：' : 'Author:';
    const authorOptions = [
      { key: 'all', label: state.lang === 'zh' ? '全部足迹' : 'All' },
      { key: 'owner', label: state.lang === 'zh' ? '主编足迹' : 'Editor' }
    ];
    if (authors.length > 0) {
      authorOptions.push({ key: 'guests', label: state.lang === 'zh' ? '好友明信片' : 'Friends' });
      authors.forEach((a) => authorOptions.push({ key: a, label: `by ${a}` }));
    }

    authorWrap.innerHTML =
      `<span class="atlas-filter-label">${authorLabel}</span>` +
      authorOptions
        .map(
          (opt) =>
            `<button type="button" class="atlas-filter-chip${state.atlasAuthorFilter === opt.key ? ' is-active' : ''}" data-atlas-author="${escapeHtml(opt.key)}">${escapeHtml(opt.label)}</button>`
        )
        .join('');

    yearWrap.querySelectorAll('[data-atlas-year]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.atlasYearFilter = btn.dataset.atlasYear;
        applyAtlasFilters();
      });
    });

    authorWrap.querySelectorAll('[data-atlas-author]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.atlasAuthorFilter = btn.dataset.atlasAuthor;
        applyAtlasFilters();
      });
    });

    const isFiltered = state.atlasYearFilter !== 'all' || state.atlasAuthorFilter !== 'all';
    if (summaryEl && summaryText) {
      summaryEl.hidden = !isFiltered;
      if (isFiltered) {
        const matchedCount = getFilteredCities().length;
        summaryText.textContent =
          state.lang === 'zh'
            ? `已筛选显示 ${matchedCount} / ${state.cities.length} 座城市`
            : `Showing ${matchedCount} of ${state.cities.length} cities`;
      }
    }
  }

  function applyAtlasFilters() {
    renderAtlasFilterBar();
    renderStats();
    renderCityRail();
    renderJournalGrid();
    renderGazetteer();
    if (globeEngine) {
      globeEngine.renderCities(getFilteredCities());
    }
  }

  function renderAllViews(selectedCity = null) {
    renderAtlasFilterBar();
    renderStats();
    renderCityRail();
    renderJournalGrid();
    renderGazetteer();
    populateStudioCitySelect(selectedCity ? selectedCity.id : null);
    if (globeEngine) {
      globeEngine.renderCities(getFilteredCities());
      if (selectedCity) globeEngine.selectCity(selectedCity);
    }
    if (contactSheet) contactSheet.refresh();
  }

  function renderStats() {
    const visibleCities = getFilteredCities();
    const citiesCount = visibleCities.length;
    const countrySet = new Set(visibleCities.map((c) => c.country && c.country.en).filter(Boolean));
    const entriesCount = visibleCities.reduce((sum, c) => {
      const entries = Array.isArray(c.entries) ? c.entries : [];
      return sum + entries.filter(entryMatchesAtlasFilters).length;
    }, 0);

    document.getElementById('stat-cities').textContent = citiesCount;
    document.getElementById('stat-countries').textContent = countrySet.size;
    document.getElementById('stat-entries').textContent = entriesCount;
  }

  function renderCityRail() {
    const rail = document.getElementById('city-rail');
    if (!rail) return;

    const sorted = [...getFilteredCities()].sort((a, b) => Number(isCityPublished(b)) - Number(isCityPublished(a)));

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
      ? `<div class="drawer-cover img-skeleton-wrap"><img class="img-progressive" src="${escapeHtml(coverUrl)}" alt="${escapeHtml(cityLabel)}" decoding="async" data-fallback-label="${escapeHtml(cityLabel)}" /></div>`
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
        <button type="button" class="text-btn" id="drawer-poster-btn">${state.lang === 'zh' ? '🎴 分享明信片海报' : '🎴 Share Poster'}</button>
        ${!isGuestPostcardMode() ? `<button type="button" class="text-btn" id="drawer-manage-btn">${state.lang === 'zh' ? '⚙️ 编辑 / 管理此城' : '⚙️ Manage City'}</button>` : ''}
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
    const drawerPosterBtn = document.getElementById('drawer-poster-btn');
    if (drawerPosterBtn) {
      drawerPosterBtn.addEventListener('click', () => openPosterModalForCity(city));
    }
    const manageBtn = document.getElementById('drawer-manage-btn');
    if (manageBtn) {
      manageBtn.addEventListener('click', () => openStudio('manage', city.id));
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
      .filter(({ city, entry }) => (state.journalFilter === 'all' || city.region === state.journalFilter) && entryMatchesAtlasFilters(entry))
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
            <div class="journal-cover${cover ? ' img-skeleton-wrap' : ''}" data-open-city="${escapeHtml(city.id)}" data-open-entry="${escapeHtml(entry.id)}">
              ${
                cover
                  ? `<img class="img-progressive" src="${escapeHtml(cover)}" alt="${escapeHtml(localize(entry.title))}" loading="lazy" decoding="async" data-fallback-label="${escapeHtml(cityLabel)}" />`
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

  function syncGazetteerViewSwitchUI() {
    document.querySelectorAll('[data-gazetteer-view]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.gazetteerView === state.gazetteerView);
    });
  }

  function bindGazetteerItemInteractions(container) {
    if (!container) return;

    container.querySelectorAll('[data-gallery-city]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (contactSheet) contactSheet.open(btn.dataset.galleryCity);
      });
    });

    container.querySelectorAll('[data-gazetteer-city]').forEach((el) => {
      const activate = () => {
        const city = state.cities.find((c) => c.id === el.dataset.gazetteerCity);
        if (city && globeEngine) {
          document.getElementById('atlas-hero').scrollIntoView({ behavior: 'smooth' });
          setTimeout(() => globeEngine.selectCity(city), 350);
        }
      };
      el.addEventListener('click', activate);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });
    });
  }

  function buildCountryGroups(cities) {
    const map = new Map();
    cities.forEach((city) => {
      const key =
        (city.country && (city.country.en || city.country.zh)) ||
        'Other';
      if (!map.has(key)) {
        map.set(key, {
          key,
          label: localize(city.country, key),
          cities: [],
          publishedCount: 0
        });
      }
      const grp = map.get(key);
      grp.cities.push(city);
      if (isCityPublished(city)) grp.publishedCount += 1;
    });

    const groups = Array.from(map.values());
    groups.forEach((grp) => {
      grp.cities.sort((a, b) => {
        const pubDiff = Number(isCityPublished(b)) - Number(isCityPublished(a));
        if (pubDiff !== 0) return pubDiff;
        const eDiff = (Array.isArray(b.entries) ? b.entries.length : 0) - (Array.isArray(a.entries) ? a.entries.length : 0);
        if (eDiff !== 0) return eDiff;
        const pDiff = (contactSheet ? contactSheet.getPhotoCount(b) : 0) - (contactSheet ? contactSheet.getPhotoCount(a) : 0);
        if (pDiff !== 0) return pDiff;
        return localize(a.name).localeCompare(localize(b.name));
      });
    });

    groups.sort((a, b) => {
      if (b.publishedCount !== a.publishedCount) return b.publishedCount - a.publishedCount;
      if (b.cities.length !== a.cities.length) return b.cities.length - a.cities.length;
      return a.label.localeCompare(b.label);
    });

    return groups;
  }

  function updateGazetteerToggleAllLabel(groups, forceOpenAll) {
    const toggleAllBtn = document.getElementById('btn-gazetteer-toggle-all');
    if (!toggleAllBtn) return;
    if (state.gazetteerView !== 'country' || groups.length <= 1) {
      toggleAllBtn.hidden = true;
      return;
    }
    toggleAllBtn.hidden = false;
    const allOpen =
      forceOpenAll ||
      (state.gazetteerOpenCountries instanceof Set &&
        groups.every((g) => state.gazetteerOpenCountries.has(g.key)));
    toggleAllBtn.dataset.nextAction = allOpen ? 'collapse' : 'expand';
    toggleAllBtn.textContent = allOpen
      ? (state.lang === 'zh' ? '全部收起 ▴' : 'Collapse All ▴')
      : (state.lang === 'zh' ? '全部展开 ▾' : 'Expand All ▾');
  }

  function renderGazetteer() {
    const grid = document.getElementById('gazetteer-grid');
    const stage = document.getElementById('gazetteer-stage');
    const ledgerBar = document.getElementById('gazetteer-ledger-bar');
    const ledgerSummary = document.getElementById('gazetteer-ledger-summary');
    const toggleAllBtn = document.getElementById('btn-gazetteer-toggle-all');
    const fadeFooter = document.getElementById('gazetteer-fade-footer');
    const expandBtn = document.getElementById('btn-gazetteer-expand');
    if (!grid) return;

    syncGazetteerViewSwitchUI();

    const query = state.gazetteerSearch.trim().toLowerCase();
    const filtered = getFilteredCities().filter((city) => {
      const published = isCityPublished(city);
      if (state.gazetteerStatus === 'published' && !published) return false;
      if (state.gazetteerStatus === 'footprint' && published) return false;
      if (!query) return true;
      const haystack = [
        city.name && city.name.zh,
        city.name && city.name.en,
        city.country && city.country.zh,
        city.country && city.country.en,
        city.tagline && city.tagline.zh,
        city.tagline && city.tagline.en
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });

    if (!filtered.length) {
      grid.classList.remove('is-country-view');
      if (stage) stage.classList.remove('is-clamped');
      if (ledgerBar) ledgerBar.hidden = true;
      if (fadeFooter) fadeFooter.hidden = true;
      grid.innerHTML = `<p class="timeline-excerpt">${t('noResults')}</p>`;
      return;
    }

    const groups = buildCountryGroups(filtered);
    const hasActiveFilter = Boolean(
      query ||
        state.gazetteerStatus !== 'all' ||
        state.atlasYearFilter !== 'all' ||
        state.atlasAuthorFilter !== 'all'
    );

    if (ledgerBar && ledgerSummary) {
      ledgerBar.hidden = false;
      const publishedTotal = filtered.filter((c) => isCityPublished(c)).length;
      ledgerSummary.textContent =
        state.lang === 'zh'
          ? `共 ${groups.length} 个国家 · ${filtered.length} 座城市（${publishedTotal} 座已成文）`
          : `${groups.length} ${groups.length === 1 ? 'Country' : 'Countries'} · ${filtered.length} ${filtered.length === 1 ? 'City' : 'Cities'} (${publishedTotal} published)`;
    }

    // ---------- View A: Country Accordion + Compact 1-Row Editorial Index ----------
    if (state.gazetteerView === 'country') {
      grid.classList.add('is-country-view');
      if (stage) stage.classList.remove('is-clamped');
      if (fadeFooter) fadeFooter.hidden = true;

      const defaultOpenKeys = new Set(groups.slice(0, 2).map((g) => g.key));
      const isGroupOpen = (key) => {
        if (hasActiveFilter) return true;
        if (state.gazetteerOpenCountries instanceof Set) {
          return state.gazetteerOpenCountries.has(key);
        }
        return defaultOpenKeys.has(key);
      };

      grid.innerHTML = groups
        .map((grp) => {
          const openAttr = isGroupOpen(grp.key) ? ' open' : '';
          const cityNamesPreview = grp.cities.map((c) => localize(c.name)).join(' · ');
          const statsText =
            state.lang === 'zh'
              ? grp.publishedCount > 0
                ? `${grp.cities.length} 座城市 · ${grp.publishedCount} 已成文`
                : `${grp.cities.length} 座城市`
              : grp.publishedCount > 0
                ? `${grp.cities.length} ${grp.cities.length === 1 ? 'city' : 'cities'} · ${grp.publishedCount} published`
                : `${grp.cities.length} ${grp.cities.length === 1 ? 'city' : 'cities'}`;

          const rowsHtml = grp.cities
            .map((city) => {
              const published = isCityPublished(city);
              const count = Array.isArray(city.entries) ? city.entries.length : 0;
              const photoCount = contactSheet ? contactSheet.getPhotoCount(city) : 0;
              return `
                <div class="gazetteer-index-row" data-gazetteer-city="${escapeHtml(city.id)}" tabindex="0" role="button">
                  <div class="gazetteer-index-city">
                    <span class="dot ${published ? 'dot-published' : 'dot-footprint'}"></span>
                    <span class="gazetteer-index-city-name">${escapeHtml(localize(city.name))}</span>
                  </div>
                  <div class="gazetteer-index-tagline">${escapeHtml(localize(city.tagline))}</div>
                  <div class="gazetteer-index-coords">${formatCoords(city.lat, city.lng)}</div>
                  <div class="gazetteer-index-actions">
                    <button type="button" class="gazetteer-film-btn${photoCount > 0 ? ' has-photos' : ''}" data-gallery-city="${escapeHtml(city.id)}" title="${t('drawerOpenGallery')}">
                      <span>🎞</span>
                      <span>${photoCount > 0 ? photoCount : '+'}</span>
                    </button>
                    <span class="gazetteer-index-meta${published ? ' is-published' : ''}">${count > 0 ? t('updatesCount', count) : '→'}</span>
                  </div>
                </div>
              `;
            })
            .join('');

          return `
            <details class="gazetteer-country-group" data-country-key="${escapeHtml(grp.key)}"${openAttr}>
              <summary class="gazetteer-country-summary">
                <div class="gazetteer-country-head-left">
                  <span class="gazetteer-country-name">${escapeHtml(grp.label)}</span>
                  <span class="gazetteer-country-stats${grp.publishedCount > 0 ? ' has-published' : ''}">${escapeHtml(statsText)}</span>
                  <span class="gazetteer-country-preview">${escapeHtml(cityNamesPreview)}</span>
                </div>
                <span class="gazetteer-country-chevron" aria-hidden="true">▾</span>
              </summary>
              <div class="gazetteer-index-list">
                ${rowsHtml}
              </div>
            </details>
          `;
        })
        .join('');

      updateGazetteerToggleAllLabel(groups, hasActiveFilter);

      // Sync user manual open/close toggles cleanly into state
      grid.querySelectorAll('.gazetteer-country-group').forEach((det) => {
        det.addEventListener('toggle', () => {
          if (hasActiveFilter) return;
          if (!(state.gazetteerOpenCountries instanceof Set)) {
            state.gazetteerOpenCountries = new Set(defaultOpenKeys);
          }
          const k = det.dataset.countryKey;
          if (det.open) state.gazetteerOpenCountries.add(k);
          else state.gazetteerOpenCountries.delete(k);
          updateGazetteerToggleAllLabel(groups, false);
        });
      });

      bindGazetteerItemInteractions(grid);
      return;
    }

    // ---------- View B: Card Wall with Default 2-Row Clamp + Warm Paper Fade ----------
    grid.classList.remove('is-country-view');
    if (toggleAllBtn) toggleAllBtn.hidden = true;

    const sortedCards = [...filtered].sort((a, b) => {
      const pubDiff = Number(isCityPublished(b)) - Number(isCityPublished(a));
      if (pubDiff !== 0) return pubDiff;
      const eDiff = (Array.isArray(b.entries) ? b.entries.length : 0) - (Array.isArray(a.entries) ? a.entries.length : 0);
      if (eDiff !== 0) return eDiff;
      return (contactSheet ? contactSheet.getPhotoCount(b) : 0) - (contactSheet ? contactSheet.getPhotoCount(a) : 0);
    });

    const clampLimit = window.innerWidth <= 720 ? 4 : 8;
    const shouldClamp = !hasActiveFilter && !state.gazetteerCardsExpanded && sortedCards.length > clampLimit;
    const visibleCards = shouldClamp ? sortedCards.slice(0, clampLimit) : sortedCards;

    grid.innerHTML = visibleCards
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

    if (stage) stage.classList.toggle('is-clamped', shouldClamp);

    if (fadeFooter && expandBtn) {
      if (!hasActiveFilter && sortedCards.length > clampLimit) {
        fadeFooter.hidden = false;
        const hiddenCount = sortedCards.length - clampLimit;
        expandBtn.textContent = shouldClamp
          ? state.lang === 'zh'
            ? `展开其余 ${hiddenCount} 座城市档案 ▾`
            : `Show ${hiddenCount} More Cities ▾`
          : state.lang === 'zh'
            ? `收起档案（仅显示前 ${clampLimit} 座）▴`
            : `Collapse to Top ${clampLimit} ▴`;
      } else {
        fadeFooter.hidden = true;
      }
    }

    bindGazetteerItemInteractions(grid);
  }

    function getAllPublishedStoriesSorted() {
    const list = [];
    state.cities.forEach((city) => {
      if (!Array.isArray(city.entries)) return;
      city.entries.forEach((entry) => {
        if (entry.markdown || entry.inlineMarkdown) {
          list.push({ city, entry });
        }
      });
    });
    return list.sort((a, b) => (b.entry.date || '').localeCompare(a.entry.date || ''));
  }

  function estimateReadingTime(rawMd = '', lang = 'zh') {
    const plain = String(rawMd || '')
      .replace(/!\[[^\]]*\]\([^\x29]*\)/g, '')
      .replace(/[#>*_\x60\-]/g, ' ')
      .trim();
    if (!plain) return '';
    if (lang === 'zh') {
      const chars = plain.replace(/\s+/g, '').length;
      const mins = Math.max(1, Math.round(chars / 350));
      return `约 ${mins} 分钟阅读`;
    }
    const words = plain.split(/\s+/).filter(Boolean).length;
    const mins = Math.max(1, Math.round(words / 200));
    return `${mins} min read`;
  }

  function updateReaderScrollProgress() {
    const shell = document.getElementById('reader-shell');
    const fill = document.getElementById('reader-progress-fill');
    if (!shell || !fill) return;
    const maxScroll = shell.scrollHeight - shell.clientHeight;
    const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (shell.scrollTop / maxScroll) * 100)) : 0;
    fill.style.width = `${pct.toFixed(1)}%`;
  }

  async function openReader(cityId, entryId, updateHash = true, preserveScroll = false) {
    const city = state.cities.find((c) => c.id === cityId);
    if (!city || !Array.isArray(city.entries)) return;
    const entry = city.entries.find((e) => e.id === entryId);
    if (!entry) return;

    const modal = document.getElementById('reader-modal');
    const shell = document.getElementById('reader-shell') || modal.querySelector('.reader-shell');

    let savedScrollRatio = 0;
    if (preserveScroll && shell) {
      const maxScroll = shell.scrollHeight - shell.clientHeight;
      if (maxScroll > 0) {
        savedScrollRatio = shell.scrollTop / maxScroll;
      }
    }

    state.activeReaderContext = { cityId, entryId };
    if (updateHash) {
      history.replaceState(null, '', `#/post/${encodeURIComponent(cityId)}/${encodeURIComponent(entryId)}`);
    }

    const articleEl = document.getElementById('reader-article');
    const topMeta = document.getElementById('reader-topbar-meta');
    const locateBtn = document.getElementById('reader-locate-btn');
    const langBtn = document.getElementById('reader-lang-btn');
    const posterBtn = document.getElementById('reader-poster-btn');

    topMeta.textContent = `${localize(city.name)} · ${localize(city.country)}`;
    if (langBtn) langBtn.textContent = state.lang === 'zh' ? 'EN' : '中';
    if (posterBtn) {
      posterBtn.onclick = () => openPosterModalForEntry(city, entry);
    }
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
    const readTimeStr = estimateReadingTime(rawMd, state.lang);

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

    const allStories = getAllPublishedStoriesSorted();
    const curIdx = allStories.findIndex((s) => s.city.id === city.id && s.entry.id === entry.id);
    const prevItem = curIdx > 0 ? allStories[curIdx - 1] : null;
    const nextItem = curIdx >= 0 && curIdx < allStories.length - 1 ? allStories[curIdx + 1] : null;

    const prevNextHtml =
      prevItem || nextItem
        ? `
          <nav class="article-prev-next" aria-label="Chapter Navigation">
            ${
              prevItem
                ? `
                  <button type="button" class="prev-next-card is-prev" data-nav-city="${escapeHtml(prevItem.city.id)}" data-nav-entry="${escapeHtml(prevItem.entry.id)}">
                    <span class="prev-next-dir">${t('prevStopLabel')}</span>
                    <span class="prev-next-title">${escapeHtml(localize(prevItem.entry.title))}</span>
                    <span class="prev-next-meta">${escapeHtml(localize(prevItem.city.name))} · ${escapeHtml(prevItem.entry.date || '')}</span>
                  </button>
                `
                : '<div></div>'
            }
            ${
              nextItem
                ? `
                  <button type="button" class="prev-next-card is-next" data-nav-city="${escapeHtml(nextItem.city.id)}" data-nav-entry="${escapeHtml(nextItem.entry.id)}">
                    <span class="prev-next-dir">${t('nextStopLabel')}</span>
                    <span class="prev-next-title">${escapeHtml(localize(nextItem.entry.title))}</span>
                    <span class="prev-next-meta">${escapeHtml(localize(nextItem.city.name))} · ${escapeHtml(nextItem.entry.date || '')}</span>
                  </button>
                `
                : '<div></div>'
            }
          </nav>
        `
        : '';

    articleEl.innerHTML = `
      <div class="article-kicker">${escapeHtml(localize(city.name))} · ${escapeHtml(localize(city.country))}</div>
      <h1 class="article-title">${escapeHtml(localize(entry.title))}</h1>
      <div class="article-meta-bar">
        <span>${escapeHtml(entry.date || '')}</span>
        ${entry.season ? `<span>${escapeHtml(localize(entry.season))}</span>` : ''}${entry.author ? `<span class="author-credit">by ${escapeHtml(entry.author)}</span>` : ''}
        <span>${formatCoords(city.lat, city.lng)}</span>
        ${readTimeStr ? `<span>${escapeHtml(readTimeStr)}</span>` : ''}
      </div>
      ${usedFallbackLang ? `<div class="article-lang-notice">${t('langFallbackNotice')}</div>` : ''}
      ${cover ? `<div class="img-skeleton-wrap" style="border-radius:6px;margin-bottom:2.25rem;"><img class="article-hero-img img-progressive" style="margin-bottom:0;" src="${escapeHtml(cover)}" alt="${escapeHtml(localize(entry.title))}" decoding="async" /></div>` : ''}
      <div class="prose">${renderedBody}</div>
      ${seriesHtml}
      ${prevNextHtml}
    `;

    articleEl.querySelectorAll('.prose img').forEach((img) => {
      img.classList.add('img-progressive');
      img.setAttribute('loading', 'lazy');
      img.setAttribute('decoding', 'async');
    });
    enhanceProgressiveImages(articleEl);

    articleEl.querySelectorAll('img').forEach((img) => {
      img.addEventListener('click', () => openLightboxSingle(img.src, img.alt));
    });

    articleEl.querySelectorAll('[data-series-entry]').forEach((card) => {
      card.addEventListener('click', () => {
        openReader(card.dataset.seriesCity, card.dataset.seriesEntry);
      });
    });

    articleEl.querySelectorAll('[data-nav-entry]').forEach((card) => {
      card.addEventListener('click', () => {
        openReader(card.dataset.navCity, card.dataset.navEntry);
      });
    });

    if (shell) {
      if (preserveScroll && savedScrollRatio > 0) {
        requestAnimationFrame(() => {
          const newMax = shell.scrollHeight - shell.clientHeight;
          shell.scrollTop = Math.round(savedScrollRatio * Math.max(0, newMax));
          updateReaderScrollProgress();
        });
      } else {
        shell.scrollTop = 0;
        updateReaderScrollProgress();
      }
    }
  }

  function closeReader() {
    const modal = document.getElementById('reader-modal');
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    state.activeReaderContext = null;
    const fill = document.getElementById('reader-progress-fill');
    if (fill) fill.style.width = '0%';
    if (window.location.hash.startsWith('#/post/')) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  // ---------- v2.5 Editorial Postcard Poster Share Modal ----------
  function buildShareUrlForPoster(ctx) {
    const base = `${window.location.origin}${window.location.pathname}`;
    if (ctx.entry) {
      return `${base}#/post/${encodeURIComponent(ctx.city.id)}/${encodeURIComponent(ctx.entry.id)}`;
    }
    return `${base}#/city/${encodeURIComponent(ctx.city.id)}`;
  }

  function openPosterModalForCity(city) {
    if (!city) return;
    const latestEntry = Array.isArray(city.entries) && city.entries.length ? city.entries[0] : null;
    state.posterContext = { city, entry: null, fallbackEntry: latestEntry };
    state.posterLang = state.lang;
    openPosterModal();
  }

  function openPosterModalForEntry(city, entry) {
    if (!city || !entry) return;
    state.posterContext = { city, entry, fallbackEntry: entry };
    state.posterLang = state.lang;
    openPosterModal();
  }

  async function openPosterModal() {
    const modal = document.getElementById('poster-modal');
    if (!modal || !state.posterContext) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    const statusEl = document.getElementById('poster-status');
    if (statusEl) statusEl.textContent = '';

    await renderPosterPreview();
  }

  function closePosterModal() {
    const modal = document.getElementById('poster-modal');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (
      !document.getElementById('reader-modal').classList.contains('is-open') &&
      !document.getElementById('studio-modal').classList.contains('is-open')
    ) {
      document.body.classList.remove('modal-open');
    }
  }

  async function renderPosterPreview() {
    if (!posterGen || !state.posterContext) return;
    const loadingEl = document.getElementById('poster-loading');
    const imgEl = document.getElementById('poster-preview-img');
    const langToggleBtn = document.getElementById('poster-lang-toggle');

    const pLang = state.posterLang || state.lang;
    if (langToggleBtn) langToggleBtn.textContent = pLang === 'zh' ? 'EN' : '中';

    document.querySelectorAll('[data-poster-style]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.posterStyle === state.posterStyle);
    });

    if (loadingEl) loadingEl.hidden = false;
    if (imgEl) imgEl.hidden = true;

    const { city, entry, fallbackEntry } = state.posterContext;
    const loc = (obj, fb = '') => {
      if (!obj) return fb;
      if (typeof obj === 'string') return obj;
      return obj[pLang] || obj.zh || obj.en || fb;
    };

    const refEntry = entry || fallbackEntry;
    const coverUrl =
      (entry && (entry.coverPreviewUrl || entry.cover)) ||
      city.cover ||
      (refEntry && refEntry.cover) ||
      (Array.isArray(city.photos) && city.photos[0] && (city.photos[0].previewDataUrl || city.photos[0].src)) ||
      '';

    const shareUrl = buildShareUrlForPoster(state.posterContext);
    const title = entry ? loc(entry.title, loc(city.name)) : loc(city.name);
    const excerpt = entry ? loc(entry.excerpt, loc(city.tagline)) : loc(city.tagline);
    const date = (entry && entry.date) || (refEntry && refEntry.date) || new Date().toISOString().slice(0, 10);
    const author = (entry && entry.author) || (refEntry && refEntry.author) || '';

    try {
      const dataUrl = await posterGen.generate({
        style: state.posterStyle,
        lang: pLang,
        cityName: loc(city.name),
        countryName: loc(city.country),
        coords: formatCoords(city.lat, city.lng),
        title,
        excerpt,
        date,
        author,
        coverUrl,
        shareUrl
      });
      state.posterDataUrl = dataUrl;
      if (imgEl) {
        imgEl.src = dataUrl;
        imgEl.hidden = false;
      }
      if (loadingEl) loadingEl.hidden = true;
    } catch (err) {
      if (loadingEl) {
        loadingEl.textContent = pLang === 'zh' ? `海报生成失败：${err.message}` : `Poster error: ${err.message}`;
      }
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

    const photoBadgeEl = document.getElementById('receipt-photo-badge');
    if (receiptData.photoUrl && photoEl && emblemEl) {
      photoEl.src = receiptData.photoUrl;
      photoEl.hidden = false;
      emblemEl.hidden = true;
      if (photoBadgeEl) {
        if (receiptData.photoCount > 1) {
          photoBadgeEl.textContent =
            state.lang === 'zh' ? `🎞 共 ${receiptData.photoCount} 张照片` : `🎞 ${receiptData.photoCount} Photos`;
          photoBadgeEl.hidden = false;
        } else {
          photoBadgeEl.hidden = true;
        }
      }
    } else if (photoEl && emblemEl) {
      photoEl.hidden = true;
      emblemEl.hidden = false;
      if (photoBadgeEl) photoBadgeEl.hidden = true;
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
    if (formEl) formEl.hidden = state.studioTab === 'manage';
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

  // Foolproof safety net: if user typed a city name into Smart Destination box and hit Submit directly without clicking "定位城市", resolve it automatically!
  async function ensureNewCityGeocodedBeforeSubmit() {
    const hasLockedExisting = state.destTarget && state.destTarget.type === 'existing' && state.destTarget.cityId;
    const latVal = (document.getElementById('new-city-lat') && document.getElementById('new-city-lat').value.trim()) || '';
    const lngVal = (document.getElementById('new-city-lng') && document.getElementById('new-city-lng').value.trim()) || '';
    if (hasLockedExisting || (state.destTarget && state.destTarget.type === 'new' && latVal && lngVal)) {
      return;
    }

    const smartVal = (document.getElementById('smart-city-input') && document.getElementById('smart-city-input').value.trim()) || '';
    const zhVal = (document.getElementById('new-city-zh') && document.getElementById('new-city-zh').value.trim()) || '';
    const query = smartVal || zhVal;
    if (!query) return;

    const exact = state.cities.find((c) => {
      const low = query.toLowerCase();
      return (
        (c.name && c.name.zh && c.name.zh.trim() === query) ||
        (c.name && c.name.en && c.name.en.trim().toLowerCase() === low)
      );
    });
    if (exact) {
      selectExistingDestination(exact.id);
      return;
    }

    setStudioStatus(
      state.lang === 'zh'
        ? `⌖ 正在为「${query}」自动定位坐标...`
        : `⌖ Auto-locating coordinates for "${query}"...`
    );
    let candidates = await queryCloudflareGeocode(query);
    if (candidates === null) {
      candidates = await queryOpenMeteoBilingual(query);
      if (!candidates.length) candidates = await queryNominatimFallback(query);
    }
    if (candidates && candidates.length > 0) {
      await applyGeocodeCandidate(candidates[0]);
    } else {
      state.destTarget = { type: 'new', cityId: null };
      state.showCityTechFields = true;
      syncLegacyStudioMode();
      updateNewCityTechVisibility();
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
    populateStudioCitySelect(preselectCityId);
    const targetTab = mode === 'photo' ? 'photo' : mode === 'manage' ? 'manage' : 'journal';
    setStudioTab(targetTab);

    if (targetTab === 'manage') {
      renderManageCitySelector(preselectCityId);
      renderManageSelectedCity();
    } else if (preselectCityId && state.cities.some((c) => c.id === preselectCityId)) {
      selectExistingDestination(preselectCityId);
    } else if (!state.destTarget || !state.destTarget.type) {
      clearSmartDestination({ focusInput: false });
    }

    syncGitHubStatusUI();
    checkComposerAutosaveBanner();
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

  function syncLegacyStudioMode() {
    if (state.studioTab === 'photo') {
      state.studioMode = 'photo';
    } else if (state.destTarget && state.destTarget.type === 'new') {
      state.studioMode = 'new-city';
    } else {
      state.studioMode = 'update';
    }
    updateContextPill();
  }

  function setStudioTab(tab = 'journal') {
    let safeTab = ['journal', 'photo', 'manage'].includes(tab) ? tab : 'journal';
    if (safeTab === 'manage' && isGuestPostcardMode()) safeTab = 'journal';
    state.studioTab = safeTab;
    document.querySelectorAll('[data-studio-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.studioTab === safeTab);
    });

    const formEl = document.getElementById('studio-form');
    const managePanel = document.getElementById('studio-manage-panel');
    const entryPhotosSec = document.getElementById('entry-photos-section');
    const photoFields = document.getElementById('studio-photo-fields');
    const entryWrapper = document.getElementById('studio-entry-wrapper');

    const isManage = safeTab === 'manage';
    if (formEl) formEl.hidden = isManage;
    if (managePanel) managePanel.hidden = !isManage;

    if (!isManage) {
      if (entryPhotosSec) entryPhotosSec.hidden = safeTab === 'photo';
      if (photoFields) photoFields.hidden = safeTab !== 'photo';
      if (entryWrapper) entryWrapper.hidden = safeTab === 'photo';
    } else {
      renderManageCitySelector();
      renderManageSelectedCity();
    }

    syncLegacyStudioMode();
    updateNewCityTechVisibility();
  }

  function setStudioMode(mode) {
    if (mode === 'photo') {
      setStudioTab('photo');
    } else if (mode === 'new-city') {
      state.destTarget = { type: 'new', cityId: null };
      setStudioTab('journal');
    } else {
      setStudioTab('journal');
    }
  }

  function renderSmartQuickChips() {
    const wrap = document.getElementById('smart-quick-chips');
    if (!wrap) return;
    if (state.destTarget && state.destTarget.type) {
      wrap.hidden = true;
      return;
    }
    const recent = [...state.cities].slice(-6).reverse();
    if (!recent.length) {
      wrap.hidden = true;
      return;
    }
    wrap.hidden = false;
    const label = state.lang === 'zh' ? '快捷选择：' : 'Quick pick:';
    wrap.innerHTML =
      `<span class="smart-quick-label">${label}</span>` +
      recent
        .map(
          (c) =>
            `<button type="button" class="smart-chip" data-quick-city="${escapeHtml(c.id)}">${escapeHtml(localize(c.name))}</button>`
        )
        .join('');

    wrap.querySelectorAll('[data-quick-city]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectExistingDestination(btn.dataset.quickCity);
      });
    });
  }

  function selectExistingDestination(cityId, { viaGps = false } = {}) {
    const city = state.cities.find((c) => c.id === cityId);
    if (!city) return;

    state.destTarget = { type: 'existing', cityId: city.id };
    state.showCityTechFields = false;

    const sel1 = document.getElementById('studio-city-select');
    const sel2 = document.getElementById('photo-city-select');
    if (sel1) sel1.value = city.id;
    if (sel2) sel2.value = city.id;

    const searchRow = document.getElementById('smart-dest-search-row');
    const resultsEl = document.getElementById('geocode-results');
    const pill = document.getElementById('smart-dest-pill');
    const pillText = document.getElementById('smart-dest-pill-text');

    if (searchRow) searchRow.hidden = true;
    if (resultsEl) resultsEl.hidden = true;
    setGeocodeStatus('');

    if (pill && pillText) {
      const nameStr = localize(city.name);
      const countryStr = localize(city.country);
      const gpsPrefix = viaGps ? (state.lang === 'zh' ? '📍 照片 GPS 匹配星图城市：' : '📍 Photo GPS matched: ') : (state.lang === 'zh' ? '✦ 已选星图城市：' : '✦ Atlas city: ');
      const suffix = state.lang === 'zh' ? '（追加新回忆）' : ' (Append memory)';
      pillText.textContent = `${gpsPrefix}${nameStr} · ${countryStr}${suffix}`;
      pill.classList.add('is-existing');
      pill.hidden = false;
    }

    renderSmartQuickChips();
    syncLegacyStudioMode();
    updateNewCityTechVisibility();
  }

  function clearSmartDestination({ focusInput = true } = {}) {
    state.destTarget = { type: null, cityId: null };
    state.showCityTechFields = false;

    const searchRow = document.getElementById('smart-dest-search-row');
    const input = document.getElementById('smart-city-input');
    const pill = document.getElementById('smart-dest-pill');
    const resultsEl = document.getElementById('geocode-results');

    if (searchRow) searchRow.hidden = false;
    if (pill) {
      pill.hidden = true;
      pill.classList.remove('is-existing');
    }
    if (resultsEl) resultsEl.hidden = true;
    setGeocodeStatus('');
    ['new-city-zh', 'new-city-en', 'new-country-zh', 'new-country-en', 'new-city-lat', 'new-city-lng', 'new-tagline-zh', 'new-tagline-en'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });

    renderSmartQuickChips();
    syncLegacyStudioMode();
    updateNewCityTechVisibility();
    if (focusInput && input) {
      input.value = '';
      input.focus();
    }
  }

  function findExistingCityMatch(lat, lng, nameZh = '', nameEn = '') {
    const validSlug = toAsciiSlug(nameEn);
    const normZh = String(nameZh || '').trim();
    const normEn = String(nameEn || '').trim().toLowerCase();
    return state.cities.find((c) => {
      const nearCoords =
        Number.isFinite(lat) &&
        Number.isFinite(lng) &&
        Math.abs(c.lat - lat) < 0.25 &&
        Math.abs(c.lng - lng) < 0.25;
      const sameSlug = validSlug.length >= 2 && typeof c.id === 'string' && c.id === validSlug;
      const sameZh = normZh && c.name && c.name.zh && c.name.zh.trim() === normZh;
      const sameEn = normEn && c.name && c.name.en && c.name.en.trim().toLowerCase() === normEn;
      return nearCoords || sameSlug || sameZh || sameEn;
    });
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

  async function reverseGeocodeCoords(lat, lng) {
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

    if (window.location.protocol !== 'file:') {
      try {
        const res = await fetch(`./api/geocode?lat=${encodeURIComponent(lat)}&lng=${encodeURIComponent(lng)}`, { cache: 'no-store' });
        if (res.ok && (res.headers.get('content-type') || '').includes('application/json')) {
          const data = await res.json();
          if (data && Array.isArray(data.candidates) && data.candidates[0]) {
            return data.candidates[0];
          }
        }
      } catch (_) {}
    }

    try {
      const [zhRes, enRes] = await Promise.allSettled([
        fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lng)}&zoom=10&addressdetails=1&accept-language=zh-CN`).then((r) => (r.ok ? r.json() : null)),
        fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lng)}&zoom=10&addressdetails=1&accept-language=en`).then((r) => (r.ok ? r.json() : null))
      ]);
      const zhData = zhRes.status === 'fulfilled' ? zhRes.value : null;
      const enData = enRes.status === 'fulfilled' ? enRes.value : null;
      const primary = enData || zhData;
      if (!primary || primary.error) return null;
      const cc = ((enData && enData.address && enData.address.country_code) || (zhData && zhData.address && zhData.address.country_code) || '').toUpperCase();
      const nameEn = extractNominatimCityName(enData || primary, true);
      const nameZh = extractNominatimCityName(zhData || primary, false) || nameEn;
      return {
        nameZh: nameZh || nameEn,
        nameEn: nameEn || nameZh,
        countryZh: getLocalizedCountryName(cc, zhData && zhData.address && zhData.address.country, 'zh'),
        countryEn: getLocalizedCountryName(cc, enData && enData.address && enData.address.country, 'en'),
        lat: Number(lat.toFixed(4)),
        lng: Number(lng.toFixed(4)),
        region: inferRegionFromGeo('', cc, lat, lng)
      };
    } catch (_) {
      return null;
    }
  }

  async function applyGeocodeCandidate(cand, { viaGps = false } = {}) {
    if (!cand) return;

    const existing = findExistingCityMatch(Number(cand.lat), Number(cand.lng), cand.nameZh, cand.nameEn);
    if (existing) {
      selectExistingDestination(existing.id, { viaGps });
      if (globeEngine && globeEngine.globe) {
        globeEngine.setAutoRotate(false, true);
        globeEngine.globe.pointOfView({ lat: existing.lat, lng: existing.lng, altitude: 0.72 }, 900);
      }
      return;
    }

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

    if (!hasLatinLetters(resolvedEn)) {
      const revEn = await reverseLookupEnglishName(cand.lat, cand.lng);
      if (revEn) {
        resolvedEn = revEn;
        cand.nameEn = revEn;
        enInput.value = revEn;
      }
    }

    state.destTarget = { type: 'new', cityId: null };
    state.showCityTechFields = false;

    const searchRow = document.getElementById('smart-dest-search-row');
    const resultsEl = document.getElementById('geocode-results');
    const pill = document.getElementById('smart-dest-pill');
    const pillText = document.getElementById('smart-dest-pill-text');

    if (searchRow) searchRow.hidden = true;
    if (resultsEl) resultsEl.hidden = true;
    setGeocodeStatus('');

    if (pill && pillText) {
      const gpsPrefix = viaGps ? (state.lang === 'zh' ? '📍 照片 GPS 点亮新城市：' : '📍 Photo GPS new city: ') : (state.lang === 'zh' ? '✨ 即将点亮新城市：' : '✨ New city pin: ');
      const cityLabel = state.lang === 'zh' ? cand.nameZh : (resolvedEn || cand.nameZh);
      const countryLabel = state.lang === 'zh' ? cand.countryZh : cand.countryEn;
      pillText.textContent = `${gpsPrefix}${cityLabel} · ${countryLabel} (${formatCoords(cand.lat, cand.lng)})`;
      pill.classList.remove('is-existing');
      pill.hidden = false;
    }

    if (globeEngine && globeEngine.globe) {
      globeEngine.setAutoRotate(false, true);
      globeEngine.globe.pointOfView({ lat: cand.lat, lng: cand.lng, altitude: 0.72 }, 900);
    }

    renderSmartQuickChips();
    syncLegacyStudioMode();
    updateNewCityTechVisibility();
  }

  function renderInstantAtlasMatches(rawQuery) {
    const resultsEl = document.getElementById('geocode-results');
    if (!resultsEl) return;
    const q = String(rawQuery || '').trim();
    if (!q) {
      resultsEl.hidden = true;
      setGeocodeStatus('');
      return;
    }
    const low = q.toLowerCase();
    const matches = state.cities
      .filter((c) => {
        const hay = [
          c.id,
          c.name && c.name.zh,
          c.name && c.name.en,
          c.country && c.country.zh,
          c.country && c.country.en
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return hay.includes(low);
      })
      .slice(0, 4);

    const existingHtml = matches
      .map((c) => {
        const title =
          state.lang === 'zh'
            ? `${c.name.zh}${c.name.en && c.name.en !== c.name.zh ? ' · ' + c.name.en : ''}`
            : `${c.name.en || c.name.zh}`;
        const badge = state.lang === 'zh' ? '已在星图 · 追加回忆' : 'On Atlas · Append';
        return `
          <button type="button" class="geocode-item" data-atlas-city="${escapeHtml(c.id)}">
            <span class="geocode-item-main">
              <span class="geocode-item-title">${escapeHtml(title)}<span class="geo-badge-existing">${badge}</span></span>
              <span class="geocode-item-sub">${escapeHtml(localize(c.country))}</span>
            </span>
            <span class="geocode-item-coords">${formatCoords(c.lat, c.lng)}</span>
          </button>
        `;
      })
      .join('');

    const globalPrompt =
      state.lang === 'zh'
        ? `⌖ 在全球地图搜索「${escapeHtml(q)}」以点亮新城市 →`
        : `⌖ Search world map for "${escapeHtml(q)}" to pin a new city →`;

    resultsEl.innerHTML =
      existingHtml +
      `
        <button type="button" class="geocode-item is-global-trigger" id="btn-trigger-global-search">
          <span class="geocode-item-main">
            <span class="geocode-item-title">${globalPrompt}</span>
          </span>
        </button>
      `;
    resultsEl.hidden = false;

    resultsEl.querySelectorAll('[data-atlas-city]').forEach((btn) => {
      btn.addEventListener('click', () => selectExistingDestination(btn.dataset.atlasCity));
    });
    const globalBtn = document.getElementById('btn-trigger-global-search');
    if (globalBtn) {
      globalBtn.addEventListener('click', () => handleGeocodeLookup());
    }
  }

  function renderGeocodeResults(candidates) {
    const resultsEl = document.getElementById('geocode-results');
    if (!resultsEl) return;

    if (!candidates.length) {
      resultsEl.hidden = true;
      state.destTarget = { type: 'new', cityId: null };
      state.showCityTechFields = true;
      syncLegacyStudioMode();
      updateNewCityTechVisibility();
      setGeocodeStatus(
        state.lang === 'zh'
          ? '未找到匹配地点，请尝试输入标准城市名或英文名（下方已展开手动填坐标栏）。'
          : 'No matching location found. Try a standard city name or fill coordinates below.',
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
        ? `找到 ${candidates.length} 个匹配地点，点击对应城市即可自动填好：`
        : `Found ${candidates.length} matches—click one to select:`,
      { tone: 'muted' }
    );

    resultsEl.innerHTML = candidates
      .map((c, idx) => {
        const existing = findExistingCityMatch(Number(c.lat), Number(c.lng), c.nameZh, c.nameEn);
        const title =
          state.lang === 'zh'
            ? `${c.nameZh}${c.nameEn && c.nameEn !== c.nameZh ? ' · ' + c.nameEn : ''}`
            : `${c.nameEn || c.nameZh}${c.nameZh && c.nameZh !== c.nameEn ? ' · ' + c.nameZh : ''}`;
        const statusBadge = existing
          ? `<span class="geo-badge-existing">${state.lang === 'zh' ? '已在星图' : 'On Atlas'}</span>`
          : `<span class="geo-badge-new">${state.lang === 'zh' ? '点亮新城市' : 'New Pin'}</span>`;
        const country = state.lang === 'zh' ? c.countryZh : c.countryEn;
        const admin = state.lang === 'zh' ? (c.adminZh || c.admin || '') : (c.adminEn || c.admin || '');
        const badge = state.lang === 'zh' ? (c.badgeZh || '') : (c.badgeEn || '');
        const sub = [badge, admin, country].filter(Boolean).join(' · ');
        return `
          <button type="button" class="geocode-item" data-geo-idx="${idx}">
            <span class="geocode-item-main">
              <span class="geocode-item-title">${escapeHtml(title)}${statusBadge}</span>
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
    const lookupInput = document.getElementById('smart-city-input');
    const zhInput = document.getElementById('new-city-zh');
    const btn = document.getElementById('btn-smart-geocode');
    const resultsEl = document.getElementById('geocode-results');

    const query = (
      (lookupInput && lookupInput.value.trim()) ||
      (zhInput && zhInput.value.trim()) ||
      ''
    );

    if (!query) {
      setGeocodeStatus(
        state.lang === 'zh' ? '请先输入想去的城市名（中/英文皆可）。' : 'Please enter a city name first.',
        { tone: 'warn' }
      );
      if (lookupInput) lookupInput.focus();
      return;
    }

    const exactExisting = state.cities.find((c) => {
      const low = query.toLowerCase();
      return (
        (c.name && c.name.zh && c.name.zh.trim() === query) ||
        (c.name && c.name.en && c.name.en.trim().toLowerCase() === low)
      );
    });
    if (exactExisting) {
      selectExistingDestination(exactExisting.id);
      return;
    }

    if (btn) btn.disabled = true;
    if (resultsEl) resultsEl.hidden = true;
    setGeocodeStatus(state.lang === 'zh' ? `⏳ 正在全球定位「${query}」...` : `⏳ Locating "${query}"...`);

    try {
      let candidates = await queryCloudflareGeocode(query);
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

  // ---------- Photo-First Multi-Photo Picker + EXIF Date & GPS Auto-Location (v2.3) ----------
  async function tryAutoLocateFromPhotoExif(exif, statusEl, targetDateInputId) {
    if (!exif) return;

    const hints = [];
    if (exif.date && targetDateInputId) {
      const dateEl = document.getElementById(targetDateInputId);
      if (dateEl) {
        dateEl.value = exif.date;
        hints.push(state.lang === 'zh' ? `拍摄日期 ${exif.date}` : `Date ${exif.date}`);
      }
    }

    if (exif.gps && Number.isFinite(exif.gps.lat) && Number.isFinite(exif.gps.lng)) {
      const hasLockedDest = Boolean(state.destTarget && state.destTarget.type);
      if (!hasLockedDest) {
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.classList.remove('is-gps-ok');
          statusEl.textContent =
            state.lang === 'zh'
              ? '📍 检测到照片包含拍摄 GPS，正在自动识别城市...'
              : '📍 Photo GPS detected — identifying city...';
        }

        const existingNear = findExistingCityMatch(exif.gps.lat, exif.gps.lng);
        if (existingNear) {
          selectExistingDestination(existingNear.id, { viaGps: true });
          hints.unshift(
            state.lang === 'zh'
              ? `已自动匹配星图城市「${localize(existingNear.name)}」`
              : `Auto-matched "${localize(existingNear.name)}"`
          );
        } else {
          const revCand = await reverseGeocodeCoords(exif.gps.lat, exif.gps.lng);
          if (revCand) {
            await applyGeocodeCandidate(revCand, { viaGps: true });
            const locName = state.lang === 'zh' ? revCand.nameZh : (revCand.nameEn || revCand.nameZh);
            hints.unshift(
              state.lang === 'zh'
                ? `已从照片 GPS 定位「${locName}」`
                : `Located "${locName}" from photo GPS`
            );
          }
        }
      }

      if (statusEl) {
        statusEl.hidden = false;
        statusEl.classList.add('is-gps-ok');
        const privacyNote =
          state.lang === 'zh'
            ? '🔒 上传前会自动压缩并剥离原图精确 GPS 隐私'
            : '🔒 Exact GPS is automatically stripped before upload';
        statusEl.textContent = `📍 ${hints.join(' · ')} · ${privacyNote}`;
      }
      return;
    }

    if (hints.length && statusEl) {
      statusEl.hidden = false;
      statusEl.classList.remove('is-gps-ok');
      statusEl.textContent = `📷 ${state.lang === 'zh' ? '已自动读取' : 'Auto-read'} ${hints.join(' · ')}`;
    }
  }

  function renderMultiPhotoStrip(kind) {
    const isEntry = kind === 'entry';
    const list = isEntry ? state.pendingEntryPhotos : state.pendingFilmPhotos;
    const stripEl = document.getElementById(isEntry ? 'entry-photo-strip' : 'film-photo-strip');
    const countEl = document.getElementById(isEntry ? 'entry-photo-count' : 'film-photo-count');
    const dropzoneEl = document.getElementById(isEntry ? 'entry-photos-dropzone' : 'photo-dropzone');
    const fileInputId = isEntry ? 'entry-cover-file' : 'photo-file-input';

    if (countEl) {
      countEl.hidden = list.length === 0;
      countEl.textContent = `${list.length} / 5`;
    }

    if (!stripEl) return;
    if (list.length === 0) {
      stripEl.hidden = true;
      stripEl.innerHTML = '';
      if (isEntry && dropzoneEl) dropzoneEl.hidden = false;
      return;
    }

    if (isEntry && dropzoneEl) dropzoneEl.hidden = true;
    stripEl.hidden = false;

    const cardsHtml = list
      .map((item, idx) => {
        const isCover = isEntry && idx === 0;
        const coverBadge = isCover
          ? `<span class="multi-photo-cover-tag">${state.lang === 'zh' ? '封面' : 'Cover'}</span>`
          : '';
        const gpsBadge = item.exif && item.exif.gps ? `<span class="multi-photo-gps-tag">GPS</span>` : '';
        return `
          <div class="multi-photo-card${isCover ? ' is-cover' : ''}" data-photo-kind="${kind}" data-photo-idx="${idx}" title="${isEntry ? (state.lang === 'zh' ? '点击设为封面' : 'Click to set as cover') : escapeHtml(item.file.name)}">
            <img src="${item.previewUrl}" alt="Selected photo ${idx + 1}" />
            ${coverBadge}
            ${gpsBadge}
            <button type="button" class="multi-photo-remove" data-remove-kind="${kind}" data-remove-idx="${idx}" aria-label="Remove">×</button>
          </div>
        `;
      })
      .join('');

    const addTileHtml =
      list.length < 5
        ? `
          <label class="multi-photo-add-tile" for="${fileInputId}">
            <span>+</span>
            <span>${state.lang === 'zh' ? '添加照片' : 'Add'}</span>
          </label>
        `
        : '';

    stripEl.innerHTML = cardsHtml + addTileHtml;

    if (isEntry) {
      stripEl.querySelectorAll('.multi-photo-card').forEach((card) => {
        card.addEventListener('click', (e) => {
          if (e.target.closest('.multi-photo-remove')) return;
          const idx = parseInt(card.dataset.photoIdx, 10);
          if (idx > 0 && idx < state.pendingEntryPhotos.length) {
            const [picked] = state.pendingEntryPhotos.splice(idx, 1);
            state.pendingEntryPhotos.unshift(picked);
            syncEntryCoverFromMultiList();
            renderMultiPhotoStrip('entry');
          }
        });
      });
    }

    stripEl.querySelectorAll('.multi-photo-remove').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.dataset.removeIdx, 10);
        const arr = btn.dataset.removeKind === 'entry' ? state.pendingEntryPhotos : state.pendingFilmPhotos;
        if (idx >= 0 && idx < arr.length) {
          const [removed] = arr.splice(idx, 1);
          if (removed && removed.previewUrl && removed.previewUrl.startsWith('blob:')) {
            URL.revokeObjectURL(removed.previewUrl);
          }
          if (btn.dataset.removeKind === 'entry') {
            syncEntryCoverFromMultiList();
          } else {
            syncFilmPreviewFromMultiList();
          }
          renderMultiPhotoStrip(btn.dataset.removeKind);
        }
      });
    });
  }

  function syncEntryCoverFromMultiList() {
    const first = state.pendingEntryPhotos[0] || null;
    state.pendingCoverFile = first ? first.file : null;
    state.pendingCoverPreviewUrl = first ? first.previewUrl : null;
    const coverInput = document.getElementById('entry-cover');
    if (coverInput) {
      coverInput.value = first ? `./assets/images/${first.safeName}` : '';
    }
    if (!first) {
      const statusEl = document.getElementById('entry-photo-exif-status');
      if (statusEl) statusEl.hidden = true;
    }
  }

  function syncFilmPreviewFromMultiList() {
    const first = state.pendingFilmPhotos[0] || null;
    state.pendingPhotoFile = first ? first.file : null;
    state.pendingPhotoPreviewUrl = first ? first.previewUrl : null;
    const promptEl = document.getElementById('photo-dropzone-prompt');
    const previewRow = document.getElementById('photo-preview-row');
    const thumbEl = document.getElementById('photo-preview-thumb');
    const nameEl = document.getElementById('photo-preview-name');
    const srcInput = document.getElementById('photo-src');

    if (!first) {
      if (promptEl) promptEl.hidden = false;
      if (previewRow) previewRow.hidden = true;
      if (srcInput) srcInput.value = '';
      return;
    }
    if (promptEl) promptEl.hidden = true;
    if (previewRow) previewRow.hidden = false;
    if (thumbEl) thumbEl.src = first.previewUrl;
    if (nameEl) {
      nameEl.textContent =
        state.pendingFilmPhotos.length > 1
          ? (state.lang === 'zh'
              ? `已选 ${state.pendingFilmPhotos.length} 张照片（首张：${first.file.name}）`
              : `${state.pendingFilmPhotos.length} photos selected (first: ${first.file.name})`)
          : `${first.file.name} (${Math.round(first.file.size / 1024)} KB)`;
    }
    if (srcInput) srcInput.value = `./assets/images/${first.safeName}`;
  }

  async function handleEntryPhotosSelected(fileList) {
    const files = Array.from(fileList || []).filter((f) => f && f.type.startsWith('image/'));
    if (!files.length) return;

    const remaining = Math.max(0, 5 - state.pendingEntryPhotos.length);
    const toAdd = files.slice(0, remaining);
    if (!toAdd.length) {
      setStudioStatus(state.lang === 'zh' ? '单次最多选择 5 张照片。' : 'Up to 5 photos per postcard.');
      return;
    }

    const newItems = toAdd.map((file, i) => ({
      file,
      previewUrl: URL.createObjectURL(file),
      safeName: window.LancitoGitHubSync
        ? window.LancitoGitHubSync.sanitizeImageFilename(file.name, `post-${i + 1}`)
        : file.name.replace(/\s+/g, '-'),
      exif: null
    }));

    state.pendingEntryPhotos.push(...newItems);
    syncEntryCoverFromMultiList();
    renderMultiPhotoStrip('entry');

    const statusEl = document.getElementById('entry-photo-exif-status');
    let bestExif = null;
    for (const item of newItems) {
      if (contactSheet) {
        item.exif = await contactSheet.extractExifFromFile(item.file);
        if (item.exif && (!bestExif || (!bestExif.gps && item.exif.gps))) {
          bestExif = item.exif;
        }
      }
    }
    renderMultiPhotoStrip('entry');
    if (bestExif) {
      await tryAutoLocateFromPhotoExif(bestExif, statusEl, 'entry-date');
    }
  }

  async function handleLocalPhotosBatchSelected(fileList) {
    const files = Array.from(fileList || []).filter((f) => f && f.type.startsWith('image/'));
    if (!files.length) return;

    const remaining = Math.max(0, 5 - state.pendingFilmPhotos.length);
    const toAdd = files.slice(0, remaining);
    if (!toAdd.length) {
      setStudioStatus(state.lang === 'zh' ? '单次最多选择 5 张胶片照片。' : 'Up to 5 film photos per batch.');
      return;
    }

    const newItems = toAdd.map((file, i) => ({
      file,
      previewUrl: URL.createObjectURL(file),
      safeName: window.LancitoGitHubSync
        ? window.LancitoGitHubSync.sanitizeImageFilename(file.name, `film-${i + 1}`)
        : file.name.replace(/\s+/g, '-'),
      exif: null
    }));

    state.pendingFilmPhotos.push(...newItems);
    syncFilmPreviewFromMultiList();
    renderMultiPhotoStrip('film');

    const statusEl = document.getElementById('photo-exif-status');
    if (statusEl) {
      statusEl.textContent = state.lang === 'zh' ? '正在解析 EXIF 与 GPS 参数...' : 'Scanning EXIF & GPS metadata...';
    }

    let firstCameraExif = null;
    let firstGpsExif = null;
    for (const item of newItems) {
      if (contactSheet) {
        item.exif = await contactSheet.extractExifFromFile(item.file);
        if (item.exif && !firstCameraExif && (item.exif.camera || item.exif.focal || item.exif.aperture)) {
          firstCameraExif = item.exif;
        }
        if (item.exif && !firstGpsExif && (item.exif.gps || item.exif.date)) {
          firstGpsExif = item.exif;
        }
      }
    }

    const primaryExif = firstCameraExif || firstGpsExif;
    if (primaryExif) {
      if (primaryExif.camera) document.getElementById('photo-camera').value = primaryExif.camera;
      if (primaryExif.focal) document.getElementById('photo-focal').value = primaryExif.focal;
      if (primaryExif.aperture) document.getElementById('photo-aperture').value = primaryExif.aperture;
      if (primaryExif.shutter) document.getElementById('photo-shutter').value = primaryExif.shutter;
      if (primaryExif.iso) document.getElementById('photo-iso').value = primaryExif.iso;
      if (primaryExif.date) document.getElementById('photo-date').value = primaryExif.date;

      const summary = [primaryExif.camera, primaryExif.focal, primaryExif.aperture, primaryExif.shutter, primaryExif.iso]
        .filter(Boolean)
        .join(' · ');
      if (statusEl) {
        statusEl.textContent = summary
          ? (state.lang === 'zh' ? `✓ 已自动读取 EXIF：${summary}` : `✓ EXIF extracted: ${summary}`)
          : (state.lang === 'zh' ? '✓ 已读取照片元数据' : '✓ Photo metadata extracted');
      }
    } else if (statusEl) {
      statusEl.textContent =
        state.lang === 'zh'
          ? '未检测到 EXIF 参数（压缩图常会抹除），可展开下方微调参数'
          : 'No embedded EXIF found. You can enter camera specs below.';
    }

    renderMultiPhotoStrip('film');
    if (firstGpsExif) {
      await tryAutoLocateFromPhotoExif(firstGpsExif, statusEl, 'photo-date');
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

  // Collect structured form payload cleanly for Local Preview, Direct GitHub, and Cloudflare Relay (v2.3)
  function resolveStudioDestinationOrThrow() {
    syncLegacyStudioMode();
    if (state.destTarget && state.destTarget.type === 'existing' && state.destTarget.cityId) {
      const existing = state.cities.find((c) => c.id === state.destTarget.cityId);
      if (existing) {
        return { isNew: false, cityId: existing.id, cityMeta: existing, newCityObj: null };
      }
    }

    if (state.destTarget && state.destTarget.type === 'new') {
      const cityZh = document.getElementById('new-city-zh').value.trim();
      const cityEn = document.getElementById('new-city-en').value.trim();
      const countryZh = document.getElementById('new-country-zh').value.trim();
      const countryEn = document.getElementById('new-country-en').value.trim();
      const lat = parseFloat(document.getElementById('new-city-lat').value);
      const lng = parseFloat(document.getElementById('new-city-lng').value);
      const region = document.getElementById('new-city-region').value;
      const taglineZh = document.getElementById('new-tagline-zh').value.trim();
      const taglineEn = (document.getElementById('new-tagline-en') && document.getElementById('new-tagline-en').value.trim()) || '';

      if (!cityZh || !cityEn || !countryZh || !countryEn || Number.isNaN(lat) || Number.isNaN(lng)) {
        state.showCityTechFields = true;
        updateNewCityTechVisibility();
        throw new Error(
          state.lang === 'zh'
            ? '请先在地点框输入城市名并点击「⌖ 定位城市」（或展开下方微调坐标补全经纬度）。'
            : 'Please search & locate a city above (or expand Adjust Coords to enter valid coordinates).'
        );
      }

      const cityId = buildCitySlug(cityEn, lat, lng, state.cities);
      const newCityObj = {
        id: cityId,
        name: { zh: cityZh, en: cityEn },
        country: { zh: countryZh, en: countryEn },
        region,
        lat,
        lng,
        cover: '',
        tagline: {
          zh: taglineZh || taglineEn || `${cityZh}，待续写的旅途坐标。`,
          en: taglineEn || `${cityEn}, a new coordinate pinned to the atlas.`
        },
        entries: [],
        photos: []
      };
      return { isNew: true, cityId, cityMeta: newCityObj, newCityObj };
    }

    throw new Error(
      state.lang === 'zh'
        ? '请先在 📍 地点框选择或搜索一座城市（上传带定位的照片也会自动识别）。'
        : 'Please pick or search a city in the destination box above first.'
    );
  }

  function collectStudioPayload() {
    const dest = resolveStudioDestinationOrThrow();
    const { isNew, cityId, cityMeta, newCityObj } = dest;

    if (state.studioTab === 'photo') {
      const srcUrl = document.getElementById('photo-src').value.trim();
      const batchItems = state.pendingFilmPhotos;

      if (!batchItems.length && !srcUrl) {
        throw new Error(
          state.lang === 'zh'
            ? '请先选择 1–5 张实拍照片，或填写图片外链。'
            : 'Please select 1–5 local photos or provide an image URL.'
        );
      }

      const captionZh = document.getElementById('photo-caption-zh').value.trim();
      const captionEn = document.getElementById('photo-caption-en').value.trim();
      const fallbackDate = document.getElementById('photo-date').value || new Date().toISOString().slice(0, 10);
      const film = document.getElementById('photo-film').value.trim() || 'Kodak Portra 400';

      const formExif = {};
      const camera = document.getElementById('photo-camera').value.trim();
      const focal = document.getElementById('photo-focal').value.trim();
      const aperture = document.getElementById('photo-aperture').value.trim();
      const shutter = document.getElementById('photo-shutter').value.trim();
      const iso = document.getElementById('photo-iso').value.trim();
      if (camera) formExif.camera = camera;
      if (focal) formExif.focal = focal;
      if (aperture) formExif.aperture = aperture;
      if (shutter) formExif.shutter = shutter;
      if (iso) formExif.iso = iso;

      const stampBase = Date.now().toString().slice(-5);
      const photoRecords = [];
      const photoFiles = [];

      if (batchItems.length > 0) {
        batchItems.forEach((item, idx) => {
          const itemExif = {};
          const ex = item.exif || {};
          if (ex.camera || formExif.camera) itemExif.camera = ex.camera || formExif.camera;
          if (ex.focal || formExif.focal) itemExif.focal = ex.focal || formExif.focal;
          if (ex.aperture || formExif.aperture) itemExif.aperture = ex.aperture || formExif.aperture;
          if (ex.shutter || formExif.shutter) itemExif.shutter = ex.shutter || formExif.shutter;
          if (ex.iso || formExif.iso) itemExif.iso = ex.iso || formExif.iso;

          const suffix = batchItems.length > 1 ? ` · #${idx + 1}` : '';
          photoRecords.push({
            id: `${cityId}-f-${stampBase}-${idx + 1}`,
            src: `./assets/images/${item.safeName}`,
            caption: {
              zh: captionZh ? `${captionZh}${idx > 0 ? suffix : ''}` : captionEn || `${cityMeta.name.zh}胶片切片${suffix}`,
              en: captionEn ? `${captionEn}${idx > 0 ? suffix : ''}` : captionZh || `${cityMeta.name.en} Film Frame${suffix}`
            },
            date: ex.date || fallbackDate,
            film,
            exif: itemExif
          });
          photoFiles.push({
            file: item.file,
            previewUrl: item.previewUrl,
            role: idx === 0 && isNew ? 'cover' : 'photo',
            photoIndex: idx
          });
        });
      } else {
        photoRecords.push({
          id: `${cityId}-f-${stampBase}`,
          src: srcUrl,
          caption: {
            zh: captionZh || captionEn || `${cityMeta.name.zh}胶片切片`,
            en: captionEn || captionZh || `${cityMeta.name.en} Film Frame`
          },
          date: fallbackDate,
          film,
          exif: formExif
        });
      }

      if (newCityObj && photoRecords[0]) {
        newCityObj.cover = photoRecords[0].src;
      }

      return {
        mode: 'photo',
        cityId,
        cityMeta,
        newCityObj,
        photoRecord: photoRecords[0],
        photoRecords,
        photoFiles,
        photoFile: photoFiles[0] ? photoFiles[0].file : null
      };
    }

    // Mode: Journal / Postcard (Unified Existing City or New City, with 0-5 photos!)
    const date = document.getElementById('entry-date').value || new Date().toISOString().slice(0, 10);
    const coverInputVal = document.getElementById('entry-cover').value.trim();
    const titleZh = document.getElementById('entry-title-zh').value.trim();
    const titleEn = document.getElementById('entry-title-en').value.trim();
    const excerptZh = document.getElementById('entry-excerpt-zh').value.trim();
    const excerptEn = document.getElementById('entry-excerpt-en').value.trim();
    const mdZh = document.getElementById('entry-markdown-zh').value.trim();
    const mdEn = document.getElementById('entry-markdown-en').value.trim();
    const hasMd = Boolean(mdZh || mdEn);

    const entryPhotos = state.pendingEntryPhotos;
    const hasPhotos = entryPhotos.length > 0;

    if (!isNew && !titleZh && !titleEn && !hasMd && !hasPhotos && !excerptZh && !excerptEn) {
      throw new Error(
        state.lang === 'zh'
          ? '请至少上传一张照片，或填写标题、导语或正文内容。'
          : 'Please attach at least one photo or write a title/note.'
      );
    }

    const coverSrc = hasPhotos
      ? `./assets/images/${entryPhotos[0].safeName}`
      : coverInputVal || (cityMeta && cityMeta.cover) || '';
    if (newCityObj && coverSrc) {
      newCityObj.cover = coverSrc;
    }

    const stampBase = Date.now().toString().slice(-5);
    const photoRecords = [];
    const photoFiles = [];

    entryPhotos.forEach((item, idx) => {
      const ex = item.exif || {};
      const itemExif = {};
      if (ex.camera) itemExif.camera = ex.camera;
      if (ex.focal) itemExif.focal = ex.focal;
      if (ex.aperture) itemExif.aperture = ex.aperture;
      if (ex.shutter) itemExif.shutter = ex.shutter;
      if (ex.iso) itemExif.iso = ex.iso;

      const capZhBase = titleZh || excerptZh || `${cityMeta.name.zh}旅途切片`;
      const capEnBase = titleEn || excerptEn || `${cityMeta.name.en} Travel Frame`;
      photoRecords.push({
        id: `${cityId}-p-${stampBase}-${idx + 1}`,
        src: `./assets/images/${item.safeName}`,
        caption: {
          zh: entryPhotos.length > 1 ? `${capZhBase} · #${idx + 1}` : capZhBase,
          en: entryPhotos.length > 1 ? `${capEnBase} · #${idx + 1}` : capEnBase
        },
        date: ex.date || date,
        film: 'Kodak Portra 400',
        exif: itemExif
      });
      photoFiles.push({
        file: item.file,
        previewUrl: item.previewUrl,
        role: idx === 0 ? 'cover' : 'photo',
        photoIndex: idx
      });
    });

    let entryRecord = null;
    const mdUploads = [];
    let inlineMdObj = null;

    const editInfo =
      state.editingEntry && !isNew && state.editingEntry.cityId === cityId ? state.editingEntry : null;

    if (titleZh || titleEn || excerptZh || excerptEn || hasMd || (hasPhotos && !isNew) || editInfo) {
      const stamp = Date.now().toString().slice(-4);
      const slug = editInfo ? editInfo.entryId : `${cityId}-${date}-${stamp}`;
      const existingLen = Array.isArray(cityMeta.entries) ? cityMeta.entries.length : 0;

      const defaultTitleZh = hasPhotos
        ? `${cityMeta.name.zh} · ${entryPhotos.length} 张旅途切片`
        : `${cityMeta.name.zh}游记更新`;
      const defaultTitleEn = hasPhotos
        ? `${cityMeta.name.en} · ${entryPhotos.length} Travel Frame${entryPhotos.length > 1 ? 's' : ''}`
        : `${cityMeta.name.en} Journal Update`;

      entryRecord = {
        id: slug,
        date,
        season: {
          zh: `更新 · Vol.${existingLen + 1}`,
          en: `Update · Vol.${existingLen + 1}`
        },
        title: {
          zh: titleZh || titleEn || defaultTitleZh,
          en: titleEn || titleZh || defaultTitleEn
        },
        excerpt: {
          zh: excerptZh || excerptEn || (hasPhotos ? `收录 ${entryPhotos.length} 张实拍照片。` : '新增旅途记录。'),
          en: excerptEn || excerptZh || (hasPhotos ? `Includes ${entryPhotos.length} film photo(s).` : 'New travelogue chapter.')
        },
        cover: coverSrc
      };

      if (hasMd) {
        entryRecord.markdown = {};
        inlineMdObj = {};
        if (mdZh) {
          const existingZhPath =
            editInfo && editInfo.markdownPaths && editInfo.markdownPaths.zh
              ? String(editInfo.markdownPaths.zh).replace(/^\.\//, '')
              : '';
          const zhRepoPath = existingZhPath.startsWith('posts/') ? existingZhPath : `posts/${slug}-zh.md`;
          const zhFilename = zhRepoPath.split('/').pop();
          entryRecord.markdown.zh = `./${zhRepoPath}`;
          mdUploads.push({ lang: 'zh', filename: zhFilename, repoPath: zhRepoPath, content: mdZh });
          inlineMdObj.zh = mdZh;
        }
        if (mdEn) {
          const existingEnPath =
            editInfo && editInfo.markdownPaths && editInfo.markdownPaths.en
              ? String(editInfo.markdownPaths.en).replace(/^\.\//, '')
              : '';
          const enRepoPath = existingEnPath.startsWith('posts/') ? existingEnPath : `posts/${slug}-en.md`;
          const enFilename = enRepoPath.split('/').pop();
          entryRecord.markdown.en = `./${enRepoPath}`;
          mdUploads.push({ lang: 'en', filename: enFilename, repoPath: enRepoPath, content: mdEn });
          inlineMdObj.en = mdEn;
        }
      }
    }

    // Attach only inline images still referenced in ZH or EN markdown body
    const combinedMd = `${mdZh}\n${mdEn}`;
    const referencedInlineFiles = (state.pendingInlineImages || [])
      .filter((img) => img && img.file && combinedMd.includes(img.relativeSrc))
      .map((img) => ({
        file: img.file,
        previewUrl: img.previewUrl,
        role: 'inline',
        repoPath: img.repoPath,
        relativeSrc: img.relativeSrc,
        filename: img.filename
      }));

    return {
      mode: isNew ? 'new-city' : 'update',
      editEntryId: editInfo ? editInfo.entryId : null,
      cityId,
      cityMeta,
      newCityObj,
      entryRecord,
      mdUploads,
      inlineMdObj,
      photoRecords,
      photoFiles: [...photoFiles, ...referencedInlineFiles],
      coverFile: photoFiles[0] ? photoFiles[0].file : null
    };
  }

  function applyPayloadToCitiesArray(citiesArr, payload, { attachTransientPreviews = false } = {}) {
    repairBrokenCityIds(citiesArr);

    let targetCity = null;
    if (payload.newCityObj) {
      const freshCity = JSON.parse(JSON.stringify(payload.newCityObj));
      freshCity.id = buildCitySlug(freshCity.name.en, freshCity.lat, freshCity.lng, citiesArr);
      payload.cityId = freshCity.id;
      citiesArr.push(freshCity);
      targetCity = freshCity;
    } else {
      targetCity = citiesArr.find((c) => c.id === payload.cityId);
    }

    if (!targetCity) return null;

    const incomingPhotos = Array.isArray(payload.photoRecords)
      ? payload.photoRecords
      : payload.photoRecord
        ? [payload.photoRecord]
        : [];

    if (incomingPhotos.length > 0) {
      if (!Array.isArray(targetCity.photos)) targetCity.photos = [];
      for (let i = incomingPhotos.length - 1; i >= 0; i -= 1) {
        const photoCopy = JSON.parse(JSON.stringify(incomingPhotos[i]));
        if (attachTransientPreviews && payload.photoFiles && payload.photoFiles[i] && payload.photoFiles[i].previewUrl) {
          photoCopy.previewDataUrl = payload.photoFiles[i].previewUrl;
        }
        targetCity.photos.unshift(photoCopy);
      }
      if (!targetCity.cover && targetCity.photos[0]) {
        targetCity.cover = targetCity.photos[0].src;
      }
    }

    if (payload.entryRecord) {
      if (!Array.isArray(targetCity.entries)) targetCity.entries = [];
      const entryCopy = JSON.parse(JSON.stringify(payload.entryRecord));
      if (attachTransientPreviews) {
        if (payload.inlineMdObj) entryCopy.inlineMarkdown = payload.inlineMdObj;
        const coverFile = (payload.photoFiles || []).find((f) => f.role === 'cover');
        if (coverFile && coverFile.previewUrl) {
          entryCopy.coverPreviewUrl = coverFile.previewUrl;
        }
      }
      if (payload.editEntryId) {
        const idx = targetCity.entries.findIndex((e) => e.id === payload.editEntryId);
        if (idx >= 0) {
          targetCity.entries[idx] = { ...targetCity.entries[idx], ...entryCopy, id: targetCity.entries[idx].id };
        } else {
          targetCity.entries.unshift(entryCopy);
        }
      } else {
        targetCity.entries.unshift(entryCopy);
      }
      if (!targetCity.cover && entryCopy.cover) {
        targetCity.cover = entryCopy.cover;
      }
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
      await ensureNewCityGeocodedBeforeSubmit();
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
            ? `已暂存本地预览至「${targetCity.name.zh}」胶片墙！确认无误后点击「发布并同步上线」即可全网生效。`
            : `Previewed locally in ${targetCity.name.en}'s Contact Sheet! Click "Publish & Go Live" to make it live.`,
          { isSuccess: true }
        );
        setTimeout(() => {
          closeStudio();
          if (contactSheet) contactSheet.open(targetCity.id);
        }, 650);
      } else {
        setStudioStatus(
          state.lang === 'zh'
            ? `已暂存本地预览到地球仪（${targetCity.name.zh}）！确认无误后点击「发布并同步上线」即可永久上线。`
            : `Previewed locally on the globe (${targetCity.name.en})! Click "Publish & Go Live" to make it live.`,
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

      // Step 2: Compress all selected photos (1-5) to 2K (automatically strips exact GPS privacy!)
      const photoFiles = Array.isArray(payload.photoFiles) ? payload.photoFiles : [];
      const imageUploads = [];
      for (let i = 0; i < photoFiles.length; i += 1) {
        const pf = photoFiles[i];
        if (!pf || !pf.file) continue;
        setStudioStatus(
          lang === 'zh'
            ? `⏳ 正在优化压缩照片 (${i + 1}/${photoFiles.length}) 并剥离原图定位隐私...`
            : `⏳ Optimizing photo (${i + 1}/${photoFiles.length}) & stripping GPS privacy...`
        );
        const prefix = pf.role === 'cover' ? `${payload.cityId}-cover` : pf.role === 'inline' ? `${payload.cityId}-inline` : `${payload.cityId}-${i + 1}`;
        const prepared = await ghSync.prepareImageForUpload(pf.file, { prefix });
        const finalRepoPath = pf.role === 'inline' && pf.repoPath ? pf.repoPath : prepared.repoPath;
        const finalRelSrc = pf.role === 'inline' && pf.relativeSrc ? pf.relativeSrc : prepared.relativeSrc;
        const finalFilename = pf.role === 'inline' && pf.filename ? pf.filename : prepared.filename;
        imageUploads.push({
          role: pf.role || 'photo',
          photoIndex: pf.photoIndex,
          repoPath: finalRepoPath,
          relativeSrc: finalRelSrc,
          filename: finalFilename,
          base64: prepared.base64
        });
      }

      const role = ghSync.getRelayRole();
      setStudioStatus(
        role === 'guest'
          ? (lang === 'zh' ? '✉ 正在将你的明信片寄往 Lancito 编辑部...' : '✉ Sending your postcard to the Lancito editorial desk...')
          : (lang === 'zh' ? '⏳ 正在同步发布到主站...' : '⏳ Publishing directly to your live site...')
      );

      // Strip non-serializable File handles before sending JSON
      const cleanPayload = {
        mode: payload.mode,
        editEntryId: payload.editEntryId || null,
        cityId: payload.cityId,
        cityMeta: { id: payload.cityMeta.id, name: payload.cityMeta.name },
        newCityObj: payload.newCityObj || null,
        entryRecord: payload.entryRecord || null,
        mdUploads: payload.mdUploads || [],
        photoRecord: payload.photoRecord || null,
        photoRecords: payload.photoRecords || []
      };

      const result = await ghSync.publishViaRelay({
        payload: cleanPayload,
        imageUploads,
        contributorName: (ghSync.relayAuth && ghSync.relayAuth.author) || '',
        lang
      });

      const cityEn = payload.cityMeta.name.en || payload.cityId;
      const cityZh = payload.cityMeta.name.zh || cityEn;

      if (result.role === 'guest') {
        // Capture postcard receipt snapshot before resetting inputs
        const receiptPhotoUrl =
          (payload.photoFiles && payload.photoFiles[0] && payload.photoFiles[0].previewUrl) ||
          (payload.entryRecord && payload.entryRecord.cover) ||
          (payload.photoRecord && payload.photoRecord.src) ||
          (payload.cityMeta && payload.cityMeta.cover) ||
          '';
        const receiptPhotoCount = payload.photoFiles ? payload.photoFiles.length : (receiptPhotoUrl ? 1 : 0);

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
          photoCount: receiptPhotoCount,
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
          ? ` <a href="${escapeHtml(result.commitUrl)}" target="_blank" rel="noopener">${lang === 'zh' ? '查看更新记录 ↗' : 'View Commit ↗'}</a>`
          : '';
        setStudioStatus(
          lang === 'zh'
            ? `✅ 已发布「${escapeHtml(cityZh)}」！网站将在约 30 秒内自动刷新上线。${commitLink}`
            : `✅ Published "${escapeHtml(cityEn)}"! Site refreshes in ~30s.${commitLink}`,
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
          ? '请先在上方展开的「高级直连发布通道」中填入账号用户名、存储库名称与访问密钥。'
          : 'Please enter your GitHub username, repository, and token in the Cloud Sync panel above first.'
      );
      return;
    }

    const publishBtn = document.getElementById('btn-gh-publish');
    state.isPublishing = true;
    publishBtn.disabled = true;

    let payload;
    try {
      // Step 0: Auto-locate city if typed, validate input, then auto-translate blanks!
      await ensureNewCityGeocodedBeforeSubmit();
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
      const photoFiles = Array.isArray(payload.photoFiles) ? payload.photoFiles : [];
      const totalSteps = photoFiles.length + mdUploads.length + 1;
      let stepIdx = 0;

      // Step 1: Upload all local photos (1-5) cleanly
      for (let i = 0; i < photoFiles.length; i += 1) {
        const pf = photoFiles[i];
        if (!pf || !pf.file) continue;
        stepIdx += 1;
        setStudioStatus(
          lang === 'zh'
            ? `⏳ [${stepIdx}/${totalSteps}] 正在优化并上传照片 (${i + 1}/${photoFiles.length})...`
            : `⏳ [${stepIdx}/${totalSteps}] Optimizing & uploading photo (${i + 1}/${photoFiles.length})...`
        );
        const prefix = pf.role === 'cover' ? `${payload.cityId}-cover` : pf.role === 'inline' ? `${payload.cityId}-inline` : `${payload.cityId}-${i + 1}`;
        const prepared = await ghSync.prepareImageForUpload(pf.file, { prefix });
        const finalRepoPath = pf.role === 'inline' && pf.repoPath ? pf.repoPath : prepared.repoPath;
        const finalFilename = pf.role === 'inline' && pf.filename ? pf.filename : prepared.filename;
        await ghSync.upsertFile(
          finalRepoPath,
          prepared.base64,
          `feat(assets): upload ${cityEn} image (${finalFilename})`,
          lang
        );
        if (pf.role !== 'inline') {
          if (pf.role === 'cover' || (i === 0 && payload.mode !== 'photo' && !payload.editEntryId)) {
            if (payload.entryRecord) payload.entryRecord.cover = prepared.relativeSrc;
            if (payload.newCityObj) payload.newCityObj.cover = prepared.relativeSrc;
            const coverEl = document.getElementById('entry-cover');
            if (coverEl) coverEl.value = prepared.relativeSrc;
          }
          if (typeof pf.photoIndex === 'number' && payload.photoRecords && payload.photoRecords[pf.photoIndex]) {
            payload.photoRecords[pf.photoIndex].src = prepared.relativeSrc;
          }
        }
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
          ? `⏳ [${stepIdx}/${totalSteps}] 正在保存并同步全站目录...`
          : `⏳ [${stepIdx}/${totalSteps}] Saving & syncing atlas catalog...`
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
        ? ` <a href="${escapeHtml(commitResult.commitUrl)}" target="_blank" rel="noopener">${lang === 'zh' ? '查看更新记录 ↗' : 'View Commit ↗'}</a>`
        : '';

      const bilingualTag =
        mdUploads.length === 2
          ? (lang === 'zh' ? '（中英双正文已同步发布）' : ' (Bilingual ZH + EN published)')
          : '';

      setStudioStatus(
        lang === 'zh'
          ? `✅ 已直接发布「${escapeHtml(cityZh)}」${bilingualTag}！网站将在约 30 秒后自动刷新上线。${linkHtml}`
          : `✅ Published "${escapeHtml(cityEn)}"${bilingualTag}! Site refreshes in ~30s.${linkHtml}`,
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

    let previewMd = raw;
    if (previewMd && Array.isArray(state.pendingInlineImages) && state.pendingInlineImages.length) {
      state.pendingInlineImages.forEach((img) => {
        if (img && img.relativeSrc && img.previewUrl) {
          previewMd = previewMd.split(img.relativeSrc).join(img.previewUrl);
        }
      });
    }
    const parsedBody = previewMd
      ? sanitizePreviewHtml(window.marked ? window.marked.parse(previewMd) : `<p>${escapeHtml(previewMd)}</p>`)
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
      const inlineInput = document.getElementById('md-inline-img-input');
      if (inlineInput) {
        inlineInput.click();
        return;
      }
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

  // ---------- v2.4 Module 1: Inline Markdown Image Paste / Drop / Pick ----------
  function renderMdInlineBar() {
    const bar = document.getElementById('md-inline-bar');
    const label = document.getElementById('md-inline-label');
    const chips = document.getElementById('md-inline-chips');
    if (!bar || !label || !chips) return;

    const list = state.pendingInlineImages || [];
    if (!list.length) {
      bar.hidden = true;
      chips.innerHTML = '';
      return;
    }

    bar.hidden = false;
    label.textContent =
      state.lang === 'zh'
        ? `🖼 正文已挂接 ${list.length} 张本地插图（发布时自动 2K 压缩并剥离定位隐私直传）`
        : `🖼 ${list.length} inline image(s) queued (auto-compressed & uploaded on publish)`;

    chips.innerHTML = list
      .map(
        (img, idx) => `
          <span class="md-inline-chip">
            <img src="${img.previewUrl}" alt="${escapeHtml(img.filename)}" />
            <span>${escapeHtml(img.filename)}</span>
            <button type="button" class="md-inline-chip-rm" data-rm-inline="${idx}" title="移除插图">×</button>
          </span>
        `
      )
      .join('');

    chips.querySelectorAll('[data-rm-inline]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.rmInline, 10);
        if (idx >= 0 && idx < state.pendingInlineImages.length) {
          const [removed] = state.pendingInlineImages.splice(idx, 1);
          if (removed && removed.previewUrl && removed.previewUrl.startsWith('blob:')) {
            URL.revokeObjectURL(removed.previewUrl);
          }
          renderMdInlineBar();
          if (state.mdViewMode !== 'write') renderLiveMarkdownPreviews();
        }
      });
    });
  }

  function insertInlineImagesIntoMarkdown(fileList, targetTextarea = null) {
    const files = Array.from(fileList || []).filter((f) => f && f.type && f.type.startsWith('image/'));
    if (!files.length) return;

    const ta = targetTextarea || getTargetMdTextarea();
    if (!ta) return;

    const remaining = Math.max(0, 7 - state.pendingInlineImages.length);
    const toInsert = files.slice(0, remaining);
    if (!toInsert.length) {
      setStudioStatus(state.lang === 'zh' ? '单篇游记最多挂接 7 张正文本地插图。' : 'Up to 7 inline images per essay.');
      return;
    }

    const isZh = ta.id === 'entry-markdown-zh';
    const cityPrefix =
      (state.destTarget && state.destTarget.cityId) ||
      toAsciiSlug((document.getElementById('new-city-en') && document.getElementById('new-city-en').value) || '') ||
      'essay';

    const snippets = [];
    toInsert.forEach((file, idx) => {
      const rawName = file.name && file.name !== 'image.png' ? file.name : `paste-${idx + 1}.jpg`;
      let safeFilename = window.LancitoGitHubSync
        ? window.LancitoGitHubSync.sanitizeImageFilename(rawName, `${cityPrefix}-inline`)
        : `inline-${Date.now()}-${idx + 1}.jpg`;
      if (!/\.(jpg|jpeg|webp)$/i.test(safeFilename)) {
        safeFilename = safeFilename.replace(/\.[a-z0-9]+$/i, '.jpg');
        if (!safeFilename.endsWith('.jpg')) safeFilename += '.jpg';
      }
      const repoPath = `assets/images/${safeFilename}`;
      const relativeSrc = `./${repoPath}`;
      const previewUrl = URL.createObjectURL(file);

      state.pendingInlineImages.push({
        file,
        previewUrl,
        filename: safeFilename,
        repoPath,
        relativeSrc
      });

      const alt = isZh ? '旅途配图' : 'Travel photo';
      snippets.push(`![${alt}](${relativeSrc})`);
    });

    const start = ta.selectionStart;
    const beforeChar = start > 0 ? ta.value[start - 1] : '';
    const lead = start === 0 ? '' : beforeChar === '\n' ? '\n' : '\n\n';
    const insertBlock = `${lead}${snippets.join('\n\n')}\n\n`;
    replaceTextareaSelection(ta, insertBlock, insertBlock.length, 0);

    renderMdInlineBar();
    if (state.mdViewMode !== 'write') {
      renderLiveMarkdownPreviews();
    }
    scheduleComposerAutosave();
  }

  // ---------- v2.4 Module 2: Writing Auto-Save Draft Protection ----------
  const COMPOSER_FIELD_IDS = [
    'entry-date', 'entry-cover', 'entry-title-zh', 'entry-title-en',
    'entry-excerpt-zh', 'entry-excerpt-en', 'entry-markdown-zh', 'entry-markdown-en',
    'new-city-zh', 'new-city-en', 'new-country-zh', 'new-country-en',
    'new-city-lat', 'new-city-lng', 'new-city-region', 'new-tagline-zh', 'new-tagline-en',
    'photo-caption-zh', 'photo-caption-en', 'photo-date', 'photo-film',
    'photo-camera', 'photo-focal', 'photo-aperture', 'photo-shutter', 'photo-iso'
  ];

  function hasActiveComposerText() {
    return ['entry-title-zh', 'entry-title-en', 'entry-excerpt-zh', 'entry-excerpt-en', 'entry-markdown-zh', 'entry-markdown-en', 'photo-caption-zh', 'photo-caption-en'].some((id) => {
      const el = document.getElementById(id);
      return Boolean(el && el.value.trim());
    });
  }

  function saveComposerAutosaveNow() {
    const indicator = document.getElementById('md-autosave-indicator');
    if (!hasActiveComposerText()) {
      try { localStorage.removeItem(STORAGE_KEYS.composerAutosave); } catch (_) {}
      if (indicator) indicator.textContent = '';
      return;
    }

    const fields = {};
    COMPOSER_FIELD_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) fields[id] = el.value;
    });

    const snapshot = {
      savedAt: new Date().toISOString(),
      studioTab: state.studioTab === 'photo' ? 'photo' : 'journal',
      destTarget: state.destTarget,
      editingEntry: state.editingEntry,
      fields
    };

    try {
      localStorage.setItem(STORAGE_KEYS.composerAutosave, JSON.stringify(snapshot));
      if (indicator) {
        const hhmm = new Date().toTimeString().slice(0, 5);
        indicator.textContent = state.lang === 'zh' ? `💾 已暂存 ${hhmm}` : `💾 Saved ${hhmm}`;
      }
    } catch (_) {}
  }

  function scheduleComposerAutosave() {
    if (state.autosaveTimer) clearTimeout(state.autosaveTimer);
    state.autosaveTimer = setTimeout(saveComposerAutosaveNow, 600);
  }

  function clearComposerAutosave() {
    if (state.autosaveTimer) clearTimeout(state.autosaveTimer);
    try { localStorage.removeItem(STORAGE_KEYS.composerAutosave); } catch (_) {}
    const bar = document.getElementById('autosave-restore-bar');
    if (bar) bar.hidden = true;
    const indicator = document.getElementById('md-autosave-indicator');
    if (indicator) indicator.textContent = '';
  }

  function checkComposerAutosaveBanner() {
    const bar = document.getElementById('autosave-restore-bar');
    const textEl = document.getElementById('autosave-restore-text');
    if (!bar || !textEl) return;

    if (hasActiveComposerText() || state.studioTab === 'manage') {
      bar.hidden = true;
      return;
    }

    let parsed = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.composerAutosave);
      if (raw) parsed = JSON.parse(raw);
    } catch (_) {}

    if (!parsed || !parsed.fields) {
      bar.hidden = true;
      return;
    }

    const previewTitle =
      parsed.fields['entry-title-zh'] ||
      parsed.fields['entry-title-en'] ||
      parsed.fields['photo-caption-zh'] ||
      (parsed.fields['entry-markdown-zh'] || parsed.fields['entry-markdown-en'] || '').slice(0, 18);

    if (!previewTitle) {
      bar.hidden = true;
      return;
    }

    const d = parsed.savedAt ? new Date(parsed.savedAt) : null;
    const timeStr = d && !Number.isNaN(d.getTime()) ? d.toTimeString().slice(0, 5) : '';
    textEl.textContent =
      state.lang === 'zh'
        ? `💾 检测到上次未发布的写作草稿${timeStr ? `（${timeStr}）` : ''}：「${previewTitle}」`
        : `💾 Unsaved writing draft found${timeStr ? ` (${timeStr})` : ''}: "${previewTitle}"`;
    bar.hidden = false;
  }

  function restoreComposerAutosave() {
    let parsed = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.composerAutosave);
      if (raw) parsed = JSON.parse(raw);
    } catch (_) {}
    if (!parsed || !parsed.fields) return;

    setStudioTab(parsed.studioTab === 'photo' ? 'photo' : 'journal');

    COMPOSER_FIELD_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el && parsed.fields[id] !== undefined) {
        el.value = parsed.fields[id];
      }
    });

    if (parsed.destTarget && parsed.destTarget.type === 'existing' && parsed.destTarget.cityId) {
      selectExistingDestination(parsed.destTarget.cityId);
    } else if (parsed.destTarget && parsed.destTarget.type === 'new' && parsed.fields['new-city-zh']) {
      state.destTarget = { type: 'new', cityId: null };
      const pill = document.getElementById('smart-dest-pill');
      const pillText = document.getElementById('smart-dest-pill-text');
      const searchRow = document.getElementById('smart-dest-search-row');
      if (searchRow) searchRow.hidden = true;
      if (pill && pillText) {
        pillText.textContent = `✨ ${parsed.fields['new-city-zh']} · ${parsed.fields['new-country-zh'] || ''}`;
        pill.classList.remove('is-existing');
        pill.hidden = false;
      }
      renderSmartQuickChips();
      syncLegacyStudioMode();
      updateNewCityTechVisibility();
    }

    if (parsed.editingEntry) {
      state.editingEntry = parsed.editingEntry;
      syncEditEntryBanner();
    }

    updateMdCounters();
    const bar = document.getElementById('autosave-restore-bar');
    if (bar) bar.hidden = true;
    setStudioStatus(
      state.lang === 'zh'
        ? '✓ 已恢复上次暂存的文字草稿（注：如含本地图片请重新选择）。'
        : '✓ Restored saved text draft (re-attach any local photos if needed).',
      { isSuccess: true }
    );
  }

  // ---------- v2.4 Module 3: Admin Full-Loop Content Manager ----------
  function syncEditEntryBanner() {
    const banner = document.getElementById('edit-entry-banner');
    const textEl = document.getElementById('edit-entry-text');
    if (banner && textEl) {
      if (state.editingEntry) {
        banner.hidden = false;
        textEl.textContent =
          state.lang === 'zh'
            ? `✏️ 正在编辑已有游记：「${state.editingEntry.titleLabel}」 — 保存后将原地覆盖更新`
            : `✏️ Editing existing chapter: "${state.editingEntry.titleLabel}" — saves in-place`;
      } else {
        banner.hidden = true;
      }
    }
    syncRelayUI();
  }

  function exitEditEntryMode({ resetFields = true } = {}) {
    state.editingEntry = null;
    syncEditEntryBanner();
    if (resetFields) {
      resetStudioTextInputs('update');
    }
  }

  function setManageStatus(msg, { isSuccess = false, isHtml = false } = {}) {
    const el = document.getElementById('manage-status');
    if (!el) return;
    el.classList.toggle('is-success', isSuccess);
    if (isHtml) el.innerHTML = msg;
    else el.textContent = msg;
  }

  function renderManageCitySelector(preselectCityId = null) {
    const sel = document.getElementById('manage-city-select');
    if (!sel) return;
    const prev = preselectCityId || sel.value || state.selectedCityId;
    sel.innerHTML = state.cities
      .map((c) => {
        const eCount = Array.isArray(c.entries) ? c.entries.length : 0;
        const pCount = Array.isArray(c.photos) ? c.photos.length : 0;
        const label =
          state.lang === 'zh'
            ? `${localize(c.name)} · ${localize(c.country)}（${eCount} 篇游记 · ${pCount} 帧）`
            : `${localize(c.name)} · ${localize(c.country)} (${eCount} stories · ${pCount} photos)`;
        return `<option value="${escapeHtml(c.id)}">${escapeHtml(label)}</option>`;
      })
      .join('');

    if (prev && state.cities.some((c) => c.id === prev)) {
      sel.value = prev;
    } else if (state.cities[0]) {
      sel.value = state.cities[0].id;
    }
  }

  function renderManageSelectedCity() {
    const sel = document.getElementById('manage-city-select');
    if (!sel) return;
    const city = state.cities.find((c) => c.id === sel.value);
    if (!city) return;

    document.getElementById('manage-city-zh').value = (city.name && city.name.zh) || '';
    document.getElementById('manage-city-en').value = (city.name && city.name.en) || '';
    document.getElementById('manage-country-zh').value = (city.country && city.country.zh) || '';
    document.getElementById('manage-country-en').value = (city.country && city.country.en) || '';
    document.getElementById('manage-city-lat').value = Number(city.lat).toFixed(4);
    document.getElementById('manage-city-lng').value = Number(city.lng).toFixed(4);
    document.getElementById('manage-city-region').value = city.region || 'other';
    document.getElementById('manage-city-cover').value = city.cover || '';
    document.getElementById('manage-tagline-zh').value = (city.tagline && city.tagline.zh) || '';
    document.getElementById('manage-tagline-en').value = (city.tagline && city.tagline.en) || '';

    const entries = Array.isArray(city.entries) ? city.entries : [];
    const eCountEl = document.getElementById('manage-entries-count');
    const eListEl = document.getElementById('manage-entries-list');
    if (eCountEl) eCountEl.textContent = String(entries.length);
    if (eListEl) {
      if (!entries.length) {
        eListEl.innerHTML = `<p class="manage-empty-hint">${state.lang === 'zh' ? '该城市暂无游记记录。' : 'No travelogues yet for this city.'}</p>`;
      } else {
        eListEl.innerHTML = entries
          .map((entry) => {
            const titleStr = localize(entry.title) || entry.id;
            const hasMd = Boolean(entry.markdown && (entry.markdown.zh || entry.markdown.en));
            const subParts = [
              entry.date || '',
              entry.author ? `by ${entry.author}` : '',
              hasMd ? (state.lang === 'zh' ? '含长文 .md' : 'Markdown') : (state.lang === 'zh' ? '仅简讯/足迹' : 'Note only')
            ].filter(Boolean);
            return `
              <div class="manage-entry-row">
                <div class="manage-entry-meta">
                  <div class="manage-entry-title">${escapeHtml(titleStr)}</div>
                  <div class="manage-entry-sub">${escapeHtml(subParts.join(' · '))}</div>
                </div>
                <div class="manage-entry-actions">
                  <button type="button" class="chip-btn" data-manage-edit-entry="${escapeHtml(entry.id)}">${state.lang === 'zh' ? '✏️ 载入编辑' : '✏️ Edit'}</button>
                  <button type="button" class="text-btn danger-text" data-manage-del-entry="${escapeHtml(entry.id)}">${state.lang === 'zh' ? '🗑 删除' : '🗑 Delete'}</button>
                </div>
              </div>
            `;
          })
          .join('');

        eListEl.querySelectorAll('[data-manage-edit-entry]').forEach((btn) => {
          btn.addEventListener('click', () => loadEntryIntoStudioForEdit(city.id, btn.dataset.manageEditEntry));
        });
        eListEl.querySelectorAll('[data-manage-del-entry]').forEach((btn) => {
          btn.addEventListener('click', () => handleManageDeleteEntry(city.id, btn.dataset.manageDelEntry));
        });
      }
    }

    const photos = Array.isArray(city.photos) ? city.photos : [];
    const pCountEl = document.getElementById('manage-photos-count');
    const pGridEl = document.getElementById('manage-photos-grid');
    if (pCountEl) pCountEl.textContent = String(photos.length);
    if (pGridEl) {
      if (!photos.length) {
        pGridEl.innerHTML = `<p class="manage-empty-hint">${state.lang === 'zh' ? '该城市照片墙暂无实拍帧。' : 'No gallery photos yet.'}</p>`;
      } else {
        pGridEl.innerHTML = photos
          .map((p, idx) => {
            const cap = localize(p.caption) || `#${idx + 1}`;
            const thumb = p.previewDataUrl || p.src || '';
            const isCurrentCover = city.cover && p.src && city.cover === p.src;
            return `
              <div class="manage-photo-item">
                <img class="manage-photo-thumb" src="${escapeHtml(thumb)}" alt="${escapeHtml(cap)}" loading="lazy" />
                <div class="manage-photo-foot">
                  <div class="manage-photo-cap" title="${escapeHtml(cap)}">${escapeHtml(cap)}</div>
                  <div class="manage-photo-btns">
                    <button type="button" class="chip-btn" data-manage-set-cover="${escapeHtml(p.src || '')}" ${isCurrentCover ? 'disabled' : ''}>${isCurrentCover ? (state.lang === 'zh' ? '✓ 当前封面' : '✓ Cover') : (state.lang === 'zh' ? '★ 设封面' : '★ Cover')}</button>
                    <button type="button" class="text-btn danger-text" data-manage-del-photo-id="${escapeHtml(p.id || '')}" data-manage-del-photo-src="${escapeHtml(p.src || '')}">${state.lang === 'zh' ? '删除' : 'Del'}</button>
                  </div>
                </div>
              </div>
            `;
          })
          .join('');

        pGridEl.querySelectorAll('[data-manage-set-cover]').forEach((btn) => {
          btn.addEventListener('click', () => handleManageSetCityCover(city.id, btn.dataset.manageSetCover));
        });
        pGridEl.querySelectorAll('[data-manage-del-photo-id]').forEach((btn) => {
          btn.addEventListener('click', () =>
            handleManageDeletePhoto(city.id, btn.dataset.manageDelPhotoId, btn.dataset.manageDelPhotoSrc)
          );
        });
      }
    }
  }

  async function executeAdminManageAction(action, data, localMutatorFn, commitMsg) {
    const lang = state.lang;

    if (ghSync && ghSync.isRelayActive()) {
      readRelayFormIntoConfig();
      if (!ghSync.hasRelayPasscode()) {
        throw new Error(lang === 'zh' ? '请先在上方输入站长口令。' : 'Please enter Admin Passcode above first.');
      }
      if (!ghSync.getRelayRole()) {
        const v = await ghSync.verifyRelayPasscode(ghSync.relayAuth.passcode);
        ghSync.saveRelayState({ role: v.role, author: ghSync.relayAuth.author || v.label || '' });
        syncRelayUI();
      }
      if (ghSync.getRelayRole() !== 'admin') {
        throw new Error(lang === 'zh' ? '仅限站长口令执行在线管理与删除操作。' : 'Admin passcode required for content management.');
      }
      const res = await ghSync.manageViaRelay({ action, data });
      if (Array.isArray(res.cities)) {
        state.cities = res.cities;
        state.remoteFingerprint = computeCitiesFingerprint(state.cities);
      }
      return res;
    }

    readGitHubFormIntoConfig();
    if (!ghSync || !ghSync.isConfigured()) {
      throw new Error(
        lang === 'zh'
          ? '请先配置站长口令或 GitHub 访问令牌后再执行在线修改。'
          : 'Please configure Admin Passcode or GitHub Token first.'
      );
    }

    const remoteCities = await ghSync.fetchLatestTravels(lang);
    let working = Array.isArray(remoteCities) && remoteCities.length ? remoteCities : JSON.parse(JSON.stringify(state.cities));
    working = localMutatorFn(working) || working;
    const commitRes = await ghSync.publishTravelsJson(working, commitMsg, lang);
    state.cities = working;
    state.remoteFingerprint = computeCitiesFingerprint(state.cities);
    return { ok: true, commitUrl: commitRes.commitUrl, cities: working };
  }

  async function handleManageSaveCity() {
    const sel = document.getElementById('manage-city-select');
    const cityId = sel ? sel.value : '';
    if (!cityId) return;

    const data = {
      cityId,
      nameZh: document.getElementById('manage-city-zh').value.trim(),
      nameEn: document.getElementById('manage-city-en').value.trim(),
      countryZh: document.getElementById('manage-country-zh').value.trim(),
      countryEn: document.getElementById('manage-country-en').value.trim(),
      lat: parseFloat(document.getElementById('manage-city-lat').value),
      lng: parseFloat(document.getElementById('manage-city-lng').value),
      region: document.getElementById('manage-city-region').value,
      cover: document.getElementById('manage-city-cover').value.trim(),
      taglineZh: document.getElementById('manage-tagline-zh').value.trim(),
      taglineEn: document.getElementById('manage-tagline-en').value.trim()
    };

    if (!data.nameZh || !data.nameEn || Number.isNaN(data.lat) || Number.isNaN(data.lng)) {
      setManageStatus(state.lang === 'zh' ? '请确保城市中英文名与经纬度有效。' : 'Please provide valid names and coordinates.');
      return;
    }

    const btn = document.getElementById('btn-manage-save-city');
    if (btn) btn.disabled = true;
    setManageStatus(state.lang === 'zh' ? '⏳ 正在保存城市信息并同步云端...' : '⏳ Saving city changes...');

    try {
      const res = await executeAdminManageAction(
        'update-city',
        data,
        (cities) => {
          const c = cities.find((x) => x.id === cityId);
          if (c) {
            c.name = { zh: data.nameZh, en: data.nameEn };
            c.country = { zh: data.countryZh, en: data.countryEn };
            c.lat = Number(data.lat.toFixed(4));
            c.lng = Number(data.lng.toFixed(4));
            c.region = data.region;
            c.cover = data.cover;
            c.tagline = { zh: data.taglineZh, en: data.taglineEn };
          }
          return cities;
        },
        `fix(atlas): update ${data.nameEn || cityId} metadata`
      );

      localStorage.removeItem(STORAGE_KEYS.drafts);
      const updated = state.cities.find((c) => c.id === cityId);
      renderAllViews(updated || null);
      renderManageCitySelector(cityId);
      renderManageSelectedCity();
      if (updated && state.selectedCityId === cityId) renderCityDrawer(updated);

      const link = res.commitUrl ? ` <a href="${escapeHtml(res.commitUrl)}" target="_blank" rel="noopener">${state.lang === 'zh' ? '查看提交 ↗' : 'View Commit ↗'}</a>` : '';
      setManageStatus(
        state.lang === 'zh'
          ? `✅ 已更新「${escapeHtml(data.nameZh)}」信息与坐标，约 30 秒全网同步！${link}`
          : `✅ Updated "${escapeHtml(data.nameEn)}"! Live in ~30s.${link}`,
        { isSuccess: true, isHtml: true }
      );
    } catch (err) {
      setManageStatus(`❌ ${err.message || String(err)}`);
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  async function handleManageRegeocodeCity() {
    const nameZh = (document.getElementById('manage-city-zh') && document.getElementById('manage-city-zh').value.trim()) || '';
    const nameEn = (document.getElementById('manage-city-en') && document.getElementById('manage-city-en').value.trim()) || '';
    const query = nameZh || nameEn;
    if (!query) return;

    setManageStatus(state.lang === 'zh' ? `⌖ 正在重查「${query}」的精准坐标...` : `⌖ Looking up "${query}"...`);
    try {
      let candidates = await queryCloudflareGeocode(query);
      if (candidates === null) {
        candidates = await queryOpenMeteoBilingual(query);
        if (!candidates.length) candidates = await queryNominatimFallback(query);
      }
      if (!candidates || !candidates.length) {
        setManageStatus(state.lang === 'zh' ? `未查到「${query}」的匹配坐标。` : `No coordinates found for "${query}".`);
        return;
      }
      const top = candidates[0];
      if (top.nameEn) document.getElementById('manage-city-en').value = top.nameEn;
      if (top.countryZh) document.getElementById('manage-country-zh').value = top.countryZh;
      if (top.countryEn) document.getElementById('manage-country-en').value = top.countryEn;
      document.getElementById('manage-city-lat').value = Number(top.lat).toFixed(4);
      document.getElementById('manage-city-lng').value = Number(top.lng).toFixed(4);
      if (top.region) document.getElementById('manage-city-region').value = top.region;
      setManageStatus(
        state.lang === 'zh'
          ? `✓ 已重查并填入新坐标：${formatCoords(top.lat, top.lng)}（请点击下方「💾 保存城市修改」生效）`
          : `✓ Updated coords to ${formatCoords(top.lat, top.lng)} — click Save to apply.`,
        { isSuccess: true }
      );
    } catch (err) {
      setManageStatus(`❌ ${err.message || String(err)}`);
    }
  }

  async function handleManageDeleteCity() {
    const sel = document.getElementById('manage-city-select');
    const cityId = sel ? sel.value : '';
    const city = state.cities.find((c) => c.id === cityId);
    if (!city) return;

    const nameLabel = localize(city.name);
    const ok = window.confirm(
      state.lang === 'zh'
        ? `确定要从星图永久删除「${nameLabel}」及其下全部游记/照片索引吗？`
        : `Permanently delete "${nameLabel}" and its entries/photos from the atlas?`
    );
    if (!ok) return;

    setManageStatus(state.lang === 'zh' ? `⏳ 正在删除「${nameLabel}」...` : `⏳ Deleting "${nameLabel}"...`);
    try {
      await executeAdminManageAction(
        'delete-city',
        { cityId },
        (cities) => cities.filter((c) => c.id !== cityId),
        `chore(atlas): delete city ${(city.name && city.name.en) || cityId}`
      );
      localStorage.removeItem(STORAGE_KEYS.drafts);
      if (state.selectedCityId === cityId) closeCityDrawer();
      renderAllViews(null);
      renderManageCitySelector();
      renderManageSelectedCity();
      setManageStatus(
        state.lang === 'zh' ? `✅ 已删除城市「${nameLabel}」。` : `✅ Deleted "${nameLabel}".`,
        { isSuccess: true }
      );
    } catch (err) {
      setManageStatus(`❌ ${err.message || String(err)}`);
    }
  }

  async function handleManageDeleteEntry(cityId, entryId) {
    const city = state.cities.find((c) => c.id === cityId);
    const entry = city && (city.entries || []).find((e) => e.id === entryId);
    if (!city || !entry) return;

    const titleStr = localize(entry.title) || entryId;
    const ok = window.confirm(
      state.lang === 'zh' ? `确定要删除游记「${titleStr}」吗？` : `Delete travelogue "${titleStr}"?`
    );
    if (!ok) return;

    setManageStatus(state.lang === 'zh' ? '⏳ 正在删除游记...' : '⏳ Deleting travelogue...');
    try {
      await executeAdminManageAction(
        'delete-entry',
        { cityId, entryId },
        (cities) => {
          const c = cities.find((x) => x.id === cityId);
          if (c) c.entries = (c.entries || []).filter((e) => e.id !== entryId);
          return cities;
        },
        `chore(journal): delete entry ${entryId}`
      );
      localStorage.removeItem(STORAGE_KEYS.drafts);
      renderAllViews(null);
      renderManageCitySelector(cityId);
      renderManageSelectedCity();
      if (state.selectedCityId === cityId) {
        const updated = state.cities.find((c) => c.id === cityId);
        if (updated) renderCityDrawer(updated);
      }
      setManageStatus(
        state.lang === 'zh' ? `✅ 已删除游记「${titleStr}」。` : `✅ Deleted "${titleStr}".`,
        { isSuccess: true }
      );
    } catch (err) {
      setManageStatus(`❌ ${err.message || String(err)}`);
    }
  }

  async function handleManageDeletePhoto(cityId, photoId, src) {
    const ok = window.confirm(
      state.lang === 'zh' ? '确定要从城市胶片墙移除这张照片吗？' : 'Remove this photo from the city gallery?'
    );
    if (!ok) return;

    setManageStatus(state.lang === 'zh' ? '⏳ 正在移除照片...' : '⏳ Removing photo...');
    try {
      await executeAdminManageAction(
        'delete-photo',
        { cityId, photoId, src },
        (cities) => {
          const c = cities.find((x) => x.id === cityId);
          if (c) {
            c.photos = (c.photos || []).filter((p) => {
              if (photoId && p.id === photoId) return false;
              if (!photoId && src && p.src === src) return false;
              return true;
            });
          }
          return cities;
        },
        `chore(gallery): remove photo from ${cityId}`
      );
      localStorage.removeItem(STORAGE_KEYS.drafts);
      renderAllViews(null);
      renderManageCitySelector(cityId);
      renderManageSelectedCity();
      setManageStatus(state.lang === 'zh' ? '✅ 已移除该照片。' : '✅ Photo removed.', { isSuccess: true });
    } catch (err) {
      setManageStatus(`❌ ${err.message || String(err)}`);
    }
  }

  async function handleManageSetCityCover(cityId, coverSrc) {
    if (!coverSrc) return;
    setManageStatus(state.lang === 'zh' ? '⏳ 正在更新城市封面...' : '⏳ Updating city cover...');
    try {
      await executeAdminManageAction(
        'set-city-cover',
        { cityId, cover: coverSrc },
        (cities) => {
          const c = cities.find((x) => x.id === cityId);
          if (c) c.cover = coverSrc;
          return cities;
        },
        `chore(atlas): set cover for ${cityId}`
      );
      localStorage.removeItem(STORAGE_KEYS.drafts);
      renderAllViews(null);
      renderManageSelectedCity();
      setManageStatus(state.lang === 'zh' ? '✅ 已更新城市封面！' : '✅ City cover updated!', { isSuccess: true });
    } catch (err) {
      setManageStatus(`❌ ${err.message || String(err)}`);
    }
  }

  async function loadEntryIntoStudioForEdit(cityId, entryId) {
    const city = state.cities.find((c) => c.id === cityId);
    const entry = city && (city.entries || []).find((e) => e.id === entryId);
    if (!city || !entry) return;

    setManageStatus(state.lang === 'zh' ? '⏳ 正在拉取游记双语正文载入工坊...' : '⏳ Loading travelogue into studio...');

    const fetchMdSafe = async (relPath, inlineFallback) => {
      if (inlineFallback) return inlineFallback;
      if (!relPath) return '';
      try {
        const res = await fetch(`${relPath}?v=${Date.now()}`, { cache: 'no-store' });
        if (res.ok) return await res.text();
      } catch (_) {}
      return '';
    };

    const zhPath = entry.markdown && entry.markdown.zh ? entry.markdown.zh : '';
    const enPath = entry.markdown && entry.markdown.en ? entry.markdown.en : '';
    const [zhBody, enBody] = await Promise.all([
      fetchMdSafe(zhPath, entry.inlineMarkdown && entry.inlineMarkdown.zh),
      fetchMdSafe(enPath, entry.inlineMarkdown && entry.inlineMarkdown.en)
    ]);

    state.editingEntry = {
      cityId: city.id,
      entryId: entry.id,
      titleLabel: localize(entry.title) || entry.id,
      markdownPaths: { zh: zhPath, en: enPath }
    };

    setStudioTab('journal');
    selectExistingDestination(city.id);

    document.getElementById('entry-date').value = entry.date || '';
    document.getElementById('entry-cover').value = entry.cover || '';
    document.getElementById('entry-title-zh').value = (entry.title && entry.title.zh) || '';
    document.getElementById('entry-title-en').value = (entry.title && entry.title.en) || '';
    document.getElementById('entry-excerpt-zh').value = (entry.excerpt && entry.excerpt.zh) || '';
    document.getElementById('entry-excerpt-en').value = (entry.excerpt && entry.excerpt.en) || '';
    document.getElementById('entry-markdown-zh').value = zhBody;
    document.getElementById('entry-markdown-en').value = enBody;

    updateMdCounters();
    syncEditEntryBanner();
    setManageStatus('');
    setStudioStatus(
      state.lang === 'zh'
        ? `✏️ 已载入「${state.editingEntry.titleLabel}」，修改完成后点击下方「💾 保存游记修改并更新上线」即可原地覆盖。`
        : `✏️ Loaded "${state.editingEntry.titleLabel}". Edit and click Save to update in-place.`,
      { isSuccess: true }
    );
  }

  function resetStudioTextInputs(mode) {
    if (mode === 'photo') {
      ['photo-caption-zh', 'photo-caption-en', 'photo-src'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      state.pendingFilmPhotos = [];
      state.pendingPhotoFile = null;
      syncFilmPreviewFromMultiList();
      renderMultiPhotoStrip('film');
      const input = document.getElementById('photo-file-input');
      if (input) input.value = '';
      clearComposerAutosave();
    } else {
      [
        'entry-title-zh', 'entry-title-en', 'entry-excerpt-zh', 'entry-excerpt-en', 'entry-markdown-zh', 'entry-markdown-en', 'entry-cover',
        'smart-city-input', 'new-city-zh', 'new-city-en', 'new-country-zh', 'new-country-en', 'new-city-lat', 'new-city-lng', 'new-tagline-zh', 'new-tagline-en'
      ].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      state.pendingEntryPhotos = [];
      state.pendingCoverFile = null;
      syncEntryCoverFromMultiList();
      renderMultiPhotoStrip('entry');
      const coverInput = document.getElementById('entry-cover-file');
      if (coverInput) coverInput.value = '';
      const hint = document.getElementById('entry-cover-hint');
      if (hint) hint.hidden = true;
      state.pendingInlineImages.forEach((img) => {
        if (img && img.previewUrl && img.previewUrl.startsWith('blob:')) URL.revokeObjectURL(img.previewUrl);
      });
      state.pendingInlineImages = [];
      renderMdInlineBar();
      state.editingEntry = null;
      syncEditEntryBanner();
      clearComposerAutosave();
      updateMdCounters();
      clearSmartDestination({ focusInput: false });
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
    } else if (hash.startsWith('#/city/')) {
      const cityId = decodeURIComponent(hash.replace('#/city/', '').split('/')[0] || '');
      const city = state.cities.find((c) => c.id === cityId);
      if (city) {
        renderCityDrawer(city);
        if (globeEngine) globeEngine.selectCity(city);
      }
    }
  }

  function bindEvents() {
    document.getElementById('btn-lang-toggle').addEventListener('click', () => {
      applyLanguage(state.lang === 'zh' ? 'en' : 'zh');
    });

    document.querySelectorAll('[data-theme-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyTheme(btn.dataset.themeChoice);
      });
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

    document.querySelectorAll('[data-gazetteer-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.gazetteerView === 'cards' ? 'cards' : 'country';
        state.gazetteerView = mode;
        try {
          localStorage.setItem(STORAGE_KEYS.gazetteerView, mode);
        } catch (_) {}
        renderGazetteer();
      });
    });

    const gazToggleAllBtn = document.getElementById('btn-gazetteer-toggle-all');
    if (gazToggleAllBtn) {
      gazToggleAllBtn.addEventListener('click', () => {
        const action = gazToggleAllBtn.dataset.nextAction;
        if (action === 'collapse') {
          state.gazetteerOpenCountries = new Set();
        } else {
          const allKeys = new Set();
          getFilteredCities().forEach((c) => {
            allKeys.add((c.country && (c.country.en || c.country.zh)) || 'Other');
          });
          state.gazetteerOpenCountries = allKeys;
        }
        renderGazetteer();
      });
    }

    const gazExpandBtn = document.getElementById('btn-gazetteer-expand');
    if (gazExpandBtn) {
      gazExpandBtn.addEventListener('click', () => {
        const wasExpanded = state.gazetteerCardsExpanded;
        state.gazetteerCardsExpanded = !wasExpanded;
        renderGazetteer();
        if (wasExpanded) {
          const sec = document.getElementById('footprints-section');
          if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }

    document.getElementById('reader-close').addEventListener('click', closeReader);
    document.getElementById('reader-modal').addEventListener('click', (e) => {
      if (e.target.id === 'reader-modal') closeReader();
    });

    const readerShellEl = document.getElementById('reader-shell');
    if (readerShellEl) {
      readerShellEl.addEventListener('scroll', updateReaderScrollProgress, { passive: true });
    }

    const readerLangBtn = document.getElementById('reader-lang-btn');
    if (readerLangBtn) {
      readerLangBtn.addEventListener('click', () => {
        applyLanguage(state.lang === 'zh' ? 'en' : 'zh');
      });
    }

    const resetAtlasBtn = document.getElementById('btn-reset-atlas-filters');
    if (resetAtlasBtn) {
      resetAtlasBtn.addEventListener('click', () => {
        state.atlasYearFilter = 'all';
        state.atlasAuthorFilter = 'all';
        applyAtlasFilters();
      });
    }

    // Poster Share Modal Controls
    const posterCloseBtn = document.getElementById('poster-close');
    if (posterCloseBtn) posterCloseBtn.addEventListener('click', closePosterModal);
    const posterModalEl = document.getElementById('poster-modal');
    if (posterModalEl) {
      posterModalEl.addEventListener('click', (e) => {
        if (e.target.id === 'poster-modal') closePosterModal();
      });
    }
    document.querySelectorAll('[data-poster-style]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.posterStyle = btn.dataset.posterStyle;
        renderPosterPreview();
      });
    });
    const posterLangBtn = document.getElementById('poster-lang-toggle');
    if (posterLangBtn) {
      posterLangBtn.addEventListener('click', () => {
        state.posterLang = (state.posterLang || state.lang) === 'zh' ? 'en' : 'zh';
        renderPosterPreview();
      });
    }
    const posterDlBtn = document.getElementById('btn-poster-download');
    if (posterDlBtn) {
      posterDlBtn.addEventListener('click', () => {
        if (!state.posterDataUrl || !state.posterContext) return;
        const a = document.createElement('a');
        a.href = state.posterDataUrl;
        a.download = `lancito-${state.posterContext.city.id}-${state.posterStyle}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        const st = document.getElementById('poster-status');
        if (st) {
          st.classList.add('is-success');
          st.textContent = state.lang === 'zh' ? '✓ 高清明信片海报已开始下载！' : '✓ Poster PNG download started!';
        }
      });
    }
    const posterCopyBtn = document.getElementById('btn-poster-copy-link');
    if (posterCopyBtn) {
      posterCopyBtn.addEventListener('click', async () => {
        if (!state.posterContext) return;
        const url = buildShareUrlForPoster(state.posterContext);
        const st = document.getElementById('poster-status');
        try {
          await navigator.clipboard.writeText(url);
          if (st) {
            st.classList.add('is-success');
            st.textContent = state.lang === 'zh' ? '✓ 已复制直达分享链接，可直接发微信！' : '✓ Direct link copied!';
          }
        } catch (_) {
          if (st) {
            st.classList.remove('is-success');
            st.textContent = url;
          }
        }
      });
    }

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

    document.querySelectorAll('[data-studio-tab]').forEach((btn) => {
      btn.addEventListener('click', () => setStudioTab(btn.dataset.studioTab));
    });

    const changeDestBtn = document.getElementById('btn-change-dest');
    if (changeDestBtn) {
      changeDestBtn.addEventListener('click', () => clearSmartDestination({ focusInput: true }));
    }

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
                  ? `✓ 验证成功！欢迎${authorVal ? ' ' + authorVal : ''}，已进入「好友投稿模式」，寄出后将进入主编审阅队列。`
                  : `✓ Verified as Guest${authorVal ? ' (' + authorVal + ')' : ''}! Postcards enter the editor review queue.`);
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
        openStudio('update');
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
      status.textContent = state.lang === 'zh' ? '正在验证存储库与访问密钥权限...' : 'Verifying repository & token...';
      try {
        const info = await ghSync.testConnection(state.lang);
        status.classList.add('is-ok');
        status.textContent =
          state.lang === 'zh'
            ? `✓ 连接成功！已绑定存储库 ${info.fullName}（分支 ${ghSync.config.branch}），现在可以直接点击下方按钮发布上线。`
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
      status.textContent = state.lang === 'zh' ? '正在同步线上最新内容...' : 'Syncing latest online content...';
      try {
        const remoteCities = await ghSync.fetchLatestTravels(state.lang);
        if (!remoteCities) throw new Error(state.lang === 'zh' ? '线上暂未找到全站目录数据' : 'data/travels.json not found');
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
      status.textContent = state.lang === 'zh' ? '已从当前浏览器清除访问密钥。' : 'Token cleared from this browser.';
    });

    document.getElementById('btn-gh-publish').addEventListener('click', handleDirectGitHubPublish);

    // Multi-Photo Dropzones (Photo-First Entry Photos + Film Photo Batch)
    const photoInput = document.getElementById('photo-file-input');
    const dropzone = document.getElementById('photo-dropzone');
    if (photoInput) {
      photoInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files.length) {
          handleLocalPhotosBatchSelected(e.target.files);
          e.target.value = '';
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
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
          handleLocalPhotosBatchSelected(e.dataTransfer.files);
        }
      });
    }

    const coverInput = document.getElementById('entry-cover-file');
    const entryDropzone = document.getElementById('entry-photos-dropzone');
    if (coverInput) {
      coverInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files.length) {
          handleEntryPhotosSelected(e.target.files);
          e.target.value = '';
        }
      });
    }
    if (entryDropzone) {
      ['dragenter', 'dragover'].forEach((evt) => {
        entryDropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          entryDropzone.classList.add('is-dragover');
        });
      });
      ['dragleave', 'drop'].forEach((evt) => {
        entryDropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          entryDropzone.classList.remove('is-dragover');
        });
      });
      entryDropzone.addEventListener('drop', (e) => {
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
          handleEntryPhotosSelected(e.dataTransfer.files);
        }
      });
    }

    // Unified Smart Destination Search & Instant Atlas Autocomplete
    const geocodeBtn = document.getElementById('btn-smart-geocode');
    if (geocodeBtn) {
      geocodeBtn.addEventListener('click', handleGeocodeLookup);
    }
    const smartInput = document.getElementById('smart-city-input');
    if (smartInput) {
      smartInput.addEventListener('input', (e) => {
        renderInstantAtlasMatches(e.target.value);
      });
      smartInput.addEventListener('keydown', (e) => {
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
      const pane = ta.closest('.md-pane');
      ta.addEventListener('input', updateMdCounters);
      ta.addEventListener('focus', () => setActiveMdTextarea(id));
      ta.addEventListener('keydown', handleMarkdownTextareaKeydown);

      ta.addEventListener('paste', (e) => {
        const items = e.clipboardData && e.clipboardData.items;
        if (!items) return;
        const pastedImages = [];
        for (let i = 0; i < items.length; i += 1) {
          if (items[i].type && items[i].type.startsWith('image/')) {
            const f = items[i].getAsFile();
            if (f) pastedImages.push(f);
          }
        }
        if (pastedImages.length) {
          e.preventDefault();
          setActiveMdTextarea(id);
          insertInlineImagesIntoMarkdown(pastedImages, ta);
        }
      });

      ['dragenter', 'dragover'].forEach((evt) => {
        ta.addEventListener(evt, (e) => {
          if (e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files')) {
            e.preventDefault();
            if (pane) pane.classList.add('is-img-dragover');
          }
        });
      });
      ['dragleave', 'drop'].forEach((evt) => {
        ta.addEventListener(evt, () => {
          if (pane) pane.classList.remove('is-img-dragover');
        });
      });
      ta.addEventListener('drop', (e) => {
        const files = e.dataTransfer && e.dataTransfer.files;
        if (!files || !files.length) return;
        const imgs = Array.from(files).filter((f) => f.type && f.type.startsWith('image/'));
        if (imgs.length) {
          e.preventDefault();
          setActiveMdTextarea(id);
          insertInlineImagesIntoMarkdown(imgs, ta);
        }
      });
    });

    const mdInlineInput = document.getElementById('md-inline-img-input');
    if (mdInlineInput) {
      mdInlineInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files.length) {
          insertInlineImagesIntoMarkdown(e.target.files);
          e.target.value = '';
        }
      });
    }

    const studioFormEl = document.getElementById('studio-form');
    if (studioFormEl) {
      studioFormEl.addEventListener('input', scheduleComposerAutosave);
      studioFormEl.addEventListener('change', scheduleComposerAutosave);
    }

    const restoreAutoBtn = document.getElementById('btn-restore-autosave');
    if (restoreAutoBtn) restoreAutoBtn.addEventListener('click', restoreComposerAutosave);
    const discardAutoBtn = document.getElementById('btn-discard-autosave');
    if (discardAutoBtn) discardAutoBtn.addEventListener('click', clearComposerAutosave);

    const cancelEditBtn = document.getElementById('btn-cancel-edit-entry');
    if (cancelEditBtn) {
      cancelEditBtn.addEventListener('click', () => exitEditEntryMode({ resetFields: true }));
    }

    const manageCitySel = document.getElementById('manage-city-select');
    if (manageCitySel) manageCitySel.addEventListener('change', renderManageSelectedCity);
    const manageRefreshBtn = document.getElementById('btn-manage-refresh');
    if (manageRefreshBtn) {
      manageRefreshBtn.addEventListener('click', async () => {
        setManageStatus(state.lang === 'zh' ? '⏳ 正在拉取云端最新列表...' : '⏳ Refreshing live data...');
        await loadTravelsData();
        renderAllViews(null);
        renderManageCitySelector();
        renderManageSelectedCity();
        setManageStatus(state.lang === 'zh' ? '✓ 已同步最新云端内容。' : '✓ Synced with latest live data.', { isSuccess: true });
      });
    }
    const manageRegeoBtn = document.getElementById('btn-manage-regeocode');
    if (manageRegeoBtn) manageRegeoBtn.addEventListener('click', handleManageRegeocodeCity);
    const manageSaveCityBtn = document.getElementById('btn-manage-save-city');
    if (manageSaveCityBtn) manageSaveCityBtn.addEventListener('click', handleManageSaveCity);
    const manageDelCityBtn = document.getElementById('btn-manage-delete-city');
    if (manageDelCityBtn) manageDelCityBtn.addEventListener('click', handleManageDeleteCity);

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
        state.lang === 'zh' ? '已重置为线上最新发布的正式内容。' : 'Reset to latest published online content.'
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
      } else if (document.getElementById('poster-modal').classList.contains('is-open')) {
        closePosterModal();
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
    if (window.LancitoPosterGenerator) posterGen = new window.LancitoPosterGenerator();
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
