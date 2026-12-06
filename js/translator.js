/**
 * Lancito Editorial AI Bilingual Translator (v1.6.1)
 * - Injects destination geography, season, and cultural context so local landmarks translate idiomatically.
 * - Supports Gemini 2.5 Flash (fast) & Gemini 2.5 Pro (deep literary quality) with graceful fallback.
 * - Supports 3 magazine tones (Kinfolk Warm / Cereal Minimal / Literary) + dedicated Re-Polish mode.
 * - Zero-config built-in free fallback remains available whenever no Gemini API key is configured.
 */
class LancitoTranslator {
  constructor() {
    this.storageKey = 'lancito_translator_v1';
    this.config = this.loadConfig();
    this.relayProvider = null;

    this.styleGuides = {
      warm: {
        labelZh: '暖色叙事 · Kinfolk',
        labelEn: 'Kinfolk Warm',
        temp: 0.38,
        instruction: [
          'Editorial voice: Warm, tactile, and intimate slow-living travelogue (inspired by Kinfolk magazine).',
          'Emphasize sensory details—light, temperature, textures, quiet human moments—with natural, unhurried phrasing.'
        ].join(' ')
      },
      minimal: {
        labelZh: '克制极简 · Cereal',
        labelEn: 'Cereal Minimal',
        temp: 0.25,
        instruction: [
          'Editorial voice: Crisp, architectural, and understated editorial prose (inspired by Cereal magazine).',
          'Favor clean cadence, precise nouns, and quiet restraint; eliminate clichés, exclamation marks, and overly ornate adjectives.'
        ].join(' ')
      },
      literary: {
        labelZh: '诗意散文 · Literary',
        labelEn: 'Literary Essay',
        temp: 0.48,
        instruction: [
          'Editorial voice: Reflective, lyrical travel essay (inspired by Condé Nast Traveler long-form features and literary travel diaries).',
          'Preserve metaphors, subtle irony, and emotional resonance with graceful sentence rhythm.'
        ].join(' ')
      }
    };
  }

