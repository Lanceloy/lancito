/**
 * Cloudflare Pages Function: /api/geocode
 * GET /api/geocode?q=<city_or_landmark>
 * Server-side bilingual geocoder that:
 *  1) Runs on Cloudflare's global edge (reliable in mainland China & mobile browsers).
 *  2) Combines Open-Meteo + OpenStreetMap Nominatim with proper User-Agent.
 *  3) Never mistakes a province/state (e.g. "Hunan") for the city's English name.
 *  4) Ranks major cities above tiny homonym villages and deduplicates overlapping hits.
 *  5) Optionally uses GEMINI_API_KEY (if configured) to resolve clean English names or scenic spots.
 */

function jsonResp(data, status = 200, cacheSeconds = 0) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheSeconds > 0 ? `public, max-age=${cacheSeconds}` : 'no-store'
    }
  });
}

function hasLatinLetters(str = '') {
  return /[a-zA-Z]/.test(String(str));
}

function hasChineseChars(str = '') {
  return /[\u4e00-\u9fff]/.test(String(str));
}

function cleanEnglishCityName(raw = '', countryCode = '') {
  let name = String(raw || '').trim();
  if (!name) return '';
  // Remove redundant administrative suffixes common in OSM for East Asian cities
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
  if (name.length > 2 && name.endsWith('市')) {
    return name.slice(0, -1);
  }
  return name;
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

/**
 * Extract city/place name from a Nominatim search item WITHOUT ever mistaking
 * the parent province/state (addr.state) for the city name.
 */
function extractNominatimName(item, isEnglish = false) {
  if (!item) return '';
  const addr = item.address || {};
  const cc = (addr.country_code || '').toUpperCase();
  const stateName = String(addr.state || '').trim().toLowerCase();
  const countryName = String(addr.country || '').trim().toLowerCase();
  const isStateResult = item.addresstype === 'state' || item.addresstype === 'province';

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
    // Never accept parent state/province or country as a city name unless user searched for a province itself
    if (!isStateResult && stateName && low === stateName) continue;
    if (countryName && low === countryName) continue;
    if (isEnglish && !hasLatinLetters(val)) continue;
    return isEnglish ? cleanEnglishCityName(val, cc) : cleanChineseCityName(val);
  }
  return '';
}

function scoreOpenMeteo(item) {
  const fc = String(item.feature_code || '');
  let base = 200;
  if (fc === 'PPLC') base = 1000;
  else if (fc === 'PPLA') base = 850;
  else if (fc === 'PPLA2') base = 720;
  else if (fc === 'PPLA3') base = 540;
  else if (fc === 'ADM2') base = 660;
  else if (fc === 'ADM1') base = 480;
  const pop = Number(item.population) || 0;
  const popBonus = pop > 0 ? Math.min(400, Math.log10(pop + 1) * 65) : 0;
  return base + popBonus;
}

function scoreNominatim(item) {
  const imp = Number(item.importance) || 0.2;
  let bonus = 0;
  const at = String(item.addresstype || item.type || '');
  if (['city', 'municipality'].includes(at)) bonus = 320;
  else if (['town', 'county', 'prefecture'].includes(at)) bonus = 220;
  else if (['tourism', 'attraction', 'park', 'national_park', 'peak'].includes(at)) bonus = 200;
  else if (['state', 'province'].includes(at)) bonus = 160;
  return imp * 700 + bonus;
}

function describeFeature(featureCode = '', addresstype = '') {
  const fc = String(featureCode || '');
  const at = String(addresstype || '');
  if (fc === 'PPLC') return { zh: '首都', en: 'Capital' };
  if (fc === 'PPLA' || at === 'city' || at === 'municipality') return { zh: '城市', en: 'City' };
  if (fc === 'PPLA2' || fc === 'ADM2') return { zh: '地级市', en: 'Prefecture City' };
  if (fc === 'PPLA3' || at === 'town' || at === 'county') return { zh: '县/镇', en: 'Town' };
  if (['tourism', 'attraction', 'park', 'national_park', 'peak'].includes(at)) return { zh: '景区/地标', en: 'Landmark' };
  return { zh: '', en: '' };
}

