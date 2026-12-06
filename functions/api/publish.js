/**
 * Cloudflare Pages Function: /api/publish
 * Dual-role secure GitHub relay:
 *  - ADMIN_PASSCODE  -> Direct commit to main branch (owner instant publishing).
 *  - GUEST_PASSCODES -> Creates a new contrib/* branch and opens a Pull Request for owner review!
 */

const GH_API = 'https://api.github.com';

function jsonResp(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

function textToBase64(text) {
  const bytes = new TextEncoder().encode(String(text || ''));
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64ToText(base64) {
  const clean = String(base64 || '').replace(/\s+/g, '');
  const binary = atob(clean);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder('utf-8').decode(bytes);
}

function encodeRepoPath(path) {
  return String(path || '')
    .replace(/^\.?\/+/, '')
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');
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
      city.id = buildCitySlug(nameEn, city.lat, city.lng, citiesArr.filter((c) => c !== city));
    }
    seen.add(city.id);
  });
}

function parseGuestCodes(raw = '') {
  const entries = [];
  String(raw || '')
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .forEach((item) => {
      const idx = item.indexOf(':');
      if (idx > 0) {
        const label = item.slice(0, idx).trim();
        const code = item.slice(idx + 1).trim();
        if (code) entries.push({ label, code });
      } else {
        entries.push({ label: '', code: item });
      }
    });
  return entries;
}

function verifyRole(env, passcode) {
  const input = String(passcode || '').trim();
  if (!input) return null;
  if (env.ADMIN_PASSCODE && input === String(env.ADMIN_PASSCODE).trim()) {
    return { role: 'admin', label: '' };
  }
  const matched = parseGuestCodes(env.GUEST_PASSCODES || '').find((g) => g.code === input);
  if (matched) {
    return { role: 'guest', label: matched.label || '' };
  }
  return null;
}

