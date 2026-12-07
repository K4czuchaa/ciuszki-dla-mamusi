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

    const sp = sparkleCoords ? fairySparkles(sparkleCoords.stars, sparkleCoords.dots) : '';
    const drop = shadow ? '<feDropShadow in="recol" dx="0" dy="2.6" stdDeviation="2.2" flood-color="#22091b" flood-opacity="0.30"/>' : '';

    return `<g>
      <defs>
        <filter id="${fId}" color-interpolation-filters="sRGB" x="-8%" y="-6%" width="116%" height="114%">
          <feComponentTransfer in="SourceGraphic" result="recol">
            <feFuncR type="table" tableValues="${tR}"/>
            <feFuncG type="table" tableValues="${tG}"/>
            <feFuncB type="table" tableValues="${tB}"/>
          </feComponentTransfer>
          ${drop}
        </filter>
      </defs>
      <image href="${imgPath}" x="0" y="0" width="400" height="600" preserveAspectRatio="xMidYMid meet" filter="url(#${fId})"/>
      ${sp}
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
    let out = '<g filter="url(#sparkleGlow)" opacity="0.92">';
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
      <!-- AI PAINTERLY BLONDE HAIR TEXTURE COMPOSITE (full 0..400 x 0..600 bounds -> never clips!) -->
      <filter id="aiHairTexture" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x="0" y="0" width="400" height="600" color-interpolation-filters="sRGB">
        <feImage href="assets/tex-hair-blonde.jpg?v=1.8.0" x="120" y="0" width="160" height="420" preserveAspectRatio="xMidYMid slice" result="hTex"/>
        <feComponentTransfer in="hTex" result="hTexSoft">
          <feFuncA type="linear" slope="0.62"/>
        </feComponentTransfer>
        <feBlend in="hTexSoft" in2="SourceGraphic" mode="soft-light" result="hSoft"/>
        <feComponentTransfer in="hTex" result="hTexCrisp">
          <feFuncA type="linear" slope="0.22"/>
        </feComponentTransfer>
        <feBlend in="hTexCrisp" in2="hSoft" mode="overlay" result="hMix"/>
        <feComposite in="hMix" in2="SourceAlpha" operator="in" result="hClip"/>
        <feDropShadow in="hClip" dx="0" dy="3.2" stdDeviation="2.6" flood-color="#361c08" flood-opacity="0.28"/>
      </filter>
      <!-- AI LUXURY SILK SATIN FABRIC TEXTURE COMPOSITE (full 0..400 x 0..600 -> covers glasses, crowns, earrings, shoes & gloves!) -->
      <filter id="aiSilkTexture" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x="0" y="0" width="400" height="600" color-interpolation-filters="sRGB">
        <feImage href="assets/tex-silk-satin.jpg?v=1.8.0" x="0" y="0" width="400" height="600" preserveAspectRatio="xMidYMid slice" result="sTex"/>
        <feComponentTransfer in="sTex" result="sTexSoft">
          <feFuncA type="linear" slope="0.46"/>
        </feComponentTransfer>
        <feBlend in="sTexSoft" in2="SourceGraphic" mode="soft-light" result="sMix"/>
        <feComposite in="sMix" in2="SourceAlpha" operator="in" result="sClip"/>
        <feDropShadow in="sClip" dx="0" dy="2.8" stdDeviation="2.2" flood-color="#260c1f" flood-opacity="0.32"/>
      </filter>
      <!-- AI ROYAL BROCADE & JEWELRY COUTURE TEXTURE COMPOSITE (full 0..400 x 0..600 -> covers crowns, hairAcc, earrings & necklaces!) -->
      <filter id="aiBrocadeTexture" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x="0" y="0" width="400" height="600" color-interpolation-filters="sRGB">
        <feImage href="assets/tex-silk-satin.jpg?v=1.8.0" x="0" y="0" width="400" height="600" preserveAspectRatio="xMidYMid slice" result="gSilk"/>
        <feImage href="assets/tex-royal-brocade.jpg?v=1.8.0" x="0" y="0" width="400" height="600" preserveAspectRatio="xMidYMid slice" result="gBroc"/>
        <feComponentTransfer in="gSilk" result="gSilkSoft">
          <feFuncA type="linear" slope="0.42"/>
        </feComponentTransfer>
        <feBlend in="gSilkSoft" in2="SourceGraphic" mode="soft-light" result="gS1"/>
        <feComponentTransfer in="gBroc" result="gBrocSoft">
          <feFuncA type="linear" slope="0.30"/>
        </feComponentTransfer>
        <feBlend in="gBrocSoft" in2="gS1" mode="soft-light" result="gMix"/>
        <feComposite in="gMix" in2="SourceAlpha" operator="in" result="gClip"/>
        <feDropShadow in="gClip" dx="0" dy="2.8" stdDeviation="2.2" flood-color="#260c1f" flood-opacity="0.34"/>
      </filter>
      <!-- AI LUXURY VELVET & TAILORED COUTURE TEXTURE COMPOSITE (full 0..400 x 0..600 bounds!) -->
      <filter id="aiVelvetTexture" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x="0" y="0" width="400" height="600" color-interpolation-filters="sRGB">
        <feImage href="assets/tex-velvet.jpg?v=1.8.0" x="0" y="0" width="400" height="600" preserveAspectRatio="xMidYMid slice" result="vTex"/>
        <feComponentTransfer in="vTex" result="vTexSoft">
          <feFuncA type="linear" slope="0.44"/>
        </feComponentTransfer>
        <feBlend in="vTexSoft" in2="SourceGraphic" mode="soft-light" result="vMix"/>
        <feComposite in="vMix" in2="SourceAlpha" operator="in" result="vClip"/>
        <feDropShadow in="vClip" dx="0" dy="2.8" stdDeviation="2.2" flood-color="#260c1f" flood-opacity="0.32"/>
      </filter>
      <filter id="hairShadow" x="-16%" y="-10%" width="132%" height="126%">
        <feDropShadow dx="0" dy="3.4" stdDeviation="2.8" flood-color="#361c08" flood-opacity="0.26"/>
      </filter>
      <filter id="airbrushGlow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.3"/>
      </filter>
      <filter id="softCrease" x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="1.9"/>
      </filter>
      <filter id="hairSheenBlur" x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="1.45"/>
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
    // Halter top silk tie ribbons cascading behind the nape of the neck!
    const topIt = resolveItem(equipped.top, itemVariants);
    if (topIt && topIt.style.type === 'halter') {
      svg += renderHalterNeckBack(topIt.style);
    }
    const hairIt = resolveItem(equipped.hair, itemVariants);
    if (hairIt) {
      svg += `<g filter="url(#aiHairTexture)">${renderHairBack(hairIt.style)}</g>`;
    }
    return svg;
  }

  function renderFrontLayer(equipped, itemVariants) {
    let svg = '';
    const lngIt = resolveItem(equipped.lingerie, itemVariants);
    if (lngIt) svg += renderLingerie(lngIt.style);
    const shoIt = resolveItem(equipped.shoes, itemVariants);
    if (shoIt) svg += `<g filter="url(#aiSilkTexture)">${renderShoes(shoIt.style)}</g>`;
    // RĘKAWICZKI (slot: gloves) NA NIŻSZEJ WARSTWIE NIŻ RESZTA UBRAŃ — można je nosić razem z torebką (slot: bag) i bransoletkami (slot: handAcc)!
    const glvIt = resolveItem(equipped.gloves, itemVariants);
    if (glvIt) svg += `<g filter="url(#aiSilkTexture)">${renderHandAcc(glvIt.style)}</g>`;
    const handItem = resolveItem(equipped.handAcc, itemVariants);
    if (handItem && handItem.style.type === 'operaGloves') {
      svg += `<g filter="url(#aiSilkTexture)">${renderHandAcc(handItem.style)}</g>`;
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
    // Torebki (slot: bag) oraz bransoletki (slot: handAcc) na wierzchu — AI couture texture!
    const bagIt = resolveItem(equipped.bag, itemVariants);
    if (bagIt) svg += `<g filter="url(#aiVelvetTexture)">${renderHandAcc(bagIt.style)}</g>`;
    if (handItem && handItem.style.type !== 'operaGloves') {
      svg += `<g filter="url(#aiBrocadeTexture)">${renderHandAcc(handItem.style)}</g>`;
    }
    const nckIt = resolveItem(equipped.necklace, itemVariants);
    if (nckIt) svg += `<g filter="url(#aiBrocadeTexture)">${renderNecklace(nckIt.style)}</g>`;
    const earIt = resolveItem(equipped.earrings, itemVariants);
    if (earIt) svg += `<g filter="url(#aiBrocadeTexture)">${renderEarrings(earIt.style)}</g>`;
    const hairIt = resolveItem(equipped.hair, itemVariants);
    if (hairIt) {
      svg += `<g filter="url(#aiHairTexture)">${renderHairFront(hairIt.style)}</g>`;
    }
    const glsIt = resolveItem(equipped.glasses, itemVariants);
    if (glsIt) svg += `<g filter="url(#aiSilkTexture)">${renderGlasses(glsIt.style)}</g>`;
    const hAccIt = resolveItem(equipped.hairAcc, itemVariants);
    if (hAccIt) svg += `<g filter="url(#aiBrocadeTexture)">${renderHairAcc(hAccIt.style)}</g>`;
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
    return `
      <g opacity="0.96" filter="url(#garmentShadow)">
        <image href="${img}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>
      </g>`;
  }

  // -------------------- NATURAL HIGH-DETAIL BLONDE CENTER-PART HAIRSTYLES --------------------
  function buildHairDefs(s, ids) {
    const outline = darken(s.c3, 0.28);
    const rootDark = darken(s.c3, 0.16);
    const shine = lighten(s.c1, 0.68);
    return {
      outline, rootDark, shine,
      defs: `<defs>
        <linearGradient id="${ids.g}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${s.c3}"/>
          <stop offset="16%" stop-color="${s.c2}"/>
          <stop offset="44%" stop-color="${s.c1}"/>
          <stop offset="72%" stop-color="${s.c2}"/>
          <stop offset="94%" stop-color="${s.c3}"/>
          <stop offset="100%" stop-color="${rootDark}"/>
        </linearGradient>
        <linearGradient id="${ids.gVol}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${rootDark}"/>
          <stop offset="16%" stop-color="${s.c2}"/>
          <stop offset="38%" stop-color="${s.c1}"/>
          <stop offset="50%" stop-color="${shine}"/>
          <stop offset="62%" stop-color="${s.c1}"/>
          <stop offset="84%" stop-color="${s.c2}"/>
          <stop offset="100%" stop-color="${rootDark}"/>
        </linearGradient>
        <linearGradient id="${ids.gDeep}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${outline}"/>
          <stop offset="46%" stop-color="${rootDark}"/>
          <stop offset="100%" stop-color="${s.c2}"/>
        </linearGradient>
        <linearGradient id="${ids.gHi}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${shine}" stop-opacity="0"/>
          <stop offset="22%" stop-color="${shine}" stop-opacity="0.54"/>
          <stop offset="50%" stop-color="#ffffff" stop-opacity="0.88"/>
          <stop offset="78%" stop-color="${shine}" stop-opacity="0.54"/>
          <stop offset="100%" stop-color="${shine}" stop-opacity="0"/>
        </linearGradient>
      </defs>`
    };
  }

  // Sculpted painterly silk lock with naturally tapered feathered tip, specular ribbon & fine individual hair strands
  function drawSilkLock(xTop, yTop, c1x, c1y, c2x, c2y, xTip, yTip, wTop, wMid, gradId, outline, rootDark, shine, op = 1) {
    return `<g opacity="${op}">
      <path d="M${(xTop - wTop).toFixed(1)},${yTop.toFixed(1)}
               C${(c1x - wMid).toFixed(1)},${c1y.toFixed(1)} ${(c2x - wMid * 0.68).toFixed(1)},${c2y.toFixed(1)} ${xTip.toFixed(1)},${yTip.toFixed(1)}
               C${(c2x + wMid * 0.68).toFixed(1)},${c2y.toFixed(1)} ${(c1x + wMid).toFixed(1)},${c1y.toFixed(1)} ${(xTop + wTop).toFixed(1)},${yTop.toFixed(1)} Z"
            fill="url(#${gradId})" stroke="${outline}" stroke-width="0.52" stroke-opacity="0.52"/>
      <path d="M${(xTop - wTop * 0.25).toFixed(1)},${(yTop + 8).toFixed(1)}
               C${(c1x - wMid * 0.18).toFixed(1)},${c1y.toFixed(1)} ${(c2x - wMid * 0.1).toFixed(1)},${c2y.toFixed(1)} ${xTip.toFixed(1)},${(yTip - 6).toFixed(1)}"
            fill="none" stroke="#fffef5" stroke-width="1.05" opacity="0.72" stroke-linecap="round"/>
      <path d="M${(xTop + wTop * 0.35).toFixed(1)},${(yTop + 10).toFixed(1)}
               C${(c1x + wMid * 0.32).toFixed(1)},${c1y.toFixed(1)} ${(c2x + wMid * 0.24).toFixed(1)},${c2y.toFixed(1)} ${(xTip + wMid * 0.08).toFixed(1)},${(yTip - 10).toFixed(1)}"
            fill="none" stroke="${rootDark}" stroke-width="0.65" opacity="0.46" stroke-linecap="round"/>
      <path d="M${(xTop - wTop * 0.55).toFixed(1)},${(yTop + 14).toFixed(1)}
               C${(c1x - wMid * 0.52).toFixed(1)},${c1y.toFixed(1)} ${(c2x - wMid * 0.35).toFixed(1)},${c2y.toFixed(1)} ${(xTip - wMid * 0.08).toFixed(1)},${(yTip - 12).toFixed(1)}"
            fill="none" stroke="${shine}" stroke-width="0.7" opacity="0.55" stroke-linecap="round"/>
    </g>`;
  }

  function renderHairBack(s) {
    const ids = { g: uid('hb'), gDeep: uid('hbd'), gVol: uid('hbv'), gHi: uid('hbh') };
    const { outline, rootDark, shine, defs } = buildHairDefs(s, ids);

    if (s.type === 'spaceBuns') {
      return `<g filter="url(#hairShadow)">${defs}
        <circle cx="174" cy="39" r="14" fill="url(#${ids.gVol})" stroke="${outline}" stroke-width="0.85"/>
        <circle cx="226" cy="39" r="14" fill="url(#${ids.gVol})" stroke="${outline}" stroke-width="0.85"/>
        <path d="M164,35 Q174,24 184,35 M216,35 Q226,24 236,35" stroke="${shine}" stroke-width="3.6" fill="none" stroke-linecap="round" filter="url(#hairSheenBlur)" opacity="0.8"/>
        <path d="M163,37 Q174,27 185,37 M165,43 Q174,34 183,43 M215,37 Q226,27 237,37 M217,43 Q226,34 235,43" stroke="${rootDark}" stroke-width="0.8" fill="none" opacity="0.5"/>
        ${filigree('M162,48 Q174,53 186,48 M214,48 Q226,53 238,48', '#ff99c2', 1.8)}
        <!-- Skull-hugging loose back hair (stays strictly inside head [172..228] above y=110!) -->
        <path d="M174,72 C173,100 170,138 168,176 C180,184 220,184 232,176 C230,138 227,100 226,72 Z" fill="url(#${ids.gDeep})" opacity="0.92"/>
        ${drawSilkLock(178, 86, 174, 122, 169, 156, 166, 186, 8.5, 10, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(222, 86, 226, 122, 231, 156, 234, 186, 8.5, 10, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(189, 92, 185, 130, 182, 162, 180, 192, 10, 11, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(211, 92, 215, 130, 218, 162, 220, 192, 10, 11, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(200, 96, 199, 134, 201, 166, 200, 194, 11, 12, ids.gVol, outline, rootDark, shine)}
        <path d="M171,142 Q200,132 229,142" stroke="url(#${ids.gHi})" stroke-width="7" fill="none" filter="url(#hairSheenBlur)"/>
      </g>`;
    }

    if (s.type === 'royalUpdo') {
      return `<g filter="url(#hairShadow)">${defs}
        <path d="M177,44 C175,20 225,20 223,44 C220,52 180,52 177,44 Z" fill="url(#${ids.gVol})" stroke="${outline}" stroke-width="0.85"/>
        <path d="M183,31 Q200,19 217,31" stroke="${shine}" stroke-width="5" fill="none" stroke-linecap="round" filter="url(#hairSheenBlur)" opacity="0.82"/>
        <path d="M181,35 Q200,22 219,35 M182,41 Q200,31 218,41" stroke="${rootDark}" stroke-width="0.85" fill="none" opacity="0.5"/>
        <path d="M184,30 Q200,20 216,30" stroke="#fffef5" stroke-width="1.3" fill="none" opacity="0.82"/>
        ${filigree('M177,44 Q200,51 223,44', '#ffe8a8', 1.35)}
        <path d="M179,44 Q200,51 221,44" stroke="#fffdf8" stroke-width="3" stroke-dasharray="0.5 5.2" stroke-linecap="round" fill="none"/>
      </g>`;
    }

    if (s.type === 'lowChignon') {
      // Chic Parisian low braided nape chignon with pearl pins!
      return `<g filter="url(#hairShadow)">${defs}
        <path d="M174,76 C172,96 174,116 180,132 L220,132 C226,116 228,96 226,76 Z" fill="url(#${ids.gDeep})"/>
        <ellipse cx="200" cy="126" rx="24" ry="16" fill="url(#${ids.gVol})" stroke="${outline}" stroke-width="0.9"/>
        <path d="M180,122 Q200,112 220,122 M182,130 Q200,122 218,130" stroke="${rootDark}" stroke-width="0.9" fill="none" opacity="0.5"/>
        <path d="M183,120 Q200,111 217,120" stroke="${shine}" stroke-width="3.6" fill="none" filter="url(#hairSheenBlur)" opacity="0.72"/>
        <circle cx="179" cy="122" r="2.6" fill="#fffdf8" stroke="#bfa499" stroke-width="0.6"/>
        <circle cx="221" cy="122" r="2.6" fill="#fffdf8" stroke="#bfa499" stroke-width="0.6"/>
        <circle cx="183" cy="133" r="2.2" fill="#fffdf8" stroke="#bfa499" stroke-width="0.6"/>
        <circle cx="217" cy="133" r="2.2" fill="#fffdf8" stroke="#bfa499" stroke-width="0.6"/>
      </g>`;
    }

    if (s.type === 'halfUpRibbon') {
      const rb = s.ribbon || '#ff96c0';
      // Strictly skull-fitted [172..228] around head/ears (y<112), cascading gracefully below shoulders!
      return `<g filter="url(#hairShadow)">${defs}
        <path d="M175,78 C173,112 166,184 166,282 C178,312 222,312 234,282 C234,184 227,112 225,78 Z" fill="url(#${ids.gDeep})" opacity="0.94"/>
        ${drawSilkLock(178, 96, 170, 162, 162, 240, 164, 328, 8.5, 12, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(222, 96, 230, 162, 238, 240, 236, 328, 8.5, 12, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(186, 98, 178, 172, 181, 250, 178, 340, 10, 13, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(214, 98, 222, 172, 219, 250, 222, 340, 10, 13, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(194, 102, 189, 182, 193, 260, 191, 346, 10, 12, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(206, 102, 211, 182, 207, 260, 209, 346, 10, 12, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(200, 104, 198, 186, 202, 266, 200, 350, 11, 12, ids.gVol, outline, rootDark, shine)}
        <path d="M167,170 Q200,158 233,170 M165,258 Q200,246 235,258" stroke="url(#${ids.gHi})" stroke-width="8" fill="none" filter="url(#hairSheenBlur)"/>
        <path d="M178,120 C170,156 161,194 153,230 L161,226 C169,192 177,158 184,125 Z" fill="${rb}" stroke="${darken(rb, 0.35)}" stroke-width="0.8" opacity="0.92"/>
        <path d="M222,120 C230,156 239,194 247,230 L239,226 C231,192 223,158 216,125 Z" fill="${rb}" stroke="${darken(rb, 0.35)}" stroke-width="0.8" opacity="0.92"/>
      </g>`;
    }

    if (s.type === 'waterfallWaves') {
      // Strictly skull-fitted [172..228] beside head, flowing cascading tiers below shoulders!
      return `<g filter="url(#hairShadow)">${defs}
        <path d="M174,76 C172,114 162,196 164,306 C178,336 222,336 236,306 C238,196 228,114 226,76 Z" fill="url(#${ids.gDeep})" opacity="0.95"/>
        ${drawSilkLock(178, 96, 166, 164, 170, 250, 160, 344, 8.5, 12.5, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(222, 96, 234, 164, 230, 250, 240, 344, 8.5, 12.5, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(186, 98, 175, 174, 183, 264, 175, 358, 10, 13.5, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(214, 98, 225, 174, 217, 264, 225, 358, 10, 13.5, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(194, 102, 189, 186, 195, 276, 191, 364, 10, 12, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(206, 102, 211, 186, 205, 276, 209, 364, 10, 12, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(178, 104, 166, 148, 171, 200, 164, 250, 7.5, 10, ids.gVol, outline, rootDark, shine, 0.96)}
        ${drawSilkLock(222, 104, 234, 148, 229, 200, 236, 250, 7.5, 10, ids.gVol, outline, rootDark, shine, 0.96)}
        ${drawSilkLock(200, 104, 197, 182, 203, 268, 200, 356, 11, 13, ids.gVol, outline, rootDark, shine)}
        <path d="M166,158 Q200,146 234,158 M163,228 Q200,214 237,228 M164,298 Q200,286 236,298" stroke="url(#${ids.gHi})" stroke-width="8" fill="none" filter="url(#hairSheenBlur)"/>
      </g>`;
    }

    if (s.type === 'layeredLob') {
      // Strictly skull-fitted [172..228] beside head, feathered collarbone layers below y=114!
      return `<g filter="url(#hairShadow)">${defs}
        <path d="M174,76 C173,106 168,142 170,174 C182,184 218,184 230,174 C232,142 227,106 226,76 Z" fill="url(#${ids.gDeep})" opacity="0.92"/>
        ${drawSilkLock(178, 96, 171, 126, 166, 156, 168, 186, 8, 10, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(222, 96, 229, 126, 234, 156, 232, 186, 8, 10, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(187, 98, 181, 132, 179, 160, 182, 192, 9.5, 11, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(213, 98, 219, 132, 221, 160, 218, 192, 9.5, 11, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(195, 102, 192, 136, 192, 164, 194, 196, 9, 10, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(205, 102, 208, 136, 208, 164, 206, 196, 9, 10, ids.gVol, outline, rootDark, shine)}
        <path d="M170,140 Q200,130 230,140" stroke="url(#${ids.gHi})" stroke-width="7" fill="none" filter="url(#hairSheenBlur)"/>
      </g>`;
    }

    if (s.type === 'waves') {
      // SKULL-FITTED HOLLYWOOD GLAMOUR WAVES — strictly inside head [172..228] above y=112, sweeping waves below shoulders!
      return `<g filter="url(#hairShadow)">${defs}
        <path d="M174,76 C172,110 163,168 164,242 C176,268 224,268 236,242 C237,168 228,110 226,76 Z" fill="url(#${ids.gDeep})" opacity="0.94"/>
        ${drawSilkLock(178, 96, 167, 146, 172, 204, 160, 272, 8.5, 12, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(222, 96, 233, 146, 228, 204, 240, 272, 8.5, 12, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(186, 98, 175, 152, 183, 212, 174, 286, 10, 13, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(214, 98, 225, 152, 217, 212, 226, 286, 10, 13, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(194, 102, 188, 158, 195, 220, 189, 290, 10, 12, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(206, 102, 212, 158, 205, 220, 211, 290, 10, 12, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(200, 104, 197, 162, 203, 224, 200, 292, 11, 12, ids.gVol, outline, rootDark, shine)}
        <path d="M167,156 Q184,146 200,154 Q216,146 233,156" stroke="url(#${ids.gHi})" stroke-width="8" fill="none" filter="url(#hairSheenBlur)"/>
        <path d="M164,218 Q182,208 200,216 Q218,208 236,218" stroke="url(#${ids.gHi})" stroke-width="7.5" fill="none" filter="url(#hairSheenBlur)" opacity="0.86"/>
      </g>`;
    }

    if (s.type === 'longCurls') {
      // SLEEK, NATURAL HEAD-HUGGING GOLDEN PRINCESS CURLS (UNTOUCHED — poza lokami!)
      return `<g filter="url(#hairShadow)">${defs}
        <!-- Slender silky blonde under-canopy hugging natural skull & neck proportions -->
        <path d="M169,58 C162,94 157,150 158,214 C159,258 164,296 175,326 L225,326 C236,296 241,258 242,214 C243,150 238,94 231,58 Z"
              fill="url(#${ids.gDeep})" opacity="0.94"/>
        <path d="M175,82 C171,138 171,208 176,314 M191,84 L189,318 M209,84 L211,318 M225,82 C229,138 229,208 224,314" stroke="${s.c2}" stroke-width="1.25" opacity="0.52" fill="none"/>
        <!-- Inner back ringlet columns nestled close behind shoulders -->
        ${drawConnectedRinglet(177, 66, 173, 122, 6, -1, ids.g, ids.gDeep, outline, rootDark, shine, 0.86)}
        ${drawConnectedRinglet(223, 66, 227, 122, 6, 1, ids.g, ids.gDeep, outline, rootDark, shine, 0.86)}
        <!-- Center nape ringlets -->
        ${drawConnectedRinglet(192, 96, 191, 152, 5, -1, ids.g, ids.gDeep, outline, rootDark, shine, 0.82)}
        ${drawConnectedRinglet(208, 96, 209, 152, 5, 1, ids.g, ids.gDeep, outline, rootDark, shine, 0.82)}
        <!-- Outer graceful cascading ringlets flowing close along shoulders (x=161 / 239 instead of wide 154 / 246!) -->
        ${drawConnectedRinglet(171, 64, 161, 108, 6, -1, ids.gVol, ids.gDeep, outline, rootDark, shine, 0.88)}
        ${drawConnectedRinglet(229, 64, 239, 108, 6, 1, ids.gVol, ids.gDeep, outline, rootDark, shine, 0.88)}
        ${fairySparkles([[156, 172, 2.8], [244, 218, 2.8]], [[162, 260, 1.1], [238, 156, 1.1]])}
      </g>`;
    }

    if (s.type === 'longStraight') {
      // SKULL-FITTED GLASS-HAIR SILKY LONG STRAIGHT BLONDE — hugs exact head [172..228], silky drape below shoulders!
      return `<g filter="url(#hairShadow)">${defs}
        <path d="M174,76 C172,136 165,230 164,334 C178,352 222,352 236,334 C235,230 228,136 226,76 Z" fill="url(#${ids.gDeep})" opacity="0.94"/>
        ${drawSilkLock(178, 96, 170, 170, 165, 258, 163, 344, 8, 10.5, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(222, 96, 230, 170, 235, 258, 237, 344, 8, 10.5, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(186, 98, 179, 176, 176, 268, 175, 356, 9.5, 11.5, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(214, 98, 221, 176, 224, 268, 225, 356, 9.5, 11.5, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(194, 102, 190, 184, 188, 276, 188, 362, 10, 11.5, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(206, 102, 210, 184, 212, 276, 212, 362, 10, 11.5, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(200, 104, 200, 188, 200, 282, 200, 366, 10.5, 11.5, ids.gVol, outline, rootDark, shine)}
        <path d="M167,162 Q200,152 233,162 M165,252 Q200,242 235,252" stroke="url(#${ids.gHi})" stroke-width="8" fill="none" filter="url(#hairSheenBlur)"/>
      </g>`;
    }

    if (s.type === 'royalBraid' || s.type === 'twinBraids') {
      return `<g filter="url(#hairShadow)">${defs}
        <path d="M174,76 C172,96 174,118 184,134 L216,134 C226,118 228,96 226,76 Z" fill="url(#${ids.gDeep})" stroke="${outline}" stroke-width="0.7"/>
      </g>`;
    }

    // SKULL-FITTED PARISIAN GLAM FRENCH BOB — strictly inside head [172..228], tucked softly under jawline!
    return `<g filter="url(#hairShadow)">${defs}
      <path d="M174,74 C172,96 172,114 178,128 C186,133 214,133 222,128 C228,114 228,96 226,74 Z" fill="url(#${ids.gDeep})" stroke="${outline}" stroke-width="0.7"/>
      ${drawSilkLock(179, 86, 174, 104, 175, 118, 181, 132, 6.5, 7.5, ids.gVol, outline, rootDark, shine)}
      ${drawSilkLock(221, 86, 226, 104, 225, 118, 219, 132, 6.5, 7.5, ids.gVol, outline, rootDark, shine)}
      ${drawSilkLock(192, 92, 190, 108, 190, 122, 193, 132, 9, 9.5, ids.g, outline, rootDark, shine)}
      ${drawSilkLock(208, 92, 210, 108, 210, 122, 207, 132, 9, 9.5, ids.g, outline, rootDark, shine)}
      <path d="M174,110 Q200,104 226,110" stroke="url(#${ids.gHi})" stroke-width="5.5" fill="none" filter="url(#hairSheenBlur)"/>
    </g>`;
  }

  function renderHairFront(s) {
    const ids = { g: uid('hf'), gDeep: uid('hfd'), gVol: uid('hfv'), gHi: uid('hfh') };
    const { outline, rootDark, shine, defs } = buildHairDefs(s, ids);
    const gL = uid('hfl'), gR = uid('hfr');

    const frontDefs = `${defs}<defs>
      <linearGradient id="${gL}" x1="0" y1="0" x2="1" y2="0.8">
        <stop offset="0%" stop-color="${s.c2}"/>
        <stop offset="28%" stop-color="${s.c1}"/>
        <stop offset="56%" stop-color="${shine}"/>
        <stop offset="86%" stop-color="${s.c2}"/>
        <stop offset="100%" stop-color="${s.c3}"/>
      </linearGradient>
      <linearGradient id="${gR}" x1="1" y1="0" x2="0" y2="0.8">
        <stop offset="0%" stop-color="${s.c2}"/>
        <stop offset="28%" stop-color="${s.c1}"/>
        <stop offset="56%" stop-color="${shine}"/>
        <stop offset="86%" stop-color="${s.c2}"/>
        <stop offset="100%" stop-color="${s.c3}"/>
      </linearGradient>
    </defs>`;

    // High-accuracy, ultra-natural center-parted blonde crown aligned strictly to measured skull (y=38 top, x=176..224 @ y=50, x=172..228 @ y=75)
    const naturalCrown = `
      <path d="M174,75 C177,62 187,55 200,53.5 C213,55 223,62 226,75" fill="none" stroke="#8f5438" stroke-width="2.0" filter="url(#softCrease)" opacity="0.22"/>
      <path d="M195,41.5 Q181,47 173,67 M205,41.5 Q219,47 227,67" stroke="${shine}" stroke-width="3.6" fill="none" stroke-linecap="round" filter="url(#hairSheenBlur)" opacity="0.9"/>
      <path d="M192,46 Q180,52 174,69 M208,46 Q220,52 226,69" stroke="#ffffff" stroke-width="1.6" fill="none" stroke-linecap="round" filter="url(#hairSheenBlur)" opacity="0.58"/>
      <g fill="none" stroke-linecap="round">
        <path d="M198,38.5 C186,41 176.5,51.5 172.8,72 M199,42 C188,45 178.5,55 173.4,74 M199,45.5 C190,48.5 181,56 175.2,72 M199,49 C191,51.5 184,57 178,68 M198,52 C192,54 187,58 182,64" stroke="${rootDark}" stroke-width="0.65" opacity="0.56"/>
        <path d="M202,38.5 C214,41 223.5,51.5 227.2,72 M201,42 C212,45 221.5,55 226.6,74 M201,45.5 C210,48.5 219,56 224.8,72 M201,49 C209,51.5 216,57 222,68 M202,52 C208,54 213,58 218,64" stroke="${rootDark}" stroke-width="0.65" opacity="0.56"/>
        <path d="M196,40 C184,44 175.5,54 172.5,73 M197,44 C186,48 177.5,58 173.4,75 M197,48 C188,52 181,59 176,71 M198,51 C191,54 185,59 181,66" stroke="#fffef5" stroke-width="0.88" opacity="0.88"/>
        <path d="M204,40 C216,44 224.5,54 227.5,73 M203,44 C214,48 222.5,58 226.6,75 M203,48 C212,52 219,59 224,71 M202,51 C209,54 215,59 219,66" stroke="#fffef5" stroke-width="0.88" opacity="0.88"/>
        <!-- Soft feathery hairline baby-hairs & organic outer silk wisps -->
        <path d="M196,51.5 C192,57 187,59.5 183,63.5 M204,51.5 C208,57 213,59.5 217,63.5" stroke="${s.c2}" stroke-width="0.72" opacity="0.68"/>
        <path d="M180,61 C176,67 175,74 174,79 M220,61 C224,67 225,74 226,79" stroke="${s.c1}" stroke-width="0.72" opacity="0.76"/>
        <path d="M196,38.8 C185,38.8 177.5,43.5 173.5,52 M204,38.8 C215,38.8 222.5,43.5 226.5,52" stroke="${s.c1}" stroke-width="0.68" opacity="0.65"/>
      </g>
      <path d="M200,37.8 L200,53" stroke="${outline}" stroke-width="1.45" stroke-linecap="round" opacity="0.84"/>
      <path d="M200,39.5 L200,52" stroke="#f7dfd0" stroke-width="0.7" opacity="0.94"/>`;

    // 1. ROYAL BRAID (AUTHENTIC INTERLOCKING WOVEN 3-STRAND PLAIT + NATURAL FACE WISPS + BLOSSOMS!)
    if (s.type === 'royalBraid') {
      const braidHtml = drawWovenBraid(228, 132, 11, 16.5, 10.2, 0.55, ids.gVol, ids.gDeep, outline, rootDark, shine);
      return `<g filter="url(#hairShadow)">${frontDefs}
        <path d="M200,39 C179,39 169,52 168,77 C169,88 172,92 174,81 C177,64 187,55 200,54 Z" fill="url(#${gL})" stroke="${outline}" stroke-width="0.55" stroke-opacity="0.58"/>
        <path d="M200,39 C221,39 231,52 232,77 C233,96 232,116 227,134 L220,131 C224,114 226,96 226,81 C223,64 213,55 200,54 Z" fill="url(#${gR})" stroke="${outline}" stroke-width="0.55" stroke-opacity="0.58"/>
        <!-- Soft tapered natural face-framing wispy tendrils -->
        <path d="M172,72 C167,92 168,112 161,134 C160,141 163,146 165,142 C166,133 171,110 173,84 Z" fill="url(#${gL})" opacity="0.9"/>
        <path d="M169,88 C164,106 163,124 157,140" stroke="#fffef5" stroke-width="0.85" fill="none" opacity="0.68" stroke-linecap="round"/>
        <path d="M227,72 C232,92 234,112 238,132 C233,122 229,104 226,84 Z" fill="url(#${gR})" opacity="0.9"/>
        ${naturalCrown}
        ${paintedBlossom(176, 54, 4.6, '#ff99c2', '#ffe97d', 28)}
        ${paintedBlossom(187, 46, 4.0, '#dcb3ff', '#ffe97d', 22)}
        ${paintedBlossom(223, 52, 4.8, '#ffb09c', '#ffe97d', 30)}
        ${paintedBlossom(230, 66, 4.1, '#ff99c2', '#ffe97d', 34)}
        ${braidHtml}
        <!-- Feathered silk tassel below braid tie -->
        <path d="M230,316 C228,334 233,348 242,358 C240,344 239,336 244,350 C246,336 244,324 239,315 Z" fill="url(#${ids.gVol})" stroke="${outline}" stroke-width="0.65"/>
        <path d="M234,318 C235,334 238,346 242,354" stroke="#fffef5" stroke-width="0.9" fill="none" opacity="0.72"/>
        ${filigree('M228,317 Q235,321 242,317', '#ff8fb8', 2.2)}
        ${paintedBlossom(230, 150, 4.9, '#ff96c2', '#ffe97d', 32)}
        ${paintedBlossom(233, 188, 4.6, '#d4a6ff', '#ffe97d', 28)}
        ${paintedBlossom(232, 226, 4.8, '#ffb599', '#ffe97d', 30)}
        ${paintedBlossom(234, 264, 4.5, '#ff96c2', '#ffe97d', 28)}
        ${paintedBlossom(234, 300, 4.2, '#b8e8ff', '#ffe97d', 26)}
        ${fairySparkles([[231, 148, 3.0], [234, 226, 3.0], [176, 52, 2.6]], [[234, 300, 1.2], [224, 52, 1.1]])}
      </g>`;
    }

    // 2. TWIN FAIRY BRAIDS (AUTHENTIC WOVEN PLAITS OVER BOTH SHOULDERS — NO STACKED EGGS!)
    if (s.type === 'twinBraids') {
      let braids = '';
      braids += drawWovenBraid(171, 126, 9, 13.8, 6.9, -0.45, ids.gVol, ids.gDeep, outline, rootDark, shine);
      braids += drawWovenBraid(229, 126, 9, 13.8, 6.9, 0.45, ids.gVol, ids.gDeep, outline, rootDark, shine);
      [-1, 1].forEach(side => {
        const tx = side < 0 ? 167 : 233;
        braids += `<path d="M${tx - 2.6},252 C${tx - 3.5},265 ${tx},275 ${tx + side * 3.5},283 C${tx + 3.5},271 ${tx + 3.5},259 ${tx + 2.6},252 Z" fill="url(#${ids.gVol})" stroke="${outline}" stroke-width="0.58"/>`;
        braids += filigree(`M${tx - 4.5},253 Q${tx},256.5 ${tx + 4.5},253`, '#ff99c2', 1.8);
      });
      return `<g filter="url(#hairShadow)">${frontDefs}
        <path d="M200,39 C179,39 168,52 168,77 C167,96 168,114 171,129 L177,126 C175,112 174,94 174,80 C176,63 186,55 200,54 Z" fill="url(#${gL})" stroke="${outline}" stroke-width="0.55" stroke-opacity="0.58"/>
        <path d="M200,39 C221,39 232,52 232,77 C233,96 232,114 229,129 L223,126 C225,112 226,94 226,80 C224,63 214,55 200,54 Z" fill="url(#${gR})" stroke="${outline}" stroke-width="0.55" stroke-opacity="0.58"/>
        ${naturalCrown}
        ${braids}
      </g>`;
    }

    // 3. LONG PRINCESS CURLS — SLEEK NATURAL FACE-FRAMING STRANDS + DELICATE SPIRAL ENDS (ZERO PUFFED HELMET!)
    if (s.type === 'longCurls') {
      return `<g>${frontDefs}
        <!-- Slim, skull-hugging crown & soft face-framing tapered wave strands -->
        <path d="M200,39.5 C180,39.5 169,52 168,76 C167,96 165,114 162,132 C166,126 170,114 172,98 C173,87 173,82 174,79 C176,63 186,55 200,54 Z" fill="url(#${gL})" stroke="${outline}" stroke-width="0.52" stroke-opacity="0.54"/>
        <path d="M200,39.5 C220,39.5 231,52 232,76 C233,96 235,114 238,132 C234,126 230,114 228,98 C227,87 227,82 226,79 C224,63 214,55 200,54 Z" fill="url(#${gR})" stroke="${outline}" stroke-width="0.52" stroke-opacity="0.54"/>
        <!-- Soft feathery cheekbone wisps tapering gracefully inward -->
        <path d="M173,72 C168,90 169,108 165,124 C169,114 173,96 174,80 Z" fill="url(#${gL})" opacity="0.82"/>
        <path d="M227,72 C232,90 231,108 235,124 C231,114 227,96 226,80 Z" fill="url(#${gR})" opacity="0.82"/>
        <path d="M170,78 C167,96 167,114 163,128 M230,78 C233,96 233,114 237,128" stroke="#fffef5" stroke-width="0.9" fill="none" opacity="0.72" stroke-linecap="round"/>
        <!-- Slender front ringlets starting BELOW the jawline (y=124) so cheeks/head stay sleek & natural! -->
        ${drawConnectedRinglet(165, 114, 162, 130, 3, -1, ids.gVol, ids.gDeep, outline, rootDark, shine, 0.56)}
        ${drawConnectedRinglet(235, 114, 238, 130, 3, 1, ids.gVol, ids.gDeep, outline, rootDark, shine, 0.56)}
        ${naturalCrown}
      </g>`;
    }

    // 4. UPDO / SPACE BUNS / LOW CHIGNON — PULLED-BACK CROWN + S-CURLED CHEEK TENDRILS
    if (s.type === 'royalUpdo' || s.type === 'spaceBuns' || s.type === 'lowChignon') {
      return `<g>${frontDefs}
        <path d="M200,38 C178,38 167,52 167,78 C168,86 171,86 173,79 C175,63 186,55 200,54 Z" fill="url(#${gL})" stroke="${outline}" stroke-width="0.58" stroke-opacity="0.62"/>
        <path d="M200,38 C222,38 233,52 233,78 C232,86 229,86 227,79 C225,63 214,55 200,54 Z" fill="url(#${gR})" stroke="${outline}" stroke-width="0.58" stroke-opacity="0.62"/>
        <path d="M172,72 C166,88 170,104 162,120 C159,127 161,134 165,138 C164,130 166,122 170,112 C174,100 173,88 174,79 Z" fill="url(#${gL})" opacity="0.92"/>
        <path d="M228,72 C234,88 230,104 238,120 C241,127 239,134 235,138 C236,130 234,122 230,112 C226,100 227,88 226,79 Z" fill="url(#${gR})" opacity="0.92"/>
        <path d="M170,82 C167,98 169,112 164,132 M230,82 C233,98 231,112 236,132" stroke="#fffef5" stroke-width="0.9" fill="none" opacity="0.72"/>
        ${naturalCrown}
      </g>`;
    }

    // 5. GLAM FRENCH BOB — SKULL-FITTED PARISIAN CHIN-TUCKED SILK BOB (strictly inside head [171.7..228.3]!)
    if (s.type === 'glamBob') {
      return `<g>${frontDefs}
        <path d="M200,39.5 C182,39.5 172.5,52 172,76 C171.8,94 172.5,112 179.5,126 C181.5,121 180.5,115 183,123 C177.5,111 175.5,94 175.5,80 C177.5,63 187,55 200,54 Z"
              fill="url(#${gL})" stroke="${outline}" stroke-width="0.52" stroke-opacity="0.58"/>
        <path d="M200,39.5 C218,39.5 227.5,52 228,76 C228.2,94 227.5,112 220.5,126 C218.5,121 219.5,115 217,123 C222.5,111 224.5,94 224.5,80 C222.5,63 213,55 200,54 Z"
              fill="url(#${gR})" stroke="${outline}" stroke-width="0.52" stroke-opacity="0.58"/>
        <path d="M174,70 C172,88 173,106 180,120 M226,70 C228,88 227,106 220,120" stroke="#fffef5" stroke-width="0.95" fill="none" opacity="0.8" stroke-linecap="round"/>
        <path d="M172.5,78 C172,95 173,110 179,123 M227.5,78 C228,95 227,110 221,123" stroke="${rootDark}" stroke-width="0.68" fill="none" opacity="0.45" stroke-linecap="round"/>
        ${naturalCrown}
      </g>`;
    }

    // 6. SKULL-FITTED LOOSE HAIRSTYLES: WAVES / LONG STRAIGHT / HALF-UP RIBBON / WATERFALL WAVES / LAYERED LOB
    // Hugs measured doll head contour [171.7..228.3] at y=38..105 — ZERO protrusion outside the head!
    const dropY = s.type === 'layeredLob' ? 170 : (s.type === 'waves' ? 198 : (s.type === 'longStraight' ? 222 : 208));
    const isWavyFront = s.type === 'waves' || s.type === 'waterfallWaves' || s.type === 'halfUpRibbon';
    const waveX = isWavyFront ? 4.2 : 1.0;
    const halfUpBow = s.type === 'halfUpRibbon' ? `
      <g filter="url(#garmentShadow)">
        <path d="M173,66 Q182,58 189,68 Q180,74 173,66 Z M227,66 Q218,58 211,68 Q220,74 227,66 Z" fill="${s.ribbon || '#ff96c0'}" stroke="${darken(s.ribbon || '#ff96c0', 0.35)}" stroke-width="0.8" opacity="0.92"/>
      </g>` : '';
    const templeTwist = s.type === 'waterfallWaves' ? `
      <path d="M175,64 Q172,82 172,102 M225,64 Q228,82 228,102" stroke="#fff9de" stroke-width="2.0" stroke-dasharray="3 3" fill="none" opacity="0.85"/>` : '';

    return `<g>${frontDefs}
      <!-- Precision skull-hugging front silk curtains (x=171.8..228.2 beside temples/ears, draping softly past collarbone!) -->
      <path d="M200,39.5 C182,39.5 172.5,52 172,76 C171.8,96 171.5,116 ${(169 - waveX * 0.7).toFixed(1)},146 Q${(167 - waveX * 0.4).toFixed(1)},${Math.round((146 + dropY) * 0.5)} ${(165 + waveX * 0.3).toFixed(1)},${dropY} C168,${dropY - 16} 171,${dropY - 24} 172.5,${dropY - 40} C174,154 175,132 175.5,110 C175.8,94 175.5,86 176,79 C177.5,63 187,55 200,54 Z"
            fill="url(#${gL})" stroke="${outline}" stroke-width="0.5" stroke-opacity="0.55"/>
      <path d="M200,39.5 C218,39.5 227.5,52 228,76 C228.2,96 228.5,116 ${(231 + waveX * 0.7).toFixed(1)},146 Q${(233 + waveX * 0.4).toFixed(1)},${Math.round((146 + dropY) * 0.5)} ${(235 - waveX * 0.3).toFixed(1)},${dropY} C232,${dropY - 16} 229,${dropY - 24} 227.5,${dropY - 40} C226,154 225,132 224.5,110 C224.2,94 224.5,86 224,79 C222.5,63 213,55 200,54 Z"
            fill="url(#${gR})" stroke="${outline}" stroke-width="0.5" stroke-opacity="0.55"/>
      <!-- Soft inner cheekbone-grazing strands (strictly inside skull outline) -->
      <path d="M175,64 C172,84 173,110 168,144 C171,134 175,108 176.5,82 Z" fill="url(#${gL})" opacity="0.78"/>
      <path d="M225,64 C228,84 227,110 232,144 C229,134 225,108 223.5,82 Z" fill="url(#${gR})" opacity="0.78"/>
      <path d="M173.5,78 C172.5,108 ${(170.5 - waveX * 0.5).toFixed(1)},142 167,${dropY - 24} M226.5,78 C227.5,108 ${(229.5 + waveX * 0.5).toFixed(1)},142 233,${dropY - 24}" stroke="${shine}" stroke-width="2.2" fill="none" filter="url(#hairSheenBlur)" opacity="0.7"/>
      <path d="M174.5,74 C173,106 ${(171 - waveX * 0.35).toFixed(1)},140 167,${dropY - 12} M225.5,74 C227,106 ${(229 + waveX * 0.35).toFixed(1)},140 233,${dropY - 12}" stroke="#fffef5" stroke-width="0.92" fill="none" opacity="0.8" stroke-linecap="round"/>
      <path d="M175.5,72 C174,102 173,134 170,${dropY - 34} M224.5,72 C226,102 227,134 230,${dropY - 34}" stroke="${rootDark}" stroke-width="0.62" fill="none" opacity="0.44" stroke-linecap="round"/>
      ${templeTwist}
      ${halfUpBow}
      ${naturalCrown}
    </g>`;
  }

  // -------------------- AI HAUTE COUTURE LINGERIE (NO STOCKINGS, ANATOMICAL NATURAL BRIEFS!) --------------------
  function renderLingerie(s) {
    const sp = s.sparkle ? { stars: [[200, 174, 4.2], [200, 260, 3.4]], dots: [[182, 168, 1.2], [218, 168, 1.2]] } : null;
    if (s.type === 'sexyCorset') {
      return renderAiGarmentOverlay('assets/ai-lingerie-corset.png?v=2.2.0', s.c1, s.c2, { sparkleCoords: sp });
    }
    const pearlLine = s.pearls ? `<path d="M162,258 Q200,268 238,258" stroke="#fffdf8" stroke-width="2.2" stroke-dasharray="0.5 5.2" stroke-linecap="round" fill="none"/>` : '';
    return renderAiGarmentOverlay('assets/ai-lingerie-lace.png?v=2.2.0', s.c1, s.c2, { sparkleCoords: sp }) + pearlLine;
  }

  // -------------------- PAINTERLY SATIN TOPS (WITH REAL HALTER NECK-TIE WRAP!) --------------------
  function renderHalterNeckBack(s) {
    const outC = darken(s.c2, 0.44);
    // Visible silk halter tie collar & flowing ribbon tails wrapping behind the nape of the neck!
    return `<g filter="url(#garmentShadow)">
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
      return renderAiGarmentOverlay('assets/ai-top-offshoulder.png?v=2.4.0', s.c1, s.c2);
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
    return renderAiGarmentOverlay('assets/ai-skirt-midi.png?v=2.1.0', s.c1, s.c2, {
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
    return renderAiGarmentOverlay('assets/ai-dress-bottom.png?v=2.0.0', s.c1, s.c2, { sparkleCoords: sparkles });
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
      const gHalo = uid('gph');
      const halo = `<defs><radialGradient id="${gHalo}" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fff3b8" stop-opacity="0.34"/><stop offset="100%" stop-color="#ff99dc" stop-opacity="0"/></radialGradient></defs><ellipse cx="200" cy="400" rx="158" ry="190" fill="url(#${gHalo})"/>`;
      return halo + renderAiGarmentOverlay('assets/ai-ballgown.png?v=2.0.0', s.c1, s.c2, {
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
      return renderAiGarmentOverlay('assets/ai-jasmine-set.png?v=2.4.0', s.c1, s.c2, {
        sparkleCoords: { stars: [[200, 177, 3.8], [173, 382, 3.0], [227, 396, 3.0]], dots: [[200, 255, 1.3]] }
      }) + `
        <circle cx="200" cy="179" r="5.2" fill="${lighten(s.trim, 0.25)}" stroke="${darken(s.trim, 0.45)}" stroke-width="1.1"/>
        ${filigree('M162,250 Q200,261 238,250', s.trim, 2.0)}`;
    }

    if (s.type === 'snowGown') {
      const collar = `<g filter="url(#garmentShadow)">
        <path d="M174,142 Q156,122 179,119 L193,145 M226,142 Q244,122 221,119 L207,145" fill="#fffdf8" stroke="#c9b4a0" stroke-width="1.35"/>
      </g>`;
      const skirtAi = renderAiGarmentOverlay('assets/ai-dress-bottom.png?v=2.1.0', lighten(s.c2, 0.14), darken(s.c2, 0.20), {
        sparkleCoords: { stars: [[154, 392, 3.8], [248, 412, 3.8]], dots: [[200, 488, 1.3]] }
      });
      const bodiceAi = renderAiGarmentOverlay('assets/ai-top-puff.png?v=2.1.0', lighten(s.c1, 0.24), s.c1);
      const slashes = `<path d="M146,154 L144,174 M153,154 L151,174 M247,154 L249,174 M254,154 L256,174" stroke="${s.trim}" stroke-width="3.2" stroke-linecap="round" opacity="0.92"/>`;
      return collar + skirtAi + bodiceAi + slashes;
    }

    const halo = s.halo ? `<ellipse cx="200" cy="360" rx="146" ry="205" fill="#e8f4ff" opacity="0.16" filter="url(#airbrushGlow)"/>` : '';
    const sp = s.sparkle ? {
      stars: [[146, 342, 4.2], [254, 358, 4.2], [200, 448, 3.8], [122, 514, 3.4], [278, 518, 3.4]],
      dots: [[166, 398, 1.4], [236, 412, 1.4], [182, 488, 1.3], [220, 502, 1.3]]
    } : null;
    return halo + renderAiGarmentOverlay('assets/ai-ballgown.png?v=2.0.0', s.c1, s.c2, { sparkleCoords: sp });
  }

  // -------------------- AI HAUTE COUTURE JACKETS, BOLEROS, FUR COATS & ROYAL CAPES --------------------
  function renderRoyalCapeBack(s) {
    return renderAiGarmentOverlay('assets/ai-royal-cape-back.png?v=2.1.0', s.c1, s.c2) + `
      <g>
        <path d="M64,564 Q200,584 336,564" stroke="${s.trim}" stroke-width="11" fill="none" stroke-linecap="round"/>
        <path d="M68,564 Q200,583 332,564" stroke="#2c1d2e" stroke-width="2.6" stroke-dasharray="2 16" stroke-linecap="round" fill="none" opacity="0.62"/>
        ${filigree('M68,556 Q200,575 332,556', '#f0c766', 1.5)}
      </g>`;
  }

  function renderJacket(s) {
    if (s.type === 'royalCape') {
      const trimLight = s.trim || '#fff7e8';
      return renderAiGarmentOverlay('assets/ai-royal-cape-front.png?v=2.1.0', trimLight, darken(trimLight, 0.22)) + `
        <g filter="url(#garmentShadow)">
          <circle cx="200" cy="158" r="6.8" fill="#ffe48c" stroke="#8a5410" stroke-width="1.4"/>
          <circle cx="200" cy="158" r="3.4" fill="${s.c1}" stroke="#fff4cc" stroke-width="0.9"/>
          ${fairySparkles([[200, 156, 3.2]], [])}
        </g>`;
    }

    if (s.type === 'bolero') {
      return renderAiGarmentOverlay('assets/ai-bolero.png?v=2.4.0', s.c1, s.c2);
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

  // -------------------- ANATOMICAL OPERA GLOVES (WITH REAL LACE TEXTURE!) & HANDLE-HELD HANDBAGS --------------------
  function renderHandAcc(s) {
    const outC = darken(s.c2 || s.c1, 0.44);
    const pearl = lighten(s.c1, 0.56);

    if (s.type === 'operaGloves') {
      const g = uid('glv'), patId = uid('lace');
      // Exact anatomically sculpted left & right opera gloves fitted to measured doll arms, wrists, thumbs & fingers!
      // Upper cuff y=208 [140.5..160.5], elbow y=228 [136.5..158], forearm y=264 [128..146.5],
      // wrist y=288 [123.5..136], palm y=306 [117..135], thumb (130..134, 308..324), tapered fingers down to y=337!
      const leftGlovePath = `
        M140.5,208 Q150.5,212 160.5,208
        C159.5,222 158.5,236 154,252
        C149,268 141,280 136,288
        C135.5,294 136,301 135,307
        C133.5,313 131,320 128.5,323
        C126.5,323 126.5,317 128,311
        C126,318 126.5,328 125.5,335
        C124,337.5 121.5,337.5 121,334
        C120.5,337 118,336.5 117.5,332
        C115.5,330 114.5,323 114.8,315
        C115,307 119,298 123.5,288
        C127,272 130.5,252 134.5,232
        C138,222 139.5,215 140.5,208 Z`;

      const rightGlovePath = `
        M259.5,208 Q249.5,212 239.5,208
        C240.5,222 241.5,236 246,252
        C251,268 259,280 264,288
        C264.5,294 264,301 265,307
        C266.5,313 269,320 271.5,323
        C273.5,323 273.5,317 272,311
        C274,318 273.5,328 274.5,335
        C276,337.5 278.5,337.5 279,334
        C279.5,337 282,336.5 282.5,332
        C284.5,330 285.5,323 285.2,315
        C285,307 281,298 276.5,288
        C273,272 269.5,252 265.5,232
        C262,222 260.5,215 259.5,208 Z`;

      const gL = uid('glvL'), gR = uid('glvR');
      const hiCol = lighten(s.c1, 0.52);
      const midCol = s.c1;
      const shCol = darken(s.c2 || s.c1, 0.24);
      const deepCol = darken(s.c2 || s.c1, 0.44);
      const armCylDefs = `
        <linearGradient id="${gL}" x1="0" y1="0.1" x2="1" y2="0.25">
          <stop offset="0%" stop-color="${deepCol}"/>
          <stop offset="22%" stop-color="${shCol}"/>
          <stop offset="48%" stop-color="${hiCol}"/>
          <stop offset="72%" stop-color="${midCol}"/>
          <stop offset="100%" stop-color="${deepCol}"/>
        </linearGradient>
        <linearGradient id="${gR}" x1="1" y1="0.1" x2="0" y2="0.25">
          <stop offset="0%" stop-color="${deepCol}"/>
          <stop offset="22%" stop-color="${shCol}"/>
          <stop offset="48%" stop-color="${hiCol}"/>
          <stop offset="72%" stop-color="${midCol}"/>
          <stop offset="100%" stop-color="${deepCol}"/>
        </linearGradient>`;

      if (s.lace) {
        // HAUTE COUTURE CHANTILLY FLORAL-VINE LACE OPERA GLOVES!
        const laceStroke = lighten(s.c1, 0.34);
        const meshStroke = darken(s.c2 || s.c1, 0.18);
        return `<g filter="url(#garmentShadow)">
          <defs>
            ${armCylDefs}
            <pattern id="${patId}" width="6.5" height="6.5" patternUnits="userSpaceOnUse">
              <path d="M0,3.25 Q1.6,1.2 3.25,0 Q4.9,1.2 6.5,3.25 Q4.9,5.3 3.25,6.5 Q1.6,5.3 0,3.25 Z" fill="none" stroke="${meshStroke}" stroke-width="0.58" opacity="0.88"/>
              <path d="M0,0 L6.5,6.5 M6.5,0 L0,6.5" fill="none" stroke="${laceStroke}" stroke-width="0.28" opacity="0.48"/>
              <circle cx="3.25" cy="3.25" r="1.15" fill="none" stroke="${laceStroke}" stroke-width="0.52" opacity="0.9"/>
              <circle cx="3.25" cy="3.25" r="0.42" fill="#ffffff" opacity="0.72"/>
              <circle cx="0" cy="0" r="0.52" fill="${meshStroke}" opacity="0.82"/>
            </pattern>
          </defs>
          <!-- Sheer skin-kissed silk tulle base with 3D arm shading -->
          <path d="${leftGlovePath}" fill="url(#${gL})" fill-opacity="0.48"/>
          <path d="${rightGlovePath}" fill="url(#${gR})" fill-opacity="0.48"/>
          <!-- Intricate Chantilly floral lace mesh overlaid cleanly inside arm contour -->
          <path d="${leftGlovePath}" fill="url(#${patId})" stroke="${outC}" stroke-width="0.95" stroke-opacity="0.85"/>
          <path d="${rightGlovePath}" fill="url(#${patId})" stroke="${outC}" stroke-width="0.95" stroke-opacity="0.85"/>
          <!-- Soft vertical sheen & anatomical finger gussets -->
          <path d="M149,215 C144,244 136,274 128,298" stroke="#ffffff" stroke-width="2.2" fill="none" filter="url(#airbrushGlow)" opacity="0.34"/>
          <path d="M251,215 C256,244 264,274 272,298" stroke="#ffffff" stroke-width="2.2" fill="none" filter="url(#airbrushGlow)" opacity="0.34"/>
          <path d="M121.5,314 L121,334 M124.5,312 L124,335 M118,316 L117.8,332" stroke="${outC}" stroke-width="0.6" opacity="0.62"/>
          <path d="M278.5,314 L279,334 M275.5,312 L276,335 M282,316 L282.2,332" stroke="${outC}" stroke-width="0.6" opacity="0.62"/>
          <!-- Delicate scalloped couture lace top cuffs with twin pearl rosettes -->
          <path d="M140.5,208 Q143.8,202.8 147.2,208 Q150.5,202.8 153.8,208 Q157.2,202.8 160.5,208" fill="none" stroke="${outC}" stroke-width="1.6"/>
          <path d="M140.5,208 Q143.8,202.8 147.2,208 Q150.5,202.8 153.8,208 Q157.2,202.8 160.5,208" fill="none" stroke="${s.trim || laceStroke}" stroke-width="0.95"/>
          <path d="M259.5,208 Q256.2,202.8 252.8,208 Q249.5,202.8 246.2,208 Q242.8,202.8 239.5,208" fill="none" stroke="${outC}" stroke-width="1.6"/>
          <path d="M259.5,208 Q256.2,202.8 252.8,208 Q249.5,202.8 246.2,208 Q242.8,202.8 239.5,208" fill="none" stroke="${s.trim || laceStroke}" stroke-width="0.95"/>
          <circle cx="150.5" cy="211" r="2.1" fill="#fffdf8" stroke="${outC}" stroke-width="0.65"/>
          <circle cx="249.5" cy="211" r="2.1" fill="#fffdf8" stroke="${outC}" stroke-width="0.65"/>
          <circle cx="149.8" cy="210.3" r="0.7" fill="#ffffff"/>
          <circle cx="248.8" cy="210.3" r="0.7" fill="#ffffff"/>
        </g>`;
      }

      // HAUTE COUTURE DUCHESS SATIN OPERA GLOVES — 3D cylindrical silk shading, ruched wrist drapery & couture pearl buttons!
      return `<g filter="url(#garmentShadow)">
        <defs>${armCylDefs}</defs>
        <path d="${leftGlovePath}" fill="url(#${gL})" stroke="${outC}" stroke-width="1.0"/>
        <path d="${rightGlovePath}" fill="url(#${gR})" stroke="${outC}" stroke-width="1.0"/>
        <!-- Luminous liquid-silk specular ribbon down outer forearm & knuckles -->
        <path d="M148.5,213 C143.5,244 135.5,274 127.5,300 C125.5,308 124,318 122.5,328" stroke="#ffffff" stroke-width="3.2" fill="none" filter="url(#airbrushGlow)" opacity="0.54" stroke-linecap="round"/>
        <path d="M251.5,213 C256.5,244 264.5,274 272.5,300 C274.5,308 276,318 277.5,328" stroke="#ffffff" stroke-width="3.2" fill="none" filter="url(#airbrushGlow)" opacity="0.54" stroke-linecap="round"/>
        <!-- Inner arm ambient shadow contour -->
        <path d="M157,216 C155,238 148,266 137,286" stroke="${deepCol}" stroke-width="2.1" fill="none" filter="url(#softCrease)" opacity="0.45"/>
        <path d="M243,216 C245,238 252,266 263,286" stroke="${deepCol}" stroke-width="2.1" fill="none" filter="url(#softCrease)" opacity="0.45"/>
        <!-- Delicate satin ruched wrist folds, couture back-of-hand pintuck seams & sculpted fingers -->
        <path d="M132,262 Q139,266 146,263 M128,274 Q134,278 140,275 M125,283 Q131,287 136,284" stroke="${deepCol}" stroke-width="0.72" fill="none" opacity="0.48"/>
        <path d="M133,261 Q139,264.5 145,262 M129,273 Q134,276.5 139,274" stroke="${hiCol}" stroke-width="0.55" fill="none" opacity="0.62"/>
        <path d="M268,262 Q261,266 254,263 M272,274 Q266,278 260,275 M275,283 Q269,287 264,284" stroke="${deepCol}" stroke-width="0.72" fill="none" opacity="0.48"/>
        <path d="M267,261 Q261,264.5 255,262 M271,273 Q266,276.5 261,274" stroke="${hiCol}" stroke-width="0.55" fill="none" opacity="0.62"/>
        <path d="M121.5,313 L121,334 M124.5,311 L124,335 M118,315 L117.8,332" stroke="${deepCol}" stroke-width="0.62" fill="none" opacity="0.55"/>
        <path d="M278.5,313 L279,334 M275.5,311 L276,335 M282,315 L282.2,332" stroke="${deepCol}" stroke-width="0.62" fill="none" opacity="0.55"/>
        <!-- Double-piped gilded couture cuff & 3 lustrous mother-of-pearl opera buttons -->
        ${filigree('M140.5,208 Q150.5,212.2 160.5,208 M259.5,208 Q249.5,212.2 239.5,208', s.trim || '#ffe8a8', 1.35)}
        ${filigree('M140.5,211.5 Q150.5,215 160.5,211.5 M259.5,211.5 Q249.5,215 239.5,211.5', hiCol, 0.65)}
        <circle cx="137.5" cy="272" r="1.45" fill="#fffdf8" stroke="${outC}" stroke-width="0.48"/>
        <circle cx="136.2" cy="278" r="1.45" fill="#fffdf8" stroke="${outC}" stroke-width="0.48"/>
        <circle cx="135" cy="284" r="1.45" fill="#fffdf8" stroke="${outC}" stroke-width="0.48"/>
        <circle cx="262.5" cy="272" r="1.45" fill="#fffdf8" stroke="${outC}" stroke-width="0.48"/>
        <circle cx="263.8" cy="278" r="1.45" fill="#fffdf8" stroke="${outC}" stroke-width="0.48"/>
        <circle cx="265" cy="284" r="1.45" fill="#fffdf8" stroke="${outC}" stroke-width="0.48"/>
      </g>`;
    }

    if (s.type === 'clutch') {
      // DESIGNER HANDBAG HELD NATURALLY BY ITS CURVED HANDLE DIRECTLY ON THE DOLL'S HAND/WRIST!
      // Doll's left hand sits at x=115..134, y=296..336 -> handle arches neatly into her curled fingers at (119..129, 306..328)
      // and the bag body hangs straight down by gravity directly beneath her hand (x=96..148, y=328..366)!
      const g = uid('clt');
      const trim = s.trim || '#f0c766';
      return `<g filter="url(#garmentShadow)">
        <defs>${satinGradDef(g, s.c1, s.c2 || darken(s.c1, 0.2))}</defs>
        <!-- Back arc of curved handbag handle looping over the hand/wrist -->
        <path d="M111,330 C110,308 117,298 124,299 C130,300 134,312 133,330" fill="none" stroke="${darken(trim, 0.45)}" stroke-width="4.4" stroke-linecap="round"/>
        <path d="M111,330 C110,308 117,298 124,299 C130,300 134,312 133,330" fill="none" stroke="${lighten(trim, 0.35)}" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Metallic handle rings attached to top of handbag -->
        <circle cx="111" cy="330" r="3" fill="${lighten(trim, 0.3)}" stroke="${darken(trim, 0.48)}" stroke-width="0.9"/>
        <circle cx="133" cy="330" r="3" fill="${lighten(trim, 0.3)}" stroke="${darken(trim, 0.48)}" stroke-width="0.9"/>
        <!-- Sculpted quilted couture handbag body hanging directly from the handle! -->
        <path d="M101,331 L143,331 C146,331 148,334 148.5,338 L150,362 C150,366 147,369 143,369 L101,369 C97,369 94,366 94,362 L95.5,338 C96,334 98,331 101,331 Z"
              fill="url(#${g})" stroke="${outC}" stroke-width="1.45"/>
        <!-- Subtle diamond quilting stitch pattern -->
        <path d="M102,334 L122,366 M114,334 L134,366 M126,334 L144,364 M142,334 L122,366 M130,334 L110,366 M118,334 L100,364" stroke="${outC}" stroke-width="0.65" opacity="0.28"/>
        <!-- Glossy airbrushed flap sheen -->
        <rect x="98" y="334" width="48" height="12" rx="4" fill="${pearl}" opacity="0.34" filter="url(#airbrushGlow)"/>
        <!-- Pointed envelope flap + gilded turn-lock clasp -->
        <path d="M96,334 L122,350 L148,334" fill="none" stroke="${outC}" stroke-width="2.2"/>
        ${filigree('M97,334 L122,349 L147,334', trim, 1.45)}
        <polygon points="122,344 126.5,349.5 122,355 117.5,349.5" fill="${lighten(trim, 0.45)}" stroke="${darken(trim, 0.48)}" stroke-width="0.9"/>
        <!-- Little golden hanging bag charm -->
        <line x1="133" y1="333" x2="137" y2="345" stroke="${trim}" stroke-width="1.2"/>
        <circle cx="137" cy="347" r="2.6" fill="${lighten(trim, 0.4)}" stroke="${darken(trim, 0.45)}" stroke-width="0.7"/>
        ${fairySparkles([[122, 349, 3.2]], [[111, 330, 1], [133, 330, 1]])}
      </g>`;
    }

    // Pavé Gold / Diamond Tennis Bracelets snugly fitted to exact measured wrists ([124..135] & [265..276] at y=287..293)
    const bOut = darken(s.c1, 0.46);
    const bHi = lighten(s.c1, 0.55);
    return `<g filter="url(#garmentShadow)">
      ${filigree('M124,286.5 Q129.5,289.2 135.2,287.8 M123.2,290.8 Q129,293.5 134.8,292', s.c1, 2.1)}
      ${filigree('M276,286.5 Q270.5,289.2 264.8,287.8 M276.8,290.8 Q271,293.5 265.2,292', s.c1, 2.1)}
      ${[125.8, 129.5, 133.2].map(x => `<circle cx="${x}" cy="${(288.2 + (x - 129.5) * 0.14).toFixed(1)}" r="1.35" fill="#ffffff" stroke="${bOut}" stroke-width="0.45"/>`).join('')}
      ${[274.2, 270.5, 266.8].map(x => `<circle cx="${x}" cy="${(288.2 + (270.5 - x) * 0.14).toFixed(1)}" r="1.35" fill="#ffffff" stroke="${bOut}" stroke-width="0.45"/>`).join('')}
      <circle cx="129.5" cy="291.6" r="1.7" fill="${bHi}" stroke="${bOut}" stroke-width="0.5"/>
      <circle cx="270.5" cy="291.6" r="1.7" fill="${bHi}" stroke="${bOut}" stroke-width="0.5"/>
      ${fairySparkles([[129.5, 289, 3.0], [270.5, 289, 3.0]], [[126, 292, 0.9], [274, 292, 0.9]])}
    </g>`;
  }

  // -------------------- HAUTE COUTURE ARCHITECTURAL STILETTOS & JEWELED STRAPPY SANDALS (EXACT MEASURED FIT!) --------------------
  function renderShoes(s) {
    const g = uid('sh'), gSole = uid('shS');
    const outC = darken(s.c2 || s.c1, 0.50);
    const heelC = darken(s.c2 || s.c1, 0.62);
    const hiC = lighten(s.c1, 0.72);
    const trim = s.trim || '#ffe8a8';
    const sp = s.sparkle ? fairySparkles([[184, 569, 3.6], [216, 569, 3.6]], [[179, 576, 1.0], [221, 576, 1.0], [185, 539, 0.9], [215, 539, 0.9]]) : '';

    const shoeDefs = `
      <linearGradient id="${g}" x1="0.15" y1="0" x2="0.85" y2="1">
        <stop offset="0%" stop-color="${hiC}"/>
        <stop offset="28%" stop-color="${s.c1}"/>
        <stop offset="72%" stop-color="${s.c2 || darken(s.c1, 0.2)}"/>
        <stop offset="100%" stop-color="${outC}"/>
      </linearGradient>
      <linearGradient id="${gSole}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${heelC}"/>
        <stop offset="65%" stop-color="#2a0a14"/>
        <stop offset="100%" stop-color="#9e1b38"/>
      </linearGradient>`;

    if (s.type === 'strappy') {
      return `<g filter="url(#garmentShadow)">
        <defs>${shoeDefs}</defs>
        <!-- Slender architectural stiletto heels tucked neatly behind arches -->
        <path d="M189.2,542 L192.2,568.5 L189.4,569.6 L186.8,544 Z" fill="url(#${gSole})" stroke="${outC}" stroke-width="0.65"/>
        <path d="M210.8,542 L207.8,568.5 L210.6,569.6 L213.2,544 Z" fill="url(#${gSole})" stroke="${outC}" stroke-width="0.65"/>
        <rect x="189.2" y="567.6" width="3.0" height="2.0" rx="0.5" fill="${trim}"/>
        <rect x="207.8" y="567.6" width="3.0" height="2.0" rx="0.5" fill="${trim}"/>
        <!-- Exact-fit beveled lacquer footbed (ends cleanly at y=581.5 matching measured toe tips!) -->
        <path d="M173.2,571.5 C173,577.8 177.8,581.4 184,582 C190.2,581.4 195,577.8 194.6,571.5 Q184,576.2 173.2,571.5 Z" fill="url(#${gSole})" stroke="${outC}" stroke-width="0.9"/>
        <path d="M226.8,571.5 C227,577.8 222.2,581.4 216,582 C209.8,581.4 205,577.8 205.4,571.5 Q216,576.2 226.8,571.5 Z" fill="url(#${gSole})" stroke="${outC}" stroke-width="0.9"/>
        <path d="M174.5,575.5 Q184,579.6 193.5,575.5 M225.5,575.5 Q216,579.6 206.5,575.5" fill="none" stroke="${trim}" stroke-width="0.7" opacity="0.8"/>
        <!-- Contoured satin ankle cuff aligned to measured ankles [177..193] & [207..223] -->
        <path d="M176.8,537.5 Q185,541.8 193.2,537.5 L193,542.4 Q185,546.4 177,542.4 Z" fill="url(#${g})" stroke="${outC}" stroke-width="0.82"/>
        <path d="M223.2,537.5 Q215,541.8 206.8,537.5 L207,542.4 Q215,546.4 223,542.4 Z" fill="url(#${g})" stroke="${outC}" stroke-width="0.82"/>
        <rect x="174.8" y="537.4" width="3.6" height="5.0" rx="1.1" fill="${trim}" stroke="${darken(trim, 0.48)}" stroke-width="0.65"/>
        <rect x="221.6" y="537.4" width="3.6" height="5.0" rx="1.1" fill="${trim}" stroke="${darken(trim, 0.48)}" stroke-width="0.65"/>
        <circle cx="176.6" cy="539.9" r="0.85" fill="#ffffff"/>
        <circle cx="223.4" cy="539.9" r="0.85" fill="#ffffff"/>
        <!-- Crisscross crystal-edged couture instep ribbons -->
        <path d="M177.2,542.2 C182.5,550 189,555.5 194,564.2 M192.8,542.2 C187.5,550 181,555.5 174,564.2" fill="none" stroke="${outC}" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M222.8,542.2 C217.5,550 211,555.5 206,564.2 M207.2,542.2 C212.5,550 219,555.5 226,564.2" fill="none" stroke="${outC}" stroke-width="2.8" stroke-linecap="round"/>
        ${filigree('M177.2,542.2 C182.5,550 189,555.5 194,564.2 M192.8,542.2 C187.5,550 181,555.5 174,564.2', s.c1, 1.7)}
        ${filigree('M222.8,542.2 C217.5,550 211,555.5 206,564.2 M207.2,542.2 C212.5,550 219,555.5 226,564.2', s.c1, 1.7)}
        ${filigree('M177.2,542.2 C182.5,550 189,555.5 194,564.2 M192.8,542.2 C187.5,550 181,555.5 174,564.2', trim, 0.7)}
        ${filigree('M222.8,542.2 C217.5,550 211,555.5 206,564.2 M207.2,542.2 C212.5,550 219,555.5 226,564.2', trim, 0.7)}
        <!-- Sculpted glossy forefoot strap with central diamond pavé clasp -->
        <path d="M172.8,564.2 Q184,558.4 195,564.2 L194.6,571.4 Q184,566.6 173.4,571.4 Z" fill="url(#${g})" stroke="${outC}" stroke-width="0.9"/>
        <path d="M227.2,564.2 Q216,558.4 205,564.2 L205.4,571.4 Q216,566.6 226.6,571.4 Z" fill="url(#${g})" stroke="${outC}" stroke-width="0.9"/>
        <path d="M175,565.2 Q184,561.2 193,565.2 M225,565.2 Q216,561.2 207,565.2" fill="none" stroke="#ffffff" stroke-width="1.1" opacity="0.78" stroke-linecap="round"/>
        <polygon points="184,561.4 186.8,564.8 184,568.2 181.2,564.8" fill="#fffdf8" stroke="${outC}" stroke-width="0.62"/>
        <polygon points="216,561.4 218.8,564.8 216,568.2 213.2,564.8" fill="#fffdf8" stroke="${outC}" stroke-width="0.62"/>
        ${sp}
      </g>`;
    }

    // ARCHITECTURAL DESIGNER D'ORSAY STILETTO PUMPS — exact measured fit to y=582, glossy highlight, red-lacquer sole & crystal brooch!
    return `<g filter="url(#garmentShadow)">
      <defs>${shoeDefs}</defs>
      <!-- Sculpted tapered stiletto heels -->
      <path d="M189.4,543 L192.6,568.5 L189.6,570 L187,545 Z" fill="url(#${gSole})" stroke="${outC}" stroke-width="0.7"/>
      <path d="M210.6,543 L207.4,568.5 L210.4,570 L213,545 Z" fill="url(#${gSole})" stroke="${outC}" stroke-width="0.7"/>
      <rect x="189.4" y="567.8" width="3.0" height="2.0" rx="0.5" fill="${trim}"/>
      <rect x="207.6" y="567.8" width="3.0" height="2.0" rx="0.5" fill="${trim}"/>
      <!-- Slender ankle strap aligned to measured ankles -->
      <path d="M177,539 Q185,543.2 193,539" fill="none" stroke="${outC}" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M177,539 Q185,543.2 193,539" fill="none" stroke="${s.c1}" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M178,538.9 Q185,542.4 192,538.9" fill="none" stroke="#ffffff" stroke-width="0.55" opacity="0.7" stroke-linecap="round"/>
      <path d="M223,539 Q215,543.2 207,539" fill="none" stroke="${outC}" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M223,539 Q215,543.2 207,539" fill="none" stroke="${s.c1}" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M222,538.9 Q215,542.4 208,538.9" fill="none" stroke="#ffffff" stroke-width="0.55" opacity="0.7" stroke-linecap="round"/>
      <circle cx="176.4" cy="539.4" r="1.75" fill="${trim}" stroke="${outC}" stroke-width="0.52"/>
      <circle cx="223.6" cy="539.4" r="1.75" fill="${trim}" stroke="${outC}" stroke-width="0.52"/>
      <!-- Sculpted pointed-almond couture pump body hugging measured foot [173..195] x [551..582.5] -->
      <path d="M174.6,551 C176,559.5 178.8,566.8 184,568.5 C189.2,566.8 192,559.5 193.4,551
               C195.4,559.5 195.6,569 193,575.5 C190.6,580 187.2,582.2 184,582.8
               C180.8,582.2 177.4,580 175,575.5 C172.4,569 172.6,559.5 174.6,551 Z"
            fill="url(#${g})" stroke="${outC}" stroke-width="1.05"/>
      <path d="M225.4,551 C224,559.5 221.2,566.8 216,568.5 C210.8,566.8 208,559.5 206.6,551
               C204.6,559.5 204.4,569 207,575.5 C209.4,580 212.8,582.2 216,582.8
               C219.2,582.2 222.6,580 225,575.5 C227.6,569 227.4,559.5 225.4,551 Z"
            fill="url(#${g})" stroke="${outC}" stroke-width="1.05"/>
      <!-- Designer crimson-lacquer sole lip -->
      <path d="M175,575.8 C177.6,580.4 180.8,582.6 184,583.2 C187.2,582.6 190.4,580.4 193,575.8" fill="none" stroke="#8a1834" stroke-width="1.55" stroke-linecap="round"/>
      <path d="M225,575.8 C222.4,580.4 219.2,582.6 216,583.2 C212.8,582.6 209.6,580.4 207,575.8" fill="none" stroke="#8a1834" stroke-width="1.55" stroke-linecap="round"/>
      <!-- Liquid-gloss patent specular reflection -->
      <ellipse cx="181.6" cy="574" rx="3.4" ry="4.8" transform="rotate(-12 181.6 574)" fill="#ffffff" opacity="0.48" filter="url(#airbrushGlow)"/>
      <ellipse cx="218.4" cy="574" rx="3.4" ry="4.8" transform="rotate(12 218.4 574)" fill="#ffffff" opacity="0.48" filter="url(#airbrushGlow)"/>
      <path d="M176.6,566 Q184,571.5 191.4,566 M223.4,566 Q216,571.5 208.6,566" fill="none" stroke="#ffffff" stroke-width="1.05" opacity="0.84" stroke-linecap="round"/>
      <!-- Faceted couture crystal brooch at vamp -->
      <polygon points="184,565.2 187.6,569.4 184,573.6 180.4,569.4" fill="#fffdf8" stroke="${outC}" stroke-width="0.72"/>
      <polygon points="184,566.8 186,569.4 184,572 182,569.4" fill="${hiC}" opacity="0.88"/>
      <polygon points="216,565.2 219.6,569.4 216,573.6 212.4,569.4" fill="#fffdf8" stroke="${outC}" stroke-width="0.72"/>
      <polygon points="216,566.8 218,569.4 216,572 214,569.4" fill="${hiC}" opacity="0.88"/>
      ${sp}
    </g>`;
  }

  // -------------------- HAUTE JOAILLERIE: NECKLACES, EARRINGS, GLASSES & HAIR ACC (EXACT MEASURED FIT!) --------------------
  function renderNecklace(s) {
    const outM = darken(s.c1, 0.46);
    const hiM = lighten(s.c1, 0.56);
    const gGem = uid('ngm');
    if (s.type === 'choker') {
      return `<g filter="url(#garmentShadow)">
        <defs>
          <radialGradient id="${gGem}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="32%" stop-color="${lighten(s.gem, 0.35)}"/>
            <stop offset="78%" stop-color="${s.gem}"/>
            <stop offset="100%" stop-color="${darken(s.gem, 0.45)}"/>
          </radialGradient>
        </defs>
        <!-- Contoured velvet/gold collar band hugging exact neck [185..215] at y=131 -->
        <path d="M185.5,130.5 Q200,138 214.5,130.5 L214,134.5 Q200,141.8 186,134.5 Z" fill="${s.c1}" stroke="${outM}" stroke-width="0.9"/>
        ${filigree('M186,131.5 Q200,138.8 214,131.5', hiM, 0.9)}
        ${[191, 195.5, 204.5, 209].map(x => `<circle cx="${x}" cy="${(134.6 + (1 - Math.abs(x - 200) / 14) * 2.2).toFixed(1)}" r="1.25" fill="#ffffff" stroke="${outM}" stroke-width="0.4"/>`).join('')}
        <!-- Halo-set faceted royal pendant -->
        <polygon points="200,134.5 206.2,142.8 200,151.2 193.8,142.8" fill="${hiM}" stroke="${outM}" stroke-width="0.95"/>
        <polygon points="200,136.5 204.5,142.8 200,149.2 195.5,142.8" fill="url(#${gGem})" stroke="#ffffff" stroke-width="0.55"/>
        <polygon points="200,138.5 202.4,142.8 200,146.5 197.6,142.8" fill="#ffffff" opacity="0.65"/>
        ${s.royalDrop ? `<path d="M200,151.5 L200,154.5" stroke="${hiM}" stroke-width="1.2"/><polygon points="200,154 204.8,160.8 200,167.5 195.2,160.8" fill="url(#${gGem})" stroke="${outM}" stroke-width="0.85"/><circle cx="198.8" cy="158.8" r="1.35" fill="#ffffff" opacity="0.9"/>` : ''}
        ${fairySparkles([[200, 141.5, 3.8]], [[191, 136, 1.0], [209, 136, 1.0]])}
      </g>`;
    }
    if (s.type === 'pearls') {
      const pts = [[185.5,132.5,2.4],[189.5,137.2,2.6],[194.5,140.5,2.9],[200,142,3.4],[205.5,140.5,2.9],[210.5,137.2,2.6],[214.5,132.5,2.4]];
      return `<g filter="url(#garmentShadow)">
        <path d="M185.5,132.5 Q200,144 214.5,132.5" fill="none" stroke="#d8c4ba" stroke-width="1.1" opacity="0.7"/>
        ${pts.map(([x,y,r]) =>
          `<circle cx="${x}" cy="${y}" r="${r}" fill="${s.c1}" stroke="#a88c82" stroke-width="0.75"/>
           <circle cx="${(x - r*0.28).toFixed(1)}" cy="${(y - r*0.28).toFixed(1)}" r="${(r*0.36).toFixed(1)}" fill="#ffffff" opacity="0.95"/>
           <circle cx="${(x + r*0.24).toFixed(1)}" cy="${(y + r*0.26).toFixed(1)}" r="${(r*0.18).toFixed(1)}" fill="#ffe8f0" opacity="0.65"/>`
        ).join('')}
        ${fairySparkles([[200, 140.5, 2.8]], [])}
      </g>`;
    }
    return `<g filter="url(#garmentShadow)">
      <defs>
        <radialGradient id="${gGem}" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="35%" stop-color="${lighten(s.gem, 0.3)}"/>
          <stop offset="80%" stop-color="${s.gem}"/>
          <stop offset="100%" stop-color="${darken(s.gem, 0.45)}"/>
        </radialGradient>
      </defs>
      ${filigree('M185.5,132 Q200,154 214.5,132', s.c1, 1.35)}
      <path d="M187,134 Q200,152 213,134" fill="none" stroke="${hiM}" stroke-width="0.75" stroke-dasharray="1.4 2.4" opacity="0.88"/>
      <circle cx="200" cy="147.8" r="6.0" fill="${hiM}" stroke="${outM}" stroke-width="1.15"/>
      <circle cx="200" cy="147.8" r="4.5" fill="url(#${gGem})" stroke="#ffffff" stroke-width="0.65"/>
      <circle cx="198.2" cy="145.8" r="1.6" fill="#ffffff" opacity="0.92"/>
      ${fairySparkles([[200, 145.5, 3.4]], [[194, 142, 0.9], [206, 142, 0.9]])}
    </g>`;
  }

  function renderEarrings(s) {
    // Fitted strictly to exact measured earlobes: (174.2, 92.2) & (225.8, 92.2)!
    const outM = darken(s.c1, 0.46);
    const hiM = lighten(s.c1, 0.55);
    if (s.type === 'hoops') {
      return `<g filter="url(#garmentShadow)">
        ${[174.2, 225.8].map(ex => `
          <circle cx="${ex}" cy="92.2" r="1.7" fill="${hiM}" stroke="${outM}" stroke-width="0.6"/>
          <ellipse cx="${ex}" cy="97.8" rx="4.6" ry="5.6" fill="none" stroke="${outM}" stroke-width="2.7"/>
          <ellipse cx="${ex}" cy="97.8" rx="4.6" ry="5.6" fill="none" stroke="${s.c1}" stroke-width="1.6"/>
          <path d="M${(ex - 2.6).toFixed(1)},94.5 A4.6,5.6 0 0,0 ${(ex - 1.2).toFixed(1)},102.5" fill="none" stroke="#ffffff" stroke-width="0.75" opacity="0.85" stroke-linecap="round"/>
        `).join('')}
        ${fairySparkles([[174.2, 102.5, 2.2], [225.8, 102.5, 2.2]], [])}
      </g>`;
    }
    if (s.type === 'pearls') {
      return `<g filter="url(#garmentShadow)">
        ${[174.2, 225.8].map(ex => `
          <circle cx="${ex}" cy="92.0" r="1.6" fill="#ffe49e" stroke="#8a5e18" stroke-width="0.5"/>
          <circle cx="${ex}" cy="96.2" r="3.4" fill="${s.c1}" stroke="#a88c82" stroke-width="0.75"/>
          <circle cx="${(ex - 1.0).toFixed(1)}" cy="95.0" r="1.25" fill="#ffffff" opacity="0.95"/>
        `).join('')}
      </g>`;
    }
    const gEg = uid('egm');
    return `<g filter="url(#garmentShadow)">
      <defs>
        <radialGradient id="${gEg}" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="35%" stop-color="${lighten(s.gem, 0.3)}"/>
          <stop offset="85%" stop-color="${s.gem}"/>
          <stop offset="100%" stop-color="${darken(s.gem, 0.45)}"/>
        </radialGradient>
      </defs>
      ${[174.2, 225.8].map(ex => `
        <circle cx="${ex}" cy="91.8" r="1.8" fill="${hiM}" stroke="${outM}" stroke-width="0.6"/>
        <line x1="${ex}" y1="93.5" x2="${ex}" y2="95.5" stroke="${hiM}" stroke-width="1.0"/>
        <polygon points="${ex},94.8 ${(ex + 3.8).toFixed(1)},101.2 ${ex},107.6 ${(ex - 3.8).toFixed(1)},101.2" fill="url(#${gEg})" stroke="${outM}" stroke-width="0.85"/>
        <polygon points="${ex},97.0 ${(ex + 1.8).toFixed(1)},101.2 ${ex},104.8 ${(ex - 1.8).toFixed(1)},101.2" fill="#ffffff" opacity="0.65"/>
      `).join('')}
      ${fairySparkles([[174.2, 100.5, 2.5], [225.8, 100.5, 2.5]], [])}
    </g>`;
  }

  function renderGlasses(s) {
    // Precision-aligned to measured eyes & temples ([173..227], y=77..90)!
    const outF = darken(s.frame, 0.38);
    const hiF = lighten(s.frame, 0.42);
    if (s.type === 'heart') {
      return `<g filter="url(#garmentShadow)">
        <line x1="172.5" y1="81" x2="177" y2="82" stroke="${outF}" stroke-width="2.1"/>
        <line x1="227.5" y1="81" x2="223" y2="82" stroke="${outF}" stroke-width="2.1"/>
        <g stroke="${s.frame}" stroke-width="2.0" fill="${s.lens}">
          <path d="M186.5,91.5 C176,85 176,77.2 181.8,77.2 C184.6,77.2 186.5,80 186.5,81 C186.5,80 188.4,77.2 191.2,77.2 C197,77.2 197,85 186.5,91.5 Z"/>
          <path d="M213.5,91.5 C203,85 203,77.2 208.8,77.2 C211.6,77.2 213.5,80 213.5,81 C213.5,80 215.4,77.2 218.2,77.2 C224,77.2 224,85 213.5,91.5 Z"/>
          <path d="M196.2,82 Q200,80.2 203.8,82" fill="none" stroke-width="1.8"/>
        </g>
        <path d="M180,80 L184.8,85.2 M207,80 L211.8,85.2" stroke="#ffffff" stroke-width="1.5" opacity="0.8" stroke-linecap="round"/>
        <circle cx="177.2" cy="81.6" r="1.1" fill="${hiF}"/>
        <circle cx="222.8" cy="81.6" r="1.1" fill="${hiF}"/>
      </g>`;
    }
    if (s.type === 'catEye') {
      return `<g filter="url(#garmentShadow)">
        <line x1="172" y1="80" x2="175" y2="81" stroke="${outF}" stroke-width="2.0"/>
        <line x1="228" y1="80" x2="225" y2="81" stroke="${outF}" stroke-width="2.0"/>
        <g stroke="${s.frame}" stroke-width="2.1" fill="${s.lens}">
          <path d="M173.5,77.8 L196.2,81 Q195.2,90.5 185.5,90.5 Q176,89.6 173.5,77.8 Z"/>
          <path d="M226.5,77.8 L203.8,81 Q204.8,90.5 214.5,90.5 Q224,89.6 226.5,77.8 Z"/>
          <path d="M196,82 Q200,80 204,82" fill="none" stroke-width="1.8"/>
        </g>
        <path d="M178,80.8 L184.8,87.6 M209.5,80.8 L216.2,87.6" stroke="#ffffff" stroke-width="1.55" opacity="0.72" stroke-linecap="round"/>
        <circle cx="175.4" cy="79.4" r="1.2" fill="${hiF}"/>
        <circle cx="224.6" cy="79.4" r="1.2" fill="${hiF}"/>
      </g>`;
    }
    return `<g filter="url(#garmentShadow)">
      <line x1="172" y1="82" x2="175" y2="82" stroke="${outF}" stroke-width="2.1"/>
      <line x1="228" y1="82" x2="225" y2="82" stroke="${outF}" stroke-width="2.1"/>
      <g stroke="${s.frame}" stroke-width="2.1" fill="${s.lens}">
        <rect x="174.5" y="78" width="21.8" height="13.2" rx="5.5"/>
        <rect x="203.7" y="78" width="21.8" height="13.2" rx="5.5"/>
        <path d="M196.3,82.8 Q200,81 203.7,82.8" fill="none" stroke-width="1.8"/>
      </g>
      <path d="M178.2,80.2 L185.5,88.2 M207.8,80.2 L215.1,88.2" stroke="#ffffff" stroke-width="1.5" opacity="0.65" stroke-linecap="round"/>
      <circle cx="176.2" cy="81.6" r="1.1" fill="${hiF}"/>
      <circle cx="223.8" cy="81.6" r="1.1" fill="${hiF}"/>
    </g>`;
  }

  function renderHairAcc(s) {
    // Seated cleanly along measured crown top (y=38..47, x=174..226)!
    if (s.type === 'tiara' || s.type === 'royalCrown') {
      const h = s.type === 'royalCrown' ? 23 : 17;
      const g = uid('crn'), gGm = uid('cgm');
      const rim = darken(s.c2, 0.52);
      const hiM = lighten(s.c1, 0.45);
      return `<g filter="url(#garmentShadow)">
        <defs>
          ${satinGradDef(g, s.c1, s.c2)}
          <radialGradient id="${gGm}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="35%" stop-color="${lighten(s.gem, 0.35)}"/>
            <stop offset="82%" stop-color="${s.gem}"/>
            <stop offset="100%" stop-color="${darken(s.gem, 0.45)}"/>
          </radialGradient>
        </defs>
        <!-- Arched royal filigree base hugging skull top -->
        <path d="M174,47.2 Q187,39 200,${46 - h} Q213,39 226,47.2" fill="none" stroke="${rim}" stroke-width="1.2" opacity="0.5"/>
        <path d="M173.5,47.5 L179.5,${46.5 - h + 6} L190,41.2 L200,${46.5 - h} L210,41.2 L220.5,${46.5 - h + 6} L226.5,47.5 Q200,53 173.5,47.5 Z" fill="url(#${g})" stroke="${rim}" stroke-width="1.45" stroke-linejoin="round"/>
        <circle cx="200" cy="${46.5 - h}" r="2.2" fill="#fffdf8" stroke="${rim}" stroke-width="0.65"/>
        <circle cx="179.5" cy="${46.5 - h + 6}" r="1.75" fill="#fffdf8" stroke="${rim}" stroke-width="0.6"/>
        <circle cx="220.5" cy="${46.5 - h + 6}" r="1.75" fill="#fffdf8" stroke="${rim}" stroke-width="0.6"/>
        ${filigree(`M175.5,46.6 Q200,51.2 224.5,46.6`, hiM, 1.35)}
        <!-- Faceted central sovereign gem + side cabochons -->
        <polygon points="200,${46.5 - h + 3.5} 204.6,${46.5 - h + 9} 200,${46.5 - h + 14.5} 195.4,${46.5 - h + 9}" fill="url(#${gGm})" stroke="#ffffff" stroke-width="0.8"/>
        <polygon points="200,${46.5 - h + 5.8} 202.2,${46.5 - h + 9} 200,${46.5 - h + 12.2} 197.8,${46.5 - h + 9}" fill="#ffffff" opacity="0.55"/>
        <circle cx="185" cy="43.5" r="2.5" fill="url(#${gGm})" stroke="#ffffff" stroke-width="0.7"/>
        <circle cx="215" cy="43.5" r="2.5" fill="url(#${gGm})" stroke="#ffffff" stroke-width="0.7"/>
        <circle cx="192.5" cy="45.2" r="1.4" fill="#fffdf8"/>
        <circle cx="207.5" cy="45.2" r="1.4" fill="#fffdf8"/>
        ${fairySparkles([[200, 46.5 - h + 1, 4.4], [183, 39.5, 2.8], [217, 39.5, 2.8]], [])}
      </g>`;
    }
    if (s.type === 'bow') {
      const g = uid('bow');
      const bOut = darken(s.c2, 0.42);
      return `<g filter="url(#garmentShadow)">
        <defs>${satinGradDef(g, s.c1, s.c2)}</defs>
        <!-- Flowing satin ribbon tails behind bow -->
        <path d="M196,42 L183,54 L189,55 L199,44 Z M204,42 L217,54 L211,55 L201,44 Z" fill="url(#${g})" stroke="${bOut}" stroke-width="0.95"/>
        <path d="M200,39.5 L176.5,27 C171,35.5 173,46 184.5,46 Z" fill="url(#${g})" stroke="${bOut}" stroke-width="1.25"/>
        <path d="M200,39.5 L223.5,27 C229,35.5 227,46 215.5,46 Z" fill="url(#${g})" stroke="${bOut}" stroke-width="1.25"/>
        <path d="M196,39.5 L181,35.5 M204,39.5 L219,35.5" stroke="${bOut}" stroke-width="0.85" opacity="0.55"/>
        <ellipse cx="184.5" cy="36" rx="5.2" ry="2.8" fill="#ffffff" opacity="0.48" filter="url(#airbrushGlow)"/>
        <ellipse cx="215.5" cy="36" rx="5.2" ry="2.8" fill="#ffffff" opacity="0.48" filter="url(#airbrushGlow)"/>
        <circle cx="200" cy="40.2" r="4.8" fill="#fff8fb" stroke="${bOut}" stroke-width="1.15"/>
        <circle cx="198.5" cy="38.8" r="1.5" fill="#ffffff"/>
      </g>`;
    }
    if (s.type === 'flowers') {
      return `<g filter="url(#garmentShadow)">
        <path d="M176,46 Q200,37 224,46" fill="none" stroke="#3c8a56" stroke-width="2.2" stroke-linecap="round"/>
        ${paintedBlossom(179, 45.5, 5.2, s.c1, s.c2, 30)}
        ${paintedBlossom(193, 40.5, 5.5, '#ffc2dc', s.c2, 24)}
        ${paintedBlossom(207, 40.5, 5.5, s.c1, s.c2, 24)}
        ${paintedBlossom(221, 45.5, 5.2, '#ffc2dc', s.c2, 30)}
        ${fairySparkles([[200, 35.5, 3.4]], [[186, 42, 1.0], [214, 42, 1.0]])}
      </g>`;
    }
    return `<g filter="url(#garmentShadow)">
      <path d="M179,43.5 l2.4,5.6 l5.6,2.4 l-5.6,2.4 l-2.4,5.6 l-2.4,-5.6 l-5.6,-2.4 l5.6,-2.4 Z" fill="${s.c1}" stroke="#a86e18" stroke-width="0.95"/>
      <path d="M221,43.5 l2.4,5.6 l5.6,2.4 l-5.6,2.4 l-2.4,5.6 l-2.4,-5.6 l-5.6,-2.4 l5.6,-2.4 Z" fill="${s.c1}" stroke="#a86e18" stroke-width="0.95"/>
      <circle cx="179" cy="51.5" r="1.6" fill="#ffffff" opacity="0.9"/>
      <circle cx="221" cy="51.5" r="1.6" fill="#ffffff" opacity="0.9"/>
      ${fairySparkles([[179, 51.5, 3.4], [221, 51.5, 3.4]], [])}
    </g>`;
  }

  function renderThumbnail(item, itemVariants) {
    const viewBoxes = {
      hair: '104 6 196 244',
      hairAcc: '160 18 80 50',
      glasses: '166 68 68 34',
      earrings: '160 80 80 34',
      necklace: '172 122 56 48',
      top: '132 114 136 148',
      dressTop: '132 136 136 122',
      jacket: '112 118 176 202',
      bottom: '105 220 190 340',
      dressBottom: '12 220 376 372',
      fullDress: '12 128 376 466',
      lingerie: '140 135 120 235',
      gloves: '108 202 184 146',
      bag: '84 290 78 90',
      handAcc: '112 272 176 34',
      shoes: '166 534 68 58',
      wings: '10 68 380 272'
    };
    const vb = viewBoxes[item.slot] || '0 0 400 600';
    const eq = {};
    eq[item.slot] = item.id;
    return `<svg viewBox="${vb}" class="item-thumb-svg" xmlns="http://www.w3.org/2000/svg">${SHARED_DEFS}${renderBackLayer(eq, itemVariants)}${renderFrontLayer(eq, itemVariants)}</svg>`;
  }

  function renderFullDollSvg(equipped, itemVariants) {
    return `
      <svg class="doll-svg" viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">
        ${SHARED_DEFS}
        <g class="layer-back">${renderBackLayer(equipped, itemVariants)}</g>
        <image href="assets/doll-base.png" x="0" y="0" width="400" height="600" preserveAspectRatio="xMidYMid meet"/>
        <g class="layer-front">${renderFrontLayer(equipped, itemVariants)}</g>
      </svg>`;
  }

  return { renderFullDollSvg, renderThumbnail };
})();
