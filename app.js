const SEMITONE_RATIO = 2 ** (1 / 12);
const BASE_C4 = 261.63;
const CHROMATIC = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const WHITE_KEY_WIDTH = 64;
const BLACK_KEY_WIDTH = 40;

const WHITE_LAYOUT = [
  { key: "q", semitone: 0 }, { key: "w", semitone: 2 }, { key: "e", semitone: 4 },
  { key: "r", semitone: 5 }, { key: "t", semitone: 7 }, { key: "y", semitone: 9 },
  { key: "u", semitone: 11 }, { key: "i", semitone: 12 }, { key: "o", semitone: 14 },
  { key: "p", semitone: 16 }, { key: "[", semitone: 17 }, { key: "]", semitone: 19 },
  { key: "\\", semitone: 21 }
];
const BLACK_LAYOUT = [
  { key: "1", semitone: 1, leftWhite: 0 }, { key: "2", semitone: 3, leftWhite: 1 },
  { key: "4", semitone: 6, leftWhite: 3 }, { key: "5", semitone: 8, leftWhite: 4 },
  { key: "7", semitone: 10, leftWhite: 5 }, { key: "8", semitone: 13, leftWhite: 7 },
  { key: "9", semitone: 15, leftWhite: 8 }, { key: "-", semitone: 18, leftWhite: 10 },
  { key: "=", semitone: 20, leftWhite: 11 }
];

const KEY_DEFS = [
  ...WHITE_LAYOUT.map((n, idx) => ({ ...n, isBlack: false, whiteIndex: idx })),
  ...BLACK_LAYOUT.map((n) => ({ ...n, isBlack: true }))
];
const KEY_TO_FREQ = KEY_DEFS.reduce((acc, def) => {
  acc[def.key] = BASE_C4 * (SEMITONE_RATIO ** def.semitone);
  return acc;
}, {});
const ALL_KEYS = KEY_DEFS.map((k) => k.key);

const AUTO_STYLES = {
  gangster: {
    progression: ["i", "VII", "VI", "VII"],
    melody: [{ d: 0, b: 1 }, { d: 2, b: 1 }, { d: 3, b: 1 }, { d: 2, b: 1 }, { d: 0, b: 2 }, { d: -2, b: 2 }],
    minor: true
  },
  party: {
    progression: ["I", "V", "vi", "IV"],
    melody: [{ d: 0, b: 0.5 }, { d: 2, b: 0.5 }, { d: 4, b: 1 }, { d: 5, b: 1 }, { d: 4, b: 1 }, { d: 2, b: 1 }],
    minor: false
  },
  relaxing: {
    progression: ["I", "vi", "IV", "V"],
    melody: [{ d: 0, b: 1 }, { d: 1, b: 1 }, { d: 2, b: 1 }, { d: 4, b: 2 }, { d: 2, b: 1 }, { d: 1, b: 1 }, { d: 0, b: 2 }],
    minor: false
  },
  sleep: {
    progression: ["I", "IV", "I", "V"],
    melody: [{ d: 0, b: 2 }, { d: 1, b: 2 }, { d: 2, b: 2 }, { d: 1, b: 2 }],
    minor: false
  },
  classic: {
    progression: ["I", "IV", "V", "I"],
    melody: [{ d: 0, b: 1 }, { d: 2, b: 1 }, { d: 4, b: 1 }, { d: 5, b: 1 }, { d: 4, b: 1 }, { d: 2, b: 1 }, { d: 0, b: 2 }],
    minor: false
  }
};