  loadConfig() {
    const defaults = {
      geminiKey: '',
      autoOnPublish: true,
      model: 'gemini-2.5-flash',
      style: 'warm'
    };
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return {
        geminiKey: parsed.geminiKey || '',
        autoOnPublish: parsed.autoOnPublish !== undefined ? Boolean(parsed.autoOnPublish) : true,
        model: parsed.model === 'gemini-2.5-pro' ? 'gemini-2.5-pro' : 'gemini-2.5-flash',
        style: ['warm', 'minimal', 'literary'].includes(parsed.style) ? parsed.style : 'warm'
      };
    } catch (_) {
      return defaults;
    }
  }

  saveConfig(partial) {
    this.config = { ...this.config, ...partial };
    if (!['gemini-2.5-flash', 'gemini-2.5-pro'].includes(this.config.model)) {
      this.config.model = 'gemini-2.5-flash';
    }
    if (!this.styleGuides[this.config.style]) {
      this.config.style = 'warm';
    }
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.config));
    } catch (_) {}
    return this.config;
  }

  setRelayProvider(provider) {
    this.relayProvider = provider || null;
  }

  canUseCloudRelayGemini() {
    return Boolean(
      this.relayProvider &&
      typeof this.relayProvider.isAvailable === 'function' &&
      this.relayProvider.isAvailable()
    );
  }

  hasGeminiKey() {
    return this.canUseCloudRelayGemini() || Boolean(this.config.geminiKey && this.config.geminiKey.trim().length > 10);
  }

  getStyleMeta(styleKey = this.config.style) {
    return this.styleGuides[styleKey] || this.styleGuides.warm;
  }

  getModelShortName(modelId = this.config.model) {
    if (modelId === 'gemini-2.5-pro') return '2.5 Pro';
    if (modelId === 'gemini-2.0-flash') return '2.0 Flash';
    return '2.5 Flash';
  }

  getEngineLabel(lang = 'zh') {
    if (this.hasGeminiKey()) {
      const m = this.getModelShortName(this.config.model);
      const st = this.getStyleMeta(this.config.style);
      const stLabel = lang === 'zh' ? st.labelZh.split('·')[0].trim() : st.labelEn;
      const prefix = this.canUseCloudRelayGemini() ? (lang === 'zh' ? '☁️ 云端 Gemini' : '☁️ Cloud Gemini') : '✨ Gemini';
      return `${prefix} ${m} · ${stLabel}`;
    }
    return lang === 'zh' ? '⚡ 内置免配自动翻译' : '⚡ Built-in Auto Translate';
  }

  buildContextLines(context = {}) {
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

  // ---------- Free Zero-Config Engines ----------
  async translateChunkGoogle(text, fromLang, toLang) {
    const sl = fromLang === 'zh' ? 'zh-CN' : 'en';
    const tl = toLang === 'zh' ? 'zh-CN' : 'en';
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(sl)}&tl=${encodeURIComponent(tl)}&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`GTX HTTP ${res.status}`);
    const data = await res.json();
    if (!Array.isArray(data) || !Array.isArray(data[0])) {
      throw new Error('Unexpected GTX response');
    }
    return data[0].map((seg) => (Array.isArray(seg) && seg[0] ? seg[0] : '')).join('').trim();
  }

  async translateChunkMyMemory(text, fromLang, toLang) {
    const pair = fromLang === 'zh' ? 'zh-CN|en' : 'en|zh-CN';
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(pair)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`MyMemory HTTP ${res.status}`);
    const data = await res.json();
    if (data && data.responseData && data.responseData.translatedText) {
      return String(data.responseData.translatedText).trim();
    }
    throw new Error('Unexpected MyMemory response');
  }

  async translateTextFree(text, fromLang, toLang) {
    const trimmed = String(text || '').trim();
    if (!trimmed) return '';

    const chunks = [];
    if (trimmed.length <= 900) {
      chunks.push(trimmed);
    } else {
      const sentences = trimmed.split(/(?<=[。！？.!?])\s*/);
      let buf = '';
      for (const s of sentences) {
        if ((buf + s).length > 850 && buf) {
          chunks.push(buf);
          buf = s;
        } else {
          buf += (buf ? ' ' : '') + s;
        }
      }
      if (buf) chunks.push(buf);
    }

    const out = [];
    for (const chunk of chunks) {
      try {
        out.push(await this.translateChunkGoogle(chunk, fromLang, toLang));
      } catch (err1) {
        console.warn('Primary free translator failed, trying MyMemory fallback:', err1);
        out.push(await this.translateChunkMyMemory(chunk, fromLang, toLang));
      }
    }
    return out.join(toLang === 'zh' ? '' : ' ');
  }

  async translateMarkdownFree(markdown, fromLang, toLang) {
    const lines = String(markdown || '').split(/\r?\n/);
    const translatedLines = [];

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || /^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
        translatedLines.push(line);
        continue;
      }

      const imgMatch = line.match(/^(\s*)!\[([^\]]*)\]\(([^)]+)\)(\s*)$/);
      if (imgMatch) {
        const [, lead, alt, url, trail] = imgMatch;
        const newAlt = alt.trim() ? await this.translateTextFree(alt, fromLang, toLang) : '';
        translatedLines.push(`${lead}![${newAlt}](${url})${trail}`);
        continue;
      }

      const prefixMatch = line.match(/^(\s*(?:#{1,6}\s+|>\s+|[-*+]\s+|\d+\.\s+))(.*)$/);
      if (prefixMatch) {
        const [, prefix, body] = prefixMatch;
        const translatedBody = body.trim() ? await this.translateTextFree(body, fromLang, toLang) : '';
        translatedLines.push(`${prefix}${translatedBody}`);
        continue;
      }

      const translated = await this.translateTextFree(trimmed, fromLang, toLang);
      translatedLines.push(translated);
    }

    return translatedLines.join('\n');
  }

  // ---------- Gemini Editorial AI Engine (Context-Aware + Model Tier + Tone) ----------
  getModelFallbackChain() {
    if (this.config.model === 'gemini-2.5-pro') {
      return ['gemini-2.5-pro', 'gemini-2.5-flash', 'gemini-2.0-flash'];
    }
    return ['gemini-2.5-flash', 'gemini-2.0-flash'];
  }

  async callGeminiJson(prompt, temperature = 0.35) {
    const apiKey = this.config.geminiKey.trim();
    const models = this.getModelFallbackChain();
    let lastError = null;

    for (const model of models) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature,
              responseMimeType: 'application/json'
            }
          })
        });

        if (!res.ok) {
          const errBody = await res.json().catch(() => ({}));
          throw new Error((errBody.error && errBody.error.message) || `Gemini HTTP ${res.status}`);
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

        if (!rawText) throw new Error('Empty Gemini response');
        const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
        return { parsed: JSON.parse(cleaned), modelUsed: model };
      } catch (err) {
        lastError = err;
        console.warn(`Gemini model ${model} failed:`, err);
      }
    }

    throw lastError || new Error('Gemini editorial request failed');
  }

  async translateBundleGemini(fieldsObj, fromLang, toLang, context = {}) {
    const targetName = toLang === 'zh' ? 'Simplified Chinese (简体中文)' : 'natural, publication-grade English';
    const sourceName = fromLang === 'zh' ? 'Chinese' : 'English';
    const style = this.getStyleMeta();
    const ctxLines = this.buildContextLines(context);

    const prompt = [
      `You are the senior bilingual editor for "Lancito", a warm editorial personal travelogue and memory atlas.`,
      style.instruction,
      ``,
      ctxLines.length ? `Geographic & Cultural Context:
${ctxLines.join('\n')}
` : '',
      `Task: Translate every value in the Input JSON from ${sourceName} into ${targetName}.`,
      `Strict Editorial Rules:`,
      `1. Return ONLY a valid JSON object with the exact same keys as the Input JSON.`,
      `2. Use authentic local landmark names, architectural terms, and cultural references grounded in the destination context (e.g., Bologna "双塔" -> "Due Torri", "拱廊" -> "porticoes"; Marseille "老港" -> "Vieux-Port"; Berlin "老建筑" -> "Altbau"; Paris "左岸" -> "Left Bank"; Shanghai "外滩" -> "the Bund").`,
      `3. Translate puns, cultural allusions, and metaphors idiomatically—never word-for-word machine translation.`,
      `4. Strictly preserve all Markdown syntax (## headings, > blockquotes, --- dividers, ![alt](url) URLs untouched, paragraph breaks).`,
      `5. Keep titles evocative and concise (magazine headline rhythm), and excerpts punchy and intriguing.`,
      ``,
      `Input JSON:`,
      JSON.stringify(fieldsObj, null, 2)
    ].filter(Boolean).join('\n');

    return this.callGeminiJson(prompt, style.temp);
  }

  /**
   * Dedicated Editorial Polish Pass:
   * Takes source-language fields (semantic anchor) + optional existing target draft,
   * and produces a refined, publication-grade target edition in the user's chosen style & model.
   */
  async polishBundleGemini(sourceFields, existingTargetFields, fromLang, toLang, context = {}) {
    const targetName = toLang === 'zh' ? 'Simplified Chinese (简体中文)' : 'natural, publication-grade English';
    const sourceName = fromLang === 'zh' ? 'Chinese' : 'English';
    const style = this.getStyleMeta();
    const ctxLines = this.buildContextLines(context);

    const prompt = [
      `You are the chief bilingual copy-editor for "Lancito", an independent print-inspired travel magazine.`,
      style.instruction,
      ``,
      ctxLines.length ? `Geographic & Cultural Context:
${ctxLines.join('\n')}
` : '',
      `Task: Produce a deeply polished, publication-ready ${targetName} edition for the keys present in Source (${sourceName}).`,
      `If an existing target draft is provided, fix any grammar, awkward phrasing, spelling errors, or literalisms while honoring the author's original meaning in Source and elevating the prose to match the requested editorial voice.`,
      `Strict Rules:`,
      `1. Return ONLY a valid JSON object containing the exact keys from Source.`,
      `2. Ground local landmarks and architectural/cultural terms accurately in the destination context.`,
      `3. Strictly preserve all Markdown formatting (## headings, > blockquotes, --- dividers, ![alt](url) URLs, paragraph structure).`,
      `4. Do not invent facts or events not present in Source.`,
      ``,
      `Source (${sourceName}):`,
      JSON.stringify(sourceFields, null, 2),
      ``,
      `Existing Draft (${targetName}, may be partial or empty):`,
      JSON.stringify(existingTargetFields || {}, null, 2)
    ].filter(Boolean).join('\n');

    return this.callGeminiJson(prompt, style.temp);
  }

  async translateFields(fieldsObj, fromLang, toLang, context = {}) {
    const nonEmpty = {};
    Object.keys(fieldsObj).forEach((k) => {
      if (fieldsObj[k] && String(fieldsObj[k]).trim()) {
        nonEmpty[k] = String(fieldsObj[k]).trim();
      }
    });

    if (!Object.keys(nonEmpty).length) return { translated: {}, engine: 'none', modelUsed: '' };

    if (this.canUseCloudRelayGemini()) {
      try {
        const { parsed, modelUsed } = await this.callCloudRelay('translate', nonEmpty, null, fromLang, toLang, context);
        return { translated: parsed, engine: 'gemini', modelUsed };
      } catch (err) {
        console.warn('Cloud relay Gemini failed, falling back:', err);
      }
    }

    if (this.config.geminiKey && this.config.geminiKey.trim().length > 10) {
      try {
        const { parsed, modelUsed } = await this.translateBundleGemini(nonEmpty, fromLang, toLang, context);
        return { translated: parsed, engine: 'gemini', modelUsed };
      } catch (err) {
        console.warn('Gemini editorial translation failed, falling back to free engine:', err);
      }
    }

    const freeResult = {};
    for (const key of Object.keys(nonEmpty)) {
      if (key === 'body') {
        freeResult[key] = await this.translateMarkdownFree(nonEmpty[key], fromLang, toLang);
      } else {
        freeResult[key] = await this.translateTextFree(nonEmpty[key], fromLang, toLang);
      }
    }
    return { translated: freeResult, engine: 'free', modelUsed: 'free' };
  }

  async polishFields(sourceFields, existingTargetFields, fromLang, toLang, context = {}) {
    if (!this.hasGeminiKey()) {
      throw new Error('NO_GEMINI_KEY');
    }
    const cleanSource = {};
    Object.keys(sourceFields).forEach((k) => {
      if (sourceFields[k] && String(sourceFields[k]).trim()) {
        cleanSource[k] = String(sourceFields[k]).trim();
      }
    });
    if (!Object.keys(cleanSource).length) {
      return { translated: {}, engine: 'none', modelUsed: '' };
    }
    if (this.canUseCloudRelayGemini()) {
      const { parsed, modelUsed } = await this.callCloudRelay(
        'polish',
        cleanSource,
        existingTargetFields,
        fromLang,
        toLang,
        context
      );
      return { translated: parsed, engine: 'gemini', modelUsed };
    }
    const { parsed, modelUsed } = await this.polishBundleGemini(
      cleanSource,
      existingTargetFields,
      fromLang,
      toLang,
      context
    );
    return { translated: parsed, engine: 'gemini', modelUsed };
  }

  async callCloudRelay(action, fields, existingTargetFields, fromLang, toLang, context) {
    const passcode = this.relayProvider.getPasscode();
    const res = await fetch('./api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        passcode,
        action,
        fields,
        existingTargetFields,
        fromLang,
        toLang,
        context,
        style: this.config.style,
        model: this.config.model
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.parsed) {
      throw new Error(data.error || `Relay translate HTTP ${res.status}`);
    }
    return { parsed: data.parsed, modelUsed: data.modelUsed || this.config.model };
  }
}

window.LancitoTranslator = LancitoTranslator;
