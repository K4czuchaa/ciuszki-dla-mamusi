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

  function renderBackLayer(equipped) {
    const map = window.GameWardrobe.ITEM_MAP;
    let svg = '';
    if (equipped.wings && map[equipped.wings]) svg += renderWings(map[equipped.wings].style);
    if (equipped.jacket && map[equipped.jacket] && map[equipped.jacket].style.type === 'royalCape') {
      svg += renderRoyalCapeBack(map[equipped.jacket].style);
    }
    // Halter top silk tie ribbons cascading behind the nape of the neck!
    if (equipped.top && map[equipped.top] && map[equipped.top].style.type === 'halter') {
      svg += renderHalterNeckBack(map[equipped.top].style);
    }
    if (equipped.hair && map[equipped.hair]) {
      svg += `<g filter="url(#aiHairTexture)">${renderHairBack(map[equipped.hair].style)}</g>`;
    }
    return svg;
  }

  function renderFrontLayer(equipped) {
    const map = window.GameWardrobe.ITEM_MAP;
    let svg = '';
    if (equipped.lingerie && map[equipped.lingerie]) {
      svg += `<g filter="url(#aiSilkTexture)">${renderLingerie(map[equipped.lingerie].style)}</g>`;
    }
    if (equipped.shoes && map[equipped.shoes]) svg += renderShoes(map[equipped.shoes].style);
    // RĘKAWICZKI (slot: gloves) NA NIŻSZEJ WARSTWIE NIŻ RESZTA UBRAŃ — można je nosić razem z torebką (slot: bag) i bransoletkami (slot: handAcc)!
    if (equipped.gloves && map[equipped.gloves]) {
      svg += `<g filter="url(#aiSilkTexture)">${renderHandAcc(map[equipped.gloves].style)}</g>`;
    }
    const handItem = equipped.handAcc && map[equipped.handAcc] ? map[equipped.handAcc] : null;
    if (handItem && handItem.style.type === 'operaGloves') {
      svg += `<g filter="url(#aiSilkTexture)">${renderHandAcc(handItem.style)}</g>`;
    }
    if (equipped.bottom && map[equipped.bottom]) {
      svg += `<g filter="url(#aiSilkTexture)">${renderBottom(map[equipped.bottom].style)}</g>`;
    }
    if (equipped.dressBottom && map[equipped.dressBottom]) {
      svg += `<g filter="url(#aiBrocadeTexture)">${renderDressBottom(map[equipped.dressBottom].style)}</g>`;
    }
    if (equipped.top && map[equipped.top]) {
      svg += `<g filter="url(#aiSilkTexture)">${renderTop(map[equipped.top].style)}</g>`;
    }
    if (equipped.dressTop && map[equipped.dressTop]) {
      svg += `<g filter="url(#aiBrocadeTexture)">${renderDressTop(map[equipped.dressTop].style)}</g>`;
    }
    if (equipped.fullDress && map[equipped.fullDress]) {
      svg += `<g filter="url(#aiBrocadeTexture)">${renderFullDress(map[equipped.fullDress].style)}</g>`;
    }
    if (equipped.jacket && map[equipped.jacket]) {
      svg += `<g filter="url(#aiVelvetTexture)">${renderJacket(map[equipped.jacket].style)}</g>`;
    }
    // Torebki (slot: bag) oraz bransoletki (slot: handAcc) na wierzchu — nie chowają się za spódnicą/kurtką i działają razem z rękawiczkami!
    if (equipped.bag && map[equipped.bag]) {
      svg += renderHandAcc(map[equipped.bag].style);
    }
    if (handItem && handItem.style.type !== 'operaGloves') {
      svg += renderHandAcc(handItem.style);
    }
    if (equipped.necklace && map[equipped.necklace]) svg += renderNecklace(map[equipped.necklace].style);
    if (equipped.earrings && map[equipped.earrings]) svg += renderEarrings(map[equipped.earrings].style);
    if (equipped.hair && map[equipped.hair]) {
      svg += `<g filter="url(#aiHairTexture)">${renderHairFront(map[equipped.hair].style)}</g>`;
    }
    if (equipped.glasses && map[equipped.glasses]) svg += renderGlasses(map[equipped.glasses].style);
    if (equipped.hairAcc && map[equipped.hairAcc]) svg += renderHairAcc(map[equipped.hairAcc].style);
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
        <path d="M167,66 C155,100 151,138 153,178 C160,166 165,160 170,186 C179,170 189,168 200,178 C211,168 221,170 230,186 C235,160 240,166 247,178 C249,138 245,100 233,66 Z"
              fill="url(#${ids.gVol})" stroke="${outline}" stroke-width="0.8"/>
        <path d="M156,128 Q200,118 244,128" stroke="url(#${ids.gHi})" stroke-width="7" fill="none" filter="url(#hairSheenBlur)"/>
        <g fill="none" stroke-linecap="round">
          <path d="M163,98 C159,124 158,150 157,172 M171,106 C169,132 169,156 170,180 M237,98 C241,124 242,150 243,172 M229,106 C231,132 231,156 230,180" stroke="${rootDark}" stroke-width="0.85" opacity="0.48"/>
          <path d="M167,102 C164,128 163,152 164,170 M233,102 C236,128 237,152 236,170" stroke="#fffef5" stroke-width="1.15" opacity="0.72"/>
        </g>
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
        <!-- Flowing glossy wavy back cascade -->
        <path d="M165,64 C152,108 148,162 152,216 C146,256 146,294 156,326 C166,312 172,306 178,334 C188,318 194,316 200,328 C206,316 212,318 222,334 C228,306 234,312 244,326 C254,294 254,256 248,216 C252,162 248,108 235,64 Z"
              fill="url(#${ids.gVol})" stroke="${outline}" stroke-width="0.8"/>
        <path d="M153,164 Q200,152 247,164 M152,254 Q200,242 248,254" stroke="url(#${ids.gHi})" stroke-width="8" fill="none" filter="url(#hairSheenBlur)"/>
        <g fill="none" stroke-linecap="round">
          <path d="M162,110 Q170,164 158,224 Q166,272 162,318 M238,110 Q230,164 242,224 Q234,272 238,318" stroke="${rootDark}" stroke-width="0.85" opacity="0.5"/>
          <path d="M170,118 Q178,172 168,232 Q174,278 174,324 M230,118 Q222,172 232,232 Q226,278 226,324" stroke="#fffef5" stroke-width="1.2" opacity="0.72"/>
        </g>
        <!-- Trailing silk ribbon tails peeking gracefully behind the shoulders -->
        <path d="M176,120 C166,154 154,190 144,224 L152,222 C162,190 172,156 182,126 Z" fill="${rb}" stroke="${darken(rb, 0.35)}" stroke-width="0.8" opacity="0.9"/>
        <path d="M224,120 C234,154 246,190 256,224 L248,222 C238,190 228,156 218,126 Z" fill="${rb}" stroke="${darken(rb, 0.35)}" stroke-width="0.8" opacity="0.9"/>
      </g>`;
    }

    if (s.type === 'waterfallWaves') {
      return `<g filter="url(#hairShadow)">${defs}
        <path d="M164,62 C148,108 142,164 146,222 C138,266 142,310 152,344 C162,330 168,324 176,352 C186,336 193,332 200,346 C207,332 214,336 224,352 C232,324 238,330 248,344 C258,310 262,266 254,222 C258,164 252,108 236,62 Z"
              fill="url(#${ids.gDeep})" stroke="${outline}" stroke-width="0.8"/>
        <path d="M166,64 C152,106 148,158 152,212 C146,254 148,296 156,332 C166,320 172,314 180,342 C189,328 194,324 200,336 C206,324 211,328 220,342 C228,314 234,320 244,332 C252,296 254,254 248,212 C252,158 248,106 234,64 Z"
              fill="url(#${ids.gVol})" stroke="${outline}" stroke-width="0.75"/>
        <path d="M150,154 Q200,140 250,154 M148,224 Q200,210 252,224 M152,294 Q200,282 248,294" stroke="url(#${ids.gHi})" stroke-width="8.5" fill="none" filter="url(#hairSheenBlur)"/>
        <g fill="none" stroke-linecap="round">
          <path d="M158,104 C168,144 150,188 164,236 C152,276 164,308 160,334 M242,104 C232,144 250,188 236,236 C248,276 236,308 240,334" stroke="${rootDark}" stroke-width="0.9" opacity="0.54"/>
          <path d="M166,112 C176,152 160,196 172,244 C164,284 174,312 174,338 M234,112 C224,152 240,196 228,244 C236,284 226,312 226,338" stroke="#fffef5" stroke-width="1.25" opacity="0.76"/>
        </g>
      </g>`;
    }

    if (s.type === 'layeredLob') {
      return `<g filter="url(#hairShadow)">${defs}
        <path d="M167,64 C158,98 156,138 158,178 C166,170 172,184 182,174 C190,182 195,180 200,186 C205,180 210,182 218,174 C228,184 234,170 242,178 C244,138 242,98 233,64 Z"
              fill="url(#${ids.gVol})" stroke="${outline}" stroke-width="0.8"/>
        <path d="M159,130 Q200,122 241,130" stroke="url(#${ids.gHi})" stroke-width="7" fill="none" filter="url(#hairSheenBlur)"/>
        <g fill="none" stroke-linecap="round">
          <path d="M164,104 L161,172 M173,110 L172,178 M227,110 L228,178 M236,104 L239,172" stroke="${rootDark}" stroke-width="0.8" opacity="0.45"/>
          <path d="M168,108 L166,174 M232,108 L234,174" stroke="#fffef5" stroke-width="1.15" opacity="0.7"/>
        </g>
      </g>`;
    }

    if (s.type === 'waves') {
      return `<g filter="url(#hairShadow)">${defs}
        <path d="M164,64 C151,98 145,138 147,182 C141,214 139,246 148,274 C159,260 166,254 172,278 C184,262 192,258 200,270 C208,258 216,262 228,278 C234,254 241,260 252,274 C261,246 259,214 253,182 C255,138 249,98 236,64 Z"
              fill="url(#${ids.gDeep})" stroke="${outline}" stroke-width="0.8"/>
        <path d="M166,64 C154,96 148,134 152,170 C156,198 144,226 151,260 C161,250 168,244 176,268 C188,255 194,252 200,262 C206,252 212,255 224,268 C232,244 239,250 249,260 C256,226 244,198 248,170 C252,134 246,96 234,64 Z"
              fill="url(#${ids.gVol})" stroke="${outline}" stroke-width="0.8"/>
        <path d="M150,152 Q174,142 200,150 Q226,142 250,152" stroke="url(#${ids.gHi})" stroke-width="8.5" fill="none" filter="url(#hairSheenBlur)"/>
        <path d="M148,218 Q174,206 200,214 Q226,206 252,218" stroke="url(#${ids.gHi})" stroke-width="7.5" fill="none" filter="url(#hairSheenBlur)" opacity="0.8"/>
        <g fill="none" stroke-linecap="round">
          <path d="M158,108 Q169,146 156,190 Q167,226 156,256 M242,108 Q231,146 244,190 Q233,226 244,256" stroke="${rootDark}" stroke-width="0.9" opacity="0.52"/>
          <path d="M167,114 Q177,154 166,196 Q176,230 173,260 M233,114 Q223,154 234,196 Q224,230 227,260" stroke="#fffef5" stroke-width="1.25" opacity="0.74"/>
          <path d="M148,144 C140,168 144,192 140,214 M252,144 C260,168 256,192 260,214" stroke="${s.c1}" stroke-width="0.75" opacity="0.68"/>
        </g>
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
      return `<g filter="url(#hairShadow)">${defs}
        <path d="M165,64 C157,130 153,230 153,340 L165,328 L175,352 L188,336 L200,358 L212,336 L225,352 L235,328 L247,340 C247,230 243,130 235,64 Z"
              fill="url(#${ids.gVol})" stroke="${outline}" stroke-width="0.8"/>
        <path d="M156,158 Q200,148 244,158 M155,252 Q200,244 245,252" stroke="url(#${ids.gHi})" stroke-width="8" fill="none" filter="url(#hairSheenBlur)"/>
        <g stroke-linecap="round">
          <path d="M160,104 L157,332 M169,112 L168,338 M178,120 L178,344 M222,120 L222,344 M231,112 L232,338 M240,104 L243,332" stroke="${rootDark}" stroke-width="0.8" opacity="0.48"/>
          <path d="M164,108 L162,334 M174,116 L173,344 M226,116 L227,344 M236,108 L238,334" stroke="#fffef5" stroke-width="1.25" opacity="0.72"/>
        </g>
      </g>`;
    }

    if (s.type === 'royalBraid' || s.type === 'twinBraids') {
      return `<g filter="url(#hairShadow)">${defs}
        <path d="M170,68 C166,94 170,118 182,134 L218,134 C230,118 234,94 230,68 Z" fill="url(#${ids.gDeep})" stroke="${outline}" stroke-width="0.7"/>
      </g>`;
    }

    // glamBob — sleek slim Parisian chin-length bob
    return `<g filter="url(#hairShadow)">${defs}
      <path d="M170,66 C163,88 164,110 172,124 C180,128 190,127 200,127 C210,127 220,128 228,124 C236,110 237,88 230,66 Z"
            fill="url(#${ids.gDeep})" stroke="${outline}" stroke-width="0.75"/>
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

    // 5. GLAM FRENCH BOB — SLIM, RAZOR-FEATHERED
    if (s.type === 'glamBob') {
      return `<g>${frontDefs}
        <path d="M200,38 C178,38 166,52 165,78 C164,98 166,114 175,127 C177,122 176,117 180,124 C174,112 173,95 174,80 C176,63 186,55 200,54 Z"
              fill="url(#${gL})" stroke="${outline}" stroke-width="0.6" stroke-opacity="0.64"/>
        <path d="M200,38 C222,38 234,52 235,78 C236,98 234,114 225,127 C223,122 224,117 220,124 C226,112 227,95 226,80 C224,63 214,55 200,54 Z"
              fill="url(#${gR})" stroke="${outline}" stroke-width="0.6" stroke-opacity="0.64"/>
        <path d="M173,70 C169,88 170,104 176,118 M227,70 C231,88 230,104 224,118" stroke="#fffef5" stroke-width="1.05" fill="none" opacity="0.75" stroke-linecap="round"/>
        <path d="M168,78 C166,96 168,112 175,124 M232,78 C234,96 232,112 225,124" stroke="${rootDark}" stroke-width="0.75" fill="none" opacity="0.46" stroke-linecap="round"/>
        ${naturalCrown}
      </g>`;
    }

    // 6. WAVES / LONG STRAIGHT / HALF-UP RIBBON / WATERFALL WAVES / LAYERED LOB
    const dropY = s.type === 'layeredLob' ? 168 : (s.type === 'waves' ? 196 : 210);
    const halfUpBow = s.type === 'halfUpRibbon' ? `
      <g filter="url(#garmentShadow)">
        <path d="M170,66 Q180,58 188,68 Q178,74 170,66 Z M230,66 Q220,58 212,68 Q222,74 230,66 Z" fill="${s.ribbon || '#ff96c0'}" stroke="${darken(s.ribbon || '#ff96c0', 0.35)}" stroke-width="0.8" opacity="0.9"/>
      </g>` : '';
    const templeTwist = s.type === 'waterfallWaves' ? `
      <path d="M174,64 Q167,82 167,102 M226,64 Q233,82 233,102" stroke="#fff9de" stroke-width="2.2" stroke-dasharray="3 3" fill="none" opacity="0.82"/>` : '';

    return `<g>${frontDefs}
      <!-- Slimmed, natural face-framing silk side-strands with soft feathered multi-strand tips -->
      <path d="M200,39.5 C179,39 168,52 167,77 C166,104 164,138 158,${dropY} C162,${dropY - 14} 164,${dropY - 5} 168,${dropY - 26} C170,160 172,136 173,112 C173.5,94 173.5,86 174.5,79 C176.5,63 186.5,55 200,54 Z"
            fill="url(#${gL})" stroke="${outline}" stroke-width="0.52" stroke-opacity="0.55"/>
      <path d="M200,39.5 C221,39 232,52 233,77 C234,104 236,138 242,${dropY} C238,${dropY - 14} 236,${dropY - 5} 232,${dropY - 26} C230,160 228,136 227,112 C226.5,94 226.5,86 225.5,79 C223.5,63 213.5,55 200,54 Z"
            fill="url(#${gR})" stroke="${outline}" stroke-width="0.52" stroke-opacity="0.55"/>
      <!-- Delicate airy face-framing wispy strands softly brushing the cheekbones -->
      <path d="M174,64 C169,84 168,108 164,138 C168,128 173,104 175,82 Z" fill="${s.c1}" opacity="0.58"/>
      <path d="M226,64 C231,84 232,108 236,138 C232,128 227,104 225,82 Z" fill="${s.c1}" opacity="0.58"/>
      <path d="M175,68 C170,86 172,102 167,122 M225,68 C230,86 228,102 233,122" stroke="${s.c2}" stroke-width="0.8" fill="none" opacity="0.55" stroke-linecap="round"/>
      <path d="M169,78 C167,110 165,140 161,${dropY - 24} M231,78 C233,110 235,140 239,${dropY - 24}" stroke="${shine}" stroke-width="2.4" fill="none" filter="url(#hairSheenBlur)" opacity="0.65"/>
      <path d="M171,74 C168,108 166,138 160,${dropY - 14} M229,74 C232,108 234,138 240,${dropY - 14}" stroke="#fffef5" stroke-width="0.95" fill="none" opacity="0.78" stroke-linecap="round"/>
      <path d="M173,72 C171,102 169,134 165,${dropY - 34} M227,72 C229,102 231,134 235,${dropY - 34}" stroke="${rootDark}" stroke-width="0.65" fill="none" opacity="0.42" stroke-linecap="round"/>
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
      return `<g filter="url(#garmentShadow)">${defs}
        <ellipse cx="153" cy="162" rx="18" ry="20" fill="url(#${g})" stroke="${outC}" stroke-width="1.4"/>
        <ellipse cx="247" cy="162" rx="18" ry="20" fill="url(#${g})" stroke="${outC}" stroke-width="1.4"/>
        <ellipse cx="150" cy="156" rx="7" ry="9" fill="${pearl}" opacity="0.46" filter="url(#airbrushGlow)"/>
        <ellipse cx="250" cy="156" rx="7" ry="9" fill="${pearl}" opacity="0.46" filter="url(#airbrushGlow)"/>
        <path d="M164,158 Q200,174 236,158 C236,184 233,206 228.5,229 Q200,237 171.5,229 C167,206 164,184 164,158 Z" fill="url(#${g})" stroke="${outC}" stroke-width="1.4"/>
        ${bustGloss}
        ${filigree('M165,158 Q200,174 235,158', s.trim, 1.35)}
        ${filigree('M172,229 Q200,237 228,229', s.trim, 1.2)}
        <path d="M192,167 Q200,175 208,167" fill="none" stroke="${lighten(s.trim, 0.3)}" stroke-width="1.8"/>
        <circle cx="200" cy="171" r="3" fill="${lighten(s.trim, 0.45)}" stroke="${outC}" stroke-width="0.7"/>
      </g>`;
    }
    if (s.type === 'halter') {
      // REAL SILK HALTER SCULPTED TO EXACT HOURGLASS WAIST [171..229] & HIP [165..235]!
      return `<g filter="url(#garmentShadow)">${defs}
        <path d="M185,123 C186,130 189,136 194,142 L187,145 C182,138 182,130 185,123 Z" fill="url(#${g})" stroke="${outC}" stroke-width="1.15"/>
        <path d="M215,123 C214,130 211,136 206,142 L213,145 C218,138 218,130 215,123 Z" fill="url(#${g})" stroke="${outC}" stroke-width="1.15"/>
        <path d="M185,128 Q200,136 215,128 L214,137 Q200,145 186,137 Z" fill="url(#${g})" stroke="${outC}" stroke-width="1.2"/>
        <path d="M188,138 L164,172 C164,192 169,212 171,226 C170,232 167,237 166,241 Q200,249 234,241 C233,237 230,232 229,226 C231,212 236,192 236,172 L212,138 Q200,148 188,138 Z" fill="url(#${g})" stroke="${outC}" stroke-width="1.4"/>
        ${bustGloss}
        <path d="M195,144 L182,188 M200,146 L200,192 M205,144 L218,188" stroke="${outC}" stroke-width="1.1" opacity="0.32" fill="none"/>
        ${filigree('M186,129 Q200,137 214,129', s.trim, 1.35)}
        ${filigree('M188,139 L165,172 M212,139 L235,172', s.trim, 1.3)}
        <polygon points="200,136 204.5,142 200,148 195.5,142" fill="${lighten(s.trim, 0.5)}" stroke="${outC}" stroke-width="0.9"/>
      </g>`;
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
    return `<g filter="url(#garmentShadow)">${defs}
      <path d="M174,141 L169,166 M226,141 L231,166" stroke="${outC}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M174,141 L169,166 M226,141 L231,166" stroke="${s.trim}" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M164,165 Q200,179 236,165 C235,190 231,210 229,226 C230,233 232,237 234,240 Q200,248 166,240 C168,237 170,233 171,226 C169,210 165,190 164,165 Z" fill="url(#${g})" stroke="${outC}" stroke-width="1.4"/>
      ${bustGloss}
      ${filigree('M165,166 Q200,179 235,166', s.trim, 1.3)}
    </g>`;
  }

  // -------------------- PAINTERLY PRINCESS DRESS BODICES --------------------
  function renderDressTop(s) {
    const g = uid('dt');
    const outC = darken(s.c2, 0.44);
    const pearl = lighten(s.c1, 0.62);
    let extra = '';
    if (s.puff) {
      extra += `
        <ellipse cx="151" cy="162" rx="20" ry="22" fill="url(#${g})" stroke="${outC}" stroke-width="1.45"/>
        <ellipse cx="249" cy="162" rx="20" ry="22" fill="url(#${g})" stroke="${outC}" stroke-width="1.45"/>
        <ellipse cx="148" cy="155" rx="8" ry="10" fill="${pearl}" opacity="0.5" filter="url(#airbrushGlow)"/>
        <ellipse cx="252" cy="155" rx="8" ry="10" fill="${pearl}" opacity="0.5" filter="url(#airbrushGlow)"/>
        ${filigree('M137,174 Q151,182 165,174 M235,174 Q249,182 263,174', s.trim, 1.25)}`;
    }
    if (s.offShoulder) {
      extra += `
        <path d="M140,164 Q159,152 175,167 L168,188 Q149,189 140,178 Z" fill="url(#${g})" stroke="${outC}" stroke-width="1.4"/>
        <path d="M260,164 Q241,152 225,167 L232,188 Q251,189 260,178 Z" fill="url(#${g})" stroke="${outC}" stroke-width="1.4"/>
        <path d="M144,167 Q159,159 171,170 M256,167 Q241,159 229,170" fill="none" stroke="${pearl}" stroke-width="3.6" filter="url(#airbrushGlow)" opacity="0.65"/>
        ${filigree('M141,164 Q159,153 174,167 M259,164 Q241,153 226,167', s.trim, 1.25)}`;
    }
    let lacing = '';
    if (s.laced) {
      lacing = `<path d="M193,180 L207,188 M207,180 L193,188 M193,196 L207,204 M207,196 L193,204 M193,212 L207,220 M207,212 L193,220" stroke="${lighten(s.trim, 0.35)}" stroke-width="1.7" stroke-linecap="round"/>`;
    }
    return `<g filter="url(#garmentShadow)">
      <defs>${satinGradDef(g, s.c1, s.c2)}</defs>
      ${extra}
      <path d="M163,164 Q182,150 200,167 Q218,150 237,164 C236,188 232,208 228.5,230 Q200,250 171.5,230 C168,208 164,188 163,164 Z" fill="url(#${g})" stroke="${outC}" stroke-width="1.45"/>
      <ellipse cx="182" cy="171" rx="11.5" ry="7.5" fill="${pearl}" opacity="0.52" filter="url(#airbrushGlow)"/>
      <ellipse cx="218" cy="171" rx="11.5" ry="7.5" fill="${pearl}" opacity="0.52" filter="url(#airbrushGlow)"/>
      <path d="M200,174 L200,236" stroke="${pearl}" stroke-width="6.5" filter="url(#airbrushGlow)" opacity="0.42"/>
      <path d="M169,188 Q184,196 200,188 Q216,196 231,188" fill="none" stroke="${outC}" stroke-width="2.4" filter="url(#softCrease)" opacity="0.38"/>
      ${filigree('M163,163 Q182,150 200,167 Q218,150 237,163', s.trim, 1.45)}
      ${filigree('M178,167 C181,192 183,214 185,235 M222,167 C219,192 217,214 215,235', s.trim, 1.15, 0.85)}
      ${filigree('M171,231 Q200,251 229,231', s.trim, 1.4)}
      ${filigree('M179,182 C188,176 194,186 189,193 M221,182 C212,176 206,186 211,193', s.trim, 1.0, 0.8)}
      ${lacing}
      <polygon points="200,171 205.5,178 200,185 194.5,178" fill="${lighten(s.trim, 0.3)}" stroke="${darken(s.trim, 0.45)}" stroke-width="1"/>
      <polygon points="200,173 203,178 200,182 197,178" fill="#ffffff" opacity="0.82"/>
      ${fairySparkles([[200, 175, 3.8]], [[180, 168, 1.1], [220, 168, 1.1]])}
    </g>`;
  }

  // -------------------- BOTTOMS (LOWERED NATURAL HIP-HUGGER WAISTBAND FOR PANTS!) --------------------
  function renderBottom(s) {
    const g = uid('bt');
    const outC = darken(s.c2, 0.42);
    const pearl = lighten(s.c1, 0.56);
    const defs = `<defs>${satinGradDef(g, s.c1, s.c2)}</defs>`;

    if (s.type === 'palazzo') {
      // Tailored hip-hugging palazzo trousers fitted to measured hips [164..236] -> [149..251] & sleek fluid drape!
      return `<g filter="url(#garmentShadow)">${defs}
        <path d="M164,240 Q200,246 236,240 C248,262 252,286 251,322 L245,556 L203.5,556 L200,302 L196.5,556 L155,556 L149,322 C148,286 152,262 164,240 Z"
              fill="url(#${g})" stroke="${outC}" stroke-width="1.4"/>
        <path d="M174,258 C171,348 171,454 171,552 M226,258 C229,348 229,454 229,552" stroke="${pearl}" stroke-width="6.5" fill="none" filter="url(#airbrushGlow)" opacity="0.42"/>
        <path d="M188,262 L187,552 M212,262 L213,552" stroke="${outC}" stroke-width="3.0" fill="none" filter="url(#softCrease)" opacity="0.32"/>
        <path d="M176,254 L173,552 M224,254 L227,552" stroke="#ffffff" stroke-width="1.15" opacity="0.45"/>
        <path d="M164,239 Q200,245 236,239 L238,248 Q200,254 162,248 Z" fill="${s.trim}" stroke="${darken(s.trim, 0.45)}" stroke-width="1.1"/>
        <rect x="193" y="241" width="14" height="10" rx="3" fill="${lighten(s.trim, 0.45)}" stroke="${darken(s.trim, 0.48)}" stroke-width="1.1"/>
        <circle cx="200" cy="246" r="2.5" fill="#ffffff"/>
      </g>`;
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
      // Precision anatomical skinny trousers hugging measured hips [149.5..250.5], knees [164..236], calves [161.5..238.5] & ankles [175.5..224.5]!
      return `<g filter="url(#garmentShadow)">${defs}
        <path d="M164,240 Q200,246 236,240
                 C248,262 252,286 250,316
                 C246,352 240,384 235.5,412
                 C239.5,442 238,472 230.5,504
                 L224.5,542 L205,542
                 C204,502 204,458 205.5,416
                 L201.5,300 L198.5,300 L194.5,416
                 C196,458 196,502 195,542
                 L175.5,542 L169.5,504
                 C162,472 160.5,442 164.5,412
                 C160,384 154,352 150,316
                 C148,286 152,262 164,240 Z"
              fill="url(#${g})" stroke="${outC}" stroke-width="1.35"/>
        <path d="M174,266 C174,322 176,380 178,420 C177,464 179,506 182,536" stroke="${pearl}" stroke-width="5" fill="none" filter="url(#airbrushGlow)" opacity="0.34"/>
        <path d="M226,266 C226,322 224,380 222,420 C223,464 221,506 218,536" stroke="${pearl}" stroke-width="5" fill="none" filter="url(#airbrushGlow)" opacity="0.34"/>
        <path d="M164,239 Q200,245 236,239 L238,247.5 Q200,253.5 162,247.5 Z" fill="${s.trim}" stroke="${darken(s.trim, 0.45)}" stroke-width="1.1"/>
        <rect x="195" y="241" width="10" height="10" rx="2.5" fill="${lighten(s.trim, 0.5)}" stroke="${darken(s.trim, 0.48)}" stroke-width="1"/>
      </g>`;
    }

    if (s.type === 'mini') {
      // Tailored curve-hugging mini skirt fitted cleanly to waist [169..231] & hips [149..251]!
      return `<g filter="url(#garmentShadow)">${defs}
        <path d="M169,232 Q200,237 231,232 C245,258 251,286 251,330 L212,330 L205.5,304 L198,330 L149,330 C149,286 155,258 169,232 Z"
              fill="url(#${g})" stroke="${outC}" stroke-width="1.4"/>
        <path d="M175,248 C170,276 168,302 168,326 M225,248 C230,276 232,302 232,326" stroke="${pearl}" stroke-width="6" fill="none" filter="url(#airbrushGlow)" opacity="0.44"/>
        ${filigree('M150,328 L198,328 L205.5,304 L212,328 L250,328', s.trim, 1.3)}
        <path d="M169,230 Q200,235 231,230 L233,238 Q200,243 167,238 Z" fill="${s.trim}" stroke="${darken(s.trim, 0.45)}" stroke-width="1.1"/>
        <polygon points="200,231 205,236 200,241 195,236" fill="#ffffff" stroke="${darken(s.trim, 0.45)}" stroke-width="0.9"/>
      </g>`;
    }

    if (s.type === 'pencil') {
      // Sculpted haute-couture pencil skirt hugging waist [169..231], hips [149..251] & knees [163.5..236.5]!
      return `<g filter="url(#garmentShadow)">${defs}
        <path d="M169,230 Q200,235 231,230 C246,258 251,288 245.5,352 L236.5,420 L163.5,420 L154.5,352 C149,288 154,258 169,230 Z"
              fill="url(#${g})" stroke="${outC}" stroke-width="1.4"/>
        <path d="M180,248 C178,298 179,356 182,414 M220,248 C222,298 221,356 218,414" stroke="${pearl}" stroke-width="6.5" fill="none" filter="url(#airbrushGlow)" opacity="0.45"/>
        <path d="M170,233 Q200,238 230,233" stroke="#fffdf8" stroke-width="4.2" stroke-dasharray="0.5 6" stroke-linecap="round"/>
        ${filigree('M164.5,417 L235.5,417', s.trim, 1.15)}
      </g>`;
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

  // -------------------- PAINTERLY ROYAL BALLGOWN SKIRTS & FULL DRESSES --------------------
  function renderDressBottom(s) {
    const g = uid('db'), gTulle = uid('dbt');
    const outC = darken(s.c2, 0.44);
    const pearl = lighten(s.c1, 0.62);
    let extra = '';
    if (s.draped) {
      extra += `
        <path d="M170,231 Q134,310 98,378 Q150,410 200,372 Q250,410 302,378 Q266,310 230,231 Z" fill="url(#${gTulle})" stroke="${outC}" stroke-width="1.35"/>
        <path d="M132,356 Q166,386 200,362 Q234,386 268,356" fill="none" stroke="${pearl}" stroke-width="5.5" filter="url(#airbrushGlow)" opacity="0.58"/>
        ${filigree('M98,378 Q150,410 200,372 Q250,410 302,378', s.trim, 1.65)}
        <polygon points="200,364 206,372 200,380 194,372" fill="${lighten(s.trim, 0.4)}" stroke="${darken(s.trim, 0.45)}" stroke-width="1"/>`;
    }
    const sparkles = s.shimmer
      ? fairySparkles(
          [[146, 342, 4.6], [254, 358, 4.6], [200, 448, 4.2], [122, 514, 3.6], [278, 518, 3.6]],
          [[166, 398, 1.5], [236, 412, 1.5], [182, 488, 1.4], [220, 502, 1.4], [156, 536, 1.2], [244, 538, 1.2], [200, 316, 1.3]]
        )
      : fairySparkles([[164, 410, 3.4], [238, 424, 3.4]], [[200, 486, 1.3]]);

    return `<g filter="url(#garmentShadow)">
      <defs>
        ${satinGradDef(g, s.c1, s.c2)}
        <linearGradient id="${gTulle}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${pearl}" stop-opacity="0.72"/>
          <stop offset="65%" stop-color="${s.c1}" stop-opacity="0.58"/>
          <stop offset="100%" stop-color="${s.c2}" stop-opacity="0.38"/>
        </linearGradient>
      </defs>
      <path d="M170,228 Q200,247 230,228 C282,286 322,408 332,562 Q266,586 200,572 Q134,586 68,562 C78,408 118,286 170,228 Z" fill="url(#${g})" stroke="${outC}" stroke-width="1.65"/>
      <path d="M177,238 C158,342 130,452 104,564 M192,244 C188,354 184,462 182,570 M208,244 C212,354 216,462 218,570 M223,238 C242,342 270,452 296,564" stroke="${outC}" stroke-width="4.5" fill="none" filter="url(#softCrease)" opacity="0.34"/>
      <path d="M184,244 C174,350 156,458 142,566 M200,246 L200,566 M216,244 C226,350 244,458 258,566" stroke="${pearl}" stroke-width="9" fill="none" filter="url(#airbrushGlow)" opacity="0.54"/>
      <path d="M170,242 C142,340 108,448 86,556 M230,242 C258,340 292,448 314,556" stroke="${pearl}" stroke-width="6" fill="none" filter="url(#airbrushGlow)" opacity="0.38"/>
      ${filigree('M73,552 Q136,574 200,560 Q264,574 327,552', s.trim, 1.85)}
      ${filigree('M84,536 Q116,554 146,544 Q174,556 200,544 Q226,556 254,544 Q284,554 316,536', s.trim, 1.15, 0.85)}
      ${filigree('M178,242 C164,342 138,444 114,544 M222,242 C236,342 262,444 286,544', s.trim, 1.0, 0.58)}
      ${extra}
      ${sparkles}
    </g>`;
  }

  function renderFullDress(s) {
    const outC = darken(s.c2, 0.44);
    const pearl = lighten(s.c1, 0.62);

    if (s.type === 'cocktailMini') {
      const g = uid('ck');
      return `<g filter="url(#garmentShadow)">
        <defs>${satinGradDef(g, s.c1, s.c2)}</defs>
        <path d="M174,142 L170,164 M226,142 L230,164" stroke="${darken(s.trim, 0.4)}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M174,142 L170,164 M226,142 L230,164" stroke="${lighten(s.trim, 0.4)}" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M163,165 Q180,152 200,169 Q220,152 237,165 C235,188 232,208 228.5,228 C249,262 256,302 256,352 Q228,365 200,358 Q172,365 144,352 C144,302 151,262 171.5,228 C168,208 165,188 163,165 Z"
              fill="url(#${g})" stroke="${outC}" stroke-width="1.45"/>
        <ellipse cx="182" cy="173" rx="11" ry="7" fill="${pearl}" opacity="0.52" filter="url(#airbrushGlow)"/>
        <ellipse cx="218" cy="173" rx="11" ry="7" fill="${pearl}" opacity="0.52" filter="url(#airbrushGlow)"/>
        <path d="M180,242 L166,352 M200,240 L200,355 M220,242 L234,352" stroke="${pearl}" stroke-width="6" fill="none" filter="url(#airbrushGlow)" opacity="0.48"/>
        <path d="M175,244 L156,352 M225,244 L244,352" stroke="${outC}" stroke-width="2.8" fill="none" filter="url(#softCrease)" opacity="0.34"/>
        ${filigree('M164,165 Q180,153 200,169 Q220,153 236,165', s.trim, 1.35)}
        ${filigree('M171.5,228 Q200,239 228.5,228', s.trim, 2.0)}
        ${filigree('M146,348 Q172,360 200,354 Q228,360 254,348', s.trim, 1.3)}
        <polygon points="200,225 205,233 200,241 195,233" fill="#ffffff" stroke="${darken(s.trim, 0.45)}" stroke-width="1"/>
        ${fairySparkles([[168, 294, 4], [232, 306, 4], [198, 336, 3.6]], [[182, 276, 1.3], [218, 286, 1.3], [160, 334, 1.2], [240, 338, 1.2]])}
      </g>`;
    }

    if (s.type === 'grandPrizeGown') {
      const g1 = uid('gp1'), g2 = uid('gp2'), gHalo = uid('gph');
      return `<g filter="url(#garmentShadow)">
        <defs>
          <linearGradient id="${g1}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fff4cc"/><stop offset="28%" stop-color="${s.c1}"/><stop offset="58%" stop-color="${s.c2}"/><stop offset="88%" stop-color="${s.c3}"/><stop offset="100%" stop-color="#2b125c"/>
          </linearGradient>
          <linearGradient id="${g2}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fffef0" stop-opacity="0.88"/><stop offset="50%" stop-color="#ffd2eb" stop-opacity="0.58"/><stop offset="100%" stop-color="#9e54d4" stop-opacity="0.22"/>
          </linearGradient>
          <radialGradient id="${gHalo}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fff3b8" stop-opacity="0.34"/><stop offset="100%" stop-color="#ff99dc" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <ellipse cx="200" cy="400" rx="158" ry="190" fill="url(#${gHalo})"/>
        <path d="M161,162 Q182,147 200,166 Q218,147 239,162 L230,228 C290,288 332,412 344,570 Q272,594 200,578 Q128,594 56,570 C68,412 110,288 170,228 Z" fill="url(#${g1})" stroke="#54236b" stroke-width="1.75"/>
        <path d="M178,244 C156,352 128,464 106,570 M200,248 L200,572 M222,244 C244,352 272,464 294,570" stroke="#fffdf5" stroke-width="10" fill="none" filter="url(#airbrushGlow)" opacity="0.48"/>
        <path d="M170,228 Q200,250 230,228 C270,295 298,396 304,500 Q250,470 200,496 Q150,470 96,500 C102,396 130,295 170,228 Z" fill="url(#${g2})" stroke="#80409c" stroke-width="1.4"/>
        <path d="M139,162 Q158,150 175,166 L168,187 Q149,187 139,176 Z M261,162 Q242,150 225,166 L232,187 Q251,187 261,176 Z" fill="#ffefc2" stroke="#8f5c20" stroke-width="1.35"/>
        <ellipse cx="182" cy="171" rx="11" ry="7" fill="#ffffff" opacity="0.62" filter="url(#airbrushGlow)"/>
        <ellipse cx="218" cy="171" rx="11" ry="7" fill="#ffffff" opacity="0.62" filter="url(#airbrushGlow)"/>
        ${filigree('M162,162 Q182,148 200,166 Q218,148 238,162', '#ffe899', 1.65)}
        ${filigree('M96,500 Q150,470 200,496 Q250,470 304,500', '#ffe899', 1.7)}
        ${filigree('M62,562 Q130,586 200,570 Q270,586 338,562', '#ffe899', 1.9)}
        <polygon points="200,218 209,232 200,246 191,232" fill="#99f2ff" stroke="#8a5a18" stroke-width="1.4"/>
        <polygon points="200,221 205,232 200,241 195,232" fill="#ffffff" opacity="0.82"/>
        ${fairySparkles([[138, 362, 6.2], [262, 382, 6.2], [200, 452, 7.2], [116, 522, 4.6], [284, 524, 4.6]], [[170, 314, 1.8], [230, 326, 1.8], [156, 442, 1.7], [244, 456, 1.7], [200, 530, 1.8]])}
      </g>`;
    }

    if (s.type === 'mermaidGown') {
      // Hourglass-tailored couture mermaid gown hugging real bust [163..237], waist [171..229], hips [149.5..250.5] & knees [163.5..236.5]!
      const g = uid('mg');
      return `<g filter="url(#garmentShadow)">
        <defs>${satinGradDef(g, s.c1, s.c2)}</defs>
        <path d="M174,142 L170,164 M226,142 L230,164" stroke="${darken(s.trim, 0.4)}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M174,142 L170,164 M226,142 L230,164" stroke="${lighten(s.trim, 0.45)}" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M163,166 Q180,152 200,170 Q220,152 237,166 C236,184 233,204 228.5,228 C246,256 251,286 245.5,332 L236.5,420 C252,470 270,528 282,566 Q254,578 228,568 L217,356 L204,568 Q160,580 118,566 C130,528 148,470 163.5,420 L154.5,332 C149,286 154,256 171.5,228 C167,204 164,184 163,166 Z"
              fill="url(#${g})" stroke="${outC}" stroke-width="1.5"/>
        <ellipse cx="181" cy="173" rx="11" ry="7.5" fill="${pearl}" opacity="0.46" filter="url(#airbrushGlow)"/>
        <ellipse cx="219" cy="173" rx="11" ry="7.5" fill="${pearl}" opacity="0.46" filter="url(#airbrushGlow)"/>
        <path d="M176,246 C173,298 176,360 176,422 C170,472 160,520 151,562" stroke="${pearl}" stroke-width="7.5" fill="none" filter="url(#airbrushGlow)" opacity="0.42"/>
        <path d="M225,246 C228,286 225,326 221,354" stroke="${pearl}" stroke-width="5.5" fill="none" filter="url(#airbrushGlow)" opacity="0.38"/>
        <path d="M239,458 C249,496 260,532 269,562" stroke="${pearl}" stroke-width="5.5" fill="none" filter="url(#airbrushGlow)" opacity="0.35"/>
        ${filigree('M164,166 Q180,153 200,170 Q220,153 236,166', s.trim, 1.45)}
        ${filigree('M172,229 Q200,241 228,229', s.trim, 2.1)}
        ${filigree('M217,356 L228,566', s.trim, 1.45)}
        ${filigree('M120,562 Q160,574 203,564 M229,564 Q254,572 280,562', s.trim, 1.35)}
        <polygon points="200,225 206,233 200,241 194,233" fill="${lighten(s.trim, 0.4)}" stroke="${darken(s.trim, 0.48)}" stroke-width="1"/>
        ${s.sparkle ? fairySparkles([[200, 232, 4.4], [168, 360, 4], [219, 392, 3.6]], [[180, 174, 1.2], [220, 174, 1.2]]) : fairySparkles([[200, 232, 3.6]], [[221, 386, 1.2]])}
      </g>`;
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
    return halo +
      renderDressBottom({ c1: s.c1, c2: s.c2, trim: s.trim, draped: s.draped, shimmer: s.sparkle }) +
      renderDressTop({ c1: s.c1, c2: s.c2, trim: s.trim, puff: s.neckline === 'puff', offShoulder: s.neckline === 'offShoulder', laced: s.laced });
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
      // Slimmed glamorous fur jacket with full upper-shoulder ridge coverage (y=129..143)
      return `<g filter="url(#garmentShadow)">${defs}
        <path d="M182,129 C163,130 148,135 141,144 C138,169 137,195 134,220 C129,246 124,268 120,290 L140,293 C147,268 154,245 159,221 C162,203 163,191 164,184 L183,144 Z"
              fill="url(#${gSlvL})" stroke="${outC}" stroke-width="1.35"/>
        <path d="M218,129 C237,130 252,135 259,144 C262,169 263,195 266,220 C271,246 276,268 280,290 L260,293 C253,268 246,245 241,221 C238,203 237,191 236,184 L217,144 Z"
              fill="url(#${gSlvR})" stroke="${outC}" stroke-width="1.35"/>
        <path d="M182,129 L163,144 L164,186 C167,205 169,220 165,236 C160,248 155,256 152,264 Q172,268 193,264 L191,170 Z"
              fill="url(#${g})" stroke="${outC}" stroke-width="1.35"/>
        <path d="M218,129 L237,144 L236,186 C233,205 231,220 235,236 C240,248 245,256 248,264 Q228,268 207,264 L209,170 Z"
              fill="url(#${g})" stroke="${outC}" stroke-width="1.35"/>
        <g fill="none" stroke-linecap="round">
          <path d="M140,184 Q150,188 161,184 M134,224 Q146,229 158,224 M126,260 Q136,265 147,260" stroke="${outC}" stroke-width="1.8" opacity="0.26"/>
          <path d="M260,184 Q250,188 239,184 M266,224 Q254,229 242,224 M274,260 Q264,265 253,260" stroke="${outC}" stroke-width="1.8" opacity="0.26"/>
          <path d="M167,206 Q179,210 191,206 M162,238 Q176,243 192,238" stroke="${outC}" stroke-width="1.8" opacity="0.26"/>
          <path d="M233,206 Q221,210 209,206 M238,238 Q224,243 208,238" stroke="${outC}" stroke-width="1.8" opacity="0.26"/>
          <path d="M150,154 C144,196 138,242 131,284 M250,154 C256,196 262,242 269,284" stroke="${pearl}" stroke-width="5.5" filter="url(#airbrushGlow)" opacity="0.56"/>
        </g>
        <path d="M182,129 C163,136 154,156 177,183 L192,188 L187,138 Z" fill="${lighten(s.c1, 0.25)}" stroke="${outC}" stroke-width="1.25"/>
        <path d="M218,129 C237,136 246,156 223,183 L208,188 L213,138 Z" fill="${lighten(s.c1, 0.25)}" stroke="${outC}" stroke-width="1.25"/>
        <path d="M120,287 L140,291 M280,287 L260,291" stroke="#fffdf7" stroke-width="6.5" stroke-linecap="round"/>
      </g>`;
    }

    if (s.type === 'moto') {
      // Precision-tailored slim biker moto jacket hugging measured arms [122.5..137.5] & cinched waist [170..230]!
      return `<g filter="url(#garmentShadow)">${defs}
        <path d="M182,129 C164,130 149,135 143,144 C140.5,168 139,195 136,219 C131,245 126.5,267 122.5,289 L137.5,291 C144.5,266 151.5,244 156.5,220 C159.5,202 161.5,190 163,184 L183,144 Z"
              fill="url(#${gSlvL})" stroke="${outC}" stroke-width="1.35"/>
        <path d="M218,129 C236,130 251,135 257,144 C259.5,168 261,195 264,219 C269,245 273.5,267 277.5,289 L262.5,291 C255.5,266 248.5,244 243.5,220 C240.5,202 238.5,190 237,184 L217,144 Z"
              fill="url(#${gSlvR})" stroke="${outC}" stroke-width="1.35"/>
        <path d="M182,129 L163,144 L164,186 C168,205 170.5,220 169,233 C166,242 161,248 159,254 L193,254 L191,168 Z"
              fill="url(#${g})" stroke="${outC}" stroke-width="1.35"/>
        <path d="M218,129 L237,144 L236,186 C232,205 229.5,220 231,233 C234,242 239,248 241,254 L207,254 L209,168 Z"
              fill="url(#${g})" stroke="${outC}" stroke-width="1.35"/>
        <path d="M150,152 C145,192 139,238 131,282 M250,152 C255,192 261,238 269,282" stroke="#ffffff" stroke-width="3.4" fill="none" filter="url(#airbrushGlow)" opacity="0.28"/>
        <path d="M182,130 L169,162 L178,166 L172,175 L190,191 L191,164 Z" fill="${lighten(s.c1, 0.14)}" stroke="${outC}" stroke-width="1.15"/>
        <path d="M218,130 L231,162 L222,166 L228,175 L210,191 L209,164 Z" fill="${lighten(s.c1, 0.14)}" stroke="${outC}" stroke-width="1.15"/>
        ${filigree('M190,170 L188,252 M210,170 L212,252', s.trim, 1.3)}
        ${filigree('M170,226 L181,233 M230,226 L219,233', s.trim, 1.1)}
        ${filigree('M123.5,285 L137.5,288 M276.5,285 L262.5,288', s.trim, 1.4)}
        <circle cx="174" cy="162" r="2" fill="${lighten(s.trim, 0.35)}" stroke="${darken(s.trim, 0.45)}" stroke-width="0.7"/>
        <circle cx="226" cy="162" r="2" fill="${lighten(s.trim, 0.35)}" stroke="${darken(s.trim, 0.45)}" stroke-width="0.7"/>
        <path d="M159,249 L193,249 L193,255 L158,255 Z M207,249 L241,249 L242,255 L207,255 Z" fill="${darken(s.c2, 0.2)}" stroke="${s.trim}" stroke-width="0.95"/>
      </g>`;
    }

    // Precision-tailored Couture Blazer hugging real arms [122.5..137.5], cinched waist [170..230] & hips [155..245]!
    return `<g filter="url(#garmentShadow)">${defs}
      <path d="M182,129 C164,130 149,135 143,144 C140.5,168 139,195 136,219 C131,245 126.5,267 122.5,289 L137.5,291 C144.5,266 151.5,244 156.5,220 C159.5,202 161.5,190 163,184 L183,144 Z"
            fill="url(#${gSlvL})" stroke="${outC}" stroke-width="1.35"/>
      <path d="M218,129 C236,130 251,135 257,144 C259.5,168 261,195 264,219 C269,245 273.5,267 277.5,289 L262.5,291 C255.5,266 248.5,244 243.5,220 C240.5,202 238.5,190 237,184 L217,144 Z"
            fill="url(#${gSlvR})" stroke="${outC}" stroke-width="1.35"/>
      <path d="M182,129 L163,144 L164,186 C168,205 170.5,220 168.5,235 C163,247 158,255 155,262 Q173,266 192,262 L191,166 Z"
            fill="url(#${g})" stroke="${outC}" stroke-width="1.35"/>
      <path d="M218,129 L237,144 L236,186 C232,205 229.5,220 231.5,235 C237,247 242,255 245,262 Q227,266 208,262 L209,166 Z"
            fill="url(#${g})" stroke="${outC}" stroke-width="1.35"/>
      <path d="M150,152 C145,194 138,240 131,283 M250,152 C255,194 262,240 269,283" stroke="${pearl}" stroke-width="4.2" fill="none" filter="url(#airbrushGlow)" opacity="0.44"/>
      <path d="M176,174 C174,208 172,235 168,256 M224,174 C226,208 228,235 232,256" stroke="${pearl}" stroke-width="4.6" fill="none" filter="url(#airbrushGlow)" opacity="0.42"/>
      <path d="M182,130 L170,166 L188,196 L191,166 Z" fill="${lighten(s.c1, 0.16)}" stroke="${outC}" stroke-width="1.15"/>
      <path d="M218,130 L230,166 L212,196 L209,166 Z" fill="${lighten(s.c1, 0.16)}" stroke="${outC}" stroke-width="1.15"/>
      ${filigree('M182,130 L170,166 L188,196 M218,130 L230,166 L212,196', s.trim, 1.25)}
      ${filigree('M123.5,284 L137.5,287 M276.5,284 L262.5,287', s.trim, 1.5)}
      ${filigree('M163,242 L180,244 M237,242 L220,244', s.trim, 1.1)}
      <g>
        <circle cx="183" cy="212" r="2.8" fill="${lighten(s.trim, 0.25)}" stroke="${darken(s.trim, 0.48)}" stroke-width="0.85"/><circle cx="182" cy="211" r="0.85" fill="#fff"/>
        <circle cx="183" cy="232" r="2.8" fill="${lighten(s.trim, 0.25)}" stroke="${darken(s.trim, 0.48)}" stroke-width="0.85"/><circle cx="182" cy="231" r="0.85" fill="#fff"/>
        <circle cx="217" cy="212" r="2.8" fill="${lighten(s.trim, 0.25)}" stroke="${darken(s.trim, 0.48)}" stroke-width="0.85"/><circle cx="216" cy="211" r="0.85" fill="#fff"/>
        <circle cx="217" cy="232" r="2.8" fill="${lighten(s.trim, 0.25)}" stroke="${darken(s.trim, 0.48)}" stroke-width="0.85"/><circle cx="216" cy="231" r="0.85" fill="#fff"/>
      </g>
    </g>`;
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

  function renderThumbnail(item) {
    const viewBoxes = {
      hair: '104 6 196 244',
      hairAcc: '160 18 80 50',
      glasses: '166 68 68 34',
      earrings: '160 80 80 34',
      necklace: '172 122 56 48',
      top: '132 114 136 138',
      dressTop: '132 136 136 118',
      jacket: '112 130 176 172',
      bottom: '105 225 190 250',
      dressBottom: '65 220 270 360',
      fullDress: '55 135 290 455',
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
    return `<svg viewBox="${vb}" class="item-thumb-svg" xmlns="http://www.w3.org/2000/svg">${SHARED_DEFS}${renderBackLayer(eq)}${renderFrontLayer(eq)}</svg>`;
  }

  function renderFullDollSvg(equipped) {
    return `
      <svg class="doll-svg" viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">
        ${SHARED_DEFS}
        <g class="layer-back">${renderBackLayer(equipped)}</g>
        <image href="assets/doll-base.png" x="0" y="0" width="400" height="600" preserveAspectRatio="xMidYMid meet"/>
        <g class="layer-front">${renderFrontLayer(equipped)}</g>
      </svg>`;
  }

  return { renderFullDollSvg, renderThumbnail };
})();