const SONG_AUTOPLAYS = {
  doooron: {
    progression: ["I", "vi", "IV", "V"],
    melody: [
      { d: 0, b: 0.5 }, { d: 2, b: 0.5 }, { d: 4, b: 1.5 }, { d: 5, b: 0.5 },
      { d: 4, b: 0.5 }, { d: 2, b: 1.5 }, { d: 1, b: 0.5 }, { d: 0, b: 1.5 }
    ],
    minor: false,
    bpm: 88
  },
  savage: {
    progression: ["i", "VII", "VI", "VII"],
    melody: [
      { d: 0, b: 0.25 }, { d: 0, b: 0.25 }, { d: 3, b: 0.5 }, { d: 2, b: 0.5 },
      { d: 0, b: 0.5 }, { d: -2, b: 0.5 }, { d: 0, b: 0.5 }, { d: 2, b: 1 }
    ],
    minor: true,
    bpm: 112
  },
  dewane: {
    progression: ["I", "V", "vi", "IV"],
    melody: [
      { d: 0, b: 1 }, { d: 1, b: 0.5 }, { d: 2, b: 0.5 }, { d: 4, b: 1 },
      { d: 5, b: 0.5 }, { d: 4, b: 0.5 }, { d: 2, b: 1 }, { d: 1, b: 1 }, { d: 0, b: 1.5 }
    ],
    minor: false,
    bpm: 96
  },
  hustler: {
    progression: ["i", "VI", "VII", "VI"],
    melody: [
      { d: 0, b: 0.5 }, { d: 0, b: 0.5 }, { d: 2, b: 0.5 }, { d: 3, b: 0.5 },
      { d: 5, b: 0.5 }, { d: 3, b: 0.5 }, { d: 2, b: 1 }, { d: 0, b: 1 }
    ],
    minor: true,
    bpm: 124
  },
  fiveSeven: {
    progression: ["I", "IV", "V", "I"],
    melody: [
      { d: 0, b: 0.5 }, { d: 2, b: 0.5 }, { d: 4, b: 0.5 }, { d: 5, b: 0.5 },
      { d: 7, b: 0.5 }, { d: 5, b: 0.5 }, { d: 4, b: 0.5 }, { d: 2, b: 0.5 }, { d: 0, b: 1 }
    ],
    minor: false,
    bpm: 132
  }
};
const SONG_DISPLAY_NAMES = {
  doooron: "song 1",
  savage: "song 2",
  dewane: "song 3",
  hustler: "song 4",
  fiveSeven: "song 5"
};

const CHORDS_MAJOR = { I: [0, 2, 4], IV: [3, 5, 0], V: [4, 6, 1], vi: [5, 0, 2] };
const CHORDS_MINOR = { i: [0, 2, 4], VII: [6, 1, 3], VI: [5, 0, 2] };
const MAJOR_SCALE = [0, 2, 4, 5, 7, 9, 11];
const MINOR_SCALE = [0, 2, 3, 5, 7, 8, 10];
const SARGAM_PATTERNS = {
  ascending: [0, 1, 2, 3, 4, 5, 6, 7],
  doubleAscending: [0, 1, 2, 3, 4, 5, 6, 7, 0, 1, 2, 3, 4, 5, 6, 7],
  saregamaPadanesa: [0, 1, 2, 3, 4, 5, 6, 7],
  ascendingDescending: [0, 1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1, 0],
  zigzag: [0, 2, 1, 3, 2, 4, 3, 5, 4, 6, 5, 7],
  triplet: [0, 1, 2, 1, 2, 3, 2, 3, 4, 3, 4, 5, 4, 5, 6, 5, 6, 7],
  skip: [0, 2, 4, 6, 7, 5, 3, 1, 0],
  wave: [0, 2, 4, 2, 0, 4, 7, 4, 0],
  bounce: [0, 7, 1, 6, 2, 5, 3, 4],
  fastRun: [0, 1, 2, 3, 4, 5, 6, 7, 7, 6, 5, 4, 3, 2, 1, 0, 0, 2, 4, 7, 4, 2, 0]
};

const keyVoices = new Map();
let audioContext = null;
let masterGain = null;
let dryGain = null;
let wetGain = null;
let convolver = null;
let toneLowPass = null;
let toneHighPass = null;
let compressor = null;
let presenceEQ = null;
let reverbEnabled = true;
let audioStarted = false;
let autoPlaying = false;
let autoPlayTimer = null;
let autoPlayIndex = 0;
let selectedSong = "none";
let sargamPlaying = false;
let sargamTimer = null;
const autoPlayReleaseTimers = [];
const autoVoices = new Set();
const keyPressCount = new Map();

