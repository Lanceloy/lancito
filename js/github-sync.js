/**
 * Lancito GitHub Direct Publishing Engine (v1.4)
 * Uses official GitHub Contents REST API with user's browser-local Fine-grained PAT.
 */
class LancitoGitHubSync {
  constructor() {
    this.storageKey = 'lancito_gh_sync_v1';
    this.apiBase = 'https://api.github.com';
    this.config = this.loadConfig();
    this.relayAuth = this.loadRelayState();
    this.relayStatus = { relayAvailable: false, configured: false, hasGemini: false };
  }

  detectDefaults() {
    let owner = '';
    let repo = 'lancito';
    try {
      const host = window.location.hostname || '';
      if (host.endsWith('.github.io')) {
        owner = host.replace('.github.io', '');
        const segs = window.location.pathname.split('/').filter(Boolean);
        if (segs.length > 0) repo = segs[0];
      }
    } catch (_) {}
    return { owner, repo, branch: 'main', token: '', autoCompress: true };
  }

  loadConfig() {
    const defaults = this.detectDefaults();
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return {
        owner: parsed.owner || defaults.owner,
        repo: parsed.repo || defaults.repo,
        branch: parsed.branch || 'main',
        token: parsed.token || '',
        autoCompress: parsed.autoCompress !== undefined ? Boolean(parsed.autoCompress) : true
      };
    } catch (_) {
      return defaults;
    }
  }

  saveConfig(partial) {
    this.config = {
      ...this.config,
      ...partial
    };
    localStorage.setItem(this.storageKey, JSON.stringify(this.config));
    return this.config;
  }

  clearToken() {
    this.config.token = '';
    localStorage.setItem(this.storageKey, JSON.stringify(this.config));
  }

  isConfigured() {
    return Boolean(this.config.owner && this.config.repo && this.config.token);
  }

  headers() {
    return {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${this.config.token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      'Content-Type': 'application/json'
    };
  }

  encodeRepoPath(path) {
    return path
      .replace(/^\.?\/+/, '')
      .split('/')
      .map((seg) => encodeURIComponent(seg))
      .join('/');
  }

  // UTF-8 safe Base64 encoding for Markdown & JSON
  static textToBase64(text) {
    const bytes = new TextEncoder().encode(text);
    let binary = '';
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
  }

  // UTF-8 safe Base64 decoding
  static base64ToText(base64) {
    const clean = (base64 || '').replace(/\s+/g, '');
    const binary = atob(clean);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder('utf-8').decode(bytes);
  }

  static blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = String(reader.result || '');
        const commaIdx = result.indexOf(',');
        resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
      };
      reader.onerror = () => reject(new Error('Failed to read image file'));
      reader.readAsDataURL(blob);
    });
  }

  static sanitizeImageFilename(originalName, prefix = 'photo') {
    const name = String(originalName || 'image.jpg');
    const dotIdx = name.lastIndexOf('.');
    const rawStem = dotIdx > 0 ? name.slice(0, dotIdx) : name;
    const rawExt = dotIdx > 0 ? name.slice(dotIdx + 1).toLowerCase() : 'jpg';
    const safeExt = ['jpg', 'jpeg', 'png', 'webp'].includes(rawExt) ? (rawExt === 'jpeg' ? 'jpg' : rawExt) : 'jpg';
    const safeStem = rawStem
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 32);
    const stamp = Date.now().toString().slice(-5);
    const finalStem = safeStem ? `${prefix}-${safeStem}-${stamp}` : `${prefix}-${stamp}`;
    return `${finalStem}.${safeExt}`;
  }

  // Smart client-side 2K compression (preserves already-extracted EXIF in travels.json)
  async prepareImageForUpload(file, { prefix = 'photo', maxEdge = 2048, quality = 0.86 } = {}) {
    let targetBlob = file;
    let filename = LancitoGitHubSync.sanitizeImageFilename(file.name, prefix);
    const isCompressible =
      this.config.autoCompress &&
      /^image\/(jpeg|jpg|png|webp)$/i.test(file.type || '');

    if (isCompressible) {
      try {
        const bitmapUrl = URL.createObjectURL(file);
        const img = await new Promise((resolve, reject) => {
          const el = new Image();
          el.onload = () => resolve(el);
          el.onerror = reject;
          el.src = bitmapUrl;
        });
        URL.revokeObjectURL(bitmapUrl);

        const maxDim = Math.max(img.naturalWidth, img.naturalHeight);
        const needsResize = maxDim > maxEdge || file.size > 1.2 * 1024 * 1024;

        if (needsResize) {
          const scale = maxDim > maxEdge ? maxEdge / maxDim : 1;
          const w = Math.max(1, Math.round(img.naturalWidth * scale));
          const h = Math.max(1, Math.round(img.naturalHeight * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);

          const compressed = await new Promise((resolve) =>
            canvas.toBlob((b) => resolve(b), 'image/jpeg', quality)
          );
          if (compressed && compressed.size < file.size) {
            targetBlob = compressed;
            filename = filename.replace(/\.[a-z0-9]+$/i, '.jpg');
          }
        }
      } catch (err) {
        console.warn('Image compression skipped, uploading original:', err);
      }
    }

    const base64 = await LancitoGitHubSync.blobToBase64(targetBlob);
    return {
      filename,
      repoPath: `assets/images/${filename}`,
      relativeSrc: `./assets/images/${filename}`,
      base64,
      sizeKB: Math.round(targetBlob.size / 1024)
    };
  }

  formatApiError(status, body, lang = 'zh') {
    const apiMsg = (body && body.message) || '';
    if (status === 401) {
      return lang === 'zh'
        ? '身份验证失败 (401)：访问令牌无效或已过期，请重新检查 Token。'
        : 'Authentication failed (401): Token is invalid or expired.';
    }
    if (status === 403) {
      return lang === 'zh'
        ? '权限不足 (403)：请确认令牌已勾选该仓库的 Contents → Read and write 权限。'
        : 'Permission denied (403): Ensure token has Contents (Read and write) permission.';
    }
    if (status === 404) {
      return lang === 'zh'
        ? `未找到仓库或分支 (404)：请检查用户名「${this.config.owner}」、仓库名「${this.config.repo}」及分支「${this.config.branch}」。`
        : `Not found (404): Check owner "${this.config.owner}", repo "${this.config.repo}", and branch "${this.config.branch}".`;
    }
    if (status === 409) {
      return lang === 'zh'
        ? '文件版本冲突 (409)：仓库刚被更新过，请重新点击发布按钮重试一次。'
        : 'Version conflict (409): Repository changed recently—please click publish again.';
    }
    return lang === 'zh'
      ? `GitHub 接口报错 (${status})：${apiMsg || '请检查网络连接或配置'}`
      : `GitHub API Error (${status}): ${apiMsg || 'Check network or settings.'}`;
  }

  async testConnection(lang = 'zh') {
    if (!this.isConfigured()) {
      throw new Error(
        lang === 'zh'
          ? '请先填写 GitHub 用户名、仓库名与访问令牌。'
          : 'Please enter your GitHub username, repository name, and token.'
      );
    }

    const url = `${this.apiBase}/repos/${encodeURIComponent(this.config.owner)}/${encodeURIComponent(this.config.repo)}`;
    const res = await fetch(url, {
      method: 'GET',
      headers: this.headers(),
      cache: 'no-store'
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(this.formatApiError(res.status, data, lang));
    }

    // Verify branch exists too
    const branchUrl = `${url}/branches/${encodeURIComponent(this.config.branch)}`;
    const bRes = await fetch(branchUrl, {
      method: 'GET',
      headers: this.headers(),
      cache: 'no-store'
    });
    if (!bRes.ok) {
      const bData = await bRes.json().catch(() => ({}));
      throw new Error(this.formatApiError(bRes.status, bData, lang));
    }

    return {
      fullName: data.full_name,
      defaultBranch: data.default_branch,
      canPush: data.permissions ? Boolean(data.permissions.push) : true
    };
  }

  async getFile(path, lang = 'zh') {
    const encoded = this.encodeRepoPath(path);
    const url = `${this.apiBase}/repos/${encodeURIComponent(this.config.owner)}/${encodeURIComponent(this.config.repo)}/contents/${encoded}?ref=${encodeURIComponent(this.config.branch)}`;
    const res = await fetch(url, {
      method: 'GET',
      headers: this.headers(),
      cache: 'no-store'
    });

    if (res.status === 404) return null;
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(this.formatApiError(res.status, data, lang));
    }

    return {
      sha: data.sha,
      content: data.content,
      text: data.content ? LancitoGitHubSync.base64ToText(data.content) : ''
    };
  }

  async upsertFile(path, base64Content, commitMessage, lang = 'zh') {
    const existing = await this.getFile(path, lang);
    const encoded = this.encodeRepoPath(path);
    const url = `${this.apiBase}/repos/${encodeURIComponent(this.config.owner)}/${encodeURIComponent(this.config.repo)}/contents/${encoded}`;

    const body = {
      message: commitMessage,
      content: base64Content,
      branch: this.config.branch
    };
    if (existing && existing.sha) {
      body.sha = existing.sha;
    }

    const res = await fetch(url, {
      method: 'PUT',
      headers: this.headers(),
      body: JSON.stringify(body)
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(this.formatApiError(res.status, data, lang));
    }

    return {
      commitUrl: (data.commit && data.commit.html_url) || '',
      sha: (data.content && data.content.sha) || ''
    };
  }

  async fetchLatestTravels(lang = 'zh') {
    const file = await this.getFile('data/travels.json', lang);
    if (!file || !file.text) return null;
    const parsed = JSON.parse(file.text);
    return Array.isArray(parsed.cities) ? parsed.cities : null;
  }

  async publishTravelsJson(cities, commitMessage, lang = 'zh') {
    const cleanCities = cities.map((city) => ({
      ...city,
      entries: (city.entries || []).map(({ inlineMarkdown, ...rest }) => rest),
      photos: (city.photos || []).map(({ previewDataUrl, ...rest }) => rest)
    }));
    const jsonStr = JSON.stringify({ cities: cleanCities }, null, 2) + '\n';
    const b64 = LancitoGitHubSync.textToBase64(jsonStr);
    return this.upsertFile('data/travels.json', b64, commitMessage, lang);
  }

  // ---------- Cloudflare Pages Cloud Relay Methods (v2.0) ----------
  loadRelayState() {
    try {
      const raw = localStorage.getItem('lancito_cf_relay_v2');
      if (!raw) return { passcode: '', author: '', role: null, forceLegacy: false };
      const p = JSON.parse(raw);
      return {
        passcode: p.passcode || '',
        author: p.author || '',
        role: p.role || null,
        forceLegacy: Boolean(p.forceLegacy)
      };
    } catch (_) {
      return { passcode: '', author: '', role: null, forceLegacy: false };
    }
  }

  saveRelayState(partial) {
    this.relayAuth = { ...(this.relayAuth || this.loadRelayState()), ...partial };
    try {
      localStorage.setItem('lancito_cf_relay_v2', JSON.stringify(this.relayAuth));
    } catch (_) {}
    return this.relayAuth;
  }

  clearRelayPasscode() {
    this.saveRelayState({ passcode: '', role: null });
  }

  async probeRelay() {
    this.relayAuth = this.loadRelayState();
    this.relayStatus = { relayAvailable: false, configured: false, hasGemini: false };
    if (window.location.protocol === 'file:') return this.relayStatus;

    try {
      const res = await fetch('./api/status', { method: 'GET', cache: 'no-store' });
      if (!res.ok) return this.relayStatus;
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) return this.relayStatus;
      const data = await res.json();
      if (data && data.relayAvailable) {
        this.relayStatus = data;
        // Re-verify saved passcode silently if present
        if (data.configured && this.relayAuth.passcode) {
          try {
            const v = await this.verifyRelayPasscode(this.relayAuth.passcode);
            this.saveRelayState({ role: v.role, author: this.relayAuth.author || v.label || '' });
          } catch (_) {
            this.saveRelayState({ role: null });
          }
        }
      }
    } catch (_) {
      // Running on static GitHub Pages without Cloudflare Functions -> stay in direct mode
    }
    return this.relayStatus;
  }

  isRelayActive() {
    return Boolean(
      this.relayStatus &&
      this.relayStatus.relayAvailable &&
      this.relayStatus.configured &&
      !(this.relayAuth && this.relayAuth.forceLegacy)
    );
  }

  hasRelayPasscode() {
    return Boolean(this.relayAuth && this.relayAuth.passcode);
  }

  getRelayRole() {
    return (this.relayAuth && this.relayAuth.role) || null;
  }

  async verifyRelayPasscode(passcode) {
    const res = await fetch('./api/status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passcode: String(passcode || '').trim() })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.valid) {
      throw new Error(data.error || `口令校验失败 (${res.status})`);
    }
    return data;
  }

  async publishViaRelay({ payload, imageUpload = null, imageUploads = null, contributorName = '', lang = 'zh' }) {
    const passcode = (this.relayAuth && this.relayAuth.passcode) || '';
    const res = await fetch('./api/publish', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        passcode,
        contributorName,
        lang,
        payload,
        imageUpload,
        imageUploads
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      throw new Error(data.error || `云端中转发布失败 (${res.status})`);
    }
    return data;
  }

  async manageViaRelay({ action, data }) {
    const passcode = (this.relayAuth && this.relayAuth.passcode) || '';
    const res = await fetch('./api/manage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passcode, action, data })
    });
    const out = await res.json().catch(() => ({}));
    if (!res.ok || !out.ok) {
      throw new Error(out.error || `管理操作失败 (${res.status})`);
    }
    return out;
  }
}

window.LancitoGitHubSync = LancitoGitHubSync;