async function fetchJsonSafe(url, headers = {}, timeoutMs = 5500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { headers, signal: controller.signal });
    if (!res.ok) return null;
    return await res.json();
  } catch (_) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function resolveWithGemini(query, existingTop, env) {
  const apiKey = String(env.GEMINI_API_KEY || '').trim();
  if (!apiKey) return null;

  const prompt = existingTop
    ? [
        `Given this travel destination found at (${existingTop.lat}, ${existingTop.lng}) in ${existingTop.countryEn || existingTop.countryZh},`,
        `provide the standard English city/place name (NOT the province/state name) and Chinese name for query "${query}".`,
        `Return ONLY JSON: {"nameZh":"...","nameEn":"...","countryZh":"...","countryEn":"...","adminZh":"...","adminEn":"..."}`
      ].join('\n')
    : [
        `Geocode the travel destination "${query}".`,
        `Return ONLY valid JSON: {"found":true,"nameZh":"...","nameEn":"...","countryZh":"...","countryEn":"...","adminZh":"...","adminEn":"...","lat":0.0,"lng":0.0,"region":"asia|europe|americas|other"}`,
        `If it is not a real geographic place, return {"found":false}.`
      ].join('\n');

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.1, responseMimeType: 'application/json' }
      })
    });
    if (!res.ok) return null;
    const data = await res.json();
    const text =
      data &&
      data.candidates &&
      data.candidates[0] &&
      data.candidates[0].content &&
      data.candidates[0].content.parts &&
      data.candidates[0].content.parts[0] &&
      data.candidates[0].content.parts[0].text;
    if (!text) return null;
    return JSON.parse(text.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim());
  } catch (_) {
    return null;
  }
}

async function handleReverseGeocode(lat, lng, env) {
  const nomHeaders = {
    'User-Agent': 'Lancito-Travelogue-Atlas/2.3 (https://github.com/Lanceloy/lancito)',
    Accept: 'application/json'
  };

  const zhUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lng)}&zoom=10&addressdetails=1&accept-language=zh-CN`;
  const enUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lng)}&zoom=10&addressdetails=1&accept-language=en`;

  const [zhData, enData] = await Promise.all([
    fetchJsonSafe(zhUrl, nomHeaders),
    fetchJsonSafe(enUrl, nomHeaders)
  ]);

  const primary = enData || zhData;
  if (!primary || primary.error) {
    return jsonResp({ candidates: [], source: 'cloudflare-edge-reverse' }, 200, 600);
  }

  const cc = (
    (enData && enData.address && enData.address.country_code) ||
    (zhData && zhData.address && zhData.address.country_code) ||
    ''
  ).toUpperCase();

  let nameEn = extractNominatimName(enData || primary, true);
  let nameZh = extractNominatimName(zhData || primary, false) || nameEn;
  const adminZh = (zhData && zhData.address && (zhData.address.state || zhData.address.region)) || '';
  const adminEn = (enData && enData.address && (enData.address.state || enData.address.region)) || '';
  const countryZh = getLocalizedCountryName(cc, zhData && zhData.address && zhData.address.country, 'zh');
  const countryEn = getLocalizedCountryName(cc, enData && enData.address && enData.address.country, 'en');

  if (!hasLatinLetters(nameEn) && env.GEMINI_API_KEY) {
    const aiFix = await resolveWithGemini(nameZh || `${lat},${lng}`, { lat, lng, countryZh, countryEn }, env);
    if (aiFix && hasLatinLetters(aiFix.nameEn)) {
      nameEn = cleanEnglishCityName(aiFix.nameEn, cc);
      if (aiFix.nameZh && !hasChineseChars(nameZh)) nameZh = cleanChineseCityName(aiFix.nameZh);
    }
  }

  const candidate = {
    nameZh: nameZh || nameEn || `${lat.toFixed(2)}, ${lng.toFixed(2)}`,
    nameEn: nameEn || nameZh || '',
    countryZh: countryZh || '',
    countryEn: countryEn || '',
    adminZh,
    adminEn,
    badgeZh: '照片 GPS 定位',
    badgeEn: 'Photo GPS',
    lat: Number(lat.toFixed(4)),
    lng: Number(lng.toFixed(4)),
    region: inferRegionFromGeo('', cc, lat, lng)
  };

  return jsonResp({ candidates: [candidate], source: 'cloudflare-edge-reverse' }, 200, 3600);
}