const audioToggle = document.getElementById("audioToggle");
const reverbToggle = document.getElementById("reverbToggle");
const autoPlayToggle = document.getElementById("autoPlayToggle");
const volumeRange = document.getElementById("volumeRange");
const tempoRange = document.getElementById("tempoRange");
const styleSelect = document.getElementById("styleSelect");
const audioState = document.getElementById("audioState");
const playingState = document.getElementById("playingState");
const keyboardEl = document.getElementById("keyboard");
const songButtons = Array.from(document.querySelectorAll(".songBtn[data-song]"));
const sargamButtons = Array.from(document.querySelectorAll(".sargamBtn"));
const sargamStopBtn = document.getElementById("sargamStopBtn");
const sargamTempoRange = document.getElementById("sargamTempoRange");
const sargamStatus = document.getElementById("sargamStatus");

function createKeyboardUI() {
  KEY_DEFS.forEach((def) => {
    const octave = 4 + Math.floor(def.semitone / 12);
    const pitch = CHROMATIC[def.semitone % 12];
    const noteName = `${pitch}${octave}`;
    const keyEl = document.createElement("button");
    keyEl.className = `key ${def.isBlack ? "black" : "white"}`;
    keyEl.dataset.key = def.key;
    keyEl.type = "button";
    keyEl.innerHTML = `<span class="note">${noteName}</span><span class="kbd">${def.key === "\\" ? "\\" : def.key.toUpperCase()}</span>`;
    const left = def.isBlack ? ((def.leftWhite + 1) * WHITE_KEY_WIDTH) - (BLACK_KEY_WIDTH / 2) : (def.whiteIndex * WHITE_KEY_WIDTH);
    keyEl.style.left = `${left}px`;
    keyEl.addEventListener("mousedown", () => handleNoteOn(def.key));
    keyEl.addEventListener("mouseup", () => handleNoteOff(def.key));
    keyEl.addEventListener("mouseleave", () => handleNoteOff(def.key));
    keyboardEl.appendChild(keyEl);
  });
  keyboardEl.style.width = `${WHITE_LAYOUT.length * WHITE_KEY_WIDTH}px`;
}

function buildImpulseResponse(ctx, duration = 2.9, decay = 2.4) {
  const length = ctx.sampleRate * duration;
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < impulse.numberOfChannels; ch += 1) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i += 1) {
      const t = i / length;
      data[i] = (Math.random() * 2 - 1) * ((1 - t) ** decay);
    }
  }
  return impulse;
}

function setupAudio() {
  if (audioStarted) return;
  audioContext = new (window.AudioContext || window.webkitAudioContext)();
  masterGain = audioContext.createGain();
  dryGain = audioContext.createGain();
  wetGain = audioContext.createGain();
  convolver = audioContext.createConvolver();
  toneLowPass = audioContext.createBiquadFilter();
  toneHighPass = audioContext.createBiquadFilter();
  compressor = audioContext.createDynamicsCompressor();
  presenceEQ = audioContext.createBiquadFilter();

  toneLowPass.type = "lowpass";
  toneLowPass.frequency.value = 2300;
  toneLowPass.Q.value = 0.6;
  toneHighPass.type = "highpass";
  toneHighPass.frequency.value = 80;
  presenceEQ.type = "peaking";
  presenceEQ.frequency.value = 980;
  presenceEQ.gain.value = 2.5;
  presenceEQ.Q.value = 0.8;

  compressor.threshold.value = -20;
  compressor.knee.value = 18;
  compressor.ratio.value = 2.2;
  compressor.attack.value = 0.008;
  compressor.release.value = 0.25;

  masterGain.gain.value = Number(volumeRange?.value || 0.74);
  dryGain.gain.value = 0.98;
  wetGain.gain.value = 0.24;
  convolver.buffer = buildImpulseResponse(audioContext);

  toneLowPass.connect(toneHighPass);
  toneHighPass.connect(presenceEQ);
  presenceEQ.connect(dryGain);
  presenceEQ.connect(convolver);
  convolver.connect(wetGain);
  dryGain.connect(compressor);
  wetGain.connect(compressor);
  compressor.connect(masterGain);
  masterGain.connect(audioContext.destination);
  audioStarted = true;
  updateStatus();
}