function ghHeaders(token) {
  return {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${token}`,
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'Lancito-Cloudflare-Relay/2.0',
    'Content-Type': 'application/json'
  };
}

async function ghGetFile(owner, repo, branch, path, token) {
  const url = `${GH_API}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${encodeRepoPath(path)}?ref=${encodeURIComponent(branch)}`;
  const res = await fetch(url, { method: 'GET', headers: ghHeaders(token) });
  if (res.status === 404) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(`GitHub GET ${path} failed (${res.status}): ${data.message || 'Unknown error'}`);
  }
  return { sha: data.sha, text: data.content ? base64ToText(data.content) : '' };
}

async function ghUpsertFile(owner, repo, branch, path, base64Content, message, token) {
  const existing = await ghGetFile(owner, repo, branch, path, token);
  const url = `${GH_API}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${encodeRepoPath(path)}`;
  const body = { message, content: base64Content, branch };
  if (existing && existing.sha) body.sha = existing.sha;

  const res = await fetch(url, {
    method: 'PUT',
    headers: ghHeaders(token),
    body: JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(`GitHub PUT ${path} failed (${res.status}): ${data.message || 'Check token Contents permission'}`);
  }
  return {
    commitUrl: (data.commit && data.commit.html_url) || '',
    sha: (data.content && data.content.sha) || ''
  };
}

async function ghCreateBranch(owner, repo, baseBranch, newBranchName, token) {
  const refUrl = `${GH_API}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/git/ref/heads/${encodeURIComponent(baseBranch)}`;
  const refRes = await fetch(refUrl, { method: 'GET', headers: ghHeaders(token) });
  const refData = await refRes.json().catch(() => ({}));
  if (!refRes.ok || !refData.object || !refData.object.sha) {
    throw new Error(`无法读取基准分支 ${baseBranch} (${refRes.status}): ${refData.message || ''}`);
  }

  const createUrl = `${GH_API}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/git/refs`;
  const createRes = await fetch(createUrl, {
    method: 'POST',
    headers: ghHeaders(token),
    body: JSON.stringify({
      ref: `refs/heads/${newBranchName}`,
      sha: refData.object.sha
    })
  });
  const createData = await createRes.json().catch(() => ({}));
  if (!createRes.ok) {
    throw new Error(`创建投稿审核分支失败 (${createRes.status}): ${createData.message || ''}`);
  }
  return newBranchName;
}

async function ghCreatePullRequest(owner, repo, { title, head, base, body }, token) {
  const url = `${GH_API}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/pulls`;
  const res = await fetch(url, {
    method: 'POST',
    headers: ghHeaders(token),
    body: JSON.stringify({ title, head, base, body })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 403) {
      throw new Error('创建审核单 (PR) 权限不足 (403)：请在 GitHub 令牌中开启 Pull requests → Read and write 权限。');
    }
    throw new Error(`创建 Pull Request 失败 (${res.status}): ${data.message || ''}`);
  }
  return { prUrl: data.html_url || '', prNumber: data.number || '' };
}

function isSafeRepoPath(path, allowedPrefix) {
  const clean = String(path || '').replace(/^\.?\/+/, '');
  return clean.startsWith(allowedPrefix) && !clean.includes('..') && !clean.startsWith('/');
}

export async function onRequestPost({ request, env }) {
  try {
    const reqBody = await request.json().catch(() => ({}));
    const auth = verifyRole(env, reqBody.passcode);
    if (!auth) {
      return jsonResp({ error: '口令无效，无法发布 / Invalid passcode.' }, 401);
    }

    const token = String(env.GITHUB_TOKEN || '').trim();
    const owner = String(env.GITHUB_OWNER || '').trim();
    const repo = String(env.GITHUB_REPO || '').trim();
    const baseBranch = String(env.GITHUB_BRANCH || 'main').trim() || 'main';

    if (!token || !owner || !repo) {
      return jsonResp(
        { error: 'Cloudflare 服务端环境变量未配置完整（需要 GITHUB_TOKEN / GITHUB_OWNER / GITHUB_REPO）。' },
        503
      );
    }

    const payload = reqBody.payload;
    if (!payload || !payload.mode || !payload.cityMeta) {
      return jsonResp({ error: '提交数据不完整 / Missing payload.' }, 400);
    }

    // Support both batch imageUploads[] (up to 5 photos in one commit/PR) and legacy single imageUpload
    const rawUploads = Array.isArray(reqBody.imageUploads)
      ? reqBody.imageUploads
      : reqBody.imageUpload
        ? [reqBody.imageUpload]
        : [];

    if (payload.editEntryId && auth.role !== 'admin') {
      return jsonResp({ error: '仅限站长口令在线编辑已有游记 / Admin passcode required to edit existing entries.' }, 403);
    }

    if (rawUploads.length > 12) {
      return jsonResp({ error: '单次最多支持上传 12 张图片（含正文插图），请精简后重试。' }, 400);
    }

    let totalBase64Len = 0;
    for (const item of rawUploads) {
      if (!item || !item.base64) continue;
      if (item.base64.length > 9 * 1024 * 1024) {
        return jsonResp({ error: '单张图片体积过大，请勾选 2K 压缩或换小一点的图片后重试。' }, 413);
      }
      totalBase64Len += item.base64.length;
    }
    if (totalBase64Len > 32 * 1024 * 1024) {
      return jsonResp({ error: '本次多图总体积过大，请减少图片数量后重试。' }, 413);
    }

    const contributorName = String(reqBody.contributorName || auth.label || '').trim().slice(0, 40);
    const cityEn = (payload.cityMeta.name && payload.cityMeta.name.en) || payload.cityId || 'city';
    const cityZh = (payload.cityMeta.name && payload.cityMeta.name.zh) || cityEn;
    const safeCitySlug = toAsciiSlug(cityEn || payload.cityId) || 'trip';

    // Determine target branch: main for admin, new contrib branch for guest PR
    let targetBranch = baseBranch;
    if (auth.role === 'guest') {
      const stamp = Date.now().toString().slice(-6);
      const branchName = `contrib/${safeCitySlug}-${stamp}`;
      targetBranch = await ghCreateBranch(owner, repo, baseBranch, branchName, token);
    }

    const uploadedFiles = [];
    let uploadedPhotoCount = 0;

    // 1. Upload all images in batch
    for (let idx = 0; idx < rawUploads.length; idx += 1) {
      const img = rawUploads[idx];
      if (!img || !img.base64 || !img.repoPath) continue;
      if (!isSafeRepoPath(img.repoPath, 'assets/images/')) {
        return jsonResp({ error: 'Invalid image path.' }, 400);
      }
      const imgMsg =
        auth.role === 'guest'
          ? `contrib(assets): upload ${cityEn} image ${idx + 1}/${rawUploads.length} by ${contributorName || 'friend'}`
          : `feat(assets): upload ${cityEn} image (${img.filename || 'photo'})`;

      await ghUpsertFile(owner, repo, targetBranch, img.repoPath, img.base64, imgMsg, token);
      uploadedFiles.push(img.repoPath);
      uploadedPhotoCount += 1;

      const relSrc = img.relativeSrc || `./${img.repoPath}`;
      if (img.role !== 'inline') {
        if (img.role === 'cover' || (idx === 0 && payload.mode !== 'photo' && !payload.editEntryId)) {
          if (payload.entryRecord) payload.entryRecord.cover = relSrc;
          if (payload.newCityObj) payload.newCityObj.cover = relSrc;
        }
        if (typeof img.photoIndex === 'number' && Array.isArray(payload.photoRecords) && payload.photoRecords[img.photoIndex]) {
          payload.photoRecords[img.photoIndex].src = relSrc;
        } else if (idx === 0 && payload.mode === 'photo' && payload.photoRecord) {
          payload.photoRecord.src = relSrc;
        }
      }
    }

    // 2. Upload Markdown dispatches if present
    const mdUploads = Array.isArray(payload.mdUploads) ? payload.mdUploads : [];
    for (const mdItem of mdUploads) {
      if (!mdItem || !mdItem.repoPath || !mdItem.content) continue;
      if (!isSafeRepoPath(mdItem.repoPath, 'posts/')) {
        return jsonResp({ error: 'Invalid post path.' }, 400);
      }
      const mdMsg =
        auth.role === 'guest'
          ? `contrib(posts): submit ${cityEn} ${String(mdItem.lang || '').toUpperCase()} dispatch by ${contributorName || 'friend'}`
          : `feat(posts): publish ${cityEn} ${String(mdItem.lang || '').toUpperCase()} travelogue (${mdItem.filename})`;
      await ghUpsertFile(owner, repo, targetBranch, mdItem.repoPath, textToBase64(mdItem.content), mdMsg, token);
      uploadedFiles.push(mdItem.repoPath);
    }

    // 3. Fetch latest data/travels.json from targetBranch, merge cleanly & commit
    const remoteFile = await ghGetFile(owner, repo, targetBranch, 'data/travels.json', token);
    let mergedCities = [];
    if (remoteFile && remoteFile.text) {
      const parsed = JSON.parse(remoteFile.text);
      mergedCities = Array.isArray(parsed.cities) ? parsed.cities : [];
    }
    repairBrokenCityIds(mergedCities);

    let targetCity = null;
    if (payload.newCityObj) {
      const freshCity = JSON.parse(JSON.stringify(payload.newCityObj));
      freshCity.id = buildCitySlug(freshCity.name && freshCity.name.en, freshCity.lat, freshCity.lng, mergedCities);
      payload.cityId = freshCity.id;
      mergedCities.push(freshCity);
      targetCity = freshCity;
    } else {
      targetCity = mergedCities.find((c) => c.id === payload.cityId);
    }

    if (!targetCity) {
      return jsonResp({ error: `未找到目标城市 (${payload.cityId})` }, 400);
    }

    // Merge batch photoRecords[] (or legacy single photoRecord) in any mode
    const incomingPhotos = Array.isArray(payload.photoRecords)
      ? payload.photoRecords
      : payload.photoRecord
        ? [payload.photoRecord]
        : [];

    if (incomingPhotos.length > 0) {
      if (!Array.isArray(targetCity.photos)) targetCity.photos = [];
      const existingSrcs = new Set(targetCity.photos.map((p) => p && p.src).filter(Boolean));
      for (let i = incomingPhotos.length - 1; i >= 0; i -= 1) {
        const photoCopy = JSON.parse(JSON.stringify(incomingPhotos[i]));
        delete photoCopy.previewDataUrl;
        if (contributorName) photoCopy.author = contributorName;
        if (photoCopy.src && !existingSrcs.has(photoCopy.src)) {
          targetCity.photos.unshift(photoCopy);
          existingSrcs.add(photoCopy.src);
        }
      }
      if (!targetCity.cover && targetCity.photos[0] && targetCity.photos[0].src) {
        targetCity.cover = targetCity.photos[0].src;
      }
    }

    // Merge entryRecord (in-place update if admin passed editEntryId, else unshift new chapter)
    if (payload.entryRecord) {
      if (!Array.isArray(targetCity.entries)) targetCity.entries = [];
      const entryCopy = JSON.parse(JSON.stringify(payload.entryRecord));
      delete entryCopy.inlineMarkdown;
      delete entryCopy.coverPreviewUrl;
      if (payload.editEntryId && auth.role === 'admin') {
        const idx = targetCity.entries.findIndex((e) => e.id === payload.editEntryId);
        if (idx >= 0) {
          const prev = targetCity.entries[idx];
          targetCity.entries[idx] = {
            ...prev,
            ...entryCopy,
            id: prev.id,
            author: entryCopy.author || prev.author
          };
        } else {
          targetCity.entries.unshift(entryCopy);
        }
      } else {
        if (contributorName) entryCopy.author = contributorName;
        targetCity.entries.unshift(entryCopy);
      }
    }

    const cleanCities = mergedCities.map((c) => ({
      ...c,
      entries: (c.entries || []).map(({ inlineMarkdown, coverPreviewUrl, ...rest }) => rest),
      photos: (c.photos || []).map(({ previewDataUrl, ...rest }) => rest)
    }));

    const jsonStr = JSON.stringify({ cities: cleanCities }, null, 2) + '\n';
    const jsonCommitMsg =
      auth.role === 'guest'
        ? `contrib(atlas): ${payload.newCityObj ? 'new-city' : payload.mode} for ${cityEn} by ${contributorName || 'friend'}`
        : payload.mode === 'photo'
          ? `feat(gallery): add ${incomingPhotos.length || 1} film frame(s) to ${cityEn}`
          : payload.newCityObj
            ? `feat(atlas): pin new city ${cityEn}`
            : payload.editEntryId
              ? `fix(journal): edit ${cityEn} travelogue (${payload.editEntryId})`
              : `feat(journal): update ${cityEn} travelogue`;

    const commitRes = await ghUpsertFile(
      owner,
      repo,
      targetBranch,
      'data/travels.json',
      textToBase64(jsonStr),
      jsonCommitMsg,
      token
    );
    uploadedFiles.push('data/travels.json');

    // Admin finishes directly on main
    if (auth.role === 'admin') {
      return jsonResp({
        ok: true,
        role: 'admin',
        commitUrl: commitRes.commitUrl,
        cityId: payload.cityId,
        cities: cleanCities
      });
    }

    // Guest opens a Pull Request for owner review & merge
    const actionLabel =
      payload.newCityObj
        ? '点亮新城市明信片'
        : payload.mode === 'photo'
          ? '胶片照片投稿'
          : '城市回忆明信片';

    const titleDetail =
      payload.entryRecord && payload.entryRecord.title
        ? payload.entryRecord.title.zh || payload.entryRecord.title.en || ''
        : incomingPhotos[0] && incomingPhotos[0].caption
          ? incomingPhotos[0].caption.zh || incomingPhotos[0].caption.en || ''
          : '';

    const photoBadge = uploadedPhotoCount > 1 ? ` [${uploadedPhotoCount} 图]` : '';
    const prTitle = `[好友投稿] ${cityZh}${titleDetail ? '：' + titleDetail : ` (${actionLabel})`}${photoBadge}${contributorName ? ` — by ${contributorName}` : ''}`;

    const prBodyLines = [
      `## ✉️ Lancito 好友投稿审核单`,
      ``,
      `- **投稿类型**：${actionLabel}`,
      `- **所属城市**：${cityZh} (${cityEn})`,
      `- **投稿署名**：${contributorName || '匿名好友'}`,
      uploadedPhotoCount > 0 ? `- **附带实拍**：共 ${uploadedPhotoCount} 张照片（原图 GPS 隐私已在客户端压缩剥离）` : '',
      titleDetail ? `- **标题 / 图注**：${titleDetail}` : '',
      ``,
      `### 本次提交文件`,
      ...uploadedFiles.map((f) => `- \`${f}\``),
      ``,
      `> ✅ 站长检查上方 **Files changed** 确认照片和文字无误后，点击下方绿色按钮 **Merge pull request**，Cloudflare Pages 将在约 30 秒内自动同步上线！`
    ].filter((l) => l !== '');

        const pr = await ghCreatePullRequest(
      owner,
      repo,
      {
        title: prTitle,
        head: targetBranch,
        base: baseBranch,
        body: prBodyLines.join('\n')
      },
      token
    );

    return jsonResp({
      ok: true,
      role: 'guest',
      prUrl: pr.prUrl,
      prNumber: pr.prNumber,
      branchName: targetBranch,
      authorName: contributorName
    });
  } catch (err) {
    return jsonResp({ error: err.message || 'Server publish error' }, 500);
  }
}