export async function onRequestGet({ request, env }) {
  const reqUrl = new URL(request.url);
  const latParam = reqUrl.searchParams.get('lat');
  const lngParam = reqUrl.searchParams.get('lng');
  if (latParam !== null && lngParam !== null) {
    const lat = Number(latParam);
    const lng = Number(lngParam);
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      return jsonResp({ candidates: [], error: 'Invalid lat/lng coordinates' }, 400);
    }
    return handleReverseGeocode(lat, lng, env);
  }

  const query = String(reqUrl.searchParams.get('q') || '').trim().slice(0, 80);
  if (!query) {
    return jsonResp({ candidates: [], error: 'Missing query parameter q or lat/lng' }, 400);
  }

  const enc = encodeURIComponent(query);
  const nomHeaders = {
    'User-Agent': 'Lancito-Travelogue-Atlas/2.0 (https://github.com/Lanceloy/lancito)',
    Accept: 'application/json'
  };

  // Query Open-Meteo (ZH + EN) and Nominatim (ZH + EN) in parallel from Cloudflare edge
  const [omZhData, omEnData, nomZhData, nomEnData] = await Promise.all([
    fetchJsonSafe(`https://geocoding-api.open-meteo.com/v1/search?name=${enc}&count=10&language=zh&format=json`),
    fetchJsonSafe(`https://geocoding-api.open-meteo.com/v1/search?name=${enc}&count=10&language=en&format=json`),
    fetchJsonSafe(`https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=6&accept-language=zh-CN&q=${enc}`, nomHeaders),
    fetchJsonSafe(`https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=6&accept-language=en&q=${enc}`, nomHeaders)
  ]);

  const omZhList = omZhData && Array.isArray(omZhData.results) ? omZhData.results : [];
  const omEnList = omEnData && Array.isArray(omEnData.results) ? omEnData.results : [];
  const nomZhList = Array.isArray(nomZhData) ? nomZhData : [];
  const nomEnList = Array.isArray(nomEnData) ? nomEnData : [];

  const omEnById = new Map(omEnList.map((i) => [i.id, i]));
  const omZhById = new Map(omZhList.map((i) => [i.id, i]));
  const nomEnByPlace = new Map(nomEnList.map((i) => [i.place_id, i]));
  const nomZhByPlace = new Map(nomZhList.map((i) => [i.place_id, i]));

  const rawCandidates = [];

  // 1. Collect Nominatim candidates first (excellent for English city names + scenic landmarks)
  const nomPrimary = nomEnList.length ? nomEnList : nomZhList;
  for (const item of nomPrimary) {
    const enItem = nomEnByPlace.get(item.place_id) || item;
    const zhItem = nomZhByPlace.get(item.place_id) || item;
    const cc = ((enItem.address && enItem.address.country_code) || (zhItem.address && zhItem.address.country_code) || '').toUpperCase();
    const lat = Number(item.lat);
    const lng = Number(item.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;

    const nameEn = extractNominatimName(enItem, true);
    const nameZh = extractNominatimName(zhItem, false) || (hasChineseChars(query) ? cleanChineseCityName(query) : nameEn);
    const adminZh = (zhItem.address && (zhItem.address.state || zhItem.address.region)) || '';
    const adminEn = (enItem.address && (enItem.address.state || enItem.address.region)) || '';
    const badge = describeFeature('', item.addresstype || item.type);

    rawCandidates.push({
      source: 'nominatim',
      score: scoreNominatim(item),
      population: 0,
      isMajor: ['city', 'municipality', 'prefecture'].includes(String(item.addresstype || '')),
      nameZh: nameZh || nameEn,
      nameEn: nameEn || '',
      countryZh: getLocalizedCountryName(cc, zhItem.address && zhItem.address.country, 'zh'),
      countryEn: getLocalizedCountryName(cc, enItem.address && enItem.address.country, 'en'),
      adminZh,
      adminEn,
      badgeZh: badge.zh,
      badgeEn: badge.en,
      lat,
      lng,
      region: inferRegionFromGeo('', cc, lat, lng)
    });
  }

  // 2. Collect Open-Meteo candidates (great for population & administrative ranking)
  const omPrimary = omZhList.length ? omZhList : omEnList;
  for (const item of omPrimary) {
    const zhItem = omZhById.get(item.id) || item;
    const enItem = omEnById.get(item.id) || null;
    const cc = String(item.country_code || '').toUpperCase();
    const lat = Number(item.latitude);
    const lng = Number(item.longitude);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;

    const rawEn = enItem && hasLatinLetters(enItem.name) ? cleanEnglishCityName(enItem.name, cc) : (hasLatinLetters(item.name) ? cleanEnglishCityName(item.name, cc) : '');
    const rawZh = cleanChineseCityName(zhItem.name || '');
    const pop = Number(item.population) || 0;
    const fc = String(item.feature_code || '');
    const badge = describeFeature(fc, '');

    rawCandidates.push({
      source: 'open-meteo',
      score: scoreOpenMeteo(item),
      population: pop,
      isMajor: ['PPLC', 'PPLA', 'PPLA2', 'ADM2'].includes(fc) || pop >= 50000,
      nameZh: rawZh || rawEn || query,
      nameEn: rawEn,
      countryZh: getLocalizedCountryName(cc, zhItem.country || (enItem && enItem.country), 'zh'),
      countryEn: getLocalizedCountryName(cc, (enItem && enItem.country) || zhItem.country, 'en'),
      adminZh: zhItem.admin1 || '',
      adminEn: (enItem && enItem.admin1) || item.admin1 || '',
      badgeZh: badge.zh,
      badgeEn: badge.en,
      lat,
      lng,
      region: inferRegionFromGeo(item.timezone, cc, lat, lng)
    });
  }

  // 3. Sort by score and merge nearby duplicates (within 0.35 deg) combining best ZH & EN names
  rawCandidates.sort((a, b) => b.score - a.score);
  const merged = [];
  for (const cand of rawCandidates) {
    const existing = merged.find(
      (m) => Math.abs(m.lat - cand.lat) < 0.35 && Math.abs(m.lng - cand.lng) < 0.35
    );
    if (existing) {
      // Fill missing bilingual names or stronger metadata from the partner source
      if (!hasLatinLetters(existing.nameEn) && hasLatinLetters(cand.nameEn)) {
        existing.nameEn = cand.nameEn;
      }
      if (!hasChineseChars(existing.nameZh) && hasChineseChars(cand.nameZh)) {
        existing.nameZh = cand.nameZh;
      }
      if (!existing.adminZh && cand.adminZh) existing.adminZh = cand.adminZh;
      if (!existing.adminEn && cand.adminEn) existing.adminEn = cand.adminEn;
      if (!existing.badgeZh && cand.badgeZh) {
        existing.badgeZh = cand.badgeZh;
        existing.badgeEn = cand.badgeEn;
      }
      existing.population = Math.max(existing.population, cand.population);
      existing.isMajor = existing.isMajor || cand.isMajor;
      existing.score = Math.max(existing.score, cand.score) + 120; // Cross-source agreement bonus!
    } else {
      merged.push({ ...cand });
    }
  }

  merged.sort((a, b) => b.score - a.score);

  // 4. Filter out tiny obscure homonym villages when a clear major city exists
  let filtered = merged;
  if (merged.length > 1 && merged[0].isMajor) {
    const topNameZh = merged[0].nameZh;
    const pruned = merged.filter((item, idx) => {
      if (idx === 0) return true;
      // Keep other genuinely major cities (e.g. Hamburg Germany vs Hamburg USA if notable, or Paris)
      if (item.isMajor || item.population >= 25000) return true;
      // Drop tiny homonym villages in the same country that share the exact Chinese name
      if (item.nameZh === topNameZh && item.countryEn === merged[0].countryEn && item.population < 15000) {
        return false;
      }
      return item.score >= merged[0].score * 0.65;
    });
    if (pruned.length) filtered = pruned;
  }

  filtered = filtered.slice(0, 5);

  // 5. Optional Gemini rescue: fix missing English city name on top result OR geocode rare scenic spot
  if (filtered.length > 0 && !hasLatinLetters(filtered[0].nameEn) && env.GEMINI_API_KEY) {
    const aiFix = await resolveWithGemini(query, filtered[0], env);
    if (aiFix && hasLatinLetters(aiFix.nameEn)) {
      filtered[0].nameEn = cleanEnglishCityName(aiFix.nameEn, '');
      if (aiFix.nameZh && !hasChineseChars(filtered[0].nameZh)) filtered[0].nameZh = aiFix.nameZh;
    }
  } else if (filtered.length === 0 && env.GEMINI_API_KEY) {
    const aiPlace = await resolveWithGemini(query, null, env);
    if (aiPlace && aiPlace.found && Number.isFinite(Number(aiPlace.lat)) && Number.isFinite(Number(aiPlace.lng))) {
      filtered.push({
        nameZh: aiPlace.nameZh || query,
        nameEn: aiPlace.nameEn || '',
        countryZh: aiPlace.countryZh || '',
        countryEn: aiPlace.countryEn || '',
        adminZh: aiPlace.adminZh || '',
        adminEn: aiPlace.adminEn || '',
        badgeZh: 'AI 坐标定位',
        badgeEn: 'AI Located',
        lat: Number(aiPlace.lat),
        lng: Number(aiPlace.lng),
        region: ['europe', 'asia', 'americas', 'other'].includes(aiPlace.region)
          ? aiPlace.region
          : inferRegionFromGeo('', '', Number(aiPlace.lat), Number(aiPlace.lng))
      });
    }
  }

  const output = filtered.map((c) => ({
    nameZh: c.nameZh,
    nameEn: c.nameEn,
    countryZh: c.countryZh,
    countryEn: c.countryEn,
    adminZh: c.adminZh || '',
    adminEn: c.adminEn || '',
    badgeZh: c.badgeZh || '',
    badgeEn: c.badgeEn || '',
    lat: c.lat,
    lng: c.lng,
    region: c.region
  }));

  return jsonResp({ candidates: output, source: 'cloudflare-edge' }, 200, 1800);
}
