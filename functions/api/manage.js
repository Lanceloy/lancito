/**
 * Cloudflare Pages Function: /api/manage
 * Strictly Admin-Only endpoint for managing existing Lancito content directly from the web studio:
 *  - update-city   : Update city bilingual names, country, coordinates, region, tagline, or cover
 *  - delete-city   : Delete an entire city from data/travels.json
 *  - delete-entry  : Delete a specific travelogue entry from a city
 *  - delete-photo  : Delete a specific photo frame from a city's gallery
 *  - set-city-cover: Promote a photo URL to be the city's primary cover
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
  for (let i = 0; i < binary.length; i += 1) {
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

function ghHeaders(token) {
  return {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${token}`,
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'Lancito-Cloudflare-Manager/2.4',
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

async function ghUpsertFile(owner, repo, branch, path, base64Content, message, token, existingSha = null) {
  let sha = existingSha;
  if (!sha) {
    const existing = await ghGetFile(owner, repo, branch, path, token);
    if (existing && existing.sha) sha = existing.sha;
  }
  const url = `${GH_API}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${encodeRepoPath(path)}`;
  const body = { message, content: base64Content, branch };
  if (sha) body.sha = sha;

  const res = await fetch(url, {
    method: 'PUT',
    headers: ghHeaders(token),
    body: JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(`GitHub PUT ${path} failed (${res.status}): ${data.message || 'Unknown error'}`);
  }
  return {
    commitUrl: (data.commit && data.commit.html_url) || '',
    sha: (data.content && data.content.sha) || ''
  };
}

export async function onRequestPost({ request, env }) {
  try {
    const reqBody = await request.json().catch(() => ({}));
    const inputCode = String(reqBody.passcode || '').trim();
    const adminCode = String(env.ADMIN_PASSCODE || '').trim();

    if (!adminCode || !inputCode || inputCode !== adminCode) {
      return jsonResp({ error: '仅限站长口令操作管理后台 / Admin passcode required.' }, 403);
    }

    const token = String(env.GITHUB_TOKEN || '').trim();
    const owner = String(env.GITHUB_OWNER || '').trim();
    const repo = String(env.GITHUB_REPO || '').trim();
    const branch = String(env.GITHUB_BRANCH || 'main').trim() || 'main';

    if (!token || !owner || !repo) {
      return jsonResp({ error: 'Cloudflare 服务端 GitHub 环境变量未配置完整。' }, 503);
    }

    const action = String(reqBody.action || '').trim();
    const data = reqBody.data || {};
    const cityId = String(data.cityId || '').trim();

    const remoteFile = await ghGetFile(owner, repo, branch, 'data/travels.json', token);
    if (!remoteFile || !remoteFile.text) {
      return jsonResp({ error: '无法读取云端 data/travels.json' }, 404);
    }

    const parsed = JSON.parse(remoteFile.text);
    let cities = Array.isArray(parsed.cities) ? parsed.cities : [];
    let commitMsg = 'chore(atlas): manage content';

    if (action === 'update-city') {
      const city = cities.find((c) => c.id === cityId);
      if (!city) return jsonResp({ error: `未找到城市 (${cityId})` }, 404);

      const lat = Number(data.lat);
      const lng = Number(data.lng);
      if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
        return jsonResp({ error: '经纬度格式无效 / Invalid coordinates.' }, 400);
      }

      city.name = {
        zh: String(data.nameZh || (city.name && city.name.zh) || '').trim(),
        en: String(data.nameEn || (city.name && city.name.en) || '').trim()
      };
      city.country = {
        zh: String(data.countryZh || (city.country && city.country.zh) || '').trim(),
        en: String(data.countryEn || (city.country && city.country.en) || '').trim()
      };
      city.lat = Number(lat.toFixed(4));
      city.lng = Number(lng.toFixed(4));
      if (['europe', 'asia', 'americas', 'other'].includes(data.region)) {
        city.region = data.region;
      }
      city.tagline = {
        zh: String(data.taglineZh !== undefined ? data.taglineZh : (city.tagline && city.tagline.zh) || '').trim(),
        en: String(data.taglineEn !== undefined ? data.taglineEn : (city.tagline && city.tagline.en) || '').trim()
      };
      if (data.cover !== undefined) {
        city.cover = String(data.cover || '').trim();
      }
      commitMsg = `fix(atlas): update city metadata for ${city.name.en || city.id}`;
    } else if (action === 'delete-city') {
      const target = cities.find((c) => c.id === cityId);
      if (!target) return jsonResp({ error: `未找到城市 (${cityId})` }, 404);
      cities = cities.filter((c) => c.id !== cityId);
      commitMsg = `chore(atlas): remove city ${(target.name && target.name.en) || cityId}`;
    } else if (action === 'delete-entry') {
      const entryId = String(data.entryId || '').trim();
      const city = cities.find((c) => c.id === cityId);
      if (!city) return jsonResp({ error: `未找到城市 (${cityId})` }, 404);
      const before = Array.isArray(city.entries) ? city.entries.length : 0;
      city.entries = (city.entries || []).filter((e) => e.id !== entryId);
      if (city.entries.length === before) {
        return jsonResp({ error: `未找到对应游记 (${entryId})` }, 404);
      }
      commitMsg = `chore(journal): delete entry ${entryId} from ${(city.name && city.name.en) || cityId}`;
    } else if (action === 'delete-photo') {
      const photoId = String(data.photoId || '').trim();
      const photoSrc = String(data.src || '').trim();
      const city = cities.find((c) => c.id === cityId);
      if (!city) return jsonResp({ error: `未找到城市 (${cityId})` }, 404);
      const before = Array.isArray(city.photos) ? city.photos.length : 0;
      city.photos = (city.photos || []).filter((p) => {
        if (photoId && p.id === photoId) return false;
        if (!photoId && photoSrc && p.src === photoSrc) return false;
        return true;
      });
      if (city.photos.length === before) {
        return jsonResp({ error: '未找到对应照片记录。' }, 404);
      }
      commitMsg = `chore(gallery): delete photo from ${(city.name && city.name.en) || cityId}`;
    } else if (action === 'set-city-cover') {
      const cover = String(data.cover || '').trim();
      const city = cities.find((c) => c.id === cityId);
      if (!city) return jsonResp({ error: `未找到城市 (${cityId})` }, 404);
      city.cover = cover;
      commitMsg = `chore(atlas): update cover photo for ${(city.name && city.name.en) || cityId}`;
    } else {
      return jsonResp({ error: `不支持的管理操作: ${action}` }, 400);
    }

    const cleanCities = cities.map((c) => ({
      ...c,
      entries: (c.entries || []).map(({ inlineMarkdown, coverPreviewUrl, ...rest }) => rest),
      photos: (c.photos || []).map(({ previewDataUrl, ...rest }) => rest)
    }));

    const jsonStr = JSON.stringify({ cities: cleanCities }, null, 2) + '\n';
    const commitRes = await ghUpsertFile(
      owner,
      repo,
      branch,
      'data/travels.json',
      textToBase64(jsonStr),
      commitMsg,
      token,
      remoteFile.sha
    );

    return jsonResp({
      ok: true,
      action,
      commitUrl: commitRes.commitUrl,
      cities: cleanCities
    });
  } catch (err) {
    return jsonResp({ error: err.message || 'Server manage error' }, 500);
  }
}
