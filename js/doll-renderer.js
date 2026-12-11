// ============================================================================
// CIUSZKI DLA MAMUSI — PAINTERLY HAUTE COUTURE DOLL RENDERER (v1.6)
// - Skrzydła wróżek: oryginalne grafiki AI + 5 nowych wariantów w jakości AI
// - Długie złote loki księżniczki: każde pasmo loków płynnie łączy się z głową!
// - Wyższa, naturalniejsza jakość wszystkich fryzur + 5 nowych fryzur blond (usunięto kucyk)
// - Anatomiczne rękawiczki operowe (palce, kciuk, nadgarstek) + prawdziwa tekstura koronki
// - Torebki trzymane naturalnie za rączkę na dłoni/nadgarstku lalki
// - Spodnie z obniżonym pasem leżącym naturalnie na biodrach
// - Topy halter z widocznym wiązaniem i paskiem przechodzącym na tył szyi
// - Wyszczuplone, idealnie taliowane kurtki bez efektu poszerzania
// ============================================================================

window.DollRenderer = (function () {
  let idCounter = 0;
  let renderingThumb = false;
  const thumbCache = new Map();
  const fullDollCache = new Map();
  const sharedFilterMap = new Map();
  let sharedFilterSeq = 0;
  let sharedFilterDefsEl = null;
  const IS_MOBILE_FAST = (typeof window !== 'undefined' && typeof window.matchMedia === 'function')
    ? window.matchMedia('(max-width: 1020px), (pointer: coarse)').matches
    : false;

  // ==================== HARDWARE-ACCELERATED CANVAS 2D STAGE & THUMB COMPOSITOR (v2.12.2!) ====================
  // Eliminuje 15-21 filtrów SVG <feComponentTransfer>+<feDropShadow> na scenie i w Garderobie -> ubieranie w < 1 ms!
  let activeOpCollector = null;
  const rawImgReady = new Map();    // url -> HTMLImageElement (decoded & ready)
  const rawImgBounds = new Map();   // url -> { px, py, pw, ph, sx, sy, sw, sh } (auto tight non-transparent bbox!)
  const rawImgPromises = new Map(); // url -> Promise<HTMLImageElement|null>
  const tintedCache = new Map();    // cacheKey -> { cv, sx, sy, sw, sh, bytes } (tylko warstwy na głównej scenie!)
  const thumbBitmapCache = new Map(); // item|var|w|h -> HTMLCanvasElement (280x224 gotowa miniatura!)
  const TINTED_CACHE_MAX = IS_MOBILE_FAST ? 36 : 72;
  const TINTED_CACHE_MAX_BYTES = (IS_MOBILE_FAST ? 14 : 28) * 1048576;
  const THUMB_CACHE_MAX = IS_MOBILE_FAST ? 72 : 140;
  let tintedCacheBytes = 0;
  let sharedProbeCv = null;
  let sharedProbeCtx = null;
  let thumbScratchCv = null;
  let thumbScratchCtx = null;
  const thumbQueue = [];
  let thumbRafId = 0;
  const perfStats = { stagePaints: 0, lastStageMs: 0, totalStageMs: 0, maxStageMs: 0, thumbPaints: 0, lastThumbMs: 0, maxThumbMs: 0 };

  function computeTightBounds(url, img) {
    const existing = rawImgBounds.get(url);
    if (existing) return existing;
    const w = img.naturalWidth, h = img.naturalHeight;
    if (!w || !h) return null;
    // Jeden wspólny miniaturowy bufor 106×158 (64× mniej pikseli niż 848×1264!) — zero zacięć GPU readback!
    const pwProbe = 106, phProbe = 158;
    if (!sharedProbeCv) {
      sharedProbeCv = document.createElement('canvas');
      sharedProbeCv.width = pwProbe;
      sharedProbeCv.height = phProbe;
      sharedProbeCtx = sharedProbeCv.getContext('2d', { willReadFrequently: true });
    }
    if (!sharedProbeCtx) return { px: 0, py: 0, pw: w, ph: h, sx: 0, sy: 0, sw: 400, sh: 600 };
    sharedProbeCtx.clearRect(0, 0, pwProbe, phProbe);
    sharedProbeCtx.drawImage(img, 0, 0, pwProbe, phProbe);
    const data = sharedProbeCtx.getImageData(0, 0, pwProbe, phProbe).data;
    let minX = pwProbe, minY = phProbe, maxX = -1, maxY = -1;
    for (let y = 0; y < phProbe; y++) {
      const rowOff = y * pwProbe * 4;
      for (let x = 0; x < pwProbe; x++) {
        if (data[rowOff + x * 4 + 3] > 2) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    let px = 0, py = 0, pw = w, ph = h;
    if (maxX >= minX && maxY >= minY) {
      const scaleX = w / pwProbe, scaleY = h / phProbe;
      const pad = 12;
      px = Math.max(0, Math.floor(minX * scaleX) - pad);
      py = Math.max(0, Math.floor(minY * scaleY) - pad);
      const rx = Math.min(w, Math.ceil((maxX + 1) * scaleX) + pad);
      const ry = Math.min(h, Math.ceil((maxY + 1) * scaleY) + pad);
      pw = Math.max(1, rx - px);
      ph = Math.max(1, ry - py);
    }
    const bounds = {
      px, py, pw, ph,
      sx: (px / w) * 400,
      sy: (py / h) * 600,
      sw: (pw / w) * 400,
      sh: (ph / h) * 600
    };
    rawImgBounds.set(url, bounds);
    return bounds;
  }

  function flushThumbQueue() {
    thumbRafId = 0;
    const frameStart = performance.now();
    // Budżet 5.5 ms na klatkę — gwarantowane płynne 60 FPS podczas otwierania i przewijania Garderoby!
    while (thumbQueue.length > 0) {
      const job = thumbQueue.shift();
      if (job) job();
      if (performance.now() - frameStart >= 5.5) break;
    }
    if (thumbQueue.length > 0) {
      thumbRafId = requestAnimationFrame(flushThumbQueue);
    }
  }

  function enqueueThumbJob(fn) {
    thumbQueue.push(fn);
    if (!thumbRafId) {
      thumbRafId = requestAnimationFrame(flushThumbQueue);
    }
  }

  function cancelPendingThumbs() {
    thumbQueue.length = 0;
    if (thumbRafId) {
      cancelAnimationFrame(thumbRafId);
      thumbRafId = 0;
    }
  }

  function loadRawImage(url, retryCount = 0) {
    if (rawImgReady.has(url)) return Promise.resolve(rawImgReady.get(url));
    if (retryCount === 0 && rawImgPromises.has(url)) return rawImgPromises.get(url);
    const p = new Promise(resolve => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        const done = () => {
          rawImgReady.set(url, img);
          resolve(img);
        };
        if (typeof img.decode === 'function') img.decode().then(done, done);
        else done();
      };
      img.onerror = () => {
        rawImgPromises.delete(url);
        if (retryCount < 1) {
          setTimeout(() => loadRawImage(url, retryCount + 1).then(resolve), 220);
        } else {
          resolve(null);
        }
      };
      img.src = url;
    });
    if (retryCount === 0) rawImgPromises.set(url, p);
    return p;
  }

  function buildStopLut(stops) {
    const lutR = new Uint8Array(256);
    const lutG = new Uint8Array(256);
    const lutB = new Uint8Array(256);
    const maxSeg = stops.length - 1;
    for (let i = 0; i < 256; i++) {
      const pos = (i / 255) * maxSeg;
      const idx = Math.min(maxSeg - 1, pos | 0);
      const frac = pos - idx;
      const a = stops[idx];
      const b = stops[idx + 1];
      lutR[i] = Math.round((a[0] + (b[0] - a[0]) * frac) * 255);
      lutG[i] = Math.round((a[1] + (b[1] - a[1]) * frac) * 255);
      lutB[i] = Math.round((a[2] + (b[2] - a[2]) * frac) * 255);
    }
    return { lutR, lutG, lutB };
  }

  function getOrTintCanvas(imgPath, stops, tintKey) {
    const hit = tintedCache.get(tintKey);
    if (hit) return hit;
    const img = rawImgReady.get(imgPath);
    if (!img || !img.naturalWidth || !img.naturalHeight) return null;

    const b = computeTightBounds(imgPath, img);
    if (!b) return null;
    const cv = document.createElement('canvas');
    cv.width = b.pw;
    cv.height = b.ph;
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(img, b.px, b.py, b.pw, b.ph, 0, 0, b.pw, b.ph);
    const imgData = ctx.getImageData(0, 0, b.pw, b.ph);
    const d = imgData.data;
    const { lutR, lutG, lutB } = buildStopLut(stops);
    for (let i = 0, len = d.length; i < len; i += 4) {
      if (d[i + 3] === 0) continue;
      d[i]     = lutR[d[i]];
      d[i + 1] = lutG[d[i + 1]];
      d[i + 2] = lutB[d[i + 2]];
    }
    ctx.putImageData(imgData, 0, 0);

    const bytes = b.pw * b.ph * 4;
    const entry = { cv, sx: b.sx, sy: b.sy, sw: b.sw, sh: b.sh, bytes };
    while (tintedCache.size >= TINTED_CACHE_MAX || (tintedCacheBytes + bytes > TINTED_CACHE_MAX_BYTES && tintedCache.size > 8)) {
      const oldestKey = tintedCache.keys().next().value;
      if (oldestKey === undefined) break;
      const old = tintedCache.get(oldestKey);
      if (old) {
        if (old.bytes) tintedCacheBytes = Math.max(0, tintedCacheBytes - old.bytes);
        if (old.cv) { old.cv.width = 0; old.cv.height = 0; }
      }
      tintedCache.delete(oldestKey);
    }
    tintedCache.set(tintKey, entry);
    tintedCacheBytes += bytes;
    return entry;
  }

  function drawCanvasSparkles(ctx, sp) {
    if (!sp) return;
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.fillStyle = '#fffef5';
    if (sp.stars) {
      for (let i = 0; i < sp.stars.length; i++) {
        const [x, y, s] = sp.stars[i];
        ctx.beginPath();
        ctx.moveTo(x, y - s);
        ctx.quadraticCurveTo(x, y, x + s, y);
        ctx.quadraticCurveTo(x, y, x, y + s);
        ctx.quadraticCurveTo(x, y, x - s, y);
        ctx.quadraticCurveTo(x, y, x, y - s);
        ctx.closePath();
        ctx.fill();
      }
    }
    if (sp.dots) {
      ctx.globalAlpha = 0.88;
      ctx.fillStyle = '#fffdf2';
      for (let i = 0; i < sp.dots.length; i++) {
        const [x, y, r] = sp.dots[i];
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function ensureSharedFilterBank() {
    if (sharedFilterDefsEl && sharedFilterDefsEl.isConnected) return sharedFilterDefsEl;
    if (typeof document === 'undefined' || !document.body) return null;
    let svg = document.getElementById('doll-shared-filter-bank');
    if (!svg) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('id', 'doll-shared-filter-bank');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');
      svg.style.cssText = 'position:fixed;width:0;height:0;opacity:0;pointer-events:none;overflow:hidden;';
      const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
      svg.appendChild(defs);
      document.body.appendChild(svg);
      sharedFilterDefsEl = defs;
    } else {
      sharedFilterDefsEl = svg.querySelector('defs') || svg.appendChild(document.createElementNS('http://www.w3.org/2000/svg', 'defs'));
    }
    return sharedFilterDefsEl;
  }

  function registerSharedFilter(key, boundsAttr, bodyXml) {
    const existing = sharedFilterMap.get(key);
    if (existing) {
      ensureSharedFilterBank();
      return existing;
    }
    const defs = ensureSharedFilterBank();
    if (!defs) return null;
    sharedFilterSeq += 1;
    const fId = 'dsf_' + sharedFilterSeq.toString(36);
    defs.insertAdjacentHTML(
      'beforeend',
      `<filter id="${fId}" color-interpolation-filters="sRGB" ${boundsAttr}>${bodyXml}</filter>`
    );
    sharedFilterMap.set(key, fId);
    return fId;
  }

  function uid(prefix) {
    idCounter += 1;
    return prefix + '_' + idCounter.toString(36) + '_' + Math.random().toString(36).slice(2, 5);
  }

  // -------------------- PAINTERLY COLOR MATH HELPERS --------------------
  function hexToRgb(hex) {
    if (!hex || typeof hex !== 'string' || !hex.startsWith('#')) return { r: 220, g: 160, b: 190 };
    let h = hex.slice(1);
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    const num = parseInt(h, 16);
    if (isNaN(num)) return { r: 220, g: 160, b: 190 };
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
  }

  function rgbToHex(r, g, b) {
    const clamp = v => Math.max(0, Math.min(255, Math.round(v)));
    return '#' + [clamp(r), clamp(g), clamp(b)].map(v => v.toString(16).padStart(2, '0')).join('');
  }

  function mixHex(c1, c2, t) {
    const a = hexToRgb(c1), b = hexToRgb(c2);
    return rgbToHex(a.r + (b.r - a.r) * t, a.g + (b.g - a.g) * t, a.b + (b.b - a.b) * t);
  }

  function darken(hex, amount) { return mixHex(hex, '#240b18', amount); }
  function lighten(hex, amount) { return mixHex(hex, '#fffdf7', amount); }

  // -------------------- AI-GENERATED COUTURE GARMENT COLOR-TABLE COMPOSITOR (v2.0) --------------------
  // Maps neutral silver-pearl AI garment luminance [0..1] into rich 6-stop couture fabric tones
  // preserving 100% of AI-painted folds, lace, seams, lapels, zippers, buckles & specular silk shine!
  function renderAiGarmentOverlay(imgPath, c1, c2, { sparkleCoords = null, shadow = true } = {}) {
    const fId = uid('aig');
    const rgb = (hex) => {
      const c = hexToRgb(hex);
      return [c.r / 255, c.g / 255, c.b / 255];
    };
    // Detect very dark (noir) vs light (white/pearl) vs vibrant color to tune specular & outline ramp cleanly
    const c1Rgb = hexToRgb(c1);
    const c1Lum = (0.299 * c1Rgb.r + 0.587 * c1Rgb.g + 0.114 * c1Rgb.b) / 255;
    const isNoir = c1Lum < 0.28;
    const isWhite = c1Lum > 0.90;

    const s0 = darken(c2, isNoir ? 0.72 : (isWhite ? 0.62 : 0.58));
    const s1 = darken(c2, isNoir ? 0.45 : (isWhite ? 0.42 : 0.30));
    const s2 = isWhite ? darken(c2, 0.16) : c2;
    const s3 = mixHex(s2, c1, isNoir ? 0.56 : 0.58);
    const s4 = isNoir ? lighten(c1, 0.12) : c1;
    const s5 = isNoir ? lighten(c1, 0.34) : (isWhite ? '#ffffff' : lighten(c1, 0.42));

    const stops = [s0, s1, s2, s3, s4, s5].map(rgb);
    const tR = stops.map(x => x[0].toFixed(3)).join(' ');
    const tG = stops.map(x => x[1].toFixed(3)).join(' ');
    const tB = stops.map(x => x[2].toFixed(3)).join(' ');

    if (activeOpCollector) {
      activeOpCollector.push({
        kind: 'tinted',
        imgPath,
        stops,
        tintKey: `g|${imgPath}|${tR}|${tG}|${tB}`,
        opacity: 1,
        sparkles: sparkleCoords || null
      });
      return '';
    }

    const sp = sparkleCoords ? fairySparkles(sparkleCoords.stars, sparkleCoords.dots) : '';
    // Usunięto ciężki <feDropShadow> na każdej warstwie (1.14M px blur × 15 warstw) — szybki 1-przebiegowy LUT!
    const fBounds = 'x="0%" y="0%" width="100%" height="100%"';
    const fBody = `<feComponentTransfer in="SourceGraphic" result="recol"><feFuncR type="table" tableValues="${tR}"/><feFuncG type="table" tableValues="${tG}"/><feFuncB type="table" tableValues="${tB}"/></feComponentTransfer>`;
    const sharedId = registerSharedFilter(`g|${tR}|${tG}|${tB}|0`, fBounds, fBody);
    if (sharedId) {
      return `<g><image href="${imgPath}" x="0" y="0" width="400" height="600" preserveAspectRatio="xMidYMid meet" filter="url(#${sharedId})"/>${sp}</g>`;
    }
    return `<g>
      <defs>
        <filter id="${fId}" color-interpolation-filters="sRGB" ${fBounds}>${fBody}</filter>
      </defs>
      <image href="${imgPath}" x="0" y="0" width="400" height="600" preserveAspectRatio="xMidYMid meet" filter="url(#${fId})"/>
      ${sp}
    </g>`;
  }

  // Translucent curved reflective lens compositor for AI haute-couture sunglasses (supports rgba() lenses!)
  function renderAiLensOverlay(imgPath, lensStr) {
    const fId = uid('ail');
    let r = 35, g = 18, b = 40, a = 0.62;
    if (typeof lensStr === 'string') {
      const m = lensStr.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/i);
      if (m) {
        r = Number(m[1]); g = Number(m[2]); b = Number(m[3]);
        a = m[4] !== undefined ? Number(m[4]) : 0.65;
      } else if (lensStr.startsWith('#')) {
        const c = hexToRgb(lensStr);
        r = c.r; g = c.g; b = c.b; a = 0.65;
      }
    }
    const baseHex = rgbToHex(r, g, b);
    const stops = [
      darken(baseHex, 0.52),
      darken(baseHex, 0.22),
      baseHex,
      lighten(baseHex, 0.28),
      lighten(baseHex, 0.68),
      '#ffffff'
    ].map(h => {
      const c = hexToRgb(h);
      return [c.r / 255, c.g / 255, c.b / 255];
    });
    const tR = stops.map(x => x[0].toFixed(3)).join(' ');
    const tG = stops.map(x => x[1].toFixed(3)).join(' ');
    const tB = stops.map(x => x[2].toFixed(3)).join(' ');
    const lensOp = Math.max(0.46, Math.min(0.86, a + 0.14)).toFixed(2);
    if (activeOpCollector) {
      activeOpCollector.push({
        kind: 'tinted',
        imgPath,
        stops,
        tintKey: `l|${imgPath}|${tR}|${tG}|${tB}`,
        opacity: Number(lensOp),
        sparkles: null
      });
      return '';
    }
    const fBounds = 'x="0%" y="0%" width="100%" height="100%"';
    const fBody = `<feComponentTransfer in="SourceGraphic"><feFuncR type="table" tableValues="${tR}"/><feFuncG type="table" tableValues="${tG}"/><feFuncB type="table" tableValues="${tB}"/></feComponentTransfer>`;
    const sharedId = registerSharedFilter(`l|${tR}|${tG}|${tB}`, fBounds, fBody);
    if (sharedId) {
      return `<g opacity="${lensOp}"><image href="${imgPath}" x="0" y="0" width="400" height="600" preserveAspectRatio="xMidYMid meet" filter="url(#${sharedId})"/></g>`;
    }
    return `<g opacity="${lensOp}">
      <defs>
        <filter id="${fId}" color-interpolation-filters="sRGB" ${fBounds}>${fBody}</filter>
      </defs>
      <image href="${imgPath}" x="0" y="0" width="400" height="600" preserveAspectRatio="xMidYMid meet" filter="url(#${fId})"/>
    </g>`;
  }

  // Painterly multi-strand AI-quality blonde hair color-table compositor (v2.5.1)
  function renderAiHairOverlay(imgPath, c1, c2, c3, { shadow = true } = {}) {
    const fId = uid('aih');
    const rgb = (hex) => {
      const c = hexToRgb(hex);
      return [c.r / 255, c.g / 255, c.b / 255];
    };
    const base1 = c1 || '#f7e2c0';
    const base2 = c2 || '#dfba8b';
    const base3 = c3 || '#b08354';
    const s0 = mixHex(base3, '#634427', 0.54);
    const s1 = mixHex(base3, '#634427', 0.22);
    const s2 = base3;
    const s3 = base2;
    const s4 = mixHex(base2, base1, 0.72);
    const s5 = mixHex(base1, '#fff6e3', 0.45);

    const stops = [s0, s1, s2, s3, s4, s5].map(rgb);
    const tR = stops.map(x => x[0].toFixed(3)).join(' ');
    const tG = stops.map(x => x[1].toFixed(3)).join(' ');
    const tB = stops.map(x => x[2].toFixed(3)).join(' ');
    if (activeOpCollector) {
      activeOpCollector.push({
        kind: 'tinted',
        imgPath,
        stops,
        tintKey: `h|${imgPath}|${tR}|${tG}|${tB}`,
        opacity: 1,
        sparkles: null
      });
      return '';
    }
    const fBounds = 'x="0%" y="0%" width="100%" height="100%"';
    const fBody = `<feComponentTransfer in="SourceGraphic" result="recol"><feFuncR type="table" tableValues="${tR}"/><feFuncG type="table" tableValues="${tG}"/><feFuncB type="table" tableValues="${tB}"/></feComponentTransfer>`;
    const sharedId = registerSharedFilter(`h|${tR}|${tG}|${tB}|0`, fBounds, fBody);
    if (sharedId) {
      return `<g><image href="${imgPath}" x="0" y="0" width="400" height="600" preserveAspectRatio="xMidYMid meet" filter="url(#${sharedId})"/></g>`;
    }

    return `<g>
      <defs>
        <filter id="${fId}" color-interpolation-filters="sRGB" ${fBounds}>${fBody}</filter>
      </defs>
      <image href="${imgPath}" x="0" y="0" width="400" height="600" preserveAspectRatio="xMidYMid meet" filter="url(#${fId})"/>
    </g>`;
  }

  function satinGradDef(id, c1, c2, vertical) {
    const edge = darken(c2, 0.34);
    const mid = mixHex(c1, c2, 0.44);
    const pearl = lighten(c1, 0.56);
    if (vertical) {
      return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${pearl}"/>
        <stop offset="22%" stop-color="${c1}"/>
        <stop offset="58%" stop-color="${mid}"/>
        <stop offset="86%" stop-color="${c2}"/>
        <stop offset="100%" stop-color="${edge}"/>
      </linearGradient>`;
    }
    return `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0.12">
      <stop offset="0%" stop-color="${edge}"/>
      <stop offset="17%" stop-color="${c2}"/>
      <stop offset="39%" stop-color="${c1}"/>
      <stop offset="52%" stop-color="${pearl}"/>
      <stop offset="72%" stop-color="${mid}"/>
      <stop offset="89%" stop-color="${c2}"/>
      <stop offset="100%" stop-color="${edge}"/>
    </linearGradient>`;
  }

  function filigree(d, trim, w = 1.35, op = 0.94) {
    const t = trim || '#f0c766';
    const outer = darken(t, 0.44);
    const inner = lighten(t, 0.45);
    return `
      <path d="${d}" fill="none" stroke="${outer}" stroke-width="${(w + 1.3).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round" opacity="${(op * 0.78).toFixed(2)}"/>
      <path d="${d}" fill="none" stroke="${inner}" stroke-width="${w.toFixed(2)}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`;
  }

  function fairySparkles(stars, dots) {
    let out = (renderingThumb || IS_MOBILE_FAST) ? '<g opacity="0.92">' : '<g filter="url(#sparkleGlow)" opacity="0.92">';
    (stars || []).forEach(([x, y, s]) => {
      out += `<path d="M${x},${y - s} Q${x},${y} ${x + s},${y} Q${x},${y} ${x},${y + s} Q${x},${y} ${x - s},${y} Q${x},${y} ${x},${y - s} Z" fill="#fffef5"/>`;
    });
    (dots || []).forEach(([x, y, r]) => {
      out += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fffdf2" opacity="0.88"/>`;
    });
    out += '</g>';
    return out;
  }

  function paintedBlossom(cx, cy, r, petalCol, centerCol = '#ffe97d', leafAngle = 35) {
    const edge = darken(petalCol, 0.34);
    const hi = lighten(petalCol, 0.45);
    let petals = '';
    for (let i = 0; i < 5; i++) {
      const a = (i * 72 - 90) * Math.PI / 180;
      const px = cx + Math.cos(a) * r * 0.62;
      const py = cy + Math.sin(a) * r * 0.62;
      petals += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(r * 0.56).toFixed(1)}" fill="${petalCol}" stroke="${edge}" stroke-width="0.6"/>`;
      petals += `<circle cx="${(px - r * 0.14).toFixed(1)}" cy="${(py - r * 0.14).toFixed(1)}" r="${(r * 0.24).toFixed(1)}" fill="${hi}" opacity="0.72"/>`;
    }
    return `
      <g>
        <ellipse cx="${(cx - r * 0.95).toFixed(1)}" cy="${(cy + r * 0.35).toFixed(1)}" rx="${(r * 0.68).toFixed(1)}" ry="${(r * 0.32).toFixed(1)}" fill="#4ba86a" stroke="#1e5932" stroke-width="0.6" transform="rotate(${-leafAngle} ${cx} ${cy})"/>
        <ellipse cx="${(cx + r * 0.95).toFixed(1)}" cy="${(cy + r * 0.35).toFixed(1)}" rx="${(r * 0.68).toFixed(1)}" ry="${(r * 0.32).toFixed(1)}" fill="#5cc27d" stroke="#1e5932" stroke-width="0.6" transform="rotate(${leafAngle} ${cx} ${cy})"/>
        ${petals}
        <circle cx="${cx}" cy="${cy}" r="${(r * 0.36).toFixed(1)}" fill="${centerCol}" stroke="#b87d14" stroke-width="0.55"/>
        <circle cx="${(cx - r * 0.1).toFixed(1)}" cy="${(cy - r * 0.1).toFixed(1)}" r="${(r * 0.14).toFixed(1)}" fill="#ffffff" opacity="0.9"/>
      </g>`;
  }

  // Authentic SEAMLESS interlocking 3-strand woven braid (continuous braided core + tightly overlapping diagonal plaits — ZERO gaps!)
  function drawWovenBraid(startX, startY, links, stepY, baseW, driftX, gradId, deepId, outline, rootDark, shine) {
    let out = '';
    // 1. Continuous tapered solid braided spine underneath so links ALWAYS connect 100% seamlessly with zero gaps!
    const leftPts = [];
    const rightPts = [];
    for (let i = 0; i <= links; i++) {
      const t = i / Math.max(1, links);
      const w = baseW * (1 - t * 0.44) * 0.88;
      const cx = startX + driftX * i + Math.sin(i * 0.55) * 1.2;
      const y = startY + i * stepY + (i === links ? stepY * 0.55 : 0);
      leftPts.push(`${(cx - w).toFixed(1)},${y.toFixed(1)}`);
      rightPts.unshift(`${(cx + w).toFixed(1)},${y.toFixed(1)}`);
    }
    out += `<path d="M${leftPts.join(' L')} L${rightPts.join(' L')} Z" fill="url(#${deepId})" stroke="${outline}" stroke-width="0.6" stroke-linejoin="round"/>`;

    // 2. Tightly overlapping, deeply interlocking diagonal chevron plait ribbons
    for (let i = 0; i < links; i++) {
      const t = i / Math.max(1, links - 1);
      const w = baseW * (1 - t * 0.42);
      const h = stepY * 1.48;
      const cx = startX + driftX * i + Math.sin(i * 0.55) * 1.2;
      const y0 = startY + i * stepY - stepY * 0.14;

      // Left-over-right lush overlapping diagonal plait strand
      const lx0 = cx - w * 1.04, lx1 = cx + w * 0.24;
      const ly0 = y0, ly1 = y0 + h * 0.92;
      out += `
        <path d="M${(lx0 + w * 0.22).toFixed(1)},${ly0.toFixed(1)}
                 C${(lx0 - w * 0.22).toFixed(1)},${(ly0 + h * 0.28).toFixed(1)} ${(lx0 + w * 0.04).toFixed(1)},${(ly0 + h * 0.78).toFixed(1)} ${lx1.toFixed(1)},${ly1.toFixed(1)}
                 C${(cx + w * 0.42).toFixed(1)},${(ly0 + h * 0.52).toFixed(1)} ${(cx + w * 0.04).toFixed(1)},${(ly0 + h * 0.08).toFixed(1)} ${(lx0 + w * 0.22).toFixed(1)},${ly0.toFixed(1)} Z"
              fill="url(#${gradId})" stroke="${outline}" stroke-width="0.6" stroke-linejoin="round"/>
        <path d="M${(cx - w * 0.06).toFixed(1)},${(ly0 + h * 0.48).toFixed(1)} Q${(cx + w * 0.1).toFixed(1)},${(ly0 + h * 0.7).toFixed(1)} ${lx1.toFixed(1)},${ly1.toFixed(1)}" stroke="${rootDark}" stroke-width="1.15" opacity="0.54" fill="none" stroke-linecap="round"/>
        <path d="M${(lx0 + w * 0.22).toFixed(1)},${(ly0 + h * 0.22).toFixed(1)} Q${(cx - w * 0.28).toFixed(1)},${(ly0 + h * 0.46).toFixed(1)} ${(cx + w * 0.08).toFixed(1)},${(ly0 + h * 0.74).toFixed(1)}" fill="none" stroke="#fffef5" stroke-width="${(1.2 * (1 - t * 0.28)).toFixed(2)}" opacity="0.78" stroke-linecap="round"/>
        <path d="M${(lx0 + w * 0.1).toFixed(1)},${(ly0 + h * 0.38).toFixed(1)} Q${(cx - w * 0.32).toFixed(1)},${(ly0 + h * 0.62).toFixed(1)} ${(cx + w * 0.02).toFixed(1)},${(ly0 + h * 0.86).toFixed(1)}" fill="none" stroke="${rootDark}" stroke-width="0.6" opacity="0.45" stroke-linecap="round"/>`;

      // Right-over-left lush overlapping diagonal plait strand (interlocked half-step down!)
      const ry0 = y0 + stepY * 0.50;
      const ry1 = ry0 + h * 0.92;
      const rx0 = cx + w * 1.04, rx1 = cx - w * 0.24;
      out += `
        <path d="M${(rx0 - w * 0.22).toFixed(1)},${ry0.toFixed(1)}
                 C${(rx0 + w * 0.22).toFixed(1)},${(ry0 + h * 0.28).toFixed(1)} ${(rx0 - w * 0.04).toFixed(1)},${(ry0 + h * 0.78).toFixed(1)} ${rx1.toFixed(1)},${ry1.toFixed(1)}
                 C${(cx - w * 0.42).toFixed(1)},${(ry0 + h * 0.52).toFixed(1)} ${(cx - w * 0.04).toFixed(1)},${(ry0 + h * 0.08).toFixed(1)} ${(rx0 - w * 0.22).toFixed(1)},${ry0.toFixed(1)} Z"
              fill="url(#${gradId})" stroke="${outline}" stroke-width="0.6" stroke-linejoin="round"/>
        <path d="M${(cx + w * 0.06).toFixed(1)},${(ry0 + h * 0.48).toFixed(1)} Q${(cx - w * 0.1).toFixed(1)},${(ry0 + h * 0.7).toFixed(1)} ${rx1.toFixed(1)},${ry1.toFixed(1)}" stroke="${rootDark}" stroke-width="1.15" opacity="0.54" fill="none" stroke-linecap="round"/>
        <path d="M${(rx0 - w * 0.22).toFixed(1)},${(ry0 + h * 0.22).toFixed(1)} Q${(cx + w * 0.28).toFixed(1)},${(ry0 + h * 0.46).toFixed(1)} ${(cx - w * 0.08).toFixed(1)},${(ry0 + h * 0.74).toFixed(1)}" fill="none" stroke="#fffef5" stroke-width="${(1.2 * (1 - t * 0.28)).toFixed(2)}" opacity="0.78" stroke-linecap="round"/>
        <path d="M${(rx0 - w * 0.1).toFixed(1)},${(ry0 + h * 0.38).toFixed(1)} Q${(cx + w * 0.32).toFixed(1)},${(ry0 + h * 0.62).toFixed(1)} ${(cx - w * 0.02).toFixed(1)},${(ry0 + h * 0.86).toFixed(1)}" fill="none" stroke="${rootDark}" stroke-width="0.6" opacity="0.45" stroke-linecap="round"/>`;
    }
    return out;
  }

  // Sleek, natural root-connected cascading princess ringlet curl (slimmed amplitude — ZERO puffed helmet look!)
  function drawConnectedRinglet(rootX, rootY, xTop, yTop, loops, dir, gradId, deepId, outline, rootDark, shine, scale = 1) {
    let out = '';
    const stepY = 32 * scale;
    const amp = 7.6 * scale * dir;
    const w = 9.0 * scale;

    // 1. Continuous curved root-to-curl hair bridge connecting DIRECTLY into the scalp/temples
    out += `<path d="M${(rootX - 4 * scale).toFixed(1)},${rootY.toFixed(1)}
                     C${(rootX - 2.5 * scale).toFixed(1)},${((rootY + yTop) * 0.5).toFixed(1)} ${(xTop - w * 0.6).toFixed(1)},${(yTop - 8 * scale).toFixed(1)} ${(xTop - w * 0.55).toFixed(1)},${(yTop + 7 * scale).toFixed(1)}
                     L${(xTop + w * 0.42).toFixed(1)},${(yTop + 7 * scale).toFixed(1)}
                     C${(xTop + w * 0.38).toFixed(1)},${(yTop - 8 * scale).toFixed(1)} ${(rootX + 4 * scale).toFixed(1)},${((rootY + yTop) * 0.5).toFixed(1)} ${(rootX + 4 * scale).toFixed(1)},${rootY.toFixed(1)} Z"
                  fill="url(#${gradId})" stroke="${outline}" stroke-width="0.5" stroke-opacity="0.5"/>`;
    out += `<path d="M${rootX.toFixed(1)},${(rootY + 2).toFixed(1)} Q${((rootX + xTop) * 0.5).toFixed(1)},${((rootY + yTop) * 0.55).toFixed(1)} ${xTop.toFixed(1)},${(yTop + 5).toFixed(1)}"
                  fill="none" stroke="#fffef5" stroke-width="0.85" opacity="0.65" stroke-linecap="round"/>`;

    // 2. Slender interlocking spiral silk ribbons tapering gracefully downward
    for (let i = 0; i < loops; i++) {
      const y0 = yTop + i * stepY;
      const yMid = y0 + stepY * 0.52;
      const y1 = y0 + stepY + 6 * scale;
      const taper = 1 - i * 0.065;
      const lw = w * taper;
      const la = amp * taper;
      const x0 = xTop + (i % 2 === 0 ? -la * 0.14 : la * 0.14);

      // Soft shadowed underside of spiral twist
      out += `<path d="M${(x0 - lw * 0.38).toFixed(1)},${(y0 + 6 * scale).toFixed(1)}
                       C${(x0 - la * 1.15).toFixed(1)},${(y0 + 15 * scale).toFixed(1)} ${(x0 - la * 1.1).toFixed(1)},${(yMid + 8 * scale).toFixed(1)} ${(x0 + lw * 0.16).toFixed(1)},${(y1 + 2 * scale).toFixed(1)}
                       C${(x0 + la * 0.42).toFixed(1)},${(yMid + 7 * scale).toFixed(1)} ${(x0 - la * 0.32).toFixed(1)},${(y0 + 18 * scale).toFixed(1)} ${(x0 + lw * 0.28).toFixed(1)},${(y0 + 10 * scale).toFixed(1)} Z"
                    fill="url(#${deepId})" stroke="${outline}" stroke-width="0.45" stroke-opacity="0.55" opacity="0.88"/>`;

      // Sleek S-curved glossy outer ribbon
      out += `<path d="M${(x0 - lw * 0.65).toFixed(1)},${y0.toFixed(1)}
                       C${(x0 + la * 1.32).toFixed(1)},${(y0 + 6 * scale).toFixed(1)} ${(x0 + la * 1.36).toFixed(1)},${(yMid + 5 * scale).toFixed(1)} ${(x0 - lw * 0.22).toFixed(1)},${y1.toFixed(1)}
                       C${(x0 + lw * 0.55).toFixed(1)},${(yMid + 7 * scale).toFixed(1)} ${(x0 + la * 0.45).toFixed(1)},${(y0 + 14 * scale).toFixed(1)} ${(x0 - lw * 0.72).toFixed(1)},${(y0 + 10 * scale).toFixed(1)} Z"
                    fill="url(#${gradId})" stroke="${outline}" stroke-width="0.52" stroke-opacity="0.58"/>`;

      // Silk specular sheen & fine individual fibers
      out += `<path d="M${(x0 + la * 0.22).toFixed(1)},${(y0 + 5 * scale).toFixed(1)}
                       Q${(x0 + la * 0.95).toFixed(1)},${(yMid - 1 * scale).toFixed(1)} ${(x0 + la * 0.15).toFixed(1)},${(y1 - 6 * scale).toFixed(1)}"
                    fill="none" stroke="${shine}" stroke-width="${(2.2 * taper).toFixed(1)}" stroke-linecap="round" filter="url(#hairSheenBlur)" opacity="0.72"/>`;
      out += `<path d="M${(x0 - lw * 0.2).toFixed(1)},${(y0 + 3 * scale).toFixed(1)}
                       C${(x0 + la * 0.95).toFixed(1)},${(y0 + 10 * scale).toFixed(1)} ${(x0 + la * 0.9).toFixed(1)},${(yMid + 4 * scale).toFixed(1)} ${(x0 - lw * 0.08).toFixed(1)},${(y1 - 2 * scale).toFixed(1)}"
                    fill="none" stroke="#fffef5" stroke-width="0.82" stroke-linecap="round" opacity="0.76"/>`;
      out += `<path d="M${(x0 - lw * 0.36).toFixed(1)},${(y0 + 7 * scale).toFixed(1)}
                       C${(x0 + la * 0.72).toFixed(1)},${(y0 + 14 * scale).toFixed(1)} ${(x0 + la * 0.65).toFixed(1)},${(yMid + 6 * scale).toFixed(1)} ${(x0 - lw * 0.18).toFixed(1)},${(y1 - 1 * scale).toFixed(1)}"
                    fill="none" stroke="${rootDark}" stroke-width="0.58" stroke-linecap="round" opacity="0.46"/>`;
    }

    // Feathered wispy tapered tip
    const yEnd = yTop + loops * stepY;
    out += `<path d="M${(xTop - 2.8 * scale).toFixed(1)},${(yEnd - 3).toFixed(1)} Q${(xTop + amp * 0.75).toFixed(1)},${(yEnd + 11 * scale).toFixed(1)} ${(xTop - amp * 0.2).toFixed(1)},${(yEnd + 20 * scale).toFixed(1)} Q${(xTop + amp * 0.25).toFixed(1)},${(yEnd + 9 * scale).toFixed(1)} ${(xTop + 2.2 * scale).toFixed(1)},${(yEnd - 2).toFixed(1)} Z"
                  fill="url(#${gradId})" stroke="${outline}" stroke-width="0.5" stroke-opacity="0.55"/>`;
    return out;
  }

  const SHARED_DEFS = `
    <defs>
      <filter id="garmentShadow" x="-14%" y="-10%" width="128%" height="124%">
        <feDropShadow dx="0" dy="3.2" stdDeviation="2.6" flood-color="#260c1f" flood-opacity="0.34"/>
      </filter>
      <filter id="airbrushGlow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.3"/>
      </filter>
      <filter id="sparkleGlow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="0.9" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>`;

  function resolveItem(id, itemVariants) {
    if (!id) return null;
    if (window.GameWardrobe.getResolvedItem) return window.GameWardrobe.getResolvedItem(id, itemVariants);
    return window.GameWardrobe.ITEM_MAP[id] || null;
  }

  function renderBackLayer(equipped, itemVariants) {
    let svg = '';
    const wingsIt = resolveItem(equipped.wings, itemVariants);
    if (wingsIt) svg += renderWings(wingsIt.style);
    const jktIt = resolveItem(equipped.jacket, itemVariants);
    if (jktIt && jktIt.style.type === 'royalCape') {
      svg += renderRoyalCapeBack(jktIt.style);
    }
    const hAccIt = resolveItem(equipped.hairAcc, itemVariants);
    if (hAccIt && hAccIt.style.type === 'veil') {
      svg += renderHairAccBack(hAccIt.style);
    }
    // Halter top silk tie ribbons cascading behind the nape of the neck!
    const topIt = resolveItem(equipped.top, itemVariants);
    if (topIt && topIt.style.type === 'halter') {
      svg += renderHalterNeckBack(topIt.style);
    }
    const hairIt = resolveItem(equipped.hair, itemVariants);
    if (hairIt) {
      svg += renderHairBack(hairIt.style);
    }
    return svg;
  }

  function renderFrontLayer(equipped, itemVariants) {
    let svg = '';
    const lngIt = resolveItem(equipped.lingerie, itemVariants);
    if (lngIt) svg += renderLingerie(lngIt.style);
    const shoIt = resolveItem(equipped.shoes, itemVariants);
    if (shoIt) svg += renderShoes(shoIt.style);
    // RĘKAWICZKI (slot: gloves) NA NIŻSZEJ WARSTWIE NIŻ RESZTA UBRAŃ — można je nosić razem z torebką (slot: bag) i bransoletkami (slot: handAcc)!
    const glvIt = resolveItem(equipped.gloves, itemVariants);
    if (glvIt) svg += renderHandAcc(glvIt.style);
    const handItem = resolveItem(equipped.handAcc, itemVariants);
    if (handItem && handItem.style.type === 'operaGloves') {
      svg += renderHandAcc(handItem.style);
    }
    const botIt = resolveItem(equipped.bottom, itemVariants);
    if (botIt) svg += renderBottom(botIt.style);
    const dBotIt = resolveItem(equipped.dressBottom, itemVariants);
    if (dBotIt) svg += renderDressBottom(dBotIt.style);
    const topIt = resolveItem(equipped.top, itemVariants);
    if (topIt) svg += renderTop(topIt.style);
    const dTopIt = resolveItem(equipped.dressTop, itemVariants);
    if (dTopIt) svg += renderDressTop(dTopIt.style);
    const fDressIt = resolveItem(equipped.fullDress, itemVariants);
    if (fDressIt) svg += renderFullDress(fDressIt.style);
    const jktIt = resolveItem(equipped.jacket, itemVariants);
    if (jktIt) svg += renderJacket(jktIt.style);
    // Torebki (slot: bag) oraz bransoletki (slot: handAcc) na wierzchu — natywne grafiki AI bez ciężkich podwójnych filtrów SVG!
    const bagIt = resolveItem(equipped.bag, itemVariants);
    if (bagIt) svg += renderHandAcc(bagIt.style);
    if (handItem && handItem.style.type !== 'operaGloves') {
      svg += renderHandAcc(handItem.style);
    }
    const nckIt = resolveItem(equipped.necklace, itemVariants);
    if (nckIt) svg += renderNecklace(nckIt.style);
    const earIt = resolveItem(equipped.earrings, itemVariants);
    if (earIt) svg += renderEarrings(earIt.style);
    const hairIt = resolveItem(equipped.hair, itemVariants);
    if (hairIt) {
      svg += renderHairFront(hairIt.style);
    }
    const glsIt = resolveItem(equipped.glasses, itemVariants);
    if (glsIt) svg += renderGlasses(glsIt.style);
    const hAccIt = resolveItem(equipped.hairAcc, itemVariants);
    if (hAccIt) svg += renderHairAcc(hAccIt.style);
    return svg;
  }

  // -------------------- AI-GENERATED BARBIE FAIRY SECRET WINGS (ORIGINAL QUALITY UNTOUCHED!) --------------------
  function renderWings(s) {
    let img = s.img || 'assets/wings-rose.png';
    if (!s.img) {
      if (s.imperial) img = 'assets/wings-imperial.png';
      else if (s.c2 === '#5a94ff') img = 'assets/wings-sapphire.png';
      else if (s.c2 === '#9a4dff') img = 'assets/wings-lavender.png';
      else if (s.c2 === '#f0a835') img = 'assets/wings-gold.png';
    }
    const w = s.imperial ? 396 : 368;
    const h = s.imperial ? 266 : 246;
    const x = (400 - w) / 2;
    const y = s.imperial ? 78 : 88;
    if (s.tintedWing && s.c1 && s.c2) {
      const rgb = (hex) => { const c = hexToRgb(hex); return [c.r / 255, c.g / 255, c.b / 255]; };
      const c1Rgb = hexToRgb(s.c1);
      const isNoir = (0.299 * c1Rgb.r + 0.587 * c1Rgb.g + 0.114 * c1Rgb.b) / 255 < 0.28;
      const stops = [
        darken(s.c2, isNoir ? 0.68 : 0.48),
        darken(s.c2, 0.24),
        s.c2,
        mixHex(s.c2, s.c1, 0.56),
        isNoir ? lighten(s.c1, 0.16) : s.c1,
        isNoir ? lighten(s.c1, 0.42) : lighten(s.c1, 0.46)
      ].map(rgb);
      const tR = stops.map(v => v[0].toFixed(3)).join(' ');
      const tG = stops.map(v => v[1].toFixed(3)).join(' ');
      const tB = stops.map(v => v[2].toFixed(3)).join(' ');
      if (activeOpCollector) {
        activeOpCollector.push({
          kind: 'tinted',
          imgPath: img,
          stops,
          tintKey: `w|${img}|${tR}|${tG}|${tB}`,
          opacity: 0.96,
          rect: { x, y, w, h },
          sparkles: null
        });
        return '';
      }
      const fBounds = 'x="0%" y="0%" width="100%" height="100%"';
      const fBody = `<feComponentTransfer in="SourceGraphic"><feFuncR type="table" tableValues="${tR}"/><feFuncG type="table" tableValues="${tG}"/><feFuncB type="table" tableValues="${tB}"/></feComponentTransfer>`;
      const sharedId = registerSharedFilter(`w|${tR}|${tG}|${tB}`, fBounds, fBody);
      if (sharedId) {
        return `<g opacity="0.96"><image href="${img}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet" filter="url(#${sharedId})"/></g>`;
      }
    }
    if (activeOpCollector) {
      activeOpCollector.push({ kind: 'raw', imgPath: img, x, y, w, h, opacity: 0.96 });
      return '';
    }
    return `
      <g opacity="0.96">
        <image href="${img}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>
      </g>`;
  }

  // -------------------- HIGH-RES PAINTERLY AI-QUALITY BLONDE HAIRSTYLES (12 STYLES, EXACT SKULL FIT — v2.5.1!) --------------------
  const HAIR_WITH_ACC = { royalBraid: true, spaceBuns: true, royalUpdo: true, halfUpRibbon: true, lowChignon: true, twinBraids: true };
  const KNOWN_HAIR_TYPES = {
    waves: true, longCurls: true, longStraight: true, royalBraid: true,
    spaceBuns: true, royalUpdo: true, halfUpRibbon: true,
    waterfallWaves: true, lowChignon: true, twinBraids: true, layeredLob: true
  };

  function resolveHairType(s) {
    return (s && KNOWN_HAIR_TYPES[s.type]) ? s.type : 'waves';
  }

  function renderHairBack(s) {
    const t = resolveHairType(s);
    const ver = (t === 'royalBraid' || t === 'twinBraids') ? '2.12.0' : '2.6.0';
    const backImg = renderAiHairOverlay(`assets/ai-hair-${t}-back.png?v=${ver}`, s.c1, s.c2, s.c3, { shadow: true });
    // For lowChignon, pearls sit on the low bun behind the neck:
    if (t === 'lowChignon') {
      if (activeOpCollector) {
        activeOpCollector.push({ kind: 'raw', imgPath: `assets/ai-hair-${t}-acc.png?v=${ver}`, x: 0, y: 0, w: 400, h: 600, opacity: 1 });
        return '';
      }
      return `${backImg}<image href="assets/ai-hair-${t}-acc.png?v=${ver}" x="0" y="0" width="400" height="600" preserveAspectRatio="xMidYMid meet"/>`;
    }
    return backImg;
  }

  function renderHairFront(s) {
    const t = resolveHairType(s);
    const ver = (t === 'royalBraid' || t === 'twinBraids') ? '2.12.0' : '2.6.0';
    const frontImg = renderAiHairOverlay(`assets/ai-hair-${t}-front.png?v=${ver}`, s.c1, s.c2, s.c3, { shadow: false });
    if (HAIR_WITH_ACC[t] && t !== 'lowChignon') {
      if (activeOpCollector) {
        activeOpCollector.push({ kind: 'raw', imgPath: `assets/ai-hair-${t}-acc.png?v=${ver}`, x: 0, y: 0, w: 400, h: 600, opacity: 1 });
        return '';
      }
      return `${frontImg}<image href="assets/ai-hair-${t}-acc.png?v=${ver}" x="0" y="0" width="400" height="600" preserveAspectRatio="xMidYMid meet"/>`;
    }
    return frontImg;
  }

  // -------------------- AI HAUTE COUTURE LINGERIE (NO STOCKINGS, ANATOMICAL NATURAL BRIEFS!) --------------------
  function renderLingerie(s) {
    const sp = s.sparkle ? { stars: [[200, 174, 4.2], [200, 260, 3.4]], dots: [[182, 168, 1.2], [218, 168, 1.2]] } : null;
    if (s.type === 'sexyCorset') {
      return renderAiGarmentOverlay('assets/ai-lingerie-corset.png?v=2.2.0', s.c1, s.c2, { sparkleCoords: sp });
    }
    const base = renderAiGarmentOverlay('assets/ai-lingerie-lace.png?v=2.2.0', s.c1, s.c2, { sparkleCoords: sp });
    if (activeOpCollector) {
      if (s.pearls) {
        activeOpCollector.push({
          kind: 'custom',
          fn: (ctx) => {
            ctx.save();
            ctx.strokeStyle = '#fffdf8';
            ctx.lineWidth = 2.2;
            ctx.lineCap = 'round';
            ctx.setLineDash([0.5, 5.2]);
            ctx.beginPath();
            ctx.moveTo(162, 258);
            ctx.quadraticCurveTo(200, 268, 238, 258);
            ctx.stroke();
            ctx.restore();
          }
        });
      }
      return '';
    }
    const pearlLine = s.pearls ? `<path d="M162,258 Q200,268 238,258" stroke="#fffdf8" stroke-width="2.2" stroke-dasharray="0.5 5.2" stroke-linecap="round" fill="none"/>` : '';
    return base + pearlLine;
  }

  // -------------------- PAINTERLY SATIN TOPS (WITH REAL HALTER NECK-TIE WRAP!) --------------------
  function renderHalterNeckBack(s) {
    const outC = darken(s.c2, 0.44);
    if (activeOpCollector) {
      activeOpCollector.push({
        kind: 'custom',
        fn: (ctx) => {
          ctx.save();
          ctx.lineWidth = 1.0;
          ctx.strokeStyle = outC;
          ctx.fillStyle = s.c2;
          ctx.beginPath();
          ctx.moveTo(185, 123); ctx.quadraticCurveTo(200, 118, 215, 123);
          ctx.lineTo(216, 131); ctx.quadraticCurveTo(200, 126, 184, 131); ctx.closePath();
          ctx.fill(); ctx.stroke();
          ctx.fillStyle = s.c1;
          ctx.beginPath();
          ctx.moveTo(192, 126); ctx.bezierCurveTo(182, 138, 176, 154, 172, 168);
          ctx.lineTo(180, 164); ctx.bezierCurveTo(184, 152, 189, 140, 197, 130); ctx.closePath();
          ctx.fill(); ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(208, 126); ctx.bezierCurveTo(218, 138, 224, 154, 228, 168);
          ctx.lineTo(220, 164); ctx.bezierCurveTo(216, 152, 211, 140, 203, 130); ctx.closePath();
          ctx.fill(); ctx.stroke();
          ctx.restore();
        }
      });
      return '';
    }
    // Visible silk halter tie collar & flowing ribbon tails wrapping behind the nape of the neck!
    return `<g>
      <!-- Silk band hugging the back of her neck -->
      <path d="M185,123 Q200,118 215,123 L216,131 Q200,126 184,131 Z" fill="${s.c2}" stroke="${outC}" stroke-width="1.1"/>
      <!-- Soft trailing tied silk ribbons peeking out behind the neck/shoulders -->
      <path d="M192,126 C182,138 176,154 172,168 L180,164 C184,152 189,140 197,130 Z" fill="${s.c1}" stroke="${outC}" stroke-width="0.9"/>
      <path d="M208,126 C218,138 224,154 228,168 L220,164 C216,152 211,140 203,130 Z" fill="${s.c1}" stroke="${outC}" stroke-width="0.9"/>
    </g>`;
  }

  function renderTop(s) {
    const g = uid('tp');
    const outC = darken(s.c2, 0.42);
    const pearl = lighten(s.c1, 0.58);
    const defs = `<defs>${satinGradDef(g, s.c1, s.c2)}</defs>`;

    const bustGloss = `
      <ellipse cx="184" cy="179" rx="11" ry="8" fill="${pearl}" opacity="0.38" filter="url(#airbrushGlow)"/>
      <ellipse cx="216" cy="179" rx="11" ry="8" fill="${pearl}" opacity="0.38" filter="url(#airbrushGlow)"/>
      <path d="M170,196 Q185,204 200,196 Q215,204 230,196" fill="none" stroke="${outC}" stroke-width="2.4" filter="url(#softCrease)" opacity="0.36"/>
      <path d="M200,178 L200,226" stroke="${pearl}" stroke-width="4" filter="url(#airbrushGlow)" opacity="0.3"/>`;

    if (s.type === 'puffTop') {
      return renderAiGarmentOverlay('assets/ai-top-puff.png?v=2.1.0', s.c1, s.c2);
    }
    if (s.type === 'halter') {
      return renderAiGarmentOverlay('assets/ai-top-halter.png?v=2.1.0', s.c1, s.c2);
    }
    if (s.type === 'offShoulder') {
      return renderAiGarmentOverlay('assets/ai-top-offshoulder.png?v=2.5.1', s.c1, s.c2);
    }
    if (s.type === 'vneckTop') {
      return renderAiGarmentOverlay('assets/ai-top-vneck.png?v=2.1.0', s.c1, s.c2);
    }
    return renderAiGarmentOverlay('assets/ai-top-camisole.png?v=2.1.0', s.c1, s.c2);
  }

  // -------------------- AI-GENERATED PRINCESS DRESS BODICES --------------------
  function renderDressTop(s) {
    const baseAi = renderAiGarmentOverlay('assets/ai-dress-top.png?v=2.0.0', s.c1, s.c2, {
      sparkleCoords: { stars: [[200, 175, 3.6]], dots: [[180, 168, 1.1], [220, 168, 1.1]] }
    });
    return baseAi;
  }

  // -------------------- BOTTOMS (ALL AI HAUTE COUTURE: SKINNY, PALAZZO, FLARED, MINI, PENCIL, MIDI TULLE!) --------------------
  function renderBottom(s) {
    if (s.type === 'palazzo') {
      return renderAiGarmentOverlay('assets/ai-pants-palazzo.png?v=2.1.0', s.c1, s.c2);
    }
    if (s.type === 'flared') {
      return renderAiGarmentOverlay('assets/ai-pants-flared.png?v=2.4.0', s.c1, s.c2, {
        sparkleCoords: { stars: [[168, 520, 2.8], [232, 520, 2.8]], dots: [[174, 294, 1.1], [226, 294, 1.1]] }
      });
    }
    if (s.type === 'skinny') {
      return renderAiGarmentOverlay('assets/ai-pants-skinny.png?v=2.1.0', s.c1, s.c2);
    }
    if (s.type === 'mini') {
      return renderAiGarmentOverlay('assets/ai-skirt-mini.png?v=2.1.0', s.c1, s.c2);
    }
    if (s.type === 'pencil') {
      return renderAiGarmentOverlay('assets/ai-skirt-pencil.png?v=2.1.0', s.c1, s.c2);
    }
    return renderAiGarmentOverlay('assets/ai-skirt-midi.png?v=2.13.0', s.c1, s.c2, {
      sparkleCoords: { stars: [[154, 386, 3.0], [248, 396, 3.0]], dots: [[200, 344, 1.2]] }
    });
  }

  // -------------------- AI-GENERATED ROYAL BALLGOWN SKIRTS & FULL DRESSES --------------------
  function renderDressBottom(s) {
    const sparkles = s.shimmer
      ? {
          stars: [[146, 342, 4.2], [254, 358, 4.2], [200, 448, 3.8], [122, 514, 3.4], [278, 518, 3.4]],
          dots: [[166, 398, 1.4], [236, 412, 1.4], [182, 488, 1.3], [220, 502, 1.3]]
        }
      : { stars: [[164, 410, 3.2], [238, 424, 3.2]], dots: [[200, 486, 1.2]] };
    return renderAiGarmentOverlay('assets/ai-dress-bottom.png?v=2.13.0', s.c1, s.c2, { sparkleCoords: sparkles });
  }

  function renderFullDress(s) {
    const outC = darken(s.c2, 0.44);
    const pearl = lighten(s.c1, 0.62);

    if (s.type === 'cocktailMini') {
      const sp = s.sparkle ? {
        stars: [[168, 294, 3.8], [232, 306, 3.8], [198, 336, 3.4]],
        dots: [[182, 276, 1.2], [218, 286, 1.2]]
      } : null;
      return renderAiGarmentOverlay('assets/ai-cocktail.png?v=2.0.0', s.c1, s.c2, { sparkleCoords: sp });
    }

    if (s.type === 'grandPrizeGown') {
      if (activeOpCollector) {
        activeOpCollector.push({
          kind: 'custom',
          fn: (ctx) => {
            ctx.save();
            const grd = ctx.createRadialGradient(200, 400, 8, 200, 400, 185);
            grd.addColorStop(0, 'rgba(255,243,184,0.34)');
            grd.addColorStop(1, 'rgba(255,153,220,0)');
            ctx.fillStyle = grd;
            ctx.beginPath();
            ctx.ellipse(200, 400, 158, 190, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        });
      }
      const gHalo = uid('gph');
      const halo = activeOpCollector ? '' : `<defs><radialGradient id="${gHalo}" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fff3b8" stop-opacity="0.34"/><stop offset="100%" stop-color="#ff99dc" stop-opacity="0"/></radialGradient></defs><ellipse cx="200" cy="400" rx="158" ry="190" fill="url(#${gHalo})"/>`;
      return halo + renderAiGarmentOverlay('assets/ai-ballgown.png?v=2.13.0', s.c1, s.c2, {
        sparkleCoords: {
          stars: [[138, 362, 6.0], [262, 382, 6.0], [200, 452, 6.8], [116, 522, 4.4], [284, 524, 4.4]],
          dots: [[170, 314, 1.7], [230, 326, 1.7], [156, 442, 1.6], [244, 456, 1.6], [200, 530, 1.7]]
        }
      });
    }

    if (s.type === 'mermaidGown') {
      const sp = s.sparkle ? {
        stars: [[200, 232, 4.0], [168, 360, 3.8], [219, 392, 3.4]],
        dots: [[180, 174, 1.1], [220, 174, 1.1]]
      } : { stars: [[200, 232, 3.2]], dots: [[221, 386, 1.1]] };
      return renderAiGarmentOverlay('assets/ai-mermaid.png?v=2.0.0', s.c1, s.c2, { sparkleCoords: sp });
    }

    if (s.type === 'jasmineSet') {
      const base = renderAiGarmentOverlay('assets/ai-jasmine-set.png?v=2.4.0', s.c1, s.c2, {
        sparkleCoords: { stars: [[200, 177, 3.8], [173, 382, 3.0], [227, 396, 3.0]], dots: [[200, 255, 1.3]] }
      });
      if (activeOpCollector) {
        const gemFill = lighten(s.trim, 0.25), gemStroke = darken(s.trim, 0.45), trimIn = lighten(s.trim || '#f0c766', 0.45);
        activeOpCollector.push({
          kind: 'custom',
          fn: (ctx) => {
            ctx.save();
            ctx.beginPath(); ctx.arc(200, 179, 5.2, 0, Math.PI * 2);
            ctx.fillStyle = gemFill; ctx.fill();
            ctx.strokeStyle = gemStroke; ctx.lineWidth = 1.1; ctx.stroke();
            ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(162, 250); ctx.quadraticCurveTo(200, 261, 238, 250);
            ctx.strokeStyle = gemStroke; ctx.lineWidth = 3.2; ctx.stroke();
            ctx.strokeStyle = trimIn; ctx.lineWidth = 2.0; ctx.stroke();
            ctx.restore();
          }
        });
        return '';
      }
      return base + `
        <circle cx="200" cy="179" r="5.2" fill="${lighten(s.trim, 0.25)}" stroke="${darken(s.trim, 0.45)}" stroke-width="1.1"/>
        ${filigree('M162,250 Q200,261 238,250', s.trim, 2.0)}`;
    }

    if (s.type === 'snowGown') {
      if (activeOpCollector) {
        activeOpCollector.push({
          kind: 'custom',
          fn: (ctx) => {
            ctx.save();
            ctx.fillStyle = '#fffdf8'; ctx.strokeStyle = '#c9b4a0'; ctx.lineWidth = 1.35;
            ctx.beginPath(); ctx.moveTo(174, 142); ctx.quadraticCurveTo(156, 122, 179, 119); ctx.lineTo(193, 145); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(226, 142); ctx.quadraticCurveTo(244, 122, 221, 119); ctx.lineTo(207, 145); ctx.fill(); ctx.stroke();
            ctx.restore();
          }
        });
      }
      const collar = activeOpCollector ? '' : `<g>
        <path d="M174,142 Q156,122 179,119 L193,145 M226,142 Q244,122 221,119 L207,145" fill="#fffdf8" stroke="#c9b4a0" stroke-width="1.35"/>
      </g>`;
      const skirtAi = renderAiGarmentOverlay('assets/ai-dress-bottom.png?v=2.13.0', lighten(s.c2, 0.14), darken(s.c2, 0.20), {
        sparkleCoords: { stars: [[154, 392, 3.8], [248, 412, 3.8]], dots: [[200, 488, 1.3]] }
      });
      const bodiceAi = renderAiGarmentOverlay('assets/ai-top-puff.png?v=2.1.0', lighten(s.c1, 0.24), s.c1);
      if (activeOpCollector) {
        activeOpCollector.push({
          kind: 'custom',
          fn: (ctx) => {
            ctx.save();
            ctx.strokeStyle = s.trim; ctx.lineWidth = 3.2; ctx.lineCap = 'round'; ctx.globalAlpha = 0.92;
            ctx.beginPath();
            ctx.moveTo(146, 154); ctx.lineTo(144, 174);
            ctx.moveTo(153, 154); ctx.lineTo(151, 174);
            ctx.moveTo(247, 154); ctx.lineTo(249, 174);
            ctx.moveTo(254, 154); ctx.lineTo(256, 174);
            ctx.stroke();
            ctx.restore();
          }
        });
        return '';
      }
      const slashes = `<path d="M146,154 L144,174 M153,154 L151,174 M247,154 L249,174 M254,154 L256,174" stroke="${s.trim}" stroke-width="3.2" stroke-linecap="round" opacity="0.92"/>`;
      return collar + skirtAi + bodiceAi + slashes;
    }

    if (activeOpCollector && s.halo) {
      activeOpCollector.push({
        kind: 'custom',
        fn: (ctx) => {
          ctx.save();
          const grd = ctx.createRadialGradient(200, 360, 20, 200, 360, 195);
          grd.addColorStop(0, 'rgba(232,244,255,0.22)');
          grd.addColorStop(1, 'rgba(232,244,255,0)');
          ctx.fillStyle = grd;
          ctx.beginPath(); ctx.ellipse(200, 360, 146, 205, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
      });
    }
    const halo = (!activeOpCollector && s.halo) ? `<ellipse cx="200" cy="360" rx="146" ry="205" fill="#e8f4ff" opacity="0.16"/>` : '';
    const sp = s.sparkle ? {
      stars: [[146, 342, 4.2], [254, 358, 4.2], [200, 448, 3.8], [122, 514, 3.4], [278, 518, 3.4]],
      dots: [[166, 398, 1.4], [236, 412, 1.4], [182, 488, 1.3], [220, 502, 1.3]]
    } : null;
    return halo + renderAiGarmentOverlay('assets/ai-ballgown.png?v=2.13.0', s.c1, s.c2, { sparkleCoords: sp });
  }

  // -------------------- AI HAUTE COUTURE JACKETS, BOLEROS, FUR COATS & ROYAL CAPES --------------------
  function renderRoyalCapeBack(s) {
    const base = renderAiGarmentOverlay('assets/ai-royal-cape-back.png?v=2.1.0', s.c1, s.c2);
    if (activeOpCollector) {
      activeOpCollector.push({
        kind: 'custom',
        fn: (ctx) => {
          ctx.save();
          ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(64, 564); ctx.quadraticCurveTo(200, 584, 336, 564);
          ctx.strokeStyle = s.trim; ctx.lineWidth = 11; ctx.stroke();
          ctx.beginPath(); ctx.moveTo(68, 564); ctx.quadraticCurveTo(200, 583, 332, 564);
          ctx.setLineDash([2, 16]); ctx.strokeStyle = 'rgba(44,29,46,0.62)'; ctx.lineWidth = 2.6; ctx.stroke();
          ctx.setLineDash([]);
          ctx.beginPath(); ctx.moveTo(68, 556); ctx.quadraticCurveTo(200, 575, 332, 556);
          ctx.strokeStyle = '#f0c766'; ctx.lineWidth = 1.6; ctx.stroke();
          ctx.restore();
        }
      });
      return '';
    }
    return base + `
      <g>
        <path d="M64,564 Q200,584 336,564" stroke="${s.trim}" stroke-width="11" fill="none" stroke-linecap="round"/>
        <path d="M68,564 Q200,583 332,564" stroke="#2c1d2e" stroke-width="2.6" stroke-dasharray="2 16" stroke-linecap="round" fill="none" opacity="0.62"/>
        ${filigree('M68,556 Q200,575 332,556', '#f0c766', 1.5)}
      </g>`;
  }

  function renderJacket(s) {
    if (s.type === 'royalCape') {
      const trimLight = s.trim || '#fff7e8';
      const base = renderAiGarmentOverlay('assets/ai-royal-cape-front.png?v=2.1.0', trimLight, darken(trimLight, 0.22));
      if (activeOpCollector) {
        activeOpCollector.push({
          kind: 'custom',
          fn: (ctx) => {
            ctx.save();
            ctx.beginPath(); ctx.arc(200, 158, 6.8, 0, Math.PI * 2);
            ctx.fillStyle = '#ffe48c'; ctx.fill(); ctx.strokeStyle = '#8a5410'; ctx.lineWidth = 1.4; ctx.stroke();
            ctx.beginPath(); ctx.arc(200, 158, 3.4, 0, Math.PI * 2);
            ctx.fillStyle = s.c1; ctx.fill(); ctx.strokeStyle = '#fff4cc'; ctx.lineWidth = 0.9; ctx.stroke();
            ctx.restore();
            drawCanvasSparkles(ctx, { stars: [[200, 156, 3.2]], dots: [] });
          }
        });
        return '';
      }
      return base + `
        <g>
          <circle cx="200" cy="158" r="6.8" fill="#ffe48c" stroke="#8a5410" stroke-width="1.4"/>
          <circle cx="200" cy="158" r="3.4" fill="${s.c1}" stroke="#fff4cc" stroke-width="0.9"/>
          ${fairySparkles([[200, 156, 3.2]], [])}
        </g>`;
    }

    if (s.type === 'bolero') {
      return renderAiGarmentOverlay('assets/ai-bolero.png?v=2.5.1', s.c1, s.c2);
    }

    if (s.type === 'furCoat') {
      return renderAiGarmentOverlay('assets/ai-fur-coat.png?v=2.0.0', s.c1, s.c2);
    }

    if (s.type === 'moto') {
      return renderAiGarmentOverlay('assets/ai-moto.png?v=2.0.0', s.c1, s.c2);
    }

    // AI-GENERATED TAILORED COUTURE BLAZER!
    return renderAiGarmentOverlay('assets/ai-blazer.png?v=2.0.0', s.c1, s.c2);
  }

  // -------------------- HIGH-RES AI HAUTE COUTURE OPERA GLOVES, QUILTED HANDBAGS & BRACELETS/RINGS --------------------
  function renderHandAcc(s) {
    if (s.type === 'operaGloves') {
      const gloveAsset = s.lace ? 'assets/ai-gloves-lace.png?v=2.4.5' : 'assets/ai-gloves-satin.png?v=2.4.5';
      const trimCol = s.trim || '#ffe8a8';
      return `<g>
        ${renderAiGarmentOverlay(gloveAsset, s.c1, s.c2 || darken(s.c1, 0.24), { shadow: true })}
        ${renderAiGarmentOverlay('assets/ai-gloves-trim.png?v=2.4.5', trimCol, darken(trimCol, 0.30), { shadow: false })}
      </g>`;
    }

    if (s.type === 'clutch') {
      const trimCol = s.trim || '#f0c766';
      return `<g>
        ${renderAiGarmentOverlay('assets/ai-bag-clutch-body.png?v=2.4.5', s.c1, s.c2 || darken(s.c1, 0.26), { shadow: true })}
        ${renderAiGarmentOverlay('assets/ai-bag-clutch-trim.png?v=2.4.5', trimCol, darken(trimCol, 0.32), {
          shadow: false,
          sparkleCoords: { stars: [[122, 350, 3.0]], dots: [[111, 330, 0.9], [133, 330, 0.9]] }
        })}
      </g>`;
    }

    // Layered Pavé Diamond Tennis Bracelets, Bangles & Solitaire Rings
    return renderAiGarmentOverlay('assets/ai-handacc-bracelets.png?v=2.4.5', s.c1, s.c2 || darken(s.c1, 0.32), {
      shadow: true,
      sparkleCoords: { stars: [[129.2, 289.5, 2.8], [270.8, 289.5, 2.8]], dots: [[120.5, 318.2, 1.0], [279.5, 318.2, 1.0]] }
    });
  }

  // -------------------- HIGH-RES AI HAUTE COUTURE STILETTO PUMPS, STRAPPY SANDALS & SILK BOW STILETTOS (v2.7.0!) --------------------
  function renderShoes(s) {
    const trimCol = s.trim || '#ffe8a8';
    const spCoords = s.sparkle
      ? { stars: [[184.2, 569.5, 3.0], [215.8, 569.5, 3.0]], dots: [[179, 576, 0.9], [221, 576, 0.9]] }
      : null;

    if (s.type === 'tallBoots') {
      const bootSp = s.sparkle
        ? { stars: [[179.5, 378, 3.0], [220.5, 378, 3.0], [184.2, 541, 2.6], [215.8, 541, 2.6]], dots: [] }
        : null;
      return `<g>
        ${renderAiGarmentOverlay('assets/ai-shoes-heels-sole.png?v=2.7.0', '#9e1b38', '#2a0a14', { shadow: false })}
        ${renderAiGarmentOverlay('assets/ai-shoes-boots-tall-body.png?v=2.13.0', s.c1, s.c2 || darken(s.c1, 0.28), { shadow: true })}
        ${renderAiGarmentOverlay('assets/ai-shoes-boots-tall-trim.png?v=2.13.0', trimCol, darken(trimCol, 0.30), {
          shadow: false,
          sparkleCoords: bootSp
        })}
      </g>`;
    }

    if (s.type === 'ankleBoots') {
      const bootSp = s.sparkle
        ? { stars: [[180.5, 485, 2.8], [219.5, 485, 2.8], [184.2, 540, 2.4], [215.8, 540, 2.4]], dots: [] }
        : null;
      return `<g>
        ${renderAiGarmentOverlay('assets/ai-shoes-heels-sole.png?v=2.7.0', '#9e1b38', '#2a0a14', { shadow: false })}
        ${renderAiGarmentOverlay('assets/ai-shoes-boots-ankle-body.png?v=2.13.0', s.c1, s.c2 || darken(s.c1, 0.28), { shadow: true })}
        ${renderAiGarmentOverlay('assets/ai-shoes-boots-ankle-trim.png?v=2.13.0', trimCol, darken(trimCol, 0.30), {
          shadow: false,
          sparkleCoords: bootSp
        })}
      </g>`;
    }

    if (s.type === 'strappy') {
      return `<g>
        ${renderAiGarmentOverlay('assets/ai-shoes-strappy-body.png?v=2.7.0', s.c1, s.c2 || darken(s.c1, 0.28), { shadow: true })}
        ${renderAiGarmentOverlay('assets/ai-shoes-strappy-trim.png?v=2.7.0', trimCol, darken(trimCol, 0.30), {
          shadow: false,
          sparkleCoords: spCoords
        })}
      </g>`;
    }

    if (s.type === 'bowHeels') {
      return `<g>
        ${renderAiGarmentOverlay('assets/ai-shoes-heels-sole.png?v=2.7.0', '#9e1b38', '#2a0a14', { shadow: false })}
        ${renderAiGarmentOverlay('assets/ai-shoes-bow-body.png?v=2.7.0', s.c1, s.c2 || darken(s.c1, 0.26), { shadow: true })}
        ${renderAiGarmentOverlay('assets/ai-shoes-bow-trim.png?v=2.7.0', trimCol, darken(trimCol, 0.28), {
          shadow: false,
          sparkleCoords: spCoords
        })}
      </g>`;
    }

    return `<g>
      ${renderAiGarmentOverlay('assets/ai-shoes-heels-sole.png?v=2.7.0', '#9e1b38', '#2a0a14', { shadow: false })}
      ${renderAiGarmentOverlay('assets/ai-shoes-heels-body.png?v=2.7.0', s.c1, s.c2 || darken(s.c1, 0.26), { shadow: true })}
      ${renderAiGarmentOverlay('assets/ai-shoes-heels-trim.png?v=2.7.0', trimCol, darken(trimCol, 0.28), {
        shadow: false,
        sparkleCoords: spCoords
      })}
    </g>`;
  }

  // -------------------- HIGH-RES AI HAUTE JOAILLERIE: NECKLACES, EARRINGS, GLASSES & HAIR ACC (v2.7.0!) --------------------
  function renderNecklace(s) {
    const gemC1 = s.gem ? lighten(s.gem, 0.20) : '#ffffff';
    const gemC2 = s.gem ? darken(s.gem, 0.24) : '#b8d8f0';
    if (s.type === 'royalCollar') {
      return `<g>
        ${renderAiGarmentOverlay('assets/ai-necklace-collar-metal.png?v=2.7.0', s.c1, darken(s.c1, 0.30), { shadow: true })}
        ${renderAiGarmentOverlay('assets/ai-necklace-collar-gem.png?v=2.7.0', gemC1, gemC2, {
          shadow: false,
          sparkleCoords: { stars: [[200, 145.8, 3.2], [194.2, 143.6, 2.0], [205.8, 143.6, 2.0]], dots: [] }
        })}
      </g>`;
    }
    if (s.type === 'layeredChain') {
      return `<g>
        ${renderAiGarmentOverlay('assets/ai-necklace-layered-metal.png?v=2.7.0', s.c1, darken(s.c1, 0.30), { shadow: true })}
        ${renderAiGarmentOverlay('assets/ai-necklace-layered-gem.png?v=2.7.0', gemC1, gemC2, {
          shadow: false,
          sparkleCoords: { stars: [[200, 138.2, 2.4], [200, 145.6, 2.8]], dots: [] }
        })}
      </g>`;
    }
    if (s.type === 'butterfly') {
      return `<g>
        ${renderAiGarmentOverlay('assets/ai-necklace-butterfly-metal.png?v=2.7.0', s.c1, darken(s.c1, 0.30), { shadow: true })}
        ${renderAiGarmentOverlay('assets/ai-necklace-butterfly-gem.png?v=2.7.0', gemC1, gemC2, {
          shadow: false,
          sparkleCoords: { stars: [[200, 141.6, 2.8]], dots: [[197, 139.8, 0.8], [203, 139.8, 0.8]] }
        })}
      </g>`;
    }
    if (s.type === 'choker') {
      return `<g>
        ${renderAiGarmentOverlay('assets/ai-necklace-choker-band.png?v=2.4.5', s.c1, darken(s.c1, 0.28), { shadow: true })}
        ${renderAiGarmentOverlay('assets/ai-necklace-choker-gem.png?v=2.4.5', gemC1, gemC2, {
          shadow: false,
          sparkleCoords: { stars: [[200, 140.5, 3.2]], dots: [[192, 133, 0.85], [208, 133, 0.85]] }
        })}
        ${s.royalDrop ? renderAiGarmentOverlay('assets/ai-necklace-choker-drop.png?v=2.4.5', gemC1, gemC2, { shadow: false }) : ''}
      </g>`;
    }
    if (s.type === 'pearls') {
      return renderAiGarmentOverlay('assets/ai-necklace-pearls.png?v=2.4.5', s.c1, darken(s.c1, 0.18), {
        shadow: true,
        sparkleCoords: { stars: [[200, 140.0, 2.4]], dots: [] }
      });
    }
    return `<g>
      ${renderAiGarmentOverlay('assets/ai-necklace-pendant-chain.png?v=2.4.5', s.c1, darken(s.c1, 0.30), { shadow: true })}
      ${renderAiGarmentOverlay('assets/ai-necklace-pendant-gem.png?v=2.4.5', gemC1, gemC2, {
        shadow: false,
        sparkleCoords: { stars: [[200, 146.2, 3.0]], dots: [[195, 142, 0.8], [205, 142, 0.8]] }
      })}
    </g>`;
  }

  function renderEarrings(s) {
    const gemC1 = s.gem ? lighten(s.gem, 0.22) : '#ffffff';
    const gemC2 = s.gem ? darken(s.gem, 0.24) : '#a8d8f8';
    if (s.type === 'chandelier') {
      return `<g>
        ${renderAiGarmentOverlay('assets/ai-earrings-chandelier-metal.png?v=2.7.0', s.c1, darken(s.c1, 0.30), { shadow: true })}
        ${renderAiGarmentOverlay('assets/ai-earrings-chandelier-gem.png?v=2.7.0', gemC1, gemC2, {
          shadow: false,
          sparkleCoords: { stars: [[175.8, 106.5, 2.4], [224.2, 106.5, 2.4]], dots: [] }
        })}
      </g>`;
    }
    if (s.type === 'hearts') {
      return `<g>
        ${renderAiGarmentOverlay('assets/ai-earrings-hearts-metal.png?v=2.7.0', s.c1, darken(s.c1, 0.30), { shadow: true })}
        ${renderAiGarmentOverlay('assets/ai-earrings-hearts-gem.png?v=2.7.0', gemC1, gemC2, {
          shadow: false,
          sparkleCoords: { stars: [[175.8, 102.6, 2.2], [224.2, 102.6, 2.2]], dots: [] }
        })}
      </g>`;
    }
    if (s.type === 'celestial') {
      return `<g>
        ${renderAiGarmentOverlay('assets/ai-earrings-celestial-metal.png?v=2.7.0', s.c1, darken(s.c1, 0.30), { shadow: true })}
        ${renderAiGarmentOverlay('assets/ai-earrings-celestial-gem.png?v=2.7.0', gemC1, gemC2, {
          shadow: false,
          sparkleCoords: { stars: [[176.4, 108.4, 2.3], [223.6, 108.4, 2.3]], dots: [] }
        })}
      </g>`;
    }
    if (s.type === 'hoops') {
      return renderAiGarmentOverlay('assets/ai-earrings-hoops.png?v=2.4.5', s.c1, darken(s.c1, 0.30), {
        shadow: true,
        sparkleCoords: { stars: [[176.2, 99.6, 2.0], [223.8, 99.6, 2.0]], dots: [] }
      });
    }
    if (s.type === 'pearls') {
      return renderAiGarmentOverlay('assets/ai-earrings-pearls.png?v=2.4.5', s.c1, darken(s.c1, 0.18), { shadow: true });
    }
    return `<g>
      ${renderAiGarmentOverlay('assets/ai-earrings-drop-metal.png?v=2.4.5', s.c1, darken(s.c1, 0.30), { shadow: true })}
      ${renderAiGarmentOverlay('assets/ai-earrings-drop-gem.png?v=2.4.5', gemC1, gemC2, {
        shadow: false,
        sparkleCoords: { stars: [[176.2, 99.0, 2.2], [223.8, 99.0, 2.2]], dots: [] }
      })}
    </g>`;
  }

  function renderGlasses(s) {
    let kind = 'diva';
    let ver = '2.4.5';
    if (s.type === 'heart') kind = 'heart';
    else if (s.type === 'catEye') kind = 'cateye';
    else if (s.type === 'aviator') { kind = 'aviator'; ver = '2.7.0'; }
    else if (s.type === 'roundGlam') { kind = 'round'; ver = '2.7.0'; }
    else if (s.type === 'butterflyFrame') { kind = 'butterfly'; ver = '2.7.0'; }
    return `<g>
      ${renderAiLensOverlay(`assets/ai-glasses-${kind}-lens.png?v=${ver}`, s.lens)}
      ${renderAiGarmentOverlay(`assets/ai-glasses-${kind}-frame.png?v=${ver}`, s.frame, darken(s.frame, 0.28), { shadow: true })}
    </g>`;
  }

  function renderHairAccBack(s) {
    if (s.type === 'veil') {
      const sp = s.sparkle
        ? { stars: [[154, 240, 3.0], [246, 240, 3.0], [140, 345, 2.8], [260, 345, 2.8], [200, 392, 3.2]], dots: [[172, 178, 1.1], [228, 178, 1.1]] }
        : null;
      return renderAiGarmentOverlay('assets/ai-hairacc-veil-back.png?v=2.13.0', s.c1, s.c2 || darken(s.c1, 0.24), {
        shadow: false,
        sparkleCoords: sp
      });
    }
    return '';
  }

  function renderHairAcc(s) {
    if (s.type === 'veil') {
      const combC1 = s.trim || s.c1 || '#fffdf8';
      const combC2 = s.trim ? darken(s.trim, 0.22) : (s.c2 || darken(combC1, 0.22));
      return renderAiGarmentOverlay('assets/ai-hairacc-veil-front.png?v=2.13.0', combC1, combC2, {
        shadow: true,
        sparkleCoords: { stars: [[200, 35.5, 3.0], [190, 41.2, 2.0], [210, 41.2, 2.0]], dots: [] }
      });
    }
    if (s.type === 'pearlHeadband') {
      const pearlC1 = s.trim || '#fffaf5';
      return `<g>
        ${renderAiGarmentOverlay('assets/ai-hairacc-headband-body.png?v=2.7.0', s.c1, s.c2 || darken(s.c1, 0.30), { shadow: true })}
        ${renderAiGarmentOverlay('assets/ai-hairacc-headband-pearls.png?v=2.7.0', pearlC1, darken(pearlC1, 0.16), {
          shadow: false,
          sparkleCoords: { stars: [[200, 41.2, 2.6]], dots: [] }
        })}
      </g>`;
    }
    if (s.type === 'beret') {
      const pinC1 = s.trim || '#fff2c2';
      return `<g>
        ${renderAiGarmentOverlay('assets/ai-hairacc-beret-body.png?v=2.7.0', s.c1, s.c2 || darken(s.c1, 0.30), { shadow: true })}
        ${renderAiGarmentOverlay('assets/ai-hairacc-beret-pin.png?v=2.7.0', pinC1, darken(pinC1, 0.26), {
          shadow: false,
          sparkleCoords: { stars: [[211.6, 48.2, 2.5]], dots: [] }
        })}
      </g>`;
    }
    if (s.type === 'haloCrown') {
      const gemC1 = s.gem ? lighten(s.gem, 0.22) : '#b5f0ff';
      const gemC2 = s.gem ? darken(s.gem, 0.24) : '#3888e0';
      return `<g>
        ${renderAiGarmentOverlay('assets/ai-hairacc-halo-metal.png?v=2.7.0', s.c1, s.c2 || darken(s.c1, 0.30), { shadow: true })}
        ${renderAiGarmentOverlay('assets/ai-hairacc-halo-gems.png?v=2.7.0', gemC1, gemC2, {
          shadow: false,
          sparkleCoords: { stars: [[200, 23.0, 3.2], [200, 41.4, 2.8], [190.5, 42.8, 2.0], [209.5, 42.8, 2.0]], dots: [] }
        })}
      </g>`;
    }
    if (s.type === 'tiara' || s.type === 'royalCrown') {
      const kind = s.type === 'royalCrown' ? 'crown' : 'tiara';
      const gemC1 = s.gem ? lighten(s.gem, 0.22) : '#9ce8ff';
      const gemC2 = s.gem ? darken(s.gem, 0.24) : '#2e68c4';
      const peakY = s.type === 'royalCrown' ? 29.5 : 34.0;
      return `<g>
        ${renderAiGarmentOverlay(`assets/ai-hairacc-${kind}-metal.png?v=2.5.0`, s.c1, s.c2 || darken(s.c1, 0.32), { shadow: true })}
        ${renderAiGarmentOverlay(`assets/ai-hairacc-${kind}-gems.png?v=2.5.0`, gemC1, gemC2, {
          shadow: false,
          sparkleCoords: { stars: [[200, peakY + 2, 3.4], [189.0, peakY + 7, 2.2], [211.0, peakY + 7, 2.2]], dots: [] }
        })}
      </g>`;
    }
    if (s.type === 'bow') {
      return renderAiGarmentOverlay('assets/ai-hairacc-bow.png?v=2.5.0', s.c1, s.c2 || darken(s.c1, 0.28), { shadow: true });
    }
    if (s.type === 'flowers') {
      return `<g>
        ${renderAiGarmentOverlay('assets/ai-hairacc-flowers-leaves.png?v=2.5.0', '#52b872', '#1c5c34', { shadow: true })}
        ${renderAiGarmentOverlay('assets/ai-hairacc-flowers-petals.png?v=2.5.0', s.c1, darken(s.c1, 0.26), {
          shadow: false,
          sparkleCoords: { stars: [[200, 41.0, 2.5]], dots: [[189, 43.5, 0.9], [211, 43.5, 0.9]] }
        })}
      </g>`;
    }
    return renderAiGarmentOverlay('assets/ai-hairacc-stars.png?v=2.5.0', s.c1, darken(s.c1, 0.28), {
      shadow: true,
      sparkleCoords: { stars: [[181.8, 50.8, 2.9], [218.2, 50.8, 2.9]], dots: [] }
    });
  }

  const THUMB_VIEW_BOXES = {
    hair: [124, 12, 152, 246],
    hairAcc: [164, 16, 72, 48],
    glasses: [169, 68, 62, 26],
    earrings: [166, 88, 68, 28],
    necklace: [176, 122, 48, 42],
    top: [132, 114, 136, 148],
    dressTop: [132, 136, 136, 122],
    jacket: [112, 118, 176, 202],
    bottom: [105, 220, 190, 340],
    dressBottom: [12, 220, 376, 372],
    fullDress: [12, 128, 376, 466],
    lingerie: [140, 135, 120, 235],
    gloves: [108, 202, 184, 146],
    bag: [84, 290, 78, 90],
    handAcc: [112, 272, 176, 58],
    shoes: [166, 534, 68, 58],
    wings: [10, 68, 380, 272]
  };

  function getThumbViewBox(item) {
    if (item && item.style) {
      if (item.slot === 'shoes' && item.style.type === 'tallBoots') return [134, 366, 132, 224];
      if (item.slot === 'shoes' && item.style.type === 'ankleBoots') return [148, 464, 104, 126];
      if (item.slot === 'hairAcc' && item.style.type === 'veil') return [92, 26, 216, 396];
    }
    return THUMB_VIEW_BOXES[item.slot] || [0, 0, 400, 600];
  }

  function collectOpsForEquipped(equipped, itemVariants, includeBase) {
    const ops = [];
    const prev = activeOpCollector;
    activeOpCollector = ops;
    try {
      renderBackLayer(equipped || {}, itemVariants || {});
      if (includeBase) {
        const baseImg = (equipped && equipped.lingerie)
          ? 'assets/doll-base-lingerie.png?v=2.12.3'
          : 'assets/doll-base.png?v=2.12.3';
        ops.push({ kind: 'raw', imgPath: baseImg, x: 0, y: 0, w: 400, h: 600, opacity: 1 });
      }
      renderFrontLayer(equipped || {}, itemVariants || {});
    } finally {
      activeOpCollector = prev;
    }
    return ops;
  }

  function drawOpsToCtx(ctx, ops, sx, sy, ox, oy) {
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.translate(ox, oy);
    ctx.scale(sx, sy);
    for (let i = 0; i < ops.length; i++) {
      const op = ops[i];
      if (op.kind === 'raw') {
        const img = rawImgReady.get(op.imgPath);
        if (!img) continue;
        if (op.opacity < 1) { ctx.save(); ctx.globalAlpha = op.opacity; ctx.drawImage(img, op.x, op.y, op.w, op.h); ctx.restore(); }
        else ctx.drawImage(img, op.x, op.y, op.w, op.h);
      } else if (op.kind === 'tinted') {
        const entry = getOrTintCanvas(op.imgPath, op.stops, op.tintKey);
        if (entry && entry.cv) {
          const rx = op.rect ? op.rect.x : entry.sx;
          const ry = op.rect ? op.rect.y : entry.sy;
          const rw = op.rect ? op.rect.w : entry.sw;
          const rh = op.rect ? op.rect.h : entry.sh;
          if (op.opacity < 1) { ctx.save(); ctx.globalAlpha = op.opacity; ctx.drawImage(entry.cv, rx, ry, rw, rh); ctx.restore(); }
          else ctx.drawImage(entry.cv, rx, ry, rw, rh);
        }
        if (op.sparkles) drawCanvasSparkles(ctx, op.sparkles);
      } else if (op.kind === 'custom' && op.fn) {
        op.fn(ctx);
      }
    }
    ctx.restore();
  }

  // Szybkie HiDPI Retina rysowanie pełnej lalki na <canvas> (0 filtrów SVG, ciasne ramki warstw, < 1 ms z cache!)
  function paintStageCanvas(canvas, equipped, itemVariants) {
    if (!canvas) return;
    const t0 = performance.now();
    const ops = collectOpsForEquipped(equipped, itemVariants, true);
    const seq = (canvas.__paintSeq || 0) + 1;
    canvas.__paintSeq = seq;

    const cw = canvas.width;
    const ch = canvas.height;
    const sx = cw / 400;
    const sy = ch / 600;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const missing = [];
    for (let i = 0; i < ops.length; i++) {
      const op = ops[i];
      if ((op.kind === 'raw' || op.kind === 'tinted') && !rawImgReady.has(op.imgPath)) {
        missing.push(op.imgPath);
      }
    }

    const recordStage = (startTs) => {
      const dt = performance.now() - startTs;
      perfStats.stagePaints += 1;
      perfStats.lastStageMs = Number(dt.toFixed(2));
      perfStats.totalStageMs += dt;
      if (dt > perfStats.maxStageMs) perfStats.maxStageMs = Number(dt.toFixed(2));
      canvas.dataset.perf = `paints=${perfStats.stagePaints} last=${perfStats.lastStageMs}ms avg=${(perfStats.totalStageMs / perfStats.stagePaints).toFixed(2)}ms max=${perfStats.maxStageMs}ms cache=${tintedCache.size}(${(tintedCacheBytes / 1048576).toFixed(2)}MB) thumbs=${thumbBitmapCache.size}(max=${perfStats.maxThumbMs}ms)`;
    };

    if (missing.length === 0) {
      ctx.clearRect(0, 0, cw, ch);
      drawOpsToCtx(ctx, ops, sx, sy, 0, 0);
      recordStage(t0);
      return;
    }

    if (rawImgReady.has('assets/doll-base.png?v=2.12.3') || rawImgReady.has('assets/doll-base-lingerie.png?v=2.12.3')) {
      ctx.clearRect(0, 0, cw, ch);
      drawOpsToCtx(ctx, ops, sx, sy, 0, 0);
    }

    const uniq = Array.from(new Set(missing));
    Promise.all(uniq.map(loadRawImage)).then(() => {
      if (canvas.__paintSeq !== seq || !canvas.isConnected) return;
      const tAsync = performance.now();
      ctx.clearRect(0, 0, cw, ch);
      drawOpsToCtx(ctx, ops, sx, sy, 0, 0);
      recordStage(tAsync);
    });
  }

  // Koloruje miniaturę BEZPOŚREDNIO w docelowym rozmiarze 280×224 (17× mniej pikseli niż 848×1264!)
  // przy zachowaniu pełnej ostrości źródła 848×1264 — zero lagów w Garderobie i zero thrashingu cache sceny!
  function buildThumbBitmap(ops, scale, ox, oy, cw, ch) {
    if (!thumbScratchCv || thumbScratchCv.width !== cw || thumbScratchCv.height !== ch) {
      thumbScratchCv = document.createElement('canvas');
      thumbScratchCv.width = cw;
      thumbScratchCv.height = ch;
      thumbScratchCtx = thumbScratchCv.getContext('2d', { willReadFrequently: true });
    }
    const out = document.createElement('canvas');
    out.width = cw;
    out.height = ch;
    const octx = out.getContext('2d');
    if (!octx || !thumbScratchCtx) return null;
    octx.imageSmoothingEnabled = true;
    octx.imageSmoothingQuality = 'high';

    for (let i = 0; i < ops.length; i++) {
      const op = ops[i];
      if (op.kind === 'raw') {
        const img = rawImgReady.get(op.imgPath);
        if (!img) continue;
        octx.save();
        octx.translate(ox, oy);
        octx.scale(scale, scale);
        if (op.opacity < 1) octx.globalAlpha = op.opacity;
        octx.drawImage(img, op.x, op.y, op.w, op.h);
        octx.restore();
      } else if (op.kind === 'tinted') {
        // Jeśli warstwa jest już gotowa na scenie w tintedCache, użyj jej natychmiast bez ponownego LUT!
        const stageHit = tintedCache.get(op.tintKey);
        if (stageHit && stageHit.cv) {
          octx.save();
          octx.translate(ox, oy);
          octx.scale(scale, scale);
          if (op.opacity < 1) octx.globalAlpha = op.opacity;
          const rx = op.rect ? op.rect.x : stageHit.sx;
          const ry = op.rect ? op.rect.y : stageHit.sy;
          const rw = op.rect ? op.rect.w : stageHit.sw;
          const rh = op.rect ? op.rect.h : stageHit.sh;
          octx.drawImage(stageHit.cv, rx, ry, rw, rh);
          octx.restore();
        } else {
          const img = rawImgReady.get(op.imgPath);
          if (img && img.naturalWidth && img.naturalHeight) {
            thumbScratchCtx.clearRect(0, 0, cw, ch);
            thumbScratchCtx.save();
            thumbScratchCtx.imageSmoothingEnabled = true;
            thumbScratchCtx.imageSmoothingQuality = 'high';
            thumbScratchCtx.translate(ox, oy);
            thumbScratchCtx.scale(scale, scale);
            if (op.rect) thumbScratchCtx.drawImage(img, op.rect.x, op.rect.y, op.rect.w, op.rect.h);
            else thumbScratchCtx.drawImage(img, 0, 0, 400, 600);
            thumbScratchCtx.restore();
            const imgData = thumbScratchCtx.getImageData(0, 0, cw, ch);
            const d = imgData.data;
            const { lutR, lutG, lutB } = buildStopLut(op.stops);
            for (let p = 0, len = d.length; p < len; p += 4) {
              if (d[p + 3] === 0) continue;
              d[p]     = lutR[d[p]];
              d[p + 1] = lutG[d[p + 1]];
              d[p + 2] = lutB[d[p + 2]];
            }
            thumbScratchCtx.putImageData(imgData, 0, 0);
            octx.save();
            if (op.opacity < 1) octx.globalAlpha = op.opacity;
            octx.drawImage(thumbScratchCv, 0, 0);
            octx.restore();
          }
        }
        if (op.sparkles) {
          octx.save();
          octx.translate(ox, oy);
          octx.scale(scale, scale);
          drawCanvasSparkles(octx, op.sparkles);
          octx.restore();
        }
      } else if (op.kind === 'custom' && op.fn) {
        octx.save();
        octx.translate(ox, oy);
        octx.scale(scale, scale);
        op.fn(octx);
        octx.restore();
      }
    }
    return out;
  }

  // Błyskawiczna HiDPI miniatura w Garderobie: trafienie w thumbBitmapCache = 0.04 ms, nowe generowanie w budżecie 5.5 ms/klatkę!
  function paintThumbCanvas(canvas, item, itemVariants) {
    if (!canvas || !item) return;
    const varId = (itemVariants && itemVariants[item.id]) || 'default';
    const cw = canvas.width;
    const ch = canvas.height;
    const cacheKey = `${item.id}|${varId}|${cw}x${ch}`;

    const seq = (canvas.__paintSeq || 0) + 1;
    canvas.__paintSeq = seq;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cached = thumbBitmapCache.get(cacheKey);
    if (cached) {
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(cached, 0, 0);
      return;
    }

    const eq = {};
    eq[item.slot] = item.id;
    const ops = collectOpsForEquipped(eq, itemVariants, false);
    const vb = getThumbViewBox(item);
    const [vx, vy, vw, vh] = vb;
    const scale = Math.min(cw / vw, ch / vh);
    const ox = (cw - vw * scale) * 0.5 - vx * scale;
    const oy = (ch - vh * scale) * 0.5 - vy * scale;

    const finalize = () => {
      if (canvas.__paintSeq !== seq || !canvas.isConnected) return;
      const t0 = performance.now();
      let bmp = thumbBitmapCache.get(cacheKey);
      if (!bmp) {
        bmp = buildThumbBitmap(ops, scale, ox, oy, cw, ch);
        if (bmp) {
          if (thumbBitmapCache.size >= THUMB_CACHE_MAX) {
            const oldestKey = thumbBitmapCache.keys().next().value;
            if (oldestKey !== undefined) {
              const oldCv = thumbBitmapCache.get(oldestKey);
              if (oldCv) { oldCv.width = 0; oldCv.height = 0; }
              thumbBitmapCache.delete(oldestKey);
            }
          }
          thumbBitmapCache.set(cacheKey, bmp);
        }
      }
      if (bmp && canvas.__paintSeq === seq && canvas.isConnected) {
        ctx.clearRect(0, 0, cw, ch);
        ctx.drawImage(bmp, 0, 0);
        const dt = performance.now() - t0;
        perfStats.thumbPaints += 1;
        perfStats.lastThumbMs = Number(dt.toFixed(2));
        if (dt > perfStats.maxThumbMs) perfStats.maxThumbMs = Number(dt.toFixed(2));
      }
    };

    const missing = [];
    for (let i = 0; i < ops.length; i++) {
      const op = ops[i];
      if ((op.kind === 'raw' || op.kind === 'tinted') && !rawImgReady.has(op.imgPath)) {
        missing.push(op.imgPath);
      }
    }

    if (missing.length === 0) {
      enqueueThumbJob(finalize);
      return;
    }

    const uniq = Array.from(new Set(missing));
    Promise.all(uniq.map(loadRawImage)).then(() => {
      if (canvas.__paintSeq !== seq || !canvas.isConnected) return;
      enqueueThumbJob(finalize);
    });
  }

  function getPerfStats() {
    return {
      stagePaints: perfStats.stagePaints,
      lastStageMs: perfStats.lastStageMs,
      avgStageMs: perfStats.stagePaints ? Number((perfStats.totalStageMs / perfStats.stagePaints).toFixed(2)) : 0,
      maxStageMs: perfStats.maxStageMs,
      thumbPaints: perfStats.thumbPaints,
      lastThumbMs: perfStats.lastThumbMs,
      maxThumbMs: perfStats.maxThumbMs,
      tintedCacheCount: tintedCache.size,
      thumbCacheCount: thumbBitmapCache.size,
      rawImgCount: rawImgReady.size,
      tintedCacheMB: Number((tintedCacheBytes / 1048576).toFixed(2))
    };
  }

  function renderThumbnail(item, itemVariants) {
    const varId = (itemVariants && itemVariants[item.id]) || 'default';
    const cacheKey = `${item.id}|${varId}`;
    const cached = thumbCache.get(cacheKey);
    if (cached) return cached;

    const vbArr = getThumbViewBox(item);
    const vb = vbArr.join(' ');
    const eq = {};
    eq[item.slot] = item.id;
    let html;
    renderingThumb = true;
    try {
      html = `<svg viewBox="${vb}" class="item-thumb-svg" xmlns="http://www.w3.org/2000/svg">${renderBackLayer(eq, itemVariants)}${renderFrontLayer(eq, itemVariants)}</svg>`;
    } finally {
      renderingThumb = false;
    }
    thumbCache.set(cacheKey, html);
    return html;
  }

  function buildDollCacheKey(equipped, itemVariants, light) {
    const eq = equipped || {};
    const vars = itemVariants || {};
    const keys = Object.keys(eq).sort();
    return (light ? 'L|' : 'F|') + keys.map(k => `${k}:${eq[k]}:${vars[eq[k]] || ''}`).join(';');
  }

  function getDollLayers(equipped, itemVariants, light = false) {
    const baseImg = (equipped && equipped.lingerie)
      ? 'assets/doll-base-lingerie.png?v=2.12.3'
      : 'assets/doll-base.png?v=2.12.3';
    let backHtml, frontHtml;
    if (light) {
      renderingThumb = true;
      try {
        backHtml = renderBackLayer(equipped, itemVariants);
        frontHtml = renderFrontLayer(equipped, itemVariants);
      } finally {
        renderingThumb = false;
      }
    } else {
      backHtml = renderBackLayer(equipped, itemVariants);
      frontHtml = renderFrontLayer(equipped, itemVariants);
    }
    return { baseImg, backHtml, frontHtml };
  }

  function renderFullDollSvg(equipped, itemVariants, light = false) {
    const cacheKey = buildDollCacheKey(equipped, itemVariants, light);
    const cached = fullDollCache.get(cacheKey);
    if (cached) return cached;

    const { baseImg, backHtml, frontHtml } = getDollLayers(equipped, itemVariants, light);
    const html = light
      ? `<svg class="doll-svg" viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg"><g class="layer-back">${backHtml}</g><image href="${baseImg}" x="0" y="0" width="400" height="600" preserveAspectRatio="xMidYMid meet"/><g class="layer-front">${frontHtml}</g></svg>`
      : `<svg class="doll-svg" viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">${SHARED_DEFS}<g class="layer-back">${backHtml}</g><image class="doll-base-img" href="${baseImg}" x="0" y="0" width="400" height="600" preserveAspectRatio="xMidYMid meet"/><g class="layer-front">${frontHtml}</g></svg>`;
    if (fullDollCache.size >= 80) {
      const firstKey = fullDollCache.keys().next().value;
      if (firstKey !== undefined) fullDollCache.delete(firstKey);
    }
    fullDollCache.set(cacheKey, html);
    return html;
  }

  return { renderFullDollSvg, getDollLayers, renderThumbnail, paintStageCanvas, paintThumbCanvas, cancelPendingThumbs, preloadBase: loadRawImage, getPerfStats };
})();
