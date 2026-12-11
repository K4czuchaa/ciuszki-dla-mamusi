// ============================================================================
// CIUSZKI DLA MAMUSI — CORE GAME ENGINE (v1.2)
// - Auto-rolling Date Invitations with interactive screen notification accept!
// - Caitlyn mirrors Mommy mechanics (auto dates, rose 5-min cd, +5 tickets, 5-min task timer)
// - Pet Food Shop + Pet Inventory (berries, gourmet food, vet snacks, medicine)
// - Instagram feed with character likes, comments & reputation replies!
// - 5-horse racing with +30 coins win payout!
// ============================================================================
// Sugar Mommy internal character note: 22 lata, fryzura wolf cut (ukryte przed UI)
// Gertruda internal note: Zła matka Roszpunki (ukryte przed UI)
// Joe internal note: Stalker wzorowany na Joe Goldbergu z serialu „You” (ukryte przed UI)
// Violet internal note: Vi z Arcane — tajna postać odblokowywana przy 100 rep u Caitlyn (ukryte przed UI)

window.GameEngine = (function () {
  const SAVE_KEY = 'royal_atelier_save_v1';
  const VERSION_KEY = 'royal_atelier_changelog_seen';

  const INTERVALS = {
    MOMMY_TASK: 10 * 60 * 1000,         // Co 10 minut
    MOMMY_TASK_DEADLINE: 10 * 60 * 1000,// 10 minut na wykonanie po akceptacji
    MOMMY_STORY: 60 * 60 * 1000,        // Co 1 godzinę (od 150 reputacji)
    MOMMY_DATE: 30 * 60 * 1000,         // Co 30 minut (od 100 reputacji)
    ROSE_CD: 5 * 60 * 1000,             // Cooldown 5 minut na dawanie róż
    CAITLYN_TASK: 30 * 60 * 1000,       // Co 30 minut
    CAITLYN_TASK_DEADLINE: 10 * 60 * 1000, // 10 minut na wykonanie po akceptacji
    CAITLYN_DATE: 30 * 60 * 1000,       // Co 30 minut (od 100 reputacji)
    LEON_TASK: 25 * 60 * 1000,          // Co 25 minut (od poziomu 5)
    LEON_TASK_DEADLINE: 10 * 60 * 1000, // 10 minut na wykonanie po akceptacji
    LEON_DATE: 30 * 60 * 1000,          // Co 30 minut (od 100 reputacji)
    BLIND_DATE_MIN: 15 * 60 * 1000,     // Tajne Spotkanie w Ciemno: losowo co 15-20 minut (od 10. poziomu, bez licznika w UI)
    BLIND_DATE_MAX: 20 * 60 * 1000,
    VIP_QUEST: 35 * 60 * 1000,          // Zadanie Specjalne Pełni Uczuć co 35 minut (po zostaniu parą VIP)
    VIP_EVENT: 22 * 60 * 1000,          // Wydarzenie Specjalne stopnia VIP co 22 minuty!
    VIP_GESTURE_CD: 10 * 60 * 1000,     // Czuły gest związku co 10 minut (po zostaniu parą VIP)
    FAVORITE_QUEST: 18 * 60 * 1000,     // Ekskluzywne Zadanie Faworyta co 18 minut
    FAVORITE_GESTURE_CD: 8 * 60 * 1000, // Wyjątkowy gest Faworyta co 8 minut
    GERTRUDA_DUEL: 3 * 60 * 1000,
    GERTRUDA_TAUNT_CD: 3 * 60 * 1000,   // Riposta z Gertrudą co 3 minuty
    JOE_SIGHTING: 8 * 60 * 1000,        // Co 8 minut tajemnicza wizyta/podarunek od Joe (po odblokowaniu)
    VIOLET_DUEL: 60 * 60 * 1000,        // Violet wyzywa raz na godzinę!
    VIOLET_TAUNT: 5 * 60 * 1000,        // Nowa uwaga Violet pojawia się co 5 minut!
    VIOLET_TASK: 20 * 60 * 1000,        // Co 20 minut nowe zadanie Violet (tylko diamenty + monety!)
    VIOLET_TASK_DEADLINE: 10 * 60 * 1000,
    VIOLET_CAITLYN_SCENE: 8 * 60 * 1000,// Co 8 minut interakcja Violet & Caitlyn (powiadomienie + Plotkara!)
    BOUTIQUE_GIFT_CD: 5 * 60 * 1000,    // Wspólny 5-minutowy cooldown dla Luksusowego Butiku Prezentów!
    PHONE_MSG: 8 * 60 * 1000,           // Spokojniejsze tempo: co 8 min nowa wiadomość na telefon
    PHONE_GOSSIP: 10 * 60 * 1000,       // Spokojniejsze tempo: co 10 min nowy artykuł w Plotkarze Pałacowej
    PET_DECAY_TICK: 35 * 1000
  };

  function expRequiredForLevel(level) {
    return Math.round(150 * Math.pow(1.28, Math.max(0, level - 1)));
  }

  function getNextBlindDateDelay() {
    const span = Math.max(60 * 1000, INTERVALS.BLIND_DATE_MAX - INTERVALS.BLIND_DATE_MIN);
    return INTERVALS.BLIND_DATE_MIN + Math.floor(Math.random() * span);
  }

  function sanitizePhoneReaction(val, fallback = 'Dziękuję za wiadomość! 💖') {
    if (typeof val !== 'string') return fallback;
    const trimmed = val.trim();
    if (!trimmed || trimmed === 'undefined' || trimmed === 'null') return fallback;
    return trimmed;
  }

  function normalizePhoneMsgs(arr) {
    if (!Array.isArray(arr)) return [];
    const W = window.GameWorld;
    const catalog = (W && Array.isArray(W.PHONE_MESSAGES)) ? W.PHONE_MESSAGES : [];
    return arr.slice(0, 30).map((m, idx) => {
      if (!m || typeof m !== 'object') return null;
      const tpl = m.id ? catalog.find(x => x.id === m.id) : null;
      const replies = Array.isArray(m.replies) && m.replies.length
        ? m.replies.map(r => ({ ...r }))
        : (!m.replied && !m.reacted && tpl && Array.isArray(tpl.replies) ? tpl.replies.map(r => ({ ...r })) : null);
      const fallbackReact = (tpl && tpl.reaction)
        || (replies && replies[0] && replies[0].text)
        || 'Dziękuję za wiadomość! 💖';
      return {
        ...m,
        entryId: m.entryId || m.id || ('pm_fix_' + idx),
        name: typeof m.name === 'string' ? m.name.replace(' (Joe)', '') : (m.name || 'Wiadomość'),
        avatar: m.avatar === 'assets/char-violet.svg' ? 'assets/char-violet.jpg' : (m.avatar !== undefined ? m.avatar : (tpl ? tpl.avatar : null)),
        icon: m.icon || (tpl ? tpl.icon : null) || null,
        creepy: Boolean(m.creepy || m.sender === 'unknown' || (tpl && tpl.creepy)),
        replies,
        reaction: sanitizePhoneReaction(m.reaction, fallbackReact),
        replied: Boolean(m.replied || m.reacted)
      };
    }).filter(Boolean);
  }

  function buildStarterPhoneMessages() {
    const W = window.GameWorld;
    if (!W || !Array.isArray(W.PHONE_MESSAGES)) return [];
    const t = new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
    return ['pm00'].map((id, idx) => {
      const m = W.PHONE_MESSAGES.find(x => x.id === id);
      if (!m) return null;
      return {
        entryId: 'pme_init_' + idx,
        id: m.id,
        sender: m.sender,
        name: m.name,
        avatar: m.avatar,
        icon: m.icon || null,
        creepy: Boolean(m.creepy),
        text: m.text,
        reaction: sanitizePhoneReaction(m.reaction),
        replies: Array.isArray(m.replies) ? m.replies.map(r => ({ ...r })) : null,
        replied: false,
        time: t
      };
    }).filter(Boolean);
  }

  function buildStarterGossipArticles() {
    const W = window.GameWorld;
    if (!W || !Array.isArray(W.GOSSIP_ARTICLES)) return [];
    const t = new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
    return ['gs01', 'gs10'].map((id, idx) => {
      const g = W.GOSSIP_ARTICLES.find(x => x.id === id);
      if (!g) return null;
      return {
        entryId: 'gse_init_' + idx,
        id: g.id,
        tag: g.tag,
        headline: g.headline,
        body: g.body,
        hot: g.hot,
        time: t
      };
    }).filter(Boolean);
  }

  function createDefaultState() {
    const now = Date.now();
    return {
      coins: 260,
      diamonds: 25,
      tokens: 4,
      level: 1,
      exp: 0,
      mommyRep: 15,
      caitlynRep: 0,
      leonRep: 0,
      joeObsession: 15,
      joe100EventPending: false,
      joe100VariantId: null,
      joe100LastVariantId: null,
      joe100LastEnding: null,
      joe100Completed: 0,
      joe100BadEndings: 0,
      vipTierQuestTriggered: {},
      pendingPopularityEvent: null,
      seenPopularityMilestones: [],
      lastPopularityEventId: null,
      giftedCharacterItems: [],
      violetUnlocked: false,
      violetTauntIdx: 0,
      relationshipMilestones: { mommy: 1, caitlyn: 1, leon: 1 },
      coupleStatus: { mommy: 'none', caitlyn: 'none', leon: 'none' },
      pendingProposal: { mommy: false, caitlyn: false, leon: false },
      priorityChar: 'mommy',
      favoriteAbandoned: { mommy: false, caitlyn: false, leon: false },
      igProfile: { username: 'blond_ksiezniczka', avatarType: 'preset', avatarPreset: 'crown', avatarDataUrl: null },
      igPopularity: 0,
      igFollowers: 120,
      isPaused: false,
      pausedAt: null,
      phoneMessages: buildStarterPhoneMessages(),
      gossipArticles: buildStarterGossipArticles(),
      phoneUnread: 1,
      premiumUnlocked: false,
      grandPrizeWon: false,
      petInventory: {
        crumbs: 2,    // Lekki przysmak (+5 najedzenia)
        berries: 3,   // Podstawowe jedzenie ze sklepu
        gourmet: 1,   // Wykwintna karma ze sklepu
        snacks: 2,    // Przekąski od weterynarza
        medicine: 0   // Lekarstwa od weterynarza
      },
      backdropId: 'boudoir',
      godMode: false,
      animationsEnabled: true,
      equipped: {
        hair: 'hair_hollywood_waves',
        fullDress: 'drs_aurora_pink',
        shoes: 'sho_rose_stilettos'
      },
      itemVariants: {},
      paidOutfitKey: null,
      savedOutfits: [],
      instagramPosts: [],
      usedIgCommentIds: [],
      dialogueBags: { mommy: [], caitlyn: [], leon: [], joe: [], violet: [], gertruda: [], currentMommyId: null, currentCaitlynId: null, currentLeonId: null, currentJoeId: null, currentVioletId: null, currentGertrudaId: null, lastMommyId: null, lastCaitlynId: null, lastLeonId: null, lastJoeId: null, lastVioletId: null, lastGertrudaId: null },
      ownedPets: {},
      activePetId: null,
      activeMommyTask: null,
      activeMommyStory: null,
      activeCaitlynTask: null,
      activeLeonTask: null,
      activeVioletTask: null,
      activeVipQuest: null,
      activeFavoriteQuest: null,
      pendingMommyDate: null,   // { locationId, appearedAt } — automatyczne zaproszenie
      pendingCaitlynDate: null, // { locationId, appearedAt } — automatyczne zaproszenie
      pendingLeonDate: null,    // { locationId, appearedAt } — automatyczne zaproszenie
      pendingBlindDate: null,   // { id, secretWho, appearedAt } — Tajne Spotkanie w Ciemno (TYLKO w powiadomieniach!)
      pendingVipEvent: null,    // { id, who, tier, appearedAt } — Wydarzenie Specjalne Stopnia VIP (Oficjalna Para / Bratnie Dusze / Wieczna Miłość)
      pendingJoeSighting: null, // { id, appearedAt } — tajemniczy podarunek / obserwacja od Joe
      gertrudaChallenge: null,
      violetChallenge: null,
      timers: {
        nextMommyTaskAt: now + 60 * 1000,   // Żadne zadanie nie startuje od razu przy starcie gry!
        nextMommyStoryAt: now + 90 * 1000,
        nextMommyDateAt: now + 60 * 1000,
        nextPopularityEventAt: 0,
        roseCooldownUntil: 0,
        caitlynRoseCdUntil: 0,
        leonRoseCdUntil: 0,
        mommyDialogueCdUntil: 0,
        nextCaitlynTaskAt: now + 60 * 1000,
        nextCaitlynDateAt: now + 60 * 1000,
        caitlynFlirtCdUntil: 0,
        nextLeonTaskAt: now + 60 * 1000,
        nextLeonDateAt: now + 60 * 1000,
        leonDialogueCdUntil: 0,
        joeDialogueCdUntil: 0,
        nextJoeSightingAt: now + 90 * 1000,
        nextGertrudaAt: now + 45 * 1000,
        nextVioletDuelAt: now + 60 * 60 * 1000,
        violetTauntCdUntil: 0,
        nextVioletTaskAt: now + 60 * 1000,
        nextVioletCaitlynSceneAt: now + 90 * 1000,
        boutiqueGiftCdUntil: 0,
        nextBlindDateAt: now + 60 * 1000,
        nextVipQuestAt: now + 60 * 1000,
        nextVipEventAt: now + 90 * 1000,
        mommyVipGestureCdUntil: 0,
        caitlynVipGestureCdUntil: 0,
        leonVipGestureCdUntil: 0,
        nextPhoneMsgAt: now + 5 * 60 * 1000,
        nextGossipAt: now + 7 * 60 * 1000,
        lastPetDecayAt: now
      },
      notifications: [],
      stats: { tasksCompleted: 0, storyCompleted: 0, duelsWon: 0, datesHad: 0, igPosts: 0 }
    };
  }

  let state = loadState();
  let listeners = [];
  let toastCallback = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const def = createDefaultState();
      // Migrate older medicineCount/snackCount smoothly into petInventory
      const inv = {
        ...def.petInventory,
        ...(parsed.petInventory || {})
      };
      if (!parsed.petInventory) {
        if (typeof parsed.medicineCount === 'number') inv.medicine = parsed.medicineCount;
        if (typeof parsed.snackCount === 'number') inv.snacks = parsed.snackCount;
      }
      const eq = { ...(parsed.equipped || def.equipped) };
      if (eq.hair === 'hair_high_ponytail' || eq.hair === 'hair_honey_bob') eq.hair = 'hair_hollywood_waves';
      const giftIdMap = {
        hnd_gift_mommy_rosegold: 'hnd_gift_mommy_gold',
        ear_gift_caitlyn_rosegold: 'ear_gift_caitlyn_gold',
        nck_gift_leon_rosegold: 'nck_gift_leon_gold'
      };
      Object.keys(eq).forEach(k => { if (giftIdMap[eq[k]]) eq[k] = giftIdMap[eq[k]]; });
      // Migracja starszych zapisów: przenieś rękawiczki/torebki z handAcc do nowych osobnych slotów gloves/bag!
      if (eq.handAcc && window.GameWardrobe && window.GameWardrobe.ITEM_MAP[eq.handAcc]) {
        const realSlot = window.GameWardrobe.ITEM_MAP[eq.handAcc].slot;
        if (realSlot !== 'handAcc') {
          eq[realSlot] = eq.handAcc;
          delete eq.handAcc;
        }
      }
      const normTask = (t) => {
        if (!t) return null;
        if (typeof t.accepted !== 'boolean') return { ...t, accepted: false, expiresAt: null };
        return t;
      };
      const mRep = typeof parsed.mommyRep === 'number' ? parsed.mommyRep : def.mommyRep;
      const cRep = typeof parsed.caitlynRep === 'number' ? parsed.caitlynRep : def.caitlynRep;
      const lRep = typeof parsed.leonRep === 'number' ? parsed.leonRep : def.leonRep;
      const loadedStory = normTask(parsed.activeMommyStory);
      const mStage = window.GameWorld && window.GameWorld.getRelationshipStage ? window.GameWorld.getRelationshipStage(mRep).stage : 1;
      const cStage = window.GameWorld && window.GameWorld.getRelationshipStage ? window.GameWorld.getRelationshipStage(cRep).stage : 1;
      const lStage = window.GameWorld && window.GameWorld.getRelationshipStage ? window.GameWorld.getRelationshipStage(lRep).stage : 1;
      const loadedCouple = { ...def.coupleStatus, ...(parsed.coupleStatus || {}) };
      if (loadedCouple.mommy === 'vip' && mRep < 200) loadedCouple.mommy = 'none';
      if (loadedCouple.caitlyn === 'vip' && cRep < 200) loadedCouple.caitlyn = 'none';
      if (loadedCouple.leon === 'vip' && lRep < 200) loadedCouple.leon = 'none';
      const loadedProp = { ...def.pendingProposal, ...(parsed.pendingProposal || {}) };
      const loadedLevel = typeof parsed.level === 'number' ? parsed.level : def.level;
      return {
        ...def,
        ...parsed,
        leonRep: lRep,
        coupleStatus: loadedCouple,
        pendingProposal: loadedProp,
        priorityChar: (parsed.priorityChar === 'caitlyn' || parsed.priorityChar === 'leon') ? parsed.priorityChar : 'mommy',
        favoriteAbandoned: { ...def.favoriteAbandoned, ...(parsed.favoriteAbandoned || {}) },
        igPopularity: typeof parsed.igPopularity === 'number' ? parsed.igPopularity : ((Array.isArray(parsed.instagramPosts) ? parsed.instagramPosts.length : 0) * 6),
        igFollowers: typeof parsed.igFollowers === 'number' ? parsed.igFollowers : (120 + (Array.isArray(parsed.instagramPosts) ? parsed.instagramPosts.length : 0) * 32),
        isPaused: Boolean(parsed.isPaused),
        pausedAt: parsed.isPaused ? (parsed.pausedAt || Date.now()) : null,
        activeMommyTask: normTask(parsed.activeMommyTask),
        activeMommyStory: (loadedStory && (loadedStory.accepted || mRep >= 150)) ? loadedStory : null,
        activeCaitlynTask: normTask(parsed.activeCaitlynTask),
        activeLeonTask: normTask(parsed.activeLeonTask),
        activeVioletTask: normTask(parsed.activeVioletTask),
        activeVipQuest: normTask(parsed.activeVipQuest),
        activeFavoriteQuest: normTask(parsed.activeFavoriteQuest),
        pendingMommyDate: mRep >= 100 ? (parsed.pendingMommyDate || null) : null,
        pendingCaitlynDate: cRep >= 100 ? (parsed.pendingCaitlynDate || null) : null,
        pendingLeonDate: lRep >= 100 ? (parsed.pendingLeonDate || null) : null,
        pendingBlindDate: loadedLevel >= 10 ? (parsed.pendingBlindDate || null) : null,
        pendingVipEvent: (parsed.pendingVipEvent && loadedCouple[parsed.pendingVipEvent.who] === 'vip') ? parsed.pendingVipEvent : null,
        joe100EventPending: Boolean(parsed.joe100EventPending || (parsed.joeObsession || 0) >= 100),
        joe100VariantId: parsed.joe100VariantId || null,
        joe100LastVariantId: parsed.joe100LastVariantId || null,
        joe100LastEnding: parsed.joe100LastEnding || null,
        joe100Completed: parsed.joe100Completed || 0,
        joe100BadEndings: parsed.joe100BadEndings || 0,
        vipTierQuestTriggered: (parsed.vipTierQuestTriggered && typeof parsed.vipTierQuestTriggered === 'object') ? { ...parsed.vipTierQuestTriggered } : {},
        pendingPopularityEvent: parsed.pendingPopularityEvent || null,
        seenPopularityMilestones: Array.isArray(parsed.seenPopularityMilestones) ? parsed.seenPopularityMilestones.slice() : [],
        lastPopularityEventId: parsed.lastPopularityEventId || null,
        giftedCharacterItems: Array.isArray(parsed.giftedCharacterItems)
          ? Array.from(new Set(parsed.giftedCharacterItems.map(id => giftIdMap[id] || id)))
          : [],
        igProfile: { ...def.igProfile, ...(parsed.igProfile || {}) },
        violetUnlocked: Boolean(parsed.violetUnlocked || cRep >= 100),
        violetChallenge: parsed.violetChallenge || null,
        violetTauntIdx: typeof parsed.violetTauntIdx === 'number' ? parsed.violetTauntIdx : 0,
        relationshipMilestones: {
          mommy: Math.max(mStage, (parsed.relationshipMilestones && parsed.relationshipMilestones.mommy) || 1),
          caitlyn: Math.max(cStage, (parsed.relationshipMilestones && parsed.relationshipMilestones.caitlyn) || 1),
          leon: Math.max(lStage, (parsed.relationshipMilestones && parsed.relationshipMilestones.leon) || 1)
        },
        phoneMessages: Array.isArray(parsed.phoneMessages) && parsed.phoneMessages.length ? normalizePhoneMsgs(parsed.phoneMessages) : def.phoneMessages,
        gossipArticles: Array.isArray(parsed.gossipArticles) && parsed.gossipArticles.length ? parsed.gossipArticles.slice(0, 24) : def.gossipArticles,
        phoneUnread: typeof parsed.phoneUnread === 'number' ? parsed.phoneUnread : def.phoneUnread,
        petInventory: inv,
        equipped: eq,
        itemVariants: { ...(parsed.itemVariants || {}) },
        joeObsession: typeof parsed.joeObsession === 'number' ? Math.max(0, Math.min(100, parsed.joeObsession)) : def.joeObsession,
        pendingJoeSighting: parsed.pendingJoeSighting || null,
        ownedPets: { ...(parsed.ownedPets || {}) },
        instagramPosts: Array.isArray(parsed.instagramPosts) ? parsed.instagramPosts.slice(0, 20) : [],
        usedIgCommentIds: Array.isArray(parsed.usedIgCommentIds) ? parsed.usedIgCommentIds : [],
        dialogueBags: { ...def.dialogueBags, ...(parsed.dialogueBags || {}) },
        timers: { ...def.timers, ...(parsed.timers || {}) },
        stats: { ...def.stats, ...(parsed.stats || {}) },
        notifications: Array.isArray(parsed.notifications) ? parsed.notifications.slice(0, 40) : []
      };
    } catch (e) {
      return createDefaultState();
    }
  }

  let saveTimer = null;
  let saveIdleId = null;
  let saveDirty = false;
  function flushSaveState(force = false) {
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
    if (saveIdleId && typeof cancelIdleCallback === 'function') { cancelIdleCallback(saveIdleId); saveIdleId = null; }
    if (!force && !saveDirty) return;
    saveDirty = false;
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function saveState() {
    saveDirty = true;
    if (saveTimer || saveIdleId) return;
    saveTimer = setTimeout(() => {
      saveTimer = null;
      if (typeof requestIdleCallback === 'function') {
        saveIdleId = requestIdleCallback(() => {
          saveIdleId = null;
          flushSaveState(false);
        }, { timeout: 1200 });
      } else {
        flushSaveState(false);
      }
    }, 450);
  }
  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('beforeunload', () => flushSaveState(false));
    window.addEventListener('pagehide', () => flushSaveState(false));
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) flushSaveState(false);
      else tick();
    });
  }

  function subscribe(fn) { listeners.push(fn); }
  function setToastHandler(fn) { toastCallback = fn; }
  function notifyChange(source = 'action') {
    saveState();
    listeners.forEach(fn => fn(state, source));
  }

  // -------------------- RIGHT-CORNER NOTIFICATIONS (WITH OPTIONAL INTERACTIVE ACTION!) --------------------
  function pushNotification(title, body, type = 'info', action = null, opts = {}) {
    const entry = {
      id: 'ntf_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      title,
      body,
      type,
      action, // e.g. { type: 'accept_date', who: 'mommy' | 'caitlyn', label: 'Zaakceptuj zaproszenie' }
      time: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
    };
    state.notifications.unshift(entry);
    if (state.notifications.length > 40) state.notifications.length = 40;
    if (toastCallback && !opts.silentToast) toastCallback(entry);
    notifyChange();
  }

  function clearNotifications() {
    state.notifications = [];
    notifyChange();
  }

  function cryptoRandomInt(max) {
    if (max <= 1) return 0;
    if (window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      return buf[0] % max;
    }
    return Math.floor(Math.random() * max);
  }

  function shuffleArrayCopy(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = cryptoRandomInt(i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // -------------------- PAUZA GRY (ZAMRAŻANIE CZASU I TIMERÓW) --------------------
  function getNow() {
    return (state.isPaused && state.pausedAt) ? state.pausedAt : Date.now();
  }

  function togglePause() {
    const realNow = Date.now();
    if (!state.isPaused) {
      state.isPaused = true;
      state.pausedAt = realNow;
      notifyChange();
      return { paused: true };
    }
    const delta = state.pausedAt ? Math.max(0, realNow - state.pausedAt) : 0;
    if (delta > 0 && state.timers) {
      Object.keys(state.timers).forEach(k => {
        if (typeof state.timers[k] === 'number' && state.timers[k] > 0) {
          state.timers[k] += delta;
        }
      });
      ['boutiqueCds', 'reachoutCds'].forEach(mapKey => {
        const mp = state.timers[mapKey];
        if (mp && typeof mp === 'object') {
          Object.keys(mp).forEach(sub => {
            if (typeof mp[sub] === 'number' && mp[sub] > 0) mp[sub] += delta;
          });
        }
      });
      ['activeMommyTask', 'activeCaitlynTask', 'activeLeonTask', 'activeVioletTask'].forEach(tk => {
        if (state[tk] && state[tk].expiresAt) state[tk].expiresAt += delta;
      });
    }
    state.isPaused = false;
    state.pausedAt = null;
    notifyChange();
    return { paused: false };
  }

  // -------------------- PROGRESJA ZWIĄZKÓW (100 / 150 / 250), OFICJALNA PARA, JOE, LEON & VIOLET --------------------
  function isVioletUnlocked() {
    return Boolean(state.violetUnlocked || state.caitlynRep >= 100);
  }
  function isJoeUnlocked() {
    return Boolean((state.igPopularity || 0) >= 30 || state.level >= 4);
  }
  function isLeonUnlocked() {
    return state.level >= 5;
  }
  function getCharRep(who) {
    if (who === 'caitlyn') return state.caitlynRep || 0;
    if (who === 'leon') return state.leonRep || 0;
    return state.mommyRep || 0;
  }
  function setCharRep(who, val) {
    if (who === 'caitlyn') state.caitlynRep = val;
    else if (who === 'leon') state.leonRep = val;
    else state.mommyRep = val;
  }
  function isCharacterCold(who) {
    return getCharRep(who) < 0;
  }
  function isVipUnlocked(who) {
    return getCharRep(who) >= 200 && Boolean(state.coupleStatus && state.coupleStatus[who] === 'vip');
  }
  function getActiveVipTier(who) {
    if (!isVipUnlocked(who)) return 0;
    const rep = getCharRep(who);
    if (rep >= 450) return 3;
    if (rep >= 340) return 2;
    return 1;
  }
  function hasOtherVipPartner(who) {
    const others = ['mommy', 'caitlyn', 'leon'].filter(k => k !== who);
    return others.find(k => isVipUnlocked(k)) || null;
  }
  function isVioletHappyAboutMommyCouple() {
    return isVipUnlocked('mommy') && !isVipUnlocked('caitlyn');
  }
  function isVioletFurious() {
    if (isVioletHappyAboutMommyCouple()) return false;
    return getPriorityChar() === 'caitlyn' || isVipUnlocked('caitlyn');
  }
  function getPriorityChar() {
    return (state.priorityChar === 'caitlyn' || state.priorityChar === 'leon') ? state.priorityChar : 'mommy';
  }
  function canSetPriorityChar(who) {
    if (who === 'mommy') return { ok: true };
    if (who === 'caitlyn') {
      if (state.level < 3) return { ok: false, msg: 'Caitlyn odblokowuje się na 3. poziomie.' };
      if ((state.caitlynRep || 0) < 150) return { ok: false, msg: `Aby faworyzować Caitlyn, musisz najpierw zdobyć 150 reputacji (Poziom Bliskości) — obecnie masz ${state.caitlynRep || 0} / 150.` };
      return { ok: true };
    }
    if (who === 'leon') {
      if (!isLeonUnlocked()) return { ok: false, msg: 'Leon pojawia się na 5. poziomie.' };
      if ((state.leonRep || 0) < 150) return { ok: false, msg: `Aby faworyzować Leona, musisz najpierw zdobyć 150 reputacji (Poziom Bliskości) — obecnie masz ${state.leonRep || 0} / 150.` };
      return { ok: true };
    }
    return { ok: false, msg: 'Nieznana postać.' };
  }
  function resetDialogueBagFor(who) {
    if (!state.dialogueBags) return;
    state.dialogueBags[who] = [];
    const ckMap = { mommy: 'currentMommyId', caitlyn: 'currentCaitlynId', leon: 'currentLeonId', joe: 'currentJoeId', violet: 'currentVioletId', gertruda: 'currentGertrudaId' };
    if (ckMap[who]) state.dialogueBags[ckMap[who]] = null;
  }
  function resetAllDialogueBags() {
    ['mommy', 'caitlyn', 'leon', 'joe', 'violet'].forEach(resetDialogueBagFor);
  }
  // AUTOMATYCZNE ROZSTANIE PONIŻEJ 200 REPUTACJI (v2.10.0):
  // Jeśli oficjalny partner spadnie poniżej 200 rep -> koniec oficjalnego związku BEZ spadku poniżej zera!
  // Pozostałe postacie przestają być zazdrosne o oficjalny związek, a przy ponownym 250 rep postać znów zapyta o związek!
  function checkOfficialCoupleCollapse(opts = {}) {
    if (!state.coupleStatus) return false;
    let collapsedAny = false;
    ['mommy', 'caitlyn', 'leon'].forEach(who => {
      if (state.coupleStatus[who] === 'vip' && getCharRep(who) < 200) {
        const curRep = getCharRep(who);
        state.coupleStatus[who] = 'none';
        if (state.pendingProposal) state.pendingProposal[who] = false;
        if (state.activeVipQuest && state.activeVipQuest.who === who) state.activeVipQuest = null;
        if (state.pendingVipEvent && state.pendingVipEvent.who === who) state.pendingVipEvent = null;
        if (state.relationshipMilestones) {
          state.relationshipMilestones[who] = curRep >= 150 ? 3 : (curRep >= 100 ? 2 : 1);
        }
        if (state.vipTierQuestTriggered) {
          delete state.vipTierQuestTriggered[who + '_1'];
          delete state.vipTierQuestTriggered[who + '_2'];
          delete state.vipTierQuestTriggered[who + '_3'];
        }
        collapsedAny = true;
        if (!opts.silent) {
          const nmInst = who === 'caitlyn' ? 'Caitlyn' : (who === 'leon' ? 'Leonem' : 'Mamusią');
          const nmNom = who === 'caitlyn' ? 'Caitlyn' : (who === 'leon' ? 'Leon' : 'Mamusia');
          pushNotification(
            `💔 Rozstanie z ${nmInst} (< 200 rep)`,
            `Reputacja spadła poniżej 200 (${curRep} pkt) — Wasz oficjalny związek wygasł (bez spadku poniżej zera). Postacie nie są już zazdrosne o oficjalny związek, a gdy znów zdobędziesz 250 rep, ${nmNom} zapyta Cię ponownie!`,
            'danger'
          );
        }
      }
    });
    if (collapsedAny) {
      resetAllDialogueBags();
    }
    return collapsedAny;
  }
  function setPriorityChar(who, opts = {}) {
    const check = canSetPriorityChar(who);
    if (!check.ok) return check;
    const prev = getPriorityChar();
    if (prev === who) return { ok: true };

    if (!state.favoriteAbandoned) state.favoriteAbandoned = { mommy: false, caitlyn: false, leon: false };
    state.priorityChar = who;
    state.favoriteAbandoned[who] = false;

    // Porzucenie dotychczasowego faworyta: MOCNY MINUS, tak aby spaść aż do poziomu Randki (~105 rep)!
    let prevLoss = 0;
    if (!opts.silentPenalty) {
      const curPrevRep = getCharRep(prev);
      const targetRep = curPrevRep > 105 ? Math.min(curPrevRep - 45, 105) : (curPrevRep - 40);
      prevLoss = Math.max(1, curPrevRep - targetRep);
      setCharRep(prev, targetRep);
      // Jeśli porzucony faworyt spadł poniżej 200 rep — automatyczne rozstanie z oficjalnego związku!
      checkOfficialCoupleCollapse();
      if (state.relationshipMilestones && targetRep < 150) {
        state.relationshipMilestones[prev] = targetRep >= 100 ? 2 : 1;
      }
      state.favoriteAbandoned[prev] = true;
      resetDialogueBagFor(prev);
      const prevName = prev === 'caitlyn' ? 'Caitlyn' : (prev === 'leon' ? 'Leon' : 'Mamusia');
      pushNotification(
        `💔 Porzuciłaś faworyta: ${prevName} (-${prevLoss} rep → ${targetRep} rep)`,
        `${prevName} jest głęboko zraniona zmianą faworyta — reputacja spadła aż do etapu Randki (${targetRep} rep)!`,
        'danger'
      );
    }

    // Usuń aktywne Zadanie Faworyta poprzedniej postaci i przygotuj nowe dla aktualnego faworyta!
    if (state.activeFavoriteQuest && state.activeFavoriteQuest.who !== who) {
      state.activeFavoriteQuest = null;
    }
    state.timers.nextFavoriteQuestAt = getNow() + 12 * 1000;
    resetDialogueBagFor(who);

    if (who === 'mommy') {
      pushNotification('👑 Nowy Faworyt: Mamusia!', 'Mamusia promienieje z dumy! Odblokowałaś jej ekskluzywne kwestie faworyta, specjalne zadania, gest faworyta (+10% rep, +15% monet i +2 💎 z zadań).', 'mommy');
    } else if (who === 'caitlyn') {
      pushNotification('👑 Nowy Faworyt: Caitlyn!', 'Caitlyn jest zachwycona i pełna dumy! Odblokowałaś jej ekskluzywne kwestie, Zadania Faworyta i premie (+10% rep, +15% monet, +2 💎 z zadań).', 'caitlyn');
      if (isVioletUnlocked()) {
        resetDialogueBagFor('violet');
        pushNotification('🔥 Violet wpada w furię!', 'Violet dowiedziała się, że faworyzujesz Caitlyn — od teraz będzie wobec Ciebie znacznie bardziej niemiła i agresywna!', 'violet', { type: 'goto_tab', tab: 'violet', label: '🥊 Sprawdź Violet' });
      }
    } else if (who === 'leon') {
      pushNotification('👑 Nowy Faworyt: Leon!', 'Leon uśmiecha się z dżentelmeńską dumą! Odblokowałaś jego ekskluzywne kwestie, Zadania Faworyta i premie (+10% rep, +15% monet, +2 💎 z zadań).', 'info');
    }
    notifyChange();
    return { ok: true, prev, prevLoss };
  }
  function getAnyVipPartner() {
    if (isVipUnlocked('mommy')) return 'mommy';
    if (state.level >= 3 && isVipUnlocked('caitlyn')) return 'caitlyn';
    if (isLeonUnlocked() && isVipUnlocked('leon')) return 'leon';
    return null;
  }

  function formatJoeJealousText(text, partnerKey) {
    if (!text || !partnerKey) return text || '';
    const forms = partnerKey === 'caitlyn'
      ? { nom: 'Caitlyn', acc: 'Caitlyn', inst: 'Caitlyn' }
      : (partnerKey === 'leon'
        ? { nom: 'Leon', acc: 'Leona', inst: 'Leonem' }
        : { nom: 'Mamusia', acc: 'Mamusię', inst: 'Mamusią' });
    return String(text)
      .replace(/z \{partner\}/g, `z ${forms.inst}`)
      .replace(/(skrzywdzić|oceniaj|tkniesz) \{partner\}/g, `$1 ${forms.acc}`)
      .replace(/\{partner\}/g, forms.nom);
  }

  // Poziom zaawansowania związku (0..5) używany do eskalacji zazdrości u pozostałych postaci!
  function getCharacterProgressRank(who) {
    const rep = getCharRep(who);
    if (rep < 100) return 0;
    if (isVipUnlocked(who)) {
      if (rep >= 450) return 5;
      if (rep >= 340) return 4;
      return 3;
    }
    if (rep >= 150) return 2;
    return 1;
  }

  // Oblicza eskalującą zazdrość danej postaci na podstawie najwyższego etapu relacji z INNYMI postaciami!
  function getJealousyLevelFor(targetChar) {
    const others = ['mommy', 'caitlyn', 'leon'].filter(k => {
      if (k === targetChar) return false;
      if (k === 'caitlyn' && state.level < 3) return false;
      if (k === 'leon' && !isLeonUnlocked()) return false;
      return true;
    });
    let bestRank = 0;
    let bestRival = null;
    others.forEach(k => {
      const r = getCharacterProgressRank(k);
      if (r > bestRank) { bestRank = r; bestRival = k; }
    });
    const labels = [
      'Brak zazdrości',
      'Lekka zazdrość (Etap Randki)',
      'Wyraźna zazdrość (Etap Bliskości)',
      'Głęboka zazdrość (Oficjalna Para VIP)',
      'Płonąca zazdrość (Głęboki Związek VIP)',
      'Skrajna zazdrość (Wieczna Więź VIP)'
    ];
    const actionPenalties = [0, 2, 4, 7, 10, 14];
    const catchMults = [1.0, 1.25, 1.50, 1.85, 2.15, 2.50];
    const rivalName = bestRival === 'caitlyn' ? 'Caitlyn' : (bestRival === 'leon' ? 'Leonem' : (bestRival === 'mommy' ? 'Mamusią' : ''));
    return {
      level: bestRank,
      rival: bestRival,
      rivalName,
      label: labels[bestRank] || labels[0],
      repPenaltyPerAction: actionPenalties[bestRank] || 0,
      catchMult: catchMults[bestRank] || 1.0
    };
  }

  // Fala zazdrości u pozostałych postaci przy wejściu na nowy etap relacji z `who`!
  function applyStageJealousyWave(who, stageLabel, repPenalty) {
    if (!repPenalty || repPenalty <= 0) return;
    const whoInst = who === 'caitlyn' ? 'Caitlyn' : (who === 'leon' ? 'Leonem' : 'Mamusią');
    const affected = [];
    ['mommy', 'caitlyn', 'leon'].forEach(other => {
      if (other === who) return;
      if (other === 'caitlyn' && state.level < 3) return;
      if (other === 'leon' && !isLeonUnlocked()) return;
      const cur = getCharRep(other);
      if (cur > -100) {
        const next = Math.max(-100, cur - repPenalty);
        setCharRep(other, next);
        resetDialogueBagFor(other);
        const oNm = other === 'caitlyn' ? 'Caitlyn' : (other === 'leon' ? 'Leon' : 'Mamusia');
        affected.push(`${oNm} (-${repPenalty} rep)`);
      }
    });
    if (affected.length) {
      pushNotification(
        `🔥 Fala zazdrości w pałacu (${stageLabel})!`,
        `Twoja coraz bliższa relacja z ${whoInst} wzbudziła zazdrość: ${affected.join(', ')}.`,
        'danger'
      );
      checkOfficialCoupleCollapse();
    }
  }

  // Zazdrość rywali o mniej ważne interakcje flirciarskie (róża, flirciarska odpowiedź w dialogu, randka, wyjście VIP):
  // 10% szans na to, że zazdrosna postać się o tym dowie — DOPIERO WTEDY naliczany jest minus reputacji (-loss rep)!
  function applyRomanticRippleJealousy(who, actionLabel = 'flirciarskiej interakcji', opts = {}) {
    const rank = getCharacterProgressRank(who);
    if (rank <= 0) return [];
    const penalties = [0, 2, 4, 7, 10, 14];
    const loss = penalties[rank] || 0;
    if (loss <= 0) return [];
    const chance = typeof opts.chance === 'number' ? opts.chance : 0.10;
    const whoInst = who === 'caitlyn' ? 'Caitlyn' : (who === 'leon' ? 'Leonem' : 'Mamusią');
    const noticed = [];

    ['mommy', 'caitlyn', 'leon'].forEach(other => {
      if (other === who) return;
      if (other === 'caitlyn' && state.level < 3) return;
      if (other === 'leon' && !isLeonUnlocked()) return;
      const cur = getCharRep(other);
      if (cur <= -100) return;
      if (Math.random() < chance) {
        setCharRep(other, Math.max(-100, cur - loss));
        const oNm = other === 'caitlyn' ? 'Caitlyn' : (other === 'leon' ? 'Leon' : 'Mamusia');
        noticed.push({ other, name: oNm, loss });
      }
    });

    if (noticed.length) {
      const summary = noticed.map(n => `${n.name} (-${n.loss} rep)`).join(', ');
      pushNotification(
        '🔥 Zazdrość w pałacu!',
        `Wieść o ${actionLabel} z ${whoInst} dotarła do zazdrosnych uszu: ${summary}!`,
        'danger'
      );
      checkOfficialCoupleCollapse();
    }
    return noticed;
  }

  function getRelationshipStage(who) {
    const rep = getCharRep(who);
    const st = window.GameWorld.getRelationshipStage(rep);
    // Etap 4 (Pełnia Uczuć VIP) wymaga oficjalnej akceptacji związku i utrzymuje się aż do spadku poniżej 200 rep!
    if (isVipUnlocked(who)) {
      return window.GameWorld.RELATIONSHIP_STAGES[3];
    }
    if (st.stage === 4) {
      return window.GameWorld.RELATIONSHIP_STAGES[2];
    }
    return st;
  }

  // Centralna funkcja zmiany reputacji:
  // - Gdy rep < 0 (chłodny dystans po odrzuceniu/rozstaniu/zdradzie): dodatnie przyrosty są bardzo małe (~25%, min +1) aż wyjdziemy na 0!
  // - Gdy rep >= 0: aktywny Królewski Szczeniaczek zwiększa lub (gdy zaniedbany!) ZMNIEJSZA zdobywaną reputację!
  function addCharacterRep(who, rawDelta, opts = {}) {
    if (!rawDelta) return 0;
    const prev = getCharRep(who);
    let actual = rawDelta;
    if (rawDelta > 0) {
      if (prev < 0 && !opts.exactRecovery) {
        actual = Math.max(1, Math.round(rawDelta * 0.25));
      } else if (prev >= 0) {
        const eff = getActivePetEffect();
        let mult = 1;
        if (eff && eff.type === 'rep' && eff.value !== 0) mult += eff.value / 100;
        if (who === getPriorityChar()) mult += 0.10; // +10% bonusu reputacji dla wybranego Faworyta!
        if (mult !== 1) actual = Math.max(1, Math.round(rawDelta * mult));
      }
    }
    const next = prev + actual;
    setCharRep(who, next);

    if (prev < 0 && next >= 0) {
      if (!state.coupleStatus) state.coupleStatus = { mommy: 'none', caitlyn: 'none', leon: 'none' };
      if (state.coupleStatus[who] === 'rejected') state.coupleStatus[who] = 'none';
      resetDialogueBagFor(who);
      const nm = who === 'caitlyn' ? 'Caitlyn' : (who === 'leon' ? 'Leon' : 'Mamusia');
      pushNotification(`🌤️ Lody z ${nm} puściły!`, 'Wróciłaś na 0 reputacji — od teraz relacja znów rozwija się w normalnym tempie!', who === 'leon' ? 'info' : who);
    }
    checkRelationshipMilestones();
    return actual;
  }

  function breakUpWith(who) {
    if (!isVipUnlocked(who)) return { ok: false, msg: 'Nie jesteś w oficjalnym związku z tą postacią.' };
    if (!state.coupleStatus) state.coupleStatus = { mommy: 'none', caitlyn: 'none', leon: 'none' };
    setCharRep(who, -100);
    state.coupleStatus[who] = 'rejected';
    if (who === 'mommy') state.pendingMommyDate = null;
    if (who === 'caitlyn') state.pendingCaitlynDate = null;
    if (who === 'leon') state.pendingLeonDate = null;
    if (state.activeVipQuest && state.activeVipQuest.who === who) state.activeVipQuest = null;
    if (state.activeFavoriteQuest && state.activeFavoriteQuest.who === who) state.activeFavoriteQuest = null;
    if (getPriorityChar() === who && who !== 'mommy') {
      state.priorityChar = 'mommy';
      if (state.favoriteAbandoned) state.favoriteAbandoned.mommy = false;
    }
    if (state.pendingProposal) state.pendingProposal[who] = false;
    if (state.relationshipMilestones) state.relationshipMilestones[who] = 1;
    syncVipTierQuestLocks();
    resetAllDialogueBags();
    const nm = who === 'caitlyn' ? 'Caitlyn' : (who === 'leon' ? 'Leonem' : 'Mamusią');
    pushNotification(
      `💔 Zakończyłaś oficjalny związek z ${nm}`,
      'Reputacja spadła na -100! Postać stała się wobec Ciebie chłodna i zraniona — dopóki nie wrócisz na 0 reputacji, działania będą dawać bardzo mało punktów.',
      'danger'
    );
    notifyChange();
    return { ok: true };
  }

  function resolveCoupleProposal(who, accept) {
    if (!state.coupleStatus) state.coupleStatus = { mommy: 'none', caitlyn: 'none', leon: 'none' };
    if (!state.pendingProposal) state.pendingProposal = { mommy: false, caitlyn: false, leon: false };
    state.pendingProposal[who] = false;
    const now = getNow();
    const nm = who === 'caitlyn' ? 'Caitlyn' : (who === 'leon' ? 'Leonem' : 'Mamusią');

    if (accept) {
      state.coupleStatus[who] = 'vip';
      if (!state.relationshipMilestones) state.relationshipMilestones = { mommy: 1, caitlyn: 1, leon: 1 };
      state.relationshipMilestones[who] = 4;
      resetAllDialogueBags();
      state.timers.nextVipQuestAt = Math.min(state.timers.nextVipQuestAt || now, now + 10000);
      state.timers.nextVipEventAt = now + INTERVALS.VIP_EVENT;
      state.pendingVipEvent = { id: 'vte_tier1_debut', who, tier: 1, appearedAt: now };
      pushNotification(
        `💍 Oficjalny Związek z ${nm}!`,
        'Zaakceptowałaś propozycję! Odblokowano stopień 💕 Oficjalna Para — własne dialogi, Zadania Specjalne, Czułe Gesty oraz Wydarzenie Debiutu Pary!',
        who === 'leon' ? 'info' : who,
        { type: 'open_vip_event', label: '💕 Wydarzenie VIP' }
      );

      // OFICJALNY ZWIĄZEK Z KIMŚ INNYM NIŻ MAMUSIA -> MAMUSIA WPADA W CHŁÓD I ZAZDROŚĆ, REPUTACJA NA MINUS!
      if (who !== 'mommy') {
        state.mommyRep = Math.max(-100, Math.min(state.mommyRep - 80, -75));
        if (state.coupleStatus.mommy === 'vip') state.coupleStatus.mommy = 'rejected';
        state.pendingMommyDate = null;
        if (state.activeVipQuest && state.activeVipQuest.who === 'mommy') state.activeVipQuest = null;
        resetDialogueBagFor('mommy');
        pushNotification(
          `❄️💔 Mamusia jest zdruzgotana Twoim związkiem z ${nm}!`,
          `Mamusi bardzo się to nie spodobało — jej reputacja spadła na ${state.mommyRep}! Od teraz jest dla Ciebie oschła i zazdrosna.`,
          'danger',
          { type: 'goto_tab', tab: 'mommy', label: '💋 Zobacz Mamusię' }
        );
      }

      // Pozostałe postacie odczuwają silną zazdrość (-35 rep!) i przechodzą w zazdrosny tryb dialogowy!
      const otherJealousAffected = [];
      ['mommy', 'caitlyn', 'leon'].filter(k => k !== who && k !== 'mommy').forEach(other => {
        if (other === 'caitlyn' && state.level < 3) return;
        if (other === 'leon' && !isLeonUnlocked()) return;
        const cur = getCharRep(other);
        setCharRep(other, Math.max(-100, cur - 35));
        resetDialogueBagFor(other);
        otherJealousAffected.push(`${other === 'caitlyn' ? 'Caitlyn' : 'Leon'} (-35 rep)`);
      });
      if (otherJealousAffected.length) {
        pushNotification(
          `🔥 Głęboka zazdrość w pałacu!`,
          `Twój oficjalny związek z ${nm} zabolał pozostałe postacie: ${otherJealousAffected.join(', ')}.`,
          'danger'
        );
      }

      // JOE TAKŻE OKAZUJE ZAZDROŚĆ O TWÓJ OFICJALNY ZWIĄZEK!
      if (isJoeUnlocked()) {
        state.joeObsession = Math.min(100, (state.joeObsession || 0) + 10);
        resetDialogueBagFor('joe');
        pushNotification(
          `👁️ Joe jest zazdrosny o Twój związek z ${nm}!`,
          `„Cześć, Ty... Słyszałem wielką nowinę. Naprawdę myślisz, że ${nm === 'Mamusią' ? 'Mamusia' : (nm === 'Leonem' ? 'Leon' : 'Caitlyn')} zna Cię lepiej niż ja?” (+10% Obsesji Joe — nowe zazdrosne dialogi!)`,
          'joe',
          { type: 'goto_tab', tab: 'joe', label: '🧢 Sprawdź Joe' }
        );
        checkJoe100Event();
      }

      if (who === 'caitlyn' && isVioletUnlocked()) {
        resetDialogueBagFor('violet');
        pushNotification(
          '🔥🥊 VIOLET JEST WŚCIEKŁA NA TWÓJ ZWIĄZEK Z CAITLYN!',
          'Violet nie może znieść, że jesteście z Caitlyn oficjalną parą — będzie teraz wobec Ciebie znacznie bardziej niemiła i agresywna!',
          'violet',
          { type: 'goto_tab', tab: 'violet', label: '🥊 Sprawdź Violet' }
        );
      } else if (who === 'mommy' && isVioletUnlocked() && !isVipUnlocked('caitlyn')) {
        resetDialogueBagFor('violet');
        state.timers.nextVioletCaitlynSceneAt = now + 20 * 1000;
        pushNotification(
          '😌🥊 Violet odetchnęła z ulgą... i biegnie pocieszać Caitlyn!',
          'Violet jest zachwycona Twoim oficjalnym związkiem z Mamusią! Ogłasza, że teraz ona zajmie się pocieszaniem Caitlyn i walką o jej serce...',
          'violet',
          { type: 'goto_tab', tab: 'violet', label: '🥊 Sprawdź Violet' }
        );
      }

      checkOfficialCoupleCollapse();
      notifyChange();
      return { ok: true, accepted: true };
    } else {
      setCharRep(who, -100);
      state.coupleStatus[who] = 'rejected';
      if (who === 'mommy') state.pendingMommyDate = null;
      if (who === 'caitlyn') state.pendingCaitlynDate = null;
      if (who === 'leon') state.pendingLeonDate = null;
      if (state.activeVipQuest && state.activeVipQuest.who === who) state.activeVipQuest = null;
      resetAllDialogueBags();
      pushNotification(
        `💔 Odrzuciłaś wyznanie (${who === 'caitlyn' ? 'Caitlyn' : (who === 'leon' ? 'Leon' : 'Mamusia')})`,
        'Reputacja spadła do -100! Relacja stała się chłodna — dopóki nie wyjdziesz na 0, reputacja będzie rosła bardzo powoli. Zaczepiaj i przepraszaj, aby odbudować zaufanie.',
        'danger'
      );
      notifyChange();
      return { ok: true, accepted: false };
    }
  }

  function checkRelationshipMilestones() {
    if (!state.relationshipMilestones) state.relationshipMilestones = { mommy: 1, caitlyn: 1, leon: 1 };
    if (!state.coupleStatus) state.coupleStatus = { mommy: 'none', caitlyn: 'none', leon: 'none' };
    if (!state.pendingProposal) state.pendingProposal = { mommy: false, caitlyn: false, leon: false };
    checkOfficialCoupleCollapse();
    const now = getNow();

    const checkChar = (who, unlocked, label, icon) => {
      if (!unlocked) return;
      const rep = getCharRep(who);
      const rawStage = window.GameWorld.getRelationshipStage(rep).stage;
      const prev = state.relationshipMilestones[who] || 1;

      if (rawStage >= 2 && prev < 2) {
        state.relationshipMilestones[who] = 2;
        if (state.dialogueBags) {
          state.dialogueBags[who] = [];
          const ck = who === 'mommy' ? 'currentMommyId' : (who === 'caitlyn' ? 'currentCaitlynId' : 'currentLeonId');
          state.dialogueBags[ck] = null;
        }
        if (who === 'mommy') state.timers.nextMommyDateAt = Math.min(state.timers.nextMommyDateAt || now, now + 8000);
        if (who === 'caitlyn') state.timers.nextCaitlynDateAt = Math.min(state.timers.nextCaitlynDateAt || now, now + 8000);
        if (who === 'leon') state.timers.nextLeonDateAt = Math.min(state.timers.nextLeonDateAt || now, now + 8000);
        pushNotification(`💫 ${label} — Etap 2: Pierwsze Iskry!`, 'Odblokowałaś pierwsze zaproszenia na randki i cieplejsze rozmowy!', who === 'leon' ? 'info' : who, { type: 'goto_tab', tab: who, label: `${icon} Otwórz` });
        applyStageJealousyWave(who, 'Etap 2: Randki', 10);
      }
      if (rawStage >= 3 && (state.relationshipMilestones[who] || 1) < 3) {
        state.relationshipMilestones[who] = 3;
        if (state.dialogueBags) {
          state.dialogueBags[who] = [];
          const ck = who === 'mommy' ? 'currentMommyId' : (who === 'caitlyn' ? 'currentCaitlynId' : 'currentLeonId');
          state.dialogueBags[ck] = null;
        }
        if (who === 'mommy') state.timers.nextMommyStoryAt = Math.min(state.timers.nextMommyStoryAt || now, now + 10000);
        pushNotification(
          `🌹 ${label} — Etap 3: Poziom Bliskości!`,
          who === 'mommy'
            ? 'Wasza więź się pogłębiła! Odblokowano Zadania Fabularne oraz flirtujące wiadomości i komentarze na Instagramie.'
            : 'Relacja weszła w Poziom Bliskości — odblokowano bardziej osobiste rozmowy, wiadomości i komentarze na Instagramie!',
          who === 'leon' ? 'info' : who
        );
        applyStageJealousyWave(who, 'Etap 3: Poziom Bliskości', 22);
      }
      // WYŻSZE STOPNIE ZWIĄZKU VIP (BRATNIE DUSZE 340+ ORAZ WIECZNA MIŁOŚĆ 450+) -> DIALOGI, EVENTY, ZADANIA & WPŁYW NA POZOSTAŁE POSTACIE!
      if (isVipUnlocked(who) && rep >= 340 && (state.relationshipMilestones[who] || 4) < 5) {
        state.relationshipMilestones[who] = 5;
        state.pendingVipEvent = { id: 'vte_tier2_soulmates', who, tier: 2, appearedAt: now };
        state.timers.nextVipEventAt = now + INTERVALS.VIP_EVENT;
        resetAllDialogueBags();
        const nmInst = who === 'caitlyn' ? 'Caitlyn' : (who === 'leon' ? 'Leonem' : 'Mamusią');
        pushNotification(
          `💍 Awans Związku VIP: Bratnie Dusze z ${nmInst}!`,
          'Osiągnięto 340+ rep! Odblokowano dialogi, Zadania Specjalne oraz Nocną Przysięgę Bratnich Dusz!',
          who === 'leon' ? 'info' : who,
          { type: 'open_vip_event', label: '💍 Wydarzenie Bratnich Dusz' }
        );
        applyStageJealousyWave(who, 'Bratnie Dusze (340+ rep)', 20);
        if (isJoeUnlocked()) {
          state.joeObsession = Math.min(100, (state.joeObsession || 0) + 8);
          pushNotification('👁️ Joe nie znosi Waszego tytułu Bratnich Dusz!', `Obsesja Joe wzrosła o +8% na wieść, że jesteś Bratnią Duszą z ${nmInst}!`, 'joe');
          checkJoe100Event();
        }
        if (isVioletUnlocked()) {
          if (who === 'caitlyn') {
            pushNotification('🔥🥊 Violet jest wściekła na Wasz awans (Bratnie Dusze)!', 'Violet słyszała o przysiędze z Caitlyn — zapowiada jeszcze ostrzejszą rywalizację!', 'violet', { type: 'goto_tab', tab: 'violet', label: '🥊 Sprawdź Violet' });
          } else if (who === 'mommy' && !isVipUnlocked('caitlyn')) {
            state.timers.nextVioletCaitlynSceneAt = now + 15 * 1000;
          }
        }
        if (Array.isArray(state.gossipArticles)) {
          state.gossipArticles.unshift({
            entryId: 'gse_vip2_' + Date.now(),
            id: 'gs_vip2_' + who,
            tag: '💍 BRATNIE DUSZE',
            headline: `Sensacja w pałacu! Nasza księżniczka i ${label} oficjalnie okrzyknięci Bratnimi Duszami!`,
            body: `Cały dwór huczy od emocji! Związek z ${nmInst} wszedł na poziom Bratnich Dusz — podczas gdy zakochani świętują, pozostałe postacie na dworze ledwo kryją bolesną zazdrość!`,
            hot: '🔥 7.8 tys. komentarzy!',
            time: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
          });
          if (state.gossipArticles.length > 24) state.gossipArticles.length = 24;
          state.phoneUnread = (state.phoneUnread || 0) + 1;
        }
      }
      if (isVipUnlocked(who) && rep >= 450 && (state.relationshipMilestones[who] || 4) < 6) {
        state.relationshipMilestones[who] = 6;
        state.pendingVipEvent = { id: 'vte_tier3_eternal', who, tier: 3, appearedAt: now };
        state.timers.nextVipEventAt = now + INTERVALS.VIP_EVENT;
        resetAllDialogueBags();
        const nmInst = who === 'caitlyn' ? 'Caitlyn' : (who === 'leon' ? 'Leonem' : 'Mamusią');
        pushNotification(
          `👑 Najwyższy Stopień VIP: Wieczna Miłość z ${nmInst}!`,
          'Osiągnięto 450+ rep! Odblokowano koronne dialogi, Zadania oraz Wydarzenie Koronacji Wiecznej Miłości!',
          who === 'leon' ? 'info' : who,
          { type: 'open_vip_event', label: '👑 Koronacja Wiecznej Miłości' }
        );
        applyStageJealousyWave(who, 'Wieczna Miłość (450+ rep)', 30);
        if (isJoeUnlocked()) {
          state.joeObsession = Math.min(100, (state.joeObsession || 0) + 12);
          pushNotification('🚨👁️ Joe wpada w szał na wieść o Wiecznej Miłości!', `Fajerwerki na cześć Waszej Wiecznej Miłości z ${nmInst} podbiły obsesję Joe aż o +12%!`, 'joe');
          checkJoe100Event();
        }
        if (isVioletUnlocked()) {
          if (who === 'caitlyn') {
            pushNotification('🔥🥊 Violet nie może uwierzyć w Wieczną Miłość z Caitlyn!', 'Złote fajerwerki nad Piltover doprowadziły rywalkę z Zaun do ostatecznej furii!', 'violet', { type: 'goto_tab', tab: 'violet', label: '🥊 Sprawdź Violet' });
          } else if (who === 'mommy' && !isVipUnlocked('caitlyn')) {
            state.timers.nextVioletCaitlynSceneAt = now + 15 * 1000;
          }
        }
        if (Array.isArray(state.gossipArticles)) {
          state.gossipArticles.unshift({
            entryId: 'gse_vip3_' + Date.now(),
            id: 'gs_vip3_' + who,
            tag: '👑 WIECZNA MIŁOŚĆ',
            headline: `Fajerwerki nad pałacem! Wieczna Miłość księżniczki z ${nmInst} przechodzi do legendy!`,
            body: `To najgłośniejszy romans stulecia! Po ogłoszeniu stopnia Wiecznej Miłości z ${nmInst} cały dwór bije brawo, ale w cieniu ogrodów słychać westchnienia złamanych serc pozostałych adoratorów...`,
            hot: '👑 Wydarzenie Stulecia!',
            time: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
          });
          if (state.gossipArticles.length > 24) state.gossipArticles.length = 24;
          state.phoneUnread = (state.phoneUnread || 0) + 1;
        }
      }
      // PRÓG 250 REPUTACJI: OFICJALNE ZAPYTANIE O ZOSTANIE PARĄ!
      if (rep >= 250 && state.coupleStatus[who] !== 'vip' && !state.pendingProposal[who]) {
        state.pendingProposal[who] = true;
        pushNotification(
          `💍 ${label} ma do Ciebie bardzo ważne pytanie!`,
          'Osiągnęłaś 250 reputacji — chce zapytać, czy zostaniecie oficjalną parą! Twoja decyzja zaważy na całym związku.',
          who === 'leon' ? 'info' : who,
          { type: 'open_proposal', who, label: '💍 Otwórz wyznanie' }
        );
      }
    };

    checkChar('mommy', true, 'Mamusia', '💋');
    checkChar('caitlyn', state.level >= 3, 'Caitlyn', '💙');
    checkChar('leon', isLeonUnlocked(), 'Leon', '🕶️');
    syncVipTierQuestLocks();
    checkCharacterGoldGifts();

    // TAJNA POSTAĆ: Violet pojawia się dopiero przy 100 reputacji z Caitlyn!
    if (!state.violetUnlocked && state.caitlynRep >= 100) {
      state.violetUnlocked = true;
      const vTasks = window.GameWorld.VIOLET_TASKS || [];
      if (!state.activeVioletTask && vTasks.length) {
        const pick = vTasks[cryptoRandomInt(vTasks.length)];
        state.activeVioletTask = { kind: 'violet', id: pick.id, appearedAt: now, accepted: false, expiresAt: null };
      }
      if (!state.violetChallenge) {
        const mode = Math.random() < 0.5 ? 'ttt' : 'rps';
        state.violetChallenge = { mode, appearedAt: now, initiatedBy: 'violet' };
      }
      state.timers.nextVioletDuelAt = now + INTERVALS.VIOLET_DUEL;
      state.timers.nextVioletTaskAt = now + INTERVALS.VIOLET_TASK;
      state.timers.nextVioletCaitlynSceneAt = now + 75 * 1000;
      pushPhoneMessage('pm17', true);
      pushGossipArticle('gs13', true);
      pushNotification(
        '🥊 Ktoś nowy wkroczył do pałacu... VIOLET!',
        'Twoja bliska relacja z Caitlyn wzbudziła ognistą zazdrość! Pojawiła się nowa zakładka — Violet rzuca Ci wyzwania i surowe zlecenia za same diamenty i monety!',
        'violet',
        { type: 'goto_tab', tab: 'violet', label: '🥊 Sprawdź Violet' }
      );
    }
  }

  function getDialoguePoolFor(who) {
    if (who === 'gertruda') {
      return window.GameWorld.GERTRUDA_TAUNTS || [];
    }
    if (who === 'violet') {
      const allV = window.GameWorld.VIOLET_TAUNTS || [];
      if (isVioletHappyAboutMommyCouple()) {
        const happy = allV.filter(t => t.mommyCoupleHappy);
        return happy.length ? happy : allV;
      }
      if (isVioletFurious()) {
        const agg = allV.filter(t => t.aggressive || t.rivalMode);
        return agg.length ? agg : allV;
      }
      return allV.filter(t => !t.aggressive && !t.mommyCoupleHappy);
    }
    if ((who === 'mommy' || who === 'caitlyn' || who === 'leon') && isCharacterCold(who)) {
      const coldPool = (window.GameWorld.COLD_RECOVERY_DIALOGUES && window.GameWorld.COLD_RECOVERY_DIALOGUES[who]) || [];
      // Gdy Mamusia ma ujemną rep z powodu Twojego oficjalnego związku z kimś innym — dorzuć jej oschłe zazdrosne kwestie!
      if (who === 'mommy' && hasOtherVipPartner('mommy')) {
        const jealousMom = (window.GameWorld.MOMMY_DIALOGUES || []).filter(d => d.otherCoupleJealous);
        return [...jealousMom, ...coldPool];
      }
      return coldPool;
    }
    let rawPool = who === 'mommy'
      ? window.GameWorld.MOMMY_DIALOGUES
      : (who === 'leon'
        ? (window.GameWorld.LEON_DIALOGUES || [])
        : (who === 'joe'
          ? window.GameWorld.JOE_DIALOGUES
          : window.GameWorld.CAITLYN_FLIRTS));
    if (who === 'joe') {
      const allJoe = window.GameWorld.JOE_DIALOGUES || [];
      const vipPartner = getAnyVipPartner();
      if (vipPartner) return allJoe;
      return allJoe.filter(d => !d.coupleJealous);
    }
    if (who === 'mommy' || who === 'caitlyn' || who === 'leon') {
      const st = getRelationshipStage(who).stage;
      const isFav = getPriorityChar() === who;
      const isAbandoned = Boolean(state.favoriteAbandoned && state.favoriteAbandoned[who]);
      const otherVip = hasOtherVipPartner(who);
      const myVipTier = getActiveVipTier(who);
      const otherVipTier = otherVip ? getActiveVipTier(otherVip) : 0;
      // Zazdrość o oficjalny związek (otherCoupleJealous) pojawia się WYŁĄCZNIE, gdy istnieje aktywny oficjalny związek VIP!
      const showJealousPool = Boolean(otherVip);

      // Jeśli postać została właśnie porzucona jako faworyt — natychmiast pokazuje rozczarowane/zazdrosne/smutne dialogi!
      if (isAbandoned) {
        const abPool = rawPool.filter(d => d.abandonedOnly);
        if (abPool.length) return abPool;
      }

      // Filtruj dialogi: vipTier TYLKO po odblokowaniu danego stopnia VIP; minOtherVipTier TYLKO gdy rywal ma taki stopień!
      const unlocked = rawPool.filter(d => {
        if (d.abandonedOnly) return false;
        if (d.favoriteOnly && !isFav) return false;
        if (d.otherCoupleJealous && !showJealousPool) return false;
        if (d.vipTier && myVipTier < d.vipTier) return false;
        if (d.minOtherVipTier && otherVipTier < d.minOtherVipTier) return false;
        return (d.minStage || 1) <= st;
      });
      if (unlocked.length > 0) {
        const vipTierSpecial = myVipTier > 0 ? unlocked.filter(d => d.vipTier === myVipTier) : [];
        const favSpecial = isFav ? unlocked.filter(d => d.favoriteOnly) : [];
        const jealousSpecial = showJealousPool ? unlocked.filter(d => d.otherCoupleJealous) : [];
        const exactStage = unlocked.filter(d => !d.favoriteOnly && !d.otherCoupleJealous && !d.vipTier && (d.minStage || 1) === st);
        let base = st === 1 ? (exactStage.length ? exactStage : unlocked) : (exactStage.length >= 5 ? exactStage : unlocked);
        const combinedMap = new Map();
        [...vipTierSpecial, ...favSpecial, ...jealousSpecial, ...base].forEach(d => combinedMap.set(d.id, d));
        return Array.from(combinedMap.values());
      }
    }
    return rawPool;
  }

  // Non-repeating dialogue deck (shuffle-bag) for Mommy, Caitlyn, Leon, Joe, Violet & Gertruda!
  function drawDialogueId(who) {
    const pool = getDialoguePoolFor(who);
    if (!pool.length) return null;
    const bagKey = who;
    const lastKeyMap = { mommy: 'lastMommyId', caitlyn: 'lastCaitlynId', leon: 'lastLeonId', joe: 'lastJoeId', violet: 'lastVioletId', gertruda: 'lastGertrudaId' };
    const lastKey = lastKeyMap[who] || 'lastMommyId';
    if (!state.dialogueBags) state.dialogueBags = { mommy: [], caitlyn: [], leon: [], joe: [], violet: [], gertruda: [], currentMommyId: null, currentCaitlynId: null, currentLeonId: null, currentJoeId: null, currentVioletId: null, currentGertrudaId: null, lastMommyId: null, lastCaitlynId: null, lastLeonId: null, lastJoeId: null, lastVioletId: null, lastGertrudaId: null };
    const validIds = new Set(pool.map(d => d.id));
    let bag = Array.isArray(state.dialogueBags[bagKey]) ? state.dialogueBags[bagKey].filter(id => validIds.has(id)) : [];
    if (bag.length === 0) {
      bag = shuffleArrayCopy(pool.map(d => d.id));
      // Gdy właśnie wybrano nowego faworyta, wrzuć ekskluzywną dumną kwestię faworyta na sam początek!
      if ((who === 'mommy' || who === 'caitlyn' || who === 'leon') && getPriorityChar() === who) {
        const favIds = pool.filter(d => d.favoriteOnly).map(d => d.id);
        if (favIds.length && !favIds.includes(state.dialogueBags[lastKey])) {
          const pickFav = favIds[cryptoRandomInt(favIds.length)];
          bag = [pickFav, ...bag.filter(id => id !== pickFav)];
        }
      }
      // Gdy gracz jest w oficjalnym związku — wrzuć zazdrosną kwestię Joe na sam początek nowej talii!
      if (who === 'joe' && getAnyVipPartner()) {
        const jJealIds = pool.filter(d => d.coupleJealous).map(d => d.id);
        if (jJealIds.length && !jJealIds.includes(state.dialogueBags[lastKey])) {
          const pickJ = jJealIds[cryptoRandomInt(jJealIds.length)];
          bag = [pickJ, ...bag.filter(id => id !== pickJ)];
        }
      }
      if (bag.length > 1 && bag[0] === state.dialogueBags[lastKey]) {
        const swapIdx = 1 + cryptoRandomInt(bag.length - 1);
        [bag[0], bag[swapIdx]] = [bag[swapIdx], bag[0]];
      }
    }
    const nextId = bag.shift();
    state.dialogueBags[bagKey] = bag;
    state.dialogueBags[lastKey] = nextId;
    return nextId;
  }

  function getCurrentDialogue(who) {
    const pool = getDialoguePoolFor(who);
    if (!pool.length) return null;
    const curKeyMap = { mommy: 'currentMommyId', caitlyn: 'currentCaitlynId', leon: 'currentLeonId', joe: 'currentJoeId', violet: 'currentVioletId', gertruda: 'currentGertrudaId' };
    const curKey = curKeyMap[who] || 'currentMommyId';
    if (!state.dialogueBags) state.dialogueBags = { mommy: [], caitlyn: [], leon: [], joe: [], violet: [], gertruda: [], currentMommyId: null, currentCaitlynId: null, currentLeonId: null, currentJoeId: null, currentVioletId: null, currentGertrudaId: null, lastMommyId: null, lastCaitlynId: null, lastLeonId: null, lastJoeId: null, lastVioletId: null, lastGertrudaId: null };
    let curId = state.dialogueBags[curKey];
    let found = pool.find(d => d.id === curId);
    if (!found) {
      curId = drawDialogueId(who);
      state.dialogueBags[curKey] = curId;
      saveState();
      found = pool.find(d => d.id === curId) || pool[0];
    }
    if (who === 'joe' && found && found.coupleJealous) {
      const vp = getAnyVipPartner();
      if (vp) {
        return {
          ...found,
          line: formatJoeJealousText(found.line, vp),
          options: (found.options || []).map(o => ({
            ...o,
            text: formatJoeJealousText(o.text, vp),
            reply: formatJoeJealousText(o.reply, vp)
          }))
        };
      }
    }
    return found;
  }

  function shouldShowChangelog() {
    return localStorage.getItem(VERSION_KEY) !== window.GameWorld.GAME_VERSION;
  }
  function markChangelogSeen() {
    localStorage.setItem(VERSION_KEY, window.GameWorld.GAME_VERSION);
  }

  // -------------------- SETTINGS & GOD MODE --------------------
  function setBackdrop(backdropId) {
    if (!window.GameWorld.BACKDROPS.some(b => b.id === backdropId)) return;
    state.backdropId = backdropId;
    notifyChange();
  }
  function setAnimationsEnabled(val) {
    state.animationsEnabled = Boolean(val);
    notifyChange();
  }
  function setGodMode(enabled) {
    state.godMode = Boolean(enabled);
    pushNotification(
      state.godMode ? 'Tryb God Mode włączony ⚡' : 'Tryb God Mode wyłączony',
      state.godMode ? 'Możesz teraz dodawać poziomy, reputację, monety i diamenty.' : 'Powrót do standardowej rozgrywki.',
      'info'
    );
    notifyChange();
  }
  function godAddResources({ levels = 0, rep = 0, mommyRep = 0, caitlynRep = 0, leonRep = 0, coins = 0, diamonds = 0, tickets = 0, joeObs = 0, igPop = 0 }) {
    if (!state.godMode) return;
    const now = getNow();
    const wasJoeOpen = isJoeUnlocked();
    if (levels > 0) {
      const oldLvl = state.level;
      state.level += levels;
      if (oldLvl < 3 && state.level >= 3) {
        state.timers.nextCaitlynTaskAt = now + 45 * 1000;
        state.timers.nextCaitlynDateAt = now + 45 * 1000;
      }
      if (oldLvl < 5 && state.level >= 5) {
        state.timers.nextLeonTaskAt = now + 45 * 1000;
        state.timers.nextLeonDateAt = now + 45 * 1000;
      }
      if (oldLvl < 10 && state.level >= 10) {
        state.timers.nextBlindDateAt = now + 8000;
      }
    }
    if (igPop !== 0) {
      state.igPopularity = Math.max(0, (state.igPopularity || 0) + igPop);
      state.igFollowers = Math.max(0, (state.igFollowers || 0) + igPop * 8);
      checkPopularityEvents();
    }
    if (!wasJoeOpen && isJoeUnlocked()) {
      state.timers.nextJoeSightingAt = now + 45 * 1000;
    }
    if (rep !== 0) {
      state.mommyRep += rep;
      if (state.level >= 3) state.caitlynRep += rep;
      if (state.level >= 5) state.leonRep += rep;
    }
    if (mommyRep !== 0) state.mommyRep = (state.mommyRep || 0) + mommyRep;
    if (caitlynRep !== 0) state.caitlynRep = (state.caitlynRep || 0) + caitlynRep;
    if (leonRep !== 0) state.leonRep = (state.leonRep || 0) + leonRep;
    if (rep !== 0 || mommyRep !== 0 || caitlynRep !== 0 || leonRep !== 0) {
      checkRelationshipMilestones();
    }
    if (joeObs !== 0) {
      state.joeObsession = Math.max(0, Math.min(100, (state.joeObsession || 0) + joeObs));
      checkJoe100Event();
      checkCharacterGoldGifts();
    }
    if (coins !== 0) state.coins = Math.max(0, state.coins + coins);
    if (diamonds !== 0) state.diamonds = Math.max(0, state.diamonds + diamonds);
    if (tickets !== 0) state.tokens = Math.max(0, state.tokens + tickets);
    // Cicha aktualizacja w trybie God Mode — zero powiadomień!
    notifyChange();
  }

  // -------------------- LEVELING & EXP --------------------
  function addExp(amount) {
    if (amount <= 0) return;
    const eff = getActivePetEffect();
    const boosted = (eff && eff.type === 'exp' && eff.value !== 0)
      ? Math.max(1, Math.round(amount * (1 + eff.value / 100)))
      : amount;
    const wasJoeOpen = isJoeUnlocked();
    state.exp += boosted;
    while (state.exp >= expRequiredForLevel(state.level)) {
      state.exp -= expRequiredForLevel(state.level);
      state.level += 1;
      const unlocks = [];
      if (state.level === 3) unlocks.push('Ukryty romans z Caitlyn 💙');
      if (state.level === 4 && !wasJoeOpen) unlocks.push('Tajemniczy Księgarz Joe 🧢');
      if (state.level === 5) unlocks.push('Nowa postać: Leon S. Kennedy 🕶️');
      if (state.level === 10) unlocks.push('Tajne Spotkania w Ciemno 🎭');
      window.GameWorld.PETS.forEach(p => {
        if (p.unlockLevel === state.level) unlocks.push(`Zwierzak: ${p.name} 🐾`);
      });
      const extra = unlocks.length ? ` Odblokowano: ${unlocks.join(', ')}!` : '';
      pushNotification(`Awans na Poziom ${state.level}! ✨`, `Gratulacje! Osiągnęłaś poziom ${state.level}.${extra}`, 'success');
      if (state.level === 3) {
        state.timers.nextCaitlynTaskAt = getNow() + 45 * 1000;
        state.timers.nextCaitlynDateAt = getNow() + 45 * 1000;
      }
      if (state.level === 4) {
        state.timers.nextJoeSightingAt = getNow() + 45 * 1000;
      }
      if (state.level === 5) {
        state.timers.nextLeonTaskAt = getNow() + 45 * 1000;
        state.timers.nextLeonDateAt = getNow() + 45 * 1000;
        pushPhoneMessage('pm_leon1', true);
        pushGossipArticle('gs_leon1', true);
      }
      if (state.level === 10) {
        state.timers.nextBlindDateAt = getNow() + 8000;
      }
    }
    notifyChange();
  }

  // -------------------- REPUTATION & UNIQUE PET EFFECTS --------------------
  function getMommyCoinBoostPercent() {
    if (state.mommyRep <= 0) return 0;
    return Math.min(30, Math.floor(state.mommyRep / 15));
  }
  function getActivePetEffect() {
    if (!state.activePetId || !state.ownedPets[state.activePetId]) return null;
    const pet = window.GameWorld.PETS.find(p => p.id === state.activePetId);
    const petState = state.ownedPets[state.activePetId];
    if (!pet || !petState) return null;
    const avg = (petState.hunger + petState.happiness) / 2;

    // Ujemne kary za chorego lub zaniedbanego pupila w jego konkretnej statystyce!
    const sickPenalties = { coins: -10, exp: -12, rep: -12, ig: -18, casino: -15, diamonds: -1 };
    const neglectPenalties = { coins: -6, exp: -8, rep: -8, ig: -12, casino: -10, diamonds: -1 };
    const unitLabel = (val) => {
      const sign = val >= 0 ? '+' : '';
      if (pet.effectType === 'coins') return `${sign}${val}% monet`;
      if (pet.effectType === 'exp') return `${sign}${val}% EXP`;
      if (pet.effectType === 'rep') return `${sign}${val}% reputacji`;
      if (pet.effectType === 'ig') return `${sign}${val}% IG`;
      if (pet.effectType === 'casino') return `${sign}${val}% kasyno`;
      return `${sign}${val} 💎 / zad.`;
    };

    if (petState.isSick) {
      const pen = sickPenalties[pet.effectType] || -8;
      return {
        pet, petState, type: pet.effectType, value: pen, maxBonus: pet.maxBonus, isSick: true, isNeglected: true,
        short: `🤒 Chory (${unitLabel(pen)})`,
        desc: `${pet.name} jest chory i obniża Twoje statystyki (${unitLabel(pen)})! Podaj lekarstwo od weterynarza, aby odzyskać bonus: ${pet.effectDesc}`
      };
    }

    // Jeśli zwierzak nie jest zaopiekowany (głodny, smutny lub średnia < 35%) -> ujemny bonus!
    if (avg < 35 || petState.hunger < 25 || petState.happiness < 25) {
      const pen = neglectPenalties[pet.effectType] || -6;
      return {
        pet, petState, type: pet.effectType, value: pen, maxBonus: pet.maxBonus, isSick: false, isNeglected: true,
        short: `😢 Zaniedbany (${unitLabel(pen)})`,
        desc: `${pet.name} jest głodny lub smutny i nakłada ujemny bonus (${unitLabel(pen)})! Nakarm go i pobaw się z nim, aby odzyskać pozytywny efekt.`
      };
    }

    let ratio = 0;
    if (avg >= 85) ratio = 1.0;
    else if (avg >= 70) ratio = 0.75;
    else if (avg >= 55) ratio = 0.5;
    else if (avg >= 35) ratio = 0.25;
    const value = pet.effectType === 'diamonds'
      ? Math.floor(pet.maxBonus * ratio)
      : Math.round(pet.maxBonus * ratio);
    return {
      pet, petState, type: pet.effectType, value, maxBonus: pet.maxBonus, isSick: false, isNeglected: false,
      short: unitLabel(value),
      desc: pet.effectDesc
    };
  }
  function getActivePetModifierPercent() {
    const eff = getActivePetEffect();
    if (!eff) return 0;
    if (eff.type === 'coins') return eff.value;
    if (eff.isSick) return -5;
    return 0;
  }
  function getTotalCoinMultiplier() {
    return Math.max(0.5, 1 + (getMommyCoinBoostPercent() + getActivePetModifierPercent()) / 100);
  }

  // -------------------- WARDROBE & LOOKBOOK --------------------
  function getOutfitCost(eq = state.equipped) {
    let total = 0;
    Object.values(eq).forEach(id => {
      const item = window.GameWardrobe.ITEM_MAP[id];
      if (item) total += item.price;
    });
    return total;
  }

  function getOutfitDiamondCost(eq = state.equipped) {
    let total = 0;
    Object.values(eq).forEach(id => {
      const item = window.GameWardrobe.ITEM_MAP[id];
      if (item && item.diamondPrice) total += item.diamondPrice;
    });
    return total;
  }

  function isCharacterGiftUnlocked(itemId) {
    return Array.isArray(state.giftedCharacterItems) && state.giftedCharacterItems.includes(itemId);
  }

  function getCharacterGiftInfo(who) {
    const gifts = (window.GameWardrobe && window.GameWardrobe.CHARACTER_GIFT_ITEMS) || {};
    const itemId = gifts[who];
    const item = itemId && window.GameWardrobe.ITEM_MAP[itemId];
    if (!item) return null;
    const unlocked = isCharacterGiftUnlocked(item.id);
    const charVisible = who === 'leon' ? isLeonUnlocked() : (who === 'violet' ? isVioletUnlocked() : true);
    const hint = (charVisible && item.giftHintUnlocked) ? item.giftHintUnlocked : (item.giftHint || 'Specjalny złoty prezent od postaci');
    return { who, item, unlocked, hint, category: item.category };
  }

  function checkCharacterGoldGifts(silent = false) {
    const gifts = (window.GameWardrobe && window.GameWardrobe.CHARACTER_GIFT_ITEMS) || {};
    if (!Array.isArray(state.giftedCharacterItems)) state.giftedCharacterItems = [];
    const st = state.stats || {};
    const rules = [
      { who: 'mommy', ok: (state.mommyRep || 0) >= 250 || isVipUnlocked('mommy'), title: '💍 Złoty Prezent od Mamusi!', body: 'Mamusia wręczyła Ci ekskluzywne Złote Sygnety i Bransoletę! Odblokowano w Garderobie (Dodatki na rękę).', notifType: 'mommy' },
      { who: 'caitlyn', ok: state.level >= 3 && ((state.caitlynRep || 0) >= 250 || isVipUnlocked('caitlyn')), title: '💙 Złoty Prezent od Caitlyn!', body: 'Caitlyn podarowała Ci Złote Żyrandole Piltover! Czekają w Garderobie (Kolczyki).', notifType: 'caitlyn' },
      { who: 'leon', ok: isLeonUnlocked() && ((state.leonRep || 0) >= 250 || isVipUnlocked('leon')), title: '🕶️ Złoty Prezent od Leona!', body: 'Leon podarował Ci ekskluzywną Złotą Kolię Ochrony! Znajdziesz ją w Garderobie (Naszyjniki).', notifType: 'info' },
      { who: 'joe', ok: isJoeUnlocked() && ((state.joeObsession || 0) >= 75 || (state.joe100Completed || 0) >= 1), title: '📖 Złoty Prezent od Joe!', body: 'Joe podarował Ci Złotą Aureolę z Antykwariatu! Odblokowano w Garderobie (Dodatki do włosów).', notifType: 'joe' },
      { who: 'violet', ok: isVioletUnlocked() && ((st.violetDuelsWon || 0) >= 1 || (st.violetTasksCompleted || 0) >= 1), title: '🥊 Złoty Prezent od Violet!', body: 'Violet z uznaniem wręczyła Ci Złote Kozaki Rywalki! Czekają w Garderobie (Buty).', notifType: 'violet' },
      { who: 'gertruda', ok: (st.gertrudaDuelsWon || 0) >= 1 || (st.duelsWon || 0) >= 1, title: '⚔️ Złoty Prezent od Gertrudy!', body: 'Po przegranym pojedynku Gertruda oddała Ci swoje Złote Futerko Zwyciężczyni! Odblokowano w Garderobie (Kurtki).', notifType: 'success' }
    ];
    let grantedAny = false;
    rules.forEach(r => {
      const itemId = gifts[r.who];
      if (!itemId || !r.ok) return;
      if (state.giftedCharacterItems.includes(itemId)) return;
      state.giftedCharacterItems.push(itemId);
      grantedAny = true;
      if (!silent) {
        pushNotification(r.title, r.body, r.notifType, { type: 'goto_tab', tab: 'wardrobe', label: '👗 Zobacz w Garderobie' });
      }
    });
    return grantedAny;
  }

  function syncVipTierQuestLocks() {
    if (!state.vipTierQuestTriggered || typeof state.vipTierQuestTriggered !== 'object') {
      state.vipTierQuestTriggered = {};
    }
    ['mommy', 'caitlyn', 'leon'].forEach(who => {
      const curTier = getActiveVipTier(who);
      [1, 2, 3].forEach(t => {
        if (t > curTier && state.vipTierQuestTriggered[who + '_' + t]) {
          delete state.vipTierQuestTriggered[who + '_' + t];
        }
      });
    });
  }

  function randomPopularityEventDelayMs() {
    // Losowy cooldown 10–15 minut (600–900 sekund) między eventami popularności na Instagramie!
    return (10 * 60 + cryptoRandomInt(5 * 60 + 1)) * 1000;
  }

  function checkPopularityEvents() {
    const evs = (window.GameWorld && window.GameWorld.POPULARITY_EVENTS) || [];
    if (!evs.length || state.pendingPopularityEvent) return false;
    if (!Array.isArray(state.seenPopularityMilestones)) state.seenPopularityMilestones = [];
    const pop = state.igPopularity || 0;
    const now = getNow();
    if (now < (state.timers.nextPopularityEventAt || 0)) return false;

    const milestoneEv = evs.find(e => pop >= e.milestone && !state.seenPopularityMilestones.includes(e.id));
    if (milestoneEv) {
      state.seenPopularityMilestones.push(milestoneEv.id);
      state.pendingPopularityEvent = { id: milestoneEv.id, appearedAt: now };
      state.lastPopularityEventId = milestoneEv.id;
      state.timers.nextPopularityEventAt = now + randomPopularityEventDelayMs();
      pushNotification(
        `🌟 Event Popularności: ${milestoneEv.title}`,
        `Twoja popularność (${pop} pkt) przyciągnęła uwagę mediów! Otwórz wydarzenie i wybierz swoją reakcję.`,
        'mommy',
        { type: 'open_popularity_event', label: '🌟 Otwórz Event' }
      );
      return true;
    }

    if (pop >= 40) {
      const eligible = evs.filter(e => pop >= e.milestone);
      const fresh = eligible.filter(e => e.id !== state.lastPopularityEventId);
      const pool = fresh.length ? fresh : eligible;
      if (pool.length) {
        const pick = pool[cryptoRandomInt(pool.length)];
        state.pendingPopularityEvent = { id: pick.id, appearedAt: now };
        state.lastPopularityEventId = pick.id;
        state.timers.nextPopularityEventAt = now + randomPopularityEventDelayMs();
        pushNotification(
          `🌟 Nowa Propozycja Gwiazdy: ${pick.title}`,
          'Twoja sława na Instagramie otwiera kolejne drzwi VIP! Kliknij, aby zdecydować.',
          'mommy',
          { type: 'open_popularity_event', label: '🌟 Otwórz Event' }
        );
        return true;
      }
    }
    return false;
  }

  function completePopularityEvent(choiceIdx) {
    if (!state.pendingPopularityEvent) return null;
    const evs = (window.GameWorld && window.GameWorld.POPULARITY_EVENTS) || [];
    const ev = evs.find(e => e.id === state.pendingPopularityEvent.id);
    if (!ev || !ev.choices || !ev.choices[choiceIdx]) return null;
    const ch = ev.choices[choiceIdx];
    state.pendingPopularityEvent = null;
    state.timers.nextPopularityEventAt = getNow() + randomPopularityEventDelayMs();

    if (ch.coins) state.coins += ch.coins;
    if (ch.diamonds) state.diamonds += ch.diamonds;
    if (ch.tokens) state.tokens += ch.tokens;
    if (ch.popularity) state.igPopularity = (state.igPopularity || 0) + ch.popularity;
    if (ch.followers) state.igFollowers = (state.igFollowers || 120) + ch.followers;

    const parts = [];
    if (ch.coins) parts.push(`+${ch.coins} monet`);
    if (ch.diamonds) parts.push(`+${ch.diamonds} 💎`);
    if (ch.tokens) parts.push(`+${ch.tokens} biletów`);
    if (ch.popularity) parts.push(`+${ch.popularity} popularności`);
    pushNotification(`🌟 ${ev.badge}: Sukces!`, `${ch.reply} (${parts.join(', ')})`, 'success');
    if (ch.exp) addExp(ch.exp);
    notifyChange();
    return { ev, choice: ch };
  }

  function dismissPopularityEvent() {
    if (!state.pendingPopularityEvent) return;
    state.pendingPopularityEvent = null;
    state.timers.nextPopularityEventAt = getNow() + randomPopularityEventDelayMs();
    notifyChange();
  }

  function equipItem(itemId) {
    const item = window.GameWardrobe.ITEM_MAP[itemId];
    if (!item) return { ok: false, msg: 'Nieznany przedmiot.' };
    if (item.category === 'premium' && !state.premiumUnlocked) return { ok: false, msg: 'Najpierw odblokuj Garderobę Premium za 100 diamentów!' };
    if (item.grandPrize && !state.grandPrizeWon) return { ok: false, msg: 'Tę wyjątkową suknię można zdobyć tylko jako Grand Prize na Kole Fortuny!' };
    if (item.characterGiftFrom && !isCharacterGiftUnlocked(item.id)) {
      const gInfo = getCharacterGiftInfo(item.characterGiftFrom);
      return { ok: false, msg: (gInfo && gInfo.hint) || item.giftHint || 'Ten specjalny złoty prezent otrzymasz od postaci!' };
    }

    if (state.equipped[item.slot] === itemId) {
      delete state.equipped[item.slot];
      notifyChange();
      return { ok: true, equipped: false };
    }

    if (item.slot === 'fullDress') {
      delete state.equipped.top; delete state.equipped.bottom;
      delete state.equipped.dressTop; delete state.equipped.dressBottom;
    } else if (item.slot === 'top' || item.slot === 'dressTop') {
      delete state.equipped.fullDress;
      if (item.slot === 'top') delete state.equipped.dressTop;
      if (item.slot === 'dressTop') delete state.equipped.top;
    } else if (item.slot === 'bottom' || item.slot === 'dressBottom') {
      delete state.equipped.fullDress;
      if (item.slot === 'bottom') delete state.equipped.dressBottom;
      if (item.slot === 'dressBottom') delete state.equipped.bottom;
    }

    state.equipped[item.slot] = itemId;
    notifyChange();
    return { ok: true, equipped: true };
  }

  function setItemVariant(itemId, variantId) {
    const item = window.GameWardrobe.ITEM_MAP[itemId];
    if (!item || !item.variants || !item.variants.length) return { ok: false, msg: 'Ten element nie ma dodatkowych wariantów.' };
    if (item.category === 'premium' && !state.premiumUnlocked) return { ok: false, msg: 'Najpierw odblokuj Garderobę Premium za 100 diamentów!' };
    if (item.characterGiftFrom && !isCharacterGiftUnlocked(item.id)) return { ok: false, msg: item.giftHint || 'Ten wyjątkowy klejnot otrzymasz w prezencie od postaci!' };
    if (!item.variants.some(v => v.id === variantId)) return { ok: false, msg: 'Nieznany wariant.' };
    if (!state.itemVariants) state.itemVariants = {};
    if (variantId === 'default') delete state.itemVariants[itemId];
    else state.itemVariants[itemId] = variantId;

    // Automatycznie załóż element po wybraniu wariantu, aby od razu było go widać na lalce!
    if (state.equipped[item.slot] !== itemId) {
      if (item.slot === 'fullDress') {
        delete state.equipped.top; delete state.equipped.bottom;
        delete state.equipped.dressTop; delete state.equipped.dressBottom;
      } else if (item.slot === 'top' || item.slot === 'dressTop') {
        delete state.equipped.fullDress;
        if (item.slot === 'top') delete state.equipped.dressTop;
        if (item.slot === 'dressTop') delete state.equipped.top;
      } else if (item.slot === 'bottom' || item.slot === 'dressBottom') {
        delete state.equipped.fullDress;
        if (item.slot === 'bottom') delete state.equipped.dressBottom;
        if (item.slot === 'dressBottom') delete state.equipped.bottom;
      }
      state.equipped[item.slot] = itemId;
    }
    notifyChange();
    return { ok: true, variantId };
  }

  function clearOutfit() { state.equipped = {}; notifyChange(); }

  function unlockPremiumWardrobe() {
    if (state.premiumUnlocked) return { ok: false, msg: 'Garderoba Premium jest już odblokowana!' };
    if (state.diamonds < 100) return { ok: false, msg: `Potrzebujesz 100 diamentów — obecnie masz ${state.diamonds}.` };
    state.diamonds -= 100;
    state.premiumUnlocked = true;
    pushNotification('Odblokowano Garderobę Premium! 💠', 'Możesz teraz przymierzać luksusowe kreacje Haute Couture.', 'success');
    notifyChange();
    return { ok: true };
  }

  function getOutfitKey(eq = state.equipped) {
    return Object.keys(eq).sort().map(k => `${k}:${eq[k]}`).join('|');
  }

  function isCurrentOutfitPaid() {
    const key = getOutfitKey();
    return Boolean(key && state.paidOutfitKey === key);
  }

  function buyCurrentOutfit() {
    const cost = getOutfitCost();
    const diamondCost = getOutfitDiamondCost();
    const key = getOutfitKey();
    if (!key) return { ok: false, msg: 'Najpierw załóż choć jeden element stroju!' };
    if (state.paidOutfitKey === key) return { ok: false, msg: 'Ten strój został już przez Ciebie kupiony!' };
    if (state.coins < cost) return { ok: false, msg: `Za mało monet! Ten strój kosztuje ${cost} monet, a masz ${state.coins}.` };
    if (diamondCost > 0 && state.diamonds < diamondCost) {
      return { ok: false, msg: `Za mało diamentów na luksusowe akcesoria! Potrzebujesz ${diamondCost} 💎, a masz ${state.diamonds} 💎.` };
    }
    state.coins -= cost;
    if (diamondCost > 0) state.diamonds -= diamondCost;
    state.paidOutfitKey = key;
    pushNotification(
      'Kupiono strój! 🛍️✨',
      `Zapłacono ${cost} monet${diamondCost > 0 ? ` oraz ${diamondCost} 💎` : ''} za aktualną stylizację. Możesz ją teraz zapisać w Lookbooku lub pokazać w zadaniu!`,
      'success'
    );
    notifyChange();
    return { ok: true, cost, diamondCost };
  }

  function saveOutfitOnly(name) {
    const cost = getOutfitCost();
    if (Object.keys(state.equipped).length === 0) return { ok: false, msg: 'Najpierw załóż choć jeden element stroju!' };
    state.savedOutfits.unshift({
      id: 'look_' + Date.now(),
      name: (name || 'Moja stylizacja').trim(),
      cost,
      backdropId: state.backdropId,
      date: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' }),
      items: { ...state.equipped },
      variants: { ...(state.itemVariants || {}) }
    });
    if (state.savedOutfits.length > 18) state.savedOutfits.length = 18;
    pushNotification('Strój zapisany w Lookbooku! 📸', 'Stylizacja została dodana do Twojego Lookbooka (bez dodatkowej opłaty).', 'info', { type: 'goto_tab', tab: 'lookbook', label: '📸 Zobacz' });
    notifyChange();
    return { ok: true, cost };
  }

  function deleteSavedOutfit(lookId) {
    state.savedOutfits = state.savedOutfits.filter(l => l.id !== lookId);
    notifyChange();
  }

  function loadSavedOutfit(lookId) {
    const lk = state.savedOutfits.find(x => x.id === lookId);
    if (!lk) return { ok: false };
    const nextEq = {};
    const nextVars = { ...(state.itemVariants || {}) };
    Object.values(lk.items || {}).forEach(id => {
      const item = window.GameWardrobe && window.GameWardrobe.ITEM_MAP[id];
      if (!item) return;
      if (item.category === 'premium' && !state.premiumUnlocked) return;
      if (item.grandPrize && !state.grandPrizeWon) return;
      nextEq[item.slot] = id;
      if (lk.variants && lk.variants[id]) {
        if (lk.variants[id] === 'default') delete nextVars[id];
        else nextVars[id] = lk.variants[id];
      }
    });
    state.equipped = nextEq;
    state.itemVariants = nextVars;
    if (lk.backdropId && window.GameWorld.BACKDROPS.some(b => b.id === lk.backdropId)) {
      state.backdropId = lk.backdropId;
    }
    notifyChange();
    return { ok: true };
  }

  // -------------------- INSTAGRAM (EDYCJA PROFILU + BRAMKA BLISKOŚCI 90 REP + ODPOWIEDZI NA OPIS!) --------------------
  function updateIgProfile({ username, avatarType, avatarPreset, avatarDataUrl }) {
    if (!state.igProfile) state.igProfile = { username: 'blond_ksiezniczka', avatarType: 'preset', avatarPreset: 'crown', avatarDataUrl: null };
    if (typeof username === 'string') {
      const cleaned = username.trim().replace(/^@+/, '').replace(/[^a-zA-Z0-9._ąćęłńóśźżĄĆĘŁŃÓŚŹŻ-]/g, '').slice(0, 24);
      if (cleaned.length >= 2) state.igProfile.username = cleaned;
    }
    if (avatarType === 'preset' && avatarPreset) {
      state.igProfile.avatarType = 'preset';
      state.igProfile.avatarPreset = avatarPreset;
    } else if (avatarType === 'custom' && typeof avatarDataUrl === 'string' && avatarDataUrl.startsWith('data:image/')) {
      state.igProfile.avatarType = 'custom';
      state.igProfile.avatarDataUrl = avatarDataUrl;
    }
    pushNotification('Profil Instagrama zaktualizowany! 📱✨', `Twoja nazwa to teraz @${state.igProfile.username}.`, 'success');
    notifyChange();
    return { ok: true, profile: state.igProfile };
  }

  function publishInstagramPost(caption, reactToCaption = true) {
    if (Object.keys(state.equipped).length === 0) {
      return { ok: false, msg: 'Najpierw ubierz lalkę, zanim opublikujesz zdjęcie!' };
    }
    const W = window.GameWorld;
    const postId = 'ig_' + Date.now();
    const authorMeta = {
      mommy: { name: 'Mamusia', avatar: 'assets/char-mommy.jpg' },
      caitlyn: { name: 'Caitlyn', avatar: 'assets/char-caitlyn.jpg' },
      leon: { name: 'Leon', avatar: 'assets/char-leon.jpg?v=2.4.4' },
      gertruda: { name: 'Gertruda', avatar: 'assets/char-gertruda.jpg' },
      joe: { name: 'Joe', avatar: 'assets/char-joe.jpg' },
      violet: { name: 'Violet', avatar: 'assets/char-violet.jpg' }
    };

    const rawUserCaption = String(caption || '').trim();
    let effectiveCaption = rawUserCaption;
    let wasAutoCaption = false;
    if (!effectiveCaption) {
      const autoPool = Array.isArray(W.IG_RANDOM_CAPTIONS) && W.IG_RANDOM_CAPTIONS.length
        ? W.IG_RANDOM_CAPTIONS
        : ['Nowa stylizacja w Ciuszki dla mamusi ✨👑'];
      if (!Array.isArray(state.usedIgAutoCaptions)) state.usedIgAutoCaptions = [];
      let unusedCaps = autoPool.filter(c => !state.usedIgAutoCaptions.includes(c));
      if (unusedCaps.length === 0) {
        state.usedIgAutoCaptions = [];
        unusedCaps = autoPool;
      }
      effectiveCaption = unusedCaps[cryptoRandomInt(unusedCaps.length)] || autoPool[0];
      state.usedIgAutoCaptions.push(effectiveCaption);
      wasAutoCaption = true;
    }

    const activeAuthors = ['mommy'];
    if (state.level >= 3) activeAuthors.push('caitlyn');
    if (isLeonUnlocked()) activeAuthors.push('leon');
    activeAuthors.push('gertruda');
    if (isJoeUnlocked()) activeAuthors.push('joe');
    if (isVioletUnlocked()) activeAuthors.push('violet');

    // Własny opis: wszystkie odblokowane postacie odnoszą się do opisu (gdy opcja włączona).
    // Wylosowany opis (gdy gracz nic nie wpisał): CZĘŚĆ postaci (ok. 50-60%, min. 2) odnosi się bezpośrednio do wylosowanego opisu!
    const captionAwareAuthors = new Set();
    if (reactToCaption && effectiveCaption.length > 0 && typeof W.buildCaptionAwareComment === 'function') {
      if (!wasAutoCaption) {
        activeAuthors.forEach(a => captionAwareAuthors.add(a));
      } else {
        const shuffled = shuffleArrayCopy(activeAuthors);
        const pickCount = Math.min(shuffled.length, Math.max(2, Math.ceil(shuffled.length * 0.55)));
        shuffled.slice(0, pickCount).forEach(a => captionAwareAuthors.add(a));
      }
    }

    const allComments = Array.isArray(W.IG_COMMENTS) ? W.IG_COMMENTS : [];
    if (!Array.isArray(state.usedIgCommentIds)) state.usedIgCommentIds = [];

    const drawUniqueForAuthor = (authorKey) => {
      const meta = authorMeta[authorKey] || authorMeta.mommy;
      const charStage = (authorKey === 'mommy' || authorKey === 'caitlyn' || authorKey === 'leon') ? getRelationshipStage(authorKey).stage : 3;
      if (captionAwareAuthors.has(authorKey)) {
        const capCm = W.buildCaptionAwareComment(authorKey, effectiveCaption, charStage);
        if (capCm) {
          const reps = authorKey === 'caitlyn' ? shuffleArrayCopy(capCm.replies) : capCm.replies;
          return {
            id: 'cm_' + Date.now() + '_' + capCm.id,
            author: authorKey,
            name: meta.name,
            avatar: meta.avatar,
            text: capCm.text,
            replies: reps,
            likedByPlayer: false,
            repliedText: null
          };
        }
      }

      // Filtruj komentarze według poziomu bliskości: przed Etapem 3 (< 150 rep) brak mocno flirciarskich komentarzy!
      let pool = allComments.filter(c => {
        if (c.author !== authorKey) return false;
        if (authorKey === 'mommy' || authorKey === 'caitlyn' || authorKey === 'leon') {
          if (charStage < 3) return (c.minStage || 1) < 3;
          return (c.minStage || 1) >= 3;
        }
        return true;
      });
      if (pool.length === 0) pool = allComments.filter(c => c.author === authorKey);
      if (pool.length === 0) return null;
      let unused = pool.filter(c => !state.usedIgCommentIds.includes(c.id));
      if (unused.length === 0) {
        const poolIds = new Set(pool.map(c => c.id));
        state.usedIgCommentIds = state.usedIgCommentIds.filter(id => !poolIds.has(id));
        unused = pool;
      }
      const picked = unused[cryptoRandomInt(unused.length)] || pool[0];
      state.usedIgCommentIds.push(picked.id);
      const reps = authorKey === 'caitlyn' ? shuffleArrayCopy(picked.replies) : picked.replies;
      return {
        id: 'cm_' + Date.now() + '_' + picked.id,
        author: authorKey,
        name: meta.name,
        avatar: meta.avatar,
        isCreepy: Boolean(picked.creepy),
        text: picked.text,
        replies: reps,
        likedByPlayer: false,
        repliedText: null
      };
    };

    const wasJoeOpen = isJoeUnlocked();
    const eff = getActivePetEffect();
    const igMult = (eff && eff.type === 'ig' && eff.value !== 0) ? Math.max(0.5, 1 + eff.value / 100) : 1;
    const outfitCost = getOutfitCost();
    const popGain = Math.max(4, Math.round((5 + Math.min(7, Math.floor(outfitCost / 40))) * igMult));
    const followersGain = Math.max(12, Math.round((16 + state.level * 9 + cryptoRandomInt(26)) * igMult));
    state.igPopularity = (state.igPopularity || 0) + popGain;
    state.igFollowers = (state.igFollowers || 120) + followersGain;

    const comments = [];
    const mCm = drawUniqueForAuthor('mommy');
    if (mCm) comments.push(mCm);
    if (state.level >= 3) {
      const cCm = drawUniqueForAuthor('caitlyn');
      if (cCm) comments.push(cCm);
    }
    if (isLeonUnlocked()) {
      const lCm = drawUniqueForAuthor('leon');
      if (lCm) comments.push(lCm);
    }
    const gCm = drawUniqueForAuthor('gertruda');
    if (gCm) comments.push(gCm);
    if (isJoeUnlocked()) {
      const jCm = drawUniqueForAuthor('joe');
      if (jCm) comments.push(jCm);
    }
    if (isVioletUnlocked()) {
      const vCm = drawUniqueForAuthor('violet');
      if (vCm) comments.push(vCm);
    }

    // 2 komentarze od fanów / obserwujących NPC!
    const npcPool = shuffleArrayCopy(W.IG_NPC_COMMENTS || []);
    npcPool.slice(0, 2).forEach((npc, idx) => {
      comments.push({
        id: 'cm_npc_' + Date.now() + '_' + idx,
        author: 'npc',
        isNpc: true,
        name: npc.handle,
        icon: npc.icon,
        avatar: null,
        text: npc.text,
        replies: [],
        likedByPlayer: false,
        repliedText: null
      });
    });

    // Creepy komentarz od podejrzanego anonimowego konta (v2.16.0 — z adekwatnymi odpowiedziami!)
    const creepyNpcPool = Array.isArray(W.IG_CREEPY_NPC_COMMENTS) ? W.IG_CREEPY_NPC_COMMENTS : [];
    const shouldSpawnCreepyComment = creepyNpcPool.length > 0 && (
      (state.stats.igPosts || 0) === 0 || (state.joeObsession || 0) >= 40 || cryptoRandomInt(100) < 68
    );
    if (shouldSpawnCreepyComment) {
      let unusedCreepy = creepyNpcPool.filter(c => !state.usedIgCommentIds.includes(c.id));
      if (unusedCreepy.length === 0) {
        const cIds = new Set(creepyNpcPool.map(c => c.id));
        state.usedIgCommentIds = state.usedIgCommentIds.filter(id => !cIds.has(id));
        unusedCreepy = creepyNpcPool;
      }
      const pickedCreepy = unusedCreepy[cryptoRandomInt(unusedCreepy.length)] || creepyNpcPool[0];
      state.usedIgCommentIds.push(pickedCreepy.id);
      comments.push({
        id: 'cm_cnpc_' + Date.now() + '_' + pickedCreepy.id,
        author: 'creepy_npc',
        isNpc: true,
        isCreepy: true,
        name: pickedCreepy.handle,
        icon: pickedCreepy.icon || '👁️',
        avatar: null,
        text: pickedCreepy.text,
        replies: Array.isArray(pickedCreepy.replies) ? pickedCreepy.replies.map(r => ({ ...r })) : [],
        likedByPlayer: false,
        repliedText: null
      });
    }

    const fanLikes = Math.round((42 + state.level * 18 + Math.floor((state.igFollowers || 0) * 0.08) + cryptoRandomInt(85)) * igMult);
    const likedByChars = ['Mamusia'];
    if (state.level >= 3) likedByChars.push('Caitlyn');
    if (isLeonUnlocked()) likedByChars.push('Leon');
    if (isJoeUnlocked()) likedByChars.push('Joe');

    const post = {
      id: postId,
      caption: effectiveCaption,
      wasAutoCaption,
      items: { ...state.equipped },
      variants: { ...(state.itemVariants || {}) },
      backdropId: state.backdropId,
      petId: state.activePetId,
      likes: fanLikes,
      likedByChars,
      comments,
      time: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
    };

    state.instagramPosts.unshift(post);
    if (state.instagramPosts.length > 20) state.instagramPosts.length = 20;
    state.stats.igPosts += 1;

    const charNames = comments.filter(c => !c.isNpc).map(c => c.name).join(', ');
    pushNotification(
      'Nowy post na Instagramie! 📱❤️',
      `+${popGain} popularności, +${followersGain} obserwujących! Skomentowali: ${charNames} oraz fani.`,
      'mommy'
    );
    if (!wasJoeOpen && isJoeUnlocked()) {
      state.timers.nextJoeSightingAt = getNow() + 45 * 1000;
      pushPhoneMessage('pm13', true);
      pushNotification(
        '🧢 Ktoś Cię zauważył w sieci...',
        'Twoja popularność osiągnęła 30! Tajemniczy księgarz w czarnej czapce z daszkiem właśnie zaczął obserwować Twój profil...',
        'joe',
        { type: 'goto_tab', tab: 'joe', label: '🧢 Sprawdź Joe' }
      );
    }
    checkPopularityEvents();
    // Po publikacji na Instagramie może przyjść także niepokojący SMS od stalkera obserwującego Twój profil!
    const creepySmsChance = state.stats.igPosts === 1 ? 100 : 38;
    if (cryptoRandomInt(100) < creepySmsChance) {
      const creepyPool = (W.PHONE_MESSAGES || []).filter(m => {
        if (!m.creepy) return false;
        if (m.requiresJoe && !isJoeUnlocked()) return false;
        return true;
      });
      if (creepyPool.length) {
        const recentIds = new Set((state.phoneMessages || []).slice(0, 5).map(x => x.id));
        const freshCreepy = creepyPool.filter(m => !recentIds.has(m.id));
        const src = freshCreepy.length ? freshCreepy : creepyPool;
        const chosenSms = src[cryptoRandomInt(src.length)];
        if (chosenSms) pushPhoneMessage(chosenSms.id, false);
      }
    }
    notifyChange();
    return { ok: true, post, popGain, followersGain };
  }

  function likeInstagramComment(postId, commentId) {
    const post = state.instagramPosts.find(p => p.id === postId);
    if (!post) return;
    const cm = post.comments.find(c => c.id === commentId);
    if (!cm || cm.likedByPlayer) return;
    cm.likedByPlayer = true;

    if (cm.author === 'mommy') {
      const gained = addCharacterRep('mommy', 3);
      pushNotification('Instagram ❤️ Mamusia', `Polubiłaś komentarz Mamusi! +${gained} reputacji u Mamusi.`, 'mommy');
    } else if (cm.author === 'caitlyn') {
      const gained = addCharacterRep('caitlyn', 3);
      pushNotification('Instagram 💙 Caitlyn', `Polubiłaś komentarz Caitlyn! +${gained} reputacji z Caitlyn.`, 'caitlyn');
    } else if (cm.author === 'leon') {
      const gained = addCharacterRep('leon', 3);
      pushNotification('Instagram 🕶️ Leon', `Polubiłaś komentarz Leona! +${gained} reputacji u Leona.`, 'info');
    } else if (cm.author === 'npc') {
      state.igPopularity = (state.igPopularity || 0) + 1;
      state.igFollowers = (state.igFollowers || 120) + 4;
      pushNotification('Instagram ✨ Fani', `Polubiłaś komentarz ${cm.name}! +1 popularności i +4 obserwujących.`, 'info');
    } else if (cm.author === 'creepy_npc') {
      addExp(2);
      if (isJoeUnlocked()) {
        state.joeObsession = Math.min(100, (state.joeObsession || 0) + 2);
        checkJoe100Event();
      }
      pushNotification('Instagram 👁️ Podejrzane konto', `Polubiłaś niepokojący komentarz ${cm.name}... Czy na pewno warto zachęcać nieznajomego? +2 EXP.`, 'danger');
    } else if (cm.author === 'gertruda') {
      addExp(2);
      pushNotification('Instagram 💅', 'Zareagowałaś z dystansem na komentarz Gertrudy! +2 EXP.', 'info');
    } else if (cm.author === 'joe') {
      state.joeObsession = Math.min(100, (state.joeObsession || 0) + 4);
      checkJoe100Event();
      addExp(2);
      pushNotification('Instagram 🧢 Joe', 'Polubiłaś komentarz Joe... jego obsesja rośnie (+4). +2 EXP.', 'joe');
    } else if (cm.author === 'violet') {
      addExp(3);
      pushNotification('Instagram 🥊 Violet', 'Zareagowałaś z uśmiechem na złośliwość Violet! +3 EXP.', 'violet');
    }
    notifyChange();
  }

  function replyInstagramComment(postId, commentId, replyIdx) {
    const post = state.instagramPosts.find(p => p.id === postId);
    if (!post) return;
    const cm = post.comments.find(c => c.id === commentId);
    if (!cm || cm.repliedText || !cm.replies[replyIdx]) return;
    const opt = cm.replies[replyIdx];
    cm.repliedText = opt.text;

    if (cm.author === 'mommy') {
      const gained = addCharacterRep('mommy', opt.rep);
      pushNotification('Odpowiedź dla Mamusi 💋', `Mamusia uwielbia Twoją odpowiedź na Instagramie! +${gained} reputacji.`, 'mommy');
      if (opt.rep >= 8) {
        checkCaitlynDiscovery('czułej odpowiedzi dla Mamusi na Instagramie', 'mommy', getPriorityChar() === 'caitlyn' || isVipUnlocked('caitlyn') ? 0.24 : 0.12);
        checkLeonDiscovery('czułej odpowiedzi dla Mamusi na Instagramie', getPriorityChar() === 'leon' || isVipUnlocked('leon') ? 0.25 : 0.12);
      }
    } else if (cm.author === 'caitlyn') {
      const gained = addCharacterRep('caitlyn', opt.rep);
      if (opt.safe || !opt.risky) {
        pushNotification('Odpowiedź dla Caitlyn 💙', `Caitlyn uśmiechnęła się na Twój komentarz (+${gained} reputacji).`, 'caitlyn');
      } else {
        pushNotification('Odpowiedź dla Caitlyn 💙', `Flirt w komentarzu! +${gained} reputacji z Caitlyn.`, 'caitlyn');
        checkMommyDiscovery('publicznym flircie z Caitlyn na Instagramie', 0.50);
        checkLeonDiscovery('publicznym flircie z Caitlyn na Instagramie', getPriorityChar() === 'leon' || isVipUnlocked('leon') ? 0.30 : 0.15);
      }
    } else if (cm.author === 'leon') {
      const gained = addCharacterRep('leon', opt.rep);
      pushNotification('Odpowiedź dla Leona 🕶️', `Leon docenił Twoją odpowiedź na Instagramie! +${gained} reputacji.`, 'info');
      if (opt.rep >= 8) {
        checkMommyDiscovery('flircie z Leonem na Instagramie', 0.20, 'Leona');
        checkCaitlynDiscovery('flircie z Leonem na Instagramie', 'leon', getPriorityChar() === 'caitlyn' || isVipUnlocked('caitlyn') ? 0.28 : 0.15);
      }
    } else if (cm.author === 'gertruda') {
      addExp(opt.exp || 5);
      pushNotification('Cięta riposta! 💅', `Twoja odpowiedź dla Gertrudy zebrała mnóstwo serduszek! +${opt.exp || 5} EXP.`, 'success');
    } else if (cm.author === 'joe') {
      const obsDelta = typeof opt.obs === 'number' ? opt.obs : 0;
      state.joeObsession = Math.max(0, Math.min(100, (state.joeObsession || 0) + obsDelta));
      checkJoe100Event();
      addExp(opt.exp || 5);
      pushNotification(
        'Odpowiedź dla Joe 🧢',
        obsDelta > 0
          ? `Joe nie odrywa wzroku od ekranu... Obsesja +${obsDelta}, +${opt.exp || 5} EXP.`
          : `Postawiłaś Joe wyraźną granicę (Obsesja ${obsDelta}). +${opt.exp || 5} EXP.`,
        'joe'
      );
    } else if (cm.author === 'violet') {
      addExp(opt.exp || 6);
      pushNotification('Riposta dla Violet! 🥊', `Nie dałaś się sprowokować zazdrosnej Violet! +${opt.exp || 6} EXP.`, 'violet');
    } else if (cm.author === 'creepy_npc') {
      addExp(opt.exp || 6);
      if (typeof opt.obs === 'number' && isJoeUnlocked()) {
        state.joeObsession = Math.max(0, Math.min(100, (state.joeObsession || 0) + opt.obs));
        checkJoe100Event();
      }
      pushNotification(
        '👁️ Reakcja na podejrzany komentarz',
        `${opt.toast || 'Postawiłaś twardą granicę podejrzanemu obserwatorowi! 🛡️'} (+${opt.exp || 6} EXP)`,
        'danger'
      );
    }
    notifyChange();
  }

  function deleteInstagramPost(postId) {
    state.instagramPosts = state.instagramPosts.filter(p => p.id !== postId);
    notifyChange();
  }

  // -------------------- TASKS & STORY QUESTS --------------------
  function getTaskObj(taskRef) {
    if (!taskRef) return null;
    if (taskRef.kind === 'mommy_regular') return window.GameWorld.MOMMY_TASKS.find(t => t.id === taskRef.id);
    if (taskRef.kind === 'mommy_story') return window.GameWorld.MOMMY_STORY_QUESTS.find(t => t.id === taskRef.id);
    if (taskRef.kind === 'caitlyn') return window.GameWorld.CAITLYN_TASKS.find(t => t.id === taskRef.id);
    if (taskRef.kind === 'leon') return (window.GameWorld.LEON_TASKS || []).find(t => t.id === taskRef.id);
    if (taskRef.kind === 'violet') return window.GameWorld.VIOLET_TASKS.find(t => t.id === taskRef.id);
    if (taskRef.kind === 'vip_special') return window.GameWorld.VIP_SPECIAL_QUESTS.find(t => t.id === taskRef.id);
    if (taskRef.kind === 'favorite_quest') {
      const list = (window.GameWorld.FAVORITE_EXCLUSIVE_QUESTS && window.GameWorld.FAVORITE_EXCLUSIVE_QUESTS[taskRef.who]) || [];
      return list.find(t => t.id === taskRef.id);
    }
    return null;
  }

  function evaluateTask(taskRef) {
    const def = getTaskObj(taskRef);
    if (!def) return { ready: false, checks: [] };
    const checks = def.requirements.map(r => ({ label: r.label, met: r.check(state.equipped) }));
    return { ready: checks.every(c => c.met), checks, def };
  }

  function calculateTaskReward(cost, isStory, forWho = null) {
    const baseRegular = Math.min(cost, 150) + 30;
    const base = isStory ? Math.round(baseRegular * 1.5) : baseRegular;
    // Realny wpływ wyboru Faworyta na nagrody z zadań: +15% monet u Faworyta, -10% u pozostałych!
    let favMult = 1;
    if (forWho && (forWho === 'mommy' || forWho === 'caitlyn' || forWho === 'leon')) {
      favMult = (getPriorityChar() === forWho) ? 1.15 : 0.90;
    }
    const total = Math.round(base * getTotalCoinMultiplier() * favMult);
    return { base, total, favMult };
  }

  function acceptTask(kind) {
    let ref = null;
    if (kind === 'mommy_regular') ref = state.activeMommyTask;
    else if (kind === 'mommy_story') ref = state.activeMommyStory;
    else if (kind === 'caitlyn') ref = state.activeCaitlynTask;
    else if (kind === 'leon') ref = state.activeLeonTask;
    else if (kind === 'violet') ref = state.activeVioletTask;
    else if (kind === 'vip_special') ref = state.activeVipQuest;
    else if (kind === 'favorite_quest') ref = state.activeFavoriteQuest;
    if (!ref) return { ok: false, msg: 'To zadanie nie jest już dostępne.' };
    if (ref.accepted) return { ok: true, already: true };

    const now = getNow();
    ref.accepted = true;
    ref.acceptedAt = now;
    const def = getTaskObj(ref);
    if (kind === 'mommy_regular') {
      ref.expiresAt = now + INTERVALS.MOMMY_TASK_DEADLINE;
      pushNotification('Zaakceptowano zadanie od Mamusi! 💋', `„${def ? def.title : ''}” — odliczanie 10 minut właśnie ruszyło!`, 'mommy');
    } else if (kind === 'mommy_story') {
      pushNotification('Zaakceptowano Zadanie Fabularne! ✨', `„${def ? def.title : ''}” — ubierz się w Garderobie i ruszaj z Mamusią!`, 'mommy');
    } else if (kind === 'caitlyn') {
      ref.expiresAt = now + INTERVALS.CAITLYN_TASK_DEADLINE;
      pushNotification('Zaakceptowano zadanie od Caitlyn! 💙', `„${def ? def.title : ''}” — masz 10 minut na przygotowanie stylizacji!`, 'caitlyn');
    } else if (kind === 'leon') {
      ref.expiresAt = now + INTERVALS.LEON_TASK_DEADLINE;
      pushNotification('Zaakceptowano zadanie od Leona! 🕶️', `„${def ? def.title : ''}” — masz 10 minut na przygotowanie stylizacji!`, 'info');
    } else if (kind === 'violet') {
      ref.expiresAt = now + INTERVALS.VIOLET_TASK_DEADLINE;
      pushNotification('Zaakceptowano zlecenie od Violet! 🥊', `„${def ? def.title : ''}” — masz 10 minut! Nagroda: wyłącznie Diamenty i Monety.`, 'violet');
    } else if (kind === 'vip_special') {
      pushNotification('Zaakceptowano Zadanie Specjalne Pełni Uczuć! 💍✨', `„${def ? def.title : ''}” — przygotuj wyjątkową stylizację!`, ref.who === 'caitlyn' ? 'caitlyn' : (ref.who === 'leon' ? 'info' : 'mommy'));
    } else if (kind === 'favorite_quest') {
      pushNotification('Zaakceptowano Ekskluzywne Zadanie Faworyta! 👑', `„${def ? def.title : ''}” — przygotuj stylizację i odbierz specjalną premię Faworyta!`, ref.who === 'caitlyn' ? 'caitlyn' : (ref.who === 'leon' ? 'info' : 'mommy'));
    }
    notifyChange();
    return { ok: true };
  }

  function completeTask(kind) {
    let ref = null;
    if (kind === 'mommy_regular') ref = state.activeMommyTask;
    else if (kind === 'mommy_story') ref = state.activeMommyStory;
    else if (kind === 'caitlyn') ref = state.activeCaitlynTask;
    else if (kind === 'leon') ref = state.activeLeonTask;
    else if (kind === 'violet') ref = state.activeVioletTask;
    else if (kind === 'vip_special') ref = state.activeVipQuest;
    else if (kind === 'favorite_quest') ref = state.activeFavoriteQuest;

    if (!ref) return { ok: false, msg: 'Brak aktywnego zadania.' };
    if (!ref.accepted) return { ok: false, msg: 'Najpierw kliknij „Akceptuj zadanie”, aby je rozpocząć!' };
    const evalRes = evaluateTask(ref);
    if (!evalRes.ready) return { ok: false, msg: 'Twoja stylizacja nie spełnia jeszcze wszystkich wymagań zadania!' };

    // WYMÓG v2.4.0: Nie można oddać stroju do zadania, dopóki gracz nie kupi go przyciskiem „🛍️ Kup strój”!
    const cost = getOutfitCost();
    const diaCost = getOutfitDiamondCost();
    const alreadyPaid = isCurrentOutfitPaid();
    if ((cost > 0 || diaCost > 0) && !alreadyPaid) {
      return { ok: false, msg: `Najpierw kup ten strój przyciskiem „🛍️ Kup strój” (${cost} monet${diaCost > 0 ? ` + ${diaCost} 💎` : ''}), zanim oddasz zadanie!` };
    }

    state.paidOutfitKey = null;

    // Bonus/kara diamentowa z Tygryska Rajsia przy każdym ukończonym zadaniu!
    const petEff = getActivePetEffect();
    const petBonusDiamonds = (petEff && petEff.type === 'diamonds' && petEff.value !== 0) ? petEff.value : 0;

    // ZADANIE VIOLET: daje WYŁĄCZNIE DIAMENTY i MONETY (ZERO reputacji!)
    if (kind === 'violet') {
      const bonusCoins = Math.round((evalRes.def.coins || 70) * getTotalCoinMultiplier());
      const diamondsWon = Math.max(1, (evalRes.def.diamonds || 15) + petBonusDiamonds);
      const totalCoinsReturned = cost + bonusCoins;
      state.coins += totalCoinsReturned;
      state.diamonds += diamondsWon;
      state.activeVioletTask = null;
      state.timers.nextVioletTaskAt = getNow() + INTERVALS.VIOLET_TASK;
      state.stats.tasksCompleted += 1;
      state.stats.violetTasksCompleted = (state.stats.violetTasksCompleted || 0) + 1;
      checkCharacterGoldGifts();
      pushNotification(
        'Zlecenie dla Violet wykonane! 🥊💎',
        `„${evalRes.def.title}” — otrzymujesz +${diamondsWon} diamentów${petBonusDiamonds > 0 ? ` (w tym +${petBonusDiamonds} od pupila)` : (petBonusDiamonds < 0 ? ` (${petBonusDiamonds} za zaniedbanego pupila!)` : '')} i +${bonusCoins} monet zysku!`,
        'violet'
      );
      addExp(24);
      notifyChange();
      return { ok: true, cost, reward: totalCoinsReturned, diamondsWon, tokensWon: 0, epilogue: null };
    }

    // EKSKLUZYWNE ZADANIE FAWORYTA (DOSTĘPNE TYLKO U AKTUALNEGO FAWORYTA!)
    if (kind === 'favorite_quest') {
      const who = (ref.who === 'caitlyn' || ref.who === 'leon') ? ref.who : 'mommy';
      const reward = calculateTaskReward(cost, true, who);
      const totalCoins = reward.total + 30;
      const diamondsWon = Math.max(1, (evalRes.def.diamonds || 6) + petBonusDiamonds);
      const tokensWon = evalRes.def.tokens || 1;
      state.coins += totalCoins;
      state.diamonds += diamondsWon;
      state.tokens += tokensWon;
      const repGained = addCharacterRep(who, 10);
      const epilogue = { title: evalRes.def.title, location: evalRes.def.location, text: evalRes.def.epilogue, reward: totalCoins, cost, tokensWon, diamondsWon };
      state.activeFavoriteQuest = null;
      state.timers.nextFavoriteQuestAt = getNow() + INTERVALS.FAVORITE_QUEST;
      state.stats.storyCompleted += 1;
      pushNotification(
        'Zadanie Faworyta ukończone! 👑✨',
        `${evalRes.def.title}: +${totalCoins} monet, +${diamondsWon} 💎, +${tokensWon} bilet i +${repGained} rep!`,
        who === 'leon' ? 'info' : who
      );
      addExp(28);
      notifyChange();
      return { ok: true, cost, reward: totalCoins, diamondsWon, tokensWon, epilogue };
    }

    // ZADANIE SPECJALNE PEŁNI UCZUĆ (250+ rep i oficjalna para VIP): premie rosną ze stopniem VIP!
    if (kind === 'vip_special') {
      const who = (ref.who === 'caitlyn' || ref.who === 'leon') ? ref.who : 'mommy';
      const tierNum = getActiveVipTier(who);
      const tierMult = tierNum >= 3 ? 1.20 : (tierNum >= 2 ? 1.10 : 1.0);
      const baseReward = calculateTaskReward(cost, true, who);
      const totalCoins = Math.round(baseReward.total * tierMult) + 40;
      const diamondsWon = Math.max(1, (evalRes.def.diamonds || 15) + petBonusDiamonds);
      const tokensWon = evalRes.def.tokens || 2;
      state.coins += totalCoins;
      state.diamonds += diamondsWon;
      state.tokens += tokensWon;
      addCharacterRep(who, 10);
      const epilogue = { title: evalRes.def.title, location: evalRes.def.location, text: evalRes.def.epilogue, reward: totalCoins, cost, tokensWon, diamondsWon };
      state.activeVipQuest = null;
      state.timers.nextVipQuestAt = getNow() + INTERVALS.VIP_QUEST;
      state.stats.storyCompleted += 1;
      pushNotification(
        'Zadanie Specjalne Pełni Uczuć ukończone! 💍✨',
        `${evalRes.def.title}: +${totalCoins} monet, +${diamondsWon} diamentów, +${tokensWon} bilety!`,
        who === 'leon' ? 'info' : who
      );
      addExp(30);
      notifyChange();
      return { ok: true, cost, reward: totalCoins, diamondsWon, tokensWon, epilogue };
    }

    const isStory = kind === 'mommy_story';
    const taskOwner = (kind === 'caitlyn') ? 'caitlyn' : ((kind === 'leon') ? 'leon' : 'mommy');
    const isFavOwner = getPriorityChar() === taskOwner;
    const reward = calculateTaskReward(cost, isStory, taskOwner);
    const favDiamondBonus = isFavOwner ? 2 : 0;
    const totalDiamondsWon = Math.max(0, favDiamondBonus + petBonusDiamonds);
    state.coins += reward.total;
    if (totalDiamondsWon > 0) state.diamonds += totalDiamondsWon;

    const tokenChance = isStory ? 0.50 : (isFavOwner ? 0.35 : 0.25);
    let tokensWon = 0;
    if (Math.random() < tokenChance) {
      tokensWon = isStory ? 2 : 1;
      state.tokens += tokensWon;
    }

    const now = getNow();
    const expGain = 20;
    let epilogue = null;
    const diaNote = totalDiamondsWon > 0 ? ` oraz +${totalDiamondsWon} 💎${isFavOwner ? ' (premia Faworyta!)' : ''}` : '';

    if (kind === 'mommy_regular') {
      state.activeMommyTask = null;
      state.timers.nextMommyTaskAt = now + INTERVALS.MOMMY_TASK;
      const repGained = addCharacterRep('mommy', 5);
      state.stats.tasksCompleted += 1;
      pushNotification('Zadanie od Mamusi wykonane! 💋', `Nagroda: +${reward.total} monet, +${repGained} rep, +${expGain} EXP${diaNote}${tokensWon ? ` i +${tokensWon} bilet kasyna!` : ''}`, 'mommy');
    } else if (kind === 'mommy_story') {
      epilogue = { title: evalRes.def.title, location: evalRes.def.location, text: evalRes.def.epilogue, reward: reward.total, cost, tokensWon, diamondsWon: totalDiamondsWon };
      state.activeMommyStory = null;
      state.timers.nextMommyStoryAt = now + INTERVALS.MOMMY_STORY;
      const repGained = addCharacterRep('mommy', 12);
      state.stats.storyCompleted += 1;
      pushNotification('Zadanie Fabularne ukończone! ✨', `${evalRes.def.location}: +${reward.total} monet, +${repGained} rep, +${expGain} EXP${diaNote}${tokensWon ? ` i +${tokensWon} bilety kasyna!` : ''}`, 'mommy');
    } else if (kind === 'caitlyn') {
      state.activeCaitlynTask = null;
      state.timers.nextCaitlynTaskAt = now + INTERVALS.CAITLYN_TASK;
      const repGained = addCharacterRep('caitlyn', 8);
      state.stats.tasksCompleted += 1;
      pushNotification('Zadanie od Caitlyn wykonane! 💙', `Nagroda: +${reward.total} monet, +${repGained} rep, +${expGain} EXP${diaNote}${tokensWon ? ` i +${tokensWon} bilet kasyna!` : ''}`, 'caitlyn');
      checkMommyDiscovery('zadaniu dla Caitlyn');
      checkLeonDiscovery('zadaniu dla Caitlyn');
    } else if (kind === 'leon') {
      state.activeLeonTask = null;
      state.timers.nextLeonTaskAt = now + INTERVALS.LEON_TASK;
      const repGained = addCharacterRep('leon', 8);
      state.stats.tasksCompleted += 1;
      pushNotification('Zadanie od Leona wykonane! 🕶️', `Nagroda: +${reward.total} monet, +${repGained} rep, +${expGain} EXP${diaNote}${tokensWon ? ` i +${tokensWon} bilet kasyna!` : ''}`, 'info');
      checkMommyDiscovery('zadaniu dla Leona', null, 'Leona');
      checkCaitlynDiscovery('zadaniu dla Leona', 'leon');
    }

    addExp(expGain);
    notifyChange();
    return { ok: true, cost, reward: reward.total, diamondsWon: totalDiamondsWon, tokensWon, epilogue };
  }

  function checkMommyDiscovery(contextLabel, customChance = null, rivalName = 'Caitlyn') {
    // Gdy gracz wybrał innego faworyta niż Mamusia, mechanika nakrycia przez Mamusię NIE działa na tego aktualnego faworyta!
    const targetKey = (rivalName === 'Leona' || rivalName === 'Leon') ? 'leon' : 'caitlyn';
    if (getPriorityChar() === targetKey) {
      return false;
    }
    const jeal = getJealousyLevelFor('mommy');
    const baseChance = 0.10 + Math.random() * 0.05 + jeal.level * 0.025;
    const chance = typeof customChance === 'number' ? customChance : Math.min(0.40, baseChance);
    const discovered = Math.random() < chance;
    if (discovered) {
      const repLoss = Math.round(15 * jeal.catchMult);
      state.mommyRep -= repLoss;
      pushNotification(`WPADKA! Mamusia dowiedziała się o ${rivalName}! 😱`, `Mamusia nakryła Cię po ${contextLabel}! Tracisz -${repLoss} reputacji u Mamusi${jeal.level >= 2 ? ` (zaostrzona kara: ${jeal.label})` : ''}.`, 'danger');
      checkOfficialCoupleCollapse();
    } else {
      pushNotification('Sekret bezpieczny! 🤫', `Mamusia NIE dowiedziała się o Twoim spotkaniu (${contextLabel}).`, rivalName === 'Leona' ? 'info' : 'caitlyn');
    }
    notifyChange();
    return discovered;
  }

  // MECHANIKA NAKRYCIA NAS U CAITLYN (v2.9.0: mniejszy minus reputacji, gdy nakryje nas na flircie z Mamusią!)
  function checkCaitlynDiscovery(contextLabel, rivalWho = 'mommy', customChance = null) {
    if (state.level < 3) return false;
    const caitRep = state.caitlynRep || 0;
    const caitHighStake = getPriorityChar() === 'caitlyn' || isVipUnlocked('caitlyn');
    if (caitRep < 80 && !caitHighStake) return false;
    const jeal = getJealousyLevelFor('caitlyn');
    const isMommyRival = rivalWho === 'mommy';
    const baseChance = isMommyRival
      ? ((caitHighStake ? 0.14 : 0.09) + Math.random() * 0.05 + jeal.level * 0.015)
      : ((caitHighStake ? 0.18 : 0.11) + Math.random() * 0.06 + jeal.level * 0.02);
    const chance = typeof customChance === 'number' ? customChance : Math.min(0.42, baseChance);
    const discovered = Math.random() < chance;
    if (discovered) {
      // Mniejsze minusy reputacji, gdy Caitlyn nakryje nas na flircie z Mamusią!
      const repLoss = isMommyRival
        ? Math.max(4, Math.round((caitHighStake ? 7 : 5) * Math.min(1.45, jeal.catchMult)))
        : Math.round((caitHighStake ? 17 : 13) * jeal.catchMult);
      state.caitlynRep = caitRep - repLoss;
      pushNotification(
        isMommyRival
          ? '💙 WPADKA! Caitlyn nakryła Cię z Mamusią...'
          : '💙 WPADKA! Caitlyn nakryła Cię z Leonem! 😱',
        isMommyRival
          ? `Caitlyn dostrzegła Cię przy ${contextLabel}. Westchnęła z lekką zazdrością, ale rozumie Waszą relację — tracisz tylko -${repLoss} reputacji z Caitlyn.`
          : `Caitlyn zobaczyła Cię przy ${contextLabel} i jej oczy pociemniały z zazdrości! Tracisz -${repLoss} reputacji z Caitlyn${jeal.level >= 2 ? ` (${jeal.label})` : ''}.`,
        'danger'
      );
      checkOfficialCoupleCollapse();
      notifyChange();
    }
    return discovered;
  }

  // MECHANIKA NAKRYCIA NAS U LEONA (analogiczna do Mamusi — kara rośnie z zazdrością o zaawansowane etapy!)
  function checkLeonDiscovery(contextLabel, customChance = null) {
    if (!isLeonUnlocked()) return false;
    const leonRep = state.leonRep || 0;
    const leonHighStake = getPriorityChar() === 'leon' || isVipUnlocked('leon');
    if (leonRep < 80 && !leonHighStake) return false;
    const jeal = getJealousyLevelFor('leon');
    const baseChance = (leonHighStake ? (0.18 + Math.random() * 0.07) : (0.10 + Math.random() * 0.05)) + jeal.level * 0.02;
    const chance = typeof customChance === 'number' ? customChance : Math.min(0.45, baseChance);
    const discovered = Math.random() < chance;
    if (discovered) {
      const repLoss = Math.round((leonHighStake ? 18 : 14) * jeal.catchMult);
      state.leonRep = leonRep - repLoss;
      pushNotification(
        '🕶️ WPADKA! Leon Cię nakrył... 😔',
        `Leon przypadkiem zobaczył Cię przy ${contextLabel}. Spojrzał chłodno i odwrócił się bez słowa... Tracisz -${repLoss} reputacji u Leona${jeal.level >= 2 ? ` (${jeal.label})` : ''}.`,
        'danger'
      );
      checkOfficialCoupleCollapse();
      notifyChange();
    }
    return discovered;
  }

  // -------------------- DIALOGUES, COLD RECOVERY, ROSES & AUTO DATE INVITATIONS --------------------
  function answerColdDialogue(who, dialogueId, optionIdx) {
    const basePool = (window.GameWorld.COLD_RECOVERY_DIALOGUES && window.GameWorld.COLD_RECOVERY_DIALOGUES[who]) || [];
    const extraMom = (who === 'mommy' && hasOtherVipPartner('mommy'))
      ? (window.GameWorld.MOMMY_DIALOGUES || []).filter(d => d.otherCoupleJealous)
      : [];
    const pool = [...extraMom, ...basePool];
    const dlg = pool.find(d => d.id === dialogueId);
    if (!dlg || !dlg.options[optionIdx]) return null;
    const optRaw = dlg.options[optionIdx];
    const vp = dlg.coupleJealous ? getAnyVipPartner() : null;
    const opt = vp ? { ...optRaw, text: formatJoeJealousText(optRaw.text, vp), reply: formatJoeJealousText(optRaw.reply, vp) } : optRaw;
    const gained = addCharacterRep(who, opt.rep, { exactRecovery: true });
    const now = getNow();
    if (who === 'mommy') {
      state.timers.mommyDialogueCdUntil = now + 45 * 1000;
      state.dialogueBags.currentMommyId = drawDialogueId('mommy');
    } else if (who === 'caitlyn') {
      state.timers.caitlynFlirtCdUntil = now + 25 * 1000;
      state.dialogueBags.currentCaitlynId = drawDialogueId('caitlyn');
    } else if (who === 'leon') {
      state.timers.leonDialogueCdUntil = now + 35 * 1000;
      state.dialogueBags.currentLeonId = drawDialogueId('leon');
    }
    const nm = who === 'caitlyn' ? 'Caitlyn' : (who === 'leon' ? 'Leon' : 'Mamusia');
    pushNotification(
      gained > 0 ? `❄️ Krok ku pojednaniu (${nm})` : `❄️ Chłód trwa (${nm})`,
      gained > 0 ? `Odzyskano +${gained} reputacji (obecnie ${getCharRep(who)}). Dopóki nie wrócisz na 0, reputacja rośnie bardzo powoli.` : `Stracono ${gained} reputacji.`,
      gained > 0 ? 'info' : 'danger'
    );
    notifyChange();
    return opt;
  }

  function answerMommyDialogue(dialogueId, optionIdx) {
    if (isCharacterCold('mommy')) return answerColdDialogue('mommy', dialogueId, optionIdx);
    const dlg = window.GameWorld.MOMMY_DIALOGUES.find(d => d.id === dialogueId);
    if (!dlg || !dlg.options[optionIdx]) return null;
    const optRaw = dlg.options[optionIdx];
    const vp = dlg.coupleJealous ? getAnyVipPartner() : null;
    const opt = vp ? { ...optRaw, text: formatJoeJealousText(optRaw.text, vp), reply: formatJoeJealousText(optRaw.reply, vp) } : optRaw;
    const stage = getRelationshipStage('mommy');
    const gained = addCharacterRep('mommy', opt.rep);
    if (dlg.abandonedOnly && opt.isBest && state.favoriteAbandoned) {
      state.favoriteAbandoned.mommy = false;
      resetDialogueBagFor('mommy');
    }

    const isBest = Boolean(opt.isBest || opt.tokens > 0);
    let tokensGain = 0;
    let coinsGain = 0;
    if (isBest) {
      tokensGain = stage.goodTickets;
      coinsGain = stage.goodCoins;
      if (tokensGain > 0) state.tokens += tokensGain;
      if (coinsGain > 0) state.coins += coinsGain;
    }

    state.timers.mommyDialogueCdUntil = getNow() + 60 * 1000;
    state.dialogueBags.currentMommyId = drawDialogueId('mommy');

    if (isBest) {
      const gifts = [];
      if (tokensGain > 0) gifts.push(`+${tokensGain} ${tokensGain === 1 ? 'bilet' : 'bilety'} do kasyna`);
      if (coinsGain > 0) gifts.push(`+${coinsGain} monet`);
      pushNotification('Mamusia zachwycona! 💋', `+${gained} reputacji${gifts.length ? ' oraz ' + gifts.join(' i ') : ''}!`, 'mommy');
      if (stage.stage >= 2) {
        applyRomanticRippleJealousy('mommy', 'flirciarskiej rozmowie');
        checkCaitlynDiscovery('czułej rozmowie z Mamusią', 'mommy');
        checkLeonDiscovery('czułej rozmowie z Mamusią');
      }
    } else if (gained < 0) {
      pushNotification('Mamusia niezadowolona 😠', `${gained} reputacji u Mamusi.`, 'danger');
    }
    notifyChange();
    return opt;
  }

  function answerCaitlynFlirt(flirtId, optionIdx) {
    if (state.level < 3) return null;
    if (isCharacterCold('caitlyn')) return answerColdDialogue('caitlyn', flirtId, optionIdx);
    const fl = window.GameWorld.CAITLYN_FLIRTS.find(f => f.id === flirtId);
    if (!fl || !fl.options[optionIdx]) return null;
    const opt = fl.options[optionIdx];
    const stage = getRelationshipStage('caitlyn');
    const gained = addCharacterRep('caitlyn', opt.rep);
    if (fl.abandonedOnly && opt.isBest && state.favoriteAbandoned) {
      state.favoriteAbandoned.caitlyn = false;
      resetDialogueBagFor('caitlyn');
    }

    const isBest = Boolean(opt.isBest || opt.tokens > 0);
    let tokensGain = 0;
    let coinsGain = 0;
    if (isBest) {
      tokensGain = stage.goodTickets;
      coinsGain = stage.goodCoins;
      if (tokensGain > 0) state.tokens += tokensGain;
      if (coinsGain > 0) state.coins += coinsGain;
    }

    state.timers.caitlynFlirtCdUntil = getNow() + 25 * 1000;
    state.dialogueBags.currentCaitlynId = drawDialogueId('caitlyn');

    if (opt.safe) {
      pushNotification('Rozmowa z Caitlyn 💙', `+${gained} reputacji z Caitlyn. Nikt nic nie zauważył!`, 'caitlyn');
    } else {
      if (isBest) {
        const gifts = [];
        if (tokensGain > 0) gifts.push(`+${tokensGain} ${tokensGain === 1 ? 'bilet' : 'bilety'} do kasyna`);
        if (coinsGain > 0) gifts.push(`+${coinsGain} monet`);
        pushNotification('Caitlyn zauroczona! 💙', `+${gained} reputacji z Caitlyn${gifts.length ? ' oraz ' + gifts.join(' i ') : ''}!`, 'caitlyn');
      }
      applyRomanticRippleJealousy('caitlyn', 'flirciarskiej rozmowie');
      checkMommyDiscovery('flircie z Caitlyn');
      checkLeonDiscovery('flircie z Caitlyn');
    }
    notifyChange();
    return opt;
  }

  function answerLeonDialogue(dialogueId, optionIdx) {
    if (!isLeonUnlocked()) return null;
    if (isCharacterCold('leon')) return answerColdDialogue('leon', dialogueId, optionIdx);
    const dlg = (window.GameWorld.LEON_DIALOGUES || []).find(d => d.id === dialogueId);
    if (!dlg || !dlg.options[optionIdx]) return null;
    const optRaw = dlg.options[optionIdx];
    const vp = dlg.coupleJealous ? getAnyVipPartner() : null;
    const opt = vp ? { ...optRaw, text: formatJoeJealousText(optRaw.text, vp), reply: formatJoeJealousText(optRaw.reply, vp) } : optRaw;
    const stage = getRelationshipStage('leon');
    const gained = addCharacterRep('leon', opt.rep);
    if (dlg.abandonedOnly && opt.isBest && state.favoriteAbandoned) {
      state.favoriteAbandoned.leon = false;
      resetDialogueBagFor('leon');
    }

    const isBest = Boolean(opt.isBest || opt.tokens > 0);
    let tokensGain = 0;
    let coinsGain = 0;
    if (isBest) {
      tokensGain = stage.goodTickets;
      coinsGain = stage.goodCoins;
      if (tokensGain > 0) state.tokens += tokensGain;
      if (coinsGain > 0) state.coins += coinsGain;
    }

    state.timers.leonDialogueCdUntil = getNow() + 40 * 1000;
    state.dialogueBags.currentLeonId = drawDialogueId('leon');

    if (isBest) {
      const gifts = [];
      if (tokensGain > 0) gifts.push(`+${tokensGain} ${tokensGain === 1 ? 'bilet' : 'bilety'} do kasyna`);
      if (coinsGain > 0) gifts.push(`+${coinsGain} monet`);
      pushNotification('Leon uśmiecha się z uznaniem 🕶️', `+${gained} reputacji u Leona${gifts.length ? ' oraz ' + gifts.join(' i ') : ''}!`, 'info');
      if (stage.stage >= 2) {
        applyRomanticRippleJealousy('leon', 'flirciarskiej rozmowie');
        checkMommyDiscovery('czułej rozmowie z Leonem', null, 'Leona');
        checkCaitlynDiscovery('czułej rozmowie z Leonem', 'leon');
      }
    } else if (gained < 0) {
      pushNotification('Leon zachowuje dystans 🕶️', `${gained} reputacji u Leona.`, 'danger');
    }
    notifyChange();
    return opt;
  }

  function giveRose(who) {
    const now = getNow();
    if (who === 'mommy') {
      if (now < state.timers.roseCooldownUntil) return { ok: false, msg: `Kolejna róża za ${formatTime(Math.ceil((state.timers.roseCooldownUntil - now) / 1000))}.` };
      const st = getRelationshipStage('mommy');
      const gained = addCharacterRep('mommy', st.roseRep || 5);
      state.timers.roseCooldownUntil = now + INTERVALS.ROSE_CD;
      pushNotification('Podarowałaś różę Mamusi 🌹', `+${gained} reputacji! Kolejna róża za 5 minut.`, 'mommy');
      applyRomanticRippleJealousy('mommy', 'wręczeniu róży');
      checkCaitlynDiscovery('wręczeniu róży Mamusi', 'mommy');
      checkLeonDiscovery('wręczeniu róży Mamusi');
      notifyChange();
      return { ok: true };
    }
    if (who === 'caitlyn' && state.level >= 3) {
      if (now < state.timers.caitlynRoseCdUntil) return { ok: false, msg: `Kolejna róża za ${formatTime(Math.ceil((state.timers.caitlynRoseCdUntil - now) / 1000))}.` };
      const st = getRelationshipStage('caitlyn');
      const gained = addCharacterRep('caitlyn', st.roseRep || 5);
      state.timers.caitlynRoseCdUntil = now + INTERVALS.ROSE_CD;
      pushNotification('Podarowałaś różę Caitlyn 💙🌹', `+${gained} reputacji z Caitlyn! Kolejna róża za 5 minut.`, 'caitlyn');
      applyRomanticRippleJealousy('caitlyn', 'wręczeniu róży');
      checkMommyDiscovery('wręczeniu róży Caitlyn');
      checkLeonDiscovery('wręczeniu róży Caitlyn');
      notifyChange();
      return { ok: true };
    }
    if (who === 'leon' && isLeonUnlocked()) {
      if (now < (state.timers.leonRoseCdUntil || 0)) return { ok: false, msg: `Kolejna róża za ${formatTime(Math.ceil((state.timers.leonRoseCdUntil - now) / 1000))}.` };
      const st = getRelationshipStage('leon');
      const gained = addCharacterRep('leon', st.roseRep || 5);
      state.timers.leonRoseCdUntil = now + INTERVALS.ROSE_CD;
      pushNotification('Podarowałaś białą różę Leonowi 🤍🌹', `+${gained} reputacji u Leona! Kolejna róża za 5 minut.`, 'info');
      applyRomanticRippleJealousy('leon', 'wręczeniu białej róży');
      checkMommyDiscovery('wręczeniu białej róży Leonowi', null, 'Leona');
      checkCaitlynDiscovery('wręczeniu białej róży Leonowi', 'leon');
      notifyChange();
      return { ok: true };
    }
    return { ok: false };
  }

  function declinePendingDate(who) {
    const now = getNow();
    if (who === 'mommy' && state.pendingMommyDate) {
      state.pendingMommyDate = null;
      state.timers.nextMommyDateAt = now + INTERVALS.MOMMY_DATE;
      addCharacterRep('mommy', -5);
      pushNotification('💔 Odrzucono randkę z Mamusią', 'Mamusia jest urażona Twoją odmową... Tracisz -5 reputacji u Mamusi.', 'danger');
      notifyChange();
    } else if (who === 'caitlyn' && state.pendingCaitlynDate) {
      state.pendingCaitlynDate = null;
      state.timers.nextCaitlynDateAt = now + INTERVALS.CAITLYN_DATE;
      addCharacterRep('caitlyn', -5);
      pushNotification('💔 Odrzucono randkę z Caitlyn', 'Caitlyn ze smutkiem chowa zaproszenie... Tracisz -5 reputacji z Caitlyn.', 'danger');
      notifyChange();
    } else if (who === 'leon' && state.pendingLeonDate) {
      state.pendingLeonDate = null;
      state.timers.nextLeonDateAt = now + INTERVALS.LEON_DATE;
      addCharacterRep('leon', -5);
      pushNotification('💔 Odrzucono randkę z Leonem', 'Leon przyjął odmowę ze spokojem, ale wyraźnie go to zabolało... Tracisz -5 reputacji u Leona.', 'danger');
      notifyChange();
    }
  }

  function completeDateEvent(who, locationId, choiceIdx) {
    const loc = window.GameWorld.DATE_LOCATIONS.find(l => l.id === locationId);
    if (!loc || !loc.choices[choiceIdx]) return null;
    const choice = loc.choices[choiceIdx];
    const now = getNow();

    if (who === 'mommy') {
      const gained = addCharacterRep('mommy', choice.rep);
      state.pendingMommyDate = null;
      state.timers.nextMommyDateAt = now + INTERVALS.MOMMY_DATE;
      state.stats.datesHad += 1;
      pushNotification(`Randka z Mamusią: ${loc.name} 💕`, `Wspaniały wieczór! Zdobyto wyłącznie reputację: +${gained} pkt.`, 'mommy');
      applyRomanticRippleJealousy('mommy', `wyjściu na randkę (${loc.name})`);
      checkCaitlynDiscovery(`randce z Mamusią w miejscu: ${loc.name}`, 'mommy');
      checkLeonDiscovery(`randce z Mamusią w miejscu: ${loc.name}`);
    } else if (who === 'caitlyn') {
      const gained = addCharacterRep('caitlyn', choice.rep);
      state.pendingCaitlynDate = null;
      state.timers.nextCaitlynDateAt = now + INTERVALS.CAITLYN_DATE;
      state.stats.datesHad += 1;
      pushNotification(`Tajna randka z Caitlyn: ${loc.name} 💙`, `Magiczna chwila! Reputacja z Caitlyn: +${gained} pkt.`, 'caitlyn');
      applyRomanticRippleJealousy('caitlyn', `wyjściu na randkę (${loc.name})`);
      checkMommyDiscovery(`randce z Caitlyn w miejscu: ${loc.name}`);
      checkLeonDiscovery(`randce z Caitlyn w miejscu: ${loc.name}`);
    } else if (who === 'leon') {
      const gained = addCharacterRep('leon', choice.rep);
      state.pendingLeonDate = null;
      state.timers.nextLeonDateAt = now + INTERVALS.LEON_DATE;
      state.stats.datesHad += 1;
      pushNotification(`Randka z Leonem: ${loc.name} 🕶️`, `Niezwykle elegancki wieczór! Reputacja u Leona: +${gained} pkt.`, 'info');
      applyRomanticRippleJealousy('leon', `wyjściu na randkę (${loc.name})`);
      checkMommyDiscovery(`randce z Leonem w miejscu: ${loc.name}`, null, 'Leona');
      checkCaitlynDiscovery(`randce z Leonem w miejscu: ${loc.name}`, 'leon');
    }
    notifyChange();
    return choice;
  }

  // -------------------- STALKER JOE (DIALOGI, PODARUNKI & WYDARZENIE SPECJALNE 100% OBSESJI!) --------------------
  function getActiveJoe100Event() {
    const W = window.GameWorld;
    const list = (W && Array.isArray(W.JOE_100_EVENTS) && W.JOE_100_EVENTS.length)
      ? W.JOE_100_EVENTS
      : [W.JOE_100_EVENT];
    if (state.joe100VariantId) {
      const found = list.find(e => e.id === state.joe100VariantId);
      if (found) return found;
    }
    return list[0];
  }

  function checkJoe100Event() {
    if ((state.joeObsession || 0) >= 100 && !state.joe100EventPending) {
      const W = window.GameWorld;
      const list = (W && Array.isArray(W.JOE_100_EVENTS) && W.JOE_100_EVENTS.length)
        ? W.JOE_100_EVENTS
        : [W.JOE_100_EVENT];
      const fresh = list.filter(e => e.id !== state.joe100LastVariantId);
      const pool = fresh.length ? fresh : list;
      const picked = pool[cryptoRandomInt(pool.length)] || list[0];
      state.joe100VariantId = picked.id || 'bookshop';
      state.joe100EventPending = true;
      pushNotification(
        `🚨 WYDARZENIE SPECJALNE: ${picked.title || 'Obsesja Joe 100%!'}`,
        'Obsesja Joe osiągnęła 100%! Twoje decyzje w 3 krokach zadecydują, jak zakończy się ta noc!',
        'danger',
        { type: 'open_joe_event', label: '📖 Rozpocznij Wydarzenie' }
      );
    }
  }

  function isJoeRescuerUnlocked(rescuer) {
    if (!rescuer) return false;
    const rule = rescuer.unlockRule || 'always';
    if (rule === 'always') return true;
    if (rule === 'level3') return state.level >= 3;
    if (rule === 'leon') return isLeonUnlocked();
    if (rule === 'violet') return isVioletUnlocked();
    if (typeof rule === 'string' && rule.startsWith('level')) {
      const req = parseInt(rule.slice(5), 10);
      if (Number.isFinite(req)) return state.level >= req;
    }
    return true;
  }

  function getUnlockedJoeRescuers() {
    const list = (window.GameWorld && window.GameWorld.JOE_100_RESCUERS) || [];
    return list.filter(isJoeRescuerUnlocked);
  }

  function completeJoe100Event(endingKey, dualChoice = null) {
    const W = window.GameWorld;
    const ev = getActiveJoe100Event() || W.JOE_100_EVENT;
    const rescuers = Array.isArray(W.JOE_100_RESCUERS) ? W.JOE_100_RESCUERS : [];
    let ending = null;
    let chosenRescuer = null;

    if (dualChoice && dualChoice.chosenId && dualChoice.unchosenId) {
      const rChosen = rescuers.find(r => r.id === dualChoice.chosenId);
      const rUnchosen = rescuers.find(r => r.id === dualChoice.unchosenId);
      if (rChosen && rUnchosen) {
        chosenRescuer = rChosen;
        const rw = rChosen.rewards || { newObsession: 18, diamonds: 28, coins: 155, tokens: 2, repGain: 25, exp: 48 };
        const repDeltas = { [rChosen.id]: rw.repGain || 25, [rUnchosen.id]: -5 };
        ending = {
          id: `dual_${rChosen.id}_over_${rUnchosen.id}`,
          title: `${rChosen.icon} Wybrałaś ${rChosen.acc} (${rUnchosen.name}: -5 rep)`,
          badge: `Podwójny Ratunek → ${rChosen.name}`,
          portrait: rChosen.portrait,
          epilogue: `${rChosen.chosenEpilogue} ${rUnchosen.unchosenReaction}`,
          newObsession: rw.newObsession != null ? rw.newObsession : 18,
          diamonds: rw.diamonds || 28,
          coins: rw.coins || 155,
          tokens: rw.tokens || 2,
          exp: rw.exp || 48,
          mommyRep: repDeltas.mommy || 0,
          caitlynRep: repDeltas.caitlyn || 0,
          leonRep: repDeltas.leon || 0,
          repDeltas,
          dualInfo: { chosen: rChosen, unchosen: rUnchosen }
        };
      }
    }

    if (!ending) {
      ending = ev && ev.endings && (ev.endings[endingKey] || ev.endings.escape);
    }
    if (!ending) return null;

    state.joe100EventPending = false;
    state.joe100LastVariantId = (ev && ev.id) || state.joe100VariantId || 'bookshop';
    state.joe100VariantId = null;
    state.joe100LastEnding = ending.id;
    state.joe100LastEndingBadge = ending.badge;
    state.joe100Completed = (state.joe100Completed || 0) + 1;
    if (ending.isBadEnding) {
      state.joe100BadEndings = (state.joe100BadEndings || 0) + 1;
    }
    state.joeObsession = ending.newObsession;
    if (ending.diamonds) state.diamonds = Math.max(0, state.diamonds + ending.diamonds);
    if (ending.coins) state.coins = Math.max(0, state.coins + ending.coins);
    if (ending.tokens) state.tokens = Math.max(0, state.tokens + ending.tokens);

    let repTouched = false;
    if (ending.repDeltas && typeof ending.repDeltas === 'object') {
      Object.entries(ending.repDeltas).forEach(([charId, delta]) => {
        if (!delta) return;
        const rDef = rescuers.find(r => r.id === charId);
        const repKey = (rDef && rDef.repKey) || (charId + 'Rep');
        if (charId === 'caitlyn' && state.level < 3) return;
        state[repKey] = (state[repKey] || 0) + delta;
        repTouched = true;
      });
    } else {
      if (ending.mommyRep) {
        state.mommyRep = (state.mommyRep || 0) + ending.mommyRep;
        repTouched = true;
      }
      if (ending.caitlynRep && state.level >= 3) {
        state.caitlynRep = (state.caitlynRep || 0) + ending.caitlynRep;
        repTouched = true;
      }
      if (ending.leonRep) {
        state.leonRep = (state.leonRep || 0) + ending.leonRep;
        repTouched = true;
      }
    }
    if (repTouched) checkRelationshipMilestones();
    checkCharacterGoldGifts();

    const nowTime = new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
    if (chosenRescuer) {
      state.phoneMessages.unshift({
        entryId: 'pm_joe_dual_' + chosenRescuer.id + '_' + Date.now(),
        sender: chosenRescuer.id,
        name: chosenRescuer.name,
        avatar: chosenRescuer.portrait,
        text: chosenRescuer.smsText,
        reaction: chosenRescuer.smsReaction,
        time: nowTime,
        replied: false
      });
      if (state.phoneMessages.length > 30) state.phoneMessages.length = 30;
      state.phoneUnread = (state.phoneUnread || 0) + 1;
    } else if (ending.id === 'mommy_rescue' || ending.id === 'mommy_rescue_over_leon') {
      state.phoneMessages.unshift({
        entryId: 'pm_joe_mom_' + Date.now(),
        sender: 'mommy',
        name: 'Mamusia',
        avatar: 'assets/char-mommy.jpg',
        text: ending.id === 'mommy_rescue_over_leon'
          ? 'Kochanie, już jesteś bezpieczna w pałacu 💋 Cieszę się, że wybrałaś moje ramiona — nawet gdy ten agent pojawił się w drzwiach.'
          : 'Kochanie, już jesteś bezpieczna w pałacu 💋 Podwoiłam ochronę pod Twoimi drzwiami — ten dziwak z księgarni więcej się do Ciebie nie zbliży.',
        reaction: 'Dziękuję, Mamusiu — przy Tobie czuję się bezpiecznie 💋',
        time: nowTime,
        replied: false
      });
      if (state.phoneMessages.length > 30) state.phoneMessages.length = 30;
      state.phoneUnread = (state.phoneUnread || 0) + 1;
    } else if (ending.id === 'leon_rescue' || ending.id === 'leon_rescue_over_mommy') {
      state.phoneMessages.unshift({
        entryId: 'pm_joe_leon_' + Date.now(),
        sender: 'leon',
        name: 'Leon',
        avatar: 'assets/char-leon.jpg?v=2.4.4',
        text: ending.id === 'leon_rescue_over_mommy'
          ? 'Odprowadziłem Cię bezpiecznie do pałacu — dziękuję, że zaufałaś właśnie mnie. Mamusia wyglądała na wściekłą, ale najważniejsze, że nic Ci nie jest 🕶️'
          : 'Sprawdziłem okolicę pod pałacem — czysto. Dobra robota z tym sygnałem. Jeśli księgarz znowu się pojawi, pisz od razu 🕶️',
        reaction: 'Jesteś niezawodny, agencie — dziękuję! 🕶️✨',
        time: nowTime,
        replied: false
      });
      if (state.phoneMessages.length > 30) state.phoneMessages.length = 30;
      state.phoneUnread = (state.phoneUnread || 0) + 1;
    } else if (ending.isBadEnding) {
      state.phoneMessages.unshift({
        entryId: 'pm_joe_bad_' + Date.now(),
        sender: 'joe',
        name: 'Joe',
        avatar: 'assets/char-joe.jpg',
        creepy: true,
        text: 'Cześć, Ty... Szkoda, że musiałaś w końcu wrócić do pałacu. Ale po tej nocy oboje wiemy, że nigdy przede mną nie uciekniesz. — J.',
        reaction: 'Zostaw mnie w spokoju, Joe! 😰',
        replies: [
          { text: 'Zostaw mnie w spokoju, potworze! Ochrona już Cię szuka! 🚨', obs: -5, exp: 7, toast: 'Przekazałaś SMS straży — Twój apartament jest teraz strzeżony! 🛡️' },
          { text: 'Nigdy więcej do mnie nie pisz, Joe! Blokuję ten numer! 🚫', obs: -4, exp: 6, toast: 'Zablokowałaś numer drżącymi dłońmi... 🔒' },
          { text: 'Ta noc była koszmarem... proszę, zniknij z mojego życia! 😰', obs: -2, exp: 5, toast: 'Cisza na ekranie, ale dreszcz wciąż nie mija... 🕯️' }
        ],
        time: nowTime,
        replied: false
      });
      if (state.phoneMessages.length > 30) state.phoneMessages.length = 30;
      if (Array.isArray(state.gossipArticles)) {
        state.gossipArticles.unshift({
          entryId: 'gse_joe_bad_' + Date.now(),
          id: 'gs_joe_bad_' + Date.now(),
          tag: '🚨 TAJEMNICZE ZNIKNIĘCIE',
          headline: 'Szok w pałacu! Gdzie zniknęła nasza księżniczka przez całą noc?!',
          body: 'Dwór huczy od niepokojących plotek — gwiazda pałacu zniknęła bez śladu na całą noc, a z jej telefonu przychodziły dziwnie chłodne i zdawkowe odpowiedzi. Czyżby ktoś więził ją w cieniu miasta?',
          hot: '🔥 9.4 tys. komentarzy!',
          time: nowTime
        });
        if (state.gossipArticles.length > 24) state.gossipArticles.length = 24;
      }
      state.phoneUnread = (state.phoneUnread || 0) + 1;
    }

    const notifKind = chosenRescuer
      ? (chosenRescuer.notifType || 'info')
      : ((ending.isBadEnding || ending.id === 'cage') ? 'danger' : ((ending.id === 'mommy_rescue' || ending.id === 'mommy_rescue_over_leon') ? 'mommy' : ((ending.id === 'leon_rescue' || ending.id === 'leon_rescue_over_mommy') ? 'info' : 'joe')));
    pushNotification(
      `Wydarzenie Joe: ${ending.title}`,
      `${ending.badge} — Obsesja Joe ustawiona na ${ending.newObsession}%.`,
      notifKind
    );
    if (ending.exp) addExp(ending.exp);
    notifyChange();
    return ending;
  }

  // -------------------- KRÓLEWSKIE SPA, BUTIK PREZENTÓW & KANTOR (WYDAWANIE MONET — v2.8.0!) --------------------
  function buyBoutiqueActivity(activityId, targetWho = null) {
    const items = (window.GameWorld && window.GameWorld.BOUTIQUE_ITEMS) || [];
    const item = items.find(x => x.id === activityId);
    if (!item) return { ok: false, msg: 'Nie znaleziono wybranej aktywności.' };
    const now = getNow();
    if (!state.timers.boutiqueCds || typeof state.timers.boutiqueCds !== 'object') {
      state.timers.boutiqueCds = {};
    }
    if (item.group === 'gifts') {
      const sharedGiftUntil = state.timers.boutiqueGiftCdUntil || 0;
      if (sharedGiftUntil > now) {
        const left = Math.ceil((sharedGiftUntil - now) / 1000);
        return { ok: false, msg: `W Butiku Prezentów obowiązuje wspólny 5-minutowy limit! Kolejny prezent możesz kupić za ${formatTime(left)}.` };
      }
    } else {
      const cdUntil = state.timers.boutiqueCds[item.id] || 0;
      if (cdUntil > now) {
        const left = Math.ceil((cdUntil - now) / 1000);
        return { ok: false, msg: `Ta usługa będzie ponownie dostępna za ${formatTime(left)}.` };
      }
    }
    const diamondCost = item.diamondCost || 0;
    const coinCost = item.cost || 0;
    if (coinCost > 0 && state.coins < coinCost) {
      return { ok: false, msg: `Brakuje monet! Potrzebujesz ${coinCost} monet (masz ${state.coins}).` };
    }
    if (diamondCost > 0 && state.diamonds < diamondCost) {
      return { ok: false, msg: `Brakuje diamentów! Potrzebujesz ${diamondCost} 💎 (masz ${state.diamonds} 💎).` };
    }

    let who = null;
    if (item.group === 'gifts' || item.needsTarget) {
      who = (targetWho === 'caitlyn' || targetWho === 'leon') ? targetWho : 'mommy';
      if (who === 'caitlyn' && state.level < 3) return { ok: false, msg: 'Caitlyn odblokowuje się od 3. poziomu!' };
      if (who === 'leon' && !isLeonUnlocked()) return { ok: false, msg: 'Leon odblokowuje się od 5. poziomu!' };
    }

    if (coinCost > 0) state.coins -= coinCost;
    if (diamondCost > 0) state.diamonds -= diamondCost;
    if (item.group === 'gifts') {
      // Wspólny 5-minutowy cooldown dla wszystkich trzech prezentów w Butiku!
      state.timers.boutiqueGiftCdUntil = now + INTERVALS.BOUTIQUE_GIFT_CD;
    } else if (item.cooldownSec > 0) {
      state.timers.boutiqueCds[item.id] = now + item.cooldownSec * 1000;
    }

    const r = item.rewards || {};
    const notes = [];
    if (r.coins) { state.coins += r.coins; notes.push(`+${r.coins} monet`); }
    if (r.diamonds) { state.diamonds += r.diamonds; notes.push(`+${r.diamonds} 💎`); }
    if (r.tickets) { state.tokens += r.tickets; notes.push(`+${r.tickets} 🎟️`); }
    if (r.resetCooldowns) {
      state.timers.roseCooldownUntil = 0;
      state.timers.caitlynRoseCdUntil = 0;
      state.timers.leonRoseCdUntil = 0;
      state.timers.mommyDialogueCdUntil = 0;
      state.timers.caitlynFlirtCdUntil = 0;
      state.timers.leonDialogueCdUntil = 0;
      state.timers.joeDialogueCdUntil = 0;
      state.timers.violetTauntCdUntil = 0;
      state.timers.gertrudaTauntCdUntil = 0;
      state.timers.boutiqueGiftCdUntil = 0;
      state.timers.mommyVipGestureCdUntil = 0;
      state.timers.caitlynVipGestureCdUntil = 0;
      state.timers.leonVipGestureCdUntil = 0;
      state.timers.favoriteGestureCdUntil = 0;
      notes.push('⏳ Wyzerowano cooldowny');
    }
    if (r.healAllPets) {
      Object.keys(state.ownedPets || {}).forEach(pid => {
        const p = state.ownedPets[pid];
        if (p) { p.isSick = false; p.hunger = 100; p.happiness = 100; }
      });
      notes.push('🐾 Pupile na 100%');
    }
    if (r.igPop) {
      state.igPopularity = (state.igPopularity || 0) + r.igPop;
      state.igFollowers = (state.igFollowers || 0) + (r.igFollowers || r.igPop * 6);
      notes.push(`+${r.igPop} Pop. IG`);
    }
    if (r.allRep) {
      const gM = addCharacterRep('mommy', r.allRep, { exactRecovery: isCharacterCold('mommy') });
      notes.push(`+${gM} Rep Mamusia`);
      if (state.level >= 3) {
        const gC = addCharacterRep('caitlyn', r.allRep, { exactRecovery: isCharacterCold('caitlyn') });
        notes.push(`+${gC} Rep Caitlyn`);
      }
      if (isLeonUnlocked()) {
        const gL = addCharacterRep('leon', r.allRep, { exactRecovery: isCharacterCold('leon') });
        notes.push(`+${gL} Rep Leon`);
      }
    }
    if (r.targetRep && who) {
      const gained = addCharacterRep(who, r.targetRep, { exactRecovery: isCharacterCold(who) });
      const nm = who === 'caitlyn' ? 'Caitlyn' : (who === 'leon' ? 'Leon' : 'Mamusia');
      notes.push(`+${gained} Rep (${nm})`);
      const avatar = who === 'caitlyn' ? 'assets/char-caitlyn.jpg' : (who === 'leon' ? 'assets/char-leon.jpg?v=2.4.4' : 'assets/char-mommy.jpg');
      const thankLine = who === 'caitlyn'
        ? `Dziękuję za „${item.name}” 💙 Niesamowity gest — sprawiłaś mi dziś prawdziwą radość!`
        : (who === 'leon'
          ? `„${item.name}”? Nie musiałaś, ale... naprawdę to doceniam. Świetny gust 🕶️`
          : `Skarbie, „${item.name}” jest zachwycający! Uwielbiam, kiedy mnie tak rozpieszczasz 💋✨`);
      state.phoneMessages.unshift({
        entryId: 'pm_gift_' + Date.now(),
        sender: who,
        name: nm,
        avatar,
        text: thankLine,
        reaction: 'Zasługujesz na wszystko, co najlepsze! 🎁💖',
        time: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' }),
        replied: false
      });
      if (state.phoneMessages.length > 30) state.phoneMessages.length = 30;
      state.phoneUnread = (state.phoneUnread || 0) + 1;
    }
    if (r.exp) { addExp(r.exp); notes.push(`+${r.exp} EXP`); }

    if (item.id === 'spa_charity_ball') {
      state.gossipArticles.unshift({
        id: 'gs_ball_' + Date.now(),
        tag: '👑 WIELKI BAL',
        headline: 'Nasza księżniczka wyprawiła Królewski Bal Charytatywny — cały pałac bawił się do białego rana!',
        body: 'Złote konfetti, fontanny szampana i hojność bez granic! Wszystkie najważniejsze osobistości dworu zgodnie przyznały, że to był najlepszy wieczór całego sezonu!',
        hot: '🔥 10/10 w rankingu!'
      });
      if (state.gossipArticles.length > 24) state.gossipArticles.length = 24;
    }

    const paidStr = diamondCost > 0 ? `${diamondCost} 💎` : `${coinCost} monet`;
    pushNotification(`${item.icon} ${item.name}`, `Wydano ${paidStr}. Otrzymano: ${notes.join(', ')}!`, 'success');
    notifyChange();
    return { ok: true, item, summary: notes.join(', ') };
  }

  // -------------------- AKTYWNE ZACZEPIANIE POSTACI PRZY REPUTACJI PONIŻEJ -50 (v2.8.0!) --------------------
  function doColdReachout(who, actionId) {
    if (who !== 'mommy' && who !== 'caitlyn' && who !== 'leon') {
      return { ok: false, msg: 'Nieprawidłowa postać.' };
    }
    const curRep = getCharRep(who);
    if (curRep >= -50) {
      return { ok: false, msg: 'Te specjalne próby pojednania są aktywne przy reputacji poniżej -50.' };
    }
    const pool = (window.GameWorld && window.GameWorld.COLD_REACHOUT_ACTIONS) || [];
    const act = pool.find(a => a.id === actionId);
    if (!act) return { ok: false, msg: 'Nie znaleziono akcji pojednania.' };

    const now = getNow();
    if (!state.timers.reachoutCds || typeof state.timers.reachoutCds !== 'object') {
      state.timers.reachoutCds = {};
    }
    const cdKey = `${who}_${act.id}`;
    const cdUntil = state.timers.reachoutCds[cdKey] || 0;
    if (cdUntil > now) {
      const left = Math.ceil((cdUntil - now) / 1000);
      return { ok: false, msg: `Możesz użyć tego gestu ponownie za ${formatTime(left)}.` };
    }
    if (act.cost > 0 && state.coins < act.cost) {
      return { ok: false, msg: `Potrzebujesz ${act.cost} monet (masz ${state.coins}).` };
    }

    if (act.cost > 0) state.coins -= act.cost;
    state.timers.reachoutCds[cdKey] = now + act.cooldownSec * 1000;

    // exactRecovery: true -> gwarantuje PEŁNY przyrost reputacji, żeby można było realnie wygrzebać się z -100!
    const gained = addCharacterRep(who, act.rep, { exactRecovery: true });
    const newRep = getCharRep(who);
    const nm = who === 'caitlyn' ? 'Caitlyn' : (who === 'leon' ? 'Leon' : 'Mamusia');
    const reply = (act.replies && act.replies[who]) || `${nm} reaguje odrobinę cieplej na Twój gest.`;

    if (act.id === 'grand_gesture') {
      const avatar = who === 'caitlyn' ? 'assets/char-caitlyn.jpg' : (who === 'leon' ? 'assets/char-leon.jpg?v=2.4.4' : 'assets/char-mommy.jpg');
      state.phoneMessages.unshift({
        entryId: 'pm_reach_' + Date.now(),
        sender: who,
        name: nm,
        avatar,
        text: `Twój wielki gest w pałacu zrobił na mnie wrażenie... Nadal potrzebuję chwili, ale zaczynam Ci wybaczać.`,
        reaction: 'Będę cierpliwie czekać — bardzo mi na Tobie zależy 💖',
        time: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' }),
        replied: false
      });
      if (state.phoneMessages.length > 30) state.phoneMessages.length = 30;
      state.phoneUnread = (state.phoneUnread || 0) + 1;
    }

    pushNotification(
      `💔➡️💖 Krok ku zgodzie (${nm})`,
      `${act.icon} Odzyskano +${gained} reputacji (obecnie ${newRep}).`,
      'success'
    );
    notifyChange();
    return { ok: true, gained, newRep, reply, action: act };
  }

  // -------------------- PEŁNIA UCZUĆ (OFICJALNA PARA 250+): TAJNE SPOTKANIA W CIEMNO & CZUŁE GESTY --------------------
  function completeBlindDate(choiceIdx, customOutcome = null) {
    if (!state.pendingBlindDate) return null;
    const bd = window.GameWorld.BLIND_DATES.find(b => b.id === state.pendingBlindDate.id);
    if (!bd) return null;
    const who = state.pendingBlindDate.secretWho || 'mommy';
    const whoName = who === 'caitlyn' ? 'Caitlyn' : (who === 'leon' ? 'Leon' : (who === 'joe' ? 'Joe' : 'Mamusia'));

    // Tryb 1: Przerażona / niezadowolona reakcja, gdy na spotkaniu w ciemno pojawił się Joe (v2.12.0!)
    if (customOutcome && customOutcome.kind === 'joe_scared') {
      state.pendingBlindDate = null;
      state.timers.nextBlindDateAt = getNow() + getNextBlindDateDelay();
      state.stats.datesHad += 1;
      const obsDelta = Number(customOutcome.obsDelta || 0);
      state.joeObsession = Math.max(0, Math.min(100, (state.joeObsession || 0) + obsDelta));
      if (obsDelta > 0) checkJoe100Event();
      const dGain = customOutcome.diamonds || 0;
      const cGain = customOutcome.coins || 0;
      if (dGain) state.diamonds += dGain;
      if (cGain) state.coins += cGain;
      pushNotification(
        '⚠️ Tajne Spotkanie: Pułapka Joe!',
        `Udało Ci się wyrwać! Obsesja Joe: ${obsDelta >= 0 ? '+' : ''}${obsDelta}% (teraz ${state.joeObsession}%), +${dGain} 💎, +${cGain} monet.`,
        'joe'
      );
      addExp(customOutcome.exp || 18);
      notifyChange();
      return { who: 'joe', whoName: 'Joe', outcome: customOutcome, obsDelta };
    }

    // Tryb 2: Rozgałęzienie po rozczarowaniu („liczyłam, że to zaproszenie od kogoś innego”) (v2.12.0!)
    if (customOutcome && customOutcome.kind === 'disappointed') {
      state.pendingBlindDate = null;
      state.timers.nextBlindDateAt = getNow() + getNextBlindDateDelay();
      state.stats.datesHad += 1;
      const rawRep = Number(customOutcome.rep || 0);
      let repDelta = 0;
      if (who === 'mommy' || who === 'caitlyn' || who === 'leon') {
        if (rawRep >= 0) {
          repDelta = addCharacterRep(who, rawRep);
        } else {
          const repKey = who + 'Rep';
          state[repKey] = (state[repKey] || 0) + rawRep;
          repDelta = rawRep;
          checkRelationshipMilestones();
        }
      }
      const dGain = customOutcome.diamonds || 0;
      const cGain = customOutcome.coins || 0;
      if (dGain) state.diamonds += dGain;
      if (cGain) state.coins += cGain;
      pushNotification(
        `🎭 Tajne Spotkanie: ${whoName}`,
        `Rozmowa po szczerym wyznaniu zakończona (${repDelta >= 0 ? '+' : ''}${repDelta} rep, +${dGain} 💎, +${cGain} monet).`,
        repDelta < 0 ? 'danger' : (who === 'leon' ? 'info' : who)
      );
      if (repDelta > 0) {
        if (who === 'caitlyn') {
          checkMommyDiscovery('tajnym spotkaniu w ciemno z Caitlyn', 0.05);
          checkLeonDiscovery('tajnym spotkaniu w ciemno z Caitlyn', 0.08);
        } else if (who === 'mommy') {
          checkCaitlynDiscovery('tajnym spotkaniu w ciemno z Mamusią', 'mommy', 0.08);
          checkLeonDiscovery('tajnym spotkaniu w ciemno z Mamusią', 0.08);
        } else if (who === 'leon') {
          checkMommyDiscovery('tajnym spotkaniu w ciemno z Leonem', 0.05, 'Leona');
          checkCaitlynDiscovery('tajnym spotkaniu w ciemno z Leonem', 'leon', 0.08);
        }
      }
      addExp(customOutcome.exp || 16);
      notifyChange();
      return { who, whoName, outcome: customOutcome, repDelta };
    }

    // Tryb 3: Standardowe wybory romantyczne
    if (!bd.choices[choiceIdx]) return null;
    const ch = bd.choices[choiceIdx];
    state.pendingBlindDate = null;
    state.timers.nextBlindDateAt = getNow() + getNextBlindDateDelay();
    state.stats.datesHad += 1;

    let repGained = 0;
    if (who === 'mommy' || who === 'caitlyn' || who === 'leon') {
      repGained = addCharacterRep(who, Math.min(10, ch.rep));
    } else if (who === 'joe') {
      state.joeObsession = Math.min(100, (state.joeObsession || 0) + 10);
      checkJoe100Event();
    }
    if (ch.diamonds) state.diamonds += ch.diamonds;
    if (ch.coins) state.coins += ch.coins;
    pushNotification(
      `🎭 Tajne Spotkanie: ${whoName}!`,
      `Niespodzianka ujawniona! Nagroda: +${ch.diamonds} diamentów, +${ch.coins} monet${who !== 'joe' ? `, +${repGained} reputacji` : ''}.`,
      who === 'leon' ? 'info' : who
    );
    // Jeśli na Tajnym Spotkaniu w Ciemno pojawiła się inna postać — mała szansa na nakrycie!
    if (who === 'caitlyn') {
      checkMommyDiscovery('tajnym spotkaniu w ciemno z Caitlyn', 0.05);
      checkLeonDiscovery('tajnym spotkaniu w ciemno z Caitlyn', 0.08);
    } else if (who === 'mommy') {
      checkCaitlynDiscovery('tajnym spotkaniu w ciemno z Mamusią', 'mommy', 0.08);
      checkLeonDiscovery('tajnym spotkaniu w ciemno z Mamusią', 0.08);
    } else if (who === 'leon') {
      checkMommyDiscovery('tajnym spotkaniu w ciemno z Leonem', 0.05, 'Leona');
      checkCaitlynDiscovery('tajnym spotkaniu w ciemno z Leonem', 'leon', 0.08);
    }
    addExp(18);
    notifyChange();
    return { who, whoName, choice: ch };
  }

  function declineBlindDate() {
    if (!state.pendingBlindDate) return;
    state.pendingBlindDate = null;
    state.timers.nextBlindDateAt = getNow() + getNextBlindDateDelay();
    notifyChange();
  }

  function completeVipEvent(choiceIdx) {
    if (!state.pendingVipEvent) return null;
    const ev = (window.GameWorld.VIP_TIER_EVENTS || []).find(e => e.id === state.pendingVipEvent.id);
    if (!ev || !ev.choices || !ev.choices[choiceIdx]) return null;
    const ch = ev.choices[choiceIdx];
    const who = state.pendingVipEvent.who || 'mommy';
    state.pendingVipEvent = null;
    state.timers.nextVipEventAt = getNow() + INTERVALS.VIP_EVENT;
    state.stats.datesHad += 1;

    const repGained = addCharacterRep(who, ch.rep || 10);
    if (ch.diamonds) state.diamonds += ch.diamonds;
    if (ch.coins) state.coins += ch.coins;
    applyRomanticRippleJealousy(who, 'wspólnym wyjściu VIP');
    const nm = who === 'caitlyn' ? 'Caitlyn' : (who === 'leon' ? 'Leon' : 'Mamusia');
    pushNotification(
      `💍 Wydarzenie VIP (${ev.tierLabel}) — ${nm}!`,
      `+${repGained} rep, +${ch.diamonds || 0} 💎, +${ch.coins || 0} monet!`,
      who === 'leon' ? 'info' : who
    );
    addExp(25);
    notifyChange();
    return { who, whoName: nm, ev, choice: ch, repGained };
  }

  function doFavoriteGesture(who) {
    if (getPriorityChar() !== who) return { ok: false, msg: 'Dostępne wyłącznie dla Twojego aktualnego Faworyta!' };
    const now = getNow();
    if (now < (state.timers.favoriteGestureCdUntil || 0)) {
      return { ok: false, msg: `Kolejny gest Faworyta za ${formatTime(Math.ceil((state.timers.favoriteGestureCdUntil - now) / 1000))}.` };
    }
    const list = (window.GameWorld.FAVORITE_GESTURES && window.GameWorld.FAVORITE_GESTURES[who]) || [];
    if (!list.length) return { ok: false, msg: 'Brak akcji faworyta.' };
    const pick = list[cryptoRandomInt(list.length)];
    const gained = addCharacterRep(who, pick.rep || 6);
    state.coins += pick.coins || 25;
    state.diamonds += pick.diamonds || 1;
    state.timers.favoriteGestureCdUntil = now + INTERVALS.FAVORITE_GESTURE_CD;
    pushNotification(
      pick.title,
      `${pick.text} (+${gained} rep, +${pick.coins || 25} monet, +${pick.diamonds || 1} 💎)`,
      who === 'leon' ? 'info' : who
    );
    notifyChange();
    return { ok: true, gesture: pick };
  }

  function answerGertrudaTaunt(tauntId, optionIdx) {
    const tObj = (window.GameWorld.GERTRUDA_TAUNTS || []).find(t => t.id === tauntId);
    if (!tObj || !tObj.options || !tObj.options[optionIdx]) return null;
    const opt = tObj.options[optionIdx];
    if (opt.coins > 0) state.coins += opt.coins;
    state.timers.gertrudaTauntCdUntil = getNow() + INTERVALS.GERTRUDA_TAUNT_CD;
    state.dialogueBags.currentGertrudaId = drawDialogueId('gertruda');
    pushNotification('Cięta riposta dla Gertrudy! ⚔️', `+${opt.coins || 8} monet oraz +${opt.exp || 6} EXP!`, 'success');
    if (opt.exp > 0) addExp(opt.exp);
    notifyChange();
    return opt;
  }

  function doVipIntimateGesture(who) {
    if (!isVipUnlocked(who)) return { ok: false, msg: 'Dostępne dopiero po oficjalnym zostaniu parą (250+ reputacji)!' };
    const rep = getCharRep(who);
    const now = getNow();
    const cdKey = who === 'caitlyn' ? 'caitlynVipGestureCdUntil' : (who === 'leon' ? 'leonVipGestureCdUntil' : 'mommyVipGestureCdUntil');
    if (now < (state.timers[cdKey] || 0)) {
      return { ok: false, msg: `Kolejny czuły gest za ${formatTime(Math.ceil((state.timers[cdKey] - now) / 1000))}.` };
    }
    const list = window.GameWorld.VIP_INTIMATE_GESTURES[who] || [];
    const pick = list[cryptoRandomInt(list.length)];
    const tier = window.GameWorld.getVipRelationshipTier(rep);
    const extraCoins = tier ? tier.bonusCoins : 15;
    const gained = addCharacterRep(who, pick.rep);
    state.coins += (pick.coins || 30) + extraCoins;
    state.diamonds += (pick.diamonds || 3);
    state.timers[cdKey] = now + INTERVALS.VIP_GESTURE_CD;
    pushNotification(
      `${pick.title}`,
      `${pick.text} (+${gained} rep, +${(pick.coins || 30) + extraCoins} monet, +${pick.diamonds} 💎)`,
      who === 'leon' ? 'info' : who
    );
    notifyChange();
    return { ok: true, gesture: pick };
  }

  function answerJoeDialogue(dialogueId, optionIdx) {
    const dlg = window.GameWorld.JOE_DIALOGUES.find(d => d.id === dialogueId);
    if (!dlg || !dlg.options[optionIdx]) return null;
    const optRaw = dlg.options[optionIdx];
    const vp = dlg.coupleJealous ? getAnyVipPartner() : null;
    const opt = vp ? { ...optRaw, text: formatJoeJealousText(optRaw.text, vp), reply: formatJoeJealousText(optRaw.reply, vp) } : optRaw;
    const prevObs = state.joeObsession || 0;
    state.joeObsession = Math.max(0, Math.min(100, prevObs + (opt.obsession || 0)));
    const tokGain = (opt.tokens || 0) + (opt.tickets || 0);
    if (opt.coins > 0) state.coins += opt.coins;
    if (opt.diamonds > 0) state.diamonds += opt.diamonds;
    if (tokGain > 0) state.tokens += tokGain;
    state.timers.joeDialogueCdUntil = getNow() + 45 * 1000;
    state.dialogueBags.currentJoeId = drawDialogueId('joe');

    const rewardParts = [];
    if (opt.coins > 0) rewardParts.push(`+${opt.coins} monet`);
    if (opt.diamonds > 0) rewardParts.push(`+${opt.diamonds} 💎`);
    if (tokGain > 0) rewardParts.push(`+${tokGain} ${tokGain === 1 ? 'bilet' : 'bilety'}`);
    if (opt.exp > 0) rewardParts.push(`+${opt.exp} EXP`);
    const obsText = opt.obsession > 0 ? `Obsesja Joe +${opt.obsession}` : (opt.obsession < 0 ? `Obsesja Joe ${opt.obsession}` : 'Dystans zachowany');

    pushNotification(
      opt.obsession < 0 ? 'Postawiłaś granicę Joe 🛡️' : 'Cicha rozmowa z Joe 🧢',
      `${obsText}${rewardParts.length ? ' • ' + rewardParts.join(', ') : ''}.`,
      'joe'
    );
    if (state.joeObsession >= 85 && prevObs < 85 && state.joeObsession < 100) {
      pushNotification('⚠️ Obsesja Joe sięga zenitu!', 'Joe jest Tobą całkowicie opętany — uważaj, co wydarzy się przy 100%...', 'danger', { type: 'goto_tab', tab: 'joe', label: '🧢 Sprawdź Joe' });
    }
    checkJoe100Event();
    checkCharacterGoldGifts();
    if (opt.exp > 0) addExp(opt.exp);
    notifyChange();
    return opt;
  }

  function resolveJoeSighting(accept) {
    if (!state.pendingJoeSighting) return { ok: false, msg: 'Brak aktywnego zdarzenia od Joe.' };
    const def = window.GameWorld.JOE_SIGHTINGS.find(s => s.id === state.pendingJoeSighting.id);
    state.pendingJoeSighting = null;
    state.timers.nextJoeSightingAt = getNow() + INTERVALS.JOE_SIGHTING;
    if (!def) { notifyChange(); return { ok: false }; }

    if (accept) {
      state.joeObsession = Math.min(100, (state.joeObsession || 0) + (def.obsGain || 10));
      if (def.coins) state.coins += def.coins;
      if (def.diamonds) state.diamonds += def.diamonds;
      if (def.tokens) state.tokens += def.tokens;
      addExp(8);
      pushNotification('Przyjęłaś podarunek od Joe 🧢', `„${def.title}” — Obsesja Joe rośnie (+${def.obsGain}).`, 'joe');
      checkJoe100Event();
    } else {
      state.joeObsession = Math.max(0, (state.joeObsession || 0) - (def.obsDrop || 10));
      addExp(12);
      pushNotification('Odrzuciłaś podarunek Joe 🛡️', `Obsesja Joe spadła (-${def.obsDrop}) • +12 EXP.`, 'success');
    }
    notifyChange();
    return { ok: true };
  }

  // -------------------- VIOLET (TAJNA POSTAĆ — 1H POJEDYNKI & KOMENTARZE CO 5 MINUT Z ODPOWIEDZIĄ!) --------------------
  function answerVioletTaunt(tauntId, optionIdx) {
    if (!isVioletUnlocked()) return null;
    const tObj = (window.GameWorld.VIOLET_TAUNTS || []).find(t => t.id === tauntId);
    if (!tObj || !tObj.options || !tObj.options[optionIdx]) return null;
    const opt = tObj.options[optionIdx];
    if (opt.coins > 0) state.coins += opt.coins;
    state.timers.violetTauntCdUntil = getNow() + INTERVALS.VIOLET_TAUNT; // Kolejna uwaga Violet za 5 minut!
    state.dialogueBags.currentVioletId = drawDialogueId('violet');
    // Brak reputacji u Violet — nagroda to wyłącznie monety i EXP
    const parts = [];
    if (opt.coins > 0) parts.push(`+${opt.coins} monet`);
    if (opt.exp > 0) parts.push(`+${opt.exp} EXP`);
    pushNotification('Cięta odpowiedź dla Violet! 🥊', parts.length ? `Zdobyto: ${parts.join(' • ')}.` : 'Odpowiedziałaś Violet!', 'violet');
    if (opt.exp > 0) addExp(opt.exp);
    notifyChange();
    return opt;
  }

  function triggerVioletDuelNow() {
    if (!isVioletUnlocked()) return { ok: false };
    if (state.violetChallenge) return { ok: true, challenge: state.violetChallenge };
    const now = getNow();
    const mode = Math.random() < 0.5 ? 'ttt' : 'rps';
    state.violetChallenge = { mode, appearedAt: now, initiatedBy: 'violet' };
    const gameLabel = mode === 'ttt' ? 'Kółko i Krzyżyk' : 'Kamień, Papier, Nożyce';
    pushNotification(
      'Violet wyzywa Cię na pojedynek! 🥊',
      `„Zobaczymy, co w Tobie widzi Caitlyn!” Wylosowana gra: ${gameLabel}.`,
      'violet',
      { type: 'goto_tab', tab: 'violet', label: '🥊 Stań do walki' }
    );
    notifyChange();
    return { ok: true, challenge: state.violetChallenge };
  }

  function resolveVioletDuel(playerWon, isDraw = false) {
    if (isDraw) return { outcome: 'draw', msg: 'Remis! Violet tylko się krzywi — graj jeszcze raz!' };
    state.violetChallenge = null;
    state.timers.nextVioletDuelAt = getNow() + INTERVALS.VIOLET_DUEL; // Kolejne wyzwanie za 1 godzinę!
    state.violetTauntIdx = ((state.violetTauntIdx || 0) + 1) % (window.GameWorld.VIOLET_TAUNTS.length || 1);

    const furious = isVioletFurious();
    if (playerWon) {
      state.stats.duelsWon += 1;
      state.stats.violetDuelsWon = (state.stats.violetDuelsWon || 0) + 1;
      checkCharacterGoldGifts();
      const winDia = furious ? 15 : 12;
      const winCoins = furious ? 45 : 35;
      if (Math.random() < 0.6) {
        state.diamonds += winDia;
        pushNotification('Pokonałaś Violet! 🥊💎', `Violet rzuca garść klejnotów na stół: +${winDia} diamentów oraz +25 EXP!`, 'violet');
        addExp(25); notifyChange();
        return { outcome: 'win', rewardText: `+${winDia} Diamentów 💎 oraz +25 EXP!` };
      } else {
        state.coins += winCoins;
        pushNotification('Pokonałaś Violet! 🥊', `„Tym razem miałaś szczęście...” Nagroda: +${winCoins} monet oraz +25 EXP!`, 'violet');
        addExp(25); notifyChange();
        return { outcome: 'win', rewardText: `+${winCoins} Monet oraz +25 EXP!` };
      }
    } else {
      const penalty = furious ? 35 : 25;
      const loss = Math.min(state.coins, penalty);
      state.coins = Math.max(0, state.coins - penalty);
      const lossBody = isVioletHappyAboutMommyCouple()
        ? `„Ha! A teraz wracam pocieszać Caitlyn — baw się dobrze z Mamusią!” Tracisz -${loss} monet.`
        : (furious
          ? `„To za Caitlyn, laleczko! Jeszcze nie skończyłam walczyć o jej serce!” Wściekła Violet zabiera -${loss} monet!`
          : `„I tyle z pałacowej księżniczki! Ciekawe, co powie Caitlyn, jak się o tym dowie!” Tracisz -${loss} monet.`);
      pushNotification('Violet wygrała pojedynek! 🥊', lossBody, 'danger');
      notifyChange();
      return { outcome: 'loss', rewardText: `Przegrana! Tracisz -${loss} monet.` };
    }
  }

  // -------------------- INTERAKCJE VIOLET & CAITLYN (POWIADOMIENIA + PLOTKARA PAŁACOWA — v2.10.0!) --------------------
  function triggerVioletCaitlynScene(forceMode = null) {
    if (!isVioletUnlocked()) return null;
    const allEvs = (window.GameWorld && window.GameWorld.VIOLET_CAITLYN_EVENTS) || [];
    if (!allEvs.length) return null;
    const mode = forceMode || ((isVioletHappyAboutMommyCouple() || isCharacterCold('caitlyn')) ? 'comfort' : 'rival');
    const pool = allEvs.filter(e => e.mode === mode);
    const src = pool.length ? pool : allEvs;
    const recentIds = new Set((state.gossipArticles || []).slice(0, 6).map(x => x.id));
    const fresh = src.filter(e => !recentIds.has(e.id));
    const pick = (fresh.length ? fresh : src)[cryptoRandomInt(fresh.length ? fresh.length : src.length)];
    if (!pick) return null;

    if (!Array.isArray(state.gossipArticles)) state.gossipArticles = [];
    state.gossipArticles.unshift({
      entryId: 'gse_vc_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
      id: pick.id,
      tag: pick.gossipTag,
      headline: pick.gossipHeadline,
      body: pick.gossipBody,
      hot: pick.gossipHot,
      time: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
    });
    if (state.gossipArticles.length > 24) state.gossipArticles.length = 24;
    state.phoneUnread = (state.phoneUnread || 0) + 1;

    pushNotification(
      pick.notifTitle,
      pick.notifBody,
      'violet',
      { type: 'open_phone', subtab: 'gossip', label: '📰 Czytaj w Plotkarze' }
    );
    state.timers.nextVioletCaitlynSceneAt = getNow() + INTERVALS.VIOLET_CAITLYN_SCENE;
    notifyChange();
    return pick;
  }

  // -------------------- TELEFON: WIADOMOŚCI (SMS) & PORTAL PLOTKARSKI --------------------
  function pushPhoneMessage(specificId = null, silent = false) {
    const W = window.GameWorld;
    if (!W || !Array.isArray(W.PHONE_MESSAGES)) return null;
    const violetOpen = isVioletUnlocked();
    const joeOpen = isJoeUnlocked();
    let pool = W.PHONE_MESSAGES.filter(m => {
      if (m.minLevel && state.level < m.minLevel) return false;
      if (m.requiresViolet && !violetOpen) return false;
      if (m.requiresJoe && !joeOpen) return false;
      // Nie wysyłaj flirtujących wiadomości od Mamusi / Caitlyn / Leona przed Poziomem Bliskości (150 rep)!
      if (m.sender === 'mommy' && m.minRep && state.mommyRep < m.minRep) return false;
      if (m.sender === 'caitlyn' && m.minRep && state.caitlynRep < m.minRep) return false;
      if (m.sender === 'leon' && m.minRep && (state.leonRep || 0) < m.minRep) return false;
      return true;
    });
    if (!pool.length) return null;

    let picked = specificId ? W.PHONE_MESSAGES.find(m => m.id === specificId) : null;
    if (!picked) {
      const recentIds = new Set((state.phoneMessages || []).slice(0, 6).map(x => x.id));
      const fresh = pool.filter(m => !recentIds.has(m.id));
      const src = fresh.length ? fresh : pool;
      picked = src[cryptoRandomInt(src.length)];
    }
    if (!picked) return null;

    const entry = {
      entryId: 'pme_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
      id: picked.id,
      sender: picked.sender,
      name: picked.name,
      avatar: picked.avatar !== undefined ? picked.avatar : null,
      icon: picked.icon || null,
      creepy: Boolean(picked.creepy || picked.sender === 'unknown'),
      text: picked.text,
      reaction: sanitizePhoneReaction(picked.reaction, (picked.replies && picked.replies[0] && picked.replies[0].text) || 'Dziękuję za wiadomość! 💖'),
      replies: Array.isArray(picked.replies) ? picked.replies.map(r => ({ ...r })) : null,
      replied: false,
      time: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
    };
    if (!Array.isArray(state.phoneMessages)) state.phoneMessages = [];
    state.phoneMessages.unshift(entry);
    if (state.phoneMessages.length > 30) state.phoneMessages.length = 30;
    state.phoneUnread = (state.phoneUnread || 0) + 1;

    if (!silent) {
      const notifType = entry.sender === 'unknown'
        ? 'danger'
        : (picked.sender === 'violet' ? 'violet' : (picked.sender === 'joe' ? 'joe' : (picked.sender === 'caitlyn' ? 'caitlyn' : (picked.sender === 'mommy' ? 'mommy' : 'info'))));
      pushNotification(
        entry.creepy ? `👁️ Niepokojąca wiadomość: ${picked.name}` : `📱 Nowa wiadomość: ${picked.name}`,
        picked.text.length > 78 ? picked.text.slice(0, 75) + '...' : picked.text,
        notifType,
        { type: 'open_phone', subtab: 'messages', label: '📱 Otwórz Telefon' }
      );
    }
    return entry;
  }

  function pushGossipArticle(specificId = null, silent = false) {
    const W = window.GameWorld;
    if (!W || !Array.isArray(W.GOSSIP_ARTICLES)) return null;
    const violetOpen = isVioletUnlocked();
    const joeOpen = isJoeUnlocked();
    let pool = W.GOSSIP_ARTICLES.filter(g => {
      if (g.minLevel && state.level < g.minLevel) return false;
      if (g.requiresViolet && !violetOpen) return false;
      if (g.requiresJoe && !joeOpen) return false;
      return true;
    });
    if (!pool.length) return null;

    let picked = specificId ? W.GOSSIP_ARTICLES.find(g => g.id === specificId) : null;
    if (!picked) {
      const recentIds = new Set((state.gossipArticles || []).slice(0, 5).map(x => x.id));
      const fresh = pool.filter(g => !recentIds.has(g.id));
      const src = fresh.length ? fresh : pool;
      picked = src[cryptoRandomInt(src.length)];
    }
    if (!picked) return null;

    const entry = {
      entryId: 'gse_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
      id: picked.id,
      tag: picked.tag,
      headline: picked.headline,
      body: picked.body,
      hot: picked.hot,
      time: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
    };
    if (!Array.isArray(state.gossipArticles)) state.gossipArticles = [];
    state.gossipArticles.unshift(entry);
    if (state.gossipArticles.length > 24) state.gossipArticles.length = 24;
    state.phoneUnread = (state.phoneUnread || 0) + 1;

    if (!silent) {
      pushNotification(
        `📰 Plotkara Pałacowa: ${picked.tag}`,
        picked.headline,
        picked.requiresViolet ? 'violet' : 'info',
        { type: 'open_phone', subtab: 'gossip', label: '📰 Czytaj Plotki' }
      );
    }
    return entry;
  }

  function markPhoneRead() {
    if (state.phoneUnread > 0) {
      state.phoneUnread = 0;
      notifyChange();
    }
  }

  function reactPhoneMessage(entryId, replyIdx = 0) {
    const msg = (state.phoneMessages || []).find(m => (m.entryId || m.id) === entryId);
    if (!msg || msg.replied) return { ok: false };
    msg.replied = true;
    const hasChoices = Array.isArray(msg.replies) && msg.replies.length > 0;
    const chosen = hasChoices ? (msg.replies[replyIdx] || msg.replies[0]) : null;
    const replyText = chosen
      ? sanitizePhoneReaction(chosen.text)
      : sanitizePhoneReaction(msg.reaction);
    msg.reaction = replyText;

    if (chosen && typeof chosen.obs === 'number' && isJoeUnlocked()) {
      state.joeObsession = Math.max(0, Math.min(100, (state.joeObsession || 0) + chosen.obs));
      checkJoe100Event();
    }
    const expGain = (chosen && typeof chosen.exp === 'number') ? chosen.exp : 3;
    addExp(expGain);

    if (chosen && chosen.toast) {
      pushNotification(
        msg.creepy ? '👁️ Odpowiedziano na podejrzany SMS' : '📱 Odpowiedziano na wiadomość',
        chosen.toast,
        msg.creepy ? (chosen.obs > 0 ? 'joe' : 'danger') : 'info'
      );
    } else {
      pushNotification('📱 Odpowiedziano na wiadomość', `Wysłano: „${replyText}”`, msg.creepy ? 'danger' : 'info');
    }
    notifyChange();
    return { ok: true, replyText };
  }

  // -------------------- GERTRUDA --------------------
  function resolveGertrudaDuel(playerWon, isDraw = false) {
    if (isDraw) return { outcome: 'draw', msg: 'Remis! Spróbuj jeszcze raz!' };
    state.gertrudaChallenge = null;
    state.timers.nextGertrudaAt = getNow() + INTERVALS.GERTRUDA_DUEL;

    if (playerWon) {
      state.stats.duelsWon += 1;
      state.stats.gertrudaDuelsWon = (state.stats.gertrudaDuelsWon || 0) + 1;
      checkCharacterGoldGifts();
      if (Math.random() < 0.5) {
        state.diamonds += 10;
        pushNotification('Pokonałaś Gertrudę! ⚔️💎', 'Nagroda: +10 diamentów oraz +25 EXP!', 'success');
        addExp(25); notifyChange();
        return { outcome: 'win', rewardText: '+10 Diamentów 💎 oraz +25 EXP!' };
      } else {
        state.coins += 20;
        pushNotification('Pokonałaś Gertrudę! ⚔️', 'Nagroda: +20 monet oraz +25 EXP!', 'success');
        addExp(25); notifyChange();
        return { outcome: 'win', rewardText: '+20 Monet oraz +25 EXP!' };
      }
    } else {
      const loss = Math.min(state.coins, 30);
      state.coins = Math.max(0, state.coins - 30);
      pushNotification('Gertruda wygrała pojedynek! 🖤', `Przegrałaś! Tracisz -${loss} monet.`, 'danger');
      notifyChange();
      return { outcome: 'loss', rewardText: `Przegrana! Tracisz -${loss} monet.` };
    }
  }

  function triggerGertrudaNow() {
    if (state.gertrudaChallenge) return { ok: true, challenge: state.gertrudaChallenge };
    const now = getNow();
    // Tylko Gertruda może wyzywać gracza — równe 50/50 między Kółko i Krzyżyk (ttt) a Kamień, Papier, Nożyce (rps)
    const mode = Math.random() < 0.5 ? 'ttt' : 'rps';
    state.gertrudaChallenge = { mode, appearedAt: now, initiatedBy: 'gertruda' };
    const gameLabel = mode === 'ttt' ? 'Kółko i Krzyżyk' : 'Kamień, Papier, Nożyce';
    pushNotification(
      'Gertruda wyzywa Cię na pojedynek! ⚔️',
      `Musisz się obronić! Wylosowana gra: ${gameLabel}.`,
      'gertruda',
      { type: 'goto_tab', tab: 'gertruda', label: '🛡️ Broń się' }
    );
    notifyChange();
    return { ok: true, challenge: state.gertrudaChallenge };
  }

  // -------------------- PETS, PET FOOD SHOP, VET & INVENTORY --------------------
  function buyPet(petId) {
    const pet = window.GameWorld.PETS.find(p => p.id === petId);
    if (!pet) return { ok: false, msg: 'Nieznany pupil.' };
    if (state.level < pet.unlockLevel) return { ok: false, msg: `Ten pupil odblokowuje się na poziomie ${pet.unlockLevel}!` };
    if (state.ownedPets[petId]) return { ok: false, msg: 'Już posiadasz tego zwierzaka!' };
    if (state.coins < pet.price) return { ok: false, msg: `Za mało monet — potrzebujesz ${pet.price}.` };

    state.coins -= pet.price;
    state.ownedPets[petId] = { hunger: 85, happiness: 85, isSick: false };
    state.activePetId = petId;
    pushNotification(`Nowy pupil: ${pet.name}! 🐾`, 'Twój nowy przyjaciel stoi już u dołu portretu!', 'success');
    notifyChange();
    return { ok: true };
  }

  function setActivePet(petId) {
    if (!state.ownedPets[petId]) return;
    state.activePetId = petId;
    notifyChange();
  }

  function buyPetFood(foodId) {
    const food = window.GameWorld.PET_FOODS.find(f => f.id === foodId);
    if (!food) return { ok: false, msg: 'Nieznana karma.' };
    if (state.coins < food.price) return { ok: false, msg: `Potrzebujesz ${food.price} monet.` };
    state.coins -= food.price;
    state.petInventory[foodId] = (state.petInventory[foodId] || 0) + 1;
    // Zakup jedzenia dla zwierzaka bez powiadomień
    notifyChange();
    return { ok: true };
  }

  function buyMedicine() {
    const price = 42;
    if (state.coins < price) return { ok: false, msg: `Lekarstwo u weterynarza kosztuje ${price} monet.` };
    state.coins -= price;
    state.petInventory.medicine = (state.petInventory.medicine || 0) + 1;
    notifyChange();
    return { ok: true };
  }

  function buySnack() {
    const price = 18;
    if (state.coins < price) return { ok: false, msg: `Przekąska u weterynarza kosztuje ${price} monet.` };
    state.coins -= price;
    state.petInventory.snacks = (state.petInventory.snacks || 0) + 1;
    notifyChange();
    return { ok: true };
  }

  function getPetDisplayName(petId) {
    const petDef = window.GameWorld.PETS.find(p => p.id === petId);
    const pState = state.ownedPets && state.ownedPets[petId];
    if (pState && pState.customName && pState.customName.trim()) {
      return pState.customName.trim();
    }
    return petDef ? petDef.name : 'Pupil';
  }

  function renamePet(petId, newName) {
    const pState = state.ownedPets && state.ownedPets[petId];
    const petDef = window.GameWorld.PETS.find(p => p.id === petId);
    if (!pState || !petDef) return { ok: false, msg: 'Nie posiadasz tego zwierzaka.' };
    const cleaned = String(newName || '').replace(/[\r\n\t<>]/g, '').trim().slice(0, 22);
    if (!cleaned) {
      delete pState.customName;
      notifyChange();
      return { ok: true, name: petDef.name, reset: true };
    }
    pState.customName = cleaned;
    notifyChange();
    return { ok: true, name: cleaned };
  }

  function careForPet(petId, action) {
    const pState = state.ownedPets[petId];
    const petDef = window.GameWorld.PETS.find(p => p.id === petId);
    if (!pState || !petDef) return { ok: false, msg: 'Nie masz tego pupila.' };
    const petName = getPetDisplayName(petId);

    if (action === 'feed_crumbs' || action === 'feed_berries' || action === 'feed_gourmet') {
      const foodId = action === 'feed_crumbs' ? 'crumbs' : (action === 'feed_berries' ? 'berries' : 'gourmet');
      const foodDef = window.GameWorld.PET_FOODS.find(f => f.id === foodId);
      if ((state.petInventory[foodId] || 0) <= 0) {
        return { ok: false, msg: `Brak „${foodDef.name}” w ekwipunku! Kup jedzenie w Sklepie z Jedzeniem po prawej.` };
      }
      if (pState.hunger >= 96) {
        if (!pState.overfeedWarned) {
          pState.overfeedWarned = true;
          notifyChange();
          return { ok: false, warned: true, msg: `${petName} ma już pełny brzuszek (${Math.round(pState.hunger)}%)! 🐾 Dalsze dokarmianie na siłę może mu zaszkodzić — lepiej pogłaszcz go lub pobaw się z nim.` };
        }
        state.petInventory[foodId] -= 1;
        pState.hunger = 100;
        pState.overfeedWarned = false;
        pState.isSick = true;
        pState.happiness = Math.max(15, pState.happiness - 12);
        pushNotification(`${petName} przejadł się! 🤒`, `Nakarmiłaś ${petName} mimo pełnego brzuszka — kup lekarstwo u weterynarza, aby szybko wyzdrowiał.`, 'danger');
        notifyChange();
        return { ok: true, sick: true, msg: `Przekarmiłaś ${petName} mimo ostrzeżenia! Podaj mu lekarstwo od weterynarza.` };
      }
      state.petInventory[foodId] -= 1;
      pState.hunger = Math.min(100, pState.hunger + foodDef.hunger);
      pState.happiness = Math.min(100, pState.happiness + foodDef.happiness);
      pState.overfeedWarned = false;
      addExp(2);
      notifyChange();
      return { ok: true, msg: `Nakarmiono ${petName} (${foodDef.name})! +2 EXP` };
    }

    if (action === 'treat') {
      if ((state.petInventory.snacks || 0) <= 0) {
        return { ok: false, msg: 'Brak przekąsek w ekwipunku! Kup je w Gabinecie Weterynarza.' };
      }
      if (pState.hunger >= 96) {
        if (!pState.overfeedWarned) {
          pState.overfeedWarned = true;
          notifyChange();
          return { ok: false, warned: true, msg: `${petName} jest zupełnie najedzony (${Math.round(pState.hunger)}%)! 🐾 Jeśli dasz mu teraz przekąskę na siłę, rozboli go brzuszek.` };
        }
        state.petInventory.snacks -= 1;
        pState.hunger = 100;
        pState.overfeedWarned = false;
        pState.isSick = true;
        pState.happiness = Math.max(15, pState.happiness - 12);
        addExp(2);
        pushNotification(`${petName} rozchorował się z przejedzenia! 🤒`, `Przekąska na pełny brzuszek zaszkodziła ${petName}! Podaj lekarstwo od weterynarza.`, 'danger');
        notifyChange();
        return { ok: true, sick: true, msg: `Przekarmienie! ${petName} rozchorował się. Podaj mu lekarstwo!` };
      }
      state.petInventory.snacks -= 1;
      pState.hunger = Math.min(100, pState.hunger + 10);
      pState.happiness = Math.min(100, pState.happiness + 16);
      pState.overfeedWarned = false;
      addExp(2);
      notifyChange();
      return { ok: true, msg: `${petName} zajada się przekąską! +2 EXP` };
    }

    if (action === 'pet') {
      pState.happiness = Math.min(100, pState.happiness + 12);
      pState.overfeedWarned = false;
      addExp(2); notifyChange();
      return { ok: true, msg: `Pogłaskałaś ${petName}! +2 EXP` };
    }
    if (action === 'play') {
      pState.happiness = Math.min(100, pState.happiness + 18);
      pState.hunger = Math.max(0, pState.hunger - 6);
      pState.overfeedWarned = false;
      addExp(2); notifyChange();
      return { ok: true, msg: `Wspaniała zabawa z ${petName}! +2 EXP` };
    }
    if (action === 'heal') {
      if (!pState.isSick) return { ok: false, msg: `${petName} jest całkowicie zdrowy!` };
      if ((state.petInventory.medicine || 0) <= 0) return { ok: false, msg: 'Brak lekarstwa w ekwipunku! Kup je u weterynarza.' };
      state.petInventory.medicine -= 1;
      pState.isSick = false;
      pState.overfeedWarned = false;
      pState.happiness = Math.min(100, pState.happiness + 20);
      addExp(2);
      pushNotification(`${petName} wyzdrowiał! 💊✨`, 'Lekarstwo zadziałało! Twój pupil znów promienieje zdrowiem.', 'success');
      notifyChange();
      return { ok: true, msg: `Wyleczono ${petName}! +2 EXP` };
    }
    return { ok: false };
  }

  // -------------------- CASINO HOOKS (BLACKJACK = 1 BILET WEJŚCIA, HORSE RACE WIN = +30 MONET!) --------------------
  function casinoStartBlackjack() {
    if (state.tokens < 1) {
      return { ok: false, msg: 'Potrzebujesz 1 biletu kasyna, aby rozpocząć grę w Black Jacka!' };
    }
    state.tokens -= 1;
    notifyChange();
    return { ok: true };
  }

  function getCasinoWinMult() {
    const eff = getActivePetEffect();
    return (eff && eff.type === 'casino' && eff.value !== 0) ? Math.max(0.5, 1 + eff.value / 100) : 1;
  }

  function casinoApplyBlackjackResult(result) {
    const mult = getCasinoWinMult();
    if (result === 'blackjack') {
      const win = Math.round(50 * mult);
      state.coins += win;
      pushNotification('BLACK JACK! 🃏✨', `Naturalne 21! Wygrywasz +${win} monet!`, 'success');
    } else if (result === 'win') {
      const win = Math.round(30 * mult);
      state.coins += win;
      pushNotification('Wygrana w Black Jacku! 🃏', `Wygrywasz +${win} monet!`, 'success');
    } else if (result === 'loss') {
      const lost = Math.min(state.coins, 30);
      state.coins = Math.max(0, state.coins - 30);
      pushNotification('Przegrana w Black Jacku 🃏', `Krupier wygrał. Tracisz -${lost} monet.`, 'danger');
    }
    notifyChange();
  }

  function rollWheelSliceIndex() {
    const slices = window.GameWorld.WHEEL_SLICES;
    const totalW = slices.reduce((acc, s) => acc + s.weight, 0);
    let r = Math.random() * totalW;
    for (let i = 0; i < slices.length; i++) {
      r -= slices[i].weight;
      if (r <= 0) return i;
    }
    return 0;
  }

  function casinoSpinWheel() {
    if (state.tokens < 1) return { ok: false, msg: 'Potrzebujesz 1 biletu kasyna!' };
    state.tokens -= 1;
    const slices = window.GameWorld.WHEEL_SLICES;
    const chosenIdx = rollWheelSliceIndex();
    notifyChange();
    return { ok: true, index: chosenIdx, slice: slices[chosenIdx] };
  }

  function casinoSpinWheelMulti(count = 10) {
    if (state.tokens < count) return { ok: false, msg: `Potrzebujesz ${count} biletów kasyna, aby zakręcić ${count}x naraz!` };
    state.tokens -= count;
    const slices = window.GameWorld.WHEEL_SLICES;
    const results = [];
    for (let k = 0; k < count; k++) {
      const idx = rollWheelSliceIndex();
      results.push({ index: idx, slice: slices[idx] });
    }
    notifyChange();
    return { ok: true, results, lastIndex: results[results.length - 1].index };
  }

  function casinoApplyWheelPrize(slice) {
    const eff = getActivePetEffect();
    let bonusTicket = 0;
    if (eff && eff.type === 'casino' && eff.value > 0 && Math.random() * 100 < eff.value) {
      bonusTicket = 1;
      state.tokens += 1;
    }
    const extraTxt = bonusTicket ? ' (+1 bonusowy bilet od Leśnego Jelonka! 🦌)' : '';
    if (slice.type === 'grandPrize') {
      if (!state.grandPrizeWon) {
        state.grandPrizeWon = true;
        pushNotification('🏆 GRAND PRIZE NA KOLE FORTUNY!!', 'Wygrałaś legendarną Suknię Gwiezdnej Cesarzowej!' + extraTxt, 'success');
      } else {
        state.diamonds += 35;
        pushNotification('🏆 PONOWNY GRAND PRIZE!', 'Otrzymujesz +35 diamentów! 💎' + extraTxt, 'success');
      }
    } else if (slice.type === 'diamonds') {
      state.diamonds += slice.amount;
      pushNotification('Wygrana na Kole Fortuny! 💎', `Wygrywasz +${slice.amount} diamentów!` + extraTxt, 'success');
    } else if (slice.type === 'coins') {
      state.coins += slice.amount;
      pushNotification('Wygrana na Kole Fortuny!', `Wygrywasz +${slice.amount} monet!` + extraTxt, 'success');
    } else if (slice.type === 'token') {
      state.tokens += slice.amount;
      pushNotification('Wygrana na Kole Fortuny!', 'Otrzymujesz +1 bilet kasyna!' + extraTxt, 'info');
    } else {
      pushNotification('Koło Fortuny — Puste pole 😅', 'Tym razem nic nie wygrałaś. Spróbuj ponownie!' + extraTxt, 'info');
    }
    notifyChange();
  }

  function casinoApplyWheelMultiPrizes(results) {
    const summary = { coins: 0, diamonds: 0, tokens: 0, grandPrizeUnlockedNow: false, grandPrizeHits: 0, emptyCount: 0, petBonusTickets: 0, items: [] };
    const eff = getActivePetEffect();
    (results || []).forEach(({ slice }) => {
      summary.items.push(slice);
      if (slice.type === 'grandPrize') {
        summary.grandPrizeHits += 1;
        if (!state.grandPrizeWon) {
          state.grandPrizeWon = true;
          summary.grandPrizeUnlockedNow = true;
        } else {
          state.diamonds += 35;
          summary.diamonds += 35;
        }
      } else if (slice.type === 'diamonds') {
        state.diamonds += slice.amount;
        summary.diamonds += slice.amount;
      } else if (slice.type === 'coins') {
        state.coins += slice.amount;
        summary.coins += slice.amount;
      } else if (slice.type === 'token') {
        state.tokens += slice.amount;
        summary.tokens += slice.amount;
      } else {
        summary.emptyCount += 1;
      }
      if (eff && eff.type === 'casino' && eff.value > 0 && Math.random() * 100 < eff.value) {
        state.tokens += 1;
        summary.tokens += 1;
        summary.petBonusTickets += 1;
      }
    });
    const parts = [];
    if (summary.grandPrizeUnlockedNow) parts.push('🏆 Suknia Grand Prize!');
    if (summary.coins > 0) parts.push(`+${summary.coins} monet`);
    if (summary.diamonds > 0) parts.push(`+${summary.diamonds} 💎`);
    if (summary.tokens > 0) parts.push(`+${summary.tokens} biletów`);
    pushNotification(
      `🎡 Koło Fortuny x${results.length} — Podsumowanie!`,
      parts.length ? `Łączne wygrane: ${parts.join(', ')}.` : 'Niestety same puste pola — spróbuj ponownie!',
      parts.length ? 'success' : 'info'
    );
    notifyChange();
    return summary;
  }

  function casinoStartHorseRace() {
    if (state.tokens < 1) {
      return { ok: false, msg: 'Potrzebujesz 1 biletu kasyna, aby wziąć udział w Wyścigach Konnych!' };
    }
    state.tokens -= 1;
    notifyChange();
    return { ok: true };
  }

  function casinoApplyHorseRace(won) {
    const mult = getCasinoWinMult();
    if (won) {
      const win = Math.round(30 * mult);
      state.coins += win;
      pushNotification('Wygrana na Wyścigach Konnych! 🏇✨', `Twój koń przekroczył metę pierwszy! +${win} monet!`, 'success');
    } else {
      const lost = Math.min(state.coins, 30);
      state.coins = Math.max(0, state.coins - 30);
      pushNotification('Przegrana na Wyścigach Konnych 🏇', `Inny koń był szybszy. Tracisz -${lost} monet.`, 'danger');
    }
    notifyChange();
  }

  // -------------------- KASYNO: KRÓLEWSKA RULETKA (WEJŚCIE: 1 BILET, NAGRODY IDENTYCZNE JAK WYŚCIGI KONNE!) --------------------
  function casinoStartRoulette() {
    if (state.tokens < 1) {
      return { ok: false, msg: 'Potrzebujesz 1 biletu kasyna, aby zagrać w Królewską Ruletkę!' };
    }
    state.tokens -= 1;
    notifyChange();
    return { ok: true };
  }

  function casinoApplyRoulette(won, winningNum, winningColorLabel) {
    const mult = getCasinoWinMult();
    if (won) {
      const win = Math.round(30 * mult);
      state.coins += win;
      pushNotification(
        'Wygrana w Ruletce! 🎯✨',
        `Kulka zatrzymała się na ${winningNum} (${winningColorLabel}) — trafiony zakład! +${win} monet!`,
        'success'
      );
      notifyChange();
      return { won: true, delta: win };
    } else {
      const lost = Math.min(state.coins, 30);
      state.coins = Math.max(0, state.coins - 30);
      pushNotification(
        'Przegrana w Ruletce 🎯',
        `Kulka zatrzymała się na ${winningNum} (${winningColorLabel}). Tracisz -${lost} monet.`,
        'danger'
      );
      notifyChange();
      return { won: false, delta: -lost };
    }
  }

  // -------------------- TICK LOOP (Z OBSŁUGĄ PAUZY, SKALOWANIEM ZADAŃ, BRAMKĄ JOE, LEONEM I TAJNYMI SPOTKANIAMI!) --------------------
  function tick() {
    if (state.isPaused) return;
    const now = Date.now();
    let changed = false;

    const pickLevelScaledTask = (allTasks) => {
      const eligible = (allTasks || []).filter(t => !t.minLevel || state.level >= t.minLevel);
      const src = eligible.length ? eligible : (allTasks || []);
      return src[cryptoRandomInt(src.length)];
    };

    // 1. Mommy task 10-min deadline (ONLY after player accepts the quest!)
    if (state.activeMommyTask && state.activeMommyTask.accepted && state.activeMommyTask.expiresAt && now >= state.activeMommyTask.expiresAt) {
      state.mommyRep -= 10;
      state.activeMommyTask = null;
      state.timers.nextMommyTaskAt = now + INTERVALS.MOMMY_TASK;
      pushNotification('Mamusia się na Ciebie zezłościła! 😡', 'Nie wykonałaś jej zadania w ciągu 10 minut! Tracisz -10 reputacji.', 'danger');
      checkOfficialCoupleCollapse();
      changed = true;
    }

    // 2. Spawn Mommy regular task every 10 min (level-scaled!)
    if (!state.activeMommyTask && now >= state.timers.nextMommyTaskAt) {
      const pick = pickLevelScaledTask(window.GameWorld.MOMMY_TASKS);
      if (pick) {
        state.activeMommyTask = { kind: 'mommy_regular', id: pick.id, appearedAt: now, accepted: false, expiresAt: null };
        pushNotification(
          'Nowe zadanie od Mamusi! 💋',
          `„${pick.title}” — zaakceptuj zadanie, aby rozpocząć 10-minutowe odliczanie!`,
          'mommy',
          { type: 'accept_task', kind: 'mommy_regular', label: '✅ Akceptuj zadanie' }
        );
        changed = true;
      }
    }

    // 3. Spawn Mommy story quest every 1h — ODBLOKOWYWANE PRZY 150 REPUTACJI (Etap 3: Poziom Bliskości)!
    if (state.mommyRep >= 150 && !state.activeMommyStory && now >= state.timers.nextMommyStoryAt) {
      const pool = window.GameWorld.MOMMY_STORY_QUESTS;
      const pick = pool[cryptoRandomInt(pool.length)];
      state.activeMommyStory = { kind: 'mommy_story', id: pick.id, appearedAt: now, accepted: false };
      pushNotification(
        'Nowe Zadanie Fabularne od Mamusi! ✨',
        `„${pick.title}” — czeka na Twoją akceptację!`,
        'mommy',
        { type: 'accept_task', kind: 'mommy_story', label: '✅ Akceptuj zadanie' }
      );
      changed = true;
    }

    // 4. AUTO-ROLLED MOMMY DATE INVITATION — ODBLOKOWYWANE PRZY 100 REPUTACJI!
    if (state.mommyRep >= 100 && !state.pendingMommyDate && now >= state.timers.nextMommyDateAt) {
      const locs = window.GameWorld.DATE_LOCATIONS;
      const picked = locs[cryptoRandomInt(locs.length)];
      state.pendingMommyDate = { locationId: picked.id, appearedAt: now };
      pushNotification(
        `Zaproszenie na randkę od Mamusi! ${picked.icon}`,
        `Mamusia zaprasza Cię na: ${picked.name}! Zaakceptuj zaproszenie, aby zwiększyć reputację.`,
        'mommy',
        { type: 'accept_date', who: 'mommy', locationId: picked.id, label: '💕 Zaakceptuj zaproszenie' }
      );
      changed = true;
    }

    // 5. Caitlyn task 10-min deadline & spawn (co 30 min, od poziomu 3, level-scaled!)
    if (state.level >= 3 && state.activeCaitlynTask && state.activeCaitlynTask.accepted && state.activeCaitlynTask.expiresAt && now >= state.activeCaitlynTask.expiresAt) {
      state.caitlynRep -= 8;
      state.activeCaitlynTask = null;
      state.timers.nextCaitlynTaskAt = now + INTERVALS.CAITLYN_TASK;
      pushNotification('Caitlyn jest rozczarowana 💔', 'Nie zdążyłaś na spotkanie w ciągu 10 minut! Tracisz -8 reputacji z Caitlyn.', 'danger');
      checkOfficialCoupleCollapse();
      changed = true;
    }
    if (state.level >= 3 && !state.activeCaitlynTask && now >= state.timers.nextCaitlynTaskAt) {
      const pick = pickLevelScaledTask(window.GameWorld.CAITLYN_TASKS);
      if (pick) {
        state.activeCaitlynTask = { kind: 'caitlyn', id: pick.id, appearedAt: now, accepted: false, expiresAt: null };
        pushNotification(
          'Nowe zadanie od Caitlyn! 💙',
          `„${pick.title}” — zaakceptuj zadanie, aby rozpocząć 10-minutowe odliczanie!`,
          'caitlyn',
          { type: 'accept_task', kind: 'caitlyn', label: '✅ Akceptuj zadanie' }
        );
        changed = true;
      }
    }

    // 6. AUTO-ROLLED CAITLYN DATE INVITATION — ODBLOKOWYWANE PRZY 100 REPUTACJI Z CAITLYN!
    if (state.level >= 3 && state.caitlynRep >= 100 && !state.pendingCaitlynDate && now >= state.timers.nextCaitlynDateAt) {
      const locs = window.GameWorld.DATE_LOCATIONS;
      const picked = locs[cryptoRandomInt(locs.length)];
      state.pendingCaitlynDate = { locationId: picked.id, appearedAt: now };
      pushNotification(
        `Tajne zaproszenie od Caitlyn! ${picked.icon}`,
        `Caitlyn zaprasza Cię na tajną randkę: ${picked.name}!`,
        'caitlyn',
        { type: 'accept_date', who: 'caitlyn', locationId: picked.id, label: '💙 Zaakceptuj zaproszenie' }
      );
      changed = true;
    }

    // 6a. LEON S. KENNEDY (od poziomu 5!): zadania + zaproszenia na randki (od 100 rep)!
    if (isLeonUnlocked()) {
      if (state.activeLeonTask && state.activeLeonTask.accepted && state.activeLeonTask.expiresAt && now >= state.activeLeonTask.expiresAt) {
        state.leonRep -= 8;
        state.activeLeonTask = null;
        state.timers.nextLeonTaskAt = now + INTERVALS.LEON_TASK;
        pushNotification('Leon musiał wrócić do obowiązków 🕶️', 'Nie zdążyłaś na spotkanie z Leonem w 10 minut (-8 reputacji).', 'danger');
        checkOfficialCoupleCollapse();
        changed = true;
      }
      if (!state.activeLeonTask && now >= (state.timers.nextLeonTaskAt || 0)) {
        const pick = pickLevelScaledTask(window.GameWorld.LEON_TASKS || []);
        if (pick) {
          state.activeLeonTask = { kind: 'leon', id: pick.id, appearedAt: now, accepted: false, expiresAt: null };
          pushNotification(
            'Nowe zadanie od Leona! 🕶️',
            `„${pick.title}” — zaakceptuj zadanie, aby rozpocząć 10-minutowe odliczanie!`,
            'info',
            { type: 'accept_task', kind: 'leon', label: '✅ Akceptuj zadanie' }
          );
          changed = true;
        }
      }
      if ((state.leonRep || 0) >= 100 && !state.pendingLeonDate && now >= (state.timers.nextLeonDateAt || 0)) {
        const locs = window.GameWorld.DATE_LOCATIONS;
        const picked = locs[cryptoRandomInt(locs.length)];
        state.pendingLeonDate = { locationId: picked.id, appearedAt: now };
        pushNotification(
          `Zaproszenie na randkę od Leona! ${picked.icon}`,
          `Leon zaprasza Cię elegancko na: ${picked.name}!`,
          'info',
          { type: 'accept_date', who: 'leon', locationId: picked.id, label: '🕶️ Zaakceptuj zaproszenie' }
        );
        changed = true;
      }
    }

    // 6b. TAJNE SPOTKANIE W CIEMNO (ODBLOKOWYWANE OD 10. POZIOMU OGÓLNEGO! CO 15-20 MINUT, BEZ LICZNIKA W UI!)
    if (state.level >= 10 && !state.pendingBlindDate && now >= (state.timers.nextBlindDateAt || 0)) {
      const bds = window.GameWorld.BLIND_DATES || [];
      if (bds.length) {
        const picked = bds[cryptoRandomInt(bds.length)];
        const candidates = ['mommy', 'mommy'];
        if (state.level >= 3) candidates.push('caitlyn', 'caitlyn');
        if (isLeonUnlocked()) candidates.push('leon', 'leon');
        if (isJoeUnlocked()) {
          candidates.push('joe');
          if ((state.joeObsession || 0) >= 40) candidates.push('joe');
        }
        const secretWho = candidates[cryptoRandomInt(candidates.length)] || 'mommy';
        state.pendingBlindDate = { id: picked.id, secretWho, appearedAt: now };
        // Zapisujemy w Centrum Powiadomień (bez znikającego toasta — bo trwałe pływające okienko czeka w prawym dolnym rogu!)
        pushNotification(
          '🎭 Tajne Spotkanie w Ciemno!',
          `${picked.inviteTitle} — nikt nie wie, kto Cię zaprasza! Kliknij pływające powiadomienie w prawym dolnym rogu.`,
          'info',
          { type: 'accept_blind_date', label: '🎭 Idź na spotkanie' },
          { silentToast: true }
        );
        changed = true;
      }
    }

    // ZADANIE SPECJALNE PEŁNI UCZUĆ (v2.13.0: pojawia się TYLKO JEDEN RAZ na wejście na dany próg VIP!)
    syncVipTierQuestLocks();
    const vipPartners = [];
    if (isVipUnlocked('mommy')) vipPartners.push('mommy');
    if (state.level >= 3 && isVipUnlocked('caitlyn')) vipPartners.push('caitlyn');
    if (isLeonUnlocked() && isVipUnlocked('leon')) vipPartners.push('leon');
    const hasVipPartner = vipPartners.length > 0;
    if (hasVipPartner && !state.activeVipQuest) {
      const eligibleTierEntry = vipPartners.find(who => {
        const tier = getActiveVipTier(who);
        return tier >= 1 && !state.vipTierQuestTriggered[who + '_' + tier];
      });
      if (eligibleTierEntry) {
        const who = eligibleTierEntry;
        const curTier = getActiveVipTier(who);
        const exactTierQs = (window.GameWorld.VIP_SPECIAL_QUESTS || []).filter(q => (q.minVipTier || 1) === curTier);
        const fallbackQs = (window.GameWorld.VIP_SPECIAL_QUESTS || []).filter(q => (q.minVipTier || 1) <= curTier);
        const vqs = exactTierQs.length ? exactTierQs : fallbackQs;
        if (vqs.length) {
          const pick = vqs[cryptoRandomInt(vqs.length)];
          state.vipTierQuestTriggered[who + '_' + curTier] = true;
          state.activeVipQuest = { kind: 'vip_special', id: pick.id, who, tier: curTier, appearedAt: now, accepted: false };
          pushNotification(
            `💍 Zadanie Specjalne (${pick.tierLabel || 'VIP'})!`,
            `„${pick.title}” — unikalne zadanie za wejście na ten próg relacji! Nagroda: diamenty, monety i bilety.`,
            who === 'leon' ? 'info' : who,
            { type: 'accept_task', kind: 'vip_special', label: '✅ Akceptuj zadanie' }
          );
          changed = true;
        }
      }
    }
    if (checkPopularityEvents()) {
      changed = true;
    }
    // CYKLICZNE WYDARZENIA STOPNI VIP (ODBLOKOWYWANE WYŁĄCZNIE DLA AKTUALNEGO STOPNIA VIP!)
    if (hasVipPartner && !state.pendingVipEvent && now >= (state.timers.nextVipEventAt || 0)) {
      const who = vipPartners[cryptoRandomInt(vipPartners.length)] || 'mommy';
      const maxTier = getActiveVipTier(who);
      const evPool = (window.GameWorld.VIP_TIER_EVENTS || []).filter(e => (e.minVipTier || 1) <= maxTier);
      if (evPool.length) {
        const topEvs = evPool.filter(e => (e.minVipTier || 1) === maxTier);
        const src = (topEvs.length && Math.random() < 0.7) ? topEvs : evPool;
        const pick = src[cryptoRandomInt(src.length)];
        state.pendingVipEvent = { id: pick.id, who, tier: pick.minVipTier || 1, appearedAt: now };
        pushNotification(
          `💍 Wydarzenie VIP (${pick.tierLabel})!`,
          `„${pick.title}” — otwórz wydarzenie w zakładce partnera lub kliknij poniżej!`,
          who === 'leon' ? 'info' : who,
          { type: 'open_vip_event', label: '💍 Otwórz Wydarzenie' }
        );
        changed = true;
      }
    }

    // 6c. EKSKLUZYWNE ZADANIE FAWORYTA (tylko dla aktualnego Priorytetu Serca!)
    const curPrio = getPriorityChar();
    if (!state.activeFavoriteQuest && now >= (state.timers.nextFavoriteQuestAt || 0)) {
      const fPool = (window.GameWorld.FAVORITE_EXCLUSIVE_QUESTS && window.GameWorld.FAVORITE_EXCLUSIVE_QUESTS[curPrio]) || [];
      if (fPool.length) {
        const pick = fPool[cryptoRandomInt(fPool.length)];
        state.activeFavoriteQuest = { kind: 'favorite_quest', who: curPrio, id: pick.id, appearedAt: now, accepted: false };
        const pName = curPrio === 'caitlyn' ? 'Caitlyn' : (curPrio === 'leon' ? 'Leona' : 'Mamusi');
        pushNotification(
          `👑 Ekskluzywne Zadanie Faworyta (${pName})!`,
          `„${pick.title}” — dostępne wyłącznie dlatego, że faworyzujesz tę postać!`,
          curPrio === 'leon' ? 'info' : curPrio,
          { type: 'accept_task', kind: 'favorite_quest', label: '✅ Akceptuj zadanie' }
        );
        changed = true;
      }
    }

    // 7. Gertruda duel
    if (!state.gertrudaChallenge && now >= state.timers.nextGertrudaAt) {
      triggerGertrudaNow();
      changed = true;
    }

    // 7b. Stalker Joe obsessive sighting — DOPIERO OD 30 POPULARNOŚCI NA IG LUB 4 POZIOMU OGÓLNEGO!
    if (isJoeUnlocked() && !state.pendingJoeSighting && now >= (state.timers.nextJoeSightingAt || 0)) {
      const pool = window.GameWorld.JOE_SIGHTINGS;
      if (pool && pool.length) {
        const pick = pool[cryptoRandomInt(pool.length)];
        state.pendingJoeSighting = { id: pick.id, appearedAt: now };
        pushNotification(
          '🧢 Ktoś Cię obserwuje...',
          `${pick.title} — zajrzyj do zakładki Joe, aby zdecydować, co z tym zrobić.`,
          'joe',
          { type: 'goto_tab', tab: 'joe', label: '👁️ Sprawdź' }
        );
        changed = true;
      }
    }

    // 7c. TAJNA POSTAĆ VIOLET (po odblokowaniu przy 100 rep u Caitlyn): pojedynki raz na godzinę + zadania TYLKO za diamenty i monety!
    if (isVioletUnlocked()) {
      if (state.activeVioletTask && state.activeVioletTask.accepted && state.activeVioletTask.expiresAt && now >= state.activeVioletTask.expiresAt) {
        state.activeVioletTask = null;
        state.timers.nextVioletTaskAt = now + INTERVALS.VIOLET_TASK;
        pushNotification('Violet parska śmiechem 🥊', 'Nie zdążyłaś wykonać jej zlecenia w 10 minut! „I to ma być gwiazda Piltover?”', 'violet');
        changed = true;
      }
      if (!state.activeVioletTask && now >= (state.timers.nextVioletTaskAt || 0)) {
        const vPool = window.GameWorld.VIOLET_TASKS || [];
        if (vPool.length) {
          const pick = vPool[cryptoRandomInt(vPool.length)];
          state.activeVioletTask = { kind: 'violet', id: pick.id, appearedAt: now, accepted: false, expiresAt: null };
          // Zlecenie Violet nie daje reputacji — wyłącznie diamenty i monety
          pushNotification(
            'Nowe zlecenie od Violet! 🥊💎',
            `„${pick.title}” — nagroda: +${pick.diamonds} diamentów i +${pick.coins} monet.`,
            'violet',
            { type: 'accept_task', kind: 'violet', label: '✅ Akceptuj zlecenie' }
          );
          changed = true;
        }
      }
      if (!state.violetChallenge && now >= (state.timers.nextVioletDuelAt || 0)) {
        triggerVioletDuelNow();
        changed = true;
      }
      if (now >= (state.timers.nextVioletCaitlynSceneAt || 0)) {
        triggerVioletCaitlynScene();
        changed = true;
      }
    }

    // 7d. TELEFON: okresowe wiadomości od postaci & artykuły w Plotkarze Pałacowej!
    if (now >= (state.timers.nextPhoneMsgAt || 0)) {
      state.timers.nextPhoneMsgAt = now + INTERVALS.PHONE_MSG;
      pushPhoneMessage(null, false);
      changed = true;
    }
    if (now >= (state.timers.nextGossipAt || 0)) {
      state.timers.nextGossipAt = now + INTERVALS.PHONE_GOSSIP;
      pushGossipArticle(null, false);
      changed = true;
    }

    // 8. Pet decay
    if (now - state.timers.lastPetDecayAt >= INTERVALS.PET_DECAY_TICK) {
      const ticks = Math.min(10, Math.floor((now - state.timers.lastPetDecayAt) / INTERVALS.PET_DECAY_TICK));
      state.timers.lastPetDecayAt = now;
      Object.keys(state.ownedPets).forEach(pid => {
        const p = state.ownedPets[pid];
        p.hunger = Math.max(0, p.hunger - ticks * 2);
        p.happiness = Math.max(0, p.happiness - (p.isSick ? ticks * 3 : ticks * 1));
      });
      changed = true;
    }

    if (changed) notifyChange('tick');
  }

  function resetGame() {
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
    saveDirty = false;
    localStorage.removeItem(SAVE_KEY);
    state = createDefaultState();
    pushNotification('Gra zresetowana ✨', 'Rozpoczęto nową przygodę w Ciuszki dla mamusi.', 'info');
    flushSaveState(true);
    notifyChange('action');
  }

  function exportSaveJson() {
    flushSaveState(true);
    const payload = {
      app: 'ciuszki-dla-mamusi',
      version: window.GameWorld.GAME_VERSION,
      exportedAt: new Date().toISOString(),
      state
    };
    return JSON.stringify(payload, null, 2);
  }

  function importSaveJson(rawText) {
    try {
      const trimmed = String(rawText || '').trim();
      if (!trimmed) return { ok: false, msg: 'Wklej kod zapisu lub wybierz plik .json.' };
      let parsed = null;
      try {
        parsed = JSON.parse(trimmed);
      } catch (e) {
        // Fallback: allow Base64-encoded UTF-8 save code
        const decoded = decodeURIComponent(escape(atob(trimmed)));
        parsed = JSON.parse(decoded);
      }
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, msg: 'Nieprawidłowy format pliku zapisu.' };
      }
      const incoming = (parsed.app === 'ciuszki-dla-mamusi' && parsed.state && typeof parsed.state === 'object')
        ? parsed.state
        : parsed;
      if (typeof incoming.coins !== 'number' && typeof incoming.level !== 'number') {
        return { ok: false, msg: 'To nie wygląda na poprawny zapis gry „Ciuszki dla mamusi”.' };
      }

      const def = createDefaultState();
      const inv = { ...def.petInventory, ...(incoming.petInventory || {}) };
      const eq = { ...(incoming.equipped || def.equipped) };
      if (eq.hair === 'hair_high_ponytail' || eq.hair === 'hair_honey_bob') eq.hair = 'hair_hollywood_waves';
      if (eq.handAcc && window.GameWardrobe && window.GameWardrobe.ITEM_MAP[eq.handAcc]) {
        const realSlot = window.GameWardrobe.ITEM_MAP[eq.handAcc].slot;
        if (realSlot !== 'handAcc') {
          eq[realSlot] = eq.handAcc;
          delete eq.handAcc;
        }
      }
      const normTask = (t) => {
        if (!t) return null;
        if (typeof t.accepted !== 'boolean') return { ...t, accepted: false, expiresAt: null };
        return t;
      };

      const impCouple = { ...def.coupleStatus, ...(incoming.coupleStatus || {}) };
      if (impCouple.mommy === 'vip' && (incoming.mommyRep || 0) < 200) impCouple.mommy = 'none';
      if (impCouple.caitlyn === 'vip' && (incoming.caitlynRep || 0) < 200) impCouple.caitlyn = 'none';
      if (impCouple.leon === 'vip' && (incoming.leonRep || 0) < 200) impCouple.leon = 'none';

      state = {
        ...def,
        ...incoming,
        leonRep: typeof incoming.leonRep === 'number' ? incoming.leonRep : 0,
        coupleStatus: impCouple,
        pendingProposal: { ...def.pendingProposal, ...(incoming.pendingProposal || {}) },
        priorityChar: (incoming.priorityChar === 'caitlyn' || incoming.priorityChar === 'leon') ? incoming.priorityChar : 'mommy',
        favoriteAbandoned: { ...def.favoriteAbandoned, ...(incoming.favoriteAbandoned || {}) },
        activeFavoriteQuest: normTask(incoming.activeFavoriteQuest),
        dialogueBags: { ...def.dialogueBags, ...(incoming.dialogueBags || {}) },
        igPopularity: typeof incoming.igPopularity === 'number' ? incoming.igPopularity : 0,
        igFollowers: typeof incoming.igFollowers === 'number' ? incoming.igFollowers : 120,
        isPaused: false,
        pausedAt: null,
        activeMommyTask: normTask(incoming.activeMommyTask),
        activeMommyStory: normTask(incoming.activeMommyStory),
        activeCaitlynTask: normTask(incoming.activeCaitlynTask),
        activeLeonTask: normTask(incoming.activeLeonTask),
        activeVioletTask: normTask(incoming.activeVioletTask),
        activeVipQuest: normTask(incoming.activeVipQuest),
        pendingLeonDate: incoming.pendingLeonDate || null,
        pendingBlindDate: (incoming.level || 1) >= 10 ? (incoming.pendingBlindDate || null) : null,
        pendingVipEvent: (incoming.pendingVipEvent && impCouple[incoming.pendingVipEvent.who] === 'vip') ? incoming.pendingVipEvent : null,
        igProfile: { ...def.igProfile, ...(incoming.igProfile || {}) },
        joe100EventPending: Boolean(incoming.joe100EventPending || (incoming.joeObsession || 0) >= 100),
        joe100LastEnding: incoming.joe100LastEnding || null,
        joe100Completed: typeof incoming.joe100Completed === 'number' ? incoming.joe100Completed : 0,
        violetUnlocked: Boolean(incoming.violetUnlocked || (incoming.caitlynRep || 0) >= 100),
        violetChallenge: incoming.violetChallenge || null,
        violetTauntIdx: typeof incoming.violetTauntIdx === 'number' ? incoming.violetTauntIdx : 0,
        relationshipMilestones: incoming.relationshipMilestones || def.relationshipMilestones,
        phoneMessages: Array.isArray(incoming.phoneMessages) && incoming.phoneMessages.length ? normalizePhoneMsgs(incoming.phoneMessages) : def.phoneMessages,
        gossipArticles: Array.isArray(incoming.gossipArticles) && incoming.gossipArticles.length ? incoming.gossipArticles.slice(0, 24) : def.gossipArticles,
        phoneUnread: typeof incoming.phoneUnread === 'number' ? incoming.phoneUnread : 0,
        petInventory: inv,
        equipped: eq,
        itemVariants: { ...(incoming.itemVariants || {}) },
        joeObsession: typeof incoming.joeObsession === 'number' ? Math.max(0, Math.min(100, incoming.joeObsession)) : def.joeObsession,
        pendingJoeSighting: incoming.pendingJoeSighting || null,
        ownedPets: { ...(incoming.ownedPets || {}) },
        savedOutfits: Array.isArray(incoming.savedOutfits) ? incoming.savedOutfits.slice(0, 18) : [],
        instagramPosts: Array.isArray(incoming.instagramPosts) ? incoming.instagramPosts.slice(0, 20) : [],
        timers: { ...def.timers, ...(incoming.timers || {}) },
        stats: { ...def.stats, ...(incoming.stats || {}) },
        notifications: Array.isArray(incoming.notifications) ? incoming.notifications.slice(0, 40) : []
      };
      flushSaveState(true);
      pushNotification('Zapis wczytany! 💾✨', `Przywrócono postęp: Poziom ${state.level}, ${state.coins} monet, ${state.diamonds} diamentów.`, 'success');
      notifyChange('action');
      return { ok: true };
    } catch (err) {
      return { ok: false, msg: 'Nie udało się odczytać zapisu — sprawdź, czy plik lub kod jest kompletny.' };
    }
  }

  function formatTime(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    if (h > 0) return `${h}h ${String(m).padStart(2, '0')}m`;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  }

  setInterval(() => {
    if (typeof document !== 'undefined' && document.hidden) return;
    tick();
  }, 1000);

  checkCharacterGoldGifts(true);

  return {
    INTERVALS,
    getState: () => state,
    getNow,
    togglePause,
    subscribe,
    setToastHandler,
    expRequiredForLevel,
    shouldShowChangelog,
    markChangelogSeen,
    setBackdrop,
    setAnimationsEnabled,
    setGodMode,
    godAddResources,
    getMommyCoinBoostPercent,
    getActivePetEffect,
    getActivePetModifierPercent,
    getTotalCoinMultiplier,
    isVioletUnlocked,
    isJoeUnlocked,
    isLeonUnlocked,
    isCharacterCold,
    isVipUnlocked,
    getActiveVipTier,
    getAnyVipPartner,
    hasOtherVipPartner,
    getJealousyLevelFor,
    formatJoeJealousText,
    isVioletFurious,
    isVioletHappyAboutMommyCouple,
    triggerVioletCaitlynScene,
    getPriorityChar,
    canSetPriorityChar,
    setPriorityChar,
    breakUpWith,
    resolveCoupleProposal,
    getRelationshipStage,
    answerVioletTaunt,
    answerGertrudaTaunt,
    doFavoriteGesture,
    triggerVioletDuelNow,
    resolveVioletDuel,
    markPhoneRead,
    reactPhoneMessage,
    getOutfitCost,
    getOutfitDiamondCost,
    equipItem,
    setItemVariant,
    clearOutfit,
    unlockPremiumWardrobe,
    isCurrentOutfitPaid,
    buyCurrentOutfit,
    saveOutfitOnly,
    deleteSavedOutfit,
    loadSavedOutfit,
    publishInstagramPost,
    updateIgProfile,
    likeInstagramComment,
    replyInstagramComment,
    deleteInstagramPost,
    evaluateTask,
    calculateTaskReward,
    acceptTask,
    completeTask,
    answerMommyDialogue,
    answerCaitlynFlirt,
    answerLeonDialogue,
    answerColdDialogue,
    answerJoeDialogue,
    resolveJoeSighting,
    getUnlockedJoeRescuers,
    getActiveJoe100Event,
    completeJoe100Event,
    isCharacterGiftUnlocked,
    getCharacterGiftInfo,
    checkPopularityEvents,
    completePopularityEvent,
    dismissPopularityEvent,
    getPetDisplayName,
    renamePet,
    buyBoutiqueActivity,
    doColdReachout,
    completeBlindDate,
    declineBlindDate,
    completeVipEvent,
    doVipIntimateGesture,
    getCurrentDialogue,
    giveRose,
    declinePendingDate,
    completeDateEvent,
    resolveGertrudaDuel,
    triggerGertrudaNow,
    buyPet,
    setActivePet,
    buyPetFood,
    buyMedicine,
    buySnack,
    careForPet,
    casinoStartBlackjack,
    casinoApplyBlackjackResult,
    casinoSpinWheel,
    casinoSpinWheelMulti,
    casinoApplyWheelPrize,
    casinoApplyWheelMultiPrizes,
    casinoStartHorseRace,
    casinoApplyHorseRace,
    casinoStartRoulette,
    casinoApplyRoulette,
    pushNotification,
    clearNotifications,
    exportSaveJson,
    importSaveJson,
    resetGame,
    formatTime,
    tick
  };
})();
