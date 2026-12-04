// ============================================================================
// CIUSZKI DLA MAMUSI — DYNAMIC SOUNDTRACK & SFX ENGINE (v1.5)
// - Mamusia: romantyczna, zmysłowa melodia fortepianowo-smyczkowa
// - Caitlyn: romantyczna muzyka z wyraźną nutą presji, tętna i tajemnicy
// - Gertruda: epicka muzyka jak z walki z bossem (szybkie smyczki, kotły, klawesyn)
// - Pozostałe kategorie: spokojna, relaksująca muzyka butikowa
// ============================================================================

window.SoundEngine = (function () {
  const AUDIO_KEY = 'royal_atelier_audio_v1';
  let ctx = null;
  let masterGain = null;
  let musicGain = null;
  let sfxGain = null;
  let currentMood = 'neutral';
  let stepIdx = 0;
  let stepTimer = null;
  let unlocked = false;
  let onStateChange = null;

  let prefs = loadPrefs();

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(AUDIO_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          muted: Boolean(p.muted),
          volume: typeof p.volume === 'number' ? Math.max(0, Math.min(1, p.volume)) : 0.42
        };
      }
    } catch (e) {}
    return { muted: false, volume: 0.42 };
  }

  function savePrefs() {
    try { localStorage.setItem(AUDIO_KEY, JSON.stringify(prefs)); } catch (e) {}
  }

  function midiToFreq(m) {
    return 440 * Math.pow(2, (m - 69) / 12);
  }

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      masterGain = ctx.createGain();
      musicGain = ctx.createGain();
      sfxGain = ctx.createGain();

      masterGain.gain.value = prefs.muted ? 0 : prefs.volume;
      musicGain.gain.value = 0.72;
      sfxGain.gain.value = 0.85;

      musicGain.connect(masterGain);
      sfxGain.connect(masterGain);
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    unlocked = true;
    return true;
  }

  function playTone(freq, startTime, duration, {
    type = 'sine',
    gain = 0.12,
    attack = 0.03,
    release = 0.25,
    detune = 0,
    filterFreq = 2600,
    dest = null
  } = {}) {
    if (!ctx || !freq) return;
    const target = dest || musicGain;
    const osc = ctx.createOscillator();
    const flt = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (detune) osc.detune.setValueAtTime(detune, startTime);

    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(filterFreq, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(gain, startTime + Math.min(attack, duration * 0.45));
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + release);

    osc.connect(flt);
    flt.connect(env);
    env.connect(target);

    osc.start(startTime);
    osc.stop(startTime + duration + release + 0.04);
  }

  // Synthesized soft drum / timpani / ticking percussion
  function playDrum(startTime, { pitch = 110, endPitch = 42, dur = 0.18, gain = 0.22 } = {}) {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(pitch, startTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(25, endPitch), startTime + dur);
    env.gain.setValueAtTime(gain, startTime);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
    osc.connect(env);
    env.connect(musicGain);
    osc.start(startTime);
    osc.stop(startTime + dur + 0.03);
  }

  function playTick(startTime, gain = 0.06, freq = 1450) {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(freq, startTime);
    env.gain.setValueAtTime(gain, startTime);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.032);
    osc.connect(env);
    env.connect(musicGain);
    osc.start(startTime);
    osc.stop(startTime + 0.04);
  }

  // ==================== 4 MUSICAL COMPOSITIONS ====================
  const THEMES = {
    // 1. NEUTRAL — Spokojna, relaksująca muzyka butikowa (Fmaj7 - Dm7 - Bbmaj7 - C9)
    neutral: {
      label: 'Spokojna',
      icon: '🎵',
      stepMs: 360,
      chords: [
        [53, 60, 64, 69], // Fmaj7
        [50, 57, 60, 65], // Dm7
        [46, 53, 57, 62], // Bbmaj7
        [48, 55, 58, 62]  // C9
      ],
      melody: [72, 0, 76, 74, 72, 0, 69, 0,  69, 0, 72, 74, 77, 0, 76, 0,
               74, 0, 72, 69, 65, 0, 69, 0,  67, 0, 72, 70, 69, 0, 67, 0],
      playStep(t, step) {
        const bar = Math.floor(step / 8) % this.chords.length;
        const beat = step % 8;
        const chord = this.chords[bar];
        // Warm airy Rhodes pad on bar start
        if (beat === 0) {
          chord.forEach((n, i) => {
            playTone(midiToFreq(n), t + i * 0.03, 2.5, { type: 'sine', gain: 0.055, attack: 0.16, release: 0.55, filterFreq: 1600 });
          });
        }
        // Delicate boutique music-box / harp arpeggio
        const arpNote = chord[beat % chord.length] + 12;
        playTone(midiToFreq(arpNote), t, 0.45, { type: 'triangle', gain: 0.042, attack: 0.015, release: 0.35, filterFreq: 2200 });
        // Calm lyrical melody
        const m = this.melody[step % this.melody.length];
        if (m) {
          playTone(midiToFreq(m), t, 0.58, { type: 'sine', gain: 0.068, attack: 0.025, release: 0.4, filterFreq: 2600 });
        }
      }
    },

    // 2. MOMMY — Romantyczna, zmysłowa ballada fortepianowo-smyczkowa (Amaj7 - F#m9 - Dmaj7 - E7sus4)
    mommy: {
      label: 'Romantyczna',
      icon: '💋',
      stepMs: 410,
      chords: [
        [57, 61, 64, 68], // Amaj7
        [54, 61, 64, 68], // F#m9
        [50, 57, 61, 66], // Dmaj7
        [52, 59, 62, 68]  // E7/G#
      ],
      melody: [76, 0, 75, 76, 80, 0, 76, 73,  73, 0, 71, 73, 76, 0, 73, 0,
               74, 0, 73, 74, 78, 0, 76, 73,  71, 0, 73, 75, 76, 0, 71, 0],
      playStep(t, step) {
        const bar = Math.floor(step / 8) % this.chords.length;
        const beat = step % 8;
        const chord = this.chords[bar];
        // Lush velvet strings pad (detuned dual triangle/sine)
        if (beat === 0) {
          playTone(midiToFreq(chord[0] - 12), t, 3.0, { type: 'sine', gain: 0.085, attack: 0.25, release: 0.7, filterFreq: 900 });
          chord.forEach((n, i) => {
            playTone(midiToFreq(n), t + i * 0.06, 2.9, { type: 'triangle', gain: 0.044, attack: 0.28, release: 0.75, detune: (i % 2 ? 5 : -5), filterFreq: 1400 });
          });
        }
        // Romantic harp sweep
        if (beat % 2 === 0) {
          const hNote = chord[(beat / 2) % chord.length] + 12;
          playTone(midiToFreq(hNote), t, 0.72, { type: 'sine', gain: 0.048, attack: 0.02, release: 0.55, filterFreq: 2400 });
        }
        // Expressive velvet piano melody
        const m = this.melody[step % this.melody.length];
        if (m) {
          playTone(midiToFreq(m), t, 0.78, { type: 'triangle', gain: 0.082, attack: 0.02, release: 0.62, filterFreq: 2200 });
          playTone(midiToFreq(m + 12), t, 0.55, { type: 'sine', gain: 0.022, attack: 0.03, release: 0.45, filterFreq: 3000 });
        }
      }
    },

    // 3. CAITLYN — Romantyczna z nutą presji, tętna i zakazanej tajemnicy (Dm9 - Bbmaj7 - Gm7 - A7b9)
    caitlyn: {
      label: 'Tajemne Napięcie',
      icon: '💙',
      stepMs: 305,
      chords: [
        [50, 57, 60, 64], // Dm9
        [46, 53, 57, 62], // Bbmaj7
        [43, 50, 53, 58], // Gm7
        [45, 52, 55, 58]  // A7b9 (tense dominant!)
      ],
      melody: [74, 0, 77, 76, 74, 0, 72, 0,  70, 0, 74, 72, 69, 0, 0, 0,
               67, 0, 70, 74, 72, 0, 70, 69,  73, 0, 76, 74, 73, 0, 69, 0],
      playStep(t, step) {
        const bar = Math.floor(step / 8) % this.chords.length;
        const beat = step % 8;
        const chord = this.chords[bar];
        // Warm noir romantic cello/strings pad
        if (beat === 0) {
          chord.forEach((n, i) => {
            playTone(midiToFreq(n), t + i * 0.04, 2.3, { type: 'triangle', gain: 0.042, attack: 0.22, release: 0.55, detune: (i % 2 ? 6 : -6), filterFreq: 1300 });
          });
        }
        // Heartbeat / covert suspense bass pulse (double-thump heartbeat!)
        if (beat === 0 || beat === 4) {
          playDrum(t, { pitch: 76, endPitch: 38, dur: 0.14, gain: 0.15 });
          playTone(midiToFreq(chord[0] - 12), t, 0.26, { type: 'sawtooth', gain: 0.042, attack: 0.01, release: 0.14, filterFreq: 420 });
        }
        if (beat === 1 || beat === 5) {
          playDrum(t + 0.04, { pitch: 66, endPitch: 34, dur: 0.11, gain: 0.095 });
        }
        // Subtle suspense clockwork tick (Piltover pressure!)
        if (beat % 2 === 0) {
          playTick(t, beat === 0 ? 0.036 : 0.022, beat === 0 ? 1750 : 1250);
        }
        // Poignant romantic high melody
        const m = this.melody[step % this.melody.length];
        if (m) {
          playTone(midiToFreq(m), t, 0.54, { type: 'sine', gain: 0.078, attack: 0.02, release: 0.42, filterFreq: 2800 });
        }
      }
    },

    // 4. GERTRUDA — Epicka muzyka jak z WALKI Z BOSSEM! (Em - C - Am - B7, 140 BPM!)
    gertruda: {
      label: 'Walka z Bossem',
      icon: '⚔️',
      stepMs: 215,
      chords: [
        [52, 55, 59, 64], // Em
        [48, 52, 55, 60], // C
        [45, 48, 52, 57], // Am
        [47, 51, 54, 59]  // B7 (dramatic baroque tension!)
      ],
      ostinato: [0, 2, 1, 3, 0, 2, 3, 2],
      melody: [76, 0, 79, 78, 76, 74, 71, 0,  72, 0, 76, 74, 72, 71, 69, 0,
               69, 72, 76, 74, 72, 71, 69, 67,  71, 0, 75, 78, 83, 0, 78, 75],
      playStep(t, step) {
        const bar = Math.floor(step / 8) % this.chords.length;
        const beat = step % 8;
        const chord = this.chords[bar];

        // Heavy orchestral timpani / war drum pattern
        if (beat === 0 || beat === 3 || beat === 4 || beat === 6) {
          playDrum(t, { pitch: beat === 0 ? 118 : 96, endPitch: 36, dur: 0.16, gain: beat === 0 ? 0.24 : 0.16 });
        }
        if (beat === 2 || beat === 6) {
          playTick(t, 0.048, 920);
        }

        // Fast driving minor-key string/harpsichord ostinato
        const ostNote = chord[this.ostinato[beat]] - 12;
        playTone(midiToFreq(ostNote), t, 0.16, { type: 'sawtooth', gain: 0.056, attack: 0.008, release: 0.09, filterFreq: 1350 });

        // Dramatic brass/organ chord hit on downbeat
        if (beat === 0) {
          chord.forEach((n, i) => {
            playTone(midiToFreq(n), t, 0.85, { type: 'sawtooth', gain: 0.032, attack: 0.02, release: 0.28, detune: (i % 2 ? 7 : -7), filterFreq: 1500 });
          });
        }

        // Sharp baroque boss lead melody
        const m = this.melody[step % this.melody.length];
        if (m) {
          playTone(midiToFreq(m), t, 0.34, { type: 'sawtooth', gain: 0.058, attack: 0.012, release: 0.18, filterFreq: 2400 });
          playTone(midiToFreq(m - 12), t, 0.28, { type: 'triangle', gain: 0.038, attack: 0.01, release: 0.14, filterFreq: 1600 });
        }
      }
    },

    // 5. JOE — Mroczno-romantyczny klimat thrillera z księgarni „You” (Cm9 - Abmaj7 - Fm9 - G7b9)
    joe: {
      label: 'Cicha Obsesja',
      icon: '🧢',
      stepMs: 375,
      chords: [
        [48, 55, 58, 62], // Cm9
        [44, 51, 55, 60], // Abmaj7
        [41, 48, 51, 55], // Fm9
        [43, 50, 53, 56]  // G7b9
      ],
      melody: [72, 0, 75, 74, 72, 0, 67, 0,  68, 0, 72, 70, 67, 0, 0, 0,
               65, 0, 68, 72, 70, 0, 68, 67,  71, 0, 74, 72, 71, 0, 67, 0],
      playStep(t, step) {
        const bar = Math.floor(step / 8) % this.chords.length;
        const beat = step % 8;
        const chord = this.chords[bar];
        if (beat === 0) {
          playTone(midiToFreq(chord[0] - 12), t, 2.8, { type: 'sine', gain: 0.09, attack: 0.3, release: 0.65, filterFreq: 650 });
          chord.forEach((n, i) => {
            playTone(midiToFreq(n), t + i * 0.05, 2.6, { type: 'triangle', gain: 0.036, attack: 0.25, release: 0.6, detune: (i % 2 ? 8 : -8), filterFreq: 1050 });
          });
        }
        if (beat === 0 || beat === 5) {
          playDrum(t, { pitch: 68, endPitch: 32, dur: 0.16, gain: 0.12 });
        }
        if (beat % 2 === 1) {
          playTick(t, 0.022, 1120);
        }
        const m = this.melody[step % this.melody.length];
        if (m) {
          playTone(midiToFreq(m), t, 0.64, { type: 'sine', gain: 0.068, attack: 0.03, release: 0.5, filterFreq: 2000 });
        }
      }
    },

    // 6. VIOLET — Buntowniczy rytm Zaun (C#m - A - B - G#7, mocny bas + synthy)
    violet: {
      label: 'Rytm Zaun',
      icon: '🥊',
      stepMs: 225,
      chords: [
        [49, 52, 56, 61], // C#m
        [45, 49, 52, 57], // A
        [47, 51, 54, 59], // B
        [44, 48, 51, 56]  // G#7
      ],
      melody: [73, 0, 76, 75, 73, 0, 71, 68,  69, 0, 73, 71, 69, 68, 64, 0,
               71, 0, 75, 73, 71, 0, 68, 0,   75, 0, 76, 75, 73, 71, 68, 0],
      playStep(t, step) {
        const bar = Math.floor(step / 8) % this.chords.length;
        const beat = step % 8;
        const chord = this.chords[bar];
        if (beat === 0 || beat === 3 || beat === 4) {
          playDrum(t, { pitch: 108, endPitch: 34, dur: 0.14, gain: 0.22 });
        }
        if (beat === 2 || beat === 6) {
          playTick(t, 0.055, 860);
        }
        // Gritty bass pulse
        if (beat % 2 === 0) {
          playTone(midiToFreq(chord[0] - 12), t, 0.2, { type: 'sawtooth', gain: 0.062, attack: 0.008, release: 0.1, filterFreq: 780 });
        }
        if (beat === 0) {
          chord.forEach((n, i) => {
            playTone(midiToFreq(n), t, 0.8, { type: 'sawtooth', gain: 0.028, attack: 0.015, release: 0.25, detune: (i % 2 ? 8 : -8), filterFreq: 1350 });
          });
        }
        const m = this.melody[step % this.melody.length];
        if (m) {
          playTone(midiToFreq(m), t, 0.3, { type: 'sawtooth', gain: 0.052, attack: 0.01, release: 0.16, filterFreq: 2100 });
        }
      }
    }
  };

  function startLoop() {
    if (stepTimer) clearInterval(stepTimer);
    const theme = THEMES[currentMood] || THEMES.neutral;
    stepIdx = 0;
    const tick = () => {
      if (!ctx || prefs.muted || ctx.state !== 'running') return;
      theme.playStep(ctx.currentTime + 0.02, stepIdx);
      stepIdx += 1;
    };
    tick();
    stepTimer = setInterval(tick, theme.stepMs);
  }

  function setMood(mood) {
    const valid = THEMES[mood] ? mood : 'neutral';
    if (valid === currentMood && stepTimer) return;
    currentMood = valid;
    if (ctx && musicGain) {
      const now = ctx.currentTime;
      musicGain.gain.cancelScheduledValues(now);
      musicGain.gain.setValueAtTime(musicGain.gain.value, now);
      musicGain.gain.linearRampToValueAtTime(0.08, now + 0.16);
      musicGain.gain.linearRampToValueAtTime(0.72, now + 0.45);
    }
    if (unlocked) startLoop();
    if (onStateChange) onStateChange(getInfo());
  }

  function setMoodForTab(tab) {
    if (tab === 'mommy') setMood('mommy');
    else if (tab === 'caitlyn') setMood('caitlyn');
    else if (tab === 'gertruda') setMood('gertruda');
    else if (tab === 'joe') setMood('joe');
    else if (tab === 'violet') setMood('violet');
    else setMood('neutral');
  }

  function unlockAndPlay() {
    if (!ensureContext()) return;
    if (!stepTimer) startLoop();
    if (onStateChange) onStateChange(getInfo());
  }

  function toggleMute() {
    ensureContext();
    prefs.muted = !prefs.muted;
    savePrefs();
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(prefs.muted ? 0 : prefs.volume, ctx.currentTime, 0.05);
    }
    if (!prefs.muted && !stepTimer) startLoop();
    if (onStateChange) onStateChange(getInfo());
    return prefs.muted;
  }

  function setVolume(vol) {
    ensureContext();
    prefs.volume = Math.max(0, Math.min(1, Number(vol)));
    if (prefs.volume > 0 && prefs.muted) prefs.muted = false;
    savePrefs();
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(prefs.muted ? 0 : prefs.volume, ctx.currentTime, 0.04);
    }
    if (!prefs.muted && !stepTimer) startLoop();
    if (onStateChange) onStateChange(getInfo());
  }

  // -------------------- SUBTLE UI & GAMEPLAY SFX --------------------
  function playEquip() {
    if (prefs.muted || !ensureContext()) return;
    const t = ctx.currentTime;
    playTone(midiToFreq(79), t, 0.14, { type: 'sine', gain: 0.10, attack: 0.01, release: 0.18, dest: sfxGain });
    playTone(midiToFreq(86), t + 0.06, 0.18, { type: 'triangle', gain: 0.09, attack: 0.01, release: 0.22, dest: sfxGain });
  }

  function playCoin() {
    if (prefs.muted || !ensureContext()) return;
    const t = ctx.currentTime;
    playTone(midiToFreq(83), t, 0.11, { type: 'sine', gain: 0.12, attack: 0.005, release: 0.15, dest: sfxGain });
    playTone(midiToFreq(88), t + 0.07, 0.22, { type: 'sine', gain: 0.13, attack: 0.005, release: 0.24, dest: sfxGain });
  }

  function playWin() {
    if (prefs.muted || !ensureContext()) return;
    const t = ctx.currentTime;
    [72, 76, 79, 84].forEach((n, i) => {
      playTone(midiToFreq(n), t + i * 0.08, 0.28, { type: 'triangle', gain: 0.12, attack: 0.01, release: 0.28, dest: sfxGain });
    });
  }

  function playLose() {
    if (prefs.muted || !ensureContext()) return;
    const t = ctx.currentTime;
    [64, 62, 60, 57].forEach((n, i) => {
      playTone(midiToFreq(n), t + i * 0.11, 0.24, { type: 'sawtooth', gain: 0.08, attack: 0.01, release: 0.2, filterFreq: 1200, dest: sfxGain });
    });
  }

  function playAlert() {
    if (prefs.muted || !ensureContext()) return;
    const t = ctx.currentTime;
    playTone(midiToFreq(76), t, 0.12, { type: 'triangle', gain: 0.10, attack: 0.01, release: 0.14, dest: sfxGain });
    playTone(midiToFreq(81), t + 0.09, 0.18, { type: 'triangle', gain: 0.10, attack: 0.01, release: 0.22, dest: sfxGain });
  }

  function playCard() {
    if (prefs.muted || !ensureContext()) return;
    const t = ctx.currentTime;
    playTone(540, t, 0.045, { type: 'triangle', gain: 0.09, attack: 0.004, release: 0.04, filterFreq: 1800, dest: sfxGain });
    playTone(880, t + 0.02, 0.035, { type: 'sine', gain: 0.05, attack: 0.004, release: 0.03, filterFreq: 2400, dest: sfxGain });
  }

  function getInfo() {
    const th = THEMES[currentMood] || THEMES.neutral;
    return {
      mood: currentMood,
      label: th.label,
      icon: th.icon,
      muted: prefs.muted,
      volume: prefs.volume,
      unlocked
    };
  }

  function setListener(fn) { onStateChange = fn; }

  // Unlock automatically on first user gesture anywhere on page
  ['pointerdown', 'keydown'].forEach(evt => {
    window.addEventListener(evt, function firstGesture() {
      unlockAndPlay();
      window.removeEventListener(evt, firstGesture);
    }, { passive: true });
  });

  return {
    setMood,
    setMoodForTab,
    toggleMute,
    setVolume,
    unlockAndPlay,
    getInfo,
    setListener,
    playEquip,
    playCoin,
    playWin,
    playLose,
    playAlert,
    playCard
  };
})();
