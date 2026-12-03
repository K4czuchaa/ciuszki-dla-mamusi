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

window.GameEngine = (function () {
  const SAVE_KEY = 'royal_atelier_save_v1';
  const VERSION_KEY = 'royal_atelier_changelog_seen';

  const INTERVALS = {
    MOMMY_TASK: 10 * 60 * 1000,         // Co 10 minut
    MOMMY_TASK_DEADLINE: 10 * 60 * 1000,// 10 minut na wykonanie po akceptacji
    MOMMY_STORY: 60 * 60 * 1000,        // Co 1 godzinę
    MOMMY_DATE: 30 * 60 * 1000,         // Co 30 minut (automatyczne zaproszenie)
    ROSE_CD: 5 * 60 * 1000,             // Cooldown 5 minut na dawanie róż
    CAITLYN_TASK: 30 * 60 * 1000,       // Co 30 minut
    CAITLYN_TASK_DEADLINE: 10 * 60 * 1000, // 10 minut na wykonanie po akceptacji
    CAITLYN_DATE: 30 * 60 * 1000,       // Co 30 minut (automatyczne zaproszenie)
    GERTRUDA_DUEL: 3 * 60 * 1000,
    JOE_SIGHTING: 8 * 60 * 1000,        // Co 8 minut tajemnicza wizyta/podarunek od Joe
    PET_DECAY_TICK: 35 * 1000
  };

  function expRequiredForLevel(level) {
    return Math.round(100 * Math.pow(1.02, Math.max(0, level - 1)));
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
      joeObsession: 15,
      premiumUnlocked: false,
      grandPrizeWon: false,
      petInventory: {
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
      dialogueBags: { mommy: [], caitlyn: [], joe: [], currentMommyId: null, currentCaitlynId: null, currentJoeId: null, lastMommyId: null, lastCaitlynId: null, lastJoeId: null },
      ownedPets: {},
      activePetId: null,
      activeMommyTask: null,
      activeMommyStory: null,
      activeCaitlynTask: null,
      pendingMommyDate: null,   // { locationId, appearedAt } — automatyczne zaproszenie
      pendingCaitlynDate: null, // { locationId, appearedAt } — automatyczne zaproszenie
      pendingJoeSighting: null, // { id, appearedAt } — tajemniczy podarunek / obserwacja od Joe
      gertrudaChallenge: null,
      timers: {
        nextMommyTaskAt: now + 60 * 1000,   // Żadne zadanie nie startuje od razu przy starcie gry!
        nextMommyStoryAt: now + 90 * 1000,
        nextMommyDateAt: now + 60 * 1000,
        roseCooldownUntil: 0,
        caitlynRoseCdUntil: 0,
        mommyDialogueCdUntil: 0,
        nextCaitlynTaskAt: now + 60 * 1000,
        nextCaitlynDateAt: now + 60 * 1000,
        caitlynFlirtCdUntil: 0,
        joeDialogueCdUntil: 0,
        nextJoeSightingAt: now + 90 * 1000,
        nextGertrudaAt: now + 45 * 1000,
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
      if (eq.hair === 'hair_high_ponytail') eq.hair = 'hair_hollywood_waves';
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
      const loadedStory = normTask(parsed.activeMommyStory);
      return {
        ...def,
        ...parsed,
        activeMommyTask: normTask(parsed.activeMommyTask),
        activeMommyStory: (loadedStory && (loadedStory.accepted || mRep >= 20)) ? loadedStory : null,
        activeCaitlynTask: normTask(parsed.activeCaitlynTask),
        pendingMommyDate: mRep >= 50 ? (parsed.pendingMommyDate || null) : null,
        pendingCaitlynDate: cRep >= 50 ? (parsed.pendingCaitlynDate || null) : null,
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

  function saveState() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function subscribe(fn) { listeners.push(fn); }
  function setToastHandler(fn) { toastCallback = fn; }
  function notifyChange() {
    saveState();
    listeners.forEach(fn => fn(state));
  }

  // -------------------- RIGHT-CORNER NOTIFICATIONS (WITH OPTIONAL INTERACTIVE ACTION!) --------------------
  function pushNotification(title, body, type = 'info', action = null) {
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
    if (toastCallback) toastCallback(entry);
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

  // Non-repeating dialogue deck (shuffle-bag) for Mommy, Caitlyn & Joe!
  function drawDialogueId(who) {
    const pool = who === 'mommy'
      ? window.GameWorld.MOMMY_DIALOGUES
      : (who === 'joe' ? window.GameWorld.JOE_DIALOGUES : window.GameWorld.CAITLYN_FLIRTS);
    const bagKey = who === 'mommy' ? 'mommy' : (who === 'joe' ? 'joe' : 'caitlyn');
    const lastKey = who === 'mommy' ? 'lastMommyId' : (who === 'joe' ? 'lastJoeId' : 'lastCaitlynId');
    if (!state.dialogueBags) state.dialogueBags = { mommy: [], caitlyn: [], joe: [], currentMommyId: null, currentCaitlynId: null, currentJoeId: null, lastMommyId: null, lastCaitlynId: null, lastJoeId: null };
    const validIds = new Set(pool.map(d => d.id));
    let bag = Array.isArray(state.dialogueBags[bagKey]) ? state.dialogueBags[bagKey].filter(id => validIds.has(id)) : [];
    if (bag.length === 0) {
      bag = shuffleArrayCopy(pool.map(d => d.id));
      // Avoid immediate back-to-back repeat across reshuffle boundary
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
    const pool = who === 'mommy'
      ? window.GameWorld.MOMMY_DIALOGUES
      : (who === 'joe' ? window.GameWorld.JOE_DIALOGUES : window.GameWorld.CAITLYN_FLIRTS);
    const curKey = who === 'mommy' ? 'currentMommyId' : (who === 'joe' ? 'currentJoeId' : 'currentCaitlynId');
    if (!state.dialogueBags) state.dialogueBags = { mommy: [], caitlyn: [], joe: [], currentMommyId: null, currentCaitlynId: null, currentJoeId: null, lastMommyId: null, lastCaitlynId: null, lastJoeId: null };
    let curId = state.dialogueBags[curKey];
    let found = pool.find(d => d.id === curId);
    if (!found) {
      curId = drawDialogueId(who);
      state.dialogueBags[curKey] = curId;
      saveState();
      found = pool.find(d => d.id === curId) || pool[0];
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
  function godAddResources({ levels = 0, rep = 0, coins = 0, diamonds = 0, tickets = 0 }) {
    if (!state.godMode) return;
    if (levels > 0) {
      const oldLvl = state.level;
      state.level += levels;
      if (oldLvl < 3 && state.level >= 3) {
        state.timers.nextCaitlynTaskAt = Date.now() + 45 * 1000;
        state.timers.nextCaitlynDateAt = Date.now() + 45 * 1000;
      }
    }
    if (rep !== 0) {
      state.mommyRep += rep;
      if (state.level >= 3) state.caitlynRep += rep;
    }
    if (coins !== 0) state.coins = Math.max(0, state.coins + coins);
    if (diamonds !== 0) state.diamonds = Math.max(0, state.diamonds + diamonds);
    if (tickets !== 0) state.tokens = Math.max(0, state.tokens + tickets);
    pushNotification('God Mode ⚡', 'Zasoby zostały natychmiast zaktualizowane!', 'success');
    notifyChange();
  }

  // -------------------- LEVELING & EXP --------------------
  function addExp(amount) {
    if (amount <= 0) return;
    state.exp += amount;
    while (state.exp >= expRequiredForLevel(state.level)) {
      state.exp -= expRequiredForLevel(state.level);
      state.level += 1;
      const unlocks = [];
      if (state.level === 3) unlocks.push('Ukryty romans z Caitlyn 💙');
      window.GameWorld.PETS.forEach(p => {
        if (p.unlockLevel === state.level) unlocks.push(`Zwierzak: ${p.name} 🐾`);
      });
      const extra = unlocks.length ? ` Odblokowano: ${unlocks.join(', ')}!` : '';
      pushNotification(`Awans na Poziom ${state.level}! ✨`, `Gratulacje! Osiągnęłaś poziom ${state.level}.${extra}`, 'success');
      if (state.level === 3) {
        state.timers.nextCaitlynTaskAt = Date.now() + 45 * 1000;
        state.timers.nextCaitlynDateAt = Date.now() + 45 * 1000;
      }
    }
    notifyChange();
  }

  // -------------------- REPUTATION & PET MODIFIERS --------------------
  function getMommyCoinBoostPercent() {
    if (state.mommyRep <= 0) return 0;
    return Math.min(30, Math.floor(state.mommyRep / 15));
  }
  function getActivePetModifierPercent() {
    if (!state.activePetId || !state.ownedPets[state.activePetId]) return 0;
    const petState = state.ownedPets[state.activePetId];
    if (petState.isSick) return -5;
    const avg = (petState.hunger + petState.happiness) / 2;
    if (avg >= 85) return 5;
    if (avg >= 70) return 3;
    if (avg >= 55) return 1;
    if (avg >= 35) return -2;
    return -5;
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

  function equipItem(itemId) {
    const item = window.GameWardrobe.ITEM_MAP[itemId];
    if (!item) return { ok: false, msg: 'Nieznany przedmiot.' };
    if (item.category === 'premium' && !state.premiumUnlocked) return { ok: false, msg: 'Najpierw odblokuj Garderobę Premium za 100 diamentów!' };
    if (item.grandPrize && !state.grandPrizeWon) return { ok: false, msg: 'Tę wyjątkową suknię można zdobyć tylko jako Grand Prize na Kole Fortuny!' };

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
    const key = getOutfitKey();
    if (!key) return { ok: false, msg: 'Najpierw załóż choć jeden element stroju!' };
    if (state.paidOutfitKey === key) return { ok: false, msg: 'Ten strój został już przez Ciebie kupiony!' };
    if (state.coins < cost) return { ok: false, msg: `Za mało monet! Ten strój kosztuje ${cost}, a masz ${state.coins}.` };
    state.coins -= cost;
    state.paidOutfitKey = key;
    pushNotification('Kupiono strój! 🛍️✨', `Zapłacono ${cost} monet za aktualną stylizację. Możesz ją teraz zapisać w Lookbooku lub pokazać w zadaniu!`, 'success');
    notifyChange();
    return { ok: true, cost };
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

  // -------------------- INSTAGRAM (ODPOWIEDZI NA OPIS POSTA + 50% FLIRT CAITLYN + BEZPIECZNA OPCJA + STALKER JOE!) --------------------
  function publishInstagramPost(caption, reactToCaption = true) {
    if (Object.keys(state.equipped).length === 0) {
      return { ok: false, msg: 'Najpierw ubierz lalkę, zanim opublikujesz zdjęcie!' };
    }
    const W = window.GameWorld;
    const postId = 'ig_' + Date.now();
    const authorMeta = {
      mommy: { name: 'Mamusia', avatar: 'assets/char-mommy.jpg' },
      caitlyn: { name: 'Caitlyn', avatar: 'assets/char-caitlyn.jpg' },
      gertruda: { name: 'Gertruda', avatar: 'assets/char-gertruda.jpg' },
      joe: { name: 'Joe', avatar: 'assets/char-joe.jpg' }
    };

    const rawUserCaption = String(caption || '').trim();
    const useCaptionReply = Boolean(reactToCaption && rawUserCaption.length > 0 && typeof W.buildCaptionAwareComment === 'function');

    const allComments = Array.isArray(W.IG_COMMENTS) ? W.IG_COMMENTS : [];
    if (!Array.isArray(state.usedIgCommentIds)) state.usedIgCommentIds = [];

    const drawUniqueForAuthor = (authorKey) => {
      const meta = authorMeta[authorKey] || authorMeta.mommy;
      if (useCaptionReply) {
        const capCm = W.buildCaptionAwareComment(authorKey, rawUserCaption);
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

      const pool = allComments.filter(c => c.author === authorKey);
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
        text: picked.text,
        replies: reps,
        likedByPlayer: false,
        repliedText: null
      };
    };

    const comments = [];
    const mCm = drawUniqueForAuthor('mommy');
    if (mCm) comments.push(mCm);
    if (state.level >= 3) {
      const cCm = drawUniqueForAuthor('caitlyn');
      if (cCm) comments.push(cCm);
    }
    const gCm = drawUniqueForAuthor('gertruda');
    if (gCm) comments.push(gCm);
    const jCm = drawUniqueForAuthor('joe');
    if (jCm) comments.push(jCm);

    const fanLikes = 42 + state.level * 18 + cryptoRandomInt(85);
    const likedByChars = ['Mamusia', 'Joe'];
    if (state.level >= 3) likedByChars.splice(1, 0, 'Caitlyn');

    const post = {
      id: postId,
      caption: rawUserCaption || 'Nowa stylizacja w Ciuszki dla mamusi ✨👑',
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

    const names = comments.map(c => c.name).join(', ');
    pushNotification(
      'Nowy post na Instagramie! 📱❤️',
      `${names} skomentowali Twoje zdjęcie! Odpowiedz na komentarze, aby zdobyć nagrody.`,
      'mommy'
    );
    notifyChange();
    return { ok: true, post };
  }

  function likeInstagramComment(postId, commentId) {
    const post = state.instagramPosts.find(p => p.id === postId);
    if (!post) return;
    const cm = post.comments.find(c => c.id === commentId);
    if (!cm || cm.likedByPlayer) return;
    cm.likedByPlayer = true;

    if (cm.author === 'mommy') {
      state.mommyRep += 3;
      pushNotification('Instagram ❤️ Mamusia', 'Polubiłaś komentarz Mamusi! +3 reputacji u Mamusi.', 'mommy');
    } else if (cm.author === 'caitlyn') {
      state.caitlynRep += 3;
      pushNotification('Instagram 💙 Caitlyn', 'Polubiłaś komentarz Caitlyn! +3 reputacji z Caitlyn.', 'caitlyn');
    } else if (cm.author === 'gertruda') {
      addExp(2);
      pushNotification('Instagram 💅', 'Zareagowałaś z dystansem na komentarz Gertrudy! +2 EXP.', 'info');
    } else if (cm.author === 'joe') {
      state.joeObsession = Math.min(100, (state.joeObsession || 0) + 4);
      addExp(2);
      pushNotification('Instagram 🧢 Joe', 'Polubiłaś komentarz Joe... jego obsesja rośnie (+4). +2 EXP.', 'joe');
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
      state.mommyRep += opt.rep;
      pushNotification('Odpowiedź dla Mamusi 💋', `Mamusia uwielbia Twoją odpowiedź na Instagramie! +${opt.rep} reputacji.`, 'mommy');
    } else if (cm.author === 'caitlyn') {
      state.caitlynRep += opt.rep;
      if (opt.safe || !opt.risky) {
        // Bezpieczna (nieoznaczona) odpowiedź na komentarz Caitlyn: ZERO niepokoju Mamusi i ZERO utraty reputacji!
        pushNotification('Odpowiedź dla Caitlyn 💙', `Caitlyn uśmiechnęła się na Twój komentarz (+${opt.rep} reputacji).`, 'caitlyn');
      } else {
        // Flirt w odpowiedzi na komentarz Caitlyn na Instagramie: DOKŁADNIE 50% szans, że Mamusia się dowie!
        pushNotification('Odpowiedź dla Caitlyn 💙', `Flirt w komentarzu! +${opt.rep} reputacji z Caitlyn.`, 'caitlyn');
        checkMommyDiscovery('publicznym flircie z Caitlyn na Instagramie', 0.50);
      }
    } else if (cm.author === 'gertruda') {
      addExp(opt.exp || 5);
      pushNotification('Cięta riposta! 💅', `Twoja odpowiedź dla Gertrudy zebrała mnóstwo serduszek! +${opt.exp || 5} EXP.`, 'success');
    } else if (cm.author === 'joe') {
      const obsDelta = typeof opt.obs === 'number' ? opt.obs : 0;
      state.joeObsession = Math.max(0, Math.min(100, (state.joeObsession || 0) + obsDelta));
      addExp(opt.exp || 5);
      pushNotification(
        'Odpowiedź dla Joe 🧢',
        obsDelta > 0
          ? `Joe nie odrywa wzroku od ekranu... Obsesja +${obsDelta}, +${opt.exp || 5} EXP.`
          : `Postawiłaś Joe wyraźną granicę (Obsesja ${obsDelta}). +${opt.exp || 5} EXP.`,
        'joe'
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
    return null;
  }

  function evaluateTask(taskRef) {
    const def = getTaskObj(taskRef);
    if (!def) return { ready: false, checks: [] };
    const checks = def.requirements.map(r => ({ label: r.label, met: r.check(state.equipped) }));
    return { ready: checks.every(c => c.met), checks, def };
  }

  function calculateTaskReward(cost, isStory) {
    const baseRegular = Math.min(cost, 150) + 30;
    const base = isStory ? Math.round(baseRegular * 1.5) : baseRegular;
    const total = Math.round(base * getTotalCoinMultiplier());
    return { base, total };
  }

  function acceptTask(kind) {
    let ref = null;
    if (kind === 'mommy_regular') ref = state.activeMommyTask;
    else if (kind === 'mommy_story') ref = state.activeMommyStory;
    else if (kind === 'caitlyn') ref = state.activeCaitlynTask;
    if (!ref) return { ok: false, msg: 'To zadanie nie jest już dostępne.' };
    if (ref.accepted) return { ok: true, already: true };

    const now = Date.now();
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
    }
    notifyChange();
    return { ok: true };
  }

  function completeTask(kind) {
    let ref = null;
    if (kind === 'mommy_regular') ref = state.activeMommyTask;
    else if (kind === 'mommy_story') ref = state.activeMommyStory;
    else if (kind === 'caitlyn') ref = state.activeCaitlynTask;

    if (!ref) return { ok: false, msg: 'Brak aktywnego zadania.' };
    if (!ref.accepted) return { ok: false, msg: 'Najpierw kliknij „Akceptuj zadanie”, aby je rozpocząć!' };
    const evalRes = evaluateTask(ref);
    if (!evalRes.ready) return { ok: false, msg: 'Twoja stylizacja nie spełnia jeszcze wszystkich wymagań zadania!' };

    const cost = getOutfitCost();
    const alreadyPaid = isCurrentOutfitPaid();
    const charge = alreadyPaid ? 0 : cost;
    if (state.coins < charge) return { ok: false, msg: `Potrzebujesz ${charge} monet, aby opłacić strój przy oddaniu zadania.` };

    state.coins -= charge;
    state.paidOutfitKey = null;
    const isStory = kind === 'mommy_story';
    const reward = calculateTaskReward(cost, isStory);
    state.coins += reward.total;

    const tokenChance = isStory ? 0.50 : 0.25;
    let tokensWon = 0;
    if (Math.random() < tokenChance) {
      tokensWon = isStory ? 2 : 1;
      state.tokens += tokensWon;
    }

    const now = Date.now();
    const expGain = 20;
    let epilogue = null;

    if (kind === 'mommy_regular') {
      state.activeMommyTask = null;
      state.timers.nextMommyTaskAt = now + INTERVALS.MOMMY_TASK;
      state.mommyRep += 5;
      state.stats.tasksCompleted += 1;
      pushNotification('Zadanie od Mamusi wykonane! 💋', `Koszt stroju: -${cost} monet | Nagroda: +${reward.total} monet oraz +${expGain} EXP${tokensWon ? ` i +${tokensWon} bilet kasyna!` : ''}`, 'mommy');
    } else if (kind === 'mommy_story') {
      epilogue = { title: evalRes.def.title, location: evalRes.def.location, text: evalRes.def.epilogue, reward: reward.total, cost, tokensWon };
      state.activeMommyStory = null;
      state.timers.nextMommyStoryAt = now + INTERVALS.MOMMY_STORY;
      state.mommyRep += 12;
      state.stats.storyCompleted += 1;
      pushNotification('Zadanie Fabularne ukończone! ✨', `${evalRes.def.location}: +${reward.total} monet oraz +${expGain} EXP${tokensWon ? ` i +${tokensWon} bilety kasyna!` : ''}`, 'mommy');
    } else if (kind === 'caitlyn') {
      state.activeCaitlynTask = null;
      state.timers.nextCaitlynTaskAt = now + INTERVALS.CAITLYN_TASK;
      state.caitlynRep += 8;
      state.stats.tasksCompleted += 1;
      pushNotification('Zadanie od Caitlyn wykonane! 💙', `Koszt stroju: -${cost} monet | Nagroda: +${reward.total} monet oraz +${expGain} EXP${tokensWon ? ` i +${tokensWon} bilet kasyna!` : ''}`, 'caitlyn');
      checkMommyDiscovery('zadaniu dla Caitlyn');
    }

    addExp(expGain);
    notifyChange();
    return { ok: true, cost, reward: reward.total, tokensWon, epilogue };
  }

  function checkMommyDiscovery(contextLabel, customChance = null) {
    const chance = typeof customChance === 'number' ? customChance : (0.10 + Math.random() * 0.05);
    const discovered = Math.random() < chance;
    if (discovered) {
      const repLoss = 15;
      state.mommyRep -= repLoss;
      pushNotification('WPADKA! Mamusia dowiedziała się o Caitlyn! 😱', `Mamusia nakryła Cię po ${contextLabel}! Tracisz -${repLoss} reputacji u Mamusi.`, 'danger');
    } else {
      pushNotification('Sekret bezpieczny! 🤫', 'Mamusia NIE dowiedziała się o Twoim spotkaniu z Caitlyn.', 'caitlyn');
    }
    notifyChange();
    return discovered;
  }

  // -------------------- DIALOGUES, ROSES & AUTO DATE INVITATIONS --------------------
  function answerMommyDialogue(dialogueId, optionIdx) {
    const dlg = window.GameWorld.MOMMY_DIALOGUES.find(d => d.id === dialogueId);
    if (!dlg || !dlg.options[optionIdx]) return null;
    const opt = dlg.options[optionIdx];
    state.mommyRep += opt.rep;
    if (opt.tokens > 0) state.tokens += opt.tokens;
    state.timers.mommyDialogueCdUntil = Date.now() + 60 * 1000; // 1 minuta odstępu między rozmowami z Mamusią!
    // Wylosuj kolejny unikalny dialog z talii bez powtórzeń!
    state.dialogueBags.currentMommyId = drawDialogueId('mommy');
    if (opt.tokens > 0) pushNotification('Mamusia zachwycona! 🔥', `+${opt.rep} reputacji oraz +${opt.tokens} ${opt.tokens === 1 ? 'bilet' : (opt.tokens >= 2 && opt.tokens <= 4 ? 'bilety' : 'biletów')} do kasyna!`, 'mommy');
    else if (opt.rep < 0) pushNotification('Mamusia niezadowolona 😠', `${opt.rep} reputacji u Mamusi.`, 'danger');
    notifyChange();
    return opt;
  }

  function answerCaitlynFlirt(flirtId, optionIdx) {
    if (state.level < 3) return null;
    const fl = window.GameWorld.CAITLYN_FLIRTS.find(f => f.id === flirtId);
    if (!fl || !fl.options[optionIdx]) return null;
    const opt = fl.options[optionIdx];
    state.caitlynRep += opt.rep;
    if (opt.tokens > 0) state.tokens += opt.tokens;
    state.timers.caitlynFlirtCdUntil = Date.now() + 25 * 1000;
    // Wylosuj kolejny unikalny dialog z talii bez powtórzeń!
    state.dialogueBags.currentCaitlynId = drawDialogueId('caitlyn');
    if (opt.safe) {
      // Bezpieczna opcja: ZERO reakcji Mamusi i ZERO utraty reputacji!
      pushNotification('Rozmowa z Caitlyn 💙', `+${opt.rep} reputacji z Caitlyn. Mamusia nic nie zauważyła!`, 'caitlyn');
    } else {
      if (opt.tokens > 0) pushNotification('Caitlyn zauroczona! 💙', `+${opt.rep} reputacji z Caitlyn oraz +${opt.tokens} ${opt.tokens === 1 ? 'bilet' : (opt.tokens >= 2 && opt.tokens <= 4 ? 'bilety' : 'biletów')} do kasyna!`, 'caitlyn');
      checkMommyDiscovery('flircie z Caitlyn');
    }
    notifyChange();
    return opt;
  }

  function giveRose(who) {
    const now = Date.now();
    if (who === 'mommy') {
      if (now < state.timers.roseCooldownUntil) return { ok: false, msg: `Kolejna róża za ${formatTime(Math.ceil((state.timers.roseCooldownUntil - now) / 1000))}.` };
      state.mommyRep += 6;
      state.timers.roseCooldownUntil = now + INTERVALS.ROSE_CD;
      pushNotification('Podarowałaś różę Mamusi 🌹', '+6 reputacji! Kolejna róża za 5 minut.', 'mommy');
      notifyChange();
      return { ok: true };
    }
    if (who === 'caitlyn' && state.level >= 3) {
      if (now < state.timers.caitlynRoseCdUntil) return { ok: false, msg: `Kolejna róża za ${formatTime(Math.ceil((state.timers.caitlynRoseCdUntil - now) / 1000))}.` };
      state.caitlynRep += 6;
      state.timers.caitlynRoseCdUntil = now + INTERVALS.ROSE_CD;
      pushNotification('Podarowałaś różę Caitlyn 💙🌹', '+6 reputacji z Caitlyn! Kolejna róża za 5 minut.', 'caitlyn');
      checkMommyDiscovery('wręczeniu róży Caitlyn');
      notifyChange();
      return { ok: true };
    }
    return { ok: false };
  }

  function declinePendingDate(who) {
    const now = Date.now();
    if (who === 'mommy' && state.pendingMommyDate) {
      state.pendingMommyDate = null;
      state.timers.nextMommyDateAt = now + INTERVALS.MOMMY_DATE;
      notifyChange();
    } else if (who === 'caitlyn' && state.pendingCaitlynDate) {
      state.pendingCaitlynDate = null;
      state.timers.nextCaitlynDateAt = now + INTERVALS.CAITLYN_DATE;
      notifyChange();
    }
  }

  function completeDateEvent(who, locationId, choiceIdx) {
    const loc = window.GameWorld.DATE_LOCATIONS.find(l => l.id === locationId);
    if (!loc || !loc.choices[choiceIdx]) return null;
    const choice = loc.choices[choiceIdx];
    const now = Date.now();

    if (who === 'mommy') {
      state.mommyRep += choice.rep;
      state.pendingMommyDate = null;
      state.timers.nextMommyDateAt = now + INTERVALS.MOMMY_DATE;
      state.stats.datesHad += 1;
      pushNotification(`Randka z Mamusią: ${loc.name} 💕`, `Wspaniały wieczór! Zdobyto wyłącznie reputację: +${choice.rep} pkt.`, 'mommy');
    } else if (who === 'caitlyn') {
      state.caitlynRep += choice.rep;
      state.pendingCaitlynDate = null;
      state.timers.nextCaitlynDateAt = now + INTERVALS.CAITLYN_DATE;
      state.stats.datesHad += 1;
      pushNotification(`Tajna randka z Caitlyn: ${loc.name} 💙`, `Magiczna chwila! Reputacja z Caitlyn: +${choice.rep} pkt.`, 'caitlyn');
      checkMommyDiscovery(`randce z Caitlyn w miejscu: ${loc.name}`);
    }
    notifyChange();
    return choice;
  }

  // -------------------- STALKER JOE (DIALOGI & TAJEMNICZE PODARUNKI) --------------------
  function answerJoeDialogue(dialogueId, optionIdx) {
    const dlg = window.GameWorld.JOE_DIALOGUES.find(d => d.id === dialogueId);
    if (!dlg || !dlg.options[optionIdx]) return null;
    const opt = dlg.options[optionIdx];
    const prevObs = state.joeObsession || 0;
    state.joeObsession = Math.max(0, Math.min(100, prevObs + (opt.obsession || 0)));
    if (opt.coins > 0) state.coins += opt.coins;
    if (opt.tokens > 0) state.tokens += opt.tokens;
    state.timers.joeDialogueCdUntil = Date.now() + 45 * 1000;
    state.dialogueBags.currentJoeId = drawDialogueId('joe');

    const rewardParts = [];
    if (opt.coins > 0) rewardParts.push(`+${opt.coins} monet`);
    if (opt.tokens > 0) rewardParts.push(`+${opt.tokens} bilet`);
    if (opt.exp > 0) rewardParts.push(`+${opt.exp} EXP`);
    const obsText = opt.obsession > 0 ? `Obsesja Joe +${opt.obsession}` : (opt.obsession < 0 ? `Obsesja Joe ${opt.obsession}` : 'Dystans zachowany');

    pushNotification(
      opt.obsession < 0 ? 'Postawiłaś granicę Joe 🛡️' : 'Cicha rozmowa z Joe 🧢',
      `${obsText}${rewardParts.length ? ' • ' + rewardParts.join(', ') : ''}.`,
      'joe'
    );
    if (state.joeObsession >= 85 && prevObs < 85) {
      pushNotification('⚠️ Obsesja Joe sięga zenitu!', 'Joe jest Tobą całkowicie opętany — uważaj, co zostawia pod Twoimi drzwiami...', 'danger', { type: 'goto_tab', tab: 'joe', label: '🧢 Sprawdź Joe' });
    }
    if (opt.exp > 0) addExp(opt.exp);
    notifyChange();
    return opt;
  }

  function resolveJoeSighting(accept) {
    if (!state.pendingJoeSighting) return { ok: false, msg: 'Brak aktywnego zdarzenia od Joe.' };
    const def = window.GameWorld.JOE_SIGHTINGS.find(s => s.id === state.pendingJoeSighting.id);
    state.pendingJoeSighting = null;
    state.timers.nextJoeSightingAt = Date.now() + INTERVALS.JOE_SIGHTING;
    if (!def) { notifyChange(); return { ok: false }; }

    if (accept) {
      state.joeObsession = Math.min(100, (state.joeObsession || 0) + (def.obsGain || 10));
      if (def.coins) state.coins += def.coins;
      if (def.diamonds) state.diamonds += def.diamonds;
      if (def.tokens) state.tokens += def.tokens;
      addExp(8);
      pushNotification('Przyjęłaś podarunek od Joe 🧢', `„${def.title}” — Obsesja Joe rośnie (+${def.obsGain}).`, 'joe');
    } else {
      state.joeObsession = Math.max(0, (state.joeObsession || 0) - (def.obsDrop || 10));
      addExp(12);
      pushNotification('Odrzuciłaś podarunek Joe 🛡️', `Obsesja Joe spadła (-${def.obsDrop}) • +12 EXP.`, 'success');
    }
    notifyChange();
    return { ok: true };
  }

  // -------------------- GERTRUDA --------------------
  function resolveGertrudaDuel(playerWon, isDraw = false) {
    if (isDraw) return { outcome: 'draw', msg: 'Remis! Spróbuj jeszcze raz!' };
    state.gertrudaChallenge = null;
    state.timers.nextGertrudaAt = Date.now() + INTERVALS.GERTRUDA_DUEL;

    if (playerWon) {
      state.stats.duelsWon += 1;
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
    const now = Date.now();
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
    pushNotification(`Kupiono ${food.name}! ${food.icon}`, `Dodano do Ekwipunku Pupila. Masz teraz ${state.petInventory[foodId]} szt.`, 'info');
    notifyChange();
    return { ok: true };
  }

  function buyMedicine() {
    const price = 35;
    if (state.coins < price) return { ok: false, msg: `Lekarstwo u weterynarza kosztuje ${price} monet.` };
    state.coins -= price;
    state.petInventory.medicine = (state.petInventory.medicine || 0) + 1;
    pushNotification('Kupiono lekarstwo 💊', `Dodano do Ekwipunku Pupila — masz ${state.petInventory.medicine} szt.`, 'info');
    notifyChange();
    return { ok: true };
  }

  function buySnack() {
    const price = 15;
    if (state.coins < price) return { ok: false, msg: `Przekąska u weterynarza kosztuje ${price} monet.` };
    state.coins -= price;
    state.petInventory.snacks = (state.petInventory.snacks || 0) + 1;
    pushNotification('Kupiono przekąskę 🧁', `Dodano do Ekwipunku Pupila — masz ${state.petInventory.snacks} szt.`, 'info');
    notifyChange();
    return { ok: true };
  }

  function careForPet(petId, action) {
    const pState = state.ownedPets[petId];
    const petDef = window.GameWorld.PETS.find(p => p.id === petId);
    if (!pState || !petDef) return { ok: false, msg: 'Nie masz tego pupila.' };

    if (action === 'feed_berries' || action === 'feed_gourmet') {
      const foodId = action === 'feed_berries' ? 'berries' : 'gourmet';
      const foodDef = window.GameWorld.PET_FOODS.find(f => f.id === foodId);
      if (pState.hunger >= 100) {
        return { ok: false, msg: `${petDef.name} jest już najedzony w 100%! Pobaw się z nim lub pogłaszcz, aby podbić zadowolenie.` };
      }
      if ((state.petInventory[foodId] || 0) <= 0) {
        return { ok: false, msg: `Brak „${foodDef.name}” w ekwipunku! Kup jedzenie w Sklepie z Jedzeniem po prawej.` };
      }
      state.petInventory[foodId] -= 1;
      const willOverfeed = pState.hunger + foodDef.hunger > 100;
      pState.hunger = Math.min(100, pState.hunger + foodDef.hunger);
      pState.happiness = Math.min(100, pState.happiness + foodDef.happiness);
      addExp(2);
      if (willOverfeed && Math.random() < 0.55) {
        pState.isSick = true;
        pState.happiness = Math.max(10, pState.happiness - 25);
        pushNotification(`${petDef.name} przekarmiony i chory! 🤒`, 'Kup lekarstwo u weterynarza i podaj mu je jak najszybciej.', 'danger');
        notifyChange();
        return { ok: true, sick: true, msg: `Przekarmiłaś pupila i rozchorował się! Podaj mu lekarstwo od weterynarza.` };
      }
      notifyChange();
      return { ok: true, msg: `Nakarmiono ${petDef.name} (${foodDef.name})! +2 EXP` };
    }

    if (action === 'treat') {
      if ((state.petInventory.snacks || 0) <= 0) {
        return { ok: false, msg: 'Brak przekąsek w ekwipunku! Kup je w Gabinecie Weterynarza.' };
      }
      state.petInventory.snacks -= 1;
      if (pState.hunger >= 85) {
        pState.hunger = 100;
        if (Math.random() < 0.70) {
          pState.isSick = true;
          pState.happiness = Math.max(10, pState.happiness - 25);
          addExp(2);
          pushNotification(`${petDef.name} rozchorował się z przejedzenia! 🤒`, 'Przekąska na pełny brzuszek zaszkodziła pupilowi! Odwiedź weterynarza.', 'danger');
          notifyChange();
          return { ok: true, sick: true, msg: `Przekarmienie! ${petDef.name} rozchorował się. Podaj mu lekarstwo!` };
        }
      } else {
        pState.hunger = Math.min(100, pState.hunger + 12);
      }
      pState.happiness = Math.min(100, pState.happiness + 16);
      addExp(2);
      notifyChange();
      return { ok: true, msg: `${petDef.name} zajada się przekąską! +2 EXP` };
    }

    if (action === 'pet') {
      pState.happiness = Math.min(100, pState.happiness + 12);
      addExp(2); notifyChange();
      return { ok: true, msg: `Pogłaskałaś ${petDef.name}! +2 EXP` };
    }
    if (action === 'play') {
      pState.happiness = Math.min(100, pState.happiness + 18);
      pState.hunger = Math.max(0, pState.hunger - 6);
      addExp(2); notifyChange();
      return { ok: true, msg: `Wspaniała zabawa z ${petDef.name}! +2 EXP` };
    }
    if (action === 'heal') {
      if (!pState.isSick) return { ok: false, msg: 'Twój pupil jest całkowicie zdrowy!' };
      if ((state.petInventory.medicine || 0) <= 0) return { ok: false, msg: 'Brak lekarstwa w ekwipunku! Kup je u weterynarza.' };
      state.petInventory.medicine -= 1;
      pState.isSick = false;
      pState.happiness = Math.min(100, pState.happiness + 20);
      addExp(2);
      pushNotification(`${petDef.name} wyzdrowiał! 💊✨`, 'Lekarstwo zadziałało! Twój pupil znów promienieje zdrowiem.', 'success');
      notifyChange();
      return { ok: true, msg: `Wyleczono ${petDef.name}! +2 EXP` };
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

  function casinoApplyBlackjackResult(result) {
    if (result === 'blackjack') {
      state.coins += 50;
      pushNotification('BLACK JACK! 🃏✨', 'Naturalne 21! Wygrywasz +50 monet!', 'success');
    } else if (result === 'win') {
      state.coins += 30;
      pushNotification('Wygrana w Black Jacku! 🃏', 'Wygrywasz +30 monet!', 'success');
    } else if (result === 'loss') {
      const lost = Math.min(state.coins, 30);
      state.coins = Math.max(0, state.coins - 30);
      pushNotification('Przegrana w Black Jacku 🃏', `Krupier wygrał. Tracisz -${lost} monet.`, 'danger');
    }
    notifyChange();
  }

  function casinoSpinWheel() {
    if (state.tokens < 1) return { ok: false, msg: 'Potrzebujesz 1 biletu kasyna!' };
    state.tokens -= 1;
    const slices = window.GameWorld.WHEEL_SLICES;
    const totalW = slices.reduce((acc, s) => acc + s.weight, 0);
    let r = Math.random() * totalW;
    let chosenIdx = 0;
    for (let i = 0; i < slices.length; i++) {
      r -= slices[i].weight;
      if (r <= 0) { chosenIdx = i; break; }
    }
    notifyChange();
    return { ok: true, index: chosenIdx, slice: slices[chosenIdx] };
  }

  function casinoApplyWheelPrize(slice) {
    if (slice.type === 'grandPrize') {
      if (!state.grandPrizeWon) {
        state.grandPrizeWon = true;
        pushNotification('🏆 GRAND PRIZE NA KOLE FORTUNY!!', 'Wygrałaś legendarną Suknię Gwiezdnej Cesarzowej!', 'success');
      } else {
        state.diamonds += 35;
        pushNotification('🏆 PONOWNY GRAND PRIZE!', 'Otrzymujesz +35 diamentów! 💎', 'success');
      }
    } else if (slice.type === 'diamonds') {
      state.diamonds += slice.amount;
      pushNotification('Wygrana na Kole Fortuny! 💎', `Wygrywasz +${slice.amount} diamentów!`, 'success');
    } else if (slice.type === 'coins') {
      state.coins += slice.amount;
      pushNotification('Wygrana na Kole Fortuny!', `Wygrywasz +${slice.amount} monet!`, 'success');
    } else if (slice.type === 'token') {
      state.tokens += slice.amount;
      pushNotification('Wygrana na Kole Fortuny!', 'Otrzymujesz +1 bilet kasyna!', 'info');
    } else {
      pushNotification('Koło Fortuny — Puste pole 😅', 'Tym razem nic nie wygrałaś. Spróbuj ponownie!', 'info');
    }
    notifyChange();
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
    // Wygrana w wyścigu konnym = +30 monet, przegrana = -30 monet!
    if (won) {
      state.coins += 30;
      pushNotification('Wygrana na Wyścigach Konnych! 🏇✨', 'Twój koń przekroczył metę pierwszy! +30 monet!', 'success');
    } else {
      const lost = Math.min(state.coins, 30);
      state.coins = Math.max(0, state.coins - 30);
      pushNotification('Przegrana na Wyścigach Konnych 🏇', `Inny koń był szybszy. Tracisz -${lost} monet.`, 'danger');
    }
    notifyChange();
  }

  // -------------------- TICK LOOP (INCLUDING AUTO DATE INVITATIONS!) --------------------
  function tick() {
    const now = Date.now();
    let changed = false;

    // 1. Mommy task 10-min deadline (ONLY after player accepts the quest!)
    if (state.activeMommyTask && state.activeMommyTask.accepted && state.activeMommyTask.expiresAt && now >= state.activeMommyTask.expiresAt) {
      state.mommyRep -= 10;
      state.activeMommyTask = null;
      state.timers.nextMommyTaskAt = now + INTERVALS.MOMMY_TASK;
      pushNotification('Mamusia się na Ciebie zezłościła! 😡', 'Nie wykonałaś jej zadania w ciągu 10 minut! Tracisz -10 reputacji.', 'danger');
      changed = true;
    }

    // 2. Spawn Mommy regular task every 10 min (awaits player acceptance — does NOT start in background!)
    if (!state.activeMommyTask && now >= state.timers.nextMommyTaskAt) {
      const pool = window.GameWorld.MOMMY_TASKS;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      state.activeMommyTask = { kind: 'mommy_regular', id: pick.id, appearedAt: now, accepted: false, expiresAt: null };
      pushNotification(
        'Nowe zadanie od Mamusi! 💋',
        `„${pick.title}” — zaakceptuj zadanie, aby rozpocząć 10-minutowe odliczanie!`,
        'mommy',
        { type: 'accept_task', kind: 'mommy_regular', label: '✅ Akceptuj zadanie' }
      );
      changed = true;
    }

    // 3. Spawn Mommy story quest every 1h — ODBLOKOWYWANE DOPIERO PRZY 20 REPUTACJI!
    if (state.mommyRep >= 20 && !state.activeMommyStory && now >= state.timers.nextMommyStoryAt) {
      const pool = window.GameWorld.MOMMY_STORY_QUESTS;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      state.activeMommyStory = { kind: 'mommy_story', id: pick.id, appearedAt: now, accepted: false };
      pushNotification(
        'Nowe Zadanie Fabularne od Mamusi! ✨',
        `„${pick.title}” — czeka na Twoją akceptację!`,
        'mommy',
        { type: 'accept_task', kind: 'mommy_story', label: '✅ Akceptuj zadanie' }
      );
      changed = true;
    }

    // 4. AUTO-ROLLED MOMMY DATE INVITATION — ODBLOKOWYWANE DOPIERO PRZY 50 REPUTACJI!
    if (state.mommyRep >= 50 && !state.pendingMommyDate && now >= state.timers.nextMommyDateAt) {
      const locs = window.GameWorld.DATE_LOCATIONS;
      const picked = locs[Math.floor(Math.random() * locs.length)];
      state.pendingMommyDate = { locationId: picked.id, appearedAt: now };
      pushNotification(
        `Zaproszenie na randkę od Mamusi! ${picked.icon}`,
        `Mamusia zaprasza Cię na: ${picked.name}! Zaakceptuj zaproszenie, aby zwiększyć reputację.`,
        'mommy',
        { type: 'accept_date', who: 'mommy', locationId: picked.id, label: '💕 Zaakceptuj zaproszenie' }
      );
      changed = true;
    }

    // 5. Caitlyn task 10-min deadline (ONLY after player accepts!) & spawn (co 30 min, od poziomu 3)
    if (state.level >= 3 && state.activeCaitlynTask && state.activeCaitlynTask.accepted && state.activeCaitlynTask.expiresAt && now >= state.activeCaitlynTask.expiresAt) {
      state.caitlynRep -= 8;
      state.activeCaitlynTask = null;
      state.timers.nextCaitlynTaskAt = now + INTERVALS.CAITLYN_TASK;
      pushNotification('Caitlyn jest rozczarowana 💔', 'Nie zdążyłaś na spotkanie w ciągu 10 minut! Tracisz -8 reputacji z Caitlyn.', 'danger');
      changed = true;
    }
    if (state.level >= 3 && !state.activeCaitlynTask && now >= state.timers.nextCaitlynTaskAt) {
      const pool = window.GameWorld.CAITLYN_TASKS;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      state.activeCaitlynTask = { kind: 'caitlyn', id: pick.id, appearedAt: now, accepted: false, expiresAt: null };
      pushNotification(
        'Nowe zadanie od Caitlyn! 💙',
        `„${pick.title}” — zaakceptuj zadanie, aby rozpocząć 10-minutowe odliczanie!`,
        'caitlyn',
        { type: 'accept_task', kind: 'caitlyn', label: '✅ Akceptuj zadanie' }
      );
      changed = true;
    }

    // 6. AUTO-ROLLED CAITLYN DATE INVITATION — ODBLOKOWYWANE DOPIERO PRZY 50 REPUTACJI Z CAITLYN!
    if (state.level >= 3 && state.caitlynRep >= 50 && !state.pendingCaitlynDate && now >= state.timers.nextCaitlynDateAt) {
      const locs = window.GameWorld.DATE_LOCATIONS;
      const picked = locs[Math.floor(Math.random() * locs.length)];
      state.pendingCaitlynDate = { locationId: picked.id, appearedAt: now };
      pushNotification(
        `Tajne zaproszenie od Caitlyn! ${picked.icon}`,
        `Caitlyn zaprasza Cię na tajną randkę: ${picked.name}!`,
        'caitlyn',
        { type: 'accept_date', who: 'caitlyn', locationId: picked.id, label: '💙 Zaakceptuj zaproszenie' }
      );
      changed = true;
    }

    // 7. Gertruda duel
    if (!state.gertrudaChallenge && now >= state.timers.nextGertrudaAt) {
      triggerGertrudaNow();
      changed = true;
    }

    // 7b. Stalker Joe obsessive sighting / anonymous bookstore gift!
    if (!state.pendingJoeSighting && now >= (state.timers.nextJoeSightingAt || 0)) {
      const pool = window.GameWorld.JOE_SIGHTINGS;
      if (pool && pool.length) {
        const pick = pool[cryptoRandomInt(pool.length)];
        state.pendingJoeSighting = { id: pick.id, appearedAt: now };
        pushNotification(
          '🧢 Ktoś Cię obserwuje... (Joe)',
          `${pick.title} — zajrzyj do zakładki Joe, aby zdecydować, co z tym zrobić.`,
          'joe',
          { type: 'goto_tab', tab: 'joe', label: '👁️ Sprawdź' }
        );
        changed = true;
      }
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

    if (changed) notifyChange();
  }

  function resetGame() {
    localStorage.removeItem(SAVE_KEY);
    state = createDefaultState();
    pushNotification('Gra zresetowana ✨', 'Rozpoczęto nową przygodę w Ciuszki dla mamusi.', 'info');
    notifyChange();
  }

  function exportSaveJson() {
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
      if (eq.hair === 'hair_high_ponytail') eq.hair = 'hair_hollywood_waves';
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

      state = {
        ...def,
        ...incoming,
        activeMommyTask: normTask(incoming.activeMommyTask),
        activeMommyStory: normTask(incoming.activeMommyStory),
        activeCaitlynTask: normTask(incoming.activeCaitlynTask),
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
      saveState();
      pushNotification('Zapis wczytany! 💾✨', `Przywrócono postęp: Poziom ${state.level}, ${state.coins} monet, ${state.diamonds} diamentów.`, 'success');
      notifyChange();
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

  setInterval(tick, 1000);

  return {
    INTERVALS,
    getState: () => state,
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
    getActivePetModifierPercent,
    getTotalCoinMultiplier,
    getOutfitCost,
    equipItem,
    setItemVariant,
    clearOutfit,
    unlockPremiumWardrobe,
    isCurrentOutfitPaid,
    buyCurrentOutfit,
    saveOutfitOnly,
    deleteSavedOutfit,
    publishInstagramPost,
    likeInstagramComment,
    replyInstagramComment,
    deleteInstagramPost,
    evaluateTask,
    calculateTaskReward,
    acceptTask,
    completeTask,
    answerMommyDialogue,
    answerCaitlynFlirt,
    answerJoeDialogue,
    resolveJoeSighting,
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
    casinoApplyWheelPrize,
    casinoStartHorseRace,
    casinoApplyHorseRace,
    pushNotification,
    clearNotifications,
    exportSaveJson,
    importSaveJson,
    resetGame,
    formatTime,
    tick
  };
})();