function harmoniumVoice(freq, velocity = 1) {
  const t0 = audioContext.currentTime;
  const amp = audioContext.createGain();
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(0.5 * velocity, t0 + 0.045);
  amp.gain.linearRampToValueAtTime(0.38 * velocity, t0 + 0.2);

  const vibratoLfo = audioContext.createOscillator();
  const vibratoDepth = audioContext.createGain();
  vibratoLfo.type = "sine";
  vibratoLfo.frequency.setValueAtTime(5.2, t0);
  vibratoDepth.gain.setValueAtTime(2.5, t0);
  vibratoLfo.connect(vibratoDepth);

  const waves = [
    { type: "triangle", detune: -3, gain: 0.2 },
    { type: "sawtooth", detune: +2, gain: 0.1 },
    { type: "sine", detune: -7, gain: 0.14 }
  ];

  const oscillators = waves.map((w, i) => {
    const osc = audioContext.createOscillator();
    const g = audioContext.createGain();
    osc.type = w.type;
    osc.frequency.setValueAtTime(freq * (i === 2 ? 0.5 : 1), t0);
    osc.detune.setValueAtTime(w.detune, t0);
    g.gain.setValueAtTime(w.gain, t0);
    vibratoDepth.connect(osc.detune);
    osc.connect(g);
    g.connect(amp);
    osc.start(t0);
    return osc;
  });

  amp.connect(toneLowPass);
  vibratoLfo.start(t0);
  return { amp, oscillators, vibratoLfo };
}

function releaseVoice(v) {
  if (!v || !audioContext) return;
  const t = audioContext.currentTime;
  v.amp.gain.cancelScheduledValues(t);
  v.amp.gain.setTargetAtTime(0.0001, t, 0.2);
  v.oscillators.forEach((osc) => { try { osc.stop(t + 0.45); } catch {} });
  try { v.vibratoLfo.stop(t + 0.45); } catch {}
}

function getKeyButton(key) {
  return document.querySelector(`.key[data-key="${CSS.escape(key)}"]`);
}
function setKeyActive(key, active) {
  const el = getKeyButton(key);
  if (el) el.classList.toggle("active", active);
}

function shiftFrequency(baseFreq) {
  return baseFreq;
}

function handleNoteOn(key) {
  if (!audioStarted || !KEY_TO_FREQ[key]) return;
  if (keyVoices.has(key)) return;
  if (autoPlaying) stopAutoPlay();
  if (sargamPlaying) stopSargam();
  keyVoices.set(key, harmoniumVoice(shiftFrequency(KEY_TO_FREQ[key]), 1));
  keyPressCount.set(key, (keyPressCount.get(key) || 0) + 1);
  setKeyActive(key, true);
}
function handleNoteOff(key) {
  const voice = keyVoices.get(key);
  if (!voice) return;
  releaseVoice(voice);
  keyVoices.delete(key);
  const count = Math.max((keyPressCount.get(key) || 1) - 1, 0);
  if (count === 0) {
    keyPressCount.delete(key);
    setKeyActive(key, false);
  } else {
    keyPressCount.set(key, count);
  }
}
function allNotesOff() {
  for (const [key, voice] of keyVoices.entries()) {
    releaseVoice(voice);
    keyVoices.delete(key);
  }
  keyPressCount.clear();
  ALL_KEYS.forEach((k) => setKeyActive(k, false));
}

function updateStatus() {
  audioState.textContent = `Audio: ${audioStarted ? "running" : "stopped"}`;
  const modeName = selectedSong === "none"
    ? (styleSelect?.value || "relaxing")
    : (SONG_DISPLAY_NAMES[selectedSong] || "song");
  playingState.textContent = `Mode: ${autoPlaying ? `auto (${modeName})` : "manual"}`;
  audioToggle.textContent = audioStarted ? "Audio Running" : "Start Audio";
  audioToggle.classList.toggle("on", audioStarted);
  reverbToggle.textContent = reverbEnabled ? "ON" : "OFF";
  autoPlayToggle.textContent = autoPlaying ? "ON" : "OFF";
}

function setReverbState(enabled) {
  reverbEnabled = enabled;
  if (wetGain && audioContext) {
    wetGain.gain.setTargetAtTime(enabled ? 0.24 : 0, audioContext.currentTime, 0.08);
  }
  updateStatus();
}

