/**
 * Cloudflare Pages Function: /api/translate
 * Server-side Gemini Editorial AI proxy. Keeps GEMINI_API_KEY 100% hidden in Cloudflare env.
 * Protected by ADMIN_PASSCODE / GUEST_PASSCODES to prevent unauthorized quota abuse.
 */

function jsonResp(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

function isAuthorized(env, passcode) {
  const input = String(passcode || '').trim();
  if (!input) return false;
  if (env.ADMIN_PASSCODE && input === String(env.ADMIN_PASSCODE).trim()) return true;
  const guests = String(env.GUEST_PASSCODES || '')
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((item) => {
      const idx = item.indexOf(':');
      return idx > 0 ? item.slice(idx + 1).trim() : item;
    });
  return guests.includes(input);
}

const STYLE_GUIDES = {
  warm: {
    temp: 0.38,
    instruction:
      'Editorial voice: Warm, tactile, and intimate slow-living travelogue (inspired by Kinfolk magazine). Emphasize sensory details—light, temperature, textures, quiet human moments—with natural, unhurried phrasing.'
  },
  minimal: {
    temp: 0.25,
    instruction:
      'Editorial voice: Crisp, architectural, and understated editorial prose (inspired by Cereal magazine). Favor clean cadence, precise nouns, and quiet restraint; eliminate cliches, exclamation marks, and overly ornate adjectives.'
  },
  literary: {
    temp: 0.48,
    instruction:
      'Editorial voice: Reflective, lyrical travel essay (inspired by Conde Nast Traveler long-form features and literary travel diaries). Preserve metaphors, subtle irony, and emotional resonance with graceful sentence rhythm.'
  }
};

function buildContextLines(context = {}) {
  if (!context || typeof context !== 'object') return [];
  const lines = [];
  const cityParts = [context.cityZh, context.cityEn].filter(Boolean);
  const countryParts = [context.countryZh, context.countryEn].filter(Boolean);
  if (cityParts.length || countryParts.length) {
    lines.push(`- Destination: ${cityParts.join(' / ')}${countryParts.length ? ` (${countryParts.join(' / ')})` : ''}`);
  }
  if (context.date || context.season) {
    lines.push(`- Date & Season: ${[context.date, context.season].filter(Boolean).join(' · ')}`);
  }
  if (context.taglineZh || context.taglineEn) {
    lines.push(`- City Theme Note: ${context.taglineZh || ''}${context.taglineEn ? ` / ${context.taglineEn}` : ''}`);
  }
  if (context.film || context.camera) {
    lines.push(`- Photography Context: ${[context.camera, context.film].filter(Boolean).join(' · ')}`);
  }
  return lines;
}

export async function onRequestPost({ request, env }) {
  try {
    const body = await request.json().catch(() => ({}));
    if (!isAuthorized(env, body.passcode)) {
      return jsonResp({ error: '请先输入有效的站长口令或好友邀请码 / Unauthorized passcode.' }, 401);
    }

    const apiKey = String(env.GEMINI_API_KEY || '').trim();
    if (!apiKey) {
      return jsonResp({ error: '服务端暂未配置 GEMINI_API_KEY / Server GEMINI_API_KEY not configured.' }, 503);
    }

    const action = body.action === 'polish' ? 'polish' : 'translate';
    const fromLang = body.fromLang === 'en' ? 'en' : 'zh';
    const toLang = body.toLang === 'zh' ? 'zh' : 'en';
    const fieldsObj = body.fields || {};
    const existingTarget = body.existingTargetFields || {};
    const context = body.context || {};
    const styleMeta = STYLE_GUIDES[body.style] || STYLE_GUIDES.warm;

    const targetName = toLang === 'zh' ? 'Simplified Chinese (简体中文)' : 'natural, publication-grade English';
    const sourceName = fromLang === 'zh' ? 'Chinese' : 'English';
    const ctxLines = buildContextLines(context);

    let prompt = '';
    if (action === 'polish') {
      prompt = [
        'You are the chief bilingual copy-editor for "Lancito", an independent print-inspired travel magazine.',
        styleMeta.instruction,
        '',
        ctxLines.length ? `Geographic & Cultural Context:\n${ctxLines.join('\n')}\n` : '',
        `Task: Produce a deeply polished, publication-ready ${targetName} edition for the keys present in Source (${sourceName}).`,
        'If an existing target draft is provided, fix grammar, awkward phrasing, spelling errors, or literalisms while honoring the author meaning in Source and elevating prose to the requested editorial voice.',
        'Strict Rules:',
        '1. Return ONLY a valid JSON object containing the exact keys from Source.',
        '2. Ground local landmarks and architectural/cultural terms accurately in the destination context.',
        '3. Strictly preserve all Markdown formatting (## headings, > blockquotes, --- dividers, ![alt](url) URLs, paragraph breaks).',
        '4. Do not invent facts or events not present in Source.',
        '',
        `Source (${sourceName}):`,
        JSON.stringify(fieldsObj, null, 2),
        '',
        `Existing Draft (${targetName}, may be partial or empty):`,
        JSON.stringify(existingTarget, null, 2)
      ].filter(Boolean).join('\n');
    } else {
      prompt = [
        'You are the senior bilingual editor for "Lancito", a warm editorial personal travelogue and memory atlas.',
        styleMeta.instruction,
        '',
        ctxLines.length ? `Geographic & Cultural Context:\n${ctxLines.join('\n')}\n` : '',
        `Task: Translate every value in the Input JSON from ${sourceName} into ${targetName}.`,
        'Strict Editorial Rules:',
        '1. Return ONLY a valid JSON object with the exact same keys as the Input JSON.',
        '2. Use authentic local landmark names, architectural terms, and cultural references grounded in the destination context.',
        '3. Translate puns, cultural allusions, and metaphors idiomatically—never word-for-word machine translation.',
        '4. Strictly preserve all Markdown syntax (## headings, > blockquotes, --- dividers, ![alt](url) URLs untouched, paragraph breaks).',
        '5. Keep titles evocative and concise, and excerpts punchy and intriguing.',
        '',
        'Input JSON:',
        JSON.stringify(fieldsObj, null, 2)
      ].filter(Boolean).join('\n');
    }

    const models =
      body.model === 'gemini-2.5-pro'
        ? ['gemini-2.5-pro', 'gemini-2.5-flash', 'gemini-2.0-flash']
        : ['gemini-2.5-flash', 'gemini-2.0-flash'];

    let lastError = 'Gemini translation failed';
    for (const model of models) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: styleMeta.temp,
              responseMimeType: 'application/json'
            }
          })
        });

        if (!res.ok) {
          const errBody = await res.json().catch(() => ({}));
          lastError = (errBody.error && errBody.error.message) || `Gemini HTTP ${res.status}`;
          continue;
        }

        const data = await res.json();
        const rawText =
          data &&
          data.candidates &&
          data.candidates[0] &&
          data.candidates[0].content &&
          data.candidates[0].content.parts &&
          data.candidates[0].content.parts[0] &&
          data.candidates[0].content.parts[0].text;

        if (!rawText) {
          lastError = 'Empty Gemini response';
          continue;
        }
        const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
        const parsed = JSON.parse(cleaned);
        return jsonResp({ parsed, modelUsed: model, engine: 'gemini' }, 200);
      } catch (err) {
        lastError = err.message || String(err);
      }
    }

    return jsonResp({ error: lastError }, 502);
  } catch (err) {
    return jsonResp({ error: err.message || 'Server error' }, 500);
  }
}
