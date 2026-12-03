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
      <!-- AI PAINTERLY BLONDE HAIR TEXTURE COMPOSITE (tex ON TOP of SourceGraphic -> 100% vibrant hair color + AI strands!) -->
      <filter id="aiHairTexture" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x="100" y="0" width="200" height="400" color-interpolation-filters="sRGB">
        <feImage href="assets/tex-hair-blonde.jpg?v=1.8.0" x="132" y="18" width="136" height="350" preserveAspectRatio="xMidYMid slice" result="hTex"/>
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
      <!-- AI LUXURY SILK SATIN FABRIC TEXTURE COMPOSITE (tex ON TOP -> preserves exact rich colors + silk folds!) -->
      <filter id="aiSilkTexture" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x="35" y="110" width="330" height="485" color-interpolation-filters="sRGB">
        <feImage href="assets/tex-silk-satin.jpg?v=1.8.0" x="55" y="120" width="290" height="460" preserveAspectRatio="xMidYMid slice" result="sTex"/>
        <feComponentTransfer in="sTex" result="sTexSoft">
          <feFuncA type="linear" slope="0.52"/>
        </feComponentTransfer>
        <feBlend in="sTexSoft" in2="SourceGraphic" mode="soft-light" result="sMix"/>
        <feComposite in="sMix" in2="SourceAlpha" operator="in" result="sClip"/>
        <feDropShadow in="sClip" dx="0" dy="3.2" stdDeviation="2.6" flood-color="#260c1f" flood-opacity="0.34"/>
      </filter>
      <!-- AI ROYAL BROCADE & COUTURE GOWN TEXTURE COMPOSITE (keeps vibrant dress colors + luminous damask shimmer!) -->
      <filter id="aiBrocadeTexture" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x="30" y="110" width="340" height="490" color-interpolation-filters="sRGB">
        <feImage href="assets/tex-silk-satin.jpg?v=1.8.0" x="50" y="120" width="300" height="470" preserveAspectRatio="xMidYMid slice" result="gSilk"/>
        <feImage href="assets/tex-royal-brocade.jpg?v=1.8.0" x="85" y="140" width="230" height="440" preserveAspectRatio="xMidYMid slice" result="gBroc"/>
        <feComponentTransfer in="gSilk" result="gSilkSoft">
          <feFuncA type="linear" slope="0.48"/>
        </feComponentTransfer>
        <feBlend in="gSilkSoft" in2="SourceGraphic" mode="soft-light" result="gS1"/>
        <feComponentTransfer in="gBroc" result="gBrocSoft">
          <feFuncA type="linear" slope="0.34"/>
        </feComponentTransfer>
        <feBlend in="gBrocSoft" in2="gS1" mode="soft-light" result="gMix"/>
        <feComposite in="gMix" in2="SourceAlpha" operator="in" result="gClip"/>
        <feDropShadow in="gClip" dx="0" dy="3.4" stdDeviation="2.8" flood-color="#260c1f" flood-opacity="0.35"/>
      </filter>
      <!-- AI LUXURY VELVET & TAILORED COUTURE JACKET TEXTURE COMPOSITE (preserves vibrant cream/pink/ruby/noir!) -->
      <filter id="aiVelvetTexture" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x="45" y="110" width="310" height="485" color-interpolation-filters="sRGB">
        <feImage href="assets/tex-velvet.jpg?v=1.8.0" x="65" y="120" width="270" height="465" preserveAspectRatio="xMidYMid slice" result="vTex"/>
        <feComponentTransfer in="vTex" result="vTexSoft">
          <feFuncA type="linear" slope="0.46"/>
        </feComponentTransfer>
        <feBlend in="vTexSoft" in2="SourceGraphic" mode="soft-light" result="vMix"/>
        <feComposite in="vMix" in2="SourceAlpha" operator="in" result="vClip"/>
        <feDropShadow in="vClip" dx="0" dy="3.2" stdDeviation="2.6" flood-color="#260c1f" flood-opacity="0.34"/>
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
    if (lngIt) svg += `<g filter="url(#aiSilkTexture)">${renderLingerie(lngIt.style)}</g>`;
    const shoIt = resolveItem(equipped.shoes, itemVariants);
    if (shoIt) svg += renderShoes(shoIt.style);
    // RĘKAWICZKI (slot: gloves) NA NIŻSZEJ WARSTWIE NIŻ RESZTA UBRAŃ — można je nosić razem z torebką (slot: bag) i bransoletkami (slot: handAcc)!
    const glvIt = resolveItem(equipped.gloves, itemVariants);
    if (glvIt) svg += `<g filter="url(#aiSilkTexture)">${renderHandAcc(glvIt.style)}</g>`;
    const handItem = resolveItem(equipped.handAcc, itemVariants);
    if (handItem && handItem.style.type === 'operaGloves') {
      svg += `<g filter="url(#aiSilkTexture)">${renderHandAcc(handItem.style)}</g>`;
    }
    const botIt = resolveItem(equipped.bottom, itemVariants);
    if (botIt) {
      const useAiBot = botIt.style.type === 'skinny' || botIt.style.type === 'palazzo' || botIt.style.type === 'mini' || botIt.style.type === 'pencil';
      svg += useAiBot ? renderBottom(botIt.style) : `<g filter="url(#aiSilkTexture)">${renderBottom(botIt.style)}</g>`;
    }
    const dBotIt = resolveItem(equipped.dressBottom, itemVariants);
    if (dBotIt) svg += renderDressBottom(dBotIt.style);
    const topIt = resolveItem(equipped.top, itemVariants);
    if (topIt) {
      const useAiTop = topIt.style.type === 'halter' || topIt.style.type === 'puffTop' || topIt.style.type === 'camisole';
      svg += useAiTop ? renderTop(topIt.style) : `<g filter="url(#aiSilkTexture)">${renderTop(topIt.style)}</g>`;
    }
    const dTopIt = resolveItem(equipped.dressTop, itemVariants);
    if (dTopIt) svg += renderDressTop(dTopIt.style);
    const fDressIt = resolveItem(equipped.fullDress, itemVariants);
    if (fDressIt) {
      const useAiDress = fDressIt.style.type === 'princessGown' || fDressIt.style.type === 'mermaidGown' || fDressIt.style.type === 'cocktailMini' || fDressIt.style.type === 'grandPrizeGown';
      svg += useAiDress ? renderFullDress(fDressIt.style) : `<g filter="url(#aiBrocadeTexture)">${renderFullDress(fDressIt.style)}</g>`;
    }
    const jktIt = resolveItem(equipped.jacket, itemVariants);
    if (jktIt) {
      const useAiJkt = jktIt.style.type === 'blazer' || jktIt.style.type === 'moto' || jktIt.style.type === 'furCoat';
      svg += useAiJkt ? renderJacket(jktIt.style) : `<g filter="url(#aiVelvetTexture)">${renderJacket(jktIt.style)}</g>`;
    }
    // Torebki (slot: bag) oraz bransoletki (slot: handAcc) na wierzchu — nie chowają się za spódnicą/kurtką i działają razem z rękawiczkami!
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
      svg += `<g filter="url(#aiHairTexture)">${renderHairFront(hairIt.style)}</g>`;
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
        <circle cx="170" cy="38" r="15.5" fill="url(#${ids.gVol})" stroke="${outline}" stroke-width="0.85"/>
        <circle cx="230" cy="38" r="15.5" fill="url(#${ids.gVol})" stroke="${outline}" stroke-width="0.85"/>
        <path d="M159,34 Q170,22 181,34 M219,34 Q230,22 241,34" stroke="${shine}" stroke-width="4" fill="none" stroke-linecap="round" filter="url(#hairSheenBlur)" opacity="0.8"/>
        <path d="M158,36 Q170,25 182,36 M160,42 Q170,33 180,42 M218,36 Q230,25 242,36 M220,42 Q230,33 240,42" stroke="${rootDark}" stroke-width="0.85" fill="none" opacity="0.5"/>
        <path d="M159,33 Q170,24 181,33 M219,33 Q230,24 241,33" stroke="#fffef5" stroke-width="1.2" fill="none" opacity="0.8"/>
        ${filigree('M157,48 Q170,54 183,48 M217,48 Q230,54 243,48', '#ff99c2', 1.9)}
        <!-- Soft multi-layered feathered loose back hair beneath space buns -->
        <path d="M168,66 C158,100 155,138 158,176 C172,184 228,184 242,176 C245,138 242,100 232,66 Z" fill="url(#${ids.gDeep})" opacity="0.92"/>
        ${drawSilkLock(174, 72, 161, 114, 155, 154, 152, 188, 12, 13, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(226, 72, 239, 114, 245, 154, 248, 188, 12, 13, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(186, 80, 179, 126, 174, 162, 171, 194, 13, 14, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(214, 80, 221, 126, 226, 162, 229, 194, 13, 14, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(200, 86, 198, 130, 202, 166, 200, 196, 14, 14, ids.gVol, outline, rootDark, shine)}
        <path d="M157,132 Q200,120 243,132" stroke="url(#${ids.gHi})" stroke-width="7.5" fill="none" filter="url(#hairSheenBlur)"/>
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
        <path d="M172,72 C166,94 170,116 178,132 L222,132 C230,116 234,94 228,72 Z" fill="url(#${ids.gDeep})"/>
        <ellipse cx="200" cy="126" rx="26" ry="17" fill="url(#${ids.gVol})" stroke="${outline}" stroke-width="0.9"/>
        <path d="M179,122 Q200,112 221,122 M181,130 Q200,122 219,130" stroke="${rootDark}" stroke-width="0.9" fill="none" opacity="0.5"/>
        <path d="M182,120 Q200,111 218,120" stroke="${shine}" stroke-width="3.6" fill="none" filter="url(#hairSheenBlur)" opacity="0.72"/>
        <circle cx="177" cy="122" r="2.8" fill="#fffdf8" stroke="#bfa499" stroke-width="0.6"/>
        <circle cx="223" cy="122" r="2.8" fill="#fffdf8" stroke="#bfa499" stroke-width="0.6"/>
        <circle cx="182" cy="133" r="2.4" fill="#fffdf8" stroke="#bfa499" stroke-width="0.6"/>
        <circle cx="218" cy="133" r="2.4" fill="#fffdf8" stroke="#bfa499" stroke-width="0.6"/>
      </g>`;
    }

    if (s.type === 'halfUpRibbon') {
      const rb = s.ribbon || '#ff96c0';
      return `<g filter="url(#hairShadow)">${defs}
        <!-- Deep nape shadow canopy -->
        <path d="M167,62 C156,112 152,188 156,282 C170,312 230,312 244,282 C248,188 244,112 233,62 Z" fill="url(#${ids.gDeep})" opacity="0.94"/>
        <!-- 7 lush overlapping sculpted wavy silk locks with naturally feathered tips -->
        ${drawSilkLock(173, 66, 155, 146, 147, 238, 154, 330, 14, 16, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(227, 66, 245, 146, 253, 238, 246, 330, 14, 16, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(183, 74, 167, 158, 174, 248, 170, 342, 15, 17, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(217, 74, 233, 158, 226, 248, 230, 342, 15, 17, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(193, 82, 185, 172, 192, 260, 188, 348, 14, 15, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(207, 82, 215, 172, 208, 260, 212, 348, 14, 15, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(200, 86, 196, 180, 204, 268, 200, 352, 15, 15, ids.gVol, outline, rootDark, shine)}
        <!-- Soft outer organic wispy strands -->
        <path d="M156,158 C144,198 148,242 141,284 M244,158 C256,198 252,242 259,284" stroke="${s.c1}" stroke-width="0.95" fill="none" opacity="0.72" stroke-linecap="round"/>
        <!-- Dual glossy anisotropic silk halo bands -->
        <path d="M153,166 Q200,152 247,166 M152,256 Q200,242 248,256" stroke="url(#${ids.gHi})" stroke-width="9" fill="none" filter="url(#hairSheenBlur)"/>
        <!-- Trailing silk ribbon tails peeking gracefully behind the shoulders -->
        <path d="M174,116 C164,154 152,194 142,232 L151,228 C161,192 172,156 181,122 Z" fill="${rb}" stroke="${darken(rb, 0.35)}" stroke-width="0.8" opacity="0.92"/>
        <path d="M226,116 C236,154 248,194 258,232 L249,228 C239,192 228,156 219,122 Z" fill="${rb}" stroke="${darken(rb, 0.35)}" stroke-width="0.8" opacity="0.92"/>
        <path d="M175,122 C166,158 156,192 147,225 M225,122 C234,158 244,192 253,225" stroke="#fff6fa" stroke-width="0.9" fill="none" opacity="0.65"/>
      </g>`;
    }

    if (s.type === 'waterfallWaves') {
      return `<g filter="url(#hairShadow)">${defs}
        <!-- Deep voluminous cascading shadow canopy -->
        <path d="M165,60 C152,118 148,204 154,308 C170,338 230,338 246,308 C252,204 248,118 235,60 Z" fill="url(#${ids.gDeep})" opacity="0.95"/>
        <!-- Lower long cascading tier (waist-length honey waves) -->
        ${drawSilkLock(171, 66, 148, 152, 160, 250, 149, 346, 15, 17, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(229, 66, 252, 152, 240, 250, 251, 346, 15, 17, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(183, 72, 166, 164, 178, 266, 169, 360, 16, 18, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(217, 72, 234, 164, 222, 266, 231, 360, 16, 18, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(194, 80, 186, 182, 196, 278, 190, 366, 15, 16, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(206, 80, 214, 182, 204, 278, 210, 366, 15, 16, ids.g, outline, rootDark, shine)}
        <!-- Mid-back waterfall upper-layer locks for lush dimensional depth -->
        ${drawSilkLock(169, 66, 150, 132, 162, 194, 152, 248, 11, 13, ids.gVol, outline, rootDark, shine, 0.96)}
        ${drawSilkLock(231, 66, 250, 132, 238, 194, 248, 248, 11, 13, ids.gVol, outline, rootDark, shine, 0.96)}
        ${drawSilkLock(200, 84, 194, 178, 206, 268, 200, 356, 15, 16, ids.gVol, outline, rootDark, shine)}
        <!-- Three luminous curved wave sheen bands -->
        <path d="M150,148 Q200,134 250,148 M148,224 Q200,208 252,224 M152,298 Q200,284 248,298" stroke="url(#${ids.gHi})" stroke-width="9" fill="none" filter="url(#hairSheenBlur)"/>
        <path d="M148,170 C138,210 144,254 139,296 M252,170 C262,210 256,254 261,296" stroke="${s.c1}" stroke-width="0.95" fill="none" opacity="0.72" stroke-linecap="round"/>
      </g>`;
    }

    if (s.type === 'layeredLob') {
      return `<g filter="url(#hairShadow)">${defs}
        <!-- Soft contoured under-canopy -->
        <path d="M168,62 C160,100 158,140 162,174 C178,184 222,184 238,174 C242,140 240,100 232,62 Z" fill="url(#${ids.gDeep})" opacity="0.92"/>
        <!-- Feathered collarbone-skimming platinum layered locks -->
        ${drawSilkLock(173, 66, 160, 108, 154, 148, 160, 186, 12, 13, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(227, 66, 240, 108, 246, 148, 240, 186, 12, 13, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(183, 72, 174, 118, 170, 156, 176, 192, 13, 14, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(217, 72, 226, 118, 230, 156, 224, 192, 13, 14, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(194, 78, 190, 126, 190, 162, 192, 196, 12, 13, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(206, 78, 210, 126, 210, 162, 208, 196, 12, 13, ids.gVol, outline, rootDark, shine)}
        <!-- Feathered upper shoulder flicks -->
        ${drawSilkLock(168, 70, 157, 106, 151, 136, 148, 164, 8, 9, ids.gVol, outline, rootDark, shine, 0.94)}
        ${drawSilkLock(232, 70, 243, 106, 249, 136, 252, 164, 8, 9, ids.gVol, outline, rootDark, shine, 0.94)}
        <path d="M156,128 Q200,118 244,128" stroke="url(#${ids.gHi})" stroke-width="8" fill="none" filter="url(#hairSheenBlur)"/>
      </g>`;
    }

    if (s.type === 'waves') {
      // UPGRADED PLUSH HOLLYWOOD GLAMOUR WAVES — sculpted S-wave overlapping back locks + radiant halo shine!
      return `<g filter="url(#hairShadow)">${defs}
        <path d="M165,62 C154,104 150,164 154,242 C168,268 232,268 246,242 C250,164 246,104 235,62 Z" fill="url(#${ids.gDeep})" opacity="0.94"/>
        <!-- Sculpted Hollywood S-curved layered wave ribbons -->
        ${drawSilkLock(171, 66, 149, 128, 164, 196, 149, 272, 14, 17, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(229, 66, 251, 128, 236, 196, 251, 272, 14, 17, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(182, 72, 164, 138, 178, 208, 167, 286, 15, 17, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(218, 72, 236, 138, 222, 208, 233, 286, 15, 17, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(193, 80, 184, 150, 194, 218, 187, 290, 14, 15, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(207, 80, 216, 150, 206, 218, 213, 290, 14, 15, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(200, 84, 195, 154, 205, 222, 200, 292, 15, 15, ids.gVol, outline, rootDark, shine)}
        <!-- Soft sweeping Hollywood outer waves & silk sheen bands -->
        <path d="M151,146 Q175,134 200,144 Q225,134 249,146" stroke="url(#${ids.gHi})" stroke-width="9" fill="none" filter="url(#hairSheenBlur)"/>
        <path d="M149,214 Q175,202 200,212 Q225,202 251,214" stroke="url(#${ids.gHi})" stroke-width="8" fill="none" filter="url(#hairSheenBlur)" opacity="0.86"/>
        <path d="M148,142 C139,170 146,204 140,236 M252,142 C261,170 254,204 260,236" stroke="${s.c1}" stroke-width="0.95" fill="none" opacity="0.72" stroke-linecap="round"/>
      </g>`;
    }

    if (s.type === 'longCurls') {
      // SLEEK, NATURAL HEAD-HUGGING GOLDEN PRINCESS CURLS (slimmed profile — ZERO helmet/puffed cheeks!)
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
      // UPGRADED GLASS-HAIR SILKY LONG STRAIGHT BLONDE — lush multi-layer feathered curtains, zero sawtooth zigzags!
      return `<g filter="url(#hairShadow)">${defs}
        <path d="M166,62 C158,136 155,232 156,334 C174,352 226,352 244,334 C245,232 242,136 234,62 Z" fill="url(#${ids.gDeep})" opacity="0.94"/>
        <!-- 7 sleek overlapping straight silk sections tapering gracefully at waist length -->
        ${drawSilkLock(171, 66, 160, 158, 155, 256, 154, 344, 13, 14, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(229, 66, 240, 158, 245, 256, 246, 344, 13, 14, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(181, 72, 173, 168, 170, 268, 169, 358, 14, 15, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(219, 72, 227, 168, 230, 268, 231, 358, 14, 15, ids.gVol, outline, rootDark, shine)}
        ${drawSilkLock(192, 80, 188, 180, 186, 276, 186, 364, 14, 14, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(208, 80, 212, 180, 214, 276, 214, 364, 14, 14, ids.g, outline, rootDark, shine)}
        ${drawSilkLock(200, 84, 200, 186, 200, 282, 200, 368, 14, 14, ids.gVol, outline, rootDark, shine)}
        <!-- Dual liquid-silk glossy reflection halos -->
        <path d="M156,154 Q200,144 244,154 M155,248 Q200,238 245,248" stroke="url(#${ids.gHi})" stroke-width="9" fill="none" filter="url(#hairSheenBlur)"/>
        <path d="M155,176 L150,318 M245,176 L250,318" stroke="${s.c1}" stroke-width="0.85" fill="none" opacity="0.65" stroke-linecap="round"/>
      </g>`;
    }

    if (s.type === 'royalBraid' || s.type === 'twinBraids') {
      return `<g filter="url(#hairShadow)">${defs}
        <path d="M170,68 C166,94 170,118 182,134 L218,134 C230,118 234,94 230,68 Z" fill="url(#${ids.gDeep})" stroke="${outline}" stroke-width="0.7"/>
      </g>`;
    }

    // UPGRADED PARISIAN GLAM FRENCH BOB — sculpted curved-under layered nape with silky depth!
    return `<g filter="url(#hairShadow)">${defs}
      <path d="M168,64 C160,88 161,114 170,130 C180,135 220,135 230,130 C239,114 240,88 232,64 Z" fill="url(#${ids.gDeep})" stroke="${outline}" stroke-width="0.7"/>
      ${drawSilkLock(174, 68, 165, 96, 167, 118, 176, 134, 10, 11, ids.gVol, outline, rootDark, shine)}
      ${drawSilkLock(226, 68, 235, 96, 233, 118, 224, 134, 10, 11, ids.gVol, outline, rootDark, shine)}
      ${drawSilkLock(190, 74, 187, 102, 188, 122, 192, 134, 12, 12, ids.g, outline, rootDark, shine)}
      ${drawSilkLock(210, 74, 213, 102, 212, 122, 208, 134, 12, 12, ids.g, outline, rootDark, shine)}
      <path d="M167,108 Q200,101 233,108" stroke="url(#${ids.gHi})" stroke-width="6.5" fill="none" filter="url(#hairSheenBlur)"/>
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

    // High-accuracy, ultra-natural center-parted blonde crown with 22+ delicate radiating individual silk hairs
    const naturalCrown = `
      <path d="M174,76 C177,63 187,56 200,54.5 C213,56 223,63 226,76" fill="none" stroke="#8f5438" stroke-width="2.2" filter="url(#softCrease)" opacity="0.22"/>
      <path d="M194,43 Q180,48 171,68 M206,43 Q220,48 229,68" stroke="${shine}" stroke-width="3.4" fill="none" stroke-linecap="round" filter="url(#hairSheenBlur)" opacity="0.85"/>
      <g fill="none" stroke-linecap="round">
        <path d="M198,39.5 C186,42 175,53 169,73 M199,43 C188,46 178,56 172,75 M199,46.5 C190,49.5 181,57 175,73 M199,50 C191,52.5 184,58 178,69 M198,53 C192,55 187,59 182,65" stroke="${rootDark}" stroke-width="0.62" opacity="0.54"/>
        <path d="M202,39.5 C214,42 225,53 231,73 M201,43 C212,46 222,56 228,75 M201,46.5 C210,49.5 219,57 225,73 M201,50 C209,52.5 216,58 222,69 M202,53 C208,55 213,59 218,65" stroke="${rootDark}" stroke-width="0.62" opacity="0.54"/>
        <path d="M196,41 C184,45 174,55 168,74 M197,45 C186,49 177,59 171,76 M197,49 C188,53 181,60 176,72 M198,52 C191,55 185,60 181,67" stroke="#fffef5" stroke-width="0.78" opacity="0.84"/>
        <path d="M204,41 C216,45 226,55 232,74 M203,45 C214,49 223,59 229,76 M203,49 C212,53 219,60 224,72 M202,52 C209,55 215,60 219,67" stroke="#fffef5" stroke-width="0.78" opacity="0.84"/>
        <!-- Soft feathery hairline baby-hairs & organic outer wisps -->
        <path d="M196,52 C192,58 187,60 183,64 M204,52 C208,58 213,60 217,64" stroke="${s.c2}" stroke-width="0.75" opacity="0.62"/>
        <path d="M180,62 C176,68 175,75 174,80 M220,62 C224,68 225,75 226,80" stroke="${s.c1}" stroke-width="0.72" opacity="0.72"/>
        <path d="M196,38 C184,36 174,42 168,52 M204,38 C216,36 226,42 232,52" stroke="${s.c1}" stroke-width="0.65" opacity="0.6"/>
      </g>
      <path d="M200,38.5 L200,54" stroke="${outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.82"/>
      <path d="M200,40.5 L200,53" stroke="#f7dfd0" stroke-width="0.72" opacity="0.92"/>`;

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

    // 5. GLAM FRENCH BOB — UPGRADED RAZOR-FEATHERED PARISIAN CHIN-TUCKED SILK BOB
    if (s.type === 'glamBob') {
      return `<g>${frontDefs}
        <path d="M200,38.5 C178,38.5 166,52 164.5,78 C163.5,98 165,116 175.5,129 C178.5,123 177.5,116 181,125 C174.5,113 173,95 174,80 C176,63 186,55 200,54 Z"
              fill="url(#${gL})" stroke="${outline}" stroke-width="0.55" stroke-opacity="0.6"/>
        <path d="M200,38.5 C222,38.5 234,52 235.5,78 C236.5,98 235,116 224.5,129 C221.5,123 222.5,116 219,125 C225.5,113 227,95 226,80 C224,63 214,55 200,54 Z"
              fill="url(#${gR})" stroke="${outline}" stroke-width="0.55" stroke-opacity="0.6"/>
        <path d="M174,66 C168,85 169,105 177,121 C174,108 173,90 175,76 Z" fill="${s.c1}" opacity="0.65"/>
        <path d="M226,66 C232,85 231,105 223,121 C226,108 227,90 225,76 Z" fill="${s.c1}" opacity="0.65"/>
        <path d="M170,72 C166,90 168,108 176,122 M230,72 C234,90 232,108 224,122" stroke="${shine}" stroke-width="2.2" fill="none" filter="url(#hairSheenBlur)" opacity="0.7"/>
        <path d="M173,70 C169,88 170,104 176,118 M227,70 C231,88 230,104 224,118" stroke="#fffef5" stroke-width="1.05" fill="none" opacity="0.82" stroke-linecap="round"/>
        <path d="M168,78 C166,96 168,112 175,124 M232,78 C234,96 232,112 225,124" stroke="${rootDark}" stroke-width="0.72" fill="none" opacity="0.46" stroke-linecap="round"/>
        ${naturalCrown}
      </g>`;
    }

    // 6. UPGRADED LOOSE HAIRSTYLES: WAVES / LONG STRAIGHT / HALF-UP RIBBON / WATERFALL WAVES / LAYERED LOB
    const dropY = s.type === 'layeredLob' ? 172 : (s.type === 'waves' ? 202 : (s.type === 'longStraight' ? 228 : 214));
    const isWavyFront = s.type === 'waves' || s.type === 'waterfallWaves' || s.type === 'halfUpRibbon';
    const waveX = isWavyFront ? 5.5 : 1.5;
    const halfUpBow = s.type === 'halfUpRibbon' ? `
      <g filter="url(#garmentShadow)">
        <path d="M170,66 Q180,58 188,68 Q178,74 170,66 Z M230,66 Q220,58 212,68 Q222,74 230,66 Z" fill="${s.ribbon || '#ff96c0'}" stroke="${darken(s.ribbon || '#ff96c0', 0.35)}" stroke-width="0.8" opacity="0.92"/>
      </g>` : '';
    const templeTwist = s.type === 'waterfallWaves' ? `
      <path d="M174,64 Q167,82 167,104 M226,64 Q233,82 233,104" stroke="#fff9de" stroke-width="2.2" stroke-dasharray="3 3" fill="none" opacity="0.85"/>` : '';

    return `<g>${frontDefs}
      <!-- Multi-layered sculpted silk front curtains with soft organic feathered tips -->
      <path d="M200,39.5 C179,39 167.5,52 166.5,77 C165.5,104 ${(164 - waveX).toFixed(1)},138 ${(157 + waveX * 0.4).toFixed(1)},${dropY} C161,${dropY - 16} 165,${dropY - 22} 167.5,${dropY - 40} C170,156 172,134 173,112 C173.5,94 173.5,86 174.5,79 C176.5,63 186.5,55 200,54 Z"
            fill="url(#${gL})" stroke="${outline}" stroke-width="0.52" stroke-opacity="0.55"/>
      <path d="M200,39.5 C221,39 232.5,52 233.5,77 C234.5,104 ${(236 + waveX).toFixed(1)},138 ${(243 - waveX * 0.4).toFixed(1)},${dropY} C239,${dropY - 16} 235,${dropY - 22} 232.5,${dropY - 40} C230,156 228,134 227,112 C226.5,94 226.5,86 225.5,79 C223.5,63 213.5,55 200,54 Z"
            fill="url(#${gR})" stroke="${outline}" stroke-width="0.52" stroke-opacity="0.55"/>
      <!-- Secondary tapered inner cheek-to-collarbone curtain layers -->
      <path d="M174,62 C168,84 169,112 162,148 C166,138 172,110 175,82 Z" fill="url(#${gL})" opacity="0.82"/>
      <path d="M226,62 C232,84 231,112 238,148 C234,138 228,110 225,82 Z" fill="url(#${gR})" opacity="0.82"/>
      <!-- Feathered cheekbone wisps & multi-strand glossy highlights -->
      <path d="M175,68 C170,86 172,102 167,124 M225,68 C230,86 228,102 233,124" stroke="${s.c2}" stroke-width="0.8" fill="none" opacity="0.56" stroke-linecap="round"/>
      <path d="M168,78 C166,110 ${(165 - waveX * 0.6).toFixed(1)},142 160,${dropY - 24} M232,78 C234,110 ${(235 + waveX * 0.6).toFixed(1)},142 240,${dropY - 24}" stroke="${shine}" stroke-width="2.6" fill="none" filter="url(#hairSheenBlur)" opacity="0.72"/>
      <path d="M171,74 C168,108 ${(166 - waveX * 0.4).toFixed(1)},140 160,${dropY - 12} M229,74 C232,108 ${(234 + waveX * 0.4).toFixed(1)},140 240,${dropY - 12}" stroke="#fffef5" stroke-width="0.98" fill="none" opacity="0.82" stroke-linecap="round"/>
      <path d="M173,72 C171,102 169,134 165,${dropY - 34} M227,72 C229,102 231,134 235,${dropY - 34}" stroke="${rootDark}" stroke-width="0.65" fill="none" opacity="0.44" stroke-linecap="round"/>
      ${templeTwist}
      ${halfUpBow}
      ${naturalCrown}
    </g>`;
  }

  // -------------------- PAINTERLY LINGERIE --------------------
  function renderLingerie(s) {
    const g = uid('lng');
    const outC = darken(s.c2, 0.42);
    const pearl = lighten(s.c1, 0.58);
    const trim = s.trim || '#f2ce78';
    let out = `<defs>${satinGradDef(g, s.c1, s.c2)}</defs>`;

    if (s.type === 'sexyCorset') {
      out += `
        <path d="M170,166 L176,141 M230,166 L224,141" stroke="${outC}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M170,166 L176,141 M230,166 L224,141" stroke="${s.c1}" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M163,166 Q182,151 200,168 Q218,151 237,166 L229,233 Q200,252 171,233 Z" fill="url(#${g})" stroke="${outC}" stroke-width="1.5"/>
        <ellipse cx="182" cy="171" rx="11" ry="6" fill="${pearl}" opacity="0.44" filter="url(#airbrushGlow)"/>
        <ellipse cx="218" cy="171" rx="11" ry="6" fill="${pearl}" opacity="0.44" filter="url(#airbrushGlow)"/>
        <path d="M168,185 Q184,195 200,185 Q216,195 232,185" stroke="${outC}" stroke-width="2.5" fill="none" filter="url(#softCrease)" opacity="0.5"/>
        ${filigree('M164,166 Q182,152 200,168 Q218,152 236,166', trim, 1.3)}
        ${filigree('M171,233 Q200,251 229,233', trim, 1.25)}
        <path d="M181,166 L185,237 M219,166 L215,237 M200,169 L200,244" stroke="${trim}" stroke-width="1.05" opacity="0.72"/>
        <path d="M194,180 L206,188 M206,180 L194,188 M194,196 L206,204 M206,196 L194,204 M194,212 L206,220 M206,212 L194,220" stroke="${lighten(trim, 0.35)}" stroke-width="1.25" opacity="0.92"/>
        <path d="M157,252 Q200,266 243,252 L245,264 Q220,280 206,300 L194,300 Q180,280 155,264 Z" fill="url(#${g})" stroke="${outC}" stroke-width="1.25"/>
        ${filigree('M157,253 Q200,267 243,253', trim, 1.15)}`;
      if (s.sparkle) out += fairySparkles([[200, 174, 4.2], [200, 246, 3.6]], [[182, 168, 1.2], [218, 168, 1.2]]);
      return `<g filter="url(#garmentShadow)">${out}</g>`;
    }

    out += `
      <path d="M170,166 L176,142 M230,166 L224,142" stroke="${s.c1}" stroke-width="2"/>
      <path d="M163,169 Q182,152 200,173 Q218,152 237,169 L233,198 Q216,204 200,192 Q184,204 167,198 Z" fill="url(#${g})" stroke="${outC}" stroke-width="1.35"/>
      <ellipse cx="182" cy="175" rx="10" ry="6" fill="${pearl}" opacity="0.46" filter="url(#airbrushGlow)"/>
      <ellipse cx="218" cy="175" rx="10" ry="6" fill="${pearl}" opacity="0.46" filter="url(#airbrushGlow)"/>
      <path d="M164,169 Q182,153 200,173 Q218,153 236,169" fill="none" stroke="#fff7fb" stroke-width="1.4" stroke-dasharray="2 2.4" opacity="0.85"/>
      <polygon points="200,177 204,183 200,189 196,183" fill="#fff9ed" stroke="${outC}" stroke-width="0.9"/>
      <path d="M156,252 Q200,266 244,252 L245,264 Q220,280 206,300 L194,300 Q180,280 155,264 Z" fill="url(#${g})" stroke="${outC}" stroke-width="1.25"/>
      <path d="M157,253 Q200,267 243,253" fill="none" stroke="#fff7fb" stroke-width="1.4" stroke-dasharray="2 2.4" opacity="0.82"/>`;
    if (s.garter) {
      out += `<path d="M166,260 L166,326 M234,260 L234,326" stroke="${outC}" stroke-width="2"/><path d="M153,326 Q175,335 197,326 M203,326 Q225,335 247,326" stroke="${s.c1}" stroke-width="4.8" fill="none" stroke-linecap="round"/><path d="M153,326 Q175,335 197,326 M203,326 Q225,335 247,326" stroke="#fff7fa" stroke-width="1.2" stroke-dasharray="2 2.5" fill="none"/>`;
    }
    if (s.pearls) out += `<path d="M159,257 Q200,273 241,257" stroke="#fffdf8" stroke-width="3.2" stroke-dasharray="0.5 5.5" stroke-linecap="round" fill="none"/>`;
    return `<g filter="url(#garmentShadow)">${out}</g>`;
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
      return renderAiGarmentOverlay('assets/ai-top-puff.png?v=2.0.0', s.c1, s.c2);
    }
    if (s.type === 'halter') {
      return renderAiGarmentOverlay('assets/ai-top-halter.png?v=2.0.0', s.c1, s.c2);
    }
    if (s.type === 'offShoulder') {
      return `<g filter="url(#garmentShadow)">${defs}
        <path d="M142,162 Q172,175 200,172 Q228,175 258,162 L254,189 Q234,195 233,193 C231,208 230,218 228.5,227 C230,233 232,237 233,240 Q200,247 167,240 C168,237 170,233 171.5,227 C170,218 169,208 167,193 Q166,195 146,189 Z" fill="url(#${g})" stroke="${outC}" stroke-width="1.4"/>
        <path d="M146,166 Q172,178 200,175 Q228,178 254,166" fill="none" stroke="${pearl}" stroke-width="5" filter="url(#airbrushGlow)" opacity="0.58"/>
        ${bustGloss}
        ${filigree('M143,162 Q172,175 200,172 Q228,175 257,162', s.trim, 1.35)}
        <path d="M154,166 L151,189 M172,172 L170,192 M228,172 L230,192 M246,166 L249,189" stroke="${outC}" stroke-width="1.1" opacity="0.4"/>
      </g>`;
    }
    if (s.type === 'vneckTop') {
      return `<g filter="url(#garmentShadow)">${defs}
        <path d="M174,140 L163,170 C165,192 169,212 171,226 C170,233 167,238 166,241 Q200,250 234,241 C233,238 230,233 229,226 C231,212 235,192 237,170 L226,140 L200,187 Z" fill="url(#${g})" stroke="${outC}" stroke-width="1.4"/>
        ${bustGloss}
        ${filigree('M176,144 L200,187 L224,144', s.trim, 1.45)}
        ${filigree('M167,240 Q200,249 233,240', s.trim, 1.15)}
        <path d="M180,192 Q200,204 220,192" fill="none" stroke="${pearl}" stroke-width="1.2" opacity="0.35"/>
      </g>`;
    }
    return renderAiGarmentOverlay('assets/ai-top-camisole.png?v=2.0.0', s.c1, s.c2);
  }

  // -------------------- AI-GENERATED PRINCESS DRESS BODICES --------------------
  function renderDressTop(s) {
    const baseAi = renderAiGarmentOverlay('assets/ai-dress-top.png?v=2.0.0', s.c1, s.c2, {
      sparkleCoords: { stars: [[200, 175, 3.6]], dots: [[180, 168, 1.1], [220, 168, 1.1]] }
    });
    return baseAi;
  }

  // -------------------- BOTTOMS (AI-GENERATED SKINNY, PALAZZO, MINI & PENCIL!) --------------------
  function renderBottom(s) {
    const g = uid('bt');
    const outC = darken(s.c2, 0.42);
    const pearl = lighten(s.c1, 0.56);
    const defs = `<defs>${satinGradDef(g, s.c1, s.c2)}</defs>`;

    if (s.type === 'palazzo') {
      return renderAiGarmentOverlay('assets/ai-pants-palazzo.png?v=2.0.0', s.c1, s.c2);
    }

    if (s.type === 'flared') {
      // Sculpted hourglass thigh & knee [164..236] -> elegant Couture bootcut flare [150..250]!
      return `<g filter="url(#garmentShadow)">${defs}
        <path d="M164,240 Q200,246 236,240
                 C248,262 252,286 250,316
                 C246,352 240,386 236.5,416
                 C243,458 249,510 253,556
                 L204,556 L202,420 L200,300 L198,420 L196,556
                 L147,556 C151,510 157,458 163.5,416
                 C160,386 154,352 150,316
                 C148,286 152,262 164,240 Z"
              fill="url(#${g})" stroke="${outC}" stroke-width="1.4"/>
        <path d="M174,264 C174,318 176,370 177,416 C173,466 167,514 162,550" stroke="${pearl}" stroke-width="6" fill="none" filter="url(#airbrushGlow)" opacity="0.44"/>
        <path d="M226,264 C226,318 224,370 223,416 C227,466 233,514 238,550" stroke="${pearl}" stroke-width="6" fill="none" filter="url(#airbrushGlow)" opacity="0.44"/>
        <path d="M188,426 L185,552 M212,426 L215,552" stroke="${outC}" stroke-width="2.8" fill="none" filter="url(#softCrease)" opacity="0.34"/>
        ${filigree('M149,550 L195,550 M205,550 L251,550', s.trim, 1.3)}
        <path d="M164,239 Q200,245 236,239 L238,248 Q200,254 162,248 Z" fill="${s.trim}" stroke="${darken(s.trim, 0.45)}" stroke-width="1.1"/>
        <polygon points="200,240 206,246 200,252 194,246" fill="#ffffff" stroke="${darken(s.trim, 0.45)}" stroke-width="1"/>
        ${fairySparkles([[168, 520, 3], [232, 520, 3]], [[174, 294, 1.1], [226, 294, 1.1]])}
      </g>`;
    }

    if (s.type === 'skinny') {
      return renderAiGarmentOverlay('assets/ai-pants-skinny.png?v=2.0.0', s.c1, s.c2);
    }

    if (s.type === 'mini') {
      return renderAiGarmentOverlay('assets/ai-skirt-mini.png?v=2.0.0', s.c1, s.c2);
    }

    if (s.type === 'pencil') {
      return renderAiGarmentOverlay('assets/ai-skirt-pencil.png?v=2.0.0', s.c1, s.c2);
    }

    return `<g filter="url(#garmentShadow)">${defs}
      <path d="M169,228 L231,228 C264,274 284,348 292,438 Q242,455 200,446 Q158,455 108,438 C116,348 136,274 169,228 Z"
            fill="url(#${g})" stroke="${outC}" stroke-width="1.5"/>
      <path d="M178,236 L138,436 M192,236 L174,442 M208,236 L226,442 M222,236 L262,436" stroke="${outC}" stroke-width="3" fill="none" filter="url(#softCrease)" opacity="0.34"/>
      <path d="M184,240 L156,438 M200,240 L200,442 M216,240 L244,438" stroke="${pearl}" stroke-width="6.5" fill="none" filter="url(#airbrushGlow)" opacity="0.48"/>
      ${filigree('M110,432 Q158,448 200,440 Q242,448 290,432', s.trim, 1.3)}
      <rect x="169" y="225" width="62" height="7" rx="3" fill="${s.trim}" stroke="${darken(s.trim, 0.45)}" stroke-width="1"/>
      ${fairySparkles([[154, 386, 3.2], [248, 396, 3.2]], [[200, 344, 1.3], [176, 412, 1.1], [228, 416, 1.1]])}
    </g>`;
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
      // Precision-tailored silky draped pants hugging hips [156..244], thighs [149..251] & tapering smoothly to real ankles [174..226]!
      const g = uid('js');
      return `<g filter="url(#garmentShadow)">
        <defs>${satinGradDef(g, s.c1, s.c2)}</defs>
        <path d="M142,165 Q162,154 173,167 Q200,156 227,167 Q238,154 258,165 L251,187 L233,199 Q200,189 167,199 L149,187 Z" fill="url(#${g})" stroke="${outC}" stroke-width="1.45"/>
        <ellipse cx="182" cy="176" rx="11" ry="6.5" fill="${pearl}" opacity="0.52" filter="url(#airbrushGlow)"/>
        <ellipse cx="218" cy="176" rx="11" ry="6.5" fill="${pearl}" opacity="0.52" filter="url(#airbrushGlow)"/>
        ${filigree('M143,165 Q162,155 173,167 Q200,157 227,167 Q238,155 257,165', s.trim, 1.45)}
        <circle cx="200" cy="177" r="6" fill="${lighten(s.trim, 0.2)}" stroke="${darken(s.trim, 0.45)}" stroke-width="1.2"/>
        <path d="M162,244 Q200,257 238,244 C250,284 251,364 240,444 C235,486 230,520 225,542 L205,542 C203,460 201,380 200,302 C199,380 197,460 195,542 L175,542 C170,520 165,486 160,444 C149,364 150,284 162,244 Z" fill="url(#${g})" stroke="${outC}" stroke-width="1.4"/>
        <path d="M174,274 C168,350 171,446 181,536 M226,274 C232,350 229,446 219,536" stroke="${pearl}" stroke-width="6.5" fill="none" filter="url(#airbrushGlow)" opacity="0.46"/>
        <path d="M188,286 L186,536 M212,286 L214,536" stroke="${outC}" stroke-width="2.2" fill="none" filter="url(#softCrease)" opacity="0.26"/>
        ${filigree('M162,248 Q200,262 238,248', s.trim, 2.5)}
        ${filigree('M175,540 L195,540 M205,540 L225,540', s.trim, 1.5)}
        ${fairySparkles([[200, 177, 4], [173, 382, 3.2], [227, 396, 3.2]], [[200, 257, 1.4]])}
      </g>`;
    }

    if (s.type === 'snowGown') {
      const gTop = uid('sgt'), gBot = uid('sgb');
      return `<g filter="url(#garmentShadow)">
        <defs>${satinGradDef(gTop, lighten(s.c1, 0.16), s.c1)}${satinGradDef(gBot, lighten(s.c2, 0.18), darken(s.c2, 0.18))}</defs>
        <ellipse cx="150" cy="160" rx="20" ry="22" fill="url(#${gTop})" stroke="#0b1536" stroke-width="1.45"/>
        <ellipse cx="250" cy="160" rx="20" ry="22" fill="url(#${gTop})" stroke="#0b1536" stroke-width="1.45"/>
        <path d="M146,150 L146,170 M154,150 L154,170 M246,150 L246,170 M254,150 L254,170" stroke="${s.trim}" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M174,142 Q156,122 179,119 L193,145 M226,142 Q244,122 221,119 L207,145" fill="#fffdf8" stroke="#c9b4a0" stroke-width="1.35"/>
        <path d="M163,162 Q200,176 237,162 L230,231 Q200,252 170,231 Z" fill="url(#${gTop})" stroke="#0b1536" stroke-width="1.5"/>
        ${filigree('M164,162 Q200,176 236,162 M171,231 Q200,251 229,231', '#ffe680', 1.45)}
        <path d="M170,228 Q200,248 230,228 C282,286 322,408 332,562 Q266,586 200,572 Q134,586 68,562 C78,408 118,286 170,228 Z" fill="url(#${gBot})" stroke="#8f5d0a" stroke-width="1.65"/>
        <path d="M184,244 C174,350 156,458 142,566 M200,246 L200,566 M216,244 C226,350 244,458 258,566" stroke="#fffef2" stroke-width="9" fill="none" filter="url(#airbrushGlow)" opacity="0.54"/>
        ${filigree('M73,552 Q136,574 200,560 Q264,574 327,552', '#ffe888', 1.7)}
        ${fairySparkles([[154, 392, 4], [248, 412, 4]], [[200, 488, 1.4]])}
      </g>`;
    }

    const halo = s.halo ? `<ellipse cx="200" cy="360" rx="146" ry="205" fill="#e8f4ff" opacity="0.16" filter="url(#airbrushGlow)"/>` : '';
    const sp = s.sparkle ? {
      stars: [[146, 342, 4.2], [254, 358, 4.2], [200, 448, 3.8], [122, 514, 3.4], [278, 518, 3.4]],
      dots: [[166, 398, 1.4], [236, 412, 1.4], [182, 488, 1.3], [220, 502, 1.3]]
    } : null;
    return halo + renderAiGarmentOverlay('assets/ai-ballgown.png?v=2.0.0', s.c1, s.c2, { sparkleCoords: sp });
  }

  // -------------------- SLIMMER, SLEEKLY TAILORED JACKETS (ZERO BULK + ZERO SKIN LEAK!) --------------------
  function renderRoyalCapeBack(s) {
    const g = uid('rcb');
    const outC = darken(s.c2, 0.45);
    return `<g filter="url(#garmentShadow)">
      <defs>${satinGradDef(g, s.c1, s.c2)}</defs>
      <path d="M156,142 L244,142 C288,248 326,414 342,566 Q200,596 58,566 C74,414 112,248 156,142 Z" fill="url(#${g})" stroke="${outC}" stroke-width="1.8"/>
      <path d="M168,162 C144,300 118,434 94,562 M232,162 C256,300 282,434 306,562" stroke="${lighten(s.c1, 0.42)}" stroke-width="8" fill="none" filter="url(#airbrushGlow)" opacity="0.34"/>
      <path d="M58,566 Q200,596 342,566" stroke="${s.trim}" stroke-width="13" fill="none" stroke-linecap="round"/>
      <path d="M62,566 Q200,595 338,566" stroke="#2c1d2e" stroke-width="3" stroke-dasharray="2 16" stroke-linecap="round" fill="none" opacity="0.65"/>
      ${filigree('M64,556 Q200,585 336,556', '#f0c766', 1.6)}
    </g>`;
  }

  function renderJacket(s) {
    const outC = darken(s.c2, 0.44);
    const pearl = lighten(s.c1, 0.54);

    if (s.type === 'royalCape') {
      return `<g filter="url(#garmentShadow)">
        <path d="M142,146 Q200,166 258,146 L250,172 Q200,189 150,172 Z" fill="${s.trim}" stroke="#c9b49c" stroke-width="1.4"/>
        <path d="M150,159 Q200,176 250,159" stroke="#2c1d2e" stroke-width="2.5" stroke-dasharray="2 14" stroke-linecap="round" fill="none" opacity="0.6"/>
        ${filigree('M143,147 Q200,167 257,147 M150,172 Q200,189 250,172', '#e8b954', 1.4)}
        <circle cx="200" cy="166" r="7" fill="#ffe48c" stroke="#8a5410" stroke-width="1.5"/>
        <circle cx="200" cy="166" r="3.4" fill="#e62253" stroke="#fff4cc" stroke-width="0.9"/>
      </g>`;
    }

    const g = uid('jkt'), gSlvL = uid('jsl'), gSlvR = uid('jsr');
    const defs = `<defs>
      ${satinGradDef(g, s.c1, s.c2)}
      ${satinGradDef(gSlvL, s.c1, s.c2)}
      ${satinGradDef(gSlvR, s.c1, s.c2)}
    </defs>`;

    if (s.type === 'bolero') {
      // Exact trapezius/shoulder-covering cropped bolero — covers measured doll ridge y=130..144 completely with ZERO shoulder skin peeking!
      return `<g filter="url(#garmentShadow)">${defs}
        <path d="M182,128 C164,129 149,134 141,143 C137,168 135,198 131,231 L159,235 C163,210 164,195 166,187 L187,191 C189,169 188,147 182,128 Z"
              fill="url(#${g})" stroke="${outC}" stroke-width="1.35"/>
        <path d="M218,128 C236,129 251,134 259,143 C263,168 265,198 269,231 L241,235 C237,210 236,195 234,187 L213,191 C211,169 212,147 218,128 Z"
              fill="url(#${g})" stroke="${outC}" stroke-width="1.35"/>
        <path d="M150,148 C146,173 144,198 141,226 M250,148 C254,173 256,198 259,226" stroke="${pearl}" stroke-width="4.5" fill="none" filter="url(#airbrushGlow)" opacity="0.5"/>
        <path d="M182,129 C188,148 189,170 187,191 L166,188 M218,129 C212,148 211,170 213,191 L234,188" fill="none" stroke="${s.trim}" stroke-width="4.4" stroke-linecap="round"/>
        <path d="M131,230 L160,234 M269,230 L240,234" stroke="${s.trim}" stroke-width="5.6" stroke-linecap="round"/>
        ${filigree('M186,154 Q200,162 214,154', '#ffe494', 1.35)}
        <circle cx="200" cy="158" r="3.2" fill="#fffef5" stroke="${darken(s.c2, 0.3)}" stroke-width="0.9"/>
      </g>`;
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

      if (s.lace) {
        // GENUINE INTRICATE FLORAL-MESH LACE OPERA GLOVES!
        const laceStroke = lighten(s.c1, 0.25);
        const meshStroke = darken(s.c2, 0.2);
        return `<g filter="url(#garmentShadow)">
          <defs>
            ${satinGradDef(g, s.c1, s.c2)}
            <!-- Delicate geometric + floral diamond lace mesh pattern -->
            <pattern id="${patId}" width="7" height="7" patternUnits="userSpaceOnUse">
              <path d="M0,3.5 L3.5,0 L7,3.5 L3.5,7 Z" fill="none" stroke="${meshStroke}" stroke-width="0.65" opacity="0.88"/>
              <path d="M0,0 L7,7 M7,0 L0,7" fill="none" stroke="${laceStroke}" stroke-width="0.35" opacity="0.55"/>
              <circle cx="3.5" cy="3.5" r="1.25" fill="none" stroke="${laceStroke}" stroke-width="0.55" opacity="0.85"/>
              <circle cx="3.5" cy="3.5" r="0.45" fill="${laceStroke}" opacity="0.9"/>
              <circle cx="0" cy="0" r="0.6" fill="${meshStroke}" opacity="0.85"/>
            </pattern>
          </defs>
          <!-- Sheer skin-revealing tulle base -->
          <path d="${leftGlovePath}" fill="url(#${g})" fill-opacity="0.44"/>
          <path d="${rightGlovePath}" fill="url(#${g})" fill-opacity="0.44"/>
          <!-- Authentic lace pattern fill overlaid cleanly inside exact glove silhouette -->
          <path d="${leftGlovePath}" fill="url(#${patId})" stroke="${outC}" stroke-width="1.15"/>
          <path d="${rightGlovePath}" fill="url(#${patId})" stroke="${outC}" stroke-width="1.15"/>
          <!-- Finger division lines & delicate knuckle contours -->
          <path d="M121.5,314 L121,334 M124.5,312 L124,335 M118,316 L117.8,332" stroke="${outC}" stroke-width="0.65" opacity="0.65"/>
          <path d="M278.5,314 L279,334 M275.5,312 L276,335 M282,316 L282.2,332" stroke="${outC}" stroke-width="0.65" opacity="0.65"/>
          <!-- Scalloped lace top cuffs with dainty satin bow & pearl accent -->
          <path d="M140.5,208 Q144,203 147.5,208 Q151,203 154.5,208 Q157.5,203 160.5,208" fill="none" stroke="${outC}" stroke-width="1.8"/>
          <path d="M140.5,208 Q144,203 147.5,208 Q151,203 154.5,208 Q157.5,203 160.5,208" fill="none" stroke="${s.trim || laceStroke}" stroke-width="1"/>
          <path d="M259.5,208 Q256,203 252.5,208 Q249,203 245.5,208 Q242.5,203 239.5,208" fill="none" stroke="${outC}" stroke-width="1.8"/>
          <path d="M259.5,208 Q256,203 252.5,208 Q249,203 245.5,208 Q242.5,203 239.5,208" fill="none" stroke="${s.trim || laceStroke}" stroke-width="1"/>
          <circle cx="150.5" cy="211" r="2.2" fill="${s.trim || '#ffe8a8'}" stroke="${outC}" stroke-width="0.6"/>
          <circle cx="249.5" cy="211" r="2.2" fill="${s.trim || '#ffe8a8'}" stroke="${outC}" stroke-width="0.6"/>
        </g>`;
      }

      // LUXURY SATIN OPERA GLOVES — anatomically fitted arms, wrists, thumbs & fingers with ruched satin folds!
      return `<g filter="url(#garmentShadow)">
        <defs>${satinGradDef(g, s.c1, s.c2)}</defs>
        <path d="${leftGlovePath}" fill="url(#${g})" stroke="${outC}" stroke-width="1.15"/>
        <path d="${rightGlovePath}" fill="url(#${g})" stroke="${outC}" stroke-width="1.15"/>
        <!-- Glossy silky vertical highlight down each opera glove -->
        <path d="M149,214 C144,244 136,274 128,298" stroke="${pearl}" stroke-width="3.6" fill="none" filter="url(#airbrushGlow)" opacity="0.65"/>
        <path d="M251,214 C256,244 264,274 272,298" stroke="${pearl}" stroke-width="3.6" fill="none" filter="url(#airbrushGlow)" opacity="0.65"/>
        <!-- Delicate satin ruched folds near wrists & anatomically sculpted finger creases -->
        <path d="M126,276 Q133,280 139,277 M124,284 Q130,288 136,285 M121.5,314 L121,334 M124.5,312 L124,335" stroke="${outC}" stroke-width="0.7" fill="none" opacity="0.45"/>
        <path d="M274,276 Q267,280 261,277 M276,284 Q270,288 264,285 M278.5,314 L279,334 M275.5,312 L276,335" stroke="${outC}" stroke-width="0.7" fill="none" opacity="0.45"/>
        <!-- Gilded couture cuff trim & 3 pearl opera buttons at wrist -->
        ${filigree('M140.5,208 Q150.5,212 160.5,208 M259.5,208 Q249.5,212 239.5,208', s.trim || '#ffe8a8', 1.25)}
        <circle cx="137" cy="276" r="1.4" fill="#fffdf8" stroke="${outC}" stroke-width="0.5"/>
        <circle cx="135" cy="282" r="1.4" fill="#fffdf8" stroke="${outC}" stroke-width="0.5"/>
        <circle cx="263" cy="276" r="1.4" fill="#fffdf8" stroke="${outC}" stroke-width="0.5"/>
        <circle cx="265" cy="282" r="1.4" fill="#fffdf8" stroke="${outC}" stroke-width="0.5"/>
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

    // Gold / Diamond tennis bracelets snugly fitted to measured wrists [123..136] & [264..277] at y=284..294
    return `<g filter="url(#garmentShadow)">
      ${filigree('M123,285 L136.5,288.5 M121.5,290.5 L135.5,294 M277,285 L263.5,288.5 M278.5,290.5 L264.5,294', s.c1, 2.2)}
      ${fairySparkles([[129, 288, 3.2], [271, 288, 3.2]], [[125, 292, 1.1], [275, 292, 1.1]])}
    </g>`;
  }

  // -------------------- REALISTIC DESIGNER HIGH HEELS & STRAPPY SANDALS --------------------
  function renderShoes(s) {
    const g = uid('sh');
    const outC = darken(s.c2 || s.c1, 0.48);
    const heelC = darken(s.c2 || s.c1, 0.56);
    const pearl = lighten(s.c1, 0.65);
    const trim = s.trim || '#ffe8a8';
    const sp = s.sparkle ? fairySparkles([[184, 571, 3.8], [216, 571, 3.8]], [[179, 578, 1.1], [221, 578, 1.1], [185, 540, 1], [215, 540, 1]]) : '';

    if (s.type === 'strappy') {
      return `<g filter="url(#garmentShadow)">
        <defs>${satinGradDef(g, s.c1, s.c2 || darken(s.c1, 0.25))}</defs>
        <path d="M189,544 L193,572 L189.5,573 L186.5,546 Z" fill="${heelC}" stroke="${outC}" stroke-width="0.8"/>
        <path d="M211,544 L207,572 L210.5,573 L213.5,546 Z" fill="${heelC}" stroke="${outC}" stroke-width="0.8"/>
        <path d="M172.5,574 C172,580 177,584.5 184,585 C191,584.5 196,580 195.5,574 Q184,578.5 172.5,574 Z" fill="${heelC}" stroke="${outC}" stroke-width="1"/>
        <path d="M227.5,574 C228,580 223,584.5 216,585 C209,584.5 204,580 204.5,574 Q216,578.5 227.5,574 Z" fill="${heelC}" stroke="${outC}" stroke-width="1"/>
        <path d="M175.5,537 Q184.5,541 193.5,537 L193.5,542 Q184.5,546 175.5,542 Z" fill="url(#${g})" stroke="${outC}" stroke-width="0.9"/>
        <path d="M224.5,537 Q215.5,541 206.5,537 L206.5,542 Q215.5,546 224.5,542 Z" fill="url(#${g})" stroke="${outC}" stroke-width="0.9"/>
        <rect x="173.5" y="537" width="3.5" height="4.8" rx="1" fill="${trim}" stroke="${darken(trim, 0.45)}" stroke-width="0.7"/>
        <rect x="223" y="537" width="3.5" height="4.8" rx="1" fill="${trim}" stroke="${darken(trim, 0.45)}" stroke-width="0.7"/>
        ${filigree('M176,542 C182,550 189,556 194.5,565 M193,542 C187,550 180,556 173.5,565', s.c1, 2.0)}
        ${filigree('M224,542 C218,550 211,556 205.5,565 M207,542 C213,550 220,556 226.5,565', s.c1, 2.0)}
        ${filigree('M176,542 C182,550 189,556 194.5,565 M193,542 C187,550 180,556 173.5,565', trim, 0.9)}
        ${filigree('M224,542 C218,550 211,556 205.5,565 M207,542 C213,550 220,556 226.5,565', trim, 0.9)}
        <path d="M172,566 Q184,560 196,566 L195.5,573 Q184,568 172.5,573 Z" fill="url(#${g})" stroke="${outC}" stroke-width="1"/>
        <path d="M228,566 Q216,560 204,566 L204.5,573 Q216,568 227.5,573 Z" fill="url(#${g})" stroke="${outC}" stroke-width="1"/>
        ${filigree('M173,566.5 Q184,561 195,566.5 M227,566.5 Q216,561 205,566.5', trim, 1.0)}
        ${sp}
      </g>`;
    }

    return `<g filter="url(#garmentShadow)">
      <defs>${satinGradDef(g, s.c1, s.c2, true)}</defs>
      <path d="M189.5,545 L193.5,572 L190,573.5 L187,547 Z" fill="${heelC}" stroke="${outC}" stroke-width="0.8"/>
      <path d="M210.5,545 L206.5,572 L210,573.5 L213,547 Z" fill="${heelC}" stroke="${outC}" stroke-width="0.8"/>
      <path d="M176,539 Q184.5,543 193,539" fill="none" stroke="${outC}" stroke-width="2.9" stroke-linecap="round"/>
      <path d="M176,539 Q184.5,543 193,539" fill="none" stroke="${s.c1}" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M224,539 Q215.5,543 207,539" fill="none" stroke="${outC}" stroke-width="2.9" stroke-linecap="round"/>
      <path d="M224,539 Q215.5,543 207,539" fill="none" stroke="${s.c1}" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="175.5" cy="539.5" r="1.7" fill="#ffe899" stroke="${outC}" stroke-width="0.6"/>
      <circle cx="224.5" cy="539.5" r="1.7" fill="#ffe899" stroke="${outC}" stroke-width="0.6"/>
      <path d="M174,552 C175.5,561 178.5,569 184,571 C189.5,569 192.5,561 194,552
               C196,561 196.5,571 193.5,578 C191,583.5 187.5,586.5 184,587
               C180.5,586.5 177,583.5 174.5,578 C171.5,571 172,561 174,552 Z"
            fill="url(#${g})" stroke="${outC}" stroke-width="1.25"/>
      <path d="M226,552 C224.5,561 221.5,569 216,571 C210.5,569 207.5,561 206,552
               C204,561 203.5,571 206.5,578 C209,583.5 212.5,586.5 216,587
               C219.5,586.5 223,583.5 225.5,578 C228.5,571 228,561 226,552 Z"
            fill="url(#${g})" stroke="${outC}" stroke-width="1.25"/>
      <path d="M174.5,578.5 C177,584 180.5,587 184,587.5 C187.5,587 191,584 193.5,578.5" fill="none" stroke="${heelC}" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M225.5,578.5 C223,584 219.5,587 216,587.5 C212.5,587 209,584 206.5,578.5" fill="none" stroke="${heelC}" stroke-width="1.7" stroke-linecap="round"/>
      <ellipse cx="182" cy="577.5" rx="4.2" ry="5.2" fill="${pearl}" opacity="0.62" filter="url(#airbrushGlow)"/>
      <ellipse cx="218" cy="577.5" rx="4.2" ry="5.2" fill="${pearl}" opacity="0.62" filter="url(#airbrushGlow)"/>
      <path d="M176,568 Q184,574 192,568 M224,568 Q216,574 208,568" fill="none" stroke="#ffffff" stroke-width="1.1" opacity="0.82"/>
      <polygon points="184,568 187.5,572 184,576 180.5,572" fill="#fffdf5" stroke="${outC}" stroke-width="0.8"/>
      <polygon points="216,568 219.5,572 216,576 212.5,572" fill="#fffdf5" stroke="${outC}" stroke-width="0.8"/>
      ${sp}
    </g>`;
  }

  // -------------------- NECKLACES, EARRINGS, GLASSES, HAIR ACC --------------------
  function renderNecklace(s) {
    if (s.type === 'choker') {
      return `<g filter="url(#garmentShadow)">
        ${filigree('M185,133 Q200,141 215,133', s.c1, 2.4)}
        <polygon points="200,136 206,144 200,152 194,144" fill="${s.gem}" stroke="${darken(s.c1, 0.4)}" stroke-width="1.1"/>
        <polygon points="200,138 203,144 200,149 197,144" fill="#ffffff" opacity="0.72"/>
        ${s.royalDrop ? `<polygon points="200,153 205,160 200,167 195,160" fill="${s.gem}" stroke="#fff" stroke-width="1"/><circle cx="199" cy="158" r="1.4" fill="#fff"/>` : ''}
        ${fairySparkles([[200, 143, 3.6]], [[192, 137, 1], [208, 137, 1]])}
      </g>`;
    }
    if (s.type === 'pearls') {
      const pts = [[185,135,2.8],[190,140,2.9],[195,143,3.1],[200,144.5,3.5],[205,143,3.1],[210,140,2.9],[215,135,2.8]];
      return `<g filter="url(#garmentShadow)">${pts.map(([x,y,r]) =>
        `<circle cx="${x}" cy="${y}" r="${r}" fill="${s.c1}" stroke="#bfa499" stroke-width="0.8"/><circle cx="${x - r*0.32}" cy="${y - r*0.32}" r="${r*0.34}" fill="#ffffff"/>`
      ).join('')}</g>`;
    }
    return `<g filter="url(#garmentShadow)">
      ${filigree('M185,134 Q200,155 215,134', s.c1, 1.4)}
      <circle cx="200" cy="149" r="5.8" fill="${s.gem}" stroke="${darken(s.c1, 0.38)}" stroke-width="1.5"/>
      <circle cx="200" cy="149" r="4.2" fill="none" stroke="${lighten(s.c1, 0.45)}" stroke-width="0.9"/>
      <circle cx="198" cy="147" r="1.7" fill="#ffffff" opacity="0.9"/>
      ${fairySparkles([[200, 147, 3.2]], [])}
    </g>`;
  }

  function renderEarrings(s) {
    if (s.type === 'hoops') {
      return `<g filter="url(#garmentShadow)">
        <circle cx="171" cy="96" r="5.6" fill="none" stroke="${darken(s.c1, 0.42)}" stroke-width="3.2"/>
        <circle cx="171" cy="96" r="5.6" fill="none" stroke="${lighten(s.c1, 0.4)}" stroke-width="1.6"/>
        <circle cx="229" cy="96" r="5.6" fill="none" stroke="${darken(s.c1, 0.42)}" stroke-width="3.2"/>
        <circle cx="229" cy="96" r="5.6" fill="none" stroke="${lighten(s.c1, 0.4)}" stroke-width="1.6"/>
      </g>`;
    }
    if (s.type === 'pearls') {
      return `<g filter="url(#garmentShadow)">
        <circle cx="172" cy="93" r="3.6" fill="${s.c1}" stroke="#bfa499" stroke-width="0.8"/><circle cx="171" cy="91.8" r="1.2" fill="#fff"/>
        <circle cx="228" cy="93" r="3.6" fill="${s.c1}" stroke="#bfa499" stroke-width="0.8"/><circle cx="227" cy="91.8" r="1.2" fill="#fff"/>
      </g>`;
    }
    return `<g filter="url(#garmentShadow)">
      <polygon points="172,90 176,98 172,106 168,98" fill="${s.gem}" stroke="${darken(s.c1, 0.35)}" stroke-width="1.1"/>
      <polygon points="172,93 174,98 172,102 170,98" fill="#ffffff" opacity="0.72"/>
      <polygon points="228,90 232,98 228,106 224,98" fill="${s.gem}" stroke="${darken(s.c1, 0.35)}" stroke-width="1.1"/>
      <polygon points="228,93 230,98 228,102 226,98" fill="#ffffff" opacity="0.72"/>
    </g>`;
  }

  function renderGlasses(s) {
    const outF = darken(s.frame, 0.35);
    if (s.type === 'heart') {
      return `<g filter="url(#garmentShadow)">
        <line x1="171" y1="82" x2="176" y2="83" stroke="${outF}" stroke-width="2.1"/>
        <line x1="229" y1="82" x2="224" y2="83" stroke="${outF}" stroke-width="2.1"/>
        <g stroke="${s.frame}" stroke-width="2.2" fill="${s.lens}">
          <path d="M186,93 C175,86 175,78 181,78 C184,78 186,81 186,82 C186,81 188,78 191,78 C197,78 197,86 186,93 Z"/>
          <path d="M214,93 C203,86 203,78 209,78 C212,78 214,81 214,82 C214,81 216,78 219,78 C225,78 225,86 214,93 Z"/>
          <path d="M196,83 Q200,81 204,83" fill="none"/>
        </g>
        <path d="M179,81 L184,86 M207,81 L212,86" stroke="#ffffff" stroke-width="1.6" opacity="0.78" stroke-linecap="round"/>
      </g>`;
    }
    if (s.type === 'catEye') {
      return `<g filter="url(#garmentShadow)">
        <line x1="170" y1="81" x2="173" y2="82" stroke="${outF}" stroke-width="2"/>
        <line x1="230" y1="81" x2="227" y2="82" stroke="${outF}" stroke-width="2"/>
        <g stroke="${s.frame}" stroke-width="2.2" fill="${s.lens}">
          <path d="M172,79 L196,82 Q195,92 185,92 Q175,91 172,79 Z"/>
          <path d="M228,79 L204,82 Q205,92 215,92 Q225,91 228,79 Z"/>
          <path d="M196,83 Q200,81 204,83" fill="none"/>
        </g>
        <path d="M177,82 L184,89 M209,82 L216,89" stroke="#ffffff" stroke-width="1.6" opacity="0.68" stroke-linecap="round"/>
      </g>`;
    }
    return `<g filter="url(#garmentShadow)">
      <line x1="170" y1="83" x2="173" y2="83" stroke="${outF}" stroke-width="2.2"/>
      <line x1="230" y1="83" x2="227" y2="83" stroke="${outF}" stroke-width="2.2"/>
      <g stroke="${s.frame}" stroke-width="2.3" fill="${s.lens}">
        <rect x="173" y="79" width="23" height="14" rx="6"/>
        <rect x="204" y="79" width="23" height="14" rx="6"/>
        <path d="M196,84 Q200,82 204,84" fill="none"/>
      </g>
      <path d="M177,81 L185,90 M208,81 L216,90" stroke="#ffffff" stroke-width="1.6" opacity="0.58" stroke-linecap="round"/>
    </g>`;
  }

  function renderHairAcc(s) {
    if (s.type === 'tiara' || s.type === 'royalCrown') {
      const h = s.type === 'royalCrown' ? 23 : 17;
      const g = uid('crn');
      return `<g filter="url(#garmentShadow)">
        <defs>${satinGradDef(g, s.c1, s.c2)}</defs>
        <path d="M173,47 L179,${47 - h + 6} L190,42 L200,${47 - h} L210,42 L221,${47 - h + 6} L227,47 Q200,53 173,47 Z" fill="url(#${g})" stroke="${darken(s.c2, 0.45)}" stroke-width="1.5"/>
        ${filigree(`M175,46 Q200,51 225,46`, s.c1, 1.3)}
        <polygon points="200,${47 - h + 3} 204.5,${47 - h + 8.5} 200,${47 - h + 14} 195.5,${47 - h + 8.5}" fill="${s.gem}" stroke="#fff" stroke-width="0.9"/>
        <circle cx="184" cy="43" r="2.6" fill="${s.gem}" stroke="#fff" stroke-width="0.7"/>
        <circle cx="216" cy="43" r="2.6" fill="${s.gem}" stroke="#fff" stroke-width="0.7"/>
        ${fairySparkles([[200, 47 - h + 2, 4.2], [182, 40, 2.8], [218, 40, 2.8]], [])}
      </g>`;
    }
    if (s.type === 'bow') {
      const g = uid('bow');
      return `<g filter="url(#garmentShadow)">
        <defs>${satinGradDef(g, s.c1, s.c2)}</defs>
        <path d="M200,39 L176,26 C170,35 172,46 184,46 Z" fill="url(#${g})" stroke="${darken(s.c2, 0.4)}" stroke-width="1.35"/>
        <path d="M200,39 L224,26 C230,35 228,46 216,46 Z" fill="url(#${g})" stroke="${darken(s.c2, 0.4)}" stroke-width="1.35"/>
        <ellipse cx="184" cy="36" rx="5.5" ry="3" fill="#ffffff" opacity="0.45" filter="url(#airbrushGlow)"/>
        <ellipse cx="216" cy="36" rx="5.5" ry="3" fill="#ffffff" opacity="0.45" filter="url(#airbrushGlow)"/>
        <circle cx="200" cy="40" r="5" fill="#fff8fb" stroke="${darken(s.c2, 0.35)}" stroke-width="1.2"/>
        <circle cx="198.5" cy="38.5" r="1.6" fill="#ffffff"/>
      </g>`;
    }
    if (s.type === 'flowers') {
      return `<g filter="url(#garmentShadow)">
        ${paintedBlossom(179, 45, 5.2, s.c1, s.c2, 30)}
        ${paintedBlossom(193, 40, 5.6, '#ffc2dc', s.c2, 24)}
        ${paintedBlossom(207, 40, 5.6, s.c1, s.c2, 24)}
        ${paintedBlossom(221, 45, 5.2, '#ffc2dc', s.c2, 30)}
        ${fairySparkles([[200, 35, 3.4]], [])}
      </g>`;
    }
    return `<g filter="url(#garmentShadow)">
      <path d="M178,44 l2.5,6 l6,2.5 l-6,2.5 l-2.5,6 l-2.5,-6 l-6,-2.5 l6,-2.5 Z" fill="${s.c1}" stroke="#a86e18" stroke-width="1"/>
      <path d="M222,44 l2.5,6 l6,2.5 l-6,2.5 l-2.5,6 l-2.5,-6 l-6,-2.5 l6,-2.5 Z" fill="${s.c1}" stroke="#a86e18" stroke-width="1"/>
      ${fairySparkles([[178, 52.5, 3.5], [222, 52.5, 3.5]], [])}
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