function clearAutoReleaseTimers() {
  while (autoPlayReleaseTimers.length) clearTimeout(autoPlayReleaseTimers.pop());
}

function degreeToFrequency(degree, minor = false, octave = 0) {
  const scale = minor ? MINOR_SCALE : MAJOR_SCALE;
  const wrapped = ((degree % 7) + 7) % 7;
  const oct = Math.floor(degree / 7) + octave;
  const semitones = scale[wrapped] + (oct * 12);
  return BASE_C4 * (SEMITONE_RATIO ** semitones);
}

function nearestKeyForFrequency(freq) {
  let winner = ALL_KEYS[0];
  let minDiff = Number.POSITIVE_INFINITY;
  ALL_KEYS.forEach((k) => {
    const d = Math.abs(KEY_TO_FREQ[k] - freq);
    if (d < minDiff) { minDiff = d; winner = k; }
  });
  return winner;
}

function playAutoStep() {
  if (!autoPlaying || !audioStarted) return;
  const style = selectedSong !== "none"
    ? (SONG_AUTOPLAYS[selectedSong] || AUTO_STYLES.relaxing)
    : (AUTO_STYLES[styleSelect?.value || "relaxing"] || AUTO_STYLES.relaxing);
  const bpm = selectedSong !== "none"
    ? Number(style.bpm || tempoRange?.value || 98)
    : Number(tempoRange?.value || 98);
  const beatMs = 60000 / bpm;
  const m = style.melody[autoPlayIndex % style.melody.length];
  const chordName = style.progression[Math.floor(autoPlayIndex / 2) % style.progression.length];
  const chordMap = style.minor ? CHORDS_MINOR : CHORDS_MAJOR;
  const chord = chordMap[chordName] || [0, 2, 4];

  const totalMs = Math.max(180, m.b * beatMs);
  const holdMs = totalMs * 0.84;
  const melodyFreq = degreeToFrequency(m.d, style.minor, 1);
  const chordFreqs = chord.map((d, i) => degreeToFrequency(d, style.minor, i === 0 ? 0 : 1));
  const melodyVoice = harmoniumVoice(melodyFreq, 1);
  const chordVoices = chordFreqs.map((f, i) => harmoniumVoice(f, 0.25 - (i * 0.03)));
  autoVoices.add(melodyVoice);
  chordVoices.forEach((v) => autoVoices.add(v));
  const keysToFlash = [nearestKeyForFrequency(melodyFreq), ...chordFreqs.map(nearestKeyForFrequency)];
  keysToFlash.forEach((k) => {
    keyPressCount.set(k, (keyPressCount.get(k) || 0) + 1);
    setKeyActive(k, true);
  });

  autoPlayReleaseTimers.push(window.setTimeout(() => {
    releaseVoice(melodyVoice);
    chordVoices.forEach(releaseVoice);
    autoVoices.delete(melodyVoice);
    chordVoices.forEach((v) => autoVoices.delete(v));
    keysToFlash.forEach((k) => {
      const count = Math.max((keyPressCount.get(k) || 1) - 1, 0);
      if (count === 0) {
        keyPressCount.delete(k);
        setKeyActive(k, false);
      } else {
        keyPressCount.set(k, count);
      }
    });
  }, holdMs));

  autoPlayIndex += 1;
  autoPlayTimer = window.setTimeout(playAutoStep, totalMs);
}

function startAutoPlay() {
  if (!audioStarted || autoPlaying) return;
  allNotesOff();
  autoPlaying = true;
  autoPlayIndex = 0;
  playAutoStep();
  updateStatus();
}

function stopAutoPlay() {
  autoPlaying = false;
  if (autoPlayTimer) clearTimeout(autoPlayTimer);
  autoPlayTimer = null;
  clearAutoReleaseTimers();
  for (const voice of autoVoices.values()) releaseVoice(voice);
  autoVoices.clear();
  allNotesOff();
  updateStatus();
}

function stopSargam() {
  sargamPlaying = false;
  if (sargamTimer) clearTimeout(sargamTimer);
  sargamTimer = null;
  allNotesOff();
  if (sargamStatus) sargamStatus.textContent = "Sargam: idle";
}

