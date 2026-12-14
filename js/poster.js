/**
 * Lancito Editorial Postcard Poster Generator (v2.5)
 * - 100% client-side HTML5 Canvas poster renderer (1080 x 1520 high-DPI PNG)
 * - Built-in zero-dependency ISO/IEC 18004 QR Code encoder (V1-V10, ECC Level M, Byte mode)
 * - Renders real <img> data URL so WeChat / mobile users can long-press to save & forward directly
 */
(function () {
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGF() {
    let x = 1;
    for (let i = 0; i < 255; i += 1) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i += 1) {
      GF_EXP[i] = GF_EXP[i - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGenPoly(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i += 1) {
      const next = new Array(poly.length + 1).fill(0);
      const alpha = GF_EXP[i];
      for (let j = 0; j < poly.length; j += 1) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], alpha);
      }
      poly = next;
    }
    return poly;
  }

  function rsRemainder(data, ecLen) {
    const gen = rsGenPoly(ecLen);
    const res = new Uint8Array(data.length + ecLen);
    res.set(data);
    for (let i = 0; i < data.length; i += 1) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 1; j < gen.length; j += 1) {
          res[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return res.slice(data.length);
  }

  const QR_M_SPECS = [
    null,
    { total: 26, ec: 10, groups: [[1, 16]], align: [] },
    { total: 44, ec: 16, groups: [[1, 28]], align: [6, 18] },
    { total: 70, ec: 26, groups: [[1, 44]], align: [6, 22] },
    { total: 100, ec: 18, groups: [[2, 32]], align: [6, 26] },
    { total: 134, ec: 24, groups: [[2, 43]], align: [6, 30] },
    { total: 172, ec: 16, groups: [[4, 27]], align: [6, 34] },
    { total: 196, ec: 18, groups: [[4, 31]], align: [6, 22, 38] },
    { total: 242, ec: 22, groups: [[2, 38], [2, 39]], align: [6, 24, 42] },
    { total: 292, ec: 22, groups: [[3, 36], [2, 37]], align: [6, 26, 46] },
    { total: 346, ec: 26, groups: [[4, 43], [1, 44]], align: [6, 28, 50] }
  ];

  const FORMAT_BITS_M = [0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0];
  const VERSION_BITS = { 7: 0x07c94, 8: 0x085bc, 9: 0x09a99, 10: 0x0a4d3 };

  function maskCondition(mask, r, c) {
    if (mask === 0) return (r + c) % 2 === 0;
    if (mask === 1) return r % 2 === 0;
    if (mask === 2) return c % 3 === 0;
    if (mask === 3) return (r + c) % 3 === 0;
    if (mask === 4) return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    if (mask === 5) return ((r * c) % 2) + ((r * c) % 3) === 0;
    if (mask === 6) return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
  }

  function encodeQRMatrix(text) {
    const rawBytes = new TextEncoder().encode(String(text || 'https://lancito.pages.dev/'));
    let version = 1;
    let chosenSpec = null;
    for (let v = 1; v <= 10; v += 1) {
      const spec = QR_M_SPECS[v];
      const dataCapBytes = spec.groups.reduce((acc, g) => acc + g[0] * g[1], 0);
      const countBits = v <= 9 ? 8 : 16;
      const neededBits = 4 + countBits + rawBytes.length * 8;
      if (neededBits <= dataCapBytes * 8) {
        version = v;
        chosenSpec = spec;
        break;
      }
    }
    if (!chosenSpec) {
      return encodeQRMatrix(String(text).slice(0, 190));
    }

    const dataCapBytes = chosenSpec.groups.reduce((acc, g) => acc + g[0] * g[1], 0);
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i -= 1) {
        bits.push((val >> i) & 1);
      }
    };

    pushBits(0b0100, 4);
    pushBits(rawBytes.length, version <= 9 ? 8 : 16);
    for (let i = 0; i < rawBytes.length; i += 1) {
      pushBits(rawBytes[i], 8);
    }

    const maxBits = dataCapBytes * 8;
    const termLen = Math.min(4, maxBits - bits.length);
    for (let i = 0; i < termLen; i += 1) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataBytes = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j += 1) b = (b << 1) | bits[i + j];
      dataBytes.push(b);
    }
    const padBytes = [0xec, 0x11];
    let padIdx = 0;
    while (dataBytes.length < dataCapBytes) {
      dataBytes.push(padBytes[padIdx % 2]);
      padIdx += 1;
    }

    const blocks = [];
    const ecBlocks = [];
    let offset = 0;
    chosenSpec.groups.forEach(([numBlocks, blockLen]) => {
      for (let b = 0; b < numBlocks; b += 1) {
        const slice = dataBytes.slice(offset, offset + blockLen);
        offset += blockLen;
        blocks.push(slice);
        ecBlocks.push(Array.from(rsRemainder(slice, chosenSpec.ec)));
      }
    });

    const finalBytes = [];
    const maxBlockLen = Math.max(...blocks.map((b) => b.length));
    for (let i = 0; i < maxBlockLen; i += 1) {
      for (let b = 0; b < blocks.length; b += 1) {
        if (i < blocks[b].length) finalBytes.push(blocks[b][i]);
      }
    }
    for (let i = 0; i < chosenSpec.ec; i += 1) {
      for (let b = 0; b < ecBlocks.length; b += 1) {
        finalBytes.push(ecBlocks[b][i]);
      }
    }

    const size = 17 + version * 4;
    const base = Array.from({ length: size }, () => new Int8Array(size));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    const setFunc = (r, c, dark) => {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      base[r][c] = dark ? 1 : 0;
      isFunc[r][c] = 1;
    };

    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr += 1) {
        for (let dc = -1; dc <= 7; dc += 1) {
          const r = r0 + dr;
          const c = c0 + dc;
          if (r < 0 || c < 0 || r >= size || c >= size) continue;
          const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          const inInner = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          setFunc(r, c, inOuter && (onBorder || inInner));
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    const alignPos = chosenSpec.align;
    for (let i = 0; i < alignPos.length; i += 1) {
      for (let j = 0; j < alignPos.length; j += 1) {
        const cr = alignPos[i];
        const cc = alignPos[j];
        if (isFunc[cr][cc]) continue;
        for (let dr = -2; dr <= 2; dr += 1) {
          for (let dc = -2; dc <= 2; dc += 1) {
            const dist = Math.max(Math.abs(dr), Math.abs(dc));
            setFunc(cr + dr, cc + dc, dist !== 1);
          }
        }
      }
    }

    for (let i = 8; i < size - 8; i += 1) {
      if (!isFunc[6][i]) setFunc(6, i, i % 2 === 0);
      if (!isFunc[i][6]) setFunc(i, 6, i % 2 === 0);
    }

    setFunc(size - 8, 8, true);
    for (let i = 0; i <= 8; i += 1) {
      if (!isFunc[8][i]) setFunc(8, i, false);
      if (!isFunc[i][8]) setFunc(i, 8, false);
    }
    for (let i = size - 8; i < size; i += 1) {
      if (!isFunc[8][i]) setFunc(8, i, false);
      if (!isFunc[i][8]) setFunc(i, 8, false);
    }

    if (version >= 7 && VERSION_BITS[version]) {
      const vBits = VERSION_BITS[version];
      for (let i = 0; i < 18; i += 1) {
        const bit = ((vBits >> i) & 1) === 1;
        const r = Math.floor(i / 3);
        const c = size - 11 + (i % 3);
        setFunc(r, c, bit);
        setFunc(c, r, bit);
      }
    }

    let bitIdx = 0;
    const totalDataBits = finalBytes.length * 8;
    let upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let step = 0; step < size; step += 1) {
        const r = upward ? size - 1 - step : step;
        for (let dx = 0; dx < 2; dx += 1) {
          const c = right - dx;
          if (isFunc[r][c]) continue;
          let dark = false;
          if (bitIdx < totalDataBits) {
            dark = ((finalBytes[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1) === 1;
          }
          base[r][c] = dark ? 1 : 0;
          bitIdx += 1;
        }
      }
      upward = !upward;
    }

    const applyMaskAndFormat = (mask) => {
      const mat = base.map((row) => Int8Array.from(row));
      for (let r = 0; r < size; r += 1) {
        for (let c = 0; c < size; c += 1) {
          if (!isFunc[r][c] && maskCondition(mask, r, c)) {
            mat[r][c] ^= 1;
          }
        }
      }
      const fb = FORMAT_BITS_M[mask];
      for (let i = 0; i <= 5; i += 1) mat[8][i] = (fb >> (14 - i)) & 1;
      mat[8][7] = (fb >> 8) & 1;
      mat[8][8] = (fb >> 7) & 1;
      mat[7][8] = (fb >> 6) & 1;
      for (let i = 9; i < 15; i += 1) mat[14 - i][8] = (fb >> (14 - i)) & 1;

      for (let i = 0; i < 8; i += 1) mat[8][size - 1 - i] = (fb >> i) & 1;
      for (let i = 0; i < 7; i += 1) mat[size - 7 + i][8] = (fb >> (14 - i)) & 1;
      return mat;
    };

    const scoreMatrix = (mat) => {
      let penalty = 0;
      for (let r = 0; r < size; r += 1) {
        let runColor = mat[r][0];
        let runLen = 1;
        for (let c = 1; c < size; c += 1) {
          if (mat[r][c] === runColor) {
            runLen += 1;
            if (runLen === 5) penalty += 3;
            else if (runLen > 5) penalty += 1;
          } else {
            runColor = mat[r][c];
            runLen = 1;
          }
        }
      }
      for (let c = 0; c < size; c += 1) {
        let runColor = mat[0][c];
        let runLen = 1;
        for (let r = 1; r < size; r += 1) {
          if (mat[r][c] === runColor) {
            runLen += 1;
            if (runLen === 5) penalty += 3;
            else if (runLen > 5) penalty += 1;
          } else {
            runColor = mat[r][c];
            runLen = 1;
          }
        }
      }
      for (let r = 0; r < size - 1; r += 1) {
        for (let c = 0; c < size - 1; c += 1) {
          const v = mat[r][c];
          if (v === mat[r][c + 1] && v === mat[r + 1][c] && v === mat[r + 1][c + 1]) {
            penalty += 3;
          }
        }
      }
      let darkCount = 0;
      for (let r = 0; r < size; r += 1) {
        for (let c = 0; c < size; c += 1) darkCount += mat[r][c];
      }
      const pct = (darkCount * 100) / (size * size);
      penalty += Math.floor(Math.abs(pct - 50) / 5) * 10;
      return penalty;
    };

    let bestMat = null;
    let bestScore = Infinity;
    for (let m = 0; m < 8; m += 1) {
      const mat = applyMaskAndFormat(m);
      const sc = scoreMatrix(mat);
      if (sc < bestScore) {
        bestScore = sc;
        bestMat = mat;
      }
    }
    return bestMat;
  }

  class LancitoPosterGenerator {
    constructor() {
      this.width = 1080;
      this.height = 1520;
    }

    loadImageSafe(src) {
      return new Promise((resolve) => {
        if (!src) {
          resolve(null);
          return;
        }
        const img = new Image();
        if (/^https?:\/\//i.test(src) && !src.startsWith(window.location.origin)) {
          img.crossOrigin = 'anonymous';
        }
        const timer = setTimeout(() => resolve(null), 6500);
        img.onload = () => {
          clearTimeout(timer);
          resolve(img);
        };
        img.onerror = () => {
          clearTimeout(timer);
          resolve(null);
        };
        img.src = src;
      });
    }

    drawRoundedRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    wrapLines(ctx, text, maxWidth, maxLines = 3) {
      const clean = String(text || '').replace(/\s+/g, ' ').trim();
      if (!clean) return [];
      const lines = [];
      let current = '';

      const tokens = clean.match(/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]|[^\s\u4e00-\u9fff]+|\s+/g) || [clean];
      for (const tok of tokens) {
        const candidate = current ? current + tok : tok.trimStart();
        if (ctx.measureText(candidate).width <= maxWidth) {
          current = candidate;
        } else {
          if (current.trim()) lines.push(current.trim());
          current = tok.trimStart();
          if (lines.length >= maxLines - 1) break;
        }
      }
      if (current.trim() && lines.length < maxLines) {
        lines.push(current.trim());
      }
      const joinedLen = lines.join('').replace(/\s+/g, '').length;
      if (joinedLen < clean.replace(/\s+/g, '').length && lines.length) {
        let last = lines[lines.length - 1];
        while (last.length > 2 && ctx.measureText(`${last}…`).width > maxWidth) {
          last = last.slice(0, -1);
        }
        lines[lines.length - 1] = `${last}…`;
      }
      return lines;
    }

    drawQRCode(ctx, text, x, y, size, darkColor, lightColor) {
      const mat = encodeQRMatrix(text);
      const count = mat.length;
      const quiet = 3;
      const total = count + quiet * 2;
      const cell = size / total;

      ctx.save();
      ctx.fillStyle = lightColor;
      this.drawRoundedRect(ctx, x, y, size, size, 12);
      ctx.fill();

      ctx.fillStyle = darkColor;
      for (let r = 0; r < count; r += 1) {
        for (let c = 0; c < count; c += 1) {
          if (mat[r][c]) {
            const px = Math.floor(x + (c + quiet) * cell);
            const py = Math.floor(y + (r + quiet) * cell);
            const pw = Math.ceil(x + (c + quiet + 1) * cell) - px;
            const ph = Math.ceil(y + (r + quiet + 1) * cell) - py;
            ctx.fillRect(px, py, pw, ph);
          }
        }
      }
      ctx.restore();
    }

    async generate({
      style = 'warm',
      lang = 'zh',
      cityName = '',
      countryName = '',
      coords = '',
      title = '',
      excerpt = '',
      date = '',
      author = '',
      coverUrl = '',
      shareUrl = ''
    }) {
      const W = this.width;
      const H = this.height;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');

      const isFilm = style === 'film';
      const isEmerald = style === 'emerald';
      const palette = isFilm
        ? {
            bg: '#191613',
            card: '#231E1A',
            ink: '#F4EDE1',
            muted: '#B9AE9E',
            subtle: '#8A8073',
            accent: '#D8825E',
            brass: '#C9A263',
            border: 'rgba(244, 237, 225, 0.16)',
            qrDark: '#191613',
            qrLight: '#F7F3EB'
          }
        : isEmerald
          ? {
              bg: '#12211B',
              card: '#1D342B',
              ink: '#ECEEE6',
              muted: '#A8B9AF',
              subtle: '#7B9185',
              accent: '#D9845B',
              brass: '#C9AD70',
              border: 'rgba(201, 173, 112, 0.28)',
              qrDark: '#12211B',
              qrLight: '#F4F5EE'
            }
          : {
              bg: '#F6F1E7',
              card: '#FCF9F2',
              ink: '#26221E',
              muted: '#6E655D',
              subtle: '#9A9086',
              accent: '#B85D3B',
              brass: '#B58E52',
              border: 'rgba(38, 34, 30, 0.14)',
              qrDark: '#26221E',
              qrLight: '#FFFFFF'
            };

      const serifFont = '"Songti SC", "STSong", "Noto Serif SC", "Source Han Serif SC", Georgia, serif';
      const sansFont = '"PingFang SC", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif';

      ctx.fillStyle = palette.bg;
      ctx.fillRect(0, 0, W, H);

      const grad = ctx.createRadialGradient(W * 0.5, H * 0.3, 100, W * 0.5, H * 0.5, H * 0.85);
      grad.addColorStop(0, isFilm ? 'rgba(201, 162, 99, 0.06)' : 'rgba(255, 252, 245, 0.5)');
      grad.addColorStop(1, isFilm ? 'rgba(0, 0, 0, 0.28)' : 'rgba(181, 142, 82, 0.08)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      if (isFilm) {
        ctx.fillStyle = 'rgba(244, 237, 225, 0.09)';
        for (let sy = 44; sy < H - 44; sy += 66) {
          this.drawRoundedRect(ctx, 18, sy, 22, 34, 5);
          ctx.fill();
          this.drawRoundedRect(ctx, W - 40, sy, 22, 34, 5);
          ctx.fill();
        }
        ctx.strokeStyle = 'rgba(201, 162, 99, 0.38)';
        ctx.lineWidth = 2;
        ctx.strokeRect(58, 44, W - 116, H - 88);
      } else {
        for (let sx = 0; sx < W; sx += 54) {
          ctx.fillStyle = sx % 108 === 0 ? 'rgba(184, 93, 59, 0.68)' : 'rgba(181, 142, 82, 0.62)';
          ctx.fillRect(sx, 0, 32, 10);
        }
        ctx.strokeStyle = isEmerald ? 'rgba(201, 173, 112, 0.48)' : 'rgba(181, 142, 82, 0.45)';
        ctx.lineWidth = 2;
        ctx.strokeRect(44, 44, W - 88, H - 88);
      }

      const padX = isFilm ? 96 : 86;
      const contentW = W - padX * 2;

      ctx.fillStyle = palette.accent;
      ctx.font = `600 22px ${sansFont}`;
      ctx.fillText(isFilm ? 'LANCITO 400 · ARCHIVE ROLL' : isEmerald ? 'LANCITO · BOTANICAL FOLIO' : 'LANCITO · POSTCARD EDITION', padX, 112);

      ctx.fillStyle = palette.subtle;
      ctx.font = `500 20px ${sansFont}`;
      const rightTag = date || new Date().toISOString().slice(0, 10);
      const rightTagW = ctx.measureText(rightTag).width;
      ctx.fillText(rightTag, W - padX - rightTagW, 112);

      ctx.strokeStyle = palette.border;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(padX, 134);
      ctx.lineTo(W - padX, 134);
      ctx.stroke();

      const photoY = 166;
      const photoH = 630;
      const img = await this.loadImageSafe(coverUrl);

      ctx.save();
      this.drawRoundedRect(ctx, padX, photoY, contentW, photoH, isFilm ? 6 : 14);
      ctx.fillStyle = palette.card;
      ctx.fill();
      ctx.clip();

      if (img && img.naturalWidth > 0) {
        const imgRatio = img.naturalWidth / img.naturalHeight;
        const boxRatio = contentW / photoH;
        let drawW = contentW;
        let drawH = photoH;
        let dx = padX;
        let dy = photoY;
        if (imgRatio > boxRatio) {
          drawW = photoH * imgRatio;
          dx = padX - (drawW - contentW) / 2;
        } else {
          drawH = contentW / imgRatio;
          dy = photoY - (drawH - photoH) / 2;
        }
        ctx.drawImage(img, dx, dy, drawW, drawH);
      } else {
        const bgGrad = ctx.createLinearGradient(padX, photoY, padX + contentW, photoY + photoH);
        bgGrad.addColorStop(0, isFilm ? '#2A241E' : '#EFE7D8');
        bgGrad.addColorStop(1, isFilm ? '#1D1915' : '#E2D4BC');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(padX, photoY, contentW, photoH);

        ctx.strokeStyle = isFilm ? 'rgba(201,162,99,0.28)' : 'rgba(181,142,82,0.35)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(W / 2, photoY + photoH / 2, 135, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(W / 2, photoY + photoH / 2, 92, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = palette.brass;
        ctx.font = `400 72px ${serifFont}`;
        const star = '✦';
        const sw = ctx.measureText(star).width;
        ctx.fillText(star, W / 2 - sw / 2, photoY + photoH / 2 + 12);

        ctx.fillStyle = palette.muted;
        ctx.font = `500 24px ${sansFont}`;
        const fallbackCity = `${cityName}${countryName ? ' · ' + countryName : ''}`;
        const fcw = ctx.measureText(fallbackCity).width;
        ctx.fillText(fallbackCity, W / 2 - fcw / 2, photoY + photoH / 2 + 78);
      }
      ctx.restore();

      ctx.strokeStyle = palette.border;
      ctx.lineWidth = 1.5;
      this.drawRoundedRect(ctx, padX, photoY, contentW, photoH, isFilm ? 6 : 14);
      ctx.stroke();

      let cursorY = photoY + photoH + 64;
      ctx.fillStyle = palette.accent;
      ctx.font = `600 24px ${sansFont}`;
      const locationKicker = [cityName, countryName].filter(Boolean).join('  ·  ');
      ctx.fillText(locationKicker, padX, cursorY);

      if (coords) {
        ctx.fillStyle = palette.subtle;
        ctx.font = `400 21px ${sansFont}`;
        const cw = ctx.measureText(coords).width;
        ctx.fillText(coords, W - padX - cw, cursorY);
      }

      cursorY += 66;
      ctx.fillStyle = palette.ink;
      ctx.font = `600 54px ${serifFont}`;
      const titleLines = this.wrapLines(ctx, title || cityName, contentW, 2);
      titleLines.forEach((line) => {
        ctx.fillText(line, padX, cursorY);
        cursorY += 72;
      });

      if (excerpt) {
        cursorY += 8;
        ctx.fillStyle = palette.muted;
        ctx.font = `400 28px ${serifFont}`;
        const excerptLines = this.wrapLines(ctx, excerpt, contentW, 3);
        excerptLines.forEach((line) => {
          ctx.fillText(line, padX, cursorY);
          cursorY += 44;
        });
      }

      if (author) {
        cursorY += 12;
        ctx.fillStyle = palette.brass;
        ctx.font = `italic 500 24px ${serifFont}`;
        ctx.fillText(`— ${lang === 'zh' ? '旅途记录' : 'Dispatched by'} ${author}`, padX, cursorY);
      }

      const footerTop = H - 275;
      ctx.strokeStyle = palette.border;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([7, 7]);
      ctx.beginPath();
      ctx.moveTo(padX, footerTop);
      ctx.lineTo(W - padX, footerTop);
      ctx.stroke();
      ctx.setLineDash([]);

      const qrSize = 176;
      const qrX = W - padX - qrSize;
      const qrY = footerTop + 34;

      try {
        this.drawQRCode(ctx, shareUrl || window.location.href, qrX, qrY, qrSize, palette.qrDark, palette.qrLight);
      } catch (err) {
        console.warn('QR render skipped:', err);
      }

      ctx.fillStyle = palette.ink;
      ctx.font = `600 36px ${serifFont}`;
      ctx.fillText('LANCITO', padX, footerTop + 88);

      ctx.fillStyle = palette.muted;
      ctx.font = `400 22px ${sansFont}`;
      ctx.fillText(
        lang === 'zh' ? '私人 3D 旅途地理志 · 把走过的经纬装订成册' : 'Personal 3D Travelogue & Memory Atlas',
        padX,
        footerTop + 132
      );

      ctx.fillStyle = palette.brass;
      ctx.font = `500 20px ${sansFont}`;
      ctx.fillText(
        lang === 'zh' ? '长按识别右侧二维码 · 在地球仪上打开此站' : 'Scan QR to explore this stop on the 3D atlas',
        padX,
        footerTop + 186
      );

      try {
        return canvas.toDataURL('image/png');
      } catch (err) {
        if (coverUrl) {
          return this.generate({
            style,
            lang,
            cityName,
            countryName,
            coords,
            title,
            excerpt,
            date,
            author,
            coverUrl: '',
            shareUrl
          });
        }
        throw err;
      }
    }
  }

  window.LancitoPosterGenerator = LancitoPosterGenerator;
})();
