// ============================================================================
// CIUSZKI DLA MAMUSI — INTERACTIVE UI CONTROLLER (v1.2)
// - Auto-rolling Date Invitations with Accept button in on-screen notification!
// - Green-highlight requirements (no squares) for Mamusia regular, story & Caitlyn!
// - Caitlyn mirrors Mamusia mechanics (rose 5m cd, +5 tickets, auto date invite)
// - Instagram tab with posts, likes, comments & reputation replies!
// - Pet Food Shop + Pet Inventory + Vet snacks/medicine!
// - Animated Wheel of Fortune (rim lights, ticking pointer, confetti burst!)
// - 5-Horse Race with +30 coins win!
// ============================================================================

(function () {
  const E = window.GameEngine;
  const W = window.GameWardrobe;
  const World = window.GameWorld;
  const Doll = window.DollRenderer;
  const Sfx = window.SoundEngine;

  // Lekkie, bez-defsowe ikony SVG (zero zduplikowanych id="gc"/"tk" w DOM i brak filtrów drop-shadow na mobilkach!)
  const COIN_ICO = `<svg class="coin-svg" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10.5" fill="#e8ab26" stroke="#ffe894" stroke-width="1.3"/>
    <circle cx="11.2" cy="11.2" r="8.2" fill="#f7c948" opacity="0.72"/>
    <circle cx="12" cy="12" r="7.5" fill="none" stroke="#b57410" stroke-width="1"/>
    <path d="M12,7 L13.4,10.2 L16.8,10.6 L14.2,12.8 L15,16.2 L12,14.4 L9,16.2 L9.8,12.8 L7.2,10.6 L10.6,10.2 Z" fill="#fff7cc"/>
  </svg>`;

  const TICKET_ICO = `<svg class="ticket-svg" viewBox="0 0 28 20" aria-hidden="true">
    <path d="M2,3 L26,3 L26,7.5 A2.5,2.5 0 0 0 26,12.5 L26,17 L2,17 L2,12.5 A2.5,2.5 0 0 0 2,7.5 Z" fill="#b44bc8" stroke="#fff0b8" stroke-width="1.3"/>
    <path d="M2,3 L14,3 L14,17 L2,17 L2,12.5 A2.5,2.5 0 0 0 2,7.5 Z" fill="#e692c8" opacity="0.48"/>
    <line x1="9" y1="4" x2="9" y2="16" stroke="#fff3c4" stroke-width="1.1" stroke-dasharray="2 2"/>
    <path d="M17.5,6.5 L18.5,9 L21,9.3 L19,11 L19.6,13.5 L17.5,12.2 L15.4,13.5 L16,11 L14,9.3 L16.5,9 Z" fill="#fff7d4"/>
  </svg>`;

  function isMobileOrCoarse() {
    return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      && window.matchMedia('(max-width: 1020px), (pointer: coarse)').matches;
  }

  function cryptoRandInt(max) {
    if (max <= 1) return 0;
    if (window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      return buf[0] % max;
    }
    return Math.floor(Math.random() * max);
  }

  function shuffledIndices(len, prevOrder) {
    const arr = Array.from({ length: len }, (_, i) => i);
    for (let attempt = 0; attempt < 6; attempt++) {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = cryptoRandInt(i + 1);
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      if (!prevOrder || arr.length !== prevOrder.length || arr.some((v, idx) => v !== prevOrder[idx])) break;
    }
    return arr;
  }

  // Zwiększona losowość i brak ciągłych remisów w pierwszych 3 ruchach u Gertrudy!
  let gertrudaRpsBag = [];
  let lastGertrudaRpsMove = null;
  let gertrudaRpsTurn = 0;
  let gertrudaReplyFeedback = null;
  let lastGertrudaTauntId = null;
  let gertrudaOptOrder = [];
  function pickGertrudaRpsMove(playerMove = null) {
    if (gertrudaRpsBag.length === 0) {
      const base = ['kamien', 'papier', 'nozyce', 'kamien', 'papier', 'nozyce'];
      for (let i = base.length - 1; i > 0; i--) {
        const j = cryptoRandInt(i + 1);
        [base[i], base[j]] = [base[j], base[i]];
      }
      gertrudaRpsBag = base;
    }
    gertrudaRpsTurn += 1;
    // W pierwszych 3 ruchach pojedynku pilnuj, by NIE było ciągłych remisów!
    if (playerMove && gertrudaRpsTurn <= 3 && gertrudaRpsBag[0] === playerMove) {
      const avoidChance = gertrudaRpsTurn === 1 ? 82 : 100;
      if (cryptoRandInt(100) < avoidChance) {
        const nonDrawMoves = ['kamien', 'papier', 'nozyce'].filter(m => m !== playerMove);
        const picked = nonDrawMoves[cryptoRandInt(nonDrawMoves.length)];
        lastGertrudaRpsMove = picked;
        return picked;
      }
    }
    if (lastGertrudaRpsMove && gertrudaRpsBag[0] === lastGertrudaRpsMove && cryptoRandInt(100) < 85) {
      const altIdx = gertrudaRpsBag.findIndex(m => m !== lastGertrudaRpsMove);
      if (altIdx > 0) {
        [gertrudaRpsBag[0], gertrudaRpsBag[altIdx]] = [gertrudaRpsBag[altIdx], gertrudaRpsBag[0]];
      }
    }
    const move = gertrudaRpsBag.shift();
    lastGertrudaRpsMove = move;
    return move;
  }

  let activeTab = 'wardrobe';
  let activeCategory = 'cale_sukienki';
  let activeCasinoTab = 'blackjack';
  let lastMommyDlgId = null;
  let mommyOptOrder = [];
  let mommyReplyFeedback = null;
  let mommyDlgWasCooling = false;
  let lastCaitlynFlirtId = null;
  let caitlynOptOrder = [];
  let caitlynReplyFeedback = null;
  let caitlynFlirtWasCooling = false;
  let lastLeonDlgId = null;
  let leonOptOrder = [];
  let leonReplyFeedback = null;
  let leonDlgWasCooling = false;
  let lastJoeDlgId = null;
  let joeOptOrder = [];
  let joeReplyFeedback = null;
  let joeDlgWasCooling = false;
  let lastVioletTauntId = null;
  let violetOptOrder = [];
  let violetReplyFeedback = null;
  let violetTauntWasCooling = false;
  let igReactToCaption = true;
  let igVisibleLimit = 6;
  let wardrobeThumbObserver = null;

  let bj = { active: false, dealing: false, holeRevealed: false, deck: [], player: [], dealer: [], msg: 'Koszt rozpoczęcia gry: 1 bilet kasyna. Wygrana +30, Black Jack +50, przegrana -30 monet.' };
  let bjCardSeq = 0;
  let wheelAngle = 0;
  let wheelSpinning = false;
  let wheelMsg = 'Koszt obrotu to 1 bilet kasyna. Zakręć i wygraj nagrody!';
  let horse = { selected: 'h1', racing: false, rafId: null, positions: { h1: 0, h2: 0, h3: 0, h4: 0, h5: 0 }, msg: 'Koszt startu: 1 bilet kasyna. Wybierz jednego z 5 koni! Wygrana +30 monet, przegrana -30 monet.' };
  const ROULETTE_NUMS = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
  const ROULETTE_RED = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
  let roulette = {
    bet: 'red',
    spinning: false,
    wheelAngle: 0,
    ballAngle: 0,
    ballRadius: 105,
    lastNum: null,
    lastColor: null,
    lastWon: null,
    msg: 'Koszt wejścia: 1 bilet kasyna. Wybierz zakład i zakręć kołem! Wygrana +30 monet, przegrana -30 monet.'
  };

  let tttBoard = Array(9).fill('');
  let duelMsg = '';
  let lastDuelOutcome = null;
  let violetTttBoard = Array(9).fill('');
  let violetDuelMsg = '';
  let lastVioletDuelOutcome = null;
  let activePhoneTab = 'messages';

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // -------------------- AMBIENT SPARKLES & BURSTS --------------------
  function initAmbientSparkles() {
    const host = document.getElementById('ambient-sparkles');
    if (!host) return;
    // Na telefonach i tabletach nie tworzymy 22 ciągłych warstw GPU w tle — oszczędzamy baterię i blokujemy 60 FPS!
    if (isMobileOrCoarse()) {
      host.innerHTML = '';
      return;
    }
    let html = '';
    for (let i = 0; i < 16; i++) {
      const left = (Math.random() * 100).toFixed(1);
      const top = (15 + Math.random() * 82).toFixed(1);
      const size = (4 + Math.random() * 7).toFixed(1);
      const dur = (7 + Math.random() * 8).toFixed(1);
      const delay = (Math.random() * 8).toFixed(1);
      html += `<span class="sparkle-dot" style="left:${left}%;top:${top}%;width:${size}px;height:${size}px;--dur:${dur}s;--delay:${delay}s;"></span>`;
    }
    host.innerHTML = html;
  }

  function triggerStageSparkleBurst() {
    if (!E.getState().animationsEnabled || isMobileOrCoarse()) return;
    const host = document.getElementById('stage-burst');
    if (!host) return;
    for (let i = 0; i < 5; i++) {
      const star = document.createElement('span');
      star.className = 'burst-star';
      star.textContent = i % 2 === 0 ? '✦' : '✧';
      star.style.left = (38 + Math.random() * 24) + '%';
      star.style.top = (25 + Math.random() * 45) + '%';
      star.style.setProperty('--bx', ((Math.random() - 0.5) * 140).toFixed(0) + 'px');
      star.style.setProperty('--by', ((Math.random() - 0.5) * 120 - 30).toFixed(0) + 'px');
      host.appendChild(star);
      setTimeout(() => star.remove(), 760);
    }
  }

  function triggerWheelConfetti() {
    const host = document.getElementById('wheel-confetti');
    if (!host) return;
    const colors = ['#ffe484', '#ff78b8', '#6ee0ff', '#5ce09e', '#c68cff', '#ffffff'];
    for (let i = 0; i < 34; i++) {
      const c = document.createElement('span');
      c.className = 'confetti-piece';
      c.style.left = '50%';
      c.style.top = '48%';
      c.style.background = colors[i % colors.length];
      c.style.setProperty('--cx', ((Math.random() - 0.5) * 320).toFixed(0) + 'px');
      c.style.setProperty('--cy', ((Math.random() - 0.5) * 290 - 40).toFixed(0) + 'px');
      host.appendChild(c);
      setTimeout(() => c.remove(), 1350);
    }
  }

  // -------------------- INTERACTIVE RIGHT-CORNER TOASTS --------------------
  function showToast(entry) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    if (Sfx && (entry.type === 'gertruda' || entry.action)) Sfx.playAlert();
    const el = document.createElement('div');
    el.className = `toast ${entry.type || 'info'}`;
    let actionHtml = '';
    if (entry.action && entry.action.type === 'accept_date') {
      const btnCls = entry.action.who === 'caitlyn' ? 'btn-sapphire' : (entry.action.who === 'leon' ? 'btn-leon' : 'btn-rose');
      actionHtml = `
        <div style="display:flex;gap:6px;margin-top:9px;">
          <button class="btn ${btnCls} btn-sm toast-accept-btn">${escapeHtml(entry.action.label)}</button>
          <button class="btn btn-ghost btn-sm toast-dismiss-btn">Później</button>
        </div>`;
    } else if (entry.action && entry.action.type === 'open_proposal') {
      const btnCls = entry.action.who === 'caitlyn' ? 'btn-sapphire' : (entry.action.who === 'leon' ? 'btn-leon' : 'btn-rose');
      actionHtml = `
        <div style="display:flex;gap:6px;margin-top:9px;">
          <button class="btn ${btnCls} btn-sm toast-proposal-btn">${escapeHtml(entry.action.label || '💍 Otwórz wyznanie')}</button>
          <button class="btn btn-ghost btn-sm toast-dismiss-btn">Później</button>
        </div>`;
    } else if (entry.action && entry.action.type === 'accept_task') {
      const btnCls = entry.action.kind === 'caitlyn' ? 'btn-sapphire' : (entry.action.kind === 'leon' ? 'btn-leon' : (entry.action.kind === 'violet' ? 'btn-violet' : (entry.action.kind === 'mommy_story' ? 'btn-gold' : 'btn-rose')));
      actionHtml = `
        <div style="display:flex;gap:6px;margin-top:9px;">
          <button class="btn ${btnCls} btn-sm toast-accept-task-btn">${escapeHtml(entry.action.label || '✅ Akceptuj zadanie')}</button>
          <button class="btn btn-ghost btn-sm toast-dismiss-btn">Później</button>
        </div>`;
    } else if (entry.action && entry.action.type === 'goto_tab') {
      const btnCls = entry.action.tab === 'gertruda' ? 'btn-danger' : (entry.action.tab === 'violet' ? 'btn-violet' : (entry.action.tab === 'joe' ? 'btn-joe' : (entry.action.tab === 'caitlyn' ? 'btn-sapphire' : (entry.action.tab === 'leon' ? 'btn-leon' : (entry.action.tab === 'mommy' ? 'btn-rose' : 'btn-gold')))));
      actionHtml = `
        <div style="display:flex;gap:6px;margin-top:9px;">
          <button class="btn ${btnCls} btn-sm toast-goto-btn">${escapeHtml(entry.action.label || 'Otwórz')}</button>
          <button class="btn btn-ghost btn-sm toast-dismiss-btn">Zamknij</button>
        </div>`;
    } else if (entry.action && entry.action.type === 'open_phone') {
      actionHtml = `
        <div style="display:flex;gap:6px;margin-top:9px;">
          <button class="btn btn-gold btn-sm toast-phone-btn">${escapeHtml(entry.action.label || '📱 Otwórz Telefon')}</button>
          <button class="btn btn-ghost btn-sm toast-dismiss-btn">Zamknij</button>
        </div>`;
    } else if (entry.action && entry.action.type === 'open_joe_event') {
      actionHtml = `
        <div style="display:flex;gap:6px;margin-top:9px;">
          <button class="btn btn-joe btn-sm toast-joe-ev-btn">${escapeHtml(entry.action.label || '📖 Rozpocznij')}</button>
          <button class="btn btn-ghost btn-sm toast-dismiss-btn">Później</button>
        </div>`;
    } else if (entry.action && entry.action.type === 'accept_blind_date') {
      actionHtml = `
        <div style="display:flex;gap:6px;margin-top:9px;">
          <button class="btn btn-rose btn-sm toast-blind-btn">${escapeHtml(entry.action.label || '🎭 Idź na spotkanie')}</button>
          <button class="btn btn-ghost btn-sm toast-dismiss-btn">Później</button>
        </div>`;
    } else if (entry.action && entry.action.type === 'open_vip_event') {
      actionHtml = `
        <div style="display:flex;gap:6px;margin-top:9px;">
          <button class="btn btn-gold btn-sm toast-vip-ev-btn">${escapeHtml(entry.action.label || '💍 Wydarzenie VIP')}</button>
          <button class="btn btn-ghost btn-sm toast-dismiss-btn">Później</button>
        </div>`;
    } else if (entry.action && entry.action.type === 'open_popularity_event') {
      actionHtml = `
        <div style="display:flex;gap:6px;margin-top:9px;">
          <button class="btn btn-rose btn-sm toast-pop-ev-btn">${escapeHtml(entry.action.label || '🌟 Event Popularności')}</button>
          <button class="btn btn-ghost btn-sm toast-dismiss-btn">Później</button>
        </div>`;
    }
    el.innerHTML = `<div class="toast-title">${escapeHtml(entry.title)}</div><div class="toast-body">${escapeHtml(entry.body)}</div>${actionHtml}`;
    container.prepend(el);
    // Ogranicz liczbę jednocześnie widocznych toastów do 2, aby nie zasłaniały przycisków u góry panelu!
    while (container.children.length > 2) {
      container.lastElementChild.remove();
    }

    if (entry.action && entry.action.type === 'accept_date') {
      const acc = el.querySelector('.toast-accept-btn');
      const dis = el.querySelector('.toast-dismiss-btn');
      if (acc) acc.onclick = () => {
        el.remove();
        openDateModal(entry.action.who, entry.action.locationId);
      };
      if (dis) dis.onclick = () => el.remove();
    } else if (entry.action && entry.action.type === 'open_proposal') {
      const pr = el.querySelector('.toast-proposal-btn');
      const dis = el.querySelector('.toast-dismiss-btn');
      if (pr) pr.onclick = () => {
        el.remove();
        openProposalModal(entry.action.who);
      };
      if (dis) dis.onclick = () => el.remove();
    } else if (entry.action && entry.action.type === 'accept_task') {
      const accT = el.querySelector('.toast-accept-task-btn');
      const dis = el.querySelector('.toast-dismiss-btn');
      if (accT) accT.onclick = () => {
        el.remove();
        E.acceptTask(entry.action.kind);
        if (Sfx) Sfx.playEquip();
        renderAll();
      };
      if (dis) dis.onclick = () => el.remove();
    } else if (entry.action && entry.action.type === 'goto_tab') {
      const go = el.querySelector('.toast-goto-btn');
      const dis = el.querySelector('.toast-dismiss-btn');
      if (go) go.onclick = () => {
        el.remove();
        switchTab(entry.action.tab);
      };
      if (dis) dis.onclick = () => el.remove();
    } else if (entry.action && entry.action.type === 'open_phone') {
      const ph = el.querySelector('.toast-phone-btn');
      const dis = el.querySelector('.toast-dismiss-btn');
      if (ph) ph.onclick = () => {
        el.remove();
        openPhoneDrawer(entry.action.subtab || 'messages');
      };
      if (dis) dis.onclick = () => el.remove();
    } else if (entry.action && entry.action.type === 'open_joe_event') {
      const je = el.querySelector('.toast-joe-ev-btn');
      const dis = el.querySelector('.toast-dismiss-btn');
      if (je) je.onclick = () => { el.remove(); openJoe100EventModal(); };
      if (dis) dis.onclick = () => el.remove();
    } else if (entry.action && entry.action.type === 'accept_blind_date') {
      const bd = el.querySelector('.toast-blind-btn');
      const dis = el.querySelector('.toast-dismiss-btn');
      if (bd) bd.onclick = () => { el.remove(); openBlindDateModal(); };
      if (dis) dis.onclick = () => el.remove();
    } else if (entry.action && entry.action.type === 'open_vip_event') {
      const ve = el.querySelector('.toast-vip-ev-btn');
      const dis = el.querySelector('.toast-dismiss-btn');
      if (ve) ve.onclick = () => { el.remove(); openVipEventModal(); };
      if (dis) dis.onclick = () => el.remove();
    } else if (entry.action && entry.action.type === 'open_popularity_event') {
      const pe = el.querySelector('.toast-pop-ev-btn');
      const dis = el.querySelector('.toast-dismiss-btn');
      if (pe) pe.onclick = () => { el.remove(); openPopularityEventModal(); };
      if (dis) dis.onclick = () => el.remove();
    }

    const ttl = entry.action ? 11000 : 4200;
    setTimeout(() => {
      if (!el.isConnected) return;
      el.style.transition = 'opacity 0.35s, transform 0.35s';
      el.style.opacity = '0';
      el.style.transform = 'translateX(30px)';
      setTimeout(() => el.remove(), 380);
    }, ttl);
  }

  // -------------------- MODALS --------------------
  function openModal(html) {
    const ov = document.getElementById('modal-overlay');
    const box = document.getElementById('modal-box');
    box.innerHTML = html;
    box.scrollTop = 0;
    ov.classList.remove('hidden');
  }
  function closeModal() { document.getElementById('modal-overlay').classList.add('hidden'); }

  function openChangelogModal() {
    const entries = World.CHANGELOG.map((c, idx) => {
      const isRecent = idx < 2;
      return `
      <div class="changelog-entry ${isRecent ? 'recent' : ''}">
        <div class="changelog-entry-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${isRecent ? '<span class="changelog-new-badge">✨ Najnowsza</span>' : ''}
            <strong style="color:${isRecent ? '#9effcc' : 'var(--gold-light)'};font-size:1.02rem;">Wersja ${c.version} — ${escapeHtml(c.title)}</strong>
          </div>
          <span class="changelog-date-pill ${isRecent ? 'recent' : ''}">🕒 ${escapeHtml(c.date)}</span>
        </div>
        <ul class="changelog-list">
          ${c.changes.map(ch => `<li>${escapeHtml(ch)}</li>`).join('')}
        </ul>
      </div>`;
    }).join('');

    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h2 style="color:var(--gold-light);">📜 Dziennik Zmian</h2>
        <button class="close-btn" id="modal-close-x">✕</button>
      </div>
      ${entries}
      <div style="text-align:right;margin-top:16px;">
        <button class="btn btn-gold" id="modal-close-ok">Zaczynajmy! ✨</button>
      </div>
    `);
    document.getElementById('modal-close-x').onclick = () => { E.markChangelogSeen(); closeModal(); };
    document.getElementById('modal-close-ok').onclick = () => { E.markChangelogSeen(); closeModal(); };
  }

  function openSettingsModal() {
    const s = E.getState();
    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <h2 style="color:var(--gold-light);">⚙️ Ustawienia Gry</h2>
        <button class="close-btn" id="set-close">✕</button>
      </div>

      <div class="settings-row">
        <div>
          <strong>⚡ Tryb God Mode</strong>
          <div class="small-note">Umożliwia dodawanie poziomów, reputacji, monet i diamentów.</div>
        </div>
        <button class="btn btn-sm ${s.godMode ? 'btn-gold' : 'btn-ghost'}" id="btn-toggle-god">
          ${s.godMode ? '✅ Włączony' : 'Wyłączony'}
        </button>
      </div>

      ${s.godMode ? `
        <div class="god-panel">
          <strong style="color:var(--gold-light);">⚡ Panel God Mode</strong>
          <div class="god-grid">
            <button class="btn btn-gold btn-sm god-act" data-kind="pack">⚡ Pakiet All-in-One</button>
            <button class="btn btn-rose btn-sm god-act" data-kind="lvl1">⬆️ +1 Poziom</button>
            <button class="btn btn-rose btn-sm god-act" data-kind="lvl5">⬆️ +5 Poziomów</button>
            <button class="btn btn-rose btn-sm god-act" data-kind="igpop">📱 +30 Popularności IG</button>
            <button class="btn btn-gold btn-sm god-act" data-kind="coins">${COIN_ICO} +500 Monet</button>
            <button class="btn btn-emerald btn-sm god-act" data-kind="diamonds">💎 +100 Diamentów</button>
            <button class="btn btn-ghost btn-sm god-act" data-kind="tickets">${TICKET_ICO} +10 Biletów</button>
          </div>
          <div class="god-rep-rows">
            <div class="small-note" style="color:var(--gold-light);font-weight:700;">💖 Reputacja i Obsesja (osobno dla każdej postaci):</div>
            <div class="god-char-row">
              <span>💋 <strong>Mamusia</strong>: <strong style="color:var(--rose);">${s.mommyRep}</strong> rep</span>
              <div class="god-char-btns">
                <button class="btn btn-rose btn-sm god-act" data-kind="rep_mommy_plus">+50 Rep</button>
                <button class="btn btn-ghost btn-sm god-act" data-kind="rep_mommy_minus">-50 Rep</button>
              </div>
            </div>
            <div class="god-char-row">
              <span>💙 <strong>Caitlyn</strong>: <strong style="color:#99ccff;">${s.caitlynRep}</strong> rep</span>
              <div class="god-char-btns">
                <button class="btn btn-sapphire btn-sm god-act" data-kind="rep_caitlyn_plus">+50 Rep</button>
                <button class="btn btn-ghost btn-sm god-act" data-kind="rep_caitlyn_minus">-50 Rep</button>
              </div>
            </div>
            <div class="god-char-row">
              <span>🕶️ <strong>Leon</strong>: <strong style="color:#b8dafc;">${s.leonRep || 0}</strong> rep</span>
              <div class="god-char-btns">
                <button class="btn btn-leon btn-sm god-act" data-kind="rep_leon_plus">+50 Rep</button>
                <button class="btn btn-ghost btn-sm god-act" data-kind="rep_leon_minus">-50 Rep</button>
              </div>
            </div>
            <div class="god-char-row">
              <span>🧢 <strong>Joe</strong>: <strong style="color:#a6e3c8;">${s.joeObsession || 0}%</strong> obsesji</span>
              <div class="god-char-btns">
                <button class="btn btn-joe btn-sm god-act" data-kind="joeobs_plus">+50% Obs.</button>
                <button class="btn btn-ghost btn-sm god-act" data-kind="joeobs_minus">-25% Obs.</button>
              </div>
            </div>
          </div>
        </div>
      ` : ''}

      <div class="settings-row">
        <div>
          <strong>🎵 Oprawa dźwiękowa &amp; Muzyka</strong>
          <div class="small-note">Dynamiczna muzyka dopasowana do zakładki (Mamusia, Caitlyn, Gertruda, Garderoba).</div>
          <div style="display:flex;align-items:center;gap:8px;margin-top:6px;">
            <span class="small-note">Głośność:</span>
            <input id="set-audio-vol" type="range" min="0" max="100" value="${Sfx ? Math.round(Sfx.getInfo().volume * 100) : 42}" class="volume-slider" />
            <span class="small-note" id="set-audio-vol-val">${Sfx ? Math.round(Sfx.getInfo().volume * 100) : 42}%</span>
          </div>
        </div>
        <button class="btn btn-sm ${Sfx && !Sfx.getInfo().muted ? 'btn-emerald' : 'btn-ghost'}" id="btn-toggle-audio">
          ${Sfx && !Sfx.getInfo().muted ? '🔊 Włączona' : '🔇 Wyciszona'}
        </button>
      </div>

      <div class="settings-row">
        <div>
          <strong>✨ Animacje strony</strong>
          <div class="small-note">Płynne przejścia, iskierki w tle i animacje koła.</div>
        </div>
        <button class="btn btn-sm ${s.animationsEnabled ? 'btn-emerald' : 'btn-ghost'}" id="btn-toggle-anim">
          ${s.animationsEnabled ? '✅ Włączone' : 'Wyłączone'}
        </button>
      </div>

      <div class="settings-row" style="flex-direction:column;align-items:stretch;gap:10px;">
        <div>
          <strong>💾 Eksport / Import zapisu gry</strong>
          <div class="small-note">Przenieś swój postęp między lokalną wersją a hostingiem lub zrób kopię zapasową.</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button class="btn btn-gold btn-sm" id="btn-export-file">⬇️ Pobierz plik (.json)</button>
          <button class="btn btn-sapphire btn-sm" id="btn-import-file">⬆️ Wczytaj z pliku</button>
          <button class="btn btn-ghost btn-sm" id="btn-export-copy">📋 Kopiuj kod zapisu</button>
          <input type="file" id="import-save-file-input" accept=".json,application/json" style="display:none;" />
        </div>
        <div style="display:flex;gap:6px;align-items:stretch;">
          <textarea id="import-save-textarea" rows="2" placeholder="...lub wklej tutaj skopiowany kod zapisu i kliknij Wczytaj" style="flex:1;padding:8px 10px;border-radius:10px;border:1px solid var(--border-gold);background:rgba(255,255,255,0.06);color:#fff;font-size:0.78rem;font-family:monospace;resize:vertical;"></textarea>
          <button class="btn btn-emerald btn-sm" id="btn-import-paste">📥 Wczytaj</button>
        </div>
        <div id="save-transfer-status" class="small-note" style="color:var(--gold-light);min-height:1.1em;"></div>
      </div>

      <div class="settings-row">
        <div>
          <strong>💡 Pomysły i propozycje zmian</strong>
          <div class="small-note">Wyślij pomysł na nowe ubranie, funkcję, dialog albo zgłoś błąd prosto na kanał Discorda.</div>
        </div>
        <button class="btn btn-gold btn-sm" id="btn-settings-feedback">💡 Otwórz formularz</button>
      </div>

      <div class="settings-row">
        <div>
          <strong>↺ Reset zapisu gry</strong>
          <div class="small-note">Przywraca cały postęp do stanu początkowego.</div>
        </div>
        <button class="btn btn-danger btn-sm" id="btn-settings-reset">Resetuj grę</button>
      </div>
    `);

    document.getElementById('set-close').onclick = closeModal;
    const btnSetFeedback = document.getElementById('btn-settings-feedback');
    if (btnSetFeedback) btnSetFeedback.onclick = openFeedbackModal;
    const togAudio = document.getElementById('btn-toggle-audio');
    if (togAudio && Sfx) togAudio.onclick = () => { Sfx.toggleMute(); updateMusicHud(); openSettingsModal(); };
    const volSlider = document.getElementById('set-audio-vol');
    if (volSlider && Sfx) volSlider.oninput = () => {
      const pct = Number(volSlider.value);
      const lbl = document.getElementById('set-audio-vol-val');
      if (lbl) lbl.textContent = pct + '%';
      Sfx.setVolume(pct / 100);
      updateMusicHud();
    };
    document.getElementById('btn-toggle-god').onclick = () => { E.setGodMode(!E.getState().godMode); openSettingsModal(); renderAll(); };
    document.getElementById('btn-toggle-anim').onclick = () => { E.setAnimationsEnabled(!E.getState().animationsEnabled); applyAnimationsFlag(); openSettingsModal(); };

    // Export / Import save handlers
    const statusEl = document.getElementById('save-transfer-status');
    const setStatus = (msg, isErr = false) => {
      if (!statusEl) return;
      statusEl.style.color = isErr ? '#ff8fa3' : '#9effcc';
      statusEl.textContent = msg;
    };
    const btnExpFile = document.getElementById('btn-export-file');
    if (btnExpFile) btnExpFile.onclick = () => {
      const json = E.exportSaveJson();
      const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ciuszki-dla-mamusi-zapis-poz${E.getState().level}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus('✅ Pobrano plik zapisu (.json)!');
    };
    const btnExpCopy = document.getElementById('btn-export-copy');
    if (btnExpCopy) btnExpCopy.onclick = () => {
      const json = E.exportSaveJson();
      const ta = document.getElementById('import-save-textarea');
      if (ta) ta.value = json;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(json)
          .then(() => setStatus('✅ Skopiowano kod zapisu do schowka!'))
          .catch(() => setStatus('ℹ️ Kod pojawił się w polu poniżej — skopiuj go ręcznie (⌘C / Ctrl+C).'));
      } else {
        setStatus('ℹ️ Kod pojawił się w polu poniżej — skopiuj go ręcznie (⌘C / Ctrl+C).');
      }
    };
    const fileInput = document.getElementById('import-save-file-input');
    const btnImpFile = document.getElementById('btn-import-file');
    if (btnImpFile && fileInput) {
      btnImpFile.onclick = () => fileInput.click();
      fileInput.onchange = () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const r = E.importSaveJson(String(reader.result || ''));
          if (r.ok) {
            setStatus('✅ Zapis wczytany z pliku!');
            applyAnimationsFlag();
            renderAll();
            setTimeout(() => closeModal(), 650);
          } else {
            setStatus('❌ ' + r.msg, true);
          }
        };
        reader.readAsText(file);
      };
    }
    const btnImpPaste = document.getElementById('btn-import-paste');
    if (btnImpPaste) btnImpPaste.onclick = () => {
      const ta = document.getElementById('import-save-textarea');
      const r = E.importSaveJson(ta ? ta.value : '');
      if (r.ok) {
        setStatus('✅ Zapis wczytany pomyślnie!');
        applyAnimationsFlag();
        renderAll();
        setTimeout(() => closeModal(), 650);
      } else {
        setStatus('❌ ' + r.msg, true);
      }
    };

    document.getElementById('btn-settings-reset').onclick = () => { E.resetGame(); closeModal(); renderAll(); };
    document.querySelectorAll('.god-act').forEach(b => {
      b.onclick = () => {
        const k = b.dataset.kind;
        if (k === 'pack') E.godAddResources({ levels: 2, rep: 75, coins: 1000, diamonds: 150, tickets: 10 });
        else if (k === 'lvl1') E.godAddResources({ levels: 1 });
        else if (k === 'lvl5') E.godAddResources({ levels: 5 });
        else if (k === 'rep_mommy_plus') E.godAddResources({ mommyRep: 50 });
        else if (k === 'rep_mommy_minus') E.godAddResources({ mommyRep: -50 });
        else if (k === 'rep_caitlyn_plus') E.godAddResources({ caitlynRep: 50 });
        else if (k === 'rep_caitlyn_minus') E.godAddResources({ caitlynRep: -50 });
        else if (k === 'rep_leon_plus') E.godAddResources({ leonRep: 50 });
        else if (k === 'rep_leon_minus') E.godAddResources({ leonRep: -50 });
        else if (k === 'joeobs_plus') E.godAddResources({ joeObs: 50 });
        else if (k === 'joeobs_minus') E.godAddResources({ joeObs: -25 });
        else if (k === 'igpop') E.godAddResources({ igPop: 30 });
        else if (k === 'coins') E.godAddResources({ coins: 500 });
        else if (k === 'diamonds') E.godAddResources({ diamonds: 100 });
        else if (k === 'tickets') E.godAddResources({ tickets: 10 });
        openSettingsModal();
        renderAll();
      };
    });
  }

  // -------------------- FORMULARZ „💡 POMYSŁY” (WYSYŁANIE PROPOZYCJI NA DISCORDA PRZEZ PROXY) --------------------
  const FEEDBACK_ENDPOINT_KEY = 'cdm_feedback_endpoint_v1';
  const FEEDBACK_LAST_SENT_KEY = 'cdm_feedback_last_sent_v1';
  const FEEDBACK_HISTORY_KEY = 'cdm_feedback_history_v1';

  function getFeedbackEndpoint() {
    const cfgEndpoint = (World.FEEDBACK_CONFIG && typeof World.FEEDBACK_CONFIG.endpoint === 'string')
      ? World.FEEDBACK_CONFIG.endpoint.trim()
      : '';
    if (cfgEndpoint) return cfgEndpoint;
    try {
      const localEp = localStorage.getItem(FEEDBACK_ENDPOINT_KEY);
      if (localEp && /^https?:\/\//i.test(localEp.trim())) return localEp.trim();
    } catch (_) {}
    return '';
  }

  function loadFeedbackHistory() {
    try {
      const raw = localStorage.getItem(FEEDBACK_HISTORY_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.slice(0, 6) : [];
    } catch (_) {
      return [];
    }
  }

  function saveFeedbackHistoryEntry(entry) {
    try {
      const list = loadFeedbackHistory();
      list.unshift(entry);
      localStorage.setItem(FEEDBACK_HISTORY_KEY, JSON.stringify(list.slice(0, 6)));
    } catch (_) {}
  }

  function detectDeviceLabel() {
    const w = window.innerWidth || 0;
    const touch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    if (w <= 560) return `Telefon (${w}×${window.innerHeight})`;
    if (w <= 1024 && touch) return `Tablet (${w}×${window.innerHeight})`;
    return `Komputer (${w}×${window.innerHeight})`;
  }

  function openFeedbackModal() {
    const cfg = World.FEEDBACK_CONFIG || {};
    const cats = Array.isArray(cfg.categories) && cfg.categories.length ? cfg.categories : [
      { id: 'idea', icon: '✨', label: 'Nowy pomysł / funkcja' },
      { id: 'wardrobe', icon: '👗', label: 'Nowe ubranie / dodatek' },
      { id: 'story', icon: '💬', label: 'Dialogi / fabuła' },
      { id: 'change', icon: '🔧', label: 'Zmiana / balans' },
      { id: 'bug', icon: '🐛', label: 'Błąd do naprawienia' }
    ];
    const maxLen = cfg.maxLength || 1200;
    const cooldownSec = cfg.cooldownSec || 30;
    const s = E.getState();
    const defaultNick = (s.igProfile && s.igProfile.username) ? '@' + s.igProfile.username : '';
    const activeEndpoint = getFeedbackEndpoint();
    const isHardcodedEndpoint = Boolean(cfg.endpoint && cfg.endpoint.trim());
    const history = loadFeedbackHistory();
    let selectedCatId = cats[0].id;

    openModal(`
      <div class="modal-header">
        <div>
          <h3 class="serif-title">💡 Pomysły i Propozycje</h3>
          <div class="small-note">Napisz, co chcesz dodać, zmienić lub poprawić w grze — wiadomość trafi prosto na kanał Discorda!</div>
        </div>
        <button class="close-btn" id="fb-close">✕</button>
      </div>

      <div id="fb-conn-banner" class="feedback-banner ${activeEndpoint ? 'ok' : 'warn'}">
        ${!activeEndpoint ? `
          <strong>⚙️ Kanał Discord nie jest jeszcze podpięty</strong>
          <span>Wklej poniżej adres swojego bezpiecznego proxy (Google Apps Script <code>.../exec</code> lub Cloudflare Worker), albo wyślij mi ten adres na czacie, a wpiszę go na stałe dla wszystkich graczy! Do tego czasu możesz też skopiować treść jednym kliknięciem.</span>
        ` : `
          <strong>✅ Połączono z bezpiecznym kanałem Discord</strong>
          <span>Twoja propozycja zostanie automatycznie wysłana po kliknięciu „Wyślij na Discorda”.</span>
        `}
      </div>

      <div class="feedback-form">
        <div class="feedback-field">
          <label class="feedback-label">1. Wybierz kategorię:</label>
          <div class="feedback-cats" id="fb-cats">
            ${cats.map((c, idx) => `
              <button type="button" class="feedback-cat-btn${idx === 0 ? ' active' : ''}" data-cat="${escapeHtml(c.id)}">
                <span>${escapeHtml(c.icon)}</span> ${escapeHtml(c.label)}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="feedback-field">
          <label class="feedback-label" for="fb-author">2. Twój podpis / nick (opcjonalnie):</label>
          <input type="text" id="fb-author" class="feedback-input" maxlength="48" placeholder="np. Księżniczka lub zostaw puste" value="${escapeHtml(defaultNick)}" />
        </div>

        <div class="feedback-field">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <label class="feedback-label" for="fb-message">3. Twoja propozycja / opis zmiany:</label>
            <span class="small-note" id="fb-char-count">0 / ${maxLen}</span>
          </div>
          <textarea id="fb-message" class="feedback-textarea" rows="5" maxlength="${maxLen}" placeholder="Np. Dodaj długą aksamitną suknię balową w kolorze butelkowej zieleni, nowy event w kasynie albo zmień..."></textarea>
        </div>

        <label class="feedback-check">
          <input type="checkbox" id="fb-include-meta" checked />
          <span>Dołącz dane techniczne (wersja <strong>v${escapeHtml(World.GAME_VERSION)}</strong>, poziom ${s.level}, ${escapeHtml(detectDeviceLabel())}) — ułatwia poprawki</span>
        </label>

        <div id="fb-status" class="feedback-status" role="status" aria-live="polite"></div>

        <div class="feedback-actions">
          <button type="button" class="btn btn-gold" id="fb-send-btn">🚀 Wyślij na Discorda</button>
          <button type="button" class="btn btn-ghost btn-sm" id="fb-copy-btn" title="Skopiuj gotową propozycję do schowka">📋 Kopiuj treść</button>
        </div>
      </div>

      ${!isHardcodedEndpoint ? `
        <details class="feedback-setup-details"${!activeEndpoint ? ' open' : ''}>
          <summary>🔧 Konfiguracja proxy Discorda (Google Apps Script / Cloudflare)</summary>
          <div class="feedback-setup-body">
            <p class="small-note">Wklej tutaj adres swojego proxy (np. Google Apps Script <code>https://script.google.com/macros/s/.../exec</code>). <strong>Nigdy</strong> nie wklejaj surowego linku Discord Webhook do publicznego kodu — trzymaj go wyłącznie w swoim prywatnym skrypcie Google!</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
              <input type="url" id="fb-endpoint-input" class="feedback-input" style="flex:1;min-width:210px;" placeholder="https://script.google.com/macros/s/.../exec" value="${escapeHtml(activeEndpoint)}" />
              <button type="button" class="btn btn-emerald btn-sm" id="fb-save-endpoint">💾 Zapisz adres</button>
            </div>
            <div id="fb-endpoint-status" class="small-note" style="margin-top:6px;"></div>
          </div>
        </details>
      ` : ''}

      ${history.length ? `
        <div class="feedback-history">
          <div class="feedback-label">📬 Ostatnio wysłane z tej przeglądarki:</div>
          <div class="feedback-history-list">
            ${history.map(h => `
              <div class="feedback-history-item">
                <div style="display:flex;justify-content:space-between;gap:8px;">
                  <strong>${escapeHtml(h.catLabel)}</strong>
                  <span class="small-note">${escapeHtml(h.time)}</span>
                </div>
                <div class="small-note" style="color:var(--text-main);margin-top:3px;">${escapeHtml(h.preview)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    `);

    const closeBtn = document.getElementById('fb-close');
    if (closeBtn) closeBtn.onclick = closeModal;

    const msgEl = document.getElementById('fb-message');
    const authorEl = document.getElementById('fb-author');
    const metaEl = document.getElementById('fb-include-meta');
    const countEl = document.getElementById('fb-char-count');
    const statusEl = document.getElementById('fb-status');
    const sendBtn = document.getElementById('fb-send-btn');
    const copyBtn = document.getElementById('fb-copy-btn');

    const setFbStatus = (text, kind = 'info') => {
      if (!statusEl) return;
      statusEl.className = 'feedback-status ' + kind;
      statusEl.textContent = text;
    };

    document.querySelectorAll('#fb-cats .feedback-cat-btn').forEach(btn => {
      btn.onclick = () => {
        selectedCatId = btn.dataset.cat;
        document.querySelectorAll('#fb-cats .feedback-cat-btn').forEach(b => b.classList.toggle('active', b === btn));
        if (Sfx && Sfx.playCard) Sfx.playCard();
      };
    });

    if (msgEl && countEl) {
      msgEl.oninput = () => {
        countEl.textContent = `${msgEl.value.length} / ${maxLen}`;
      };
    }

    const epSaveBtn = document.getElementById('fb-save-endpoint');
    const epInput = document.getElementById('fb-endpoint-input');
    const epStatus = document.getElementById('fb-endpoint-status');
    const connBanner = document.getElementById('fb-conn-banner');
    const refreshConnBanner = (connected) => {
      if (!connBanner) return;
      connBanner.className = 'feedback-banner ' + (connected ? 'ok' : 'warn');
      connBanner.innerHTML = connected
        ? `<strong>✅ Połączono z bezpiecznym kanałem Discord</strong><span>Twoja propozycja zostanie automatycznie wysłana po kliknięciu „Wyślij na Discorda”.</span>`
        : `<strong>⚙️ Kanał Discord nie jest jeszcze podpięty</strong><span>Wklej poniżej adres swojego bezpiecznego proxy (Google Apps Script <code>.../exec</code> lub Cloudflare Worker), albo wyślij mi ten adres na czacie, a wpiszę go na stałe dla wszystkich graczy! Do tego czasu możesz też skopiować treść jednym kliknięciem.</span>`;
    };
    if (epSaveBtn && epInput) {
      epSaveBtn.onclick = () => {
        const val = epInput.value.trim();
        if (!val) {
          try { localStorage.removeItem(FEEDBACK_ENDPOINT_KEY); } catch (_) {}
          refreshConnBanner(false);
          if (epStatus) { epStatus.style.color = '#ffd98a'; epStatus.textContent = 'Wyczyszczono lokalny adres proxy.'; }
          return;
        }
        if (!/^https:\/\/[^\s]+/i.test(val) && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i.test(val)) {
          if (epStatus) { epStatus.style.color = '#ff8fa3'; epStatus.textContent = 'Podaj poprawny adres HTTPS (np. https://script.google.com/macros/s/.../exec).'; }
          return;
        }
        if (/discord\.com\/api\/webhooks/i.test(val)) {
          if (epStatus) { epStatus.style.color = '#ff8fa3'; epStatus.textContent = 'Uwaga: wklej tutaj adres Google Apps Script (.../exec), a link Discord Webhook wklej wewnątrz swojego prywatnego skryptu Google!'; }
          return;
        }
        try { localStorage.setItem(FEEDBACK_ENDPOINT_KEY, val); } catch (_) {}
        refreshConnBanner(true);
        if (epStatus) { epStatus.style.color = '#9effcc'; epStatus.textContent = '✅ Zapisano adres proxy — możesz od razu wysłać propozycję!'; }
        if (Sfx && Sfx.playEquip) Sfx.playEquip();
      };
    }

    const buildPayload = () => {
      const cat = cats.find(c => c.id === selectedCatId) || cats[0];
      const text = (msgEl ? msgEl.value : '').trim();
      const author = (authorEl ? authorEl.value : '').trim() || 'Anonimowy gracz';
      const includeMeta = Boolean(metaEl && metaEl.checked);
      return {
        category: cat.id,
        categoryLabel: `${cat.icon} ${cat.label}`,
        author: author.slice(0, 48),
        message: text.slice(0, maxLen),
        version: includeMeta ? ('v' + World.GAME_VERSION) : null,
        level: includeMeta ? s.level : null,
        device: includeMeta ? detectDeviceLabel() : null
      };
    };

    if (copyBtn) {
      copyBtn.onclick = async () => {
        const payload = buildPayload();
        if (payload.message.length < 3) {
          setFbStatus('Wpisz najpierw przynajmniej kilka słów swojej propozycji.', 'err');
          return;
        }
        const formatted = `[${payload.categoryLabel}] (${payload.author})\n${payload.message}` +
          (payload.version ? `\n---\nWersja: ${payload.version} | Poziom: ${payload.level} | ${payload.device}` : '');
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(formatted);
          } else {
            const ta = document.createElement('textarea');
            ta.value = formatted;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
          }
          setFbStatus('Skopiowano treść propozycji do schowka! 📋', 'ok');
          if (Sfx) Sfx.playEquip();
        } catch (_) {
          setFbStatus('Nie udało się automatycznie skopiować — zaznacz tekst ręcznie.', 'err');
        }
      };
    }

    if (sendBtn) {
      sendBtn.onclick = async () => {
        const payload = buildPayload();
        if (payload.message.length < 3) {
          setFbStatus('Wpisz najpierw propozycję (minimum 3 znaki).', 'err');
          if (msgEl) msgEl.focus();
          return;
        }
        const endpoint = getFeedbackEndpoint();
        if (!endpoint) {
          setFbStatus('Najpierw wpisz adres proxy (Cloudflare Worker) poniżej albo użyj „📋 Kopiuj treść”.', 'err');
          return;
        }
        try {
          const lastSent = Number(localStorage.getItem(FEEDBACK_LAST_SENT_KEY) || 0);
          const leftSec = Math.ceil((lastSent + cooldownSec * 1000 - Date.now()) / 1000);
          if (leftSec > 0) {
            setFbStatus(`Poczekaj jeszcze ${leftSec} s przed wysłaniem kolejnej propozycji (ochrona przed spamem).`, 'err');
            return;
          }
        } catch (_) {}

        sendBtn.disabled = true;
        const origLabel = sendBtn.textContent;
        sendBtn.textContent = '⏳ Wysyłanie na Discorda...';
        setFbStatus('Łączenie z serwerem Discord...', 'info');

        try {
          // Google Apps Script nie obsługuje preflight OPTIONS dla application/json — używamy prostego żądania text/plain!
          const isGoogleScript = /script\.google\.com\/macros\//i.test(endpoint);
          const resp = await fetch(endpoint, {
            method: 'POST',
            redirect: 'follow',
            headers: { 'Content-Type': isGoogleScript ? 'text/plain;charset=utf-8' : 'application/json' },
            body: JSON.stringify(payload)
          });
          let data = null;
          try { data = await resp.json(); } catch (_) {}
          if (!resp.ok || (data && data.ok === false)) {
            throw new Error((data && data.error) || `Błąd serwera (${resp.status})`);
          }
          try { localStorage.setItem(FEEDBACK_LAST_SENT_KEY, String(Date.now())); } catch (_) {}
          saveFeedbackHistoryEntry({
            catLabel: payload.categoryLabel,
            preview: payload.message.length > 90 ? payload.message.slice(0, 87) + '...' : payload.message,
            time: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
          });
          E.pushNotification('💡 Wysłano propozycję!', 'Twoja wiadomość dotarła na kanał Discorda — dziękujemy! 💖', 'success');
          if (Sfx) Sfx.playEquip();
          openFeedbackModal();
          const freshStatus = document.getElementById('fb-status');
          if (freshStatus) {
            freshStatus.className = 'feedback-status ok';
            freshStatus.textContent = '✅ Wysłano prosto na kanał Discorda! Dziękujemy za Twój pomysł! 💖';
          }
        } catch (err) {
          setFbStatus(`Nie udało się wysłać: ${err && err.message ? err.message : 'sprawdź połączenie lub adres proxy'}. Możesz kliknąć „📋 Kopiuj treść”, żeby nic nie stracić.`, 'err');
          sendBtn.disabled = false;
          sendBtn.textContent = origLabel;
        }
      };
    }
  }

  function openDateModal(who, locId) {
    const loc = World.DATE_LOCATIONS.find(l => l.id === locId);
    if (!loc) return;
    const isMommy = who === 'mommy';
    const isLeon = who === 'leon';
    const portrait = isMommy ? 'assets/char-mommy.jpg' : (isLeon ? 'assets/char-leon.jpg?v=2.4.4' : 'assets/char-caitlyn.jpg');
    const name = isMommy ? 'Mamusia' : (isLeon ? 'Leon' : 'Caitlyn');
    const sceneText = isMommy ? loc.sceneMommy : (isLeon ? (loc.sceneLeon || loc.sceneCaitlyn) : loc.sceneCaitlyn);

    openModal(`
      <div style="background:linear-gradient(rgba(20,10,30,0.45),rgba(20,10,30,0.92)),url('assets/bg-date.jpg?v=2.12.1') center/cover;border-radius:14px;padding:18px;margin-bottom:14px;border:1px solid var(--border-gold);">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
          <img src="${portrait}" style="width:68px;height:68px;border-radius:50%;object-fit:cover;border:2px solid var(--gold);" />
          <div>
            <div class="small-note">Zaproszenie na randkę — Wyłącznie Reputacja</div>
            <h2 style="color:var(--gold-light);">${loc.icon} ${escapeHtml(loc.name)} (${name})</h2>
          </div>
        </div>
        <p class="dialogue-quote">„${escapeHtml(sceneText)}”</p>
        <div class="small-note" style="color:#ffd98a;">Podczas randki nie zdobywasz monet ani biletów — rośnie wyłącznie reputacja!</div>
      </div>
      <div class="dialogue-options">
        ${loc.choices.map((ch, idx) => `<button class="dialogue-opt date-choice-btn" data-idx="${idx}">${escapeHtml(ch.text)}</button>`).join('')}
      </div>
    `);

    document.querySelectorAll('.date-choice-btn').forEach(btn => {
      btn.onclick = () => {
        const res = E.completeDateEvent(who, locId, Number(btn.dataset.idx));
        closeModal();
        if (res) renderAll();
      };
    });
  }

  // -------------------- OFICJALNE WYZNANIE / PROPOZYCJA ZOSTANIA PARĄ (PRZY 250 REPUTACJI!) --------------------
  function openProposalModal(who) {
    const prop = World.COUPLE_PROPOSALS && World.COUPLE_PROPOSALS[who];
    if (!prop) return;
    const btnCls = who === 'caitlyn' ? 'btn-sapphire' : (who === 'leon' ? 'btn-leon' : 'btn-rose');
    const portrait = who === 'leon' ? 'assets/char-leon.jpg?v=2.4.4' : prop.portrait;

    openModal(`
      <div style="background:linear-gradient(rgba(22,10,32,0.52),rgba(14,8,24,0.95)),url('assets/bg-date.jpg?v=2.12.1') center/cover;border-radius:16px;padding:20px;border:1.5px solid var(--gold);margin-bottom:14px;">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:12px;">
          <img src="${portrait}" style="width:76px;height:76px;border-radius:50%;object-fit:cover;border:2.5px solid var(--gold);" />
          <div>
            <div class="small-note" style="color:var(--gold-light);">💍 WYDARZENIE ZWIĄZKU — 250 REPUTACJI</div>
            <h2 style="color:#fff;">${escapeHtml(prop.title)}</h2>
          </div>
        </div>
        <p class="dialogue-quote" style="font-size:0.96rem;line-height:1.55;">${escapeHtml(prop.scene)}</p>
        <div class="small-note" style="color:#ffd8ec;margin-top:8px;">
          ✨ Akceptacja oficjalnie odblokowuje związek <strong>Pełni Uczuć VIP</strong>.<br/>
          ❄️ Odmowa złamie serce — reputacja spadnie do <strong>-100</strong> i relacja stanie się chłodna!
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <button class="btn ${btnCls}" id="btn-prop-accept" style="width:100%;padding:12px;">${escapeHtml(prop.acceptText)}</button>
        <button class="btn btn-danger" id="btn-prop-reject" style="width:100%;padding:11px;">${escapeHtml(prop.refuseText || '💔 Odmów')}</button>
      </div>
    `);

    document.getElementById('btn-prop-accept').onclick = () => {
      E.resolveCoupleProposal(who, true);
      if (Sfx) Sfx.playWin();
      openModal(`
        <div style="text-align:center;padding:10px 6px;">
          <div style="font-size:2.8rem;margin-bottom:8px;">💍💖✨</div>
          <h2 style="color:var(--gold-light);margin-bottom:8px;">Jesteście oficjalnie parą!</h2>
          <p class="dialogue-quote">${escapeHtml(prop.acceptReply)}</p>
          <p class="small-note" style="margin:10px 0 16px;">Odblokowano Pełnię Uczuć VIP, Czułe Gesty oraz Zadania Specjalne!</p>
          <button class="btn btn-gold" id="btn-prop-done">Wspaniale! 💖</button>
        </div>
      `);
      document.getElementById('btn-prop-done').onclick = () => { closeModal(); renderAll(); };
    };
    document.getElementById('btn-prop-reject').onclick = () => {
      E.resolveCoupleProposal(who, false);
      if (Sfx) Sfx.playLose();
      openModal(`
        <div style="text-align:center;padding:10px 6px;">
          <div style="font-size:2.8rem;margin-bottom:8px;">💔❄️</div>
          <h2 style="color:#ffb8c5;margin-bottom:8px;">Związek odrzucony — Reputacja: -100</h2>
          <p class="dialogue-quote">${escapeHtml(prop.refuseReply || '')}</p>
          <p class="small-note" style="margin:10px 0 16px;">Postać zdystansowała się do Ciebie. Dopóki nie odbudujesz reputacji z powrotem do <strong>0</strong> poprzez zaczepianie i przeprosiny, wszystkie pozytywne akcje będą dawać bardzo małe przyrosty.</p>
          <button class="btn btn-ghost" id="btn-prop-done">Rozumiem...</button>
        </div>
      `);
      document.getElementById('btn-prop-done').onclick = () => { closeModal(); renderAll(); };
    };
  }

  function openStoryEpilogueModal(ep) {
    openModal(`
      <div style="background:linear-gradient(rgba(20,10,30,0.4),rgba(20,10,30,0.92)),url('assets/bg-date.jpg?v=2.12.1') center/cover;border-radius:14px;padding:18px;border:1px solid var(--gold);margin-bottom:14px;">
        <div class="small-note" style="color:var(--gold-light);">✨ ZADANIE FABULARNE UKOŃCZONE</div>
        <h2 style="color:#fff;margin:4px 0 6px;">${escapeHtml(ep.title)}</h2>
        <div class="small-note" style="margin-bottom:12px;">📍 ${escapeHtml(ep.location)}</div>
        <p class="dialogue-quote">${escapeHtml(ep.text)}</p>
      </div>
      <div class="rep-box">
        <div class="stat-chip">Koszt stroju: <strong>-${ep.cost}</strong> ${COIN_ICO}</div>
        <div class="stat-chip">Nagroda: <strong>+${ep.reward}</strong> ${COIN_ICO}</div>
        ${ep.diamondsWon ? `<div class="stat-chip">Diamenty: <strong>+${ep.diamondsWon} 💎</strong></div>` : ''}
        ${ep.tokensWon ? `<div class="stat-chip">Bonus: <strong>+${ep.tokensWon}</strong> ${TICKET_ICO}</div>` : ''}
        <div class="stat-chip">Doświadczenie: <strong>+${ep.diamondsWon ? 30 : 20} EXP</strong></div>
      </div>
      <div style="text-align:right;margin-top:14px;">
        <button class="btn btn-gold" id="ep-ok">Wspaniale! 💖</button>
      </div>
    `);
    document.getElementById('ep-ok').onclick = closeModal;
  }

  // -------------------- EVENT POPULARNOŚCI INSTAGRAMOWEJ (v2.13.0!) --------------------
  function openPopularityEventModal() {
    const s = E.getState();
    if (!s.pendingPopularityEvent) return;
    const ev = (World.POPULARITY_EVENTS || []).find(e => e.id === s.pendingPopularityEvent.id);
    if (!ev) return;

    openModal(`
      <div style="background:linear-gradient(rgba(36,12,48,0.58),rgba(14,8,24,0.95)),url('assets/bg-ballroom.jpg?v=2.12.1') center/cover;border-radius:14px;padding:18px;border:1px solid var(--rose);margin-bottom:14px;">
        <div class="small-note" style="color:var(--gold-light);margin-bottom:4px;">${escapeHtml(ev.badge)} • Popularność: ${s.igPopularity || 0} pkt</div>
        <h2 style="color:#fff;margin-bottom:8px;">🌟 ${escapeHtml(ev.title)}</h2>
        <p class="dialogue-quote">${escapeHtml(ev.desc)}</p>
      </div>
      <div class="dialogue-options">
        ${ev.choices.map((ch, idx) => `<button class="dialogue-opt pop-ev-opt" data-idx="${idx}">${escapeHtml(ch.text)}</button>`).join('')}
      </div>
      <div style="text-align:right;margin-top:12px;">
        <button class="btn btn-ghost btn-sm" id="pop-ev-later">Zdecyduję później</button>
      </div>
    `);

    document.getElementById('pop-ev-later').onclick = () => closeModal();
    document.querySelectorAll('.pop-ev-opt').forEach(btn => {
      btn.onclick = () => {
        const res = E.completePopularityEvent(Number(btn.dataset.idx));
        if (!res) { closeModal(); return; }
        if (Sfx) Sfx.playWin();
        const ch = res.choice;
        openModal(`
          <div style="background:linear-gradient(rgba(36,12,48,0.58),rgba(14,8,24,0.95)),url('assets/bg-ballroom.jpg?v=2.12.1') center/cover;border-radius:14px;padding:18px;border:1px solid var(--gold);margin-bottom:14px;">
            <div class="small-note" style="color:var(--gold-light);margin-bottom:4px;">${escapeHtml(res.ev.badge)} — Triumf Gwiazdy!</div>
            <h2 style="color:#fff;margin-bottom:8px;">✨ ${escapeHtml(res.ev.title)}</h2>
            <p class="dialogue-quote">${escapeHtml(ch.reply)}</p>
          </div>
          <div class="rep-box">
            ${ch.coins ? `<div class="stat-chip">${COIN_ICO} <strong>+${ch.coins}</strong></div>` : ''}
            ${ch.diamonds ? `<div class="stat-chip">💎 <strong>+${ch.diamonds}</strong></div>` : ''}
            ${ch.tokens ? `<div class="stat-chip">${TICKET_ICO} <strong>+${ch.tokens}</strong></div>` : ''}
            ${ch.popularity ? `<div class="stat-chip">🌟 Popularność: <strong>+${ch.popularity}</strong></div>` : ''}
            ${ch.followers ? `<div class="stat-chip">👥 Obserwujący: <strong>+${ch.followers.toLocaleString('pl-PL')}</strong></div>` : ''}
            ${ch.exp ? `<div class="stat-chip">✨ <strong>+${ch.exp} EXP</strong></div>` : ''}
          </div>
          <div style="text-align:right;margin-top:14px;">
            <button class="btn btn-gold" id="pop-ev-done">Wspaniale! 🌟</button>
          </div>
        `);
        document.getElementById('pop-ev-done').onclick = () => { closeModal(); renderAll(); };
      };
    });
  }

  // -------------------- ZMIANA IMIENIA ZWIERZAKA (v2.13.0!) --------------------
  function openRenamePetModal(petId) {
    const s = E.getState();
    const petDef = World.PETS.find(p => p.id === petId);
    const owned = s.ownedPets && s.ownedPets[petId];
    if (!petDef || !owned) return;
    const curName = E.getPetDisplayName ? E.getPetDisplayName(petId) : petDef.name;
    openModal(`
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
        <div class="pet-portrait-frame sm" style="background:${petDef.portraitBg};">
          <img src="${petDef.img}" alt="${escapeHtml(curName)}" />
        </div>
        <div>
          <h2 style="color:var(--gold-light);margin-bottom:2px;">✏️ Nazwij swojego pupila</h2>
          <div class="small-note">Gatunek: ${escapeHtml(petDef.name)}</div>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">
        <label class="small-note" for="rename-pet-input">Nowe imię (maks. 22 znaki — zostaw puste, aby przywrócić domyślną nazwę):</label>
        <input id="rename-pet-input" type="text" maxlength="22" value="${escapeHtml(owned.customName || '')}" placeholder="np. Księżniczka, Puszek, Luna..." style="padding:10px 12px;border-radius:10px;border:1px solid var(--border-gold);background:rgba(255,255,255,0.08);color:#fff;font-size:0.95rem;font-family:inherit;" />
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;">
        <button class="btn btn-ghost btn-sm" id="rename-pet-cancel">Anuluj</button>
        <button class="btn btn-gold btn-sm" id="rename-pet-save">💾 Zapisz imię</button>
      </div>
    `);
    const inp = document.getElementById('rename-pet-input');
    if (inp) { inp.focus(); inp.select(); }
    document.getElementById('rename-pet-cancel').onclick = () => closeModal();
    const doSave = () => {
      const r = E.renamePet(petId, inp ? inp.value : '');
      closeModal();
      if (r && r.ok) {
        E.pushNotification('Imię pupila zapisane! 🐾', r.reset ? `Przywrócono domyślne imię: ${r.name}.` : `Twój pupil ma teraz na imię „${r.name}”!`, 'success');
        if (Sfx) Sfx.playEquip();
      }
      renderAll();
    };
    document.getElementById('rename-pet-save').onclick = doSave;
    if (inp) inp.onkeydown = (e) => { if (e.key === 'Enter') doSave(); };
  }

  // -------------------- WYDARZENIE SPECJALNE JOE 100% OBSESJI (3 SCENARIUSZE + UNIWERSALNA PODWÓJNA ODSIECZ — v2.13.0!) --------------------
  function openJoe100EventModal() {
    const ev = (E.getActiveJoe100Event && E.getActiveJoe100Event()) || World.JOE_100_EVENT;
    if (!ev || !ev.nodes) return;
    const allRescuers = Array.isArray(World.JOE_100_RESCUERS) ? World.JOE_100_RESCUERS : [];
    const unlockedRescuers = E.getUnlockedJoeRescuers ? E.getUnlockedJoeRescuers() : allRescuers;

    function showEnding(endingKey, dualChoice = null) {
      const ending = E.completeJoe100Event(endingKey, dualChoice);
      if (!ending) { closeModal(); return; }
      const repChips = [];
      if (ending.repDeltas && typeof ending.repDeltas === 'object') {
        Object.entries(ending.repDeltas).forEach(([charId, val]) => {
          if (!val) return;
          const rDef = allRescuers.find(r => r.id === charId);
          const lbl = rDef ? `${rDef.icon} ${rDef.name}` : charId;
          repChips.push(`<div class="stat-chip">${lbl}: <strong style="color:${val < 0 ? '#ff8fa3' : 'inherit'};">${val > 0 ? '+' : ''}${val} rep</strong></div>`);
        });
      } else {
        if (ending.mommyRep) repChips.push(`<div class="stat-chip">💋 Mamusia: <strong style="color:${ending.mommyRep < 0 ? '#ff8fa3' : 'inherit'};">${ending.mommyRep > 0 ? '+' : ''}${ending.mommyRep} rep</strong></div>`);
        if (ending.caitlynRep) repChips.push(`<div class="stat-chip">💙 Caitlyn: <strong style="color:${ending.caitlynRep < 0 ? '#ff8fa3' : 'inherit'};">${ending.caitlynRep > 0 ? '+' : ''}${ending.caitlynRep} rep</strong></div>`);
        if (ending.leonRep) repChips.push(`<div class="stat-chip">🕶️ Leon: <strong style="color:${ending.leonRep < 0 ? '#ff8fa3' : 'inherit'};">${ending.leonRep > 0 ? '+' : ''}${ending.leonRep} rep</strong></div>`);
      }

      const isBad = Boolean(ending.isBadEnding);
      if (Sfx) { if (isBad) Sfx.playLose(); else Sfx.playWin(); }
      const borderCol = isBad ? '#ff3b6b' : '#52c49a';
      const badgeCol = isBad ? '#ff8fa3' : '#a6e3c8';
      const bgGrad = isBad
        ? 'linear-gradient(rgba(48,8,18,0.72),rgba(14,6,12,0.96))'
        : 'linear-gradient(rgba(12,24,22,0.55),rgba(10,14,18,0.94))';

      openModal(`
        <div style="background:${bgGrad},url('assets/bg-date.jpg?v=2.12.1') center/cover;border-radius:14px;padding:18px;border:1px solid ${borderCol};margin-bottom:14px;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
            <img src="${ending.portrait || 'assets/char-joe.jpg'}" style="width:66px;height:66px;border-radius:50%;object-fit:cover;border:2px solid ${borderCol};" />
            <div>
              <div class="small-note" style="color:${badgeCol};font-weight:700;">${escapeHtml(ending.badge)}</div>
              <h2 style="color:${isBad ? '#ffb3c4' : '#fff'};">${escapeHtml(ending.title)}</h2>
            </div>
          </div>
          <p class="dialogue-quote">${escapeHtml(ending.epilogue)}</p>
          ${isBad ? `<div class="small-note" style="color:#ff9eb5;margin-top:8px;">⚠️ Złe zakończenie! Obsesja Joe pozostała niebezpiecznie wysoka (${ending.newObsession}%), a w Telefonie pojawiła się niepokojąca wiadomość i skandal w Plotkarze!</div>` : ''}
        </div>
        <div class="rep-box">
          <div class="stat-chip">👁️ Obsesja Joe: <strong style="color:${isBad ? '#ff8fa3' : 'inherit'};">${ending.newObsession}%</strong></div>
          ${ending.diamonds ? `<div class="stat-chip">💎 Diamenty: <strong>+${ending.diamonds}</strong></div>` : ''}
          ${ending.coins ? `<div class="stat-chip">${COIN_ICO} Monety: <strong style="color:${ending.coins < 0 ? '#ff8fa3' : 'inherit'};">${ending.coins > 0 ? '+' : ''}${ending.coins}</strong></div>` : ''}
          ${ending.tokens ? `<div class="stat-chip">${TICKET_ICO} Bilety: <strong style="color:${ending.tokens < 0 ? '#ff8fa3' : 'inherit'};">${ending.tokens > 0 ? '+' : ''}${ending.tokens}</strong></div>` : ''}
          ${repChips.join('')}
          <div class="stat-chip">✨ <strong>+${ending.exp} EXP</strong></div>
        </div>
        <div style="text-align:right;margin-top:14px;">
          <button class="btn ${isBad ? 'btn-danger' : 'btn-joe'}" id="joe-ev-done">${isBad ? 'Wróć do pałacu ze strachem 💀' : 'Zamknij rozdział 🧢'}</button>
        </div>
      `);
      document.getElementById('joe-ev-done').onclick = () => { closeModal(); renderAll(); };
    }

    function renderDualRescueNode(firstId, secondId) {
      const rA = allRescuers.find(r => r.id === firstId);
      const rB = allRescuers.find(r => r.id === secondId);
      if (!rA || !rB) { showEnding('escape'); return; }
      const sceneText = `W tej samej sekundzie dzieją się dwie rzeczy! ${rA.arrivalLine} A chwilę później: ${rB.arrivalLine} Joe zastyga bezradnie w pułapce między dwojgiem potężnych rywali. ${rA.handLine} — a jednocześnie ${rB.handLine} Oboje patrzą na siebie chłodno, czekając na Twój wybór!`;
      const dualOpts = [
        { text: `${rA.chooseBtnText} (wybierasz ${rA.acc}, ${rB.name} dostaje -5 rep)`, chosenId: rA.id, unchosenId: rB.id },
        { text: `${rB.chooseBtnText} (wybierasz ${rB.acc}, ${rA.name} dostaje -5 rep)`, chosenId: rB.id, unchosenId: rA.id }
      ];
      openModal(`
        <div style="background:linear-gradient(rgba(10,20,20,0.58),rgba(10,14,18,0.94)),url('assets/bg-date.jpg?v=2.12.1') center/cover;border-radius:14px;padding:18px;border:1px solid var(--gold);margin-bottom:14px;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
            <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
              <img src="${rA.portrait}" style="width:54px;height:54px;border-radius:50%;object-fit:cover;border:2px solid ${rA.borderColor || 'var(--rose)'};" />
              <img src="${rB.portrait}" style="width:54px;height:54px;border-radius:50%;object-fit:cover;border:2px solid ${rB.borderColor || '#7ab8ff'};" />
            </div>
            <div>
              <div class="small-note" style="color:var(--gold-light);">⚡ PODWÓJNA ODSIECZ: ${escapeHtml(rA.name.toUpperCase())} &amp; ${escapeHtml(rB.name.toUpperCase())} NA MIEJSCU! • Krok 3 / 3</div>
              <h2 style="color:#fff;">${rA.icon} ${escapeHtml(rA.name)} i ${rB.icon} ${escapeHtml(rB.name)} na miejscu!</h2>
            </div>
          </div>
          <p class="dialogue-quote">${escapeHtml(sceneText)}</p>
        </div>
        <div class="dialogue-options">
          ${dualOpts.map((opt, idx) => `<button class="dialogue-opt joe-dual-opt" data-idx="${idx}">${escapeHtml(opt.text)}</button>`).join('')}
        </div>
      `);
      document.querySelectorAll('.joe-dual-opt').forEach(btn => {
        btn.onclick = () => {
          const picked = dualOpts[Number(btn.dataset.idx)];
          if (!picked) return;
          showEnding(null, { chosenId: picked.chosenId, unchosenId: picked.unchosenId });
        };
      });
    }

    function renderNode(nodeId) {
      const node = ev.nodes[nodeId];
      if (!node) { showEnding('escape'); return; }

      // Buduj dynamiczną listę opcji — dla KROKU 2 każdego ratownika dodajemy możliwość jednoczesnego wezwania KAŻDEGO innego odblokowanego ratownika!
      const effectiveOptions = [];
      const currentRescuer = allRescuers.find(r => r.step2Node === nodeId);

      node.options.forEach(opt => {
        // W Kroku 1 ukryj opcje ratowników, których gracz jeszcze nie odblokował (np. Leon przed poz. 5, Caitlyn przed poz. 3)
        if (nodeId === 'step1' && opt.next) {
          const targetR = allRescuers.find(r => r.step2Node === opt.next);
          if (targetR && !unlockedRescuers.some(u => u.id === targetR.id)) return;
        }
        effectiveOptions.push(opt);
      });

      // Uniwersalna podwójna odsiecz: dowolna para odblokowanych ratowników (obecnych i przyszłych!)
      if (currentRescuer) {
        unlockedRescuers.forEach(otherR => {
          if (otherR.id === currentRescuer.id) return;
          effectiveOptions.push({
            text: otherR.callOptionText,
            dualPair: [currentRescuer.id, otherR.id]
          });
        });
      }

      const optsOrder = shuffledIndices(effectiveOptions.length);
      const portraitHtml = node.dualRescue
        ? `<div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
             <img src="assets/char-mommy.jpg" style="width:54px;height:54px;border-radius:50%;object-fit:cover;border:2px solid var(--rose);" />
             <img src="assets/char-leon.jpg?v=2.4.4" style="width:54px;height:54px;border-radius:50%;object-fit:cover;border:2px solid #7ab8ff;" />
           </div>`
        : `<img src="assets/char-joe.jpg" style="width:66px;height:66px;border-radius:50%;object-fit:cover;border:2px solid #52c49a;" />`;
      openModal(`
        <div style="background:linear-gradient(rgba(10,20,20,0.58),rgba(10,14,18,0.94)),url('assets/bg-date.jpg?v=2.12.1') center/cover;border-radius:14px;padding:18px;border:1px solid ${node.dualRescue ? 'var(--gold)' : '#52c49a'};margin-bottom:14px;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
            ${portraitHtml}
            <div>
              <div class="small-note" style="color:${node.dualRescue ? 'var(--gold-light)' : '#a6e3c8'};">${node.dualRescue ? '⚡ PODWÓJNA ODSIECZ: MAMUSIA & LEON NA MIEJSCU!' : escapeHtml(ev.subtitle)} • Krok ${node.stepNum || 1} / 3</div>
              <h2 style="color:${node.dualRescue ? '#fff' : '#d6ffec'};">${node.dualRescue ? '💋 Mamusia i 🕶️ Leon w drzwiach księgarni!' : escapeHtml(ev.title)}</h2>
            </div>
          </div>
          <p class="dialogue-quote">${escapeHtml(node.scene)}</p>
        </div>
        <div class="dialogue-options">
          ${optsOrder.map(i => `<button class="dialogue-opt joe-ev-opt" data-idx="${i}">${escapeHtml(effectiveOptions[i].text)}</button>`).join('')}
        </div>
      `);
      document.querySelectorAll('.joe-ev-opt').forEach(btn => {
        btn.onclick = () => {
          const chosen = effectiveOptions[Number(btn.dataset.idx)];
          if (!chosen) return;
          if (chosen.dualPair) renderDualRescueNode(chosen.dualPair[0], chosen.dualPair[1]);
          else if (chosen.ending) showEnding(chosen.ending);
          else if (chosen.next) renderNode(chosen.next);
          else showEnding(chosen.path || 'escape');
        };
      });
    }
    renderNode(ev.startNode || 'step1');
  }

  // -------------------- TAJNE SPOTKANIE W CIEMNO (Z ROZGAŁĘZIENIEM ROZCZAROWANIA & PRZERAŻAJĄCĄ WERSJĄ JOE — v2.12.0!) --------------------
  function openBlindDateModal() {
    const s = E.getState();
    if (!s.pendingBlindDate) return;
    const bd = World.BLIND_DATES.find(b => b.id === s.pendingBlindDate.id);
    if (!bd) return;

    function showBlindEpilogue(meta, badgeText, titleText, replyText, chipsHtml, borderColor = 'var(--gold)') {
      openModal(`
        <div style="background:linear-gradient(rgba(18,10,28,0.52),rgba(12,8,20,0.95)),url('assets/bg-date.jpg?v=2.12.1') center/cover;border-radius:14px;padding:18px;border:1px solid ${borderColor};margin-bottom:14px;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
            <img src="${meta.img}" style="width:66px;height:66px;border-radius:50%;object-fit:cover;border:2px solid ${borderColor};" />
            <div>
              <div class="small-note" style="color:${meta.color};">${escapeHtml(badgeText)}</div>
              <h2 style="color:#fff;">${escapeHtml(titleText)}</h2>
            </div>
          </div>
          <p class="dialogue-quote">${escapeHtml(replyText)}</p>
        </div>
        <div class="rep-box">${chipsHtml}</div>
        <div style="text-align:right;margin-top:14px;">
          <button class="btn btn-rose" id="blind-epilogue-done">Zamknij</button>
        </div>
      `);
      document.getElementById('blind-epilogue-done').onclick = () => { closeModal(); renderAll(); };
    }

    // Faza 1: Anonimowe zaproszenie — nie wiadomo jeszcze, kto czeka na miejscu!
    openModal(`
      <div style="background:linear-gradient(rgba(20,10,32,0.55),rgba(14,8,24,0.94)),url('assets/bg-date.jpg?v=2.12.1') center/cover;border-radius:14px;padding:20px;border:1px solid var(--gold);margin-bottom:14px;text-align:center;">
        <div style="font-size:2.6rem;margin-bottom:8px;">🎭🕯️</div>
        <div class="small-note" style="color:var(--gold-light);">TAJNE SPOTKANIE W CIEMNO</div>
        <h2 style="color:#fff;margin:6px 0;">${escapeHtml(bd.inviteTitle)}</h2>
        <div class="small-note" style="margin-bottom:10px;">📍 ${escapeHtml(bd.location)}</div>
        <p class="dialogue-quote">${escapeHtml(bd.inviteHint)}</p>
        <p class="small-note" style="color:#ffd8ec;">Nie wiesz, kto wysłał to zaproszenie — przekonasz się dopiero na miejscu!</p>
      </div>
      <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
        <button class="btn btn-rose" id="blind-reveal-btn">🎭 Wejdź i odkryj, kto czeka!</button>
        <button class="btn btn-ghost" id="blind-cancel-btn">Później</button>
      </div>
    `);
    document.getElementById('blind-cancel-btn').onclick = closeModal;
    document.getElementById('blind-reveal-btn').onclick = () => {
      const who = s.pendingBlindDate.secretWho || 'mommy';
      const meta = who === 'caitlyn'
        ? { name: 'Caitlyn', img: 'assets/char-caitlyn.jpg', color: '#99ccff' }
        : (who === 'leon'
          ? { name: 'Leon', img: 'assets/char-leon.jpg?v=2.4.4', color: '#b8dafc' }
          : (who === 'joe'
            ? { name: 'Joe', img: 'assets/char-joe.jpg', color: '#ff9ea8' }
            : { name: 'Mamusia', img: 'assets/char-mommy.jpg', color: 'var(--gold-light)' }));
      const scene = bd.scenes[who] || bd.scenes.mommy;

      // SPECJALNA WERSJA DLA JOE: ZERO flirciarskich, radosnych ani romantycznych opcji — wyłącznie przerażenie, niepokój i niezadowolenie!
      if (who === 'joe') {
        const joeOpts = Array.isArray(World.BLIND_DATE_JOE_CHOICES) ? World.BLIND_DATE_JOE_CHOICES : [];
        openModal(`
          <div style="background:linear-gradient(rgba(30,10,16,0.68),rgba(10,14,16,0.96)),url('assets/bg-date.jpg?v=2.12.1') center/cover;border-radius:14px;padding:18px;border:1px solid #d9536f;margin-bottom:14px;">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
              <img src="${meta.img}" style="width:68px;height:68px;border-radius:50%;object-fit:cover;border:2px solid #d9536f;" />
              <div>
                <div class="small-note" style="color:#ff9ea8;">⚠️ NIEPOKOJĄCA PUŁAPKA! TO NIE BYŁA ROMANTYCZNA NIESPODZIANKA...</div>
                <h2 style="color:#ffd6dc;">W cieniu stoi: Joe! 😨</h2>
                <div class="small-note">📍 ${escapeHtml(bd.location)}</div>
              </div>
            </div>
            <p class="dialogue-quote">${escapeHtml(scene)}</p>
            <div class="small-note" style="color:#ffb8c2;margin-top:6px;">Przeszywa Cię zimny dreszcz — to on podłożył to anonimowe zaproszenie...</div>
          </div>
          <div class="dialogue-options">
            ${joeOpts.map((ch, idx) => `<button class="dialogue-opt blind-joe-btn" data-idx="${idx}">${escapeHtml(ch.text)}</button>`).join('')}
          </div>
        `);
        document.querySelectorAll('.blind-joe-btn').forEach(b => {
          b.onclick = () => {
            const ch = joeOpts[Number(b.dataset.idx)];
            if (!ch) return;
            const res = E.completeBlindDate(null, { kind: 'joe_scared', ...ch });
            if (Sfx && Sfx.playAlert) Sfx.playAlert();
            const obsSign = (res && res.obsDelta >= 0) ? `+${res.obsDelta}` : `${res ? res.obsDelta : 0}`;
            const chips = `
              <div class="stat-chip">👁️ Obsesja Joe: <strong>${obsSign}%</strong></div>
              <div class="stat-chip">💎 <strong>+${ch.diamonds || 0}</strong></div>
              <div class="stat-chip">${COIN_ICO} <strong>+${ch.coins || 0}</strong></div>
              <div class="stat-chip">✨ <strong>+${ch.exp || 18} EXP</strong></div>
            `;
            showBlindEpilogue(meta, '⚠️ UCIECZKA ZE SPOTKANIA W CIEMNO', 'Wyrwałaś się z zasadzki Joe!', ch.reply, chips, '#d9536f');
          };
        });
        return;
      }

      // WERSJA DLA MAMUSI / CAITLYN / LEONA (+ nowa opcja rozczarowania z rozgałęzieniami!)
      const disBranch = (World.BLIND_DATE_DISAPPOINT_BRANCHES && World.BLIND_DATE_DISAPPOINT_BRANCHES[who])
        || (World.BLIND_DATE_DISAPPOINT_BRANCHES && World.BLIND_DATE_DISAPPOINT_BRANCHES.mommy);

      openModal(`
        <div style="background:linear-gradient(rgba(20,10,32,0.45),rgba(14,8,24,0.94)),url('assets/bg-date.jpg?v=2.12.1') center/cover;border-radius:14px;padding:18px;border:1px solid var(--gold);margin-bottom:14px;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
            <img src="${meta.img}" style="width:68px;height:68px;border-radius:50%;object-fit:cover;border:2px solid var(--gold);" />
            <div>
              <div class="small-note" style="color:var(--gold-light);">🎭 NIESPODZIANKA UJAWNIONA!</div>
              <h2 style="color:${meta.color};">Czeka na Ciebie: ${meta.name}!</h2>
              <div class="small-note">📍 ${escapeHtml(bd.location)}</div>
            </div>
          </div>
          <p class="dialogue-quote">${escapeHtml(scene)}</p>
        </div>
        <div class="dialogue-options">
          ${bd.choices.map((ch, idx) => `<button class="dialogue-opt blind-choice-btn" data-idx="${idx}">${escapeHtml(ch.text)}</button>`).join('')}
          ${disBranch ? `<button class="dialogue-opt" id="blind-disappoint-btn" style="border-color:rgba(255,148,168,0.55);">${escapeHtml(disBranch.optionText)}</button>` : ''}
        </div>
      `);
      document.querySelectorAll('.blind-choice-btn').forEach(b => {
        b.onclick = () => {
          E.completeBlindDate(Number(b.dataset.idx));
          if (Sfx) Sfx.playWin();
          closeModal();
          renderAll();
        };
      });
      const disBtn = document.getElementById('blind-disappoint-btn');
      if (disBtn && disBranch) {
        disBtn.onclick = () => {
          openModal(`
            <div style="background:linear-gradient(rgba(28,12,26,0.58),rgba(14,8,22,0.95)),url('assets/bg-date.jpg?v=2.12.1') center/cover;border-radius:14px;padding:18px;border:1px solid #f08da3;margin-bottom:14px;">
              <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
                <img src="${meta.img}" style="width:68px;height:68px;border-radius:50%;object-fit:cover;border:2px solid #f08da3;" />
                <div>
                  <div class="small-note" style="color:#ffb8c8;">😔 SZCZERE ROZCZAROWANIE • ROZGAŁĘZIENIE ROZMOWY</div>
                  <h2 style="color:${meta.color};">${meta.name} reaguje na Twoje słowa...</h2>
                </div>
              </div>
              <p class="dialogue-quote">${escapeHtml(disBranch.reaction)}</p>
            </div>
            <div class="dialogue-options">
              ${disBranch.branches.map((br, bIdx) => `<button class="dialogue-opt blind-dis-branch-btn" data-bidx="${bIdx}">${escapeHtml(br.text)}</button>`).join('')}
            </div>
          `);
          document.querySelectorAll('.blind-dis-branch-btn').forEach(bb => {
            bb.onclick = () => {
              const br = disBranch.branches[Number(bb.dataset.bidx)];
              if (!br) return;
              const res = E.completeBlindDate(null, { kind: 'disappointed', ...br });
              const rd = res ? res.repDelta : br.rep;
              if (Sfx) {
                if (rd >= 0 && Sfx.playWin) Sfx.playWin();
                else if (rd < 0 && Sfx.playLose) Sfx.playLose();
              }
              const chips = `
                <div class="stat-chip">${who === 'caitlyn' ? '💙' : (who === 'leon' ? '🕶️' : '💋')} ${meta.name}: <strong style="color:${rd < 0 ? '#ff8fa3' : 'inherit'};">${rd >= 0 ? '+' : ''}${rd} rep</strong></div>
                <div class="stat-chip">💎 <strong>+${br.diamonds || 0}</strong></div>
                <div class="stat-chip">${COIN_ICO} <strong>+${br.coins || 0}</strong></div>
                <div class="stat-chip">✨ <strong>+${br.exp || 16} EXP</strong></div>
              `;
              showBlindEpilogue(meta, '🎭 FINAŁ TAJNEGO SPOTKANIA', `${meta.name} — wynik rozmowy`, br.reply, chips, rd < 0 ? '#f08da3' : 'var(--gold)');
            };
          });
        };
      }
    };
  }

  // -------------------- WYDARZENIE SPECJALNE STOPNIA VIP (OFICJALNA PARA / BRATNIE DUSZE / WIECZNA MIŁOŚĆ — v2.11.0!) --------------------
  function openVipEventModal() {
    const s = E.getState();
    const pve = s.pendingVipEvent;
    if (!pve) return;
    const ev = (World.VIP_TIER_EVENTS || []).find(e => e.id === pve.id);
    if (!ev) return;
    const who = pve.who || 'mommy';
    const meta = who === 'caitlyn'
      ? { name: 'Caitlyn', img: 'assets/char-caitlyn.jpg', color: '#99ccff' }
      : (who === 'leon'
        ? { name: 'Leon', img: 'assets/char-leon.jpg?v=2.4.4', color: '#b8dafc' }
        : { name: 'Mamusia', img: 'assets/char-mommy.jpg', color: 'var(--gold-light)' });
    const scene = (ev.scenes && ev.scenes[who]) || (ev.scenes && ev.scenes.mommy) || '';

    openModal(`
      <div style="background:linear-gradient(rgba(22,10,34,0.48),rgba(14,8,24,0.95)),url('assets/bg-date.jpg?v=2.12.1') center/cover;border-radius:14px;padding:18px;border:1.5px solid var(--gold);margin-bottom:14px;">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
          <img src="${meta.img}" style="width:68px;height:68px;border-radius:50%;object-fit:cover;border:2px solid var(--gold);" />
          <div>
            <div class="small-note" style="color:var(--gold-light);">✨ WYDARZENIE VIP • ${escapeHtml(ev.tierLabel)}</div>
            <h2 style="color:${meta.color};">${escapeHtml(ev.title)}</h2>
            <div class="small-note">📍 ${escapeHtml(ev.location)}</div>
          </div>
        </div>
        <p class="dialogue-quote">${escapeHtml(scene)}</p>
      </div>
      <div class="dialogue-options">
        ${ev.choices.map((ch, idx) => `<button class="dialogue-opt vip-ev-choice-btn" data-idx="${idx}">${escapeHtml(ch.text)}</button>`).join('')}
      </div>
    `);

    document.querySelectorAll('.vip-ev-choice-btn').forEach(btn => {
      btn.onclick = () => {
        const res = E.completeVipEvent(Number(btn.dataset.idx));
        if (!res) { closeModal(); return; }
        if (Sfx) Sfx.playWin();
        openModal(`
          <div style="text-align:center;padding:8px 4px;">
            <div style="font-size:2.4rem;margin-bottom:6px;">💍✨👑</div>
            <div class="small-note" style="color:var(--gold-light);">${escapeHtml(res.ev.tierLabel)}</div>
            <h2 style="color:${meta.color};margin:4px 0 10px;">${escapeHtml(res.ev.title)}</h2>
            <p class="dialogue-quote">${escapeHtml(res.choice.epilogue || '')}</p>
            <div class="rep-box" style="justify-content:center;margin:12px 0;">
              <div class="stat-chip">💖 Reputacja: <strong>+${res.repGained}</strong></div>
              <div class="stat-chip">💎 Diamenty: <strong>+${res.choice.diamonds || 0}</strong></div>
              <div class="stat-chip">${COIN_ICO} Monety: <strong>+${res.choice.coins || 0}</strong></div>
              <div class="stat-chip">✨ <strong>+25 EXP</strong></div>
            </div>
            <button class="btn btn-gold" id="vip-ev-close">Cudownie! 💖</button>
          </div>
        `);
        document.getElementById('vip-ev-close').onclick = () => { closeModal(); renderAll(); };
      };
    });
  }

  // -------------------- INSTAGRAM: EDYTOR PROFILU (@NICK + AVATAR / WŁASNE ZDJĘCIE!) --------------------
  function renderIgUserAvatarHtml(s, size = 34) {
    const prof = s.igProfile || { avatarType: 'preset', avatarPreset: 'crown', avatarDataUrl: null };
    if (prof.avatarType === 'custom' && prof.avatarDataUrl) {
      return `<img src="${prof.avatarDataUrl}" alt="Profilowe" style="width:${size}px;height:${size}px;border-radius:50%;object-fit:cover;border:1.8px solid var(--gold);flex-shrink:0;" />`;
    }
    if (prof.avatarPreset === 'doll') {
      return `<div style="width:${size}px;height:${size}px;border-radius:50%;overflow:hidden;background:linear-gradient(135deg,#3d2458,#1a0e29);border:1.8px solid var(--gold);display:flex;align-items:flex-start;justify-content:center;flex-shrink:0;">
        <div style="width:${size * 2.1}px;height:${size * 2.1}px;margin-top:-${Math.round(size * 0.12)}px;">${Doll.renderFullDollSvg(s.equipped, s.itemVariants, true)}</div>
      </div>`;
    }
    const preset = (World.IG_AVATAR_PRESETS || []).find(p => p.id === prof.avatarPreset) || { icon: '👑', bg: 'linear-gradient(135deg,#ffe294,#d44d8a)' };
    return `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${preset.bg};display:grid;place-items:center;font-size:${Math.round(size * 0.52)}px;border:1.6px solid var(--gold);flex-shrink:0;">${preset.icon}</div>`;
  }

  function openIgProfileModal() {
    const s = E.getState();
    const prof = s.igProfile || { username: 'blond_ksiezniczka', avatarType: 'preset', avatarPreset: 'crown', avatarDataUrl: null };
    let pendingAvatarType = prof.avatarType || 'preset';
    let pendingPreset = prof.avatarPreset || 'crown';
    let pendingDataUrl = prof.avatarDataUrl || null;

    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h2 style="color:var(--gold-light);">✏️ Edytuj Profil Instagrama</h2>
        <button class="close-btn" id="igp-close">✕</button>
      </div>
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;padding:12px;border-radius:14px;background:rgba(255,255,255,0.05);border:1px solid var(--border-gold);">
        <div id="igp-preview-wrap">${renderIgUserAvatarHtml(s, 58)}</div>
        <div style="flex:1;">
          <label class="small-note" style="display:block;margin-bottom:4px;">Nazwa użytkownika na Instagramie:</label>
          <div style="display:flex;align-items:center;gap:4px;">
            <span style="color:var(--gold-light);font-weight:700;">@</span>
            <input id="igp-username-input" type="text" maxlength="24" value="${escapeHtml(prof.username || 'blond_ksiezniczka')}" style="flex:1;padding:8px 10px;border-radius:10px;border:1px solid var(--border-gold);background:rgba(255,255,255,0.08);color:#fff;font-size:0.9rem;font-family:inherit;" />
          </div>
        </div>
      </div>

      <div style="margin-bottom:12px;">
        <strong style="font-size:0.86rem;color:var(--gold-light);display:block;margin-bottom:8px;">Wybierz zdjęcie profilowe:</strong>
        <div class="ig-preset-grid">
          ${(World.IG_AVATAR_PRESETS || []).map(p => `
            <button class="ig-preset-btn ${pendingAvatarType === 'preset' && pendingPreset === p.id ? 'active' : ''}" data-preset="${p.id}">
              <span class="ig-preset-circle" style="background:${p.bg};">${p.icon}</span>
              <span>${escapeHtml(p.label)}</span>
            </button>`).join('')}
        </div>
      </div>

      <div style="margin-bottom:14px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,0.04);border:1px dashed var(--border-gold);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <div>
          <strong style="font-size:0.84rem;">🖼️ Własne zdjęcie profilowe</strong>
          <div class="small-note">Wgraj dowolny obrazek z dysku — zostanie zapisany w Twoim profilu.</div>
        </div>
        <button class="btn btn-sapphire btn-sm" id="btn-igp-upload">⬆️ Wgraj zdjęcie</button>
        <input type="file" id="igp-file-input" accept="image/*" style="display:none;" />
      </div>

      <div style="display:flex;justify-content:flex-end;gap:8px;">
        <button class="btn btn-ghost" id="igp-cancel">Anuluj</button>
        <button class="btn btn-rose" id="igp-save">💾 Zapisz profil</button>
      </div>
    `);

    const refreshPreview = () => {
      const wrap = document.getElementById('igp-preview-wrap');
      if (!wrap) return;
      const fakeState = { ...E.getState(), igProfile: { avatarType: pendingAvatarType, avatarPreset: pendingPreset, avatarDataUrl: pendingDataUrl } };
      wrap.innerHTML = renderIgUserAvatarHtml(fakeState, 58);
      document.querySelectorAll('.ig-preset-btn').forEach(b => {
        b.classList.toggle('active', pendingAvatarType === 'preset' && b.dataset.preset === pendingPreset);
      });
    };

    document.getElementById('igp-close').onclick = closeModal;
    document.getElementById('igp-cancel').onclick = closeModal;
    document.querySelectorAll('.ig-preset-btn').forEach(b => {
      b.onclick = () => {
        pendingAvatarType = 'preset';
        pendingPreset = b.dataset.preset;
        refreshPreview();
      };
    });
    const fileInp = document.getElementById('igp-file-input');
    document.getElementById('btn-igp-upload').onclick = () => fileInp.click();
    fileInp.onchange = () => {
      const f = fileInp.files && fileInp.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const sz = 160;
          canvas.width = sz; canvas.height = sz;
          const ctx = canvas.getContext('2d');
          const minSide = Math.min(img.width, img.height);
          const sx = (img.width - minSide) / 2;
          const sy = (img.height - minSide) / 2;
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, sz, sz);
          pendingDataUrl = canvas.toDataURL('image/jpeg', 0.85);
          pendingAvatarType = 'custom';
          refreshPreview();
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(f);
    };
    document.getElementById('igp-save').onclick = () => {
      const uname = document.getElementById('igp-username-input').value;
      E.updateIgProfile({ username: uname, avatarType: pendingAvatarType, avatarPreset: pendingPreset, avatarDataUrl: pendingDataUrl });
      closeModal();
      renderAll();
    };
  }

  function applyAnimationsFlag() { document.body.classList.toggle('no-anim', !E.getState().animationsEnabled); }

  // -------------------- PERFORMANCE & CLICK-SAFETY CACHES (v2.6.1) --------------------
  const lastHtmlCache = Object.create(null);
  function setHtmlIfChanged(el, key, html) {
    if (!el || lastHtmlCache[key] === html) return false;
    lastHtmlCache[key] = html;
    el.innerHTML = html;
    return true;
  }
  let lastBackdropImg = null;
  let lastBackdropBuilt = false;
  let lastDollRenderKey = null;
  let lastPetMountKey = null;
  let lastEqChipsKey = null;
  let lastStageTasksKey = null;
  let lastNotifDrawerKey = null;
  let lastWardrobeKey = null;
  let lastWardrobeVariants = Object.create(null);
  let lastDollBaseImg = null;
  let lastDollBackHtml = null;
  let lastDollFrontHtml = null;
  let lastLookbookKey = null;
  let lastInstagramKey = null;

  let isPointerDown = false;
  let pointerDownSafetyTimer = null;
  let pendingBgRender = false;
  let renderQueued = false;
  let renderQueuedPanel = false;
  let renderQueuedForcePanel = false;

  function flushPendingBgRender() {
    if (!pendingBgRender || isPointerDown) return;
    pendingBgRender = false;
    scheduleRender(true, false);
  }

  function getOrCreateStageCanvas() {
    const mount = document.getElementById('doll-mount');
    if (!mount) return null;
    let cv = document.getElementById('doll-stage-canvas');
    if (!cv) {
      const mobile = isMobileOrCoarse();
      const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 2);
      const baseW = mobile ? 300 : 360;
      const baseH = mobile ? 450 : 540;
      cv = document.createElement('canvas');
      cv.id = 'doll-stage-canvas';
      cv.className = 'doll-canvas';
      cv.width = Math.round(baseW * dpr);
      cv.height = Math.round(baseH * dpr);
      mount.innerHTML = '';
      mount.appendChild(cv);
    }
    return cv;
  }

  function paintStageDollNow() {
    const s = E.getState();
    const dollKey = JSON.stringify([s.equipped, s.itemVariants || {}]);
    if (lastDollRenderKey === dollKey && document.getElementById('doll-stage-canvas')) return;
    lastDollRenderKey = dollKey;
    const cv = getOrCreateStageCanvas();
    if (cv && Doll.paintStageCanvas) {
      Doll.paintStageCanvas(cv, s.equipped, s.itemVariants);
    }
  }

  function scheduleRender(includePanel = true, forcePanel = false) {
    if (includePanel) renderQueuedPanel = true;
    if (forcePanel) renderQueuedForcePanel = true;
    if (renderQueued) return;
    renderQueued = true;
    const run = () => {
      renderQueued = false;
      const wantPanel = renderQueuedPanel;
      const force = renderQueuedForcePanel;
      renderQueuedPanel = false;
      renderQueuedForcePanel = false;
      renderHudAndStage();
      if (wantPanel) {
        const casinoBusy = activeTab === 'casino' && (wheelSpinning || horse.racing || bj.dealing || roulette.spinning);
        const typingInput = document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA');
        if (force || (!casinoBusy && !typingInput)) {
          renderContentPanel(false);
        }
      }
    };
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(run);
    else if (typeof queueMicrotask === 'function') queueMicrotask(run);
    else Promise.resolve().then(run);
  }

  // -------------------- HUD & STAGE --------------------
  function renderHudAndStage() {
    const s = E.getState();
    const reqExp = E.expRequiredForLevel(s.level);
    document.getElementById('hud-lvl-num').textContent = s.level;
    document.getElementById('hud-exp-text').textContent = `${s.exp} / ${reqExp} EXP`;
    document.getElementById('hud-exp-fill').style.width = `${Math.min(100, (s.exp / reqExp) * 100)}%`;

    document.getElementById('hud-coins').textContent = s.coins;
    document.getElementById('hud-diamonds').textContent = s.diamonds;
    document.getElementById('hud-tokens').textContent = s.tokens;
    document.getElementById('hud-version').textContent = 'v' + World.GAME_VERSION;
    document.getElementById('notif-count').textContent = s.notifications.length;
    const phoneBadge = document.getElementById('phone-unread-count');
    if (phoneBadge) {
      const unread = s.phoneUnread || 0;
      phoneBadge.textContent = unread;
      phoneBadge.classList.toggle('has-unread', unread > 0);
    }

    const pauseBtn = document.getElementById('btn-pause');
    if (pauseBtn) {
      pauseBtn.classList.toggle('paused', Boolean(s.isPaused));
      setHtmlIfChanged(pauseBtn, 'btn-pause', s.isPaused ? '▶️ Wznów' : '⏸️ Pauza');
    }
    const pauseBanner = document.getElementById('pause-banner');
    if (pauseBanner) pauseBanner.classList.toggle('hidden', !s.isPaused);

    const totalBoost = E.getMommyCoinBoostPercent() + E.getActivePetModifierPercent();
    const boostEl = document.getElementById('hud-boost');
    const boostPill = document.getElementById('hud-boost-pill');
    boostEl.textContent = (totalBoost >= 0 ? '+' : '') + totalBoost + '%';
    boostPill.classList.toggle('neg', totalBoost < 0);

    const prio = E.getPriorityChar();
    const prioPill = document.getElementById('hud-priority-pill');
    const prioLbl = document.getElementById('hud-priority-label');
    if (prioPill && prioLbl) {
      const pName = prio === 'caitlyn' ? 'Caitlyn' : (prio === 'leon' ? 'Leon' : 'Mamusia');
      prioLbl.textContent = `Priorytet: ${pName}`;
      prioPill.classList.toggle('caitlyn-prio', prio === 'caitlyn');
      prioPill.classList.toggle('leon-prio', prio === 'leon');
      if (!prioPill.dataset.bound) {
        prioPill.dataset.bound = '1';
        prioPill.onclick = () => switchTab(E.getPriorityChar());
      }
    }

    const prop = s.pendingProposal || {};
    // Tajne spotkanie w ciemno NIE zapala kropki w żadnej zakładce postaci — jest tylko w powiadomieniach!
    const mommyTab = document.getElementById('nav-mommy');
    if (mommyTab) {
      mommyTab.classList.toggle('is-priority', prio === 'mommy');
      setHtmlIfChanged(mommyTab, 'nav-mommy', `💋 Mamusia${prio === 'mommy' ? ' <span class="priority-crown" title="Główny Priorytet Serca">👑</span>' : ''} <span class="tab-dot ${Boolean(s.activeMommyTask || s.activeMommyStory || s.pendingMommyDate || prop.mommy || (s.pendingVipEvent && s.pendingVipEvent.who === 'mommy') || (s.activeVipQuest && s.activeVipQuest.who === 'mommy') || (s.activeFavoriteQuest && s.activeFavoriteQuest.who === 'mommy')) ? 'show' : ''}" id="dot-mommy"></span>`);
    }
    const caitTab = document.getElementById('nav-caitlyn');
    if (caitTab) {
      caitTab.classList.toggle('is-priority', s.level >= 3 && prio === 'caitlyn');
      setHtmlIfChanged(caitTab, 'nav-caitlyn', (s.level >= 3 ? `💙 Caitlyn${prio === 'caitlyn' ? ' <span class="priority-crown" title="Priorytet Serca">👑</span>' : ''}` : '🔒 Caitlyn') + ` <span class="tab-dot ${s.level >= 3 && (s.activeCaitlynTask || s.pendingCaitlynDate || prop.caitlyn || (s.pendingVipEvent && s.pendingVipEvent.who === 'caitlyn') || (s.activeVipQuest && s.activeVipQuest.who === 'caitlyn') || (s.activeFavoriteQuest && s.activeFavoriteQuest.who === 'caitlyn')) ? 'show' : ''}" id="dot-caitlyn"></span>`);
    }
    const dotGert = document.getElementById('dot-gertruda');
    if (dotGert) dotGert.classList.toggle('show', Boolean(s.gertrudaChallenge));

    // LEON S. KENNEDY — całkowicie ukryty w menu aż do Poziomu 5!
    const leonTab = document.getElementById('nav-leon');
    if (leonTab) {
      const lOpen = E.isLeonUnlocked();
      leonTab.classList.toggle('hidden', !lOpen);
      leonTab.classList.toggle('is-priority', lOpen && prio === 'leon');
      setHtmlIfChanged(leonTab, 'nav-leon', `🕶️ Leon${prio === 'leon' ? ' <span class="priority-crown" title="Priorytet Serca">👑</span>' : ''} <span class="tab-dot ${lOpen && Boolean(s.activeLeonTask || s.pendingLeonDate || prop.leon || (s.pendingVipEvent && s.pendingVipEvent.who === 'leon') || (s.activeVipQuest && s.activeVipQuest.who === 'leon') || (s.activeFavoriteQuest && s.activeFavoriteQuest.who === 'leon')) ? 'show' : ''}" id="dot-leon"></span>`);
    }

    // JOE — zablokowany dopóki gracz nie osiągnie 30 Popularności na IG LUB 4. Poziomu!
    const joeTab = document.getElementById('nav-joe');
    if (joeTab) {
      const jOpen = E.isJoeUnlocked();
      setHtmlIfChanged(joeTab, 'nav-joe', (jOpen ? '🧢 Joe' : '🔒 Joe') + ` <span class="tab-dot ${jOpen && Boolean(s.pendingJoeSighting || s.joe100EventPending) ? 'show' : ''}" id="dot-joe"></span>`);
    }

    // INSTAGRAM — kropka powiadomienia, gdy czeka Event Popularności!
    const dotIg = document.getElementById('dot-instagram');
    if (dotIg) dotIg.classList.toggle('show', Boolean(s.pendingPopularityEvent));

    // TAJNA POSTAĆ VIOLET — zakładka całkowicie ukryta aż do 100 reputacji z Caitlyn!
    const violetTab = document.getElementById('nav-violet');
    if (violetTab) {
      const vUnlocked = E.isVioletUnlocked();
      violetTab.classList.toggle('hidden', !vUnlocked);
      const dotViolet = document.getElementById('dot-violet');
      if (dotViolet) dotViolet.classList.toggle('show', vUnlocked && Boolean(s.violetChallenge || s.activeVioletTask));
    }

    const bgObj = World.BACKDROPS.find(b => b.id === s.backdropId) || World.BACKDROPS[0];
    if (lastBackdropImg !== bgObj.img) {
      lastBackdropImg = bgObj.img;
      document.getElementById('stage-backdrop').style.backgroundImage = `url('${bgObj.img}')`;
    }

    const bgBar = document.getElementById('backdrop-bar');
    if (!lastBackdropBuilt) {
      lastBackdropBuilt = true;
      bgBar.innerHTML = World.BACKDROPS.map(b => `
        <button class="bg-chip ${s.backdropId === b.id ? 'active' : ''}" data-bg="${b.id}">${b.icon} ${escapeHtml(b.name)}</button>`).join('');
      bgBar.querySelectorAll('.bg-chip').forEach(btn => {
        btn.onclick = () => { E.setBackdrop(btn.dataset.bg); };
      });
    } else {
      bgBar.querySelectorAll('.bg-chip').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.bg === s.backdropId);
      });
    }

    const dollKey = JSON.stringify([s.equipped, s.itemVariants || {}]);
    if (lastDollRenderKey !== dollKey || !document.getElementById('doll-stage-canvas')) {
      lastDollRenderKey = dollKey;
      const cv = getOrCreateStageCanvas();
      if (cv && Doll.paintStageCanvas) {
        Doll.paintStageCanvas(cv, s.equipped, s.itemVariants);
      }
    }

    const petMount = document.getElementById('stage-pet-mount');
    if (s.activePetId && s.ownedPets[s.activePetId]) {
      const pDef = World.PETS.find(p => p.id === s.activePetId);
      const pState = s.ownedPets[s.activePetId];
      const petEff = E.getActivePetEffect();
      const isBadPet = Boolean(pState.isSick || (petEff && (petEff.isNeglected || petEff.value < 0)));
      const badgeText = petEff ? petEff.short : (pState.isSick ? '🤒 Chory' : '✨');
      const pName = E.getPetDisplayName ? E.getPetDisplayName(s.activePetId) : pDef.name;
      const petKey = `${s.activePetId}|${pName}|${isBadPet}|${badgeText}|${petEff ? petEff.desc : ''}`;
      if (lastPetMountKey !== petKey) {
        lastPetMountKey = petKey;
        petMount.innerHTML = `
          <div class="stage-pet-figure ${pDef.stagePos.anim}" id="stage-pet-click"
               style="right:${pDef.stagePos.right};bottom:${pDef.stagePos.bottom};width:${pDef.stagePos.size};"
               title="${escapeHtml(pName)} — ${escapeHtml(petEff ? petEff.desc : '')}">
            <div class="stage-pet-badge ${isBadPet ? 'sick' : ''}">${escapeHtml(badgeText)}</div>
            <img src="${pDef.img}" alt="${escapeHtml(pName)}" />
          </div>`;
        const spc = document.getElementById('stage-pet-click');
        if (spc) spc.onclick = () => switchTab('pets');
      }
    } else if (lastPetMountKey !== '') {
      lastPetMountKey = '';
      petMount.innerHTML = '';
    }

    const stageDiaCost = E.getOutfitDiamondCost ? E.getOutfitDiamondCost() : 0;
    document.getElementById('outfit-cost').textContent = E.getOutfitCost();
    const diaCostEl = document.getElementById('outfit-dia-cost');
    if (diaCostEl) {
      if (stageDiaCost > 0) {
        diaCostEl.textContent = `+ ${stageDiaCost} 💎`;
        diaCostEl.classList.remove('hidden');
      } else {
        diaCostEl.textContent = '';
        diaCostEl.classList.add('hidden');
      }
    }
    const isPaid = E.isCurrentOutfitPaid();
    const paidBadge = document.getElementById('outfit-paid-badge');
    if (paidBadge) paidBadge.classList.toggle('hidden', !isPaid);
    const buyBtn = document.getElementById('btn-buy-outfit');
    if (buyBtn) {
      const hasItems = Object.keys(s.equipped).length > 0;
      buyBtn.disabled = !hasItems || isPaid;
      setHtmlIfChanged(buyBtn, 'btn-buy-outfit', isPaid ? '✅ Strój kupiony' : `🛍️ Kup strój`);
    }

    // EQUIPPED ITEMS QUICK-REMOVE CHIPS (kliknięcie zdejmuje pojedynczy element!)
    let eqListEl = document.getElementById('stage-equipped-list');
    if (!eqListEl) {
      const taskBarRef = document.getElementById('stage-task-bar');
      if (taskBarRef && taskBarRef.parentNode) {
        eqListEl = document.createElement('div');
        eqListEl.id = 'stage-equipped-list';
        eqListEl.className = 'stage-equipped-list';
        taskBarRef.parentNode.insertBefore(eqListEl, taskBarRef);
      }
    }
    if (eqListEl && lastEqChipsKey !== dollKey) {
      lastEqChipsKey = dollKey;
      const equippedItems = Object.values(s.equipped).map(id => W.ITEM_MAP[id]).filter(Boolean);
      const catIconMap = {};
      W.CATEGORIES.forEach(c => { catIconMap[c.id] = c.icon; });
      if (equippedItems.length === 0) {
        eqListEl.innerHTML = `<div class="stage-equipped-header"><span>Założone elementy (0)</span><span>Kliknij element, aby zdjąć</span></div><div class="small-note">Brak wybranych elementów — wybierz ubrania w Garderobie.</div>`;
      } else {
        const curVariants = s.itemVariants || {};
        eqListEl.innerHTML = `
          <div class="stage-equipped-header">
            <span>Założone elementy (${equippedItems.length})</span>
            <span>Kliknij, aby zdjąć</span>
          </div>
          <div class="equipped-chips">
            ${equippedItems.map(item => {
              const hasVars = item.variants && item.variants.length > 1;
              const activeVarId = curVariants[item.id] || 'default';
              const activeVar = hasVars ? item.variants.find(v => v.id === activeVarId) : null;
              return `
                <div class="eq-chip-wrap">
                  <button class="eq-chip" data-unequip-id="${item.id}" title="Kliknij, aby zdjąć: ${escapeHtml(item.name)}">
                    <span>${catIconMap[item.category] || '✨'}</span>
                    <span class="eq-chip-name">${escapeHtml(item.name)}${activeVar && activeVar.id !== 'default' ? ` (${escapeHtml(activeVar.label)})` : ''}</span>
                    <span class="eq-chip-x">✕</span>
                  </button>
                  ${hasVars ? `
                    <div class="stage-var-dots" title="Zmień wariant">
                      ${item.variants.map(v => `
                        <button class="variant-dot sm ${activeVarId === v.id ? 'active' : ''}"
                                data-var-item="${item.id}" data-var-id="${v.id}"
                                style="background:${v.swatch};"
                                title="Wariant: ${escapeHtml(v.label)}"></button>`).join('')}
                    </div>` : ''}
                </div>`;
            }).join('')}
          </div>`;
        eqListEl.querySelectorAll('.eq-chip').forEach(btn => {
          btn.onclick = () => {
            E.equipItem(btn.dataset.unequipId);
            paintStageDollNow();
            if (Sfx) Sfx.playEquip();
          };
        });
        eqListEl.querySelectorAll('.variant-dot').forEach(dot => {
          dot.onclick = (e) => {
            e.stopPropagation();
            E.setItemVariant(dot.dataset.varItem, dot.dataset.varId);
            paintStageDollNow();
            triggerStageSparkleBurst();
            if (Sfx) Sfx.playEquip();
          };
        });
      }
    }

    // LIVE IN-WARDROBE QUEST PREVIEW (widoczne wymagania bez wychodzenia z Garderoby + wymóg kupienia stroju!)
    const bar = document.getElementById('stage-task-bar');
    const tasksSummary = [];
    const taskKeyParts = [];
    const outfitCostNow = E.getOutfitCost();
    const outfitDiaCostNow = E.getOutfitDiamondCost ? E.getOutfitDiamondCost() : 0;
    const nowTime = E.getNow();
    const renderStageQuestCard = (ref, kind, icon, cardCls, acceptBtnCls, submitBtnCls, submitLabel) => {
      if (!ref) return;
      const ev = E.evaluateTask(ref);
      if (!ev.def) return;
      const metCount = ev.checks.filter(c => c.met).length;
      const needsBuy = (outfitCostNow > 0 || outfitDiaCostNow > 0) && !isPaid;
      taskKeyParts.push(`${kind}:${ref.id}:${ref.accepted ? 1 : 0}:${ev.ready ? 1 : 0}:${needsBuy ? 1 : 0}:${ev.checks.map(c => c.met ? '1' : '0').join('')}`);
      if (!ref.accepted) {
        tasksSummary.push(`
          <div class="stage-quest-card ${cardCls} pending">
            <div class="stage-quest-head">
              <span class="stage-quest-title">${icon} ${escapeHtml(ev.def.title)}</span>
              <span class="stage-quest-pending-pill">Do akceptacji</span>
            </div>
            <div class="small-note" style="margin-bottom:7px;">🔒 Wymagania dotyczące stroju odkryją się po zaakceptowaniu zadania.</div>
            <button class="btn ${acceptBtnCls} btn-sm stage-accept-btn" data-kind="${kind}" style="width:100%;">✅ Akceptuj zadanie</button>
          </div>`);
      } else {
        const left = ref.expiresAt ? Math.max(0, Math.ceil((ref.expiresAt - nowTime) / 1000)) : 0;
        tasksSummary.push(`
          <div class="stage-quest-card ${cardCls}">
            <div class="stage-quest-head">
              <span class="stage-quest-title">${icon} ${escapeHtml(ev.def.title)} (${metCount}/${ev.checks.length})</span>
              ${ref.expiresAt ? `<span class="deadline-pill" data-task-timer="${kind}">⏱ ${E.formatTime(left)}</span>` : '<span class="stage-quest-pending-pill">Fabularne</span>'}
            </div>
            <ul class="stage-req-list">
              ${ev.checks.map(c => `<li class="stage-req-item ${c.met ? 'met' : ''}">${escapeHtml(c.label)}</li>`).join('')}
            </ul>
            ${ev.ready ? (needsBuy
              ? `<div class="small-note" style="color:#ffd98a;margin-bottom:6px;">🛍️ Kup najpierw strój przyciskiem „Kup strój” powyżej, aby oddać zadanie!</div><button class="btn ${submitBtnCls} btn-sm stage-submit-btn" data-kind="${kind}" style="width:100%;" disabled>🔒 Kup strój, aby oddać</button>`
              : `<button class="btn ${submitBtnCls} btn-sm stage-submit-btn" data-kind="${kind}" style="width:100%;">${submitLabel}</button>`) : ''}
          </div>`);
      }
    };

    renderStageQuestCard(s.activeMommyTask, 'mommy_regular', '💋', '', 'btn-rose', 'btn-rose', '✅ Oddaj zadanie Mamusi');
    renderStageQuestCard(s.activeMommyStory, 'mommy_story', '✨', 'story', 'btn-gold', 'btn-gold', '✨ Oddaj zadanie fabularne');
    if (s.level >= 3) {
      renderStageQuestCard(s.activeCaitlynTask, 'caitlyn', '💙', 'caitlyn', 'btn-sapphire', 'btn-sapphire', '💙 Oddaj zadanie Caitlyn');
    }
    if (E.isLeonUnlocked()) {
      renderStageQuestCard(s.activeLeonTask, 'leon', '🕶️', 'caitlyn', 'btn-leon', 'btn-leon', '🕶️ Oddaj zadanie Leonowi');
    }
    if (E.isVioletUnlocked()) {
      renderStageQuestCard(s.activeVioletTask, 'violet', '🥊', 'violet', 'btn-violet', 'btn-violet', '🥊 Oddaj zlecenie Violet');
    }
    if (s.activeVipQuest) {
      renderStageQuestCard(s.activeVipQuest, 'vip_special', '💍', 'story', 'btn-gold', 'btn-gold', '💍 Oddaj zadanie specjalne');
    }
    if (s.activeFavoriteQuest) {
      renderStageQuestCard(s.activeFavoriteQuest, 'favorite_quest', '👑', 'story', 'btn-gold', 'btn-gold', '👑 Oddaj zadanie Faworyta');
    }

    const stageTasksKey = taskKeyParts.join('|');
    if (lastStageTasksKey !== stageTasksKey) {
      lastStageTasksKey = stageTasksKey;
      bar.innerHTML = tasksSummary.length ? tasksSummary.join('') : `<div class="small-note">Brak aktywnych zadań — przymierzaj kreacje, wrzuć fotkę na Instagrama lub odwiedź Kasyno!</div>`;
      bar.querySelectorAll('.stage-accept-btn').forEach(btn => {
        btn.onclick = () => {
          E.acceptTask(btn.dataset.kind);
          if (Sfx) Sfx.playEquip();
          renderAll();
        };
      });
      bar.querySelectorAll('.stage-submit-btn').forEach(btn => {
        btn.onclick = () => handleCompleteTask(btn.dataset.kind);
      });
    }

    // Notification Drawer (lazy: skip DOM rebuild when hidden!)
    const clearNotifBtn = document.getElementById('btn-clear-notifs');
    if (clearNotifBtn) clearNotifBtn.disabled = s.notifications.length === 0;
    renderNotifDrawer(false);
    renderPhoneDrawer();
    renderFloatingBlindDate();
  }

  function renderNotifDrawer(force = false) {
    const drawer = document.getElementById('notif-drawer');
    const dList = document.getElementById('notif-drawer-list');
    if (!drawer || !dList || drawer.classList.contains('hidden')) return;
    const s = E.getState();
    const nKey = `${s.notifications.length}|${s.notifications[0] ? s.notifications[0].id : ''}|${Boolean(s.pendingMommyDate)}|${Boolean(s.pendingCaitlynDate)}|${Boolean(s.pendingLeonDate)}|${Boolean(s.pendingBlindDate)}|${Boolean(s.pendingVipEvent)}|${Boolean(s.pendingPopularityEvent)}|${JSON.stringify(s.pendingProposal || {})}|${Boolean(s.joe100EventPending)}`;
    if (!force && lastNotifDrawerKey === nKey) return;
    lastNotifDrawerKey = nKey;
    dList.innerHTML = s.notifications.length === 0
      ? '<p class="muted">Brak powiadomień.</p>'
      : s.notifications.map((n) => {
        let btnHtml = '';
        if (n.action && n.action.type === 'accept_date' && ((n.action.who === 'mommy' && s.pendingMommyDate) || (n.action.who === 'caitlyn' && s.pendingCaitlynDate) || (n.action.who === 'leon' && s.pendingLeonDate))) {
          const dCls = n.action.who === 'caitlyn' ? 'btn-sapphire' : (n.action.who === 'leon' ? 'btn-leon' : 'btn-rose');
          btnHtml = `<button class="btn ${dCls} btn-sm drawer-accept-date" data-who="${n.action.who}" data-loc="${n.action.locationId}" style="margin-top:8px;">${escapeHtml(n.action.label)}</button>`;
        } else if (n.action && n.action.type === 'open_proposal' && s.pendingProposal && s.pendingProposal[n.action.who]) {
          const pCls = n.action.who === 'caitlyn' ? 'btn-sapphire' : (n.action.who === 'leon' ? 'btn-leon' : 'btn-rose');
          btnHtml = `<button class="btn ${pCls} btn-sm drawer-open-proposal" data-who="${n.action.who}" style="margin-top:8px;">${escapeHtml(n.action.label || '💍 Otwórz wyznanie')}</button>`;
        } else if (n.action && n.action.type === 'accept_blind_date' && s.pendingBlindDate) {
          btnHtml = `<button class="btn btn-rose btn-sm drawer-accept-blind" style="margin-top:8px;">${escapeHtml(n.action.label || '🎭 Idź na spotkanie')}</button>`;
        } else if (n.action && n.action.type === 'open_vip_event' && s.pendingVipEvent) {
          btnHtml = `<button class="btn btn-gold btn-sm drawer-open-vip-ev" style="margin-top:8px;">${escapeHtml(n.action.label || '💍 Wydarzenie VIP')}</button>`;
        } else if (n.action && n.action.type === 'open_popularity_event' && s.pendingPopularityEvent) {
          btnHtml = `<button class="btn btn-rose btn-sm drawer-open-pop-ev" style="margin-top:8px;">${escapeHtml(n.action.label || '🌟 Event Popularności')}</button>`;
        } else if (n.action && n.action.type === 'open_joe_event' && (s.joe100EventPending || (s.joeObsession || 0) >= 100)) {
          btnHtml = `<button class="btn btn-danger btn-sm drawer-joe-100" style="margin-top:8px;">${escapeHtml(n.action.label || '📖 Wejdź do Księgarni')}</button>`;
        } else if (n.action && n.action.type === 'accept_task') {
          const ref = n.action.kind === 'mommy_regular' ? s.activeMommyTask : (n.action.kind === 'mommy_story' ? s.activeMommyStory : (n.action.kind === 'leon' ? s.activeLeonTask : (n.action.kind === 'violet' ? s.activeVioletTask : (n.action.kind === 'vip_special' ? s.activeVipQuest : (n.action.kind === 'favorite_quest' ? s.activeFavoriteQuest : s.activeCaitlynTask)))));
          if (ref && !ref.accepted) {
            const cls = n.action.kind === 'caitlyn' ? 'btn-sapphire' : (n.action.kind === 'leon' ? 'btn-leon' : (n.action.kind === 'violet' ? 'btn-violet' : ((n.action.kind === 'mommy_story' || n.action.kind === 'vip_special' || n.action.kind === 'favorite_quest') ? 'btn-gold' : 'btn-rose')));
            btnHtml = `<button class="btn ${cls} btn-sm drawer-accept-task" data-kind="${n.action.kind}" style="margin-top:8px;">${escapeHtml(n.action.label || '✅ Akceptuj zadanie')}</button>`;
          }
        } else if (n.action && n.action.type === 'goto_tab') {
          const cls = n.action.tab === 'gertruda' ? 'btn-danger' : (n.action.tab === 'violet' ? 'btn-violet' : (n.action.tab === 'joe' ? 'btn-joe' : (n.action.tab === 'caitlyn' ? 'btn-sapphire' : (n.action.tab === 'leon' ? 'btn-leon' : (n.action.tab === 'mommy' ? 'btn-rose' : 'btn-gold')))));
          btnHtml = `<button class="btn ${cls} btn-sm drawer-goto-tab" data-tab="${n.action.tab}" style="margin-top:8px;">${escapeHtml(n.action.label || 'Otwórz')}</button>`;
        } else if (n.action && n.action.type === 'open_phone') {
          btnHtml = `<button class="btn btn-gold btn-sm drawer-open-phone" data-subtab="${n.action.subtab || 'messages'}" style="margin-top:8px;">${escapeHtml(n.action.label || '📱 Otwórz Telefon')}</button>`;
        }
        return `
          <div class="toast ${n.type}" style="animation:none;width:100%;">
            <div style="display:flex;justify-content:space-between;gap:8px;">
              <div class="toast-title">${escapeHtml(n.title)}</div>
              <span class="small-note">${n.time}</span>
            </div>
            <div class="toast-body">${escapeHtml(n.body)}</div>
            ${btnHtml}
          </div>`;
      }).join('');
    dList.querySelectorAll('.drawer-accept-date').forEach(b => {
      b.onclick = () => {
        document.getElementById('notif-drawer').classList.add('hidden');
        openDateModal(b.dataset.who, b.dataset.loc);
      };
    });
    dList.querySelectorAll('.drawer-open-proposal').forEach(b => {
      b.onclick = () => {
        document.getElementById('notif-drawer').classList.add('hidden');
        openProposalModal(b.dataset.who);
      };
    });
    dList.querySelectorAll('.drawer-accept-blind').forEach(b => {
      b.onclick = () => {
        document.getElementById('notif-drawer').classList.add('hidden');
        openBlindDateModal();
      };
    });
    dList.querySelectorAll('.drawer-open-vip-ev').forEach(b => {
      b.onclick = () => {
        document.getElementById('notif-drawer').classList.add('hidden');
        openVipEventModal();
      };
    });
    dList.querySelectorAll('.drawer-open-pop-ev').forEach(b => {
      b.onclick = () => {
        document.getElementById('notif-drawer').classList.add('hidden');
        openPopularityEventModal();
      };
    });
    dList.querySelectorAll('.drawer-joe-100').forEach(b => {
      b.onclick = () => {
        document.getElementById('notif-drawer').classList.add('hidden');
        openJoe100EventModal();
      };
    });
    dList.querySelectorAll('.drawer-accept-task').forEach(b => {
      b.onclick = () => {
        document.getElementById('notif-drawer').classList.add('hidden');
        E.acceptTask(b.dataset.kind);
        if (Sfx) Sfx.playEquip();
        renderAll();
      };
    });
    dList.querySelectorAll('.drawer-goto-tab').forEach(b => {
      b.onclick = () => {
        document.getElementById('notif-drawer').classList.add('hidden');
        switchTab(b.dataset.tab);
      };
    });
    dList.querySelectorAll('.drawer-open-phone').forEach(b => {
      b.onclick = () => {
        document.getElementById('notif-drawer').classList.add('hidden');
        openPhoneDrawer(b.dataset.subtab || 'messages');
      };
    });
  }

  // -------------------- PERSISTENT FLOATING BLIND DATE CARD (BOTTOM-RIGHT — NIE ZNIKA DO INTERAKCJI!) --------------------
  let lastFloatingBlindKey = null;
  function renderFloatingBlindDate() {
    const box = document.getElementById('blind-date-floating');
    if (!box) return;
    const s = E.getState();
    const pbd = s.pendingBlindDate;
    if (!pbd) {
      box.classList.add('hidden');
      lastFloatingBlindKey = null;
      return;
    }
    const key = `${pbd.id}_${pbd.appearedAt || 0}`;
    if (lastFloatingBlindKey === key && !box.classList.contains('hidden')) return;
    lastFloatingBlindKey = key;
    const bd = (World.BLIND_DATES || []).find(b => b.id === pbd.id);
    if (!bd) {
      box.classList.add('hidden');
      return;
    }
    box.innerHTML = `
      <div class="blind-date-floating-head">
        <strong style="color:var(--gold-light);font-size:0.94rem;">🎭 Tajne Spotkanie w Ciemno!</strong>
        <span class="blind-date-floating-badge">Anonimowe</span>
      </div>
      <div class="blind-date-floating-body">
        <strong>${escapeHtml(bd.inviteTitle)}</strong><br/>
        📍 ${escapeHtml(bd.location)} — nikt nie wie, kto Cię zaprasza! To powiadomienie pozostanie tutaj, dopóki nie zdecydujesz.
      </div>
      <div class="blind-date-floating-actions">
        <button class="btn btn-rose btn-sm" id="btn-float-blind-go" style="flex:1;">🎭 Idź na spotkanie</button>
        <button class="btn btn-ghost btn-sm" id="btn-float-blind-no">Odrzuć</button>
      </div>
    `;
    box.classList.remove('hidden');
    const goBtn = document.getElementById('btn-float-blind-go');
    if (goBtn) goBtn.onclick = () => openBlindDateModal();
    const noBtn = document.getElementById('btn-float-blind-no');
    if (noBtn) noBtn.onclick = () => { E.declineBlindDate(); renderAll(); };
  }

  // -------------------- SMARTPHONE DRAWER (WIADOMOŚCI & PLOTKARA PAŁACOWA) --------------------
  function openPhoneDrawer(subtab = null) {
    const drawer = document.getElementById('phone-drawer');
    if (!drawer) return;
    if (subtab) activePhoneTab = subtab;
    drawer.classList.remove('hidden');
    E.markPhoneRead();
    renderPhoneDrawer();
  }

  function renderPhoneDrawer() {
    const drawer = document.getElementById('phone-drawer');
    const body = document.getElementById('phone-body');
    if (!drawer || !body || drawer.classList.contains('hidden')) return;
    const clockEl = document.getElementById('phone-clock');
    if (clockEl) clockEl.textContent = new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });

    drawer.querySelectorAll('.phone-tab').forEach(b => {
      b.classList.toggle('active', b.dataset.ptab === activePhoneTab);
    });

    const s = E.getState();
    if (activePhoneTab === 'messages') {
      const msgs = s.phoneMessages || [];
      if (msgs.length === 0) {
        body.innerHTML = `<div class="phone-empty">💬 Brak wiadomości — wkrótce ktoś z pałacu do Ciebie napisze!</div>`;
        return;
      }
      body.innerHTML = `
        <div class="phone-feed">
          ${msgs.map(m => {
            const isCreepy = Boolean(m.creepy || m.sender === 'unknown');
            const safeReact = (typeof m.reaction === 'string' && m.reaction.trim() && m.reaction.trim() !== 'undefined' && m.reaction.trim() !== 'null')
              ? m.reaction.trim()
              : 'Dziękuję za wiadomość! 💖';
            const entryKey = escapeHtml(m.entryId || m.id || '');
            const hasMultiReplies = Array.isArray(m.replies) && m.replies.length > 0;
            return `
            <div class="sms-card sender-${escapeHtml(m.sender || 'unknown')}${isCreepy ? ' creepy' : ''}">
              <div class="sms-top">
                ${m.avatar
                  ? `<img src="${m.avatar}" alt="${escapeHtml(m.name)}" class="sms-avatar" loading="lazy" decoding="async" />`
                  : `<div class="sms-avatar sms-unknown-avatar">${escapeHtml(m.icon || '👁️')}</div>`}
                <div style="flex:1;min-width:0;">
                  <div class="sms-head">
                    <strong>${escapeHtml(m.name)}${isCreepy ? ' <span class="creepy-tag">👁️ Niepokojące</span>' : ''}</strong>
                    <span class="small-note">${escapeHtml(m.time || '')}</span>
                  </div>
                  <p class="sms-text">${escapeHtml(m.text)}</p>
                </div>
              </div>
              ${m.replied ? `
                <div class="sms-replied">✓ Ty: ${escapeHtml(safeReact)}</div>
              ` : (hasMultiReplies ? `
                <div class="sms-replies-list">
                  ${m.replies.map((rp, rIdx) => `
                    <button class="btn btn-ghost btn-sm sms-reply-btn${isCreepy ? ' creepy-reply-btn' : ''}" data-entry="${entryKey}" data-ridx="${rIdx}">💬 ${escapeHtml(rp.text)}</button>
                  `).join('')}
                </div>
              ` : `
                <!-- Cichy bonus +3 EXP za odpowiedź bez wyświetlania liczby EXP -->
                <button class="btn btn-ghost btn-sm sms-reply-btn" data-entry="${entryKey}" data-ridx="0">💬 Odpowiedz: ${escapeHtml(safeReact)}</button>
              `)}
            </div>`;
          }).join('')}
        </div>`;
      body.querySelectorAll('.sms-reply-btn').forEach(btn => {
        btn.onclick = () => {
          const rIdx = Number(btn.dataset.ridx || 0);
          E.reactPhoneMessage(btn.dataset.entry, Number.isFinite(rIdx) ? rIdx : 0);
          if (Sfx) Sfx.playEquip();
          renderPhoneDrawer();
        };
      });
    } else {
      const arts = s.gossipArticles || [];
      if (arts.length === 0) {
        body.innerHTML = `<div class="phone-empty">📰 Redakcja Plotkary Pałacowej właśnie zbiera najświeższe sensacje!</div>`;
        return;
      }
      body.innerHTML = `
        <div class="gossip-banner">
          <strong>📰 PLOTKARA PAŁACOWA</strong>
          <span>Najświeższe skandale, sekrety i doniesienia z dworu — na żywo!</span>
        </div>
        <div class="phone-feed">
          ${arts.map(a => `
            <article class="gossip-card">
              <div class="gossip-meta">
                <span class="gossip-tag">${escapeHtml(a.tag)}</span>
                <span class="small-note">${a.time}</span>
              </div>
              <h4 class="gossip-headline">${escapeHtml(a.headline)}</h4>
              <p class="gossip-body">${escapeHtml(a.body)}</p>
              <div class="gossip-hot">🔥 ${escapeHtml(a.hot || 'Gorąca plotka!')}</div>
            </article>`).join('')}
        </div>`;
    }
  }

  function handleCompleteTask(kind) {
    const res = E.completeTask(kind);
    if (!res.ok) E.pushNotification('Nie można oddać zadania', res.msg, 'danger');
    else {
      if (Sfx) Sfx.playWin();
      if (res.epilogue) openStoryEpilogueModal(res.epilogue);
    }
    renderAll();
  }

  // -------------------- TAB 1: WARDROBE (PIONOWE, POGRUPOWANE KATEGORIE!) --------------------
  const WARDROBE_GROUPS = [
    {
      title: '👗 Ubrania',
      ids: ['cale_sukienki', 'gory_sukienek', 'doly_sukienek', 'koszulki', 'kurtki', 'spodnie', 'spodnice', 'bielizna']
    },
    {
      title: '👱‍♀️ Wygląd i Buty',
      ids: ['fryzury', 'buty', 'skrzydla']
    },
    {
      title: '💎 Dodatki i Biżuteria',
      ids: ['dodatki_wlosy', 'okulary', 'naszyjniki', 'kolczyki', 'dodatki_reka']
    },
    {
      title: '✨ Kolekcje Specjalne',
      ids: ['krolewska', 'premium']
    }
  ];

  function patchWardrobeCardsInPlace(panel) {
    const s = E.getState();
    const equippedCatSet = new Set(
      Object.values(s.equipped).map(id => W.ITEM_MAP[id] && W.ITEM_MAP[id].category).filter(Boolean)
    );
    panel.querySelectorAll('.cat-pill').forEach(pill => {
      const cid = pill.dataset.cat;
      pill.classList.toggle('active', activeCategory === cid);
      if (cid === 'premium') {
        const mb = pill.querySelector('.cat-badge-mini');
        if (mb) mb.textContent = s.premiumUnlocked ? '🔓' : '🔒 100💎';
      } else {
        const hasEq = equippedCatSet.has(cid);
        const dot = pill.querySelector('.cat-eq-dot');
        if (hasEq && !dot) {
          const sp = document.createElement('span');
          sp.className = 'cat-eq-dot';
          sp.title = 'Masz założony element z tej kategorii';
          pill.appendChild(sp);
        } else if (!hasEq && dot) {
          dot.remove();
        }
      }
    });
    panel.querySelectorAll('.item-card').forEach(card => {
      const itemId = card.dataset.item;
      const item = W.ITEM_MAP[itemId];
      if (!item) return;
      const isEq = s.equipped[item.slot] === item.id;
      card.classList.toggle('equipped', isEq);
      const eqTag = card.querySelector('.item-equipped-tag');
      if (isEq && !eqTag) {
        const tag = document.createElement('span');
        tag.className = 'item-equipped-tag';
        tag.textContent = 'Założone';
        card.insertBefore(tag, card.firstChild);
      } else if (!isEq && eqTag) {
        eqTag.remove();
      }
      if (item.variants && item.variants.length > 1) {
        const activeVarId = (s.itemVariants && s.itemVariants[item.id]) || 'default';
        if (lastWardrobeVariants[item.id] !== activeVarId) {
          lastWardrobeVariants[item.id] = activeVarId;
          card.querySelectorAll('.variant-dot').forEach(d => {
            d.classList.toggle('active', d.dataset.varId === activeVarId);
          });
          const activeVar = item.variants.find(v => v.id === activeVarId) || item.variants[0];
          const vn = card.querySelector('.variant-active-name');
          if (vn && activeVar) vn.textContent = activeVar.label;
          const tb = card.querySelector('.item-thumb-box');
          const tCv = tb && tb.querySelector('canvas.item-thumb-canvas');
          if (tCv && !tb.dataset.lazyItem && Doll.paintThumbCanvas) {
            Doll.paintThumbCanvas(tCv, item, s.itemVariants);
          }
        }
      }
    });
  }

  function renderWardrobeTab(animate = false) {
    const s = E.getState();
    const catMap = {};
    W.CATEGORIES.forEach(c => { catMap[c.id] = c; });
    const activeCatObj = catMap[activeCategory] || W.CATEGORIES[0];
    const items = W.ITEMS.filter(i => i.category === activeCategory);
    const showPremiumLock = activeCategory === 'premium' && !s.premiumUnlocked;

    const equippedCatSet = new Set(
      Object.values(s.equipped).map(id => W.ITEM_MAP[id] && W.ITEM_MAP[id].category).filter(Boolean)
    );

    const panel = document.getElementById('content-panel');
    const wKey = `${activeCategory}|${s.premiumUnlocked ? 1 : 0}|${s.grandPrizeWon ? 1 : 0}|${s.diamonds >= 100 ? 1 : 0}|${(s.giftedCharacterItems || []).join(',')}`;

    // FAST-PATH 1: ta sama kategoria -> ZERO przebudowy DOM, tylko aktualizacja klas w miejscu!
    if (!animate && lastWardrobeKey === wKey && panel.querySelector('.wardrobe-layout')) {
      patchWardrobeCardsInPlace(panel);
      return;
    }

    if (Doll.cancelPendingThumbs) Doll.cancelPendingThumbs();
    lastWardrobeKey = wKey;
    lastWardrobeVariants = Object.create(null);
    items.forEach(it => {
      if (it.variants && it.variants.length > 1) {
        lastWardrobeVariants[it.id] = (s.itemVariants && s.itemVariants[it.id]) || 'default';
      }
    });

    // FAST-PATH 2: zmiana kategorii wewnątrz Garderoby -> NIE niszczymy .cat-sidebar (zachowujemy pozycję przewijania na telefonie/tablecie!)
    let itemsWrap = panel.querySelector('#wardrobe-items-wrap');
    if (animate || !itemsWrap) {
      panel.innerHTML = `
        <div class="panel-card ${animate ? 'panel-enter' : ''}">
          <div class="panel-header">
            <h2>👗 Garderoba Królewska</h2>
            <span class="small-note">Przymierzaj dowolnie — wymagania questów widzisz cały czas po lewej!</span>
          </div>

          <div class="wardrobe-layout">
            <aside class="cat-sidebar" id="wardrobe-cat-sidebar">
              ${WARDROBE_GROUPS.map(grp => `
                <div class="cat-group">
                  <div class="cat-group-title">${grp.title}</div>
                  <div class="cat-list-vertical">
                    ${grp.ids.map(cid => {
                      const c = catMap[cid];
                      if (!c) return '';
                      const extraCls = cid === 'krolewska' ? 'royal-pill' : (cid === 'premium' ? 'premium-pill' : '');
                      const hasEq = equippedCatSet.has(cid);
                      let rightBadge = '';
                      if (cid === 'premium') {
                        rightBadge = `<span class="cat-badge-mini">${s.premiumUnlocked ? '🔓' : '🔒 100💎'}</span>`;
                      } else if (hasEq) {
                        rightBadge = `<span class="cat-eq-dot" title="Masz założony element z tej kategorii"></span>`;
                      }
                      return `
                        <button class="cat-pill ${extraCls} ${activeCategory === cid ? 'active' : ''}" data-cat="${cid}">
                          <span class="cat-pill-left"><span>${c.icon}</span><span>${escapeHtml(c.name)}</span></span>
                          ${rightBadge}
                        </button>`;
                    }).join('')}
                  </div>
                </div>
              `).join('')}
            </aside>

            <div class="wardrobe-items-wrap" id="wardrobe-items-wrap"></div>
          </div>
        </div>
      `;
      const sidebarEl = document.getElementById('wardrobe-cat-sidebar');
      if (sidebarEl) {
        sidebarEl.onclick = (e) => {
          const pill = e.target.closest('.cat-pill');
          if (!pill || pill.dataset.cat === activeCategory) return;
          activeCategory = pill.dataset.cat;
          renderWardrobeTab(false);
        };
      }
      itemsWrap = document.getElementById('wardrobe-items-wrap');
    } else {
      panel.querySelectorAll('.cat-pill').forEach(pill => {
        const cid = pill.dataset.cat;
        pill.classList.toggle('active', activeCategory === cid);
        if (cid === 'premium') {
          const mb = pill.querySelector('.cat-badge-mini');
          if (mb) mb.textContent = s.premiumUnlocked ? '🔓' : '🔒 100💎';
        }
      });
    }

    const thumbDpr = Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 2);
    const thumbW = Math.round(140 * thumbDpr);
    const thumbH = Math.round(112 * thumbDpr);

    itemsWrap.innerHTML = `
      <div class="wardrobe-cat-heading">
        <h3>${activeCatObj.icon} ${escapeHtml(activeCatObj.name)}</h3>
        <span class="small-note">${items.length} elementów</span>
      </div>

      ${showPremiumLock ? `
        <div class="premium-lock-banner">
          <h3 style="color:#c2f0ff;margin-bottom:6px;">💠 Garderoba Premium jest zablokowana</h3>
          <p class="muted" style="margin-bottom:12px;">Odblokuj dostęp do najbardziej luksusowych sukni, diamentowej biżuterii i imperialnych skrzydeł za 100 diamentów!</p>
          <button class="btn btn-gold" id="btn-unlock-premium" ${s.diamonds < 100 ? 'disabled' : ''}>💎 Odblokuj za 100 diamentów</button>
        </div>
      ` : ''}

      <div class="items-grid" id="wardrobe-items-grid">
        ${items.map((item, idx) => {
          const isEq = s.equipped[item.slot] === item.id;
          const isGiftUnlocked = !item.characterGiftFrom || (E.isCharacterGiftUnlocked && E.isCharacterGiftUnlocked(item.id));
          const isLocked = (item.category === 'premium' && !s.premiumUnlocked) || (item.grandPrize && !s.grandPrizeWon) || !isGiftUnlocked;
          const hasVars = item.variants && item.variants.length > 1;
          const activeVarId = (s.itemVariants && s.itemVariants[item.id]) || 'default';
          const activeVar = hasVars ? item.variants.find(v => v.id === activeVarId) : null;
          const eagerThumb = idx < 8 || typeof IntersectionObserver === 'undefined';
          return `
            <div class="item-card ${isEq ? 'equipped' : ''} ${isLocked ? 'locked' : ''}" data-item="${item.id}">
              ${isEq ? '<span class="item-equipped-tag">Założone</span>' : ''}
              ${hasVars ? '<span class="item-var-badge" title="Dostępne warianty kolorystyczne">🎨 ' + item.variants.length + '</span>' : ''}
              <div class="item-thumb-box"${eagerThumb ? '' : ` data-lazy-item="${item.id}"`}><canvas class="item-thumb-canvas" width="${thumbW}" height="${thumbH}" data-thumb-item="${item.id}"></canvas></div>
              <div class="item-name">${escapeHtml(item.name)}</div>
              ${hasVars ? `
                <div class="variant-dots">
                  ${item.variants.map(v => `
                    <button class="variant-dot ${activeVarId === v.id ? 'active' : ''}"
                            data-var-item="${item.id}" data-var-id="${v.id}"
                            style="background:${v.swatch};"
                            title="Wariant: ${escapeHtml(v.label)}"></button>`).join('')}
                </div>
                <div class="variant-active-name">${escapeHtml(activeVar ? activeVar.label : item.variants[0].label)}</div>` : ''}
              <div class="item-price">
                ${item.characterGiftFrom
                  ? (isGiftUnlocked ? '🎁 Złoty Prezent' : `🔒 ${escapeHtml((E.getCharacterGiftInfo && E.getCharacterGiftInfo(item.characterGiftFrom) ? E.getCharacterGiftInfo(item.characterGiftFrom).hint : item.giftHint) || 'Specjalny złoty prezent')}`)
                  : (item.grandPrize ? (s.grandPrizeWon ? '🏆 Wygrana' : '🎡 Tylko Koło Fortuny') : `${COIN_ICO} ${item.price}${item.diamondPrice ? ` <span class="dia-price-tag">+ 💎 ${item.diamondPrice}</span>` : ''}`)}
              </div>
            </div>`;
        }).join('')}
      </div>
    `;

    const unl = document.getElementById('btn-unlock-premium');
    if (unl) unl.onclick = () => { const r = E.unlockPremiumWardrobe(); if (!r.ok) E.pushNotification('Garderoba Premium', r.msg, 'danger'); renderAll(); };

    // Delegacja kliknięć + natychmiastowe malowanie lalki ORAZ karty w tej samej klatce (< 1 ms!)
    const gridEl = document.getElementById('wardrobe-items-grid');
    if (gridEl) {
      gridEl.onclick = (e) => {
        const dot = e.target.closest('.variant-dot');
        if (dot) {
          e.stopPropagation();
          const r = E.setItemVariant(dot.dataset.varItem, dot.dataset.varId);
          if (!r.ok) {
            E.pushNotification('Wariant ubrania', r.msg, 'info');
          } else {
            paintStageDollNow();
            patchWardrobeCardsInPlace(panel);
            triggerStageSparkleBurst();
            if (Sfx) Sfx.playEquip();
          }
          return;
        }
        const card = e.target.closest('.item-card');
        if (!card) return;
        const res = E.equipItem(card.dataset.item);
        if (!res.ok) {
          E.pushNotification('Garderoba', res.msg, 'info');
        } else {
          paintStageDollNow();
          patchWardrobeCardsInPlace(panel);
          if (res.equipped) {
            triggerStageSparkleBurst();
            if (Sfx) Sfx.playEquip();
          }
        }
      };
    }

    // Malowanie miniatur w budżecie 5.5ms/klatkę (płynne 60 FPS na telefonach, tabletach i desktopie!)
    if (wardrobeThumbObserver) {
      wardrobeThumbObserver.disconnect();
      wardrobeThumbObserver = null;
    }
    const eagerCanvases = itemsWrap.querySelectorAll('.item-thumb-box:not([data-lazy-item]) canvas.item-thumb-canvas');
    if (Doll.paintThumbCanvas) {
      const curVars = s.itemVariants;
      eagerCanvases.forEach(cv => {
        const it = W.ITEM_MAP[cv.dataset.thumbItem];
        if (it) Doll.paintThumbCanvas(cv, it, curVars);
      });
    }
    const lazyBoxes = itemsWrap.querySelectorAll('.item-thumb-box[data-lazy-item]');
    if (lazyBoxes.length && typeof IntersectionObserver !== 'undefined' && Doll.paintThumbCanvas) {
      wardrobeThumbObserver = new IntersectionObserver((entries, obs) => {
        const curVars = E.getState().itemVariants;
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const box = entry.target;
          const id = box.dataset.lazyItem;
          if (!id) { obs.unobserve(box); return; }
          const it = W.ITEM_MAP[id];
          delete box.dataset.lazyItem;
          const cv = box.querySelector('canvas.item-thumb-canvas');
          if (it && cv) Doll.paintThumbCanvas(cv, it, curVars);
          obs.unobserve(box);
        });
      }, { rootMargin: '220px 0px' });
      lazyBoxes.forEach(box => wardrobeThumbObserver.observe(box));
    }
  }

  // -------------------- TAB 2: LOOKBOOK --------------------
  function renderLookbookTab(animate = false) {
    const s = E.getState();
    const lbKey = s.savedOutfits.map(l => l.id).join('|');
    if (!animate && lastLookbookKey === lbKey) return;
    lastLookbookKey = lbKey;
    const panel = document.getElementById('content-panel');
    panel.innerHTML = `
      <div class="panel-card ${animate ? 'panel-enter' : ''}">
        <div class="panel-header">
          <h2>📸 Twój Lookbook</h2>
          <span class="small-note">Twoja kolekcja zapisanych stylizacji</span>
        </div>

        ${s.savedOutfits.length === 0 ? `
          <div class="task-card" style="text-align:center;padding:34px 16px;">
            <div style="font-size:2.4rem;margin-bottom:8px;">👗✨</div>
            <h3 style="color:var(--gold-light);margin-bottom:6px;">Lookbook jest jeszcze pusty</h3>
            <p class="muted">Stwórz wymarzoną stylizację w Garderobie i kliknij „Zapisz strój”, aby uwiecznić ją w Lookbooku!</p>
          </div>
        ` : `
          <div class="lookbook-cards">
            ${s.savedOutfits.map(lk => {
              const bg = World.BACKDROPS.find(b => b.id === lk.backdropId) || World.BACKDROPS[0];
              return `
                <div class="lookbook-card">
                  <div class="lookbook-preview" style="background-image:url('${bg.img}');">
                    ${Doll.renderFullDollSvg(lk.items, lk.variants, true)}
                  </div>
                  <div class="lookbook-info">
                    <div>
                      <strong style="color:var(--gold-light);display:block;">${escapeHtml(lk.name)}</strong>
                      <div class="small-note" style="display:flex;align-items:center;gap:4px;margin-top:3px;">${COIN_ICO} ${lk.cost} monet • ${lk.date}</div>
                    </div>
                    <div style="display:flex;gap:6px;">
                      <button class="btn btn-gold btn-sm load-look-btn" data-look="${lk.id}" style="flex:1;">👗 Przymierz</button>
                      <button class="btn btn-ghost btn-sm del-look-btn" data-look="${lk.id}" title="Usuń">🗑️</button>
                    </div>
                  </div>
                </div>`;
            }).join('')}
            ${s.instagramPosts.length > igVisibleLimit ? `
              <div style="text-align:center;margin-top:8px;">
                <button class="btn btn-ghost btn-sm" id="btn-ig-load-more">📜 Pokaż starsze posty (pozostało ${s.instagramPosts.length - igVisibleLimit})</button>
              </div>` : ''}
          </div>
        `}
      </div>
    `;

    const loadMoreBtn = document.getElementById('btn-ig-load-more');
    if (loadMoreBtn) loadMoreBtn.onclick = () => { igVisibleLimit += 6; renderInstagramTab(false); };

    panel.querySelectorAll('.load-look-btn').forEach(btn => {
      btn.onclick = () => {
        const res = E.loadSavedOutfit ? E.loadSavedOutfit(btn.dataset.look) : { ok: false };
        if (!res.ok) return;
        triggerStageSparkleBurst();
        if (Sfx) Sfx.playEquip();
        renderAll();
      };
    });
    panel.querySelectorAll('.del-look-btn').forEach(btn => {
      btn.onclick = () => { E.deleteSavedOutfit(btn.dataset.look); renderLookbookTab(false); };
    });
  }

  // -------------------- TAB 3: INSTAGRAM (EDYCJA PROFILU, POSTY, SERDUSZKA, KOMENTARZE POSTACI!) --------------------
  function renderInstagramTab(animate = false) {
    const s = E.getState();
    const uname = (s.igProfile && s.igProfile.username) || 'blond_ksiezniczka';
    const popEvDef = s.pendingPopularityEvent ? (World.POPULARITY_EVENTS || []).find(e => e.id === s.pendingPopularityEvent.id) : null;
    const igKey = `${uname}|${s.igProfile && s.igProfile.avatarType}|${s.igProfile && s.igProfile.avatarPreset}|${s.igFollowers}|${s.igPopularity}|${popEvDef ? popEvDef.id : ''}|${igReactToCaption}|${igVisibleLimit}|${s.instagramPosts.map(p => `${p.id}:${p.comments.map(c => (c.likedByPlayer ? 1 : 0) + (c.repliedText ? 2 : 0)).join('')}`).join(',')}`;
    if (!animate && lastInstagramKey === igKey) return;
    lastInstagramKey = igKey;
    const panel = document.getElementById('content-panel');
    panel.innerHTML = `
      <div class="panel-card ${animate ? 'panel-enter' : ''}">
        <div class="panel-header">
          <h2>📱 Instagram</h2>
          <span class="small-note">Wrzucaj stylizacje, personalizuj profil i zdobywaj reputację za interakcje z komentarzami!</span>
        </div>

        <!-- PROFILE HEADER BAR (EDYCJA NICKU, PROFILOWEGO, POPULARNOŚĆ I OBSERWUJĄCY!) -->
        <div class="ig-profile-bar">
          <div style="display:flex;align-items:center;gap:12px;">
            ${renderIgUserAvatarHtml(s, 52)}
            <div>
              <strong style="font-size:0.98rem;color:var(--gold-light);display:block;">@${escapeHtml(uname)}</strong>
              <div class="ig-stats-row">
                <span class="ig-stat-pill">📸 Posty: <strong>${s.instagramPosts.length}</strong></span>
                <span class="ig-stat-pill">👥 Obserwujący: <strong>${(s.igFollowers || 120).toLocaleString('pl-PL')}</strong></span>
                <span class="ig-stat-pill">🌟 Popularność: <strong>${s.igPopularity || 0}</strong></span>
              </div>
            </div>
          </div>
          <button class="btn btn-gold btn-sm" id="btn-edit-ig-profile">✏️ Edytuj profil</button>
        </div>

        ${popEvDef ? `
          <div class="task-card" style="border-color:var(--rose);background:linear-gradient(135deg,rgba(255,112,184,0.16),rgba(230,184,92,0.12));margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
            <div>
              <div class="small-note" style="color:var(--gold-light);">${escapeHtml(popEvDef.badge)} • Event Popularności!</div>
              <strong style="font-size:0.96rem;color:#fff;">🌟 ${escapeHtml(popEvDef.title)}</strong>
              <div class="small-note" style="margin-top:2px;">Twoja popularność przyciągnęła wyjątkową propozycję medialną!</div>
            </div>
            <button class="btn btn-rose btn-sm" id="btn-open-pop-event">🌟 Otwórz Event</button>
          </div>
        ` : ''}

        <!-- COMPOSER -->
        <div class="ig-composer" style="flex-direction:column;gap:8px;">
          <div style="display:flex;gap:8px;width:100%;flex-wrap:wrap;">
            <input id="ig-caption-input" type="text" placeholder="Napisz opis do swojej aktualnej stylizacji (postacie na niego odpowiedzą!)..." style="flex:1;min-width:200px;padding:10px 13px;border-radius:11px;border:1px solid var(--border-gold);background:rgba(255,255,255,0.07);color:#fff;font-size:0.88rem;font-family:inherit;" />
            <button class="btn btn-rose" id="btn-ig-publish">📸 Opublikuj stylizację</button>
          </div>
          <label class="ig-caption-toggle">
            <input type="checkbox" id="ig-react-caption" ${igReactToCaption ? 'checked' : ''} />
            <span>💬 Postacie odpowiadają w komentarzach na opis mojego posta</span>
          </label>
        </div>

        <!-- FEED -->
        ${s.instagramPosts.length === 0 ? `
          <div class="task-card" style="text-align:center;padding:34px 16px;">
            <div style="font-size:2.4rem;margin-bottom:8px;">📱💖</div>
            <h3 style="color:var(--gold-light);margin-bottom:6px;">Twój profil czeka na pierwsze zdjęcie!</h3>
            <p class="muted">Ubierz lalkę, wybierz tło, dodaj opis i opublikuj post — Mamusia, Caitlyn, Gertruda i Joe natychmiast zostawią komentarze!</p>
          </div>
        ` : `
          <div class="ig-feed">
            ${s.instagramPosts.slice(0, igVisibleLimit).map(post => {
              const bg = World.BACKDROPS.find(b => b.id === post.backdropId) || World.BACKDROPS[0];
              const pet = post.petId ? World.PETS.find(p => p.id === post.petId) : null;
              return `
                <article class="ig-post">
                  <div class="ig-post-header">
                    <div style="display:flex;align-items:center;gap:9px;">
                      ${renderIgUserAvatarHtml(s, 34)}
                      <div>
                        <strong style="font-size:0.9rem;">@${escapeHtml(uname)}</strong>
                        <div class="small-note">${escapeHtml(bg.name)} • ${post.time}</div>
                      </div>
                    </div>
                    <button class="btn btn-ghost btn-sm ig-del-post" data-post="${post.id}" title="Usuń post">🗑️</button>
                  </div>

                  <div class="ig-post-photo" style="background-image:url('${bg.img}');">
                    ${Doll.renderFullDollSvg(post.items, post.variants, true)}
                    ${pet ? `<img src="${pet.img}" alt="${escapeHtml(pet.name)}" class="ig-post-pet" loading="lazy" decoding="async" />` : ''}
                  </div>

                  <div class="ig-post-body">
                    <div class="ig-likes-bar">
                      <span>❤️ <strong>${post.likes}</strong> polubień</span>
                      <span class="small-note">Lubią to: <strong>${escapeHtml(post.likedByChars.join(', '))}</strong> i fani</span>
                    </div>
                    <p style="font-size:0.88rem;line-height:1.4;"><strong>@${escapeHtml(uname)}</strong> ${escapeHtml(post.caption)}</p>

                    <div class="ig-comments">
                      ${post.comments.map(cm => {
                        const isCreepyCm = Boolean(cm.isCreepy || cm.author === 'creepy_npc');
                        const authorColor = cm.author === 'caitlyn' ? '#99ccff'
                          : (cm.author === 'leon' ? '#b8dafc'
                          : (cm.author === 'npc' ? '#ffd98a'
                          : (cm.author === 'creepy_npc' ? '#ff6b8b'
                          : (cm.author === 'gertruda' ? '#ff8fa3'
                          : (cm.author === 'joe' ? '#a6e3c8'
                          : (cm.author === 'violet' ? '#ff70c8' : 'var(--rose)'))))));
                        return `
                        <div class="ig-comment${isCreepyCm ? ' creepy' : ''}">
                          <div class="ig-comment-top">
                            ${cm.isNpc
                              ? `<div class="ig-npc-avatar${isCreepyCm ? ' creepy' : ''}">${escapeHtml(cm.icon || '✨')}</div>`
                              : `<img src="${cm.avatar}" alt="${escapeHtml(cm.name)}" class="ig-avatar" loading="lazy" decoding="async" />`}
                            <div style="flex:1;">
                              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                                <strong style="font-size:0.84rem;color:${authorColor};">${escapeHtml(cm.name)}${isCreepyCm ? ' <span class="creepy-tag">👁️ Niepokojące</span>' : ''}</strong>
                                <button class="btn btn-sm ${cm.likedByPlayer ? 'btn-rose' : 'btn-ghost'} ig-like-cm" data-post="${post.id}" data-cm="${cm.id}" ${cm.likedByPlayer ? 'disabled' : ''}>
                                  ${cm.likedByPlayer ? '❤️ Polubiono' : '🤍 Polub'}
                                </button>
                              </div>
                              <p style="font-size:0.83rem;color:var(--text-main);margin-top:3px;line-height:1.38;">${escapeHtml(cm.text)}</p>

                              ${cm.repliedText ? `
                                <div class="ig-player-reply"><strong>Twoja odpowiedź:</strong> ${escapeHtml(cm.repliedText)}</div>
                              ` : (cm.replies && cm.replies.length > 0 ? `
                                <div class="ig-reply-box">
                                  <span class="small-note">${isCreepyCm ? 'Jak reagujesz na ten niepokojący komentarz?' : 'Odpowiedz na komentarz:'}</span>
                                  ${cm.replies.map((rp, rIdx) => `
                                    <button class="dialogue-opt ig-reply-btn" data-post="${post.id}" data-cm="${cm.id}" data-ridx="${rIdx}" style="padding:7px 10px;font-size:0.8rem;">
                                      💬 ${escapeHtml(rp.text)}
                                    </button>`).join('')}
                                </div>
                              ` : '')}
                            </div>
                          </div>
                        </div>`;
                      }).join('')}
                    </div>
                  </div>
                </article>`;
            }).join('')}
            ${s.instagramPosts.length > igVisibleLimit ? `
              <div style="text-align:center;margin-top:8px;">
                <button class="btn btn-ghost btn-sm" id="btn-ig-load-more">📜 Pokaż starsze posty (pozostało ${s.instagramPosts.length - igVisibleLimit})</button>
              </div>` : ''}
          </div>
        `}
      </div>
    `;

    const loadMoreBtn = document.getElementById('btn-ig-load-more');
    if (loadMoreBtn) loadMoreBtn.onclick = () => { igVisibleLimit += 6; renderInstagramTab(false); };

    const openPopBtn = document.getElementById('btn-open-pop-event');
    if (openPopBtn) openPopBtn.onclick = openPopularityEventModal;
    const editProfBtn = document.getElementById('btn-edit-ig-profile');
    if (editProfBtn) editProfBtn.onclick = openIgProfileModal;
    const reactCb = document.getElementById('ig-react-caption');
    if (reactCb) reactCb.onchange = () => { igReactToCaption = Boolean(reactCb.checked); };
    document.getElementById('btn-ig-publish').onclick = () => {
      const inp = document.getElementById('ig-caption-input');
      const r = E.publishInstagramPost(inp ? inp.value : '', igReactToCaption);
      if (!r.ok) E.pushNotification('Instagram', r.msg, 'danger');
      renderAll();
    };
    panel.querySelectorAll('.ig-del-post').forEach(b => {
      b.onclick = () => { E.deleteInstagramPost(b.dataset.post); renderInstagramTab(false); };
    });
    panel.querySelectorAll('.ig-like-cm').forEach(b => {
      b.onclick = () => { E.likeInstagramComment(b.dataset.post, b.dataset.cm); renderAll(); };
    });
    panel.querySelectorAll('.ig-reply-btn').forEach(b => {
      b.onclick = () => { E.replyInstagramComment(b.dataset.post, b.dataset.cm, Number(b.dataset.ridx)); renderAll(); };
    });
  }

  // -------------------- POMOCNIK: PASEK ETAPÓW ZWIĄZKU (0 -> 100 -> 150 -> 250 + CHŁÓD < 0) --------------------
  function renderRelationshipRoadmap(who, rep) {
    const st = E.getRelationshipStage(who);
    const isCold = E.isCharacterCold(who);
    const isCait = who === 'caitlyn';
    const isLeon = who === 'leon';
    const roadCls = isCait ? 'caitlyn-rel' : (isLeon ? 'leon-rel' : '');
    const fillCls = isCait ? 'caitlyn-fill' : (isLeon ? 'leon-fill' : '');
    const headCol = isCait ? '#b0d8ff' : (isLeon ? '#cce4ff' : '#ffd0e6');

    if (isCold) {
      const recPct = Math.max(0, Math.min(100, ((100 + rep) / 100) * 100));
      return `
        <div class="rel-roadmap ${roadCls}">
          <div class="rel-head">
            <strong style="color:#a8d4ff;">❄️ Chłodny Dystans — Odbudowa Zaufania</strong>
            <span class="small-note">${rep} / 0 rep</span>
          </div>
          <div class="rel-bar-track"><div class="rel-bar-fill leon-fill" style="width:${recPct.toFixed(1)}%;"></div></div>
          <div class="small-note" style="margin-top:6px;color:#cde4ff;">Po odrzuceniu wyznania relacja jest zamrożona. Dopóki nie wyjdziesz na <strong>0 reputacji</strong>, wszystkie akcje dają tylko bardzo małe przyrosty! Zaczepiaj i przepraszaj, aby roztopić lód.</div>
        </div>`;
    }

    const pct = Math.max(0, Math.min(100, (rep / 250) * 100));
    const isVip = E.isVipUnlocked(who);
    const steps = [
      { min: 0, label: '0 • Start', desc: 'Poznanie', ok: rep >= 0 },
      { min: 100, label: '100 • Randki', desc: '1. Randka', ok: rep >= 100 },
      { min: 150, label: '150 • Bliskość', desc: who === 'mommy' ? 'Fabularne' : 'Flirt & więź', ok: rep >= 150 },
      { min: 250, label: '250 • Para', desc: isVip ? 'Pełnia VIP' : 'Wyznanie', ok: isVip }
    ];
    return `
      <div class="rel-roadmap ${roadCls}">
        <div class="rel-head">
          <strong style="color:${headCol};">${st.icon} Etap ${st.stage}/4: ${escapeHtml(st.name)}</strong>
          <span class="small-note">${rep} / 250 rep</span>
        </div>
        <div class="rel-bar-track"><div class="rel-bar-fill ${fillCls}" style="width:${pct.toFixed(1)}%;"></div></div>
        <div class="rel-milestones">
          ${steps.map(ms => `
            <div class="rel-step ${ms.ok ? 'reached' : ''}">
              <span>${ms.label}</span>
              <small>${ms.desc}</small>
            </div>`).join('')}
        </div>
        <div class="small-note" style="margin-top:6px;">${escapeHtml(st.desc)}</div>
      </div>`;
  }

  // -------------------- POMOCNIK: BANER PRIORYTETU SERCA, ZAZDROŚĆ, EKSKLUZYWNE PRZYWILEJE FAWORYTA & ROZSTANIE! --------------------
  function renderPriorityBanner(who, rep) {
    const s = E.getState();
    const now = E.getNow();
    const prio = E.getPriorityChar();
    const isMe = prio === who;
    const isAbandoned = Boolean(s.favoriteAbandoned && s.favoriteAbandoned[who]);
    const otherVip = E.hasOtherVipPartner(who);
    const jeal = E.getJealousyLevelFor ? E.getJealousyLevelFor(who) : { level: 0 };
    const prioLabel = prio === 'caitlyn' ? 'Caitlyn' : (prio === 'leon' ? 'Leona' : 'Mamusię');
    const otherVipLabel = otherVip === 'caitlyn' ? 'Caitlyn' : (otherVip === 'leon' ? 'Leonem' : 'Mamusią');

    let jealousyHtml = '';
    if (otherVip) {
      if (who === 'mommy') {
        jealousyHtml = `
          <div class="cold-banner" style="border-color:rgba(255,95,135,0.65);background:rgba(120,18,48,0.34);">
            🔥❄️ <strong>Mamusia jest głęboko zraniona i zazdrosna o Twój oficjalny związek z ${otherVipLabel}!</strong>
            Bardzo jej się to nie spodobało — jej zazdrość eskaluje (<strong>${escapeHtml(jeal.label)}</strong>: <strong>10% szans</strong>, że dowie się o mniej ważnych interakcjach z rywalem, takich jak róża, flirciarska odpowiedź w dialogu czy randka — dopiero wtedy tracisz <strong>-${jeal.repPenaltyPerAction} rep</strong>; wpadki bolą x${jeal.catchMult.toFixed(2)} bardziej!).
          </div>`;
      } else {
        const nm = who === 'caitlyn' ? 'Caitlyn' : 'Leon';
        jealousyHtml = `
          <div class="cold-banner" style="border-color:rgba(255,155,110,0.55);background:rgba(95,38,52,0.30);">
            🔥💔 <strong>${nm}: ${escapeHtml(jeal.label)}!</strong> Widzi Twój oficjalny związek z ${otherVipLabel} — ma <strong>10% szans</strong>, że dowie się o mniej ważnych interakcjach z rywalem (róża, flirciarska odpowiedź, randka) i dopiero wtedy zabierze <strong>-${jeal.repPenaltyPerAction} rep</strong>, a wpadki bolą <strong>x${jeal.catchMult.toFixed(2)}</strong> bardziej!
          </div>`;
      }
    } else if (jeal.level >= 1 && jeal.rival) {
      const nm = who === 'caitlyn' ? 'Caitlyn' : (who === 'leon' ? 'Leon' : 'Mamusia');
      jealousyHtml = `
        <div class="cold-banner" style="border-color:rgba(255,175,115,0.45);background:rgba(82,34,48,0.24);">
          🔥 <strong>${nm} — ${escapeHtml(jeal.label)}</strong> (z powodu Twojej bliskiej relacji z ${escapeHtml(jeal.rivalName)}):
          ma <strong>10% szans</strong>, że dowie się o mniej ważnych interakcjach z rywalem (róża, flirciarska odpowiedź w dialogu, randka) i dopiero wtedy stracisz tu <strong>-${jeal.repPenaltyPerAction} rep</strong>${jeal.level >= 2 ? ' (dodatkowo odblokowuje zazdrosne dialogi!)' : '.'}
        </div>`;
    }

    // Ekskluzywna sekcja dostępna WYŁĄCZNIE u aktualnego Faworyta!
    let favSectionHtml = '';
    if (isMe) {
      const favGestLeft = Math.max(0, Math.ceil(((s.timers.favoriteGestureCdUntil || 0) - now) / 1000));
      const nextFavQLeft = Math.max(0, Math.ceil(((s.timers.nextFavoriteQuestAt || now) - now) / 1000));
      const myFavQuest = s.activeFavoriteQuest && s.activeFavoriteQuest.who === who ? s.activeFavoriteQuest : null;
      const cost = E.getOutfitCost();
      const isPaid = E.isCurrentOutfitPaid();
      const needsBuy = cost > 0 && !isPaid;
      const btnCls = who === 'caitlyn' ? 'btn-sapphire' : (who === 'leon' ? 'btn-leon' : 'btn-rose');
      favSectionHtml = `
        <div class="task-card" style="margin:10px 0;border-color:var(--gold);background:linear-gradient(135deg,rgba(110,72,22,0.24),rgba(48,22,68,0.44));">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <strong style="color:var(--gold-light);font-size:0.95rem;">👑 Przywileje Aktywnego Faworyta</strong>
            <button class="btn ${btnCls} btn-sm" id="btn-fav-gesture-${who}" ${favGestLeft > 0 ? 'disabled' : ''}>
              👑 Wyjątkowy gest Faworyta ${favGestLeft > 0 ? `— ${E.formatTime(favGestLeft)}` : ''}
            </button>
          </div>
          <div class="small-note" style="color:#ffedc2;margin-bottom:8px;">
            ✨ Aktywne premie: <strong>+10% reputacji</strong>, <strong>+15% monet i +2 💎 z każdego zadania</strong>, ekskluzywne kwestie dialogowe 👑 oraz poniższe <strong>Zadania Faworyta</strong>!
          </div>
          ${myFavQuest ? (() => {
            const ev = E.evaluateTask(myFavQuest);
            const fqCoins = E.calculateTaskReward(cost, true, who).total + 30;
            const fqDia = ev.def.diamonds || 6;
            const fqTok = ev.def.tokens || 1;
            if (!myFavQuest.accepted) {
              return `
                <div class="task-card" style="margin:6px 0 0;border-style:dashed;border-color:var(--gold);">
                  <div class="task-top">
                    <div>
                      <strong style="color:var(--gold-light);">${escapeHtml(ev.def.title)}</strong>
                      <div class="small-note">📍 ${escapeHtml(ev.def.location)} • +${fqDia} 💎 • +${fqTok} bilet • +10 rep</div>
                    </div>
                    <span class="stage-quest-pending-pill">Tylko dla Faworyta</span>
                  </div>
                  <p class="dialogue-quote" style="font-size:0.86rem;margin:6px 0;">${escapeHtml(ev.def.intro)}</p>
                  <button class="btn btn-gold btn-sm" id="btn-accept-fav-quest">✅ Akceptuj Zadanie Faworyta</button>
                </div>`;
            }
            return `
              <div class="task-card" style="margin:6px 0 0;border-color:var(--gold);">
                <div class="task-top">
                  <div>
                    <strong style="color:var(--gold-light);">${escapeHtml(ev.def.title)}</strong>
                    <div class="small-note">📍 ${escapeHtml(ev.def.location)}</div>
                  </div>
                  <span class="stat-chip">+${fqDia} 💎 • +${fqTok} ${TICKET_ICO}</span>
                </div>
                <ul class="story-req-list">
                  ${ev.checks.map(c => `<li class="story-req-item ${c.met ? 'met' : ''}">${escapeHtml(c.label)}</li>`).join('')}
                </ul>
                <div class="small-note" style="margin-bottom:8px;">Nagroda Faworyta: <strong>+${fqCoins}</strong> ${COIN_ICO}, <strong>+${fqDia} 💎</strong>, <strong>+${fqTok}</strong> ${TICKET_ICO}, <strong>+10 rep</strong></div>
                ${ev.ready && needsBuy ? `<div class="small-note" style="color:#ffd98a;margin-bottom:6px;">🛍️ Kup najpierw strój w panelu po lewej („Kup strój”), zanim oddasz zadanie!</div>` : ''}
                <button class="btn btn-gold btn-sm" id="btn-submit-fav-quest" ${ev.ready && !needsBuy ? '' : 'disabled'}>${ev.ready && needsBuy ? '🔒 Kup strój, aby oddać' : '👑 Oddaj Zadanie Faworyta'}</button>
              </div>`;
          })() : `<div class="small-note">👑 Kolejne Ekskluzywne Zadanie Faworyta pojawi się za: <strong data-live-timer="fav_next_quest">${E.formatTime(nextFavQLeft)}</strong></div>`}
        </div>`;
    }

    let bannerHtml = '';
    if (who === 'mommy') {
      if (isMe) {
        bannerHtml = `
          <div class="priority-banner">
            <div>
              <strong style="color:var(--gold-light);font-size:0.95rem;">👑 Twój Faworyt: Mamusia (+10% rep • +15% monet & +2 💎 z zadań)</strong>
              <div class="small-note" style="color:#ffe8f2;margin-top:2px;">Mamusia promienieje z dumy jako Twój Priorytet #1! Uwaga: zmiana faworyta zrzuci reputację Mamusi aż do etapu Randki (~105 rep)!</div>
            </div>
            <span class="stat-chip" style="border-color:var(--gold);color:var(--gold-light);">👑 Faworyt #1</span>
          </div>`;
      } else {
        bannerHtml = `
          <div class="priority-banner wounded">
            <div>
              <strong style="color:#ffb8d0;font-size:0.95rem;">💔 Faworyzujesz obecnie ${prioLabel} — Mamusia czuje rozczarowanie i zazdrość!</strong>
              <div class="small-note" style="color:#ffdce8;margin-top:2px;">${isAbandoned ? 'Mamusia wciąż przeżywa to, że oddałaś komuś jej miejsce. ' : ''}Jej zadania dają teraz -10% monet, a jej kwestie faworyta są zablokowane. Przywrócenie Mamusi zrzuci reputację ${prioLabel} aż do etapu Randki (~105 rep).</div>
            </div>
            <button class="btn btn-rose btn-sm" id="btn-set-prio-mommy">👑 Przywróć Mamusię</button>
          </div>`;
      }
    } else {
      const whoName = who === 'caitlyn' ? 'Caitlyn' : 'Leon';
      const whoAcc = who === 'caitlyn' ? 'Caitlyn' : 'Leona';
      const btnCls = who === 'caitlyn' ? 'btn-sapphire' : 'btn-leon';
      const prioCls = who === 'caitlyn' ? 'caitlyn-prio' : 'leon-prio';
      if (isMe) {
        bannerHtml = `
          <div class="priority-banner ${prioCls}">
            <div>
              <strong style="color:#fff;font-size:0.95rem;">👑 Twój Faworyt: ${whoName} (+10% rep • +15% monet & +2 💎 z zadań)</strong>
              <div class="small-note" style="color:#d6ecff;margin-top:2px;">${whoName} jest pełen/pełna dumy! Masz odblokowane ekskluzywne kwestie, gest i Zadania Faworyta. Zmiana faworyta zrzuci reputację ${whoAcc} aż do etapu Randki (~105 rep).</div>
            </div>
            <button class="btn btn-ghost btn-sm" id="btn-restore-mommy-prio">💋 Wróć do Mamusi</button>
          </div>`;
      } else if (E.canSetPriorityChar(who).ok) {
        bannerHtml = `
          <div class="priority-banner secondary ${isAbandoned ? 'wounded' : ''}">
            <div>
              <strong style="color:var(--gold-light);font-size:0.92rem;">${isAbandoned ? `💔 ${whoName} czuje smutek po utracie miejsca Faworyta!` : `⭐ Możesz wybrać ${whoAcc} na swojego Faworyta!`}</strong>
              <div class="small-note" style="margin-top:2px;">Odblokuje to ekskluzywne dialogi, gesty, Zadania Faworyta oraz +10% rep, +15% monet i +2 💎 z zadań! (Uwaga: porzucenie ${prioLabel} zrzuci jej/jego reputację aż do etapu Randki!)</div>
            </div>
            <button class="btn ${btnCls} btn-sm" id="btn-set-prio-${who}">👑 Wybierz ${whoAcc}</button>
          </div>`;
      } else {
        bannerHtml = `
          <div class="priority-banner secondary">
            <div>
              <strong style="color:#e5d8f0;font-size:0.9rem;">👑 Obecny Faworyt: ${prio === 'mommy' ? 'Mamusia (Główny Priorytet)' : prioLabel}</strong>
              <div class="small-note" style="margin-top:2px;">Zdobądź <strong>150 reputacji</strong> z ${who === 'caitlyn' ? 'Caitlyn' : 'Leonem'} (obecnie <strong>${rep} / 150</strong>), aby móc wybrać właśnie ${who === 'caitlyn' ? 'ją' : 'jego'} na swojego Faworyta i odblokować specjalne zadania oraz dialogi!</div>
            </div>
          </div>`;
      }
    }
    return bannerHtml + jealousyHtml + favSectionHtml;
  }

  function bindPriorityBannerHandlers(who) {
    const setBtn = document.getElementById(`btn-set-prio-${who}`);
    if (setBtn) setBtn.onclick = () => {
      const r = E.setPriorityChar(who);
      if (!r.ok) E.pushNotification('Priorytet Serca', r.msg, 'info');
      else if (Sfx) Sfx.playWin();
      renderAll();
    };
    const restBtn = document.getElementById('btn-restore-mommy-prio');
    if (restBtn) restBtn.onclick = () => {
      E.setPriorityChar('mommy');
      if (Sfx) Sfx.playEquip();
      renderAll();
    };
    const fgBtn = document.getElementById(`btn-fav-gesture-${who}`);
    if (fgBtn) fgBtn.onclick = () => {
      const r = E.doFavoriteGesture(who);
      if (!r.ok) E.pushNotification('Gest Faworyta', r.msg, 'info');
      else if (Sfx) Sfx.playWin();
      renderAll();
    };
    const accFq = document.getElementById('btn-accept-fav-quest');
    if (accFq) accFq.onclick = () => { E.acceptTask('favorite_quest'); if (Sfx) Sfx.playEquip(); renderAll(); };
    const subFq = document.getElementById('btn-submit-fav-quest');
    if (subFq) subFq.onclick = () => handleCompleteTask('favorite_quest');
  }

  function openBreakupModal(who) {
    const nm = who === 'caitlyn' ? 'Caitlyn' : (who === 'leon' ? 'Leonem' : 'Mamusią');
    openModal(`
      <h2 style="color:#ff8fa3;margin-bottom:8px;">💔 Zakończyć oficjalny związek z ${nm}?</h2>
      <p class="muted" style="line-height:1.55;">
        Zerwanie oficjalnego związku ma taki sam skutek jak odmowa wyznania uczuć:
        reputacja spadnie od razu na <strong>-100</strong>, utracisz dostęp do przywilejów VIP tej osoby, a relacja stanie się chłodna i trudna do odbudowania aż do powrotu na <strong>0 reputacji</strong>.
      </p>
      <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:16px;">
        <button class="btn btn-ghost" id="btn-cancel-breakup">Anuluj</button>
        <button class="btn btn-rose" id="btn-confirm-breakup" style="background:linear-gradient(135deg,#c9184a,#7a0c2e);">💔 Tak, zakończ związek</button>
      </div>
    `);
    const cancelBtn = document.getElementById('btn-cancel-breakup');
    if (cancelBtn) cancelBtn.onclick = closeModal;
    const okBtn = document.getElementById('btn-confirm-breakup');
    if (okBtn) okBtn.onclick = () => {
      E.breakUpWith(who);
      closeModal();
      renderAll();
    };
  }

  // -------------------- POMOCNIK: BANER OFICJALNEJ PROPOZYCJI PARY (PRZY 250 REP) --------------------
  function renderProposalBanner(who) {
    const s = E.getState();
    if (!s.pendingProposal || !s.pendingProposal[who]) return '';
    const nm = who === 'caitlyn' ? 'Caitlyn' : (who === 'leon' ? 'Leon' : 'Mamusia');
    const btnCls = who === 'caitlyn' ? 'btn-sapphire' : (who === 'leon' ? 'btn-leon' : 'btn-rose');
    return `
      <div class="proposal-banner">
        <div>
          <strong style="color:var(--gold-light);font-size:0.98rem;">💍 ${nm} chce zapytać, czy zostaniecie oficjalnie parą!</strong>
          <div class="small-note" style="color:#ffe8f2;margin-top:3px;">Osiągnęłaś 250 reputacji — otwórz wyznanie i zdecyduj o przyszłości Waszego związku!</div>
        </div>
        <button class="btn ${btnCls}" id="btn-open-proposal-${who}">💍 Otwórz wyznanie</button>
      </div>`;
  }

  // -------------------- POMOCNIK: ROZBUDOWANA PEŁNIA UCZUĆ (PO AKCEPTACJI PARY 250+: STOPNIE, CZUŁY GEST, ZADANIA SPECJALNE!) --------------------
  // UWAGA: Tajne Spotkania w Ciemno NIE pojawiają się w żadnej zakładce postaci — są WYŁĄCZNIE w powiadomieniach i Centrum Powiadomień!
  function renderVipRelationshipSection(who, rep) {
    if (!E.isVipUnlocked(who)) return '';
    const s = E.getState();
    const now = E.getNow();
    const isCait = who === 'caitlyn';
    const isLeon = who === 'leon';
    const tier = World.getVipRelationshipTier ? World.getVipRelationshipTier(rep) : null;
    const tiers = World.VIP_RELATIONSHIP_TIERS || [];
    const cdKey = isCait ? 'caitlynVipGestureCdUntil' : (isLeon ? 'leonVipGestureCdUntil' : 'mommyVipGestureCdUntil');
    const gestLeft = Math.max(0, Math.ceil(((s.timers[cdKey] || 0) - now) / 1000));
    const nextVipQLeft = Math.max(0, Math.ceil(((s.timers.nextVipQuestAt || now) - now) / 1000));
    const myVipQuest = s.activeVipQuest && s.activeVipQuest.who === who ? s.activeVipQuest : null;
    const cost = E.getOutfitCost();
    const isPaid = E.isCurrentOutfitPaid();
    const vipCardCls = isCait ? 'caitlyn-vip' : (isLeon ? 'leon-vip' : '');
    const gestBtnCls = isCait ? 'btn-sapphire' : (isLeon ? 'btn-leon' : 'btn-rose');

    return `
      <div class="vip-rel-card ${vipCardCls}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <strong style="color:var(--gold-light);font-size:1rem;">${tier ? `${tier.icon} Związek VIP: ${escapeHtml(tier.title)}` : '💍 Oficjalny Związek VIP'}</strong>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn ${gestBtnCls} btn-sm" id="btn-vip-gesture-${who}" ${gestLeft > 0 ? 'disabled' : ''}>
              💌 Czuły gest związku ${gestLeft > 0 ? `— ${E.formatTime(gestLeft)}` : ''}
            </button>
            <button class="btn btn-ghost btn-sm" id="btn-breakup-${who}" style="border-color:rgba(255,107,138,0.45);color:#ffb3c6;">
              💔 Zakończ związek
            </button>
          </div>
        </div>
        ${tier ? `<div class="small-note" style="color:#ffecc2;margin-bottom:8px;">✨ Przywilej stopnia: ${escapeHtml(tier.perk)}</div>` : ''}
        ${rep < 230 ? `<div class="small-note" style="color:#ffb8c8;margin-bottom:8px;">⚠️ Uwaga: jeśli reputacja spadnie poniżej <strong>200</strong>, oficjalny związek wygaśnie automatycznie (bez spadku poniżej 0).</div>` : ''}

        <div class="vip-tiers-row">
          ${tiers.map(t => `
            <div class="vip-tier-pill ${rep >= t.minRep ? 'reached' : ''}">
              <strong>${t.icon} ${escapeHtml(t.title)}</strong>
              <span>${t.minRep}+ rep</span>
            </div>`).join('')}
        </div>

        <!-- WYDARZENIE SPECJALNE STOPNIA VIP (OFICJALNA PARA / BRATNIE DUSZE / WIECZNA MIŁOŚĆ!) -->
        ${s.pendingVipEvent && s.pendingVipEvent.who === who ? (() => {
          const vipEv = (World.VIP_TIER_EVENTS || []).find(e => e.id === s.pendingVipEvent.id);
          if (!vipEv) return '';
          return `
            <div class="invite-card" style="margin:10px 0;border-color:var(--gold);background:linear-gradient(135deg,rgba(230,184,92,0.22),rgba(196,64,132,0.22));">
              <div>
                <div class="small-note" style="color:var(--gold-light);">✨ WYDARZENIE STOPNIA: ${escapeHtml(vipEv.tierLabel)}</div>
                <strong style="color:#fff;font-size:0.96rem;">💍 ${escapeHtml(vipEv.title)}</strong>
                <div class="small-note">📍 ${escapeHtml(vipEv.location)}</div>
              </div>
              <button class="btn btn-gold btn-sm" id="btn-open-vip-ev-${who}">✨ Rozpocznij Event</button>
            </div>`;
        })() : ''}

        <!-- ZADANIE SPECJALNE PEŁNI UCZUĆ -->
        ${myVipQuest ? (() => {
          const ev = E.evaluateTask(myVipQuest);
          const tierNum = E.getActiveVipTier ? E.getActiveVipTier(who) : 1;
          const tierMult = tierNum >= 3 ? 1.20 : (tierNum >= 2 ? 1.10 : 1.0);
          const vipCoinsPreview = Math.round(E.calculateTaskReward(cost, true).total * tierMult) + 40;
          const vipDiamonds = ev.def.diamonds || 15;
          const vipTokens = ev.def.tokens || 2;
          if (!myVipQuest.accepted) {
            return `
              <div class="task-card story-card" style="margin:10px 0 0;border-style:dashed;">
                <div class="task-top">
                  <div>
                    <strong style="font-size:0.98rem;color:var(--gold-light);">💍 Zadanie Specjalne: ${escapeHtml(ev.def.title)}</strong>
                    <div class="small-note">📍 ${escapeHtml(ev.def.location)} • +${vipDiamonds} 💎 • +${vipTokens} bilety • premia monet +40</div>
                  </div>
                  <span class="stage-quest-pending-pill">Do akceptacji</span>
                </div>
                <p class="dialogue-quote" style="font-size:0.88rem;margin:6px 0;">${escapeHtml(ev.def.intro)}</p>
                <div class="small-note" style="margin-bottom:8px;">🔒 Wymagania dotyczące stroju zostaną ujawnione dopiero po zaakceptowaniu zadania.</div>
                <button class="btn btn-gold btn-sm" id="btn-accept-vip-quest">✅ Akceptuj zadanie</button>
              </div>`;
          }
          const needsBuy = cost > 0 && !isPaid;
          return `
            <div class="task-card story-card" style="margin:10px 0 0;">
              <div class="task-top">
                <div>
                  <strong style="font-size:0.98rem;color:var(--gold-light);">💍 Zadanie Specjalne: ${escapeHtml(ev.def.title)}</strong>
                  <div class="small-note">📍 ${escapeHtml(ev.def.location)}</div>
                </div>
                <span class="stat-chip">+${vipDiamonds} 💎 • +${vipTokens} ${TICKET_ICO}</span>
              </div>
              <p class="dialogue-quote" style="font-size:0.88rem;margin:6px 0;">${escapeHtml(ev.def.intro)}</p>
              <ul class="story-req-list">
                ${ev.checks.map(c => `<li class="story-req-item ${c.met ? 'met' : ''}">${escapeHtml(c.label)}</li>`).join('')}
              </ul>
              <div class="small-note" style="margin-bottom:8px;">Koszt stroju: <strong>${cost}</strong> ${COIN_ICO} → Nagroda VIP: <strong>+${vipCoinsPreview}</strong> ${COIN_ICO}, <strong>+${vipDiamonds} 💎</strong> i <strong>+${vipTokens}</strong> ${TICKET_ICO}</div>
              ${ev.ready && needsBuy ? `<div class="small-note" style="color:#ffd98a;margin-bottom:6px;">🛍️ Kup najpierw strój w panelu po lewej („Kup strój”), zanim oddasz zadanie!</div>` : ''}
              <button class="btn btn-gold btn-sm" id="btn-submit-vip-quest" ${ev.ready && !needsBuy ? '' : 'disabled'}>${ev.ready && needsBuy ? '🔒 Kup strój, aby oddać' : '💍 Oddaj zadanie specjalne'}</button>
            </div>`;
        })() : `
          <div class="small-note" style="margin-top:8px;">💍 ${(E.getActiveVipTier ? E.getActiveVipTier(who) : 1) < 3 ? 'Kolejne unikalne Zadanie Specjalne Pełni Uczuć odblokuje się przy wejściu na wyższy próg relacji VIP.' : 'Ukończyłaś już unikalne Zadanie Specjalne dla obecnego progu relacji VIP!'}</div>
        `}
      </div>`;
  }

  function bindVipRelationshipHandlers(who) {
    bindPriorityBannerHandlers(who);
    const propBtn = document.getElementById(`btn-open-proposal-${who}`);
    if (propBtn) propBtn.onclick = () => openProposalModal(who);
    const breakupBtn = document.getElementById(`btn-breakup-${who}`);
    if (breakupBtn) breakupBtn.onclick = () => openBreakupModal(who);
    const vipEvBtn = document.getElementById(`btn-open-vip-ev-${who}`);
    if (vipEvBtn) vipEvBtn.onclick = () => openVipEventModal();
    const gestBtn = document.getElementById(`btn-vip-gesture-${who}`);
    if (gestBtn) gestBtn.onclick = () => {
      const r = E.doVipIntimateGesture(who);
      if (!r.ok) E.pushNotification('Czuły gest', r.msg, 'info');
      else if (Sfx) Sfx.playWin();
      renderAll();
    };
    const accVq = document.getElementById('btn-accept-vip-quest');
    if (accVq) accVq.onclick = () => { E.acceptTask('vip_special'); if (Sfx) Sfx.playEquip(); renderAll(); };
    const subVq = document.getElementById('btn-submit-vip-quest');
    if (subVq) subVq.onclick = () => handleCompleteTask('vip_special');
  }

  // -------------------- PROACTIVE REACH-OUT PANEL WHEN REP < -50 (ŁATWIEJSZY POWRÓT Z DUŻEGO MINUSU — v2.8.0!) --------------------
  const coldReachoutFeedback = { mommy: null, caitlyn: null, leon: null };

  function renderColdReachoutSection(who, rep) {
    if (rep >= -50) return '';
    const s = E.getState();
    const now = E.getNow();
    const actions = World.COLD_REACHOUT_ACTIONS || [];
    const cds = (s.timers && s.timers.reachoutCds) || {};
    const nm = who === 'caitlyn' ? 'Caitlyn' : (who === 'leon' ? 'Leona' : 'Mamusię');
    const btnCls = who === 'caitlyn' ? 'btn-sapphire' : (who === 'leon' ? 'btn-leon' : 'btn-rose');
    const fb = coldReachoutFeedback[who];
    return `
      <div class="reachout-panel">
        <div class="reachout-head">
          <div>
            <strong style="color:var(--gold-light);font-size:0.96rem;">💔 Zaczep ${nm} i spróbuj się pogodzić (Reputacja &lt; -50)</strong>
            <div class="small-note">Masz obecnie <strong>${rep} rep</strong>. Używaj aktywnych gestów pojednania poniżej — dają <strong>pełny zastrzyk reputacji</strong>, abyś mogła szybciej wygrzebać się z głębokiego minusu!</div>
          </div>
        </div>
        ${fb ? `<div class="reachout-reply">${escapeHtml(fb)}</div>` : ''}
        <div class="reachout-grid">
          ${actions.map(act => {
            const left = Math.max(0, Math.ceil(((cds[`${who}_${act.id}`] || 0) - now) / 1000));
            const cantAfford = act.cost > 0 && s.coins < act.cost;
            return `
              <div class="reachout-card">
                <div>
                  <strong style="font-size:0.86rem;color:#fff;">${act.icon} ${escapeHtml(act.name)}</strong>
                  <div class="small-note" style="margin-top:3px;">${escapeHtml(act.desc)}</div>
                </div>
                <div class="boutique-reward-pill">💖 +${act.rep} Reputacji ${act.cost > 0 ? `• Koszt: ${act.cost} monet` : '• Darmowe'}</div>
                <button class="btn ${btnCls} btn-sm cold-reachout-btn"
                        data-who="${who}" data-act="${act.id}"
                        data-reachout-cd="${who}_${act.id}"
                        ${left > 0 || cantAfford ? 'disabled' : ''}>
                  ${left > 0 ? `⏱ Poczekaj ${E.formatTime(left)}` : (cantAfford ? `🔒 Potrzeba ${act.cost} monet` : `${act.icon} Zaczep (+${act.rep} rep)`)}
                </button>
              </div>`;
          }).join('')}
        </div>
      </div>`;
  }

  function bindColdReachoutButtons(who) {
    document.querySelectorAll(`.cold-reachout-btn[data-who="${who}"]`).forEach(btn => {
      btn.onclick = () => {
        const res = E.doColdReachout(who, btn.dataset.act);
        if (!res.ok) {
          E.pushNotification('Próba pojednania', res.msg, 'danger');
        } else {
          coldReachoutFeedback[who] = res.reply;
          if (Sfx) Sfx.playEquip();
        }
        renderAll();
      };
    });
  }

  // -------------------- TAB 4: SUGAR MOMMY (ETAPY ZWIĄZKU 100/150/250 + PROPOZYCJA PARY + CHŁÓD + PAID GATE!) --------------------
  function renderCharacterGiftBanner(who) {
    if (!E.getCharacterGiftInfo) return '';
    const info = E.getCharacterGiftInfo(who);
    if (!info || !info.item) return '';
    const catObj = W.CATEGORIES.find(c => c.id === info.category);
    const catName = catObj ? catObj.name : 'Garderoba';
    return `
      <div class="task-card" style="margin:10px 0;padding:10px 13px;border-color:${info.unlocked ? 'rgba(245,204,104,0.75)' : 'rgba(230,184,92,0.35)'};background:${info.unlocked ? 'linear-gradient(135deg,rgba(230,184,92,0.18),rgba(255,224,130,0.08))' : 'rgba(255,255,255,0.03)'};display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <div style="min-width:0;flex:1;">
          <div class="small-note" style="color:${info.unlocked ? 'var(--gold-light)' : 'var(--text-muted)'};">
            ${info.unlocked ? '✅ Odblokowano Specjalny Złoty Prezent w Garderobie!' : '🎁 Specjalny Złoty Prezent do odblokowania w Garderobie'}
          </div>
          <strong style="font-size:0.92rem;color:#fff;display:block;margin-top:2px;">${escapeHtml(info.item.name)}</strong>
          <div class="small-note" style="margin-top:2px;">${info.unlocked ? `Kategoria: ${escapeHtml(catName)} • Darmowy prezent za 0 monet` : `🔒 ${escapeHtml(info.hint)}`}</div>
        </div>
        ${info.unlocked
          ? `<button class="btn btn-gold btn-sm btn-goto-char-gift" data-cat="${escapeHtml(info.category)}">👗 Zobacz w Garderobie</button>`
          : `<span class="stat-chip" style="opacity:0.85;">🔒 Zablokowany</span>`}
      </div>`;
  }

  function renderMommyTab(animate = false) {
    const s = E.getState();
    const now = E.getNow();
    const boost = E.getMommyCoinBoostPercent();
    const stage = E.getRelationshipStage('mommy');
    const isCold = E.isCharacterCold('mommy');
    const roseLeft = Math.max(0, Math.ceil((s.timers.roseCooldownUntil - now) / 1000));
    const dlgLeft = Math.max(0, Math.ceil((s.timers.mommyDialogueCdUntil - now) / 1000));
    const nextTaskLeft = Math.max(0, Math.ceil((s.timers.nextMommyTaskAt - now) / 1000));
    const nextStoryLeft = Math.max(0, Math.ceil((s.timers.nextMommyStoryAt - now) / 1000));
    const nextDateLeft = Math.max(0, Math.ceil((s.timers.nextMommyDateAt - now) / 1000));

    const dlg = E.getCurrentDialogue('mommy');
    if (dlgLeft <= 0) {
      mommyReplyFeedback = null;
      mommyDlgWasCooling = false;
    } else {
      mommyDlgWasCooling = true;
    }
    if (dlg && (lastMommyDlgId !== dlg.id || mommyOptOrder.length !== dlg.options.length)) {
      mommyOptOrder = shuffledIndices(dlg.options.length, mommyOptOrder);
      lastMommyDlgId = dlg.id;
    }
    const cost = E.getOutfitCost();
    const isPaid = E.isCurrentOutfitPaid();
    const needsBuy = cost > 0 && !isPaid;
    const regRewardPreview = E.calculateTaskReward(cost, false, 'mommy');
    const storyRewardPreview = E.calculateTaskReward(cost, true, 'mommy');
    const pendingLoc = s.pendingMommyDate ? World.DATE_LOCATIONS.find(l => l.id === s.pendingMommyDate.locationId) : null;
    const vipTierTag = dlg && dlg.vipTier === 3
      ? '👑 Kwestia: Wieczna Miłość'
      : (dlg && dlg.vipTier === 2 ? '💍 Kwestia: Bratnie Dusze' : (dlg && dlg.vipTier === 1 ? '💕 Kwestia: Oficjalna Para' : null));
    const dlgMoodTag = vipTierTag
      || (dlg && dlg.favoriteOnly
        ? '👑 Kwestia wyłącznie dla Faworyta'
        : (dlg && dlg.abandonedOnly ? '💔 Rozczarowanie po zmianie faworyta' : (dlg && dlg.otherCoupleJealous ? '🔥 Zazdrość o Twój oficjalny związek' : null)));
    const dlgTitle = dlgMoodTag
      || (isCold
        ? '❄️ Zaczep Mamusię i spróbuj naprawić relację'
        : (stage.stage === 1 ? '💬 Poznawcza rozmowa z Mamusią' : (stage.stage === 2 ? '✨ Ciepła rozmowa z Mamusią' : (stage.stage === 3 ? '🌹 Namiętna rozmowa z Mamusią' : '🔥 Pikantna rozmowa VIP z Mamusią'))));

    const panel = document.getElementById('content-panel');
    panel.innerHTML = `
      <div class="panel-card ${animate ? 'panel-enter' : ''}">
        <div class="char-hero">
          <img src="assets/char-mommy.jpg" alt="Mamusia" class="char-portrait" />
          <div>
            <h2 style="color:var(--gold-light);">💋 Mamusia</h2>
            <p class="muted">Twoja hojna, wymagająca opiekunka. Buduj z nią reputację krok po kroku — od 100 rep pierwsze randki, od 150 rep Poziom Bliskości i zadania fabularne, a przy 250 rep oficjalne wyznanie uczuć!</p>
            <div class="rep-box">
              <div class="stat-chip">💖 Reputacja: <strong>${s.mommyRep}</strong></div>
              <div class="stat-chip">${isCold ? '❄️ <strong>Chłodny dystans</strong>' : `${stage.icon} <strong>${escapeHtml(stage.name)}</strong>`}</div>
              <div class="stat-chip">📈 Boost monet: <strong>+${boost}%</strong></div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
              <button class="btn btn-rose btn-sm" id="btn-give-rose" ${roseLeft > 0 ? 'disabled' : ''}>
                🌹 Podaruj różę ${roseLeft > 0 ? `— ${E.formatTime(roseLeft)}` : ''}
              </button>
            </div>
          </div>
        </div>

        ${renderCharacterGiftBanner('mommy')}
        ${renderPriorityBanner('mommy', s.mommyRep)}
        ${renderProposalBanner('mommy')}
        ${isCold ? `<div class="cold-banner">❄️ <strong>Mamusia zachowuje chłodny dystans (${s.mommyRep} rep).</strong> Odrzuciłaś jej wyznanie — dopóki nie wrócisz do <strong>0 reputacji</strong>, każda pozytywna akcja przynosi bardzo małe przyrosty. Zaczepiaj ją w rozmowie poniżej i okazuj skruchę, aby roztopić lód!</div>` : ''}
        ${renderColdReachoutSection('mommy', s.mommyRep)}
        ${renderRelationshipRoadmap('mommy', s.mommyRep)}
        ${renderVipRelationshipSection('mommy', s.mommyRep)}

        <!-- AUTO DATE INVITATION BANNER (OD 100 REPUTACJI!) -->
        ${pendingLoc ? `
          <div class="invite-card">
            <div>
              <strong style="color:#fff;font-size:0.96rem;">${pendingLoc.icon} Zaproszenie od Mamusi: ${escapeHtml(pendingLoc.name)}!</strong>
              <div class="small-note" style="color:#ffe2ee;">Mamusia zaprasza Cię na randkę — zdobędziesz wyłącznie reputację!</div>
            </div>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-rose btn-sm" id="btn-accept-mommy-date">💕 Zaakceptuj</button>
              <button class="btn btn-ghost btn-sm" id="btn-decline-mommy-date">Odrzuć</button>
            </div>
          </div>
        ` : (s.mommyRep < 100 ? `
          <div class="small-note" style="margin-bottom:10px;">🔒 Pierwsza randka z Mamusią odblokuje się przy <strong>100 reputacji</strong> — obecnie masz <strong>${s.mommyRep} / 100</strong>.</div>
        ` : `
          <div class="small-note" style="margin-bottom:10px;">💕 Kolejne losowe zaproszenie na randkę od Mamusi nadejdzie za: <strong data-live-timer="mommy_next_date">${E.formatTime(nextDateLeft)}</strong></div>
        `)}

        <!-- DIALOGUE (ROZWIJA SIĘ ETAPAMI 1->4 + CHŁODNE PRZEPROSINY + LIVE TIMER!) -->
        <div class="dialogue-box" style="margin-top:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-wrap:wrap;gap:6px;">
            <strong style="color:${isCold ? '#a8d4ff' : 'var(--rose)'};">${dlgTitle}</strong>
            <span class="small-note" style="display:inline-flex;align-items:center;gap:4px;">${isCold ? '❄️ Powolna odbudowa (+1..+4 rep)' : escapeHtml(stage.rewardLabel)}</span>
          </div>
          ${dlgLeft > 0 ? `
            ${mommyReplyFeedback ? `<div class="alert-inline">${escapeHtml(mommyReplyFeedback)}</div>` : ''}
            <p class="muted">${isCold ? 'Mamusia odwraca wzrok w ciszy... Kolejna szansa na zaczepienie za' : 'Mamusia popija szampana i uśmiecha się tajemniczo... Kolejna wiadomość za'} <strong id="mommy-dlg-cd" data-live-timer="mommy_dlg_cd">${E.formatTime(dlgLeft)}</strong>.</p>
          ` : `
            <p class="dialogue-quote">„${escapeHtml(dlg.line)}”</p>
            <div class="dialogue-options">
              ${mommyOptOrder.map(origIdx => {
                const opt = dlg.options[origIdx];
                return `<button class="dialogue-opt mommy-dlg-opt" data-idx="${origIdx}">${escapeHtml(opt.text)}</button>`;
              }).join('')}
            </div>
          `}
        </div>

        <!-- REGULAR TASK — AKCEPTACJA PRZED STARTEM + WYMÓG KUPIENIA STROJU! -->
        <h3 style="color:var(--gold-light);margin:14px 0 8px;">📋 Zadanie od Mamusi</h3>
        ${s.activeMommyTask ? (() => {
          const ev = E.evaluateTask(s.activeMommyTask);
          if (!s.activeMommyTask.accepted) {
            return `
              <div class="task-card" style="border-style:dashed;">
                <div class="task-top">
                  <div>
                    <strong style="font-size:1rem;color:#fff;">${escapeHtml(ev.def.title)}</strong>
                    <p class="muted" style="margin-top:3px;">${escapeHtml(ev.def.desc)}</p>
                  </div>
                  <span class="stage-quest-pending-pill">Do akceptacji</span>
                </div>
                <div class="small-note" style="margin-bottom:10px;">🔒 Wymagania dotyczące stroju zostaną ujawnione dopiero po kliknięciu „Akceptuj zadanie”.</div>
                <button class="btn btn-rose" id="btn-accept-mommy-task">✅ Akceptuj zadanie</button>
              </div>`;
          }
          const left = Math.max(0, Math.ceil((s.activeMommyTask.expiresAt - now) / 1000));
          return `
            <div class="task-card">
              <div class="task-top">
                <div>
                  <strong style="font-size:1rem;color:#fff;">${escapeHtml(ev.def.title)}</strong>
                  <p class="muted" style="margin-top:3px;">${escapeHtml(ev.def.desc)}</p>
                </div>
                <span class="deadline-pill" data-task-timer="mommy_regular">⏱ ${E.formatTime(left)}</span>
              </div>
              <ul class="story-req-list">
                ${ev.checks.map(c => `<li class="story-req-item ${c.met ? 'met' : ''}">${escapeHtml(c.label)}</li>`).join('')}
              </ul>
              <div class="small-note" style="margin-bottom:10px;display:flex;align-items:center;flex-wrap:wrap;gap:5px;">
                Koszt stroju: <strong>${cost}</strong> ${COIN_ICO} → Nagroda: <strong>+${regRewardPreview.total}</strong> ${COIN_ICO} • +20 EXP • 25% szans na ${TICKET_ICO}
              </div>
              ${ev.ready && needsBuy ? `<div class="small-note" style="color:#ffd98a;margin-bottom:6px;">🛍️ Kup najpierw strój w panelu po lewej („Kup strój”), zanim oddasz zadanie!</div>` : ''}
              <button class="btn btn-rose" id="btn-submit-mommy-task" ${ev.ready && !needsBuy ? '' : 'disabled'}>${ev.ready && needsBuy ? '🔒 Kup strój, aby oddać' : '💋 Oddaj zadanie Mamusi'}</button>
            </div>`;
        })() : `
          <div class="task-card"><p class="muted">Świetna robota! Kolejne zadanie od Mamusi pojawi się za <strong data-live-timer="mommy_next_task">${E.formatTime(nextTaskLeft)}</strong>.</p></div>
        `}

        <!-- STORY QUEST — ODBLOKOWYWANE OD 150 REPUTACJI + WYMAGA AKCEPTACJI + KUPIENIA STROJU! -->
        <h3 style="color:var(--gold-light);margin:14px 0 8px;">✨ Zadanie Fabularne</h3>
        ${s.activeMommyStory ? (() => {
          const ev = E.evaluateTask(s.activeMommyStory);
          if (!s.activeMommyStory.accepted) {
            return `
              <div class="task-card story-card" style="border-style:dashed;">
                <div class="task-top">
                  <div>
                    <strong style="font-size:1.05rem;color:var(--gold-light);">🌟 ${escapeHtml(ev.def.title)}</strong>
                    <div class="small-note">📍 ${escapeHtml(ev.def.location)}</div>
                  </div>
                  <span class="stage-quest-pending-pill">Do akceptacji</span>
                </div>
                <p class="dialogue-quote" style="font-size:0.92rem;margin:8px 0;">${escapeHtml(ev.def.intro)}</p>
                <div class="small-note" style="margin-bottom:10px;">🔒 Wymagania dotyczące stroju zostaną ujawnione dopiero po zaakceptowaniu zadania.</div>
                <button class="btn btn-gold" id="btn-accept-mommy-story">✅ Akceptuj zadanie</button>
              </div>`;
          }
          return `
            <div class="task-card story-card">
              <div class="task-top">
                <div>
                  <strong style="font-size:1.05rem;color:var(--gold-light);">🌟 ${escapeHtml(ev.def.title)}</strong>
                  <div class="small-note">📍 ${escapeHtml(ev.def.location)}</div>
                </div>
                <span class="stat-chip">+50% ${COIN_ICO} • 50% ${TICKET_ICO}</span>
              </div>
              <p class="dialogue-quote" style="font-size:0.92rem;margin:8px 0;">${escapeHtml(ev.def.intro)}</p>
              <ul class="story-req-list">
                ${ev.checks.map(c => `<li class="story-req-item ${c.met ? 'met' : ''}">${escapeHtml(c.label)}</li>`).join('')}
              </ul>
              <div class="small-note" style="margin-bottom:10px;display:flex;align-items:center;flex-wrap:wrap;gap:5px;">
                Koszt stroju: <strong>${cost}</strong> ${COIN_ICO} → Nagroda fabularna: <strong>+${storyRewardPreview.total}</strong> ${COIN_ICO} • 50% szans na ${TICKET_ICO}
              </div>
              ${ev.ready && needsBuy ? `<div class="small-note" style="color:#ffd98a;margin-bottom:6px;">🛍️ Kup najpierw strój przyciskiem „Kup strój”, zanim wyruszysz z Mamusią!</div>` : ''}
              <button class="btn btn-gold" id="btn-submit-mommy-story" ${ev.ready && !needsBuy ? '' : 'disabled'}>${ev.ready && needsBuy ? '🔒 Kup strój, aby oddać' : '✨ Ruszaj z Mamusią'}</button>
            </div>`;
        })() : (s.mommyRep < 150 ? `
          <div class="task-card"><p class="muted">🔒 Zadania fabularne odblokują się przy <strong>150 reputacji u Mamusi</strong> — obecnie masz <strong>${s.mommyRep} / 150</strong>.</p></div>
        ` : `
          <div class="task-card"><p class="muted">Kolejne zadanie fabularne pojawi się za <strong data-live-timer="mommy_next_story">${E.formatTime(nextStoryLeft)}</strong>.</p></div>
        `)}
      </div>
    `;

    bindVipRelationshipHandlers('mommy');
    bindColdReachoutButtons('mommy');
    const roseBtn = document.getElementById('btn-give-rose');
    if (roseBtn) roseBtn.onclick = () => { const r = E.giveRose('mommy'); if (!r.ok) E.pushNotification('Róża dla Mamusi', r.msg, 'info'); renderAll(); };
    const accDate = document.getElementById('btn-accept-mommy-date');
    if (accDate) accDate.onclick = () => openDateModal('mommy', s.pendingMommyDate.locationId);
    const decDate = document.getElementById('btn-decline-mommy-date');
    if (decDate) decDate.onclick = () => { E.declinePendingDate('mommy'); renderAll(); };

    panel.querySelectorAll('.mommy-dlg-opt').forEach(btn => {
      btn.onclick = () => {
        const res = E.answerMommyDialogue(dlg.id, Number(btn.dataset.idx));
        if (res) {
          mommyReplyFeedback = `Mamusia: „${res.reply}”`;
          mommyDlgWasCooling = true;
          lastMommyDlgId = null;
        }
        renderAll();
      };
    });
    const amt = document.getElementById('btn-accept-mommy-task');
    if (amt) amt.onclick = () => { E.acceptTask('mommy_regular'); if (Sfx) Sfx.playEquip(); renderAll(); };
    const ams = document.getElementById('btn-accept-mommy-story');
    if (ams) ams.onclick = () => { E.acceptTask('mommy_story'); if (Sfx) Sfx.playEquip(); renderAll(); };
    const smt = document.getElementById('btn-submit-mommy-task');
    if (smt) smt.onclick = () => handleCompleteTask('mommy_regular');
    const sms = document.getElementById('btn-submit-mommy-story');
    if (sms) sms.onclick = () => handleCompleteTask('mommy_story');
  }

  // -------------------- TAB 5: CAITLYN (TAKIE SAME MECHANIKI JAK U MAMUSI!) --------------------
  function renderCaitlynTab(animate = false) {
    const s = E.getState();
    const lbKey = s.savedOutfits.map(l => l.id).join('|');
    if (!animate && lastLookbookKey === lbKey) return;
    lastLookbookKey = lbKey;
    const panel = document.getElementById('content-panel');

    if (s.level < 3) {
      panel.innerHTML = `
        <div class="panel-card ${animate ? 'panel-enter' : ''}" style="text-align:center;padding:36px 20px;">
          <img src="assets/char-caitlyn.jpg" alt="Tajemnicza postać" class="char-portrait caitlyn" style="filter:brightness(0.45) blur(1px);margin-bottom:14px;" />
          <h2 style="color:var(--sapphire);margin-bottom:8px;">🔒 Ukryty Romans — Odblokowywany na 3. Poziomie</h2>
          <p class="muted" style="max-width:460px;margin:0 auto;">Osiągnij <strong>Poziom 3</strong>, aby odblokować sekretny romans z <strong>Caitlyn</strong>!</p>
        </div>`;
      return;
    }

    const now = E.getNow();
    const stage = E.getRelationshipStage('caitlyn');
    const isCold = E.isCharacterCold('caitlyn');
    const roseLeft = Math.max(0, Math.ceil((s.timers.caitlynRoseCdUntil - now) / 1000));
    const flirtLeft = Math.max(0, Math.ceil((s.timers.caitlynFlirtCdUntil - now) / 1000));
    const nextTaskLeft = Math.max(0, Math.ceil((s.timers.nextCaitlynTaskAt - now) / 1000));
    const nextDateLeft = Math.max(0, Math.ceil((s.timers.nextCaitlynDateAt - now) / 1000));
    const fl = E.getCurrentDialogue('caitlyn');
    if (flirtLeft <= 0) {
      caitlynReplyFeedback = null;
      caitlynFlirtWasCooling = false;
    } else {
      caitlynFlirtWasCooling = true;
    }
    if (fl && (lastCaitlynFlirtId !== fl.id || caitlynOptOrder.length !== fl.options.length)) {
      caitlynOptOrder = shuffledIndices(fl.options.length, caitlynOptOrder);
      lastCaitlynFlirtId = fl.id;
    }
    const cost = E.getOutfitCost();
    const isPaid = E.isCurrentOutfitPaid();
    const needsBuy = cost > 0 && !isPaid;
    const rewardPreview = E.calculateTaskReward(cost, false, 'caitlyn');
    const pendingLoc = s.pendingCaitlynDate ? World.DATE_LOCATIONS.find(l => l.id === s.pendingCaitlynDate.locationId) : null;
    const caitVipTag = fl && fl.vipTier === 3
      ? '👑 Kwestia: Wieczna Miłość'
      : (fl && fl.vipTier === 2 ? '💍 Kwestia: Bratnie Dusze' : (fl && fl.vipTier === 1 ? '💕 Kwestia: Oficjalna Para' : null));
    const caitMoodTag = caitVipTag
      || (fl && fl.favoriteOnly
        ? '👑 Kwestia wyłącznie dla Faworyta'
        : (fl && fl.abandonedOnly ? '💔 Rozczarowanie po zmianie faworyta' : (fl && fl.otherCoupleJealous ? '💔 Zazdrość o Twój związek' : null)));
    const flirtTitle = caitMoodTag
      || (isCold
        ? '❄️ Zaczep Caitlyn i spróbuj naprawić relację'
        : (stage.stage === 1 ? '💬 Ostrożna rozmowa z Caitlyn' : (stage.stage === 2 ? '💫 Ciepła rozmowa z Caitlyn' : (stage.stage === 3 ? '🌹 Bliski sekret z Caitlyn' : '💙 Sekretny Podryw VIP z Caitlyn'))));

    const caitIsFav = E.getPriorityChar() === 'caitlyn';
    panel.innerHTML = `
      <div class="panel-card ${animate ? 'panel-enter' : ''}">
        <div class="alert-inline ${caitIsFav ? '' : 'warn'}">
          ${caitIsFav
            ? '👑 <strong>Twój aktualny Faworyt!</strong> Wybrałaś Caitlyn — Mamusia <strong>NIE nakrywa Cię</strong> podczas flirtów ani spotkań z Caitlyn!'
            : '🤫 <strong>Ukryty Romans!</strong> Flirt i spotkania z Caitlyn niosą <strong>10%–15% ryzyka</strong>, że Mamusia się o nich dowie (wybierz Caitlyn na Faworyta, aby zdjąć to ryzyko!).'}
        </div>

        <div class="char-hero">
          <img src="assets/char-caitlyn.jpg" alt="Caitlyn" class="char-portrait caitlyn" />
          <div>
            <h2 style="color:#99ccff;">💙 Caitlyn</h2>
            <p class="muted">Elegancka, tajemnicza i zakazana słabość. Zdobywaj jej zaufanie krok po kroku — od 100 rep zaprasza na pierwsze tajne randki, przy 150 rep osiągasz Poziom Bliskości, a przy 250 rep oficjalne wyznanie uczuć!</p>
            <div class="rep-box">
              <div class="stat-chip">💙 Reputacja z Caitlyn: <strong>${s.caitlynRep}</strong></div>
              <div class="stat-chip">${isCold ? '❄️ <strong>Chłodny dystans</strong>' : `${stage.icon} <strong>${escapeHtml(stage.name)}</strong>`}</div>
              <div class="stat-chip">${caitIsFav ? '🛡️ Ryzyko nakrycia: <strong>0% (Faworyt!)</strong>' : '⚠️ Ryzyko wpadki: <strong>10%–15%</strong>'}</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
              <button class="btn btn-sapphire btn-sm" id="btn-give-cait-rose" ${roseLeft > 0 ? 'disabled' : ''}>
                🌹 Podaruj różę ${roseLeft > 0 ? `— ${E.formatTime(roseLeft)}` : ''}
              </button>
            </div>
          </div>
        </div>

        ${renderCharacterGiftBanner('caitlyn')}
        ${renderPriorityBanner('caitlyn', s.caitlynRep)}
        ${renderProposalBanner('caitlyn')}
        ${isCold ? `<div class="cold-banner">❄️ <strong>Caitlyn trzyma służbowy dystans (${s.caitlynRep} rep).</strong> Odrzuciłaś jej wyznanie — dopóki nie wyjdziesz na <strong>0 reputacji</strong>, wszystkie akcje dają tylko bardzo małe przyrosty. Zaczepiaj ją w rozmowie poniżej, aby odbudować zaufanie!</div>` : ''}
        ${renderColdReachoutSection('caitlyn', s.caitlynRep)}
        ${renderRelationshipRoadmap('caitlyn', s.caitlynRep)}
        ${renderVipRelationshipSection('caitlyn', s.caitlynRep)}

        <!-- AUTO DATE INVITATION BANNER (OD 100 REPUTACJI Z CAITLYN!) -->
        ${pendingLoc ? `
          <div class="invite-card caitlyn-inv">
            <div>
              <strong style="color:#fff;font-size:0.96rem;">${pendingLoc.icon} Tajne zaproszenie od Caitlyn: ${escapeHtml(pendingLoc.name)}!</strong>
              <div class="small-note" style="color:#d1e8ff;">Caitlyn zaprasza Cię na randkę — zdobędziesz wyłącznie reputację!</div>
            </div>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-sapphire btn-sm" id="btn-accept-cait-date">💙 Zaakceptuj</button>
              <button class="btn btn-ghost btn-sm" id="btn-decline-cait-date">Odrzuć</button>
            </div>
          </div>
        ` : (s.caitlynRep < 100 ? `
          <div class="small-note" style="margin-bottom:10px;">🔒 Pierwsza tajna randka z Caitlyn odblokuje się przy <strong>100 reputacji z Caitlyn</strong> — obecnie masz <strong>${s.caitlynRep} / 100</strong>.</div>
        ` : `
          <div class="small-note" style="margin-bottom:10px;">💙 Kolejne losowe zaproszenie na tajną randkę od Caitlyn nadejdzie za: <strong data-live-timer="caitlyn_next_date">${E.formatTime(nextDateLeft)}</strong></div>
        `)}

        <!-- SPICY FLIRT / COLD RECOVERY (ETAPY 1->4, BEZ POWTÓRZEŃ, LIVE TIMER!) -->
        <div class="dialogue-box caitlyn-box" style="margin-top:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-wrap:wrap;gap:6px;">
            <strong style="color:#99ccff;">${flirtTitle}</strong>
            <span class="small-note" style="display:inline-flex;align-items:center;gap:4px;">${isCold ? '❄️ Powolna odbudowa (+1..+4 rep)' : escapeHtml(stage.rewardLabel)}</span>
          </div>
          ${flirtLeft > 0 ? `
            ${caitlynReplyFeedback ? `<div class="alert-inline">${escapeHtml(caitlynReplyFeedback)}</div>` : ''}
            <p class="muted">${isCold ? 'Caitlyn wraca do swoich raportów z chłodnym wyrazem twarzy... Kolejna szansa na rozmowę za' : 'Caitlyn dyskretnie rozgląda się po balkonie... Kolejna chwila sam na sam za'} <strong id="caitlyn-flirt-cd" data-live-timer="caitlyn_flirt_cd">${E.formatTime(flirtLeft)}</strong>.</p>
          ` : `
            <p class="dialogue-quote">„${escapeHtml(fl.line)}”</p>
            <div class="dialogue-options">
              ${caitlynOptOrder.map(origIdx => {
                const opt = fl.options[origIdx];
                return `<button class="dialogue-opt cait-opt" data-idx="${origIdx}">${escapeHtml(opt.text)}</button>`;
              }).join('')}
            </div>
          `}
        </div>

        <!-- CAITLYN TASK — WYMAGANIA UKRYTE PRZED AKCEPTACJĄ + WYMÓG KUPIENIA STROJU! -->
        <h3 style="color:#99ccff;margin:14px 0 8px;">📋 Zadanie od Caitlyn</h3>
        ${s.activeCaitlynTask ? (() => {
          const ev = E.evaluateTask(s.activeCaitlynTask);
          if (!s.activeCaitlynTask.accepted) {
            return `
              <div class="task-card caitlyn-task" style="border-style:dashed;">
                <div class="task-top">
                  <div>
                    <strong style="font-size:1rem;color:#fff;">${escapeHtml(ev.def.title)}</strong>
                    <p class="muted" style="margin-top:3px;">${escapeHtml(ev.def.desc)}</p>
                  </div>
                  <span class="stage-quest-pending-pill">Do akceptacji</span>
                </div>
                <div class="small-note" style="margin-bottom:10px;">🔒 Wymagania dotyczące stroju zostaną ujawnione dopiero po kliknięciu „Akceptuj zadanie”.</div>
                <button class="btn btn-sapphire" id="btn-accept-cait-task">✅ Akceptuj zadanie</button>
              </div>`;
          }
          const left = s.activeCaitlynTask.expiresAt ? Math.max(0, Math.ceil((s.activeCaitlynTask.expiresAt - now) / 1000)) : 0;
          return `
            <div class="task-card caitlyn-task">
              <div class="task-top">
                <div>
                  <strong style="font-size:1rem;color:#fff;">${escapeHtml(ev.def.title)}</strong>
                  <p class="muted" style="margin-top:3px;">${escapeHtml(ev.def.desc)}</p>
                </div>
                ${left ? `<span class="deadline-pill" data-task-timer="caitlyn">⏱ ${E.formatTime(left)}</span>` : ''}
              </div>
              <ul class="story-req-list">
                ${ev.checks.map(c => `<li class="story-req-item ${c.met ? 'met' : ''}">${escapeHtml(c.label)}</li>`).join('')}
              </ul>
              <div class="small-note" style="margin-bottom:10px;display:flex;align-items:center;flex-wrap:wrap;gap:5px;">
                Koszt stroju: <strong>${cost}</strong> ${COIN_ICO} → Nagroda: <strong>+${rewardPreview.total}</strong> ${COIN_ICO} • +20 EXP • 25% szans na ${TICKET_ICO}
              </div>
              ${ev.ready && needsBuy ? `<div class="small-note" style="color:#ffd98a;margin-bottom:6px;">🛍️ Kup najpierw strój w panelu po lewej („Kup strój”), zanim oddasz zadanie!</div>` : ''}
              <button class="btn btn-sapphire" id="btn-submit-cait-task" ${ev.ready && !needsBuy ? '' : 'disabled'}>${ev.ready && needsBuy ? '🔒 Kup strój, aby oddać' : '💙 Spotkaj się z Caitlyn'}</button>
            </div>`;
        })() : `
          <div class="task-card caitlyn-task"><p class="muted">Kolejne zadanie od Caitlyn pojawi się za <strong data-live-timer="caitlyn_next_task">${E.formatTime(nextTaskLeft)}</strong>.</p></div>
        `}
      </div>
    `;

    bindVipRelationshipHandlers('caitlyn');
    bindColdReachoutButtons('caitlyn');
    const cRose = document.getElementById('btn-give-cait-rose');
    if (cRose) cRose.onclick = () => { const r = E.giveRose('caitlyn'); if (!r.ok) E.pushNotification('Róża dla Caitlyn', r.msg, 'info'); renderAll(); };
    const accCait = document.getElementById('btn-accept-cait-date');
    if (accCait) accCait.onclick = () => openDateModal('caitlyn', s.pendingCaitlynDate.locationId);
    const decCait = document.getElementById('btn-decline-cait-date');
    if (decCait) decCait.onclick = () => { E.declinePendingDate('caitlyn'); renderAll(); };

    panel.querySelectorAll('.cait-opt').forEach(btn => {
      btn.onclick = () => {
        const res = E.answerCaitlynFlirt(fl.id, Number(btn.dataset.idx));
        if (res) {
          caitlynReplyFeedback = res.reply;
          caitlynFlirtWasCooling = true;
          lastCaitlynFlirtId = null;
        }
        renderAll();
      };
    });
    const act = document.getElementById('btn-accept-cait-task');
    if (act) act.onclick = () => { E.acceptTask('caitlyn'); if (Sfx) Sfx.playEquip(); renderAll(); };
    const sct = document.getElementById('btn-submit-cait-task');
    if (sct) sct.onclick = () => handleCompleteTask('caitlyn');
  }

  // -------------------- TAB 5B: LEON S. KENNEDY (RESIDENT EVIL REQUIEM — POJAWIA SIĘ OD 5 POZIOMU!) --------------------
  function renderLeonTab(animate = false) {
    const s = E.getState();
    const lbKey = s.savedOutfits.map(l => l.id).join('|');
    if (!animate && lastLookbookKey === lbKey) return;
    lastLookbookKey = lbKey;
    const panel = document.getElementById('content-panel');
    if (!E.isLeonUnlocked()) {
      switchTab('wardrobe');
      return;
    }

    const now = E.getNow();
    const rep = s.leonRep || 0;
    const stage = E.getRelationshipStage('leon');
    const isCold = E.isCharacterCold('leon');
    const roseLeft = Math.max(0, Math.ceil(((s.timers.leonRoseCdUntil || 0) - now) / 1000));
    const dlgLeft = Math.max(0, Math.ceil(((s.timers.leonDialogueCdUntil || 0) - now) / 1000));
    const nextTaskLeft = Math.max(0, Math.ceil(((s.timers.nextLeonTaskAt || now) - now) / 1000));
    const nextDateLeft = Math.max(0, Math.ceil(((s.timers.nextLeonDateAt || now) - now) / 1000));
    const dlg = E.getCurrentDialogue('leon');
    if (dlgLeft <= 0) {
      leonReplyFeedback = null;
      leonDlgWasCooling = false;
    } else {
      leonDlgWasCooling = true;
    }
    if (dlg && (lastLeonDlgId !== dlg.id || leonOptOrder.length !== dlg.options.length)) {
      leonOptOrder = shuffledIndices(dlg.options.length, leonOptOrder);
      lastLeonDlgId = dlg.id;
    }
    const cost = E.getOutfitCost();
    const isPaid = E.isCurrentOutfitPaid();
    const needsBuy = cost > 0 && !isPaid;
    const rewardPreview = E.calculateTaskReward(cost, false, 'leon');
    const pendingLoc = s.pendingLeonDate ? World.DATE_LOCATIONS.find(l => l.id === s.pendingLeonDate.locationId) : null;
    const leonVipTag = dlg && dlg.vipTier === 3
      ? '👑 Kwestia: Wieczna Miłość'
      : (dlg && dlg.vipTier === 2 ? '💍 Kwestia: Bratnie Dusze' : (dlg && dlg.vipTier === 1 ? '💕 Kwestia: Oficjalna Para' : null));
    const leonMoodTag = leonVipTag
      || (dlg && dlg.favoriteOnly
        ? '👑 Kwestia wyłącznie dla Faworyta'
        : (dlg && dlg.abandonedOnly ? '💔 Rozczarowanie po zmianie faworyta' : (dlg && dlg.otherCoupleJealous ? '💔 Zazdrość dżentelmena' : null)));
    const dlgTitle = leonMoodTag
      || (isCold
        ? '❄️ Zaczep Leona i spróbuj naprawić relację'
        : (stage.stage === 1 ? '💬 Uprzejma rozmowa z Leonem' : (stage.stage === 2 ? '✨ Dżentelmeńskie spotkanie z Leonem' : (stage.stage === 3 ? '🖤 Bliski wieczór z Leonem' : '💍 Wieczór VIP z Leonem'))));

    panel.innerHTML = `
      <div class="panel-card ${animate ? 'panel-enter' : ''}">
        <div class="char-hero">
          <img src="assets/char-leon.jpg?v=2.4.4" alt="Leon S. Kennedy" class="char-portrait leon" />
          <div>
            <h2 style="color:#b8dafc;">🕶️ Leon S. Kennedy</h2>
            <p class="muted">Opanowany, uprzejmy i szarmancki agent specjalny z klasą prawdziwego dżentelmena. Zawsze ma parasol na deszcz, pilnuje Twojego bezpieczeństwa i krok po kroku otwiera przed Tobą serce — od 100 rep randki, od 150 rep Poziom Bliskości, a przy 250 rep oficjalne wyznanie uczuć!</p>
            <div class="rep-box">
              <div class="stat-chip">🕶️ Reputacja u Leona: <strong>${rep}</strong></div>
              <div class="stat-chip">${isCold ? '❄️ <strong>Chłodny dystans</strong>' : `${stage.icon} <strong>${escapeHtml(stage.name)}</strong>`}</div>
              <div class="stat-chip">🛡️ Opiekuńczy dżentelmen</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
              <button class="btn btn-leon btn-sm" id="btn-give-leon-rose" ${roseLeft > 0 ? 'disabled' : ''}>
                🤍🌹 Podaruj białą różę ${roseLeft > 0 ? `— ${E.formatTime(roseLeft)}` : ''}
              </button>
            </div>
          </div>
        </div>

        ${renderCharacterGiftBanner('leon')}
        ${renderPriorityBanner('leon', rep)}
        ${renderProposalBanner('leon')}
        ${isCold ? `<div class="cold-banner">❄️ <strong>Leon zachowuje chłodny, uprzejmy dystans (${rep} rep).</strong> Odrzuciłaś jego wyznanie — dopóki nie wrócisz na <strong>0 reputacji</strong>, wszystkie akcje dają tylko bardzo małe przyrosty. Zaczepiaj go w rozmowie poniżej, aby odbudować zaufanie!</div>` : ''}
        ${renderColdReachoutSection('leon', rep)}
        ${renderRelationshipRoadmap('leon', rep)}
        ${renderVipRelationshipSection('leon', rep)}

        <!-- AUTO DATE INVITATION BANNER (OD 100 REPUTACJI U LEONA!) -->
        ${pendingLoc ? `
          <div class="invite-card leon-inv">
            <div>
              <strong style="color:#fff;font-size:0.96rem;">${pendingLoc.icon} Zaproszenie od Leona: ${escapeHtml(pendingLoc.name)}!</strong>
              <div class="small-note" style="color:#d6e8fa;">Leon zaprasza Cię na elegancką randkę — zdobędziesz wyłącznie reputację!</div>
            </div>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-leon btn-sm" id="btn-accept-leon-date">🕶️ Zaakceptuj</button>
              <button class="btn btn-ghost btn-sm" id="btn-decline-leon-date">Odrzuć</button>
            </div>
          </div>
        ` : (rep < 100 ? `
          <div class="small-note" style="margin-bottom:10px;">🔒 Pierwsza randka z Leonem odblokuje się przy <strong>100 reputacji u Leona</strong> — obecnie masz <strong>${rep} / 100</strong>.</div>
        ` : `
          <div class="small-note" style="margin-bottom:10px;">🕶️ Kolejne zaproszenie na randkę od Leona nadejdzie za: <strong data-live-timer="leon_next_date">${E.formatTime(nextDateLeft)}</strong></div>
        `)}

        <!-- DIALOGUE -->
        <div class="dialogue-box leon-box" style="margin-top:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-wrap:wrap;gap:6px;">
            <strong style="color:#b8dafc;">${dlgTitle}</strong>
            <span class="small-note" style="display:inline-flex;align-items:center;gap:4px;">${isCold ? '❄️ Powolna odbudowa (+1..+4 rep)' : escapeHtml(stage.rewardLabel)}</span>
          </div>
          ${dlgLeft > 0 ? `
            ${leonReplyFeedback ? `<div class="alert-inline">${escapeHtml(leonReplyFeedback)}</div>` : ''}
            <p class="muted">${isCold ? 'Leon patrzy w deszcz za oknem, zachowując milczenie... Kolejna szansa na rozmowę za' : 'Leon dopija czarną kawę i zerka na zegarek... Kolejna rozmowa za'} <strong id="leon-dlg-cd" data-live-timer="leon_dlg_cd">${E.formatTime(dlgLeft)}</strong>.</p>
          ` : `
            <p class="dialogue-quote">„${escapeHtml(dlg.line)}”</p>
            <div class="dialogue-options">
              ${leonOptOrder.map(origIdx => {
                const opt = dlg.options[origIdx];
                return `<button class="dialogue-opt leon-dlg-opt" data-idx="${origIdx}">${escapeHtml(opt.text)}</button>`;
              }).join('')}
            </div>
          `}
        </div>

        <!-- LEON TASK -->
        <h3 style="color:#b8dafc;margin:14px 0 8px;">📋 Zadanie od Leona</h3>
        ${s.activeLeonTask ? (() => {
          const ev = E.evaluateTask(s.activeLeonTask);
          if (!s.activeLeonTask.accepted) {
            return `
              <div class="task-card leon-task" style="border-style:dashed;">
                <div class="task-top">
                  <div>
                    <strong style="font-size:1rem;color:#fff;">${escapeHtml(ev.def.title)}</strong>
                    <p class="muted" style="margin-top:3px;">${escapeHtml(ev.def.desc)}</p>
                  </div>
                  <span class="stage-quest-pending-pill">Do akceptacji</span>
                </div>
                <div class="small-note" style="margin-bottom:10px;">🔒 Wymagania dotyczące stroju zostaną ujawnione dopiero po kliknięciu „Akceptuj zadanie”.</div>
                <button class="btn btn-leon" id="btn-accept-leon-task">✅ Akceptuj zadanie</button>
              </div>`;
          }
          const left = s.activeLeonTask.expiresAt ? Math.max(0, Math.ceil((s.activeLeonTask.expiresAt - now) / 1000)) : 0;
          return `
            <div class="task-card leon-task">
              <div class="task-top">
                <div>
                  <strong style="font-size:1rem;color:#fff;">${escapeHtml(ev.def.title)}</strong>
                  <p class="muted" style="margin-top:3px;">${escapeHtml(ev.def.desc)}</p>
                </div>
                ${left ? `<span class="deadline-pill" data-task-timer="leon">⏱ ${E.formatTime(left)}</span>` : ''}
              </div>
              <ul class="story-req-list">
                ${ev.checks.map(c => `<li class="story-req-item ${c.met ? 'met' : ''}">${escapeHtml(c.label)}</li>`).join('')}
              </ul>
              <div class="small-note" style="margin-bottom:10px;display:flex;align-items:center;flex-wrap:wrap;gap:5px;">
                Koszt stroju: <strong>${cost}</strong> ${COIN_ICO} → Nagroda: <strong>+${rewardPreview.total}</strong> ${COIN_ICO} • +20 EXP • 25% szans na ${TICKET_ICO}
              </div>
              ${ev.ready && needsBuy ? `<div class="small-note" style="color:#ffd98a;margin-bottom:6px;">🛍️ Kup najpierw strój w panelu po lewej („Kup strój”), zanim oddasz zadanie!</div>` : ''}
              <button class="btn btn-leon" id="btn-submit-leon-task" ${ev.ready && !needsBuy ? '' : 'disabled'}>${ev.ready && needsBuy ? '🔒 Kup strój, aby oddać' : '🕶️ Spotkaj się z Leonem'}</button>
            </div>`;
        })() : `
          <div class="task-card leon-task"><p class="muted">Kolejne zadanie od Leona pojawi się za <strong data-live-timer="leon_next_task">${E.formatTime(nextTaskLeft)}</strong>.</p></div>
        `}
      </div>
    `;

    bindVipRelationshipHandlers('leon');
    bindColdReachoutButtons('leon');
    const lRose = document.getElementById('btn-give-leon-rose');
    if (lRose) lRose.onclick = () => { const r = E.giveRose('leon'); if (!r.ok) E.pushNotification('Róża dla Leona', r.msg, 'info'); renderAll(); };
    const accLeon = document.getElementById('btn-accept-leon-date');
    if (accLeon) accLeon.onclick = () => openDateModal('leon', s.pendingLeonDate.locationId);
    const decLeon = document.getElementById('btn-decline-leon-date');
    if (decLeon) decLeon.onclick = () => { E.declinePendingDate('leon'); renderAll(); };

    panel.querySelectorAll('.leon-dlg-opt').forEach(btn => {
      btn.onclick = () => {
        const res = E.answerLeonDialogue(dlg.id, Number(btn.dataset.idx));
        if (res) {
          leonReplyFeedback = res.reply;
          leonDlgWasCooling = true;
          lastLeonDlgId = null;
        }
        renderAll();
      };
    });
    const alt = document.getElementById('btn-accept-leon-task');
    if (alt) alt.onclick = () => { E.acceptTask('leon'); if (Sfx) Sfx.playEquip(); renderAll(); };
    const slt = document.getElementById('btn-submit-leon-task');
    if (slt) slt.onclick = () => handleCompleteTask('leon');
  }

  // -------------------- TAB 6: GERTRUDA --------------------
  function checkTttWinner(b) {
    const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    for (const [a, c, d] of lines) if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a];
    return b.every(Boolean) ? 'DRAW' : null;
  }
  function gertrudaAiMove(b) {
    const empty = b.map((v, i) => v ? -1 : i).filter(i => i >= 0);
    for (const i of empty) { const copy = [...b]; copy[i] = 'O'; if (checkTttWinner(copy) === 'O') return i; }
    // W pierwszych 3 ruchach gracza (<=5 pól zajętych) mniej sztywnego blokowania, aby nie kończyło się ciągle remisem!
    const movesMade = b.filter(Boolean).length;
    const blockChance = movesMade <= 5 ? 0.42 : 0.72;
    if (Math.random() < blockChance) { for (const i of empty) { const copy = [...b]; copy[i] = 'X'; if (checkTttWinner(copy) === 'X') return i; } }
    return empty[Math.floor(Math.random() * empty.length)];
  }

  function renderGertrudaTab(animate = false) {
    const s = E.getState();
    const now = E.getNow();
    const nextLeft = Math.max(0, Math.ceil((s.timers.nextGertrudaAt - now) / 1000));
    const tauntLeft = Math.max(0, Math.ceil(((s.timers.gertrudaTauntCdUntil || 0) - now) / 1000));
    const gTaunt = E.getCurrentDialogue('gertruda');
    if (tauntLeft <= 0) gertrudaReplyFeedback = null;
    if (gTaunt && gTaunt.options && (lastGertrudaTauntId !== gTaunt.id || gertrudaOptOrder.length !== gTaunt.options.length)) {
      gertrudaOptOrder = shuffledIndices(gTaunt.options.length, gertrudaOptOrder);
      lastGertrudaTauntId = gTaunt.id;
    }
    const ch = s.gertrudaChallenge;

    let duelHtml = '';
    if (!ch) {
      duelHtml = `
        <div class="task-card" style="text-align:center;">
          ${lastDuelOutcome ? `<div class="alert-inline">${escapeHtml(lastDuelOutcome)}</div>` : ''}
          <p class="muted" style="margin-bottom:8px;">🛡️ Gertruda szykuje kolejną zasadzkę... Kolejny atak nastąpi za <strong id="gertruda-next-cd" data-live-timer="gertruda_next">${E.formatTime(nextLeft)}</strong>.</p>
          <p class="small-note">Tylko Gertruda może wyzwać Cię na pojedynek — Twoim zadaniem jest obrona w wylosowanej grze.</p>
        </div>`;
    } else if (ch.mode === 'ttt') {
      duelHtml = `
        <div class="task-card" style="text-align:center;border-color:var(--crimson);">
          <h3 style="color:#ff8fa3;">Kółko i Krzyżyk</h3>
          <p class="small-note">Ty grasz <strong>X</strong>, Gertruda gra <strong>O</strong>.</p>
          ${duelMsg ? `<div class="alert-inline" style="margin-top:8px;">${escapeHtml(duelMsg)}</div>` : ''}
          <div class="ttt-board">
            ${tttBoard.map((cell, i) => `<button class="ttt-cell ${cell === 'O' ? 'o-mark' : ''}" data-i="${i}" ${cell ? 'disabled' : ''}>${cell}</button>`).join('')}
          </div>
        </div>`;
    } else {
      duelHtml = `
        <div class="task-card" style="text-align:center;border-color:var(--crimson);">
          <h3 style="color:#ff8fa3;">Kamień, Papier, Nożyce</h3>
          <p class="small-note">Wybierz swój ruch i odeprzyj atak rywalki.</p>
          ${duelMsg ? `<div class="alert-inline" style="margin-top:8px;">${escapeHtml(duelMsg)}</div>` : ''}
          <div class="rps-choices">
            <button class="rps-btn" data-move="kamien">🪨 Kamień</button>
            <button class="rps-btn" data-move="papier">📄 Papier</button>
            <button class="rps-btn" data-move="nozyce">✂️ Nożyce</button>
          </div>
        </div>`;
    }

    const panel = document.getElementById('content-panel');
    panel.innerHTML = `
      <div class="panel-card ${animate ? 'panel-enter' : ''}">
        <div class="char-hero">
          <img src="assets/char-gertruda.jpg" alt="Gertruda" class="char-portrait gertruda" />
          <div>
            <h2 style="color:#ff8fa3;">⚔️ Gertruda</h2>
            <p class="muted">Twoja bezwzględna rywalka zazdrosna o Twoje złote włosy i pałacowy sukces! To wyłącznie ona wyzywa Cię z zaskoczenia na pojedynek, a Ty musisz się obronić.</p>
            <div class="rep-box">
              <div class="stat-chip">🏆 Obrona wygrana: <strong>+20</strong> ${COIN_ICO} lub <strong>+10 💎</strong> oraz <strong>+25 EXP</strong></div>
              <div class="stat-chip">💀 Przegrana: <strong>-30</strong> ${COIN_ICO}</div>
            </div>
          </div>
        </div>
        ${renderCharacterGiftBanner('gertruda')}
        <!-- KĄŚLIWY DIALOG Z GERTRUDĄ -->
        <div class="dialogue-box" style="margin-top:12px;border-color:rgba(255,107,138,0.35);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-wrap:wrap;gap:6px;">
            <strong style="color:#ff8fa3;">💅 Złośliwa zaczepka Gertrudy</strong>
            <span class="small-note">Odpowiedz cięto za monety i EXP</span>
          </div>
          ${tauntLeft > 0 ? `
            ${gertrudaReplyFeedback ? `<div class="alert-inline">${escapeHtml(gertrudaReplyFeedback)}</div>` : ''}
            <p class="muted">Gertruda prycha i poprawia swój płaszcz... Kolejna zaczepka za <strong>${E.formatTime(tauntLeft)}</strong>.</p>
          ` : (gTaunt ? `
            <p class="dialogue-quote">„${escapeHtml(gTaunt.line)}”</p>
            <div class="dialogue-options">
              ${gertrudaOptOrder.map(origIdx => {
                const opt = gTaunt.options[origIdx];
                return `<button class="dialogue-opt gertruda-taunt-opt" data-idx="${origIdx}">${escapeHtml(opt.text)}</button>`;
              }).join('')}
            </div>
          ` : '')}
        </div>
        ${duelHtml}
      </div>
    `;

    panel.querySelectorAll('.gertruda-taunt-opt').forEach(btn => {
      btn.onclick = () => {
        const res = E.answerGertrudaTaunt(gTaunt.id, Number(btn.dataset.idx));
        if (res) {
          gertrudaReplyFeedback = `Gertruda: ${res.reply}`;
          lastGertrudaTauntId = null;
          if (Sfx) Sfx.playCoin();
        }
        renderAll();
      };
    });

    panel.querySelectorAll('.ttt-cell').forEach(btn => {
      btn.onclick = () => {
        const i = Number(btn.dataset.i);
        if (tttBoard[i]) return;
        tttBoard[i] = 'X';
        let w = checkTttWinner(tttBoard);
        if (!w) { const ai = gertrudaAiMove(tttBoard); if (ai !== undefined) tttBoard[ai] = 'O'; w = checkTttWinner(tttBoard); }
        if (w === 'X') { const res = E.resolveGertrudaDuel(true); lastDuelOutcome = `Wygrałaś! ${res.rewardText}`; tttBoard = Array(9).fill(''); duelMsg = ''; if (Sfx) Sfx.playWin(); }
        else if (w === 'O') { const res = E.resolveGertrudaDuel(false); lastDuelOutcome = `Gertruda wygrała! ${res.rewardText}`; tttBoard = Array(9).fill(''); duelMsg = ''; if (Sfx) Sfx.playLose(); }
        else if (w === 'DRAW') { duelMsg = 'Remis! Plansza została zresetowana — graj jeszcze raz!'; tttBoard = Array(9).fill(''); }
        renderAll();
      };
    });
    panel.querySelectorAll('.rps-btn').forEach(btn => {
      btn.onclick = () => {
        const playerMove = btn.dataset.move;
        const labels = { kamien: '🪨 Kamień', papier: '📄 Papier', nozyce: '✂️ Nożyce' };
        const aiMove = pickGertrudaRpsMove(playerMove);
        if (playerMove === aiMove) duelMsg = `Obie wybrałyście ${labels[playerMove]}! Remis — spróbuj ponownie!`;
        else {
          gertrudaRpsTurn = 0;
          const win = (playerMove === 'kamien' && aiMove === 'nozyce') || (playerMove === 'papier' && aiMove === 'kamien') || (playerMove === 'nozyce' && aiMove === 'papier');
          const res = E.resolveGertrudaDuel(win);
          if (Sfx) (win ? Sfx.playWin() : Sfx.playLose());
          lastDuelOutcome = `Ty: ${labels[playerMove]} vs Gertruda: ${labels[aiMove]} → ${res.rewardText}`;
          duelMsg = '';
        }
        renderAll();
      };
    });
  }

  // -------------------- TAB 7: CASINO (3D BLACKJACK ANIMATIONS + ANIMATED WHEEL + 60 FPS HORSE RACE!) --------------------
  function makeDeck() {
    const suits = ['♠', '♥', '♦', '♣'], ranks = ['A','2','3','4','5','6','7','8','9','10','J','Q','K'], deck = [];
    for (const s of suits) for (const r of ranks) deck.push({ s, r, red: s === '♥' || s === '♦', cid: ++bjCardSeq, fresh: true });
    for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
    return deck;
  }
  function handValue(hand) {
    let val = 0, aces = 0;
    for (const c of hand) { if (c.r === 'A') { val += 11; aces++; } else if (['K','Q','J'].includes(c.r)) val += 10; else val += Number(c.r); }
    while (val > 21 && aces > 0) { val -= 10; aces--; }
    return val;
  }
  function renderBjCardHtml(c, isHidden, justRevealed) {
    const animCls = justRevealed ? 'card-flip-reveal' : (c.fresh ? 'card-fly-deal' : '');
    if (isHidden) {
      return `<div class="playing-card hidden-card ${animCls}"><span>👑</span></div>`;
    }
    return `<div class="playing-card ${c.red ? 'red' : ''} ${animCls}">
      <span class="card-corner-tl">${c.r}${c.s}</span>
      <span class="card-rank">${c.r}</span>
      <span class="card-suit">${c.s}</span>
    </div>`;
  }

  function buildWheelSvg() {
    const slices = World.WHEEL_SLICES, n = slices.length, anglePer = 360 / n;
    let paths = '';
    for (let i = 0; i < n; i++) {
      const startDeg = i * anglePer - 90, endDeg = (i + 1) * anglePer - 90;
      const rad1 = startDeg * Math.PI / 180, rad2 = endDeg * Math.PI / 180;
      const x1 = 160 + 156 * Math.cos(rad1), y1 = 160 + 156 * Math.sin(rad1);
      const x2 = 160 + 156 * Math.cos(rad2), y2 = 160 + 156 * Math.sin(rad2);
      const midDeg = startDeg + anglePer / 2, midRad = midDeg * Math.PI / 180;
      const tx = 160 + 98 * Math.cos(midRad), ty = 160 + 98 * Math.sin(midRad);
      paths += `
        <path d="M160,160 L${x1.toFixed(1)},${y1.toFixed(1)} A156,156 0 0,1 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${slices[i].color}" stroke="#ffe699" stroke-width="2"/>
        <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="${slices[i].textColor}" font-size="11.5" font-weight="700" text-anchor="middle" dominant-baseline="middle"
              transform="rotate(${(midDeg + 90).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)})">${escapeHtml(slices[i].short)}</text>`;
    }
    return `
      <svg id="wheel-svg" class="wheel-svg" viewBox="0 0 320 320" style="transform:rotate(${wheelAngle}deg);">
        ${paths}
        <circle cx="160" cy="160" r="24" fill="#ffe694" stroke="#8f5c14" stroke-width="4"/>
        <text x="160" y="164" text-anchor="middle" font-size="16">👑</text>
      </svg>`;
  }

  function getRouletteColor(num) {
    if (num === 0) return 'green';
    return ROULETTE_RED.has(num) ? 'red' : 'black';
  }

  function buildRouletteSvg() {
    const n = ROULETTE_NUMS.length;
    const step = 360 / n;
    let pockets = '';
    for (let i = 0; i < n; i++) {
      const num = ROULETTE_NUMS[i];
      const col = num === 0 ? '#1b8a4b' : (ROULETTE_RED.has(num) ? '#b81d34' : '#181520');
      const a1 = (i - 0.5) * step - 90;
      const a2 = (i + 0.5) * step - 90;
      const r1 = a1 * Math.PI / 180;
      const r2 = a2 * Math.PI / 180;
      const x1 = 160 + 132 * Math.cos(r1), y1 = 160 + 132 * Math.sin(r1);
      const x2 = 160 + 132 * Math.cos(r2), y2 = 160 + 132 * Math.sin(r2);
      const ix1 = 160 + 82 * Math.cos(r1), iy1 = 160 + 82 * Math.sin(r1);
      const ix2 = 160 + 82 * Math.cos(r2), iy2 = 160 + 82 * Math.sin(r2);
      const midDeg = i * step - 90;
      const midRad = midDeg * Math.PI / 180;
      const tx = 160 + 114 * Math.cos(midRad), ty = 160 + 114 * Math.sin(midRad);
      pockets += `
        <path d="M${ix1.toFixed(1)},${iy1.toFixed(1)} L${x1.toFixed(1)},${y1.toFixed(1)} A132,132 0 0,1 ${x2.toFixed(1)},${y2.toFixed(1)} L${ix2.toFixed(1)},${iy2.toFixed(1)} A82,82 0 0,0 ${ix1.toFixed(1)},${iy1.toFixed(1)} Z"
              fill="${col}" stroke="#e9c46a" stroke-width="0.9"/>
        <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="#fff8e8" font-size="8.6" font-weight="700" text-anchor="middle" dominant-baseline="middle"
              transform="rotate(${(i * step).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)})">${num}</text>`;
    }
    const ballRad = (roulette.ballAngle - 90) * Math.PI / 180;
    const bx = 160 + roulette.ballRadius * Math.cos(ballRad);
    const by = 160 + roulette.ballRadius * Math.sin(ballRad);
    return `
      <svg class="roulette-svg" viewBox="0 0 320 320" aria-label="Koło ruletki">
        <defs>
          <radialGradient id="rlBowl" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stop-color="#5a2335"/>
            <stop offset="72%" stop-color="#2c101d"/>
            <stop offset="100%" stop-color="#170811"/>
          </radialGradient>
          <radialGradient id="rlGold" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#fff4c4"/>
            <stop offset="50%" stop-color="#e6b85c"/>
            <stop offset="100%" stop-color="#8b5a14"/>
          </radialGradient>
          <radialGradient id="rlBall" cx="32%" cy="30%" r="65%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="65%" stop-color="#f3eee2"/>
            <stop offset="100%" stop-color="#aba08e"/>
          </radialGradient>
        </defs>
        <!-- Mahogany outer bowl & gold rim -->
        <circle cx="160" cy="160" r="156" fill="url(#rlBowl)" stroke="url(#rlGold)" stroke-width="5"/>
        <circle cx="160" cy="160" r="144" fill="none" stroke="rgba(255,226,148,0.35)" stroke-width="1.4" stroke-dasharray="4 7"/>
        <!-- Rotating wheel rotor -->
        <g id="roulette-rotor" style="transform-origin:160px 160px;transform:rotate(${roulette.wheelAngle.toFixed(2)}deg);">
          <circle cx="160" cy="160" r="134" fill="#1c0d17" stroke="#f0ca75" stroke-width="2.2"/>
          ${pockets}
          <circle cx="160" cy="160" r="82" fill="#2c1324" stroke="#f0ca75" stroke-width="2.4"/>
          <circle cx="160" cy="160" r="64" fill="rgba(230,184,92,0.12)" stroke="rgba(255,226,148,0.45)" stroke-width="1.2"/>
          <!-- Brass turret spokes -->
          <line x1="160" y1="106" x2="160" y2="214" stroke="url(#rlGold)" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="106" y1="160" x2="214" y2="160" stroke="url(#rlGold)" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="160" cy="108" r="5" fill="url(#rlGold)"/>
          <circle cx="160" cy="212" r="5" fill="url(#rlGold)"/>
          <circle cx="108" cy="160" r="5" fill="url(#rlGold)"/>
          <circle cx="212" cy="160" r="5" fill="url(#rlGold)"/>
          <circle cx="160" cy="160" r="22" fill="url(#rlGold)" stroke="#6e430c" stroke-width="3"/>
          <text x="160" y="165" text-anchor="middle" font-size="14">👑</text>
        </g>
        <!-- Ivory roulette ball -->
        <circle id="roulette-ball" cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="6.4" fill="url(#rlBall)" stroke="rgba(60,30,15,0.45)" stroke-width="1"/>
      </svg>`;
  }

  // -------------------- TAB 6B: STALKER JOE (ODBLOKOWYWANY PRZY 30 POPULARNOŚCI NA IG LUB 4 POZIOMIE!) --------------------
  function renderJoeTab(animate = false) {
    const s = E.getState();
    const lbKey = s.savedOutfits.map(l => l.id).join('|');
    if (!animate && lastLookbookKey === lbKey) return;
    lastLookbookKey = lbKey;
    const panel = document.getElementById('content-panel');
    if (!E.isJoeUnlocked()) {
      panel.innerHTML = `
        <div class="panel-card ${animate ? 'panel-enter' : ''}" style="text-align:center;padding:36px 20px;">
          <img src="assets/char-joe.jpg" alt="Tajemniczy nieznajomy" class="char-portrait joe" style="filter:brightness(0.35) blur(1.5px);margin-bottom:14px;" />
          <h2 style="color:#a6e3c8;margin-bottom:8px;">🔒 Tajemniczy Obserwator</h2>
          <p class="muted" style="max-width:480px;margin:0 auto 14px;">Ktoś jeszcze nie zwrócił na Ciebie uwagi... Osiągnij <strong>30 Popularności na Instagramie</strong> LUB <strong>Poziom 4</strong>, aby zwrócić uwagę tajemniczego księgarza!</p>
          <div class="rep-box" style="justify-content:center;">
            <div class="stat-chip">🌟 Popularność IG: <strong>${s.igPopularity || 0} / 30</strong></div>
            <div class="stat-chip">⭐ Poziom ogólny: <strong>${s.level} / 4</strong></div>
          </div>
        </div>`;
      return;
    }

    const now = E.getNow();
    const obs = Math.max(0, Math.min(100, s.joeObsession || 0));
    const dlgLeft = Math.max(0, Math.ceil(((s.timers.joeDialogueCdUntil || 0) - now) / 1000));
    const nextSightLeft = Math.max(0, Math.ceil(((s.timers.nextJoeSightingAt || now) - now) / 1000));

    const dlg = E.getCurrentDialogue('joe');
    if (dlgLeft <= 0) {
      joeReplyFeedback = null;
      joeDlgWasCooling = false;
    } else {
      joeDlgWasCooling = true;
    }
    if (lastJoeDlgId !== dlg.id || joeOptOrder.length !== dlg.options.length) {
      joeOptOrder = shuffledIndices(dlg.options.length, joeOptOrder);
      lastJoeDlgId = dlg.id;
    }

    const obsLabel = obs >= 80 ? '🔥 Pełna Obsesja' : (obs >= 55 ? '👁️ Niebezpieczna Fiksacja' : (obs >= 30 ? '📖 Zauroczony Księgarz' : '🧢 Cichy Obserwator'));
    const sightingDef = s.pendingJoeSighting ? World.JOE_SIGHTINGS.find(x => x.id === s.pendingJoeSighting.id) : null;

    panel.innerHTML = `
      <div class="panel-card ${animate ? 'panel-enter' : ''}">
        <div class="char-hero">
          <img src="assets/char-joe.jpg" alt="Joe" class="char-portrait joe" />
          <div>
            <h2 style="color:#a6e3c8;">🧢 Joe</h2>
            <p class="muted">Tajemniczy, czarujący księgarz w ciemnej czapce z daszkiem, który zawsze „przypadkiem” pojawia się tam, gdzie Ty. Zna Twój ulubiony smak kawy, czyta każdy Twój wpis i zostawia anonimowe prezenty...</p>
            <div class="rep-box">
              <div class="stat-chip">👁️ Obsesja Joe: <strong>${obs}%</strong></div>
              <div class="stat-chip">📌 Status: <strong>${obsLabel}</strong></div>
              ${s.joe100BadEndings > 0 ? `<div class="stat-chip" style="border-color:rgba(255,59,107,0.55);color:#ff9eb5;">💀 Złe zakończenia: <strong>${s.joe100BadEndings}</strong></div>` : ''}
            </div>
            <div class="obs-bar" title="Poziom obsesji Joe">
              <div class="obs-fill" style="width:${obs}%;"></div>
            </div>
            ${(() => {
              const lastBadge = s.joe100LastEndingBadge || (s.joe100LastEnding && World.JOE_100_EVENT && World.JOE_100_EVENT.endings[s.joe100LastEnding] && World.JOE_100_EVENT.endings[s.joe100LastEnding].badge);
              return lastBadge ? `<div class="small-note" style="margin-top:6px;color:#a6e3c8;">📖 Ostatnie zakończenie wydarzenia 100%: <strong>${escapeHtml(lastBadge)}</strong></div>` : '';
            })()}
          </div>
        </div>

        ${renderCharacterGiftBanner('joe')}
        ${(() => {
          const vp = E.getAnyVipPartner ? E.getAnyVipPartner() : null;
          if (!vp) return '';
          const vpInst = vp === 'caitlyn' ? 'Caitlyn' : (vp === 'leon' ? 'Leonem' : 'Mamusią');
          return `
            <div class="cold-banner" style="border-color:rgba(120,230,185,0.55);background:rgba(20,56,46,0.42);margin-top:10px;">
              🔥👁️ <strong>Joe jest chorobliwie zazdrosny o Twój oficjalny związek z ${vpInst}!</strong>
              Śledzi Wasze wspólne wyjścia i odblokował nowe, zaborcze kwestie dialogowe poniżej...
            </div>`;
        })()}

        ${(s.joe100EventPending || obs >= 100) ? (() => {
          const jEv = (E.getActiveJoe100Event && E.getActiveJoe100Event()) || World.JOE_100_EVENT;
          return `
          <div class="joe-100-banner">
            <div>
              <strong style="color:#ff9bb0;font-size:0.98rem;">🚨 ${escapeHtml(jEv.title || 'OBSESJA 100% — WYDARZENIE SPECJALNE')}</strong>
              <div class="small-note" style="color:#ffe4ea;margin-top:3px;">${escapeHtml(jEv.subtitle || 'Obsesja Joe sięgnęła zenitu! Twoje odpowiedzi w 3 scenach zdecydują o zakończeniu.')}</div>
            </div>
            <button class="btn btn-danger" id="btn-start-joe-100">📖 Rozpocznij Wydarzenie</button>
          </div>`;
        })() : ''}

        <!-- TAJEMNICZY PODARUNEK / OBSERWACJA -->
        <h3 style="color:#a6e3c8;margin:14px 0 8px;">👁️ Ślady Obserwacji</h3>
        ${sightingDef ? `
          <div class="task-card joe-card">
            <div class="task-top">
              <div>
                <strong style="font-size:1rem;color:#d6ffec;">${escapeHtml(sightingDef.title)}</strong>
                <p class="muted" style="margin-top:4px;line-height:1.45;">${escapeHtml(sightingDef.desc)}</p>
              </div>
              <span class="stage-quest-pending-pill" style="background:rgba(82,196,154,0.2);border-color:rgba(120,230,185,0.5);color:#c2ffdf;">Nowy ślad</span>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
              <button class="btn btn-joe btn-sm" id="btn-joe-accept">🎁 ${escapeHtml(sightingDef.acceptText)}</button>
              <button class="btn btn-ghost btn-sm" id="btn-joe-reject">🛡️ ${escapeHtml(sightingDef.rejectText)}</button>
            </div>
          </div>
        ` : `
          <div class="task-card joe-card">
            <p class="muted">Na razie za oknem panuje cisza... Kolejny niepokojący ślad od Joe pojawi się za <strong data-live-timer="joe_next_sighting">${E.formatTime(nextSightLeft)}</strong>.</p>
          </div>
        `}

        <!-- MONOLOG I ROZMOWA Z JOE -->
        <div class="dialogue-box joe-box" style="margin-top:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-wrap:wrap;gap:6px;">
            <strong style="color:#a6e3c8;">${dlg && dlg.coupleJealous ? '👁️🔥 Zazdrosna obsesja Joe o Twój związek' : '📖 „Cześć, Ty...” — Spotkanie z Joe'}</strong>
            <span class="small-note">Graj w jego grę po nagrody albo stawiaj granice!</span>
          </div>
          ${dlgLeft > 0 ? `
            ${joeReplyFeedback ? `<div class="alert-inline">${escapeHtml(joeReplyFeedback)}</div>` : ''}
            <p class="muted">Joe poprawia ciemną czapkę i znika między regałami księgarni... Ponownie pojawi się za <strong data-live-timer="joe_dlg_cd">${E.formatTime(dlgLeft)}</strong>.</p>
          ` : `
            <p class="dialogue-quote">„${escapeHtml(dlg.line)}”</p>
            <div class="dialogue-options">
              ${joeOptOrder.map(origIdx => {
                const opt = dlg.options[origIdx];
                return `<button class="dialogue-opt joe-opt" data-idx="${origIdx}">${escapeHtml(opt.text)}</button>`;
              }).join('')}
            </div>
          `}
        </div>
      </div>
    `;

    const joe100Btn = document.getElementById('btn-start-joe-100');
    if (joe100Btn) joe100Btn.onclick = openJoe100EventModal;
    const acc = document.getElementById('btn-joe-accept');
    if (acc) acc.onclick = () => { E.resolveJoeSighting(true); if (Sfx) Sfx.playCoin(); renderAll(); };
    const rej = document.getElementById('btn-joe-reject');
    if (rej) rej.onclick = () => { E.resolveJoeSighting(false); if (Sfx) Sfx.playEquip(); renderAll(); };
    panel.querySelectorAll('.joe-opt').forEach(btn => {
      btn.onclick = () => {
        const res = E.answerJoeDialogue(dlg.id, Number(btn.dataset.idx));
        if (res) {
          joeReplyFeedback = `Joe: ${res.reply}`;
          joeDlgWasCooling = true;
          lastJoeDlgId = null;
        }
        renderAll();
      };
    });
  }

  // -------------------- TAB 6C: TAJNA POSTAĆ VIOLET (ARCANE — POJEDYNKI CO 1H, UWAGI CO 5 MIN Z ODPOWIEDZIĄ, ZLECENIA ZA 💎+🪙!) --------------------
  function renderVioletTab(animate = false) {
    const s = E.getState();
    const lbKey = s.savedOutfits.map(l => l.id).join('|');
    if (!animate && lastLookbookKey === lbKey) return;
    lastLookbookKey = lbKey;
    const panel = document.getElementById('content-panel');
    if (!E.isVioletUnlocked()) {
      switchTab('wardrobe');
      return;
    }

    const now = E.getNow();
    const nextDuelLeft = Math.max(0, Math.ceil(((s.timers.nextVioletDuelAt || now) - now) / 1000));
    const nextTaskLeft = Math.max(0, Math.ceil(((s.timers.nextVioletTaskAt || now) - now) / 1000));
    const tauntLeft = Math.max(0, Math.ceil(((s.timers.violetTauntCdUntil || 0) - now) / 1000));
    const ch = s.violetChallenge;
    const cost = E.getOutfitCost();

    const tauntObj = E.getCurrentDialogue('violet');
    if (tauntLeft <= 0) {
      violetReplyFeedback = null;
      violetTauntWasCooling = false;
    } else {
      violetTauntWasCooling = true;
    }
    if (tauntObj && tauntObj.options && (lastVioletTauntId !== tauntObj.id || violetOptOrder.length !== tauntObj.options.length)) {
      violetOptOrder = shuffledIndices(tauntObj.options.length, violetOptOrder);
      lastVioletTauntId = tauntObj.id;
    }

    let duelHtml = '';
    if (!ch) {
      duelHtml = `
        <div class="task-card violet-card" style="text-align:center;">
          ${lastVioletDuelOutcome ? `<div class="alert-inline">${escapeHtml(lastVioletDuelOutcome)}</div>` : ''}
          <p class="muted" style="margin-bottom:6px;">🥊 Violet zaciska pięści w cieniu... Kolejne wyzwanie rzuci Ci za <strong data-live-timer="violet_next_duel">${E.formatTime(nextDuelLeft)}</strong>.</p>
          <p class="small-note">Violet wyzywa Cię na pojedynek raz na godzinę — tylko obrona, bez taryfy ulgowej!</p>
        </div>`;
    } else if (ch.mode === 'ttt') {
      duelHtml = `
        <div class="task-card violet-card" style="text-align:center;border-color:#ff4fa6;">
          <h3 style="color:#ff84c8;">Kółko i Krzyżyk</h3>
          <p class="small-note">Ty grasz <strong>X</strong>, Violet gra <strong>O</strong>.</p>
          ${violetDuelMsg ? `<div class="alert-inline" style="margin-top:8px;">${escapeHtml(violetDuelMsg)}</div>` : ''}
          <div class="ttt-board">
            ${violetTttBoard.map((cell, i) => `<button class="ttt-cell v-ttt-cell ${cell === 'O' ? 'o-mark' : ''}" data-i="${i}" ${cell ? 'disabled' : ''}>${cell}</button>`).join('')}
          </div>
        </div>`;
    } else {
      duelHtml = `
        <div class="task-card violet-card" style="text-align:center;border-color:#ff4fa6;">
          <h3 style="color:#ff84c8;">Kamień, Papier, Nożyce</h3>
          <p class="small-note">Wybierz swój ruch i utrzyj nosa zazdrosnej Violet.</p>
          ${violetDuelMsg ? `<div class="alert-inline" style="margin-top:8px;">${escapeHtml(violetDuelMsg)}</div>` : ''}
          <div class="rps-choices">
            <button class="rps-btn v-rps-btn" data-move="kamien">🪨 Kamień</button>
            <button class="rps-btn v-rps-btn" data-move="papier">📄 Papier</button>
            <button class="rps-btn v-rps-btn" data-move="nozyce">✂️ Nożyce</button>
          </div>
        </div>`;
    }

    const violetHappy = E.isVioletHappyAboutMommyCouple();
    const violetFurious = E.isVioletFurious();

    panel.innerHTML = `
      <div class="panel-card ${animate ? 'panel-enter' : ''}">
        <div class="char-hero">
          <img src="assets/char-violet.jpg?v=2.3.0" alt="Violet" class="char-portrait violet" />
          <div>
            <h2 style="color:#ff80c8;">🥊 Violet</h2>
            <!-- Brak reputacji u Violet: płaci wyłącznie diamentami i monetami -->
            <p class="muted">Twoja prawdziwa rywalka o serce Caitlyn! Zadziorna buntowniczka z Zaun rzuca cięte uwagi, wyzywa Cię na pojedynki i nie odstępuje Caitlyn na krok — zwłaszcza gdy trzeba ją pocieszyć!</p>
            <div class="rep-box">
              <div class="stat-chip">${violetHappy ? '😌 Relacja: <strong style="color:#9effcc;">Zadowolona (pociesza Caitlyn 💙)</strong>' : (violetFurious ? '🔥 Relacja: <strong style="color:#ff75a8;">Wściekła Rywalka o Caitlyn!</strong>' : '🥊 Relacja: <strong>Rywalka o serce Caitlyn</strong>')}</div>
              <div class="stat-chip">🏆 Wygrany pojedynek: <strong>+${violetFurious ? 15 : 12} 💎</strong> lub <strong>+${violetFurious ? 45 : 35}</strong> ${COIN_ICO}</div>
            </div>
          </div>
        </div>

        ${renderCharacterGiftBanner('violet')}
        ${violetHappy ? `
          <div class="cold-banner" style="border-color:rgba(110,235,175,0.58);background:rgba(22,74,58,0.36);">
            😌🥊 <strong>VIOLET ŚWIĘTUJE TWÓJ OFICJALNY ZWIĄZEK Z MAMUSIĄ!</strong> Ponieważ związałaś się z Mamusią, a nie z Caitlyn — Violet jest w doskonałym humorze i z radością pociesza Caitlyn na każdym kroku. Śledź ich wspólne chwile w powiadomieniach i Plotkarze Pałacowej!
          </div>` : (violetFurious ? `
          <div class="cold-banner" style="border-color:#ff4fa6;background:rgba(135,16,66,0.38);">
            🔥🥊 <strong>TRYB FURII VIOLET!</strong> ${E.isVipUnlocked('caitlyn') ? 'Jesteś z Caitlyn w oficjalnym związku!' : 'Wybrałaś Caitlyn na swoją faworytkę!'} Violet walczy o serce Caitlyn jak lwica — rzuca ostrzejsze docinki, a przegrana w pojedynku kosztuje aż <strong>-35 monet</strong> (ale wygrana daje wyższe nagrody!).
          </div>` : `
          <div class="cold-banner" style="border-color:rgba(255,130,200,0.45);background:rgba(82,22,68,0.34);">
            🥊💙 <strong>RYWALKA O SERCE CAITLYN:</strong> Violet nie zamierza odpuścić! Zabiera Caitlyn na kawę, spacery i treningi — obserwuj ich interakcje w powiadomieniach i w <strong>Plotkarze Pałacowej</strong>!
          </div>`)}

        <!-- ZŁOŚLIWY KOMENTARZ VIOLET CO 5 MINUT Z MOŻLIWOŚCIĄ ODPOWIEDZI! -->
        <div class="dialogue-box violet-box" style="margin-top:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <strong style="color:#ff84c8;">${violetHappy ? '😌 Radosna zaczepka Violet (pociesza Caitlyn 💙)' : (violetFurious ? '🔥 Agresywny atak rywalki Violet' : (tauntObj && tauntObj.rivalMode ? '🥊 Rywalizacja o serce Caitlyn' : '🔥 Zazdrosna docinka Violet'))}</strong>
            <span class="small-note">Odpowiedz cięto, aby zgarnąć monety</span>
          </div>
          ${tauntLeft > 0 ? `
            ${violetReplyFeedback ? `<div class="alert-inline">${escapeHtml(violetReplyFeedback)}</div>` : ''}
            <p class="muted">Violet kręci głową i wraca w cień korytarza... Kolejna docinka za <strong data-live-timer="violet_taunt_cd">${E.formatTime(tauntLeft)}</strong>.</p>
          ` : `
            <p class="dialogue-quote">„${escapeHtml(tauntObj ? tauntObj.line : '')}”</p>
            <div class="dialogue-options">
              ${(tauntObj && tauntObj.options ? violetOptOrder : []).map(origIdx => {
                const opt = tauntObj.options[origIdx];
                return `<button class="dialogue-opt violet-taunt-opt" data-idx="${origIdx}">${escapeHtml(opt.text)}</button>`;
              }).join('')}
            </div>
          `}
        </div>

        <!-- POJEDYNEK RAZ NA GODZINĘ -->
        <h3 style="color:#ff84c8;margin:14px 0 8px;">🥊 Pojedynek z Violet</h3>
        ${duelHtml}

        <!-- ZLECENIE VIOLET: WYŁĄCZNIE DIAMENTY I MONETY — ZERO REPUTACJI -->
        <h3 style="color:#ff84c8;margin:14px 0 8px;">💎 Zlecenie od Violet</h3>
        ${s.activeVioletTask ? (() => {
          const ev = E.evaluateTask(s.activeVioletTask);
          if (!s.activeVioletTask.accepted) {
            return `
              <div class="task-card violet-card" style="border-style:dashed;">
                <div class="task-top">
                  <div>
                    <strong style="font-size:1rem;color:#fff;">${escapeHtml(ev.def.title)}</strong>
                    <p class="muted" style="margin-top:3px;">${escapeHtml(ev.def.desc)}</p>
                  </div>
                  <span class="stage-quest-pending-pill">Do akceptacji</span>
                </div>
                <div class="small-note" style="margin-bottom:8px;">💎 Nagroda: <strong>+${ev.def.diamonds} diamentów</strong> i <strong>+${ev.def.coins} monet</strong> zysku.</div>
                <div class="small-note" style="margin-bottom:10px;">🔒 Wymagania dotyczące stroju zostaną ujawnione dopiero po kliknięciu „Akceptuj zadanie”.</div>
                <button class="btn btn-violet" id="btn-accept-violet-task">✅ Akceptuj zadanie</button>
              </div>`;
          }
          const left = s.activeVioletTask.expiresAt ? Math.max(0, Math.ceil((s.activeVioletTask.expiresAt - now) / 1000)) : 0;
          return `
            <div class="task-card violet-card">
              <div class="task-top">
                <div>
                  <strong style="font-size:1rem;color:#fff;">${escapeHtml(ev.def.title)}</strong>
                  <p class="muted" style="margin-top:3px;">${escapeHtml(ev.def.desc)}</p>
                </div>
                ${left ? `<span class="deadline-pill" data-task-timer="violet">⏱ ${E.formatTime(left)}</span>` : ''}
              </div>
              <ul class="story-req-list">
                ${ev.checks.map(c => `<li class="story-req-item ${c.met ? 'met' : ''}">${escapeHtml(c.label)}</li>`).join('')}
              </ul>
              <div class="small-note" style="margin-bottom:10px;display:flex;align-items:center;flex-wrap:wrap;gap:5px;">
                Koszt stroju: <strong>${cost}</strong> ${COIN_ICO} → Zwrot + zysk: <strong>+${cost + ev.def.coins}</strong> ${COIN_ICO} oraz <strong>+${ev.def.diamonds} 💎</strong>
              </div>
              ${ev.ready && cost > 0 && !E.isCurrentOutfitPaid() ? `<div class="small-note" style="color:#ffd98a;margin-bottom:6px;">🛍️ Kup najpierw strój przyciskiem „Kup strój”, zanim oddasz zlecenie!</div>` : ''}
              <button class="btn btn-violet" id="btn-submit-violet-task" ${ev.ready && (cost === 0 || E.isCurrentOutfitPaid()) ? '' : 'disabled'}>${ev.ready && cost > 0 && !E.isCurrentOutfitPaid() ? '🔒 Kup strój, aby oddać' : '🥊 Oddaj zlecenie Violet'}</button>
            </div>`;
        })() : `
          <div class="task-card violet-card"><p class="muted">Violet szykuje kolejne zlecenie za diamenty i monety za <strong data-live-timer="violet_next_task">${E.formatTime(nextTaskLeft)}</strong>.</p></div>
        `}
      </div>
    `;

    panel.querySelectorAll('.violet-taunt-opt').forEach(btn => {
      btn.onclick = () => {
        if (!tauntObj) return;
        const res = E.answerVioletTaunt(tauntObj.id, Number(btn.dataset.idx));
        if (res) {
          violetReplyFeedback = res.reply;
          violetTauntWasCooling = true;
          lastVioletTauntId = null;
        }
        renderAll();
      };
    });
    const avt = document.getElementById('btn-accept-violet-task');
    if (avt) avt.onclick = () => { E.acceptTask('violet'); if (Sfx) Sfx.playEquip(); renderAll(); };
    const svt = document.getElementById('btn-submit-violet-task');
    if (svt) svt.onclick = () => handleCompleteTask('violet');

    panel.querySelectorAll('.v-ttt-cell').forEach(btn => {
      btn.onclick = () => {
        const i = Number(btn.dataset.i);
        if (violetTttBoard[i]) return;
        violetTttBoard[i] = 'X';
        let w = checkTttWinner(violetTttBoard);
        if (!w) { const ai = gertrudaAiMove(violetTttBoard); if (ai !== undefined) violetTttBoard[ai] = 'O'; w = checkTttWinner(violetTttBoard); }
        if (w === 'X') { const res = E.resolveVioletDuel(true); lastVioletDuelOutcome = `Pokonałaś Violet! ${res.rewardText}`; violetTttBoard = Array(9).fill(''); violetDuelMsg = ''; if (Sfx) Sfx.playWin(); }
        else if (w === 'O') { const res = E.resolveVioletDuel(false); lastVioletDuelOutcome = `Violet wygrała! ${res.rewardText}`; violetTttBoard = Array(9).fill(''); violetDuelMsg = ''; if (Sfx) Sfx.playLose(); }
        else if (w === 'DRAW') { violetDuelMsg = 'Remis! Violet zaciska zęby — graj jeszcze raz!'; violetTttBoard = Array(9).fill(''); }
        renderAll();
      };
    });
    panel.querySelectorAll('.v-rps-btn').forEach(btn => {
      btn.onclick = () => {
        const playerMove = btn.dataset.move;
        const labels = { kamien: '🪨 Kamień', papier: '📄 Papier', nozyce: '✂️ Nożyce' };
        const aiMove = pickGertrudaRpsMove(playerMove);
        if (playerMove === aiMove) violetDuelMsg = `Obie wybrałyście ${labels[playerMove]}! Remis — spróbuj ponownie!`;
        else {
          gertrudaRpsTurn = 0;
          const win = (playerMove === 'kamien' && aiMove === 'nozyce') || (playerMove === 'papier' && aiMove === 'kamien') || (playerMove === 'nozyce' && aiMove === 'papier');
          const res = E.resolveVioletDuel(win);
          if (Sfx) (win ? Sfx.playWin() : Sfx.playLose());
          lastVioletDuelOutcome = `Ty: ${labels[playerMove]} vs Violet: ${labels[aiMove]} → ${res.rewardText}`;
          violetDuelMsg = '';
        }
        renderAll();
      };
    });
  }

  function renderCasinoTab(animate = false) {
    const s = E.getState();
    let body = '';

    if (activeCasinoTab === 'blackjack') {
      const pVal = handValue(bj.player);
      const dealerShown = (bj.active && !bj.holeRevealed && bj.dealer.length > 0) ? [bj.dealer[0]] : bj.dealer;
      const dVal = handValue(dealerShown);
      const dealerHtml = bj.dealer.map((c, idx) => renderBjCardHtml(c, bj.active && !bj.holeRevealed && idx === 1, c.justRevealed)).join('');
      const playerHtml = bj.player.map(c => renderBjCardHtml(c, false, false)).join('');
      // Clear fresh/justRevealed flags right after building HTML so existing cards never jump-reanimate on next hit!
      bj.dealer.forEach(c => { c.fresh = false; c.justRevealed = false; });
      bj.player.forEach(c => { c.fresh = false; });
      body = `
        <div class="bj-table">
          <div class="small-note" style="color:#ffe8a3;">Krupier — punkty: <strong>${bj.dealer.length ? dVal : 0}</strong></div>
          <div class="cards-row">${dealerHtml}</div>
          <div class="alert-inline" style="background:rgba(0,0,0,0.35);">${escapeHtml(bj.msg)}</div>
          <div class="small-note" style="color:#ffe8a3;">Twoja ręka — punkty: <strong>${bj.player.length ? pVal : 0}</strong></div>
          <div class="cards-row">${playerHtml}</div>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            ${!bj.active
              ? `<button class="btn btn-gold" id="bj-deal" ${bj.dealing || s.tokens < 1 ? 'disabled' : ''}>${TICKET_ICO} Rozdaj karty — 1 bilet</button>`
              : `<button class="btn btn-emerald" id="bj-hit" ${bj.dealing ? 'disabled' : ''}>➕ Dobierz</button><button class="btn btn-rose" id="bj-stand" ${bj.dealing ? 'disabled' : ''}>✋ Pas</button>`}
          </div>
          <div class="small-note" style="margin-top:10px;display:flex;justify-content:center;align-items:center;gap:6px;flex-wrap:wrap;">
            Wejście: <strong>1 bilet</strong> ${TICKET_ICO} • Wygrana <strong>+30</strong> ${COIN_ICO} • Black Jack <strong>+50</strong> ${COIN_ICO} • Przegrana <strong>-30</strong> ${COIN_ICO}
          </div>
        </div>`;
    } else if (activeCasinoTab === 'wheel') {
      body = `
        <div class="wheel-wrap">
          <div id="wheel-confetti" class="wheel-confetti"></div>
          <div class="wheel-stage">
            <div id="wheel-rim" class="wheel-rim-ring ${wheelSpinning ? 'spinning' : ''}"></div>
            <div id="wheel-pointer" class="wheel-pointer ${wheelSpinning ? 'ticking' : ''}"></div>
            ${buildWheelSvg()}
          </div>
          <div class="alert-inline" style="text-align:center;max-width:460px;">${escapeHtml(wheelMsg)}</div>
          <div class="wheel-btn-row">
            <button class="btn btn-gold" id="btn-spin-wheel" ${wheelSpinning || s.tokens < 1 ? 'disabled' : ''}>
              ${TICKET_ICO} Zakręć 1x — 1 bilet
            </button>
            <button class="btn btn-rose" id="btn-spin-wheel-10x" ${wheelSpinning || s.tokens < 10 ? 'disabled' : ''}>
              🎡 Zakręć 10x — 10 biletów
            </button>
          </div>
          <div class="small-note" style="text-align:center;">Nagrody: 🏆 Grand Prize Suknia • 💎 15 Diamentów • 30 Monet • 60 Monet • 1 Bilet • 2 Puste pola</div>
        </div>`;
    } else if (activeCasinoTab === 'roulette') {
      const bets = [
        { id: 'red', label: '🔴 Czerwone', cls: 'bet-red' },
        { id: 'black', label: '⚫ Czarne', cls: 'bet-black' },
        { id: 'even', label: '🔢 Parzyste', cls: 'bet-neutral' },
        { id: 'odd', label: '🔢 Nieparzyste', cls: 'bet-neutral' },
        { id: 'zero', label: '🟢 Zielone (0)', cls: 'bet-green' }
      ];
      const badgeCls = roulette.lastColor === 'red' ? 'red' : (roulette.lastColor === 'green' ? 'green' : 'black');
      const colorPl = roulette.lastColor === 'red' ? 'Czerwone' : (roulette.lastColor === 'green' ? 'Zielone' : 'Czarne');
      body = `
        <div class="roulette-wrap">
          <div id="wheel-confetti" class="wheel-confetti"></div>
          <div class="roulette-stage">
            ${buildRouletteSvg()}
          </div>
          ${roulette.lastNum !== null ? `
            <div class="roulette-result-badge ${badgeCls} ${roulette.lastWon ? 'won' : ''}">
              <span>Ostatni wynik:</span>
              <strong>${roulette.lastNum} • ${colorPl}</strong>
              ${roulette.lastWon !== null ? `<span>${roulette.lastWon ? '✨ TRAFIONY!' : '— pudło'}</span>` : ''}
            </div>` : ''}
          <div class="alert-inline" id="roulette-msg" style="text-align:center;max-width:480px;">${escapeHtml(roulette.msg)}</div>
          <div class="roulette-bets">
            ${bets.map(b => `
              <button class="roulette-bet-btn ${b.cls} ${roulette.bet === b.id ? 'active' : ''}" data-rbet="${b.id}" ${roulette.spinning ? 'disabled' : ''}>
                ${b.label}
              </button>`).join('')}
          </div>
          <div class="wheel-btn-row">
            <button class="btn btn-gold" id="btn-spin-roulette" ${roulette.spinning || s.tokens < 1 ? 'disabled' : ''}>
              ${TICKET_ICO} Zakręć Ruletką — 1 bilet
            </button>
          </div>
          <div class="small-note" style="text-align:center;display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:center;">
            Wejście: <strong>1 bilet</strong> ${TICKET_ICO} • Wygrana <strong>+30</strong> ${COIN_ICO} • Przegrana <strong>-30</strong> ${COIN_ICO} (nagrody jak w Wyścigach Konnych!)
          </div>
        </div>`;
    } else {
      body = `
        <div>
          <div class="alert-inline">${escapeHtml(horse.msg)}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            ${World.HORSES.map(h => `
              <button class="btn btn-sm ${horse.selected === h.id ? 'btn-gold' : 'btn-ghost'} pick-horse-btn" data-h="${h.id}" ${horse.racing ? 'disabled' : ''}>
                ${h.silk} ${escapeHtml(h.name)}
              </button>`).join('')}
          </div>
          <div class="race-track" id="race-track">
            <div class="race-finish"></div>
            ${World.HORSES.map(h => `
              <div class="race-lane">
                <div class="horse-runner ${horse.racing ? 'galloping' : ''}" id="runner-${h.id}" style="left:8px;transform:translate3d(${((horse.positions[h.id] || 0) * 4.4).toFixed(1)}px, 0, 0);background:${h.color};">
                  <span class="horse-ico">🏇</span> ${h.silk} ${escapeHtml(h.name)}
                </div>
              </div>`).join('')}
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <span class="small-note" style="display:inline-flex;align-items:center;gap:5px;">Wejście: <strong>1 bilet</strong> ${TICKET_ICO} • 5 zawodników • Wygrana <strong>+30</strong> ${COIN_ICO} • Przegrana <strong>-30</strong> ${COIN_ICO}</span>
            <button class="btn btn-gold" id="btn-start-race" ${horse.racing || s.tokens < 1 ? 'disabled' : ''}>${TICKET_ICO} Start wyścigu — 1 bilet</button>
          </div>
        </div>`;
    }

    const panel = document.getElementById('content-panel');
    panel.innerHTML = `
      <div class="panel-card ${animate ? 'panel-enter' : ''}">
        <div class="casino-banner">
          <h2 style="color:var(--gold-light);">🎰 Królewskie Kasyno</h2>
          <p class="muted">Sprawdź swoje szczęście w Black Jacku, zakręć animowanym Kołem Fortuny, obstaw Królewską Ruletkę lub Wyścigi Konne z 5 zawodnikami!</p>
        </div>
        <div class="sub-tabs">
          <button class="sub-tab ${activeCasinoTab === 'blackjack' ? 'active' : ''}" data-ct="blackjack">🃏 Black Jack</button>
          <button class="sub-tab ${activeCasinoTab === 'wheel' ? 'active' : ''}" data-ct="wheel">🎡 Koło Fortuny</button>
          <button class="sub-tab ${activeCasinoTab === 'roulette' ? 'active' : ''}" data-ct="roulette">🎯 Ruletka</button>
          <button class="sub-tab ${activeCasinoTab === 'horses' ? 'active' : ''}" data-ct="horses">🏇 Wyścigi Konne</button>
        </div>
        ${body}
      </div>
    `;

    panel.querySelectorAll('.sub-tab').forEach(b => { b.onclick = () => { activeCasinoTab = b.dataset.ct; renderCasinoTab(false); }; });

    const dealBtn = document.getElementById('bj-deal');
    if (dealBtn) dealBtn.onclick = () => {
      if (bj.dealing) return;
      // Pobranie 1 biletu kasyna za rozpoczęcie gry w Black Jacka!
      bj.dealing = true;
      const startRes = E.casinoStartBlackjack();
      if (!startRes.ok) {
        bj.dealing = false;
        bj.msg = startRes.msg;
        renderCasinoTab(false);
        return;
      }
      bj.deck = makeDeck();
      bj.player = [];
      bj.dealer = [];
      bj.active = true;
      bj.holeRevealed = false;
      bj.msg = 'Pobrano 1 bilet — krupier rozdaje karty... 🃏';
      renderCasinoTab(false);

      const seq = [
        () => { const c = bj.deck.pop(); c.fresh = true; bj.player.push(c); if (Sfx) Sfx.playCard(); renderCasinoTab(false); },
        () => { const c = bj.deck.pop(); c.fresh = true; bj.dealer.push(c); if (Sfx) Sfx.playCard(); renderCasinoTab(false); },
        () => { const c = bj.deck.pop(); c.fresh = true; bj.player.push(c); if (Sfx) Sfx.playCard(); renderCasinoTab(false); },
        () => {
          const c = bj.deck.pop(); c.fresh = true; bj.dealer.push(c);
          if (Sfx) Sfx.playCard();
          bj.dealing = false;
          if (handValue(bj.player) === 21) {
            bj.holeRevealed = true;
            bj.dealer[1].justRevealed = true;
            bj.active = false;
            bj.msg = 'BLACK JACK! Naturalne 21! Wygrywasz +50 monet! ✨';
            if (Sfx) Sfx.playWin();
            E.casinoApplyBlackjackResult('blackjack');
            renderAll();
          } else {
            bj.msg = 'Dobierz kartę lub spasuj!';
            renderCasinoTab(false);
          }
        }
      ];
      seq.forEach((stepFn, i) => setTimeout(stepFn, 160 * (i + 1)));
    };

    const hitBtn = document.getElementById('bj-hit');
    if (hitBtn) hitBtn.onclick = () => {
      if (bj.dealing || !bj.active) return;
      bj.dealing = true;
      const c = bj.deck.pop();
      c.fresh = true;
      bj.player.push(c);
      if (Sfx) Sfx.playCard();
      const pv = handValue(bj.player);
      renderCasinoTab(false);
      setTimeout(() => {
        bj.dealing = false;
        if (pv > 21) {
          bj.holeRevealed = true;
          if (bj.dealer[1]) bj.dealer[1].justRevealed = true;
          bj.active = false;
          bj.msg = `Fura — ${pv} pkt! Przegrywasz -30 monet.`;
          if (Sfx) Sfx.playLose();
          E.casinoApplyBlackjackResult('loss');
          renderAll();
        } else if (pv === 21) {
          finishBlackjackStand();
        } else {
          renderCasinoTab(false);
        }
      }, 320);
    };

    const standBtn = document.getElementById('bj-stand');
    if (standBtn) standBtn.onclick = () => { if (!bj.dealing && bj.active) finishBlackjackStand(); };

    const spinBtn = document.getElementById('btn-spin-wheel');
    if (spinBtn) spinBtn.onclick = () => {
      if (wheelSpinning) return;
      if (E.getState().tokens < 1) {
        wheelMsg = 'Potrzebujesz 1 biletu kasyna!';
        renderCasinoTab(false);
        return;
      }
      // Lock spinning BEFORE E.casinoSpinWheel() so subscribe() never recreates the SVG DOM!
      wheelSpinning = true;
      const res = E.casinoSpinWheel();
      if (!res.ok) { wheelSpinning = false; wheelMsg = res.msg; renderCasinoTab(false); return; }

      const n = World.WHEEL_SLICES.length;
      const sliceDeg = 360 / n;
      const sliceCenter = res.index * sliceDeg + sliceDeg / 2;
      const startAngle = wheelAngle;
      const currentMod = ((startAngle % 360) + 360) % 360;
      const targetMod = (360 - sliceCenter + 360) % 360;
      const delta = (targetMod - currentMod + 360) % 360;
      // 7 full dramatic spins + exact target slice alignment
      const totalRotation = 360 * 7 + delta;
      const finalAngle = startAngle + totalRotation;

      const svgEl = document.getElementById('wheel-svg');
      const rimEl = document.getElementById('wheel-rim');
      const ptrEl = document.getElementById('wheel-pointer');
      const msgEl = panel.querySelector('.wheel-wrap .alert-inline');
      if (msgEl) msgEl.textContent = 'Koło wiruje z pełną mocą... Trzymaj kciuki! ✨';
      if (rimEl) rimEl.classList.add('spinning');
      spinBtn.disabled = true;

      const duration = 4600;
      const t0 = performance.now();
      let lastSliceTick = Math.floor(startAngle / sliceDeg);

      function stepWheel(now) {
        const elapsed = now - t0;
        const p = Math.min(1, elapsed / duration);
        // Smooth quintic ease-out physics deceleration
        const eased = 1 - Math.pow(1 - p, 4.2);
        const curAngle = startAngle + totalRotation * eased;
        wheelAngle = curAngle;
        if (svgEl) svgEl.style.transform = `rotate(${curAngle.toFixed(2)}deg)`;

        // Mechanical pointer kick every time a slice border passes the top pin!
        const curTick = Math.floor(curAngle / sliceDeg);
        if (curTick !== lastSliceTick && ptrEl) {
          lastSliceTick = curTick;
          ptrEl.classList.add('kick');
          setTimeout(() => ptrEl && ptrEl.classList.remove('kick'), 75);
        }

        if (p < 1) {
          requestAnimationFrame(stepWheel);
        } else {
          wheelAngle = finalAngle;
          wheelSpinning = false;
          if (rimEl) rimEl.classList.remove('spinning');
          if (ptrEl) ptrEl.classList.remove('kick');
          wheelMsg = `Wylosowano: ${res.slice.label}!`;
          E.casinoApplyWheelPrize(res.slice);
          renderAll();
          if (res.slice.type !== 'empty') triggerWheelConfetti();
        }
      }
      requestAnimationFrame(stepWheel);
    };

    const spin10Btn = document.getElementById('btn-spin-wheel-10x');
    if (spin10Btn) spin10Btn.onclick = () => {
      if (wheelSpinning) return;
      if (E.getState().tokens < 10) {
        wheelMsg = 'Potrzebujesz 10 biletów kasyna, aby zakręcić 10 razy naraz!';
        renderCasinoTab(false);
        return;
      }
      wheelSpinning = true;
      const res = E.casinoSpinWheelMulti(10);
      if (!res.ok) { wheelSpinning = false; wheelMsg = res.msg; renderCasinoTab(false); return; }

      const n = World.WHEEL_SLICES.length;
      const sliceDeg = 360 / n;
      const sliceCenter = res.lastIndex * sliceDeg + sliceDeg / 2;
      const startAngle = wheelAngle;
      const currentMod = ((startAngle % 360) + 360) % 360;
      const targetMod = (360 - sliceCenter + 360) % 360;
      const delta = (targetMod - currentMod + 360) % 360;
      const totalRotation = 360 * 10 + delta;
      const finalAngle = startAngle + totalRotation;

      const svgEl = document.getElementById('wheel-svg');
      const rimEl = document.getElementById('wheel-rim');
      const ptrEl = document.getElementById('wheel-pointer');
      const msgEl = panel.querySelector('.wheel-wrap .alert-inline');
      if (msgEl) msgEl.textContent = '🎡 TURBO SERIA 10x! Koło wiruje dziesięciokrotnie... ✨';
      if (rimEl) rimEl.classList.add('spinning');
      if (spinBtn) spinBtn.disabled = true;
      spin10Btn.disabled = true;

      const duration = 2900;
      const t0 = performance.now();
      let lastSliceTick = Math.floor(startAngle / sliceDeg);

      function stepWheel10(now) {
        const elapsed = now - t0;
        const p = Math.min(1, elapsed / duration);
        const eased = 1 - Math.pow(1 - p, 4.0);
        const curAngle = startAngle + totalRotation * eased;
        wheelAngle = curAngle;
        if (svgEl) svgEl.style.transform = `rotate(${curAngle.toFixed(2)}deg)`;

        const curTick = Math.floor(curAngle / sliceDeg);
        if (curTick !== lastSliceTick && ptrEl) {
          lastSliceTick = curTick;
          ptrEl.classList.add('kick');
          setTimeout(() => ptrEl && ptrEl.classList.remove('kick'), 60);
        }

        if (p < 1) {
          requestAnimationFrame(stepWheel10);
        } else {
          wheelAngle = finalAngle;
          wheelSpinning = false;
          if (rimEl) rimEl.classList.remove('spinning');
          if (ptrEl) ptrEl.classList.remove('kick');
          const sum = E.casinoApplyWheelMultiPrizes(res.results);
          wheelMsg = `🎡 Wynik 10 losowań: +${sum.coins} monet, +${sum.diamonds} 💎, +${sum.tokens} biletów${sum.grandPrizeHits ? ` • 🏆 GRAND PRIZE x${sum.grandPrizeHits}!` : ''}!`;
          renderAll();
          if (sum.coins > 0 || sum.diamonds > 0 || sum.grandPrizeHits > 0) {
            if (Sfx) Sfx.playWin();
            triggerWheelConfetti();
          }
          openModal(`
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <h2 style="color:var(--gold-light);">🎡 Koło Fortuny — Wynik 10 losowań!</h2>
              <button class="close-btn" id="w10-close">✕</button>
            </div>
            <div class="rep-box" style="margin-bottom:10px;">
              ${sum.grandPrizeUnlockedNow ? `<div class="stat-chip" style="border-color:#ff8fb8;color:#ffd0e6;">🏆 <strong>ODBLOKOWANO GRAND PRIZE!</strong></div>` : ''}
              <div class="stat-chip">${COIN_ICO} Monety: <strong>+${sum.coins}</strong></div>
              <div class="stat-chip">💎 Diamenty: <strong>+${sum.diamonds}</strong></div>
              <div class="stat-chip">${TICKET_ICO} Bilety: <strong>+${sum.tokens}</strong></div>
              ${sum.petBonusTickets ? `<div class="stat-chip">🦌 Bonus Jelonka: <strong>+${sum.petBonusTickets} bilet</strong></div>` : ''}
            </div>
            <div class="wheel-10x-grid">
              ${sum.items.map((sl, i) => `
                <div class="wheel-10x-chip ${sl.type === 'grandPrize' ? 'grand' : (sl.type !== 'empty' ? 'win' : '')}">
                  <span class="small-note">#${i + 1}</span>
                  <strong>${escapeHtml(sl.label)}</strong>
                </div>`).join('')}
            </div>
            <div style="text-align:right;margin-top:12px;">
              <button class="btn btn-gold" id="w10-ok">Super! ✨</button>
            </div>
          `);
          document.getElementById('w10-close').onclick = closeModal;
          document.getElementById('w10-ok').onclick = closeModal;
        }
      }
      requestAnimationFrame(stepWheel10);
    };

    panel.querySelectorAll('.roulette-bet-btn').forEach(b => {
      b.onclick = () => {
        if (roulette.spinning) return;
        roulette.bet = b.dataset.rbet;
        renderCasinoTab(false);
      };
    });
    const spinRouletteBtn = document.getElementById('btn-spin-roulette');
    if (spinRouletteBtn) spinRouletteBtn.onclick = () => {
      if (roulette.spinning) return;
      if (E.getState().tokens < 1) {
        roulette.msg = 'Potrzebujesz 1 biletu kasyna, aby zakręcić Ruletką!';
        renderCasinoTab(false);
        return;
      }
      roulette.spinning = true;
      const startRes = E.casinoStartRoulette();
      if (!startRes.ok) {
        roulette.spinning = false;
        roulette.msg = startRes.msg;
        renderCasinoTab(false);
        return;
      }

      const n = ROULETTE_NUMS.length;
      const stepDeg = 360 / n;
      const winIdx = cryptoRandInt(n);
      const winNum = ROULETTE_NUMS[winIdx];
      const winColor = getRouletteColor(winNum);
      const winColorPl = winColor === 'red' ? 'Czerwone' : (winColor === 'green' ? 'Zielone' : 'Czarne');

      const startWheel = roulette.wheelAngle;
      const wheelDelta = 360 * 4 + cryptoRandInt(360);
      const finalWheel = startWheel + wheelDelta;
      // Screen angle (clockwise from top) where pocket `winIdx` comes to rest:
      const pocketRestAngle = (((winIdx * stepDeg + finalWheel) % 360) + 360) % 360;

      const startBall = roulette.ballAngle;
      const curBallMod = ((startBall % 360) + 360) % 360;
      const ccwExtra = ((curBallMod - pocketRestAngle) + 360) % 360;
      const ballDelta = -(360 * 6 + ccwExtra);
      const finalBall = startBall + ballDelta;

      const rotorEl = document.getElementById('roulette-rotor');
      const ballEl = document.getElementById('roulette-ball');
      const msgEl = document.getElementById('roulette-msg');
      if (msgEl) msgEl.textContent = 'Pobrano 1 bilet — kulka pędzi po kole ruletki... Trzymaj kciuki! 🎯✨';
      spinRouletteBtn.disabled = true;
      panel.querySelectorAll('.roulette-bet-btn').forEach(btn => { btn.disabled = true; });

      const duration = 3400;
      const t0 = performance.now();

      function stepRoulette(now) {
        const p = Math.min(1, (now - t0) / duration);
        const easedW = 1 - Math.pow(1 - p, 3.3);
        const easedB = 1 - Math.pow(1 - p, 3.8);
        const curW = startWheel + wheelDelta * easedW;
        const curB = startBall + ballDelta * easedB;
        // Ball orbits outer track (142px) and drops smoothly into the pocket ring (105px) near the end!
        let r = 142;
        if (p > 0.68) {
          const dp = (p - 0.68) / 0.32;
          const dropEase = 1 - Math.pow(1 - dp, 2.2);
          const bounce = dp > 0.72 ? Math.sin((dp - 0.72) * Math.PI * 3.5) * 3.2 * (1 - dp) : 0;
          r = 142 - (142 - 105) * dropEase + bounce;
        }
        roulette.wheelAngle = curW;
        roulette.ballAngle = curB;
        roulette.ballRadius = r;

        if (rotorEl) rotorEl.style.transform = `rotate(${curW.toFixed(2)}deg)`;
        if (ballEl) {
          const rad = (curB - 90) * Math.PI / 180;
          ballEl.setAttribute('cx', (160 + r * Math.cos(rad)).toFixed(1));
          ballEl.setAttribute('cy', (160 + r * Math.sin(rad)).toFixed(1));
        }

        if (p < 1) {
          requestAnimationFrame(stepRoulette);
        } else {
          roulette.wheelAngle = finalWheel;
          roulette.ballAngle = finalBall;
          roulette.ballRadius = 105;
          roulette.spinning = false;
          roulette.lastNum = winNum;
          roulette.lastColor = winColor;

          let won = false;
          if (roulette.bet === 'red') won = winColor === 'red';
          else if (roulette.bet === 'black') won = winColor === 'black';
          else if (roulette.bet === 'even') won = winNum !== 0 && winNum % 2 === 0;
          else if (roulette.bet === 'odd') won = winNum % 2 === 1;
          else if (roulette.bet === 'zero') won = winNum === 0;
          roulette.lastWon = won;

          const res = E.casinoApplyRoulette(won, winNum, winColorPl);
          roulette.msg = won
            ? `🏆 Wypadło ${winNum} (${winColorPl})! Twój zakład wygrywa +${res.delta} monet! ✨`
            : `Wypadło ${winNum} (${winColorPl}). Niestety pudło: ${res.delta} monet.`;
          if (Sfx) (won ? Sfx.playWin() : Sfx.playLose());
          renderAll();
          if (won) triggerWheelConfetti();
        }
      }
      requestAnimationFrame(stepRoulette);
    };

    panel.querySelectorAll('.pick-horse-btn').forEach(b => { b.onclick = () => { horse.selected = b.dataset.h; renderCasinoTab(false); }; });
    const raceBtn = document.getElementById('btn-start-race');
    if (raceBtn) raceBtn.onclick = () => {
      if (horse.racing) return;
      // Pobierz 1 bilet kasyna za start wyścigu konnego!
      horse.racing = true;
      const startRes = E.casinoStartHorseRace();
      if (!startRes.ok) {
        horse.racing = false;
        horse.msg = startRes.msg;
        renderCasinoTab(false);
        return;
      }
      horse.positions = { h1: 0, h2: 0, h3: 0, h4: 0, h5: 0 };
      horse.msg = 'Pobrano 1 bilet — 5 koni ruszyło z bramki startowej! 🏇💨';
      renderCasinoTab(false);

      // Ultra-smooth 60 FPS requestAnimationFrame horse physics with momentum, sprint surges & galloping stride!
      const runners = {};
      World.HORSES.forEach((h, idx) => {
        runners[h.id] = {
          pos: 0,
          speed: 14 + Math.random() * 5,
          targetSpeed: 18 + Math.random() * 10,
          surgeIn: 0.45 + Math.random() * 0.65,
          phase: idx * 1.15
        };
      });

      const trackEl = document.getElementById('race-track');
      let lastTs = performance.now();

      function stepRace(now) {
        if (!horse.racing) return;
        const dt = Math.min(0.05, (now - lastTs) / 1000);
        lastTs = now;

        const trackW = trackEl ? trackEl.clientWidth : 640;
        let winner = null;

        for (const h of World.HORSES) {
          const r = runners[h.id];
          r.surgeIn -= dt;
          if (r.surgeIn <= 0) {
            r.targetSpeed = 13 + Math.random() * 19; // Dynamic sprint bursts & pacing shifts
            r.surgeIn = 0.45 + Math.random() * 0.7;
          }
          // Smooth velocity interpolation (zero jitter!)
          r.speed += (r.targetSpeed - r.speed) * Math.min(1, dt * 3.4);
          r.pos = Math.min(100, r.pos + r.speed * dt);
          r.phase += dt * (9.5 + r.speed * 0.25);
          horse.positions[h.id] = r.pos;

          const el = document.getElementById('runner-' + h.id);
          if (el) {
            const runnerW = el.offsetWidth || 135;
            const maxX = Math.max(80, trackW - runnerW - 38);
            const px = (r.pos / 100) * maxX;
            const bobY = -Math.abs(Math.sin(r.phase)) * 4.5;
            const tilt = Math.cos(r.phase) * 2.4;
            el.style.transform = `translate3d(${px.toFixed(2)}px, ${bobY.toFixed(2)}px, 0) rotate(${tilt.toFixed(2)}deg)`;
          }
          if (r.pos >= 100 && !winner) winner = h;
        }

        if (winner) {
          horse.racing = false;
          horse.rafId = null;
          const won = winner.id === horse.selected;
          horse.msg = won ? `🏆 Wygrał ${winner.name}! Twój typ był trafny: +30 monet!` : `Wygrał ${winner.name}. Niestety przegrałaś: -30 monet.`;
          if (Sfx) (won ? Sfx.playWin() : Sfx.playLose());
          E.casinoApplyHorseRace(won);
          renderAll();
        } else {
          horse.rafId = requestAnimationFrame(stepRace);
        }
      }
      horse.rafId = requestAnimationFrame(stepRace);
    };
  }

  function finishBlackjackStand() {
    bj.dealing = true;
    bj.holeRevealed = true;
    if (bj.dealer[1]) bj.dealer[1].justRevealed = true;
    bj.msg = 'Krupier odkrywa zakrytą kartę... 🃏';
    if (Sfx) Sfx.playCard();
    renderCasinoTab(false);

    function dealerStep() {
      if (handValue(bj.dealer) < 17) {
        const c = bj.deck.pop();
        c.fresh = true;
        bj.dealer.push(c);
        if (Sfx) Sfx.playCard();
        renderCasinoTab(false);
        setTimeout(dealerStep, 430);
      } else {
        const pv = handValue(bj.player), dv = handValue(bj.dealer);
        bj.active = false;
        bj.dealing = false;
        if (dv > 21 || pv > dv) {
          bj.msg = `Wygrywasz ${pv} do ${dv}! +30 monet! ✨`;
          if (Sfx) Sfx.playWin();
          E.casinoApplyBlackjackResult('win');
        } else if (pv < dv) {
          bj.msg = `Krupier wygrywa ${dv} do ${pv}. -30 monet.`;
          if (Sfx) Sfx.playLose();
          E.casinoApplyBlackjackResult('loss');
        } else {
          bj.msg = `Remis ${pv} do ${dv}! Monety zostają przy Tobie.`;
        }
        renderAll();
      }
    }
    setTimeout(dealerStep, 460);
  }

  // -------------------- TAB 8: PETS, INVENTORY, FOOD SHOP & VET --------------------
  function renderPetsTab(animate = false) {
    const s = E.getState();
    const inv = s.petInventory;
    const activeEff = E.getActivePetEffect();
    const ownedList = World.PETS.filter(p => Boolean(s.ownedPets[p.id]));

    const panel = document.getElementById('content-panel');
    panel.innerHTML = `
      <div class="pets-layout ${animate ? 'panel-enter' : ''}">
        <!-- LEFT COLUMN: PET INVENTORY + OWNED PETS CARE -->
        <div style="display:flex;flex-direction:column;gap:14px;">
          <!-- EKWIPUNEK PUPILA -->
          <div class="panel-card">
            <h3 style="color:var(--gold-light);margin-bottom:4px;">🎒 Ekwipunek Pupila</h3>
            <div class="small-note">Twoje zapasy jedzenia, przekąsek i lekarstw.</div>
            <div class="inv-grid">
              <div class="inv-slot">🍪 Przysmak<strong>${inv.crumbs || 0} szt.</strong></div>
              <div class="inv-slot">🍓 Owoce<strong>${inv.berries || 0} szt.</strong></div>
              <div class="inv-slot">🥩 Gourmet<strong>${inv.gourmet || 0} szt.</strong></div>
              <div class="inv-slot">🧁 Przekąski<strong>${inv.snacks || 0} szt.</strong></div>
              <div class="inv-slot">💊 Lekarstwa<strong>${inv.medicine || 0} szt.</strong></div>
            </div>
          </div>

          <!-- TWOJE ZWIERZAKI -->
          <div class="panel-card">
            <div class="panel-header">
              <h2>🐾 Twoje Zwierzaki</h2>
              <span class="stat-chip pet-effect-chip" tabindex="0">
                ✨ Efekt pupila:
                <strong style="color:${activeEff ? ((activeEff.isSick || activeEff.isNeglected || activeEff.value < 0) ? 'var(--crimson)' : 'var(--emerald)') : 'var(--text-muted)'};">
                  ${activeEff ? escapeHtml(activeEff.short) : 'Brak aktywnego'}
                </strong>
                <div class="pet-effect-popover">
                  ${activeEff ? `
                    <strong style="color:var(--gold-light);display:block;margin-bottom:4px;">🐾 ${escapeHtml(E.getPetDisplayName ? E.getPetDisplayName(activeEff.pet.id) : activeEff.pet.name)}</strong>
                    <div>${escapeHtml(activeEff.desc)}</div>
                    <div class="small-note" style="margin-top:6px;color:${(activeEff.isSick || activeEff.isNeglected) ? '#ff9eb5' : '#b7ffda'};">${(activeEff.isSick || activeEff.isNeglected) ? '⚠️ Uwaga: niezadbany lub chory pupil nakłada ujemną karę! Nakarm go, pobaw się z nim lub podaj lekarstwo.' : 'Aktywny bonus rośnie wraz z najedzeniem i zadowoleniem pupila (najwyższy przy ≥ 85%, a poniżej 35% staje się ujemny!).'}</div>
                  ` : `
                    <strong style="color:var(--gold-light);display:block;margin-bottom:4px;">✨ Unikalne Efekty Pupili</strong>
                    <div>Każdy zwierzak w sklepie daje inny stały bonus (monety, EXP, reputację, zasięgi IG, szczęście w Kasynie lub diamenty za zadania)! Kup pupila i ustaw go przy lalce.</div>
                  `}
                </div>
              </span>
            </div>

            ${ownedList.length === 0 ? `
              <div class="task-card" style="text-align:center;padding:30px 14px;">
                <div style="font-size:2.2rem;margin-bottom:8px;">🐦✨</div>
                <h3 style="color:var(--gold-light);margin-bottom:6px;">Nie masz jeszcze żadnego pupila</h3>
                <p class="muted">Kup swojego pierwszego zwierzaka w sklepie po prawej — każdy pupil posiada unikalny efekt specjalny!</p>
              </div>
            ` : `
              <div class="owned-pets-grid">
                ${ownedList.map(pet => {
                  const owned = s.ownedPets[pet.id];
                  const isActive = s.activePetId === pet.id;
                  const displayName = E.getPetDisplayName ? E.getPetDisplayName(pet.id) : pet.name;
                  const isFull = owned.hunger >= 96;
                  return `
                    <div class="pet-card ${isActive ? 'active-pet' : ''} ${owned.isSick ? 'sick-pet' : ''}">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                        <div style="min-width:0;">
                          <strong style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(displayName)}</strong>
                          ${owned.customName ? `<span class="small-note" style="font-size:0.7rem;opacity:0.75;">${escapeHtml(pet.name)}</span>` : ''}
                        </div>
                        <div style="display:flex;align-items:center;gap:5px;flex-shrink:0;">
                          <button class="btn btn-ghost btn-sm rename-pet-btn" data-pet="${pet.id}" title="Zmień imię pupila" style="padding:3px 7px;font-size:0.74rem;">✏️ Imię</button>
                          <span class="small-note" style="color:${owned.isSick ? '#ff8fa3' : '#9effcc'};">${owned.isSick ? '🤒 Chory' : '✨ Zdrowy'}</span>
                        </div>
                      </div>
                      <div class="pet-portrait-frame" style="background:${pet.portraitBg};">
                        <img src="${pet.img}" alt="${escapeHtml(displayName)}" />
                      </div>
                      <div class="pet-effect-pill" title="${escapeHtml(pet.effectDesc)}">
                        <strong>✨ Efekt:</strong> ${escapeHtml(pet.effectShort)}
                      </div>
                      <div class="meter-row">
                        Najedzenie: <strong>${owned.hunger}%</strong> ${isFull ? `<span class="small-note" style="color:${owned.overfeedWarned ? '#ffb36b' : '#b7ffda'};">(${owned.overfeedWarned ? '⚠️ Pełny!' : 'Pełny brzuszek'})</span>` : ''}
                        <div class="meter-track"><div class="meter-fill hunger" style="width:${owned.hunger}%"></div></div>
                      </div>
                      <div class="meter-row">
                        Zadowolenie: <strong>${owned.happiness}%</strong>
                        <div class="meter-track"><div class="meter-fill happy" style="width:${owned.happiness}%"></div></div>
                      </div>

                      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:4px;">
                        <button class="btn btn-gold btn-sm pet-act" data-pet="${pet.id}" data-act="feed_crumbs" ${(inv.crumbs || 0) <= 0 ? 'disabled' : ''}>🍪 Przysmak • ${inv.crumbs || 0}</button>
                        <button class="btn btn-gold btn-sm pet-act" data-pet="${pet.id}" data-act="feed_berries" ${(inv.berries || 0) <= 0 ? 'disabled' : ''}>🍓 Owoce • ${inv.berries || 0}</button>
                        <button class="btn btn-gold btn-sm pet-act" data-pet="${pet.id}" data-act="feed_gourmet" ${(inv.gourmet || 0) <= 0 ? 'disabled' : ''}>🥩 Gourmet • ${inv.gourmet || 0}</button>
                        <button class="btn btn-rose btn-sm pet-act" data-pet="${pet.id}" data-act="play">🎾 Zabawa</button>
                        <button class="btn btn-ghost btn-sm pet-act" data-pet="${pet.id}" data-act="pet" style="grid-column:1/-1;">💖 Pogłaszcz</button>
                      </div>
                      <button class="btn btn-ghost btn-sm pet-act" data-pet="${pet.id}" data-act="treat" ${(inv.snacks || 0) <= 0 ? 'disabled' : ''}>🧁 Daj przekąskę • ${inv.snacks || 0}</button>
                      ${owned.isSick ? `<button class="btn btn-emerald btn-sm pet-act" data-pet="${pet.id}" data-act="heal">💊 Podaj lekarstwo • ${inv.medicine || 0}</button>` : ''}
                      <button class="btn btn-sm ${isActive ? 'btn-gold' : 'btn-ghost'} set-active-pet" data-pet="${pet.id}" ${isActive ? 'disabled' : ''}>
                        ${isActive ? '✨ Na portrecie' : '👑 Ustaw przy lalce'}
                      </button>
                    </div>`;
                }).join('')}
              </div>
            `}
          </div>
        </div>

        <!-- RIGHT COLUMN: PET SHOP + FOOD SHOP + VET CABINET -->
        <div class="pets-side-col">
          <!-- SKLEP ZE ZWIERZAKAMI -->
          <div class="panel-card">
            <h3 style="color:var(--gold-light);margin-bottom:10px;">🛍️ Sklep ze Zwierzakami</h3>
            ${World.PETS.map(pet => {
              const owned = Boolean(s.ownedPets[pet.id]);
              const locked = s.level < pet.unlockLevel;
              return `
                <div class="shop-pet-row" title="${escapeHtml(pet.effectDesc)}">
                  <div class="pet-portrait-frame sm" style="background:${pet.portraitBg};${locked ? 'filter:grayscale(0.9) opacity(0.5);' : ''}">
                    <img src="${pet.img}" alt="${escapeHtml(pet.name)}" />
                  </div>
                  <div style="flex:1;min-width:0;">
                    <strong style="font-size:0.84rem;display:block;">${escapeHtml(pet.name)}</strong>
                    <div class="small-note">Od poziomu ${pet.unlockLevel}</div>
                    <div class="shop-pet-effect">✨ ${escapeHtml(pet.effectShort)}</div>
                    ${owned
                      ? `<span class="small-note" style="color:var(--emerald);font-weight:700;">✓ W kolekcji</span>`
                      : `<button class="btn btn-gold btn-sm buy-pet-btn" data-pet="${pet.id}" style="margin-top:5px;width:100%;" ${locked ? 'disabled' : ''}>
                           ${locked ? `🔒 Poziom ${pet.unlockLevel}` : `${COIN_ICO} Kup — ${pet.price}`}
                         </button>`}
                  </div>
                </div>`;
            }).join('')}
          </div>

          <!-- SKLEP Z JEDZENIEM DLA PUPILA -->
          <div class="panel-card" style="border-color:rgba(230,184,92,0.55);">
            <h3 style="color:var(--gold-light);margin-bottom:4px;">🧺 Sklep z Jedzeniem</h3>
            <p class="small-note">Kupuj karmę dla pupila — trafia prosto do Ekwipunku Pupila.</p>
            ${World.PET_FOODS.map(f => `
              <div class="vet-item-row" style="background:rgba(230,184,92,0.09);border-color:rgba(230,184,92,0.35);">
                <div>
                  <strong style="font-size:0.85rem;">${f.icon} ${escapeHtml(f.name)}</strong>
                  <div class="small-note">${escapeHtml(f.desc)}</div>
                </div>
                <button class="btn btn-gold btn-sm buy-food-btn" data-food="${f.id}">${COIN_ICO} ${f.price}</button>
              </div>`).join('')}
          </div>

          <!-- GABINET WETERYNARZA -->
          <div class="panel-card" style="border-color:rgba(68,207,139,0.5);">
            <h3 style="color:#9effcc;margin-bottom:4px;">🩺 Gabinet Weterynarza</h3>
            <p class="small-note">Przekąski dla zadowolenia oraz lekarstwa w razie choroby pupila.</p>
            <div class="vet-item-row">
              <div><strong style="font-size:0.86rem;">🧁 Przekąski</strong><div class="small-note">W ekwipunku: <strong>${inv.snacks || 0} szt.</strong></div></div>
              <button class="btn btn-gold btn-sm" id="btn-buy-snack">${COIN_ICO} 18</button>
            </div>
            <div class="vet-item-row">
              <div><strong style="font-size:0.86rem;">💊 Lekarstwo</strong><div class="small-note">W ekwipunku: <strong>${inv.medicine || 0} szt.</strong></div></div>
              <button class="btn btn-emerald btn-sm" id="btn-buy-med">${COIN_ICO} 42</button>
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-buy-med').onclick = () => { const r = E.buyMedicine(); if (!r.ok) E.pushNotification('Weterynarz', r.msg, 'danger'); renderAll(); };
    document.getElementById('btn-buy-snack').onclick = () => { const r = E.buySnack(); if (!r.ok) E.pushNotification('Weterynarz', r.msg, 'danger'); renderAll(); };
    panel.querySelectorAll('.buy-food-btn').forEach(b => {
      b.onclick = () => { const r = E.buyPetFood(b.dataset.food); if (!r.ok) E.pushNotification('Sklep z Jedzeniem', r.msg, 'danger'); renderAll(); };
    });
    panel.querySelectorAll('.buy-pet-btn').forEach(b => {
      b.onclick = () => { const r = E.buyPet(b.dataset.pet); if (!r.ok) E.pushNotification('Sklep ze Zwierzakami', r.msg, 'danger'); renderAll(); };
    });
    panel.querySelectorAll('.set-active-pet').forEach(b => { b.onclick = () => { E.setActivePet(b.dataset.pet); renderAll(); }; });
    panel.querySelectorAll('.rename-pet-btn').forEach(b => { b.onclick = () => openRenamePetModal(b.dataset.pet); });
    panel.querySelectorAll('.pet-act').forEach(b => {
      b.onclick = () => {
        const r = E.careForPet(b.dataset.pet, b.dataset.act);
        if (r && r.msg) E.pushNotification(r.ok ? 'Opieka nad pupilem 🐾' : (r.warned ? 'Pełny brzuszek 🐾' : 'Uwaga 🐾'), r.msg, r.sick ? 'danger' : (r.warned ? 'info' : (r.ok ? 'info' : 'danger')));
        renderAll();
      };
    });
  }

  // -------------------- TAB: KRÓLEWSKIE SPA, BUTIK PREZENTÓW & KANTOR (WYDAWANIE MONET — v2.8.0!) --------------------
  let boutiqueGiftTarget = 'mommy';

  function renderBoutiqueTab(animate = false) {
    const s = E.getState();
    const now = E.getNow();
    const items = World.BOUTIQUE_ITEMS || [];
    const cds = (s.timers && s.timers.boutiqueCds) || {};
    if (boutiqueGiftTarget === 'caitlyn' && s.level < 3) boutiqueGiftTarget = 'mommy';
    if (boutiqueGiftTarget === 'leon' && !E.isLeonUnlocked()) boutiqueGiftTarget = 'mommy';

    const spaItems = items.filter(i => i.group === 'spa');
    const giftItems = items.filter(i => i.group === 'gifts');
    const exchItems = items.filter(i => i.group === 'exchange');
    const diaItems = items.filter(i => i.group === 'diamonds');

    const sharedGiftUntil = (s.timers && s.timers.boutiqueGiftCdUntil) || 0;
    const sharedGiftLeft = Math.max(0, Math.ceil((sharedGiftUntil - now) / 1000));

    const renderCard = (item, btnCls, extraCardCls = '') => {
      const cdUntil = item.group === 'gifts' ? sharedGiftUntil : (cds[item.id] || 0);
      const left = Math.max(0, Math.ceil((cdUntil - now) / 1000));
      const isDia = (item.diamondCost || 0) > 0;
      const cantAfford = isDia ? (s.diamonds < item.diamondCost) : (s.coins < item.cost);
      const buyLabel = isDia ? `💎 Wydaj ${item.diamondCost} 💎` : `${COIN_ICO} Wydaj ${item.cost} monet`;
      return `
        <div class="boutique-card ${extraCardCls}">
          <div>
            <div class="boutique-card-top">
              <span class="boutique-icon">${item.icon}</span>
              <div>
                <strong style="color:#fff;font-size:0.9rem;display:block;">${escapeHtml(item.name)}</strong>
                <div class="small-note" style="margin-top:3px;">${escapeHtml(item.desc)}</div>
              </div>
            </div>
          </div>
          <div class="boutique-reward-pill">✨ ${escapeHtml(item.rewardLabel)}</div>
          <button class="btn ${btnCls} btn-sm boutique-buy-btn"
                  data-bid="${item.id}" data-boutique-cd="${item.id}"
                  ${left > 0 || cantAfford ? 'disabled' : ''}>
            ${left > 0 ? `⏱ Dostępne za ${E.formatTime(left)}` : buyLabel}
          </button>
        </div>`;
    };

    const panel = document.getElementById('content-panel');
    panel.innerHTML = `
      <div class="panel-card ${animate ? 'panel-enter' : ''}">
        <div class="panel-header">
          <h2>🥂 Królewskie Spa, Butik &amp; Salon Diamentów</h2>
          <span class="small-note">Masz <strong style="color:var(--gold-light);">${s.coins} monet</strong> oraz <strong style="color:#a8ecff;">${s.diamonds} 💎</strong> — rozpieszczaj siebie, obdarowuj bliskich i korzystaj z Salonu Diamentów!</span>
        </div>

        <div class="boutique-section">
          <div class="boutique-section-head">
            <h3>💅 Królewskie Spa, Sesje Vogue &amp; Bale</h3>
            <span class="small-note">Zamień monety na EXP, Popularność IG, Diamenty i prestiż!</span>
          </div>
          <div class="boutique-grid">
            ${spaItems.map(i => renderCard(i, 'btn-rose')).join('')}
          </div>
        </div>

        <div class="boutique-section">
          <div class="boutique-section-head">
            <h3>🎁 Luksusowy Butik Prezentów dla Postaci</h3>
            <span class="small-note">⏱️ Wspólny limit: <strong>1 prezent co 5 minut</strong>${sharedGiftLeft > 0 ? ` — kolejny za <strong data-live-timer="boutique_gift_cd">${E.formatTime(sharedGiftLeft)}</strong>` : ' — gotowy do zakupu!'}</span>
          </div>
          <div class="boutique-recipient-bar">
            <button class="btn btn-sm ${boutiqueGiftTarget === 'mommy' ? 'btn-rose' : 'btn-ghost'} boutique-target-btn" data-who="mommy">
              💋 Mamusia (${s.mommyRep} rep)
            </button>
            <button class="btn btn-sm ${boutiqueGiftTarget === 'caitlyn' ? 'btn-sapphire' : 'btn-ghost'} boutique-target-btn" data-who="caitlyn" ${s.level < 3 ? 'disabled' : ''}>
              ${s.level >= 3 ? `💙 Caitlyn (${s.caitlynRep} rep)` : '🔒 Caitlyn (Poz. 3)'}
            </button>
            ${E.isLeonUnlocked() ? `
              <button class="btn btn-sm ${boutiqueGiftTarget === 'leon' ? 'btn-leon' : 'btn-ghost'} boutique-target-btn" data-who="leon">
                🕶️ Leon (${s.leonRep || 0} rep)
              </button>` : ''}
          </div>
          <div class="boutique-grid">
            ${giftItems.map(i => renderCard(i, boutiqueGiftTarget === 'caitlyn' ? 'btn-sapphire' : (boutiqueGiftTarget === 'leon' ? 'btn-leon' : 'btn-gold'))).join('')}
          </div>
        </div>

        <div class="boutique-section">
          <div class="boutique-section-head">
            <h3>💎 Diamentowy Salon VIP (Wydawaj Diamenty!)</h3>
            <span class="small-note">Ekskluzywne usługi za 💎: bilety VIP, kampania IG, reset cooldownów, diamentowa broszka i złote Spa dla pupili!</span>
          </div>
          <div class="boutique-grid">
            ${diaItems.map(i => renderCard(i, 'btn-sapphire', 'diamond-salon')).join('')}
          </div>
        </div>

        <div class="boutique-section" style="margin-bottom:0;">
          <div class="boutique-section-head">
            <h3>🏦 Kantor Pałacowy (Natychmiastowa Wymiana Monet)</h3>
            <span class="small-note">Bez limitów czasu — wymieniaj nadwyżki monet na Diamenty i Bilety Kasyna!</span>
          </div>
          <div class="boutique-grid">
            ${exchItems.map(i => renderCard(i, 'btn-emerald', 'exchange')).join('')}
          </div>
        </div>
      </div>
    `;

    panel.querySelectorAll('.boutique-target-btn').forEach(btn => {
      btn.onclick = () => {
        boutiqueGiftTarget = btn.dataset.who;
        renderBoutiqueTab(false);
      };
    });
    panel.querySelectorAll('.boutique-buy-btn').forEach(btn => {
      btn.onclick = () => {
        const res = E.buyBoutiqueActivity(btn.dataset.bid, boutiqueGiftTarget);
        if (!res.ok) E.pushNotification('Spa & Butik', res.msg, 'danger');
        else if (Sfx) Sfx.playCoin();
        renderAll();
      };
    });
  }

  // -------------------- ROUTING & DYNAMIC SOUNDTRACK --------------------
  function updateMusicHud() {
    const btn = document.getElementById('btn-music');
    if (!btn || !Sfx) return;
    const info = Sfx.getInfo();
    btn.classList.toggle('muted', info.muted);
    btn.innerHTML = info.muted
      ? `🔇 <span id="hud-music-label">Wyciszona</span>`
      : `${info.icon} <span id="hud-music-label">${escapeHtml(info.label)}</span>`;
  }

  function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll('.nav-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    if (Sfx) {
      Sfx.setMoodForTab(tab);
      updateMusicHud();
    }
    renderContentPanel(true);
  }

  function renderContentPanel(animate = false) {
    if (activeTab !== 'wardrobe') {
      lastWardrobeKey = null;
      if (Doll.cancelPendingThumbs) Doll.cancelPendingThumbs();
    }
    if (activeTab !== 'lookbook') lastLookbookKey = null;
    if (activeTab !== 'instagram') lastInstagramKey = null;
    if (activeTab === 'wardrobe') renderWardrobeTab(animate);
    else if (activeTab === 'lookbook') renderLookbookTab(animate);
    else if (activeTab === 'instagram') renderInstagramTab(animate);
    else if (activeTab === 'mommy') renderMommyTab(animate);
    else if (activeTab === 'caitlyn') renderCaitlynTab(animate);
    else if (activeTab === 'leon') renderLeonTab(animate);
    else if (activeTab === 'gertruda') renderGertrudaTab(animate);
    else if (activeTab === 'joe') renderJoeTab(animate);
    else if (activeTab === 'violet') renderVioletTab(animate);
    else if (activeTab === 'casino') renderCasinoTab(animate);
    else if (activeTab === 'boutique') renderBoutiqueTab(animate);
    else if (activeTab === 'pets') renderPetsTab(animate);
  }

  function renderAll() {
    scheduleRender(true, true);
  }

  // -------------------- BOOTSTRAP --------------------
  function init() {
    document.getElementById('hud-coin-ico').innerHTML = COIN_ICO;
    document.getElementById('cost-coin-ico').innerHTML = COIN_ICO;
    document.getElementById('hud-ticket-ico').innerHTML = TICKET_ICO;

    // Natychmiastowe wczytanie bazy lalki do pamięci Canvas + aktywnego tła
    if (Doll.preloadBase) Doll.preloadBase('assets/doll-base.png?v=2.12.3');
    const curBg = World.BACKDROPS.find(b => b.id === E.getState().backdropId) || World.BACKDROPS[0];
    if (curBg) { const img = new Image(); img.src = curBg.img; }
    const warmExtraAssets = () => {
      const conn = navigator && navigator.connection;
      if (conn && conn.saveData) return;
      World.BACKDROPS.forEach(b => {
        if (curBg && b.id === curBg.id) return;
        const img = new Image();
        img.decoding = 'async';
        img.src = b.img;
      });
      if (Doll.preloadBase) Doll.preloadBase('assets/doll-base-lingerie.png?v=2.12.3');
    };
    if (typeof requestIdleCallback === 'function') requestIdleCallback(warmExtraAssets, { timeout: 3000 });
    else setTimeout(warmExtraAssets, 2200);

    // Pointer-down guard: background ticks NEVER destroy DOM while user is clicking (eliminates dropped clicks!)
    window.addEventListener('pointerdown', () => {
      isPointerDown = true;
      if (pointerDownSafetyTimer) clearTimeout(pointerDownSafetyTimer);
      pointerDownSafetyTimer = setTimeout(() => {
        isPointerDown = false;
        flushPendingBgRender();
      }, 1500);
    }, { capture: true, passive: true });
    const releasePointer = () => {
      if (pointerDownSafetyTimer) { clearTimeout(pointerDownSafetyTimer); pointerDownSafetyTimer = null; }
      isPointerDown = false;
      if (pendingBgRender) setTimeout(flushPendingBgRender, 0);
    };
    window.addEventListener('pointerup', releasePointer, { capture: true, passive: true });
    window.addEventListener('pointercancel', releasePointer, { capture: true, passive: true });

    initAmbientSparkles();
    applyAnimationsFlag();

    E.setToastHandler(showToast);
    E.subscribe((_state, source) => {
      if (source === 'tick' && isPointerDown) {
        pendingBgRender = true;
        return;
      }
      const skipPanelOnTick = source === 'tick' && (activeTab === 'casino' || activeTab === 'boutique');
      scheduleRender(!skipPanelOnTick, false);
    });

    document.querySelectorAll('.nav-tab').forEach(btn => { btn.onclick = () => switchTab(btn.dataset.tab); });
    const contentPanelEl = document.getElementById('content-panel');
    if (contentPanelEl) {
      contentPanelEl.addEventListener('click', (e) => {
        const gBtn = e.target.closest('.btn-goto-char-gift');
        if (!gBtn) return;
        if (gBtn.dataset.cat) activeCategory = gBtn.dataset.cat;
        switchTab('wardrobe');
      });
    }
    const musicBtn = document.getElementById('btn-music');
    if (musicBtn && Sfx) {
      Sfx.setListener(updateMusicHud);
      updateMusicHud();
      musicBtn.onclick = () => { Sfx.toggleMute(); updateMusicHud(); };
    }
    document.getElementById('btn-clear-outfit').onclick = () => { E.clearOutfit(); renderAll(); };
    const buyOutfitBtn = document.getElementById('btn-buy-outfit');
    if (buyOutfitBtn) {
      buyOutfitBtn.onclick = () => {
        const r = E.buyCurrentOutfit();
        if (!r.ok) {
          E.pushNotification('Zakup stroju', r.msg, 'danger');
        } else {
          triggerStageSparkleBurst();
          if (Sfx) Sfx.playCoin();
        }
        renderAll();
      };
    }
    document.getElementById('btn-save-outfit').onclick = () => {
      if (Object.keys(E.getState().equipped).length === 0) {
        E.pushNotification('Lookbook', 'Najpierw załóż choć jeden element stroju!', 'danger');
        return;
      }
      openModal(`
        <h2 style="color:var(--gold-light);margin-bottom:8px;">💾 Zapisz Strój w Lookbooku</h2>
        <p class="muted" style="margin-bottom:12px;">Zapisanie stylizacji w Lookbooku jest całkowicie <strong style="color:var(--emerald);">bezpłatne</strong> (za ubrania płacisz osobnym przyciskiem „Kup strój”).</p>
        <input id="save-look-name" type="text" placeholder="Nazwa stylizacji" style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--border-gold);background:rgba(255,255,255,0.08);color:#fff;margin-bottom:14px;font-size:0.9rem;" />
        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button class="btn btn-ghost" id="save-cancel">Anuluj</button>
          <button class="btn btn-rose" id="save-confirm">📸 Zapisz w Lookbooku</button>
        </div>
      `);
      document.getElementById('save-cancel').onclick = closeModal;
      document.getElementById('save-confirm').onclick = () => {
        const name = document.getElementById('save-look-name').value;
        const r = E.saveOutfitOnly(name);
        closeModal();
        if (!r.ok) E.pushNotification('Nie można zapisać stroju', r.msg, 'danger');
        else if (Sfx) Sfx.playEquip();
        renderAll();
      };
    };

    document.getElementById('btn-changelog').onclick = openChangelogModal;
    document.getElementById('btn-settings').onclick = openSettingsModal;
    const ideasBtn = document.getElementById('btn-ideas');
    if (ideasBtn) ideasBtn.onclick = openFeedbackModal;
    const pauseBtn = document.getElementById('btn-pause');
    if (pauseBtn) pauseBtn.onclick = () => { E.togglePause(); renderAll(); };
    const resumeBannerBtn = document.getElementById('btn-resume-banner');
    if (resumeBannerBtn) resumeBannerBtn.onclick = () => { E.togglePause(); renderAll(); };
    const phoneBtn = document.getElementById('btn-phone');
    if (phoneBtn) phoneBtn.onclick = () => {
      const pd = document.getElementById('phone-drawer');
      if (pd && pd.classList.contains('hidden')) openPhoneDrawer();
      else if (pd) pd.classList.add('hidden');
    };
    const closePhoneBtn = document.getElementById('close-phone-drawer');
    if (closePhoneBtn) closePhoneBtn.onclick = () => {
      const pd = document.getElementById('phone-drawer');
      if (pd) pd.classList.add('hidden');
    };
    document.querySelectorAll('.phone-tab').forEach(tb => {
      tb.onclick = () => {
        activePhoneTab = tb.dataset.ptab;
        renderPhoneDrawer();
      };
    });
    document.getElementById('btn-notif-drawer').onclick = () => {
      const nd = document.getElementById('notif-drawer');
      if (!nd) return;
      nd.classList.toggle('hidden');
      if (!nd.classList.contains('hidden')) renderNotifDrawer(true);
    };
    document.getElementById('close-notif-drawer').onclick = () => { document.getElementById('notif-drawer').classList.add('hidden'); };
    const clearNotifsBtn = document.getElementById('btn-clear-notifs');
    if (clearNotifsBtn) clearNotifsBtn.onclick = () => { E.clearNotifications(); renderNotifDrawer(true); renderAll(); };
    document.getElementById('modal-overlay').onclick = (e) => { if (e.target.id === 'modal-overlay') closeModal(); };

    E.tick();
    renderHudAndStage();
    renderContentPanel(false);

    // LIVE 1-second timer ticker — pomija pracę gdy karta jest ukryta i aktualizuje tylko widoczne liczniki!
    setInterval(() => {
      if (document.hidden) return;
      const s = E.getState();
      if (s.isPaused) return;
      const now = E.getNow();

      // 1. Accepted active task deadline pills
      document.querySelectorAll('[data-task-timer="mommy_regular"]').forEach(el => {
        if (s.activeMommyTask && s.activeMommyTask.accepted && s.activeMommyTask.expiresAt) {
          el.textContent = '⏱ ' + E.formatTime(Math.max(0, Math.ceil((s.activeMommyTask.expiresAt - now) / 1000)));
        }
      });
      document.querySelectorAll('[data-task-timer="caitlyn"]').forEach(el => {
        if (s.activeCaitlynTask && s.activeCaitlynTask.accepted && s.activeCaitlynTask.expiresAt) {
          el.textContent = '⏱ ' + E.formatTime(Math.max(0, Math.ceil((s.activeCaitlynTask.expiresAt - now) / 1000)));
        }
      });
      document.querySelectorAll('[data-task-timer="leon"]').forEach(el => {
        if (s.activeLeonTask && s.activeLeonTask.accepted && s.activeLeonTask.expiresAt) {
          el.textContent = '⏱ ' + E.formatTime(Math.max(0, Math.ceil((s.activeLeonTask.expiresAt - now) / 1000)));
        }
      });
      document.querySelectorAll('[data-task-timer="violet"]').forEach(el => {
        if (s.activeVioletTask && s.activeVioletTask.accepted && s.activeVioletTask.expiresAt) {
          el.textContent = '⏱ ' + E.formatTime(Math.max(0, Math.ceil((s.activeVioletTask.expiresAt - now) / 1000)));
        }
      });
      document.querySelectorAll('[data-task-timer="favorite_quest"]').forEach(el => {
        if (s.activeFavoriteQuest && s.activeFavoriteQuest.accepted && s.activeFavoriteQuest.expiresAt) {
          el.textContent = '⏱ ' + E.formatTime(Math.max(0, Math.ceil((s.activeFavoriteQuest.expiresAt - now) / 1000)));
        }
      });

      // 2. ALL waiting/cooldown timers across Mamusia, Caitlyn, Leon, Gertruda, Joe & Violet (live every second!)
      const liveValues = {
        mommy_next_task: Math.max(0, Math.ceil((s.timers.nextMommyTaskAt - now) / 1000)),
        mommy_next_story: Math.max(0, Math.ceil((s.timers.nextMommyStoryAt - now) / 1000)),
        mommy_next_date: Math.max(0, Math.ceil((s.timers.nextMommyDateAt - now) / 1000)),
        mommy_dlg_cd: Math.max(0, Math.ceil((s.timers.mommyDialogueCdUntil - now) / 1000)),
        caitlyn_next_task: Math.max(0, Math.ceil((s.timers.nextCaitlynTaskAt - now) / 1000)),
        caitlyn_next_date: Math.max(0, Math.ceil((s.timers.nextCaitlynDateAt - now) / 1000)),
        caitlyn_flirt_cd: Math.max(0, Math.ceil((s.timers.caitlynFlirtCdUntil - now) / 1000)),
        leon_next_task: Math.max(0, Math.ceil(((s.timers.nextLeonTaskAt || now) - now) / 1000)),
        leon_next_date: Math.max(0, Math.ceil(((s.timers.nextLeonDateAt || now) - now) / 1000)),
        leon_dlg_cd: Math.max(0, Math.ceil(((s.timers.leonDialogueCdUntil || 0) - now) / 1000)),
        joe_dlg_cd: Math.max(0, Math.ceil(((s.timers.joeDialogueCdUntil || 0) - now) / 1000)),
        joe_next_sighting: Math.max(0, Math.ceil(((s.timers.nextJoeSightingAt || now) - now) / 1000)),
        gertruda_next: Math.max(0, Math.ceil((s.timers.nextGertrudaAt - now) / 1000)),
        gertruda_taunt_cd: Math.max(0, Math.ceil(((s.timers.gertrudaTauntCdUntil || 0) - now) / 1000)),
        violet_next_duel: Math.max(0, Math.ceil(((s.timers.nextVioletDuelAt || now) - now) / 1000)),
        violet_taunt_cd: Math.max(0, Math.ceil(((s.timers.violetTauntCdUntil || 0) - now) / 1000)),
        violet_next_task: Math.max(0, Math.ceil(((s.timers.nextVioletTaskAt || now) - now) / 1000)),
        vip_next_quest: Math.max(0, Math.ceil(((s.timers.nextVipQuestAt || now) - now) / 1000)),
        fav_next_quest: Math.max(0, Math.ceil(((s.timers.nextFavoriteQuestAt || now) - now) / 1000)),
        boutique_gift_cd: Math.max(0, Math.ceil((((s.timers && s.timers.boutiqueGiftCdUntil) || 0) - now) / 1000))
      };
      const phoneDrawerEl = document.getElementById('phone-drawer');
      if (phoneDrawerEl && !phoneDrawerEl.classList.contains('hidden')) {
        const phoneClock = document.getElementById('phone-clock');
        if (phoneClock) phoneClock.textContent = new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
      }
      if (activeTab !== 'wardrobe' && activeTab !== 'lookbook' && activeTab !== 'instagram' && activeTab !== 'casino') {
        document.querySelectorAll('[data-live-timer]').forEach(el => {
          const key = el.dataset.liveTimer;
          if (Object.prototype.hasOwnProperty.call(liveValues, key)) {
            el.textContent = E.formatTime(liveValues[key]);
          }
        });
      }

      // 3. Auto-clear previous dialogue reply & reveal fresh dialogue right when cooldown hits 0 (never mid-click!)
      if (!isPointerDown) {
        if (mommyDlgWasCooling && liveValues.mommy_dlg_cd <= 0) {
          mommyDlgWasCooling = false;
          mommyReplyFeedback = null;
          if (activeTab === 'mommy') renderMommyTab(false);
        }
        if (caitlynFlirtWasCooling && liveValues.caitlyn_flirt_cd <= 0) {
          caitlynFlirtWasCooling = false;
          caitlynReplyFeedback = null;
          if (activeTab === 'caitlyn') renderCaitlynTab(false);
        }
        if (leonDlgWasCooling && liveValues.leon_dlg_cd <= 0) {
          leonDlgWasCooling = false;
          leonReplyFeedback = null;
          if (activeTab === 'leon') renderLeonTab(false);
        }
        if (joeDlgWasCooling && liveValues.joe_dlg_cd <= 0) {
          joeDlgWasCooling = false;
          joeReplyFeedback = null;
          if (activeTab === 'joe') renderJoeTab(false);
        }
        if (violetTauntWasCooling && liveValues.violet_taunt_cd <= 0) {
          violetTauntWasCooling = false;
          violetReplyFeedback = null;
          if (activeTab === 'violet') renderVioletTab(false);
        }
      }

      // 4. Live Rose button cooldowns
      const roseBtn = document.getElementById('btn-give-rose');
      if (roseBtn) {
        const left = Math.max(0, Math.ceil((s.timers.roseCooldownUntil - now) / 1000));
        roseBtn.disabled = left > 0;
        roseBtn.textContent = left > 0 ? `🌹 Podaruj różę — ${E.formatTime(left)}` : '🌹 Podaruj różę';
      }
      const cRoseBtn = document.getElementById('btn-give-cait-rose');
      if (cRoseBtn) {
        const left = Math.max(0, Math.ceil((s.timers.caitlynRoseCdUntil - now) / 1000));
        cRoseBtn.disabled = left > 0;
        cRoseBtn.textContent = left > 0 ? `🌹 Podaruj różę — ${E.formatTime(left)}` : '🌹 Podaruj różę';
      }
      const lRoseBtn = document.getElementById('btn-give-leon-rose');
      if (lRoseBtn) {
        const left = Math.max(0, Math.ceil(((s.timers.leonRoseCdUntil || 0) - now) / 1000));
        lRoseBtn.disabled = left > 0;
        lRoseBtn.textContent = left > 0 ? `🤍🌹 Podaruj białą różę — ${E.formatTime(left)}` : '🤍🌹 Podaruj białą różę';
      }
      ['mommy', 'caitlyn', 'leon'].forEach(w => {
        const gBtn = document.getElementById(`btn-vip-gesture-${w}`);
        if (gBtn) {
          const cdKey = w === 'caitlyn' ? 'caitlynVipGestureCdUntil' : (w === 'leon' ? 'leonVipGestureCdUntil' : 'mommyVipGestureCdUntil');
          const left = Math.max(0, Math.ceil(((s.timers[cdKey] || 0) - now) / 1000));
          gBtn.disabled = left > 0;
          gBtn.textContent = left > 0 ? `💌 Czuły gest związku — ${E.formatTime(left)}` : '💌 Czuły gest związku';
        }
        const fgBtn = document.getElementById(`btn-fav-gesture-${w}`);
        if (fgBtn) {
          const left = Math.max(0, Math.ceil(((s.timers.favoriteGestureCdUntil || 0) - now) / 1000));
          fgBtn.disabled = left > 0;
          fgBtn.textContent = left > 0 ? `👑 Gest Faworyta — ${E.formatTime(left)}` : '👑 Gest Faworyta';
        }
      });

      // 5. Live Boutique & Cold Reach-Out cooldown timers (tylko na właściwych zakładkach!)
      if (activeTab === 'boutique') {
        const bCds = (s.timers && s.timers.boutiqueCds) || {};
        const sharedGiftUntilLive = (s.timers && s.timers.boutiqueGiftCdUntil) || 0;
        document.querySelectorAll('[data-boutique-cd]').forEach(btn => {
          const id = btn.dataset.boutiqueCd;
          const item = (World.BOUTIQUE_ITEMS || []).find(x => x.id === id);
          if (!item) return;
          const cdTarget = item.group === 'gifts' ? sharedGiftUntilLive : (bCds[id] || 0);
          const left = Math.max(0, Math.ceil((cdTarget - now) / 1000));
          const isDia = (item.diamondCost || 0) > 0;
          const canAfford = isDia ? (s.diamonds >= item.diamondCost) : (s.coins >= item.cost);
          if (left > 0) {
            btn.disabled = true;
            btn.textContent = `⏱ Dostępne za ${E.formatTime(left)}`;
          } else if (btn.disabled && canAfford) {
            btn.disabled = false;
            btn.innerHTML = isDia ? `💎 Wydaj ${item.diamondCost} 💎` : `${COIN_ICO} Wydaj ${item.cost} monet`;
          }
        });
      }
      if (activeTab === 'mommy' || activeTab === 'caitlyn' || activeTab === 'leon') {
        const rCds = (s.timers && s.timers.reachoutCds) || {};
        document.querySelectorAll('[data-reachout-cd]').forEach(btn => {
          const key = btn.dataset.reachoutCd;
          const actId = btn.dataset.act;
          const act = (World.COLD_REACHOUT_ACTIONS || []).find(x => x.id === actId);
          if (!act) return;
          const left = Math.max(0, Math.ceil(((rCds[key] || 0) - now) / 1000));
          if (left > 0) {
            btn.disabled = true;
            btn.textContent = `⏱ Poczekaj ${E.formatTime(left)}`;
          } else if (btn.disabled && (act.cost <= 0 || s.coins >= act.cost)) {
            btn.disabled = false;
            btn.textContent = `${act.icon} Zaczep (+${act.rep} rep)`;
          }
        });
      }
    }, 1000);

    if (E.shouldShowChangelog()) openChangelogModal();
  }

  window.addEventListener('DOMContentLoaded', init);
})();