function playSargamPattern(patternName) {
  const pattern = SARGAM_PATTERNS[patternName];
  if (!pattern || !audioStarted) return;
  stopAutoPlay();
  stopSargam();
  sargamPlaying = true;
  let idx = 0;
  const bpm = Number(sargamTempoRange?.value || 92);
  const stepMs = Math.max(170, 60000 / bpm);
  if (sargamStatus) sargamStatus.textContent = `Sargam: playing ${patternName}`;

  const run = () => {
    if (!sargamPlaying) return;
    const degree = pattern[idx];
    const freq = degreeToFrequency(degree, false, 0);
    const voice = harmoniumVoice(freq, 0.95);
    autoVoices.add(voice);
    const key = nearestKeyForFrequency(freq);
    keyPressCount.set(key, (keyPressCount.get(key) || 0) + 1);
    setKeyActive(key, true);

    autoPlayReleaseTimers.push(window.setTimeout(() => {
      releaseVoice(voice);
      autoVoices.delete(voice);
      const count = Math.max((keyPressCount.get(key) || 1) - 1, 0);
      if (count === 0) {
        keyPressCount.delete(key);
        setKeyActive(key, false);
      } else {
        keyPressCount.set(key, count);
      }
    }, stepMs * 0.82));

    idx += 1;
    if (idx >= pattern.length) {
      sargamPlaying = false;
      sargamTimer = null;
      if (sargamStatus) sargamStatus.textContent = `Sargam: completed ${patternName}`;
      return;
    }
    sargamTimer = window.setTimeout(run, stepMs);
  };
  run();
}

audioToggle.addEventListener("click", async () => {
  if (!audioStarted) setupAudio();
  if (audioContext?.state === "suspended") await audioContext.resume();
  updateStatus();
});
reverbToggle.addEventListener("click", () => {
  if (!audioStarted) return;
  setReverbState(!reverbEnabled);
});
autoPlayToggle.addEventListener("click", () => {
  if (!audioStarted) return;
  stopSargam();
  if (autoPlaying) stopAutoPlay(); else startAutoPlay();
});

window.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();
  if (e.repeat || !KEY_TO_FREQ[key]) return;
  e.preventDefault();
  handleNoteOn(key);
});
window.addEventListener("keyup", (e) => {
  const key = e.key.toLowerCase();
  if (!KEY_TO_FREQ[key]) return;
  e.preventDefault();
  handleNoteOff(key);
});
window.addEventListener("blur", () => allNotesOff());

volumeRange?.addEventListener("input", () => {
  if (!masterGain || !audioContext) return;
  masterGain.gain.setTargetAtTime(Number(volumeRange.value), audioContext.currentTime, 0.03);
});
tempoRange?.addEventListener("input", () => {
  if (!autoPlaying) return;
  clearTimeout(autoPlayTimer);
  autoPlayTimer = null;
  playAutoStep();
});
styleSelect?.addEventListener("change", () => {
  if (selectedSong !== "none") return;
  updateStatus();
  if (!autoPlaying) return;
  clearTimeout(autoPlayTimer);
  autoPlayTimer = null;
  autoPlayIndex = 0;
  playAutoStep();
});

songButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetSong = btn.dataset.song || "none";
    selectedSong = targetSong;
    if (selectedSong !== "none" && tempoRange) {
      const preset = SONG_AUTOPLAYS[selectedSong];
      if (preset?.bpm) tempoRange.value = String(preset.bpm);
    }
    songButtons.forEach((b) => b.classList.toggle("active", b === btn));
    updateStatus();
    if (!audioStarted) return;
    stopSargam();
    if (!autoPlaying) {
      startAutoPlay();
      return;
    }
    if (autoPlaying) {
      clearTimeout(autoPlayTimer);
      autoPlayTimer = null;
      autoPlayIndex = 0;
      playAutoStep();
    }
  });
});

sargamButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!audioStarted) return;
    playSargamPattern(btn.dataset.sargam || "ascending");
  });
});

sargamStopBtn?.addEventListener("click", () => {
  stopSargam();
});

createKeyboardUI();
updateStatus();
