import { getCardDef } from '../data/cards.js';

const MIDI_TO_HZ = (m) => 440 * Math.pow(2, (m - 69) / 12);

const CHORD_PROG = [
  { root: 38, notes: [50, 53, 57, 60, 64] }, // Dm9
  { root: 34, notes: [46, 50, 53, 57, 60] }, // Bbmaj9
  { root: 43, notes: [55, 58, 62, 65, 69] }, // Gm9
  { root: 45, notes: [48, 52, 55, 58, 62] }, // C9 / A7
];

const GENRE_PROFILES = {
  general: {
    name: 'VHS Electro-Jazz Lounge', bpm: 104, swing: 0.032,
    kickSteps:  [1,0,0,0, 0,0,0,0, 1,0,1,0, 0,0,0,0],
    snareSteps: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1],
    hatSteps:   [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
    bassSteps:  [1,0,0,1, 0,0,1,0, 0,0,1,0, 0,1,0,0],
    arpSteps:   [1,0,0,0, 0,0,1,0, 0,0,1,0, 0,0,0,1],
    chordWave: 'triangle', bassWave: 'sine', arpWave: 'sine', filterBase: 950, echoMix: 0.24,
  },
  relay: {
    name: 'Prismatic Neon Synthwave', bpm: 116, swing: 0.0,
    kickSteps:  [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,0,0],
    snareSteps: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
    hatSteps:   [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,1],
    bassSteps:  [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
    arpSteps:   [1,1,0,1, 1,0,1,1, 1,1,0,1, 1,0,1,1],
    chordWave: 'sawtooth', bassWave: 'sawtooth', arpWave: 'triangle', filterBase: 1400, echoMix: 0.32,
  },
  gain: {
    name: 'Electro-Jazz Funk', bpm: 114, swing: 0.042,
    kickSteps:  [1,0,0,0, 0,0,1,0, 0,0,1,0, 0,1,0,0],
    snareSteps: [0,0,0,0, 1,0,0,1, 0,1,0,0, 1,0,0,0],
    hatSteps:   [1,1,1,0, 1,0,1,1, 1,1,1,0, 1,0,1,1],
    bassSteps:  [1,0,1,1, 0,1,0,0, 1,0,0,1, 0,1,1,0],
    arpSteps:   [0,0,1,0, 0,1,0,0, 0,0,1,0, 1,0,0,1],
    chordWave: 'triangle', bassWave: 'sawtooth', arpWave: 'square', filterBase: 1250, echoMix: 0.20,
  },
  loop: {
    name: 'Glitch Hyper-Electro', bpm: 124, swing: 0.012,
    kickSteps:  [1,0,0,1, 0,0,1,0, 0,0,1,0, 0,1,0,0],
    snareSteps: [0,0,0,0, 1,0,0,0, 0,0,0,1, 1,0,1,0],
    hatSteps:   [1,1,1,1, 1,0,1,1, 1,1,1,1, 1,1,0,1],
    bassSteps:  [1,1,0,1, 0,0,1,0, 1,0,1,0, 0,1,0,1],
    arpSteps:   [1,1,1,0, 1,1,0,1, 1,1,1,0, 1,0,1,1],
    chordWave: 'square', bassWave: 'square', arpWave: 'sawtooth', filterBase: 1550, echoMix: 0.36,
  },
  sync: {
    name: 'Cyberpunk Retrowave', bpm: 120, swing: 0.0,
    kickSteps:  [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,1,0],
    snareSteps: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
    hatSteps:   [1,0,1,1, 1,0,1,1, 1,0,1,1, 1,0,1,1],
    bassSteps:  [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
    arpSteps:   [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,1,1,0],
    chordWave: 'sawtooth', bassWave: 'sawtooth', arpWave: 'square', filterBase: 1320, echoMix: 0.28,
  },
  scrap: {
    name: 'Industrial Bitcrush Electro', bpm: 118, swing: 0.0,
    kickSteps:  [1,0,0,0, 1,0,0,1, 1,0,0,0, 1,0,1,0],
    snareSteps: [0,0,1,0, 1,0,0,0, 0,0,1,0, 1,0,0,1],
    hatSteps:   [1,0,1,0, 1,1,1,0, 1,0,1,0, 1,1,0,1],
    bassSteps:  [1,0,1,0, 0,1,1,0, 1,0,0,1, 1,0,1,0],
    arpSteps:   [1,0,0,1, 0,0,1,0, 1,0,0,1, 0,1,0,0],
    chordWave: 'sawtooth', bassWave: 'square', arpWave: 'square', filterBase: 1050, echoMix: 0.22,
  },
  dub: {
    name: 'Space Dub Jazz-Echo', bpm: 106, swing: 0.038,
    kickSteps:  [1,0,0,0, 0,0,0,0, 0,0,1,0, 0,0,0,0],
    snareSteps: [0,0,0,0, 0,0,1,0, 0,0,0,0, 1,0,0,0],
    hatSteps:   [0,0,1,0, 1,0,1,0, 0,0,1,0, 1,0,1,1],
    bassSteps:  [1,0,0,0, 0,0,1,1, 0,0,1,0, 0,1,0,0],
    arpSteps:   [0,0,0,1, 0,0,1,0, 0,0,0,1, 0,1,0,0],
    chordWave: 'triangle', bassWave: 'sine', arpWave: 'sine', filterBase: 1120, echoMix: 0.52,
  },
};

// Presets reutilizables de SFX. Las cartas pueden declarar `sfx: 'preset_id'`,
// una receta inline `{ wave, notes, dur, glide, fm, noise }`, u omitirlo para
// usar automaticamente el fallback por (set, type).
export const SFX_PRESETS = {
  // General & Economia
  clean_pulse:    { wave: 'triangle', notes: [62, 69],                     dur: 0.16, glide: 0,    fm: 0,   noise: 0.05 },
  bright_chime:   { wave: 'sine',     notes: [74, 77, 81],                 dur: 0.20, glide: 60,   fm: 120, noise: 0.08 },
  coin_jingle:    { wave: 'square',   notes: [83, 88, 95],                 dur: 0.13, glide: 0,    fm: 0,   noise: 0.02 },
  coin_chord:     { wave: 'triangle', notes: [74, 79, 83, 86],             dur: 0.18, glide: 0,    fm: 80,  noise: 0.02 },
  patch_sweep:    { wave: 'sine',     notes: [69, 76, 81],                 dur: 0.16, glide: 180,  fm: 60,  noise: 0.06 },
  patch_gold:     { wave: 'triangle', notes: [74, 81, 86, 93],             dur: 0.24, glide: 220,  fm: 140, noise: 0.05 },
  mirror_clone:   { wave: 'sine',     notes: [81, 74, 81, 88],             dur: 0.22, glide: -90,  fm: 210, noise: 0.04 },
  // Relay / Prisma
  crystal_chime:  { wave: 'triangle', notes: [76, 83],                     dur: 0.18, glide: 0,    fm: 240, noise: 0.03 },
  laser_beam:     { wave: 'sawtooth', notes: [69, 76, 81],                 dur: 0.19, glide: 190,  fm: 110, noise: 0.05 },
  flare_bloom:    { wave: 'sine',     notes: [81, 88, 93, 98],             dur: 0.28, glide: 140,  fm: 320, noise: 0.12 },
  prism_sweep:    { wave: 'triangle', notes: [62, 69, 74, 77],             dur: 0.26, glide: 40,   fm: 70,  noise: 0.03 },
  prism_wash:     { wave: 'sawtooth', notes: [62, 65, 69, 74, 81],         dur: 0.34, glide: 90,   fm: 110, noise: 0.08 },
  relay_surge:    { wave: 'sawtooth', notes: [72, 79, 84, 88],             dur: 0.22, glide: 260,  fm: 190, noise: 0.06 },
  cascade_rise:   { wave: 'triangle', notes: [69, 74, 79, 86, 91],         dur: 0.30, glide: 300,  fm: 280, noise: 0.07 },
  prism_finale:   { wave: 'sawtooth', notes: [50, 62, 69, 74, 81, 86],     dur: 0.44, glide: 120,  fm: 350, noise: 0.15 },
  // Gain / Amp
  amp_punch:      { wave: 'sawtooth', notes: [50, 57, 62],                 dur: 0.18, glide: -45,  fm: 90,  noise: 0.04 },
  deep_sub:       { wave: 'sine',     notes: [45, 57, 64, 69],             dur: 0.26, glide: -30,  fm: 140, noise: 0.03 },
  amp_bus:        { wave: 'triangle', notes: [53, 57, 60, 64],             dur: 0.22, glide: 30,   fm: 70,  noise: 0.05 },
  harmonic_swell: { wave: 'triangle', notes: [62, 66, 69, 74],             dur: 0.28, glide: 130,  fm: 180, noise: 0.03 },
  amp_doubler:    { wave: 'sawtooth', notes: [57, 69, 81],                 dur: 0.24, glide: 210,  fm: 220, noise: 0.06 },
  rapid_burst:    { wave: 'square',   notes: [62, 65, 69, 72, 74],         dur: 0.11, glide: 0,    fm: 120, noise: 0.04 },
  strobe_blast:   { wave: 'sawtooth', notes: [50, 62, 74, 77, 81, 86],     dur: 0.22, glide: 180,  fm: 260, noise: 0.10 },
  // Loop / Charge
  electric_zap:   { wave: 'square',   notes: [72, 79, 86],                 dur: 0.14, glide: 320,  fm: 420, noise: 0.10 },
  capacitor_hum:  { wave: 'sawtooth', notes: [55, 67, 79, 86],             dur: 0.24, glide: 280,  fm: 340, noise: 0.09 },
  circuit_tick:   { wave: 'square',   notes: [64, 71, 76, 83],             dur: 0.16, glide: 90,   fm: 240, noise: 0.05 },
  rewind_warp:    { wave: 'sawtooth', notes: [86, 79, 72, 84],             dur: 0.26, glide: -420, fm: 380, noise: 0.14 },
  voltage_rise:   { wave: 'square',   notes: [67, 74, 81, 88],             dur: 0.22, glide: 360,  fm: 500, noise: 0.08 },
  electric_snap:  { wave: 'sawtooth', notes: [79, 86, 91],                 dur: 0.19, glide: -280, fm: 460, noise: 0.13 },
  supernova_boom: { wave: 'sawtooth', notes: [38, 50, 69, 81, 93],         dur: 0.48, glide: -220, fm: 620, noise: 0.22 },
  // Sync
  sync_tick:      { wave: 'square',   notes: [69, 81],                     dur: 0.14, glide: 0,    fm: 180, noise: 0.06 },
  sync_link:      { wave: 'sawtooth', notes: [64, 71, 76],                 dur: 0.16, glide: 80,   fm: 150, noise: 0.05 },
  sync_link_high: { wave: 'sawtooth', notes: [67, 74, 79, 83],             dur: 0.20, glide: 140,  fm: 170, noise: 0.05 },
  sync_bridge:    { wave: 'triangle', notes: [62, 69, 76, 81],             dur: 0.22, glide: 60,   fm: 140, noise: 0.06 },
  sync_daisy:     { wave: 'square',   notes: [69, 74, 77, 81, 86],         dur: 0.24, glide: 110,  fm: 210, noise: 0.05 },
  sync_finale:    { wave: 'sawtooth', notes: [45, 57, 69, 76, 81, 88],     dur: 0.42, glide: 160,  fm: 340, noise: 0.16 },
  // Scrap
  scrap_crush:    { wave: 'square',   notes: [48, 55],                     dur: 0.16, glide: -110, fm: 280, noise: 0.14 },
  scrap_cut:      { wave: 'sawtooth', notes: [52, 59, 64],                 dur: 0.19, glide: -90,  fm: 320, noise: 0.15 },
  scrap_scan:     { wave: 'square',   notes: [57, 64, 69, 74],             dur: 0.20, glide: 0,    fm: 260, noise: 0.12 },
  scrap_fire:     { wave: 'sawtooth', notes: [50, 57, 65, 72],             dur: 0.22, glide: 140,  fm: 380, noise: 0.16 },
  scrap_convert:  { wave: 'square',   notes: [60, 55, 67, 72],             dur: 0.24, glide: 220,  fm: 440, noise: 0.12 },
  scrap_finale:   { wave: 'sawtooth', notes: [45, 57, 62, 69, 74, 81],     dur: 0.36, glide: 190,  fm: 410, noise: 0.18 },
  // Dub
  dub_wash:       { wave: 'triangle', notes: [50, 57, 62, 65],             dur: 0.28, glide: -40,  fm: 110, noise: 0.04 },
  dub_orb:        { wave: 'sine',     notes: [57, 64, 69],                 dur: 0.24, glide: 30,   fm: 140, noise: 0.03 },
  dub_seed:       { wave: 'triangle', notes: [62, 69, 74, 69],             dur: 0.22, glide: 70,   fm: 160, noise: 0.04 },
  dub_master:     { wave: 'triangle', notes: [62, 69, 74, 81, 86],         dur: 0.34, glide: 50,   fm: 240, noise: 0.05 },
  dub_bridge:     { wave: 'sine',     notes: [65, 72, 77, 81],             dur: 0.28, glide: 90,   fm: 190, noise: 0.04 },
  dub_finale:     { wave: 'sawtooth', notes: [38, 50, 62, 69, 74, 86],     dur: 0.46, glide: 110,  fm: 300, noise: 0.14 },
};

export const SET_TYPE_SFX_FALLBACK = {
  general: { SIGNAL: 'clean_pulse',  FILTER: 'prism_sweep',    MOD: 'patch_sweep' },
  relay:   { SIGNAL: 'laser_beam',   FILTER: 'prism_wash',     MOD: 'crystal_chime' },
  gain:    { SIGNAL: 'amp_punch',    FILTER: 'harmonic_swell', MOD: 'amp_bus' },
  loop:    { SIGNAL: 'electric_snap',FILTER: 'electric_zap',   MOD: 'capacitor_hum' },
  sync:    { SIGNAL: 'sync_link',    FILTER: 'sync_daisy',     MOD: 'sync_tick' },
  scrap:   { SIGNAL: 'scrap_fire',   FILTER: 'scrap_scan',     MOD: 'scrap_crush' },
  dub:     { SIGNAL: 'dub_master',   FILTER: 'dub_wash',       MOD: 'dub_orb' },
};

const TYPE_SFX_FALLBACK = {
  SIGNAL: 'clean_pulse',
  FILTER: 'prism_sweep',
  MOD: 'patch_sweep',
};

export function resolveCardSfxRecipe(cardOrId, setKey = 'general', fallbackType = 'SIGNAL') {
  if (typeof cardOrId === 'string' && SFX_PRESETS[cardOrId]) {
    return SFX_PRESETS[cardOrId];
  }
  const def = typeof cardOrId === 'object' && cardOrId ? cardOrId : getCardDef(cardOrId);
  const spec = def?.sfx;

  if (typeof spec === 'string' && SFX_PRESETS[spec]) return SFX_PRESETS[spec];
  if (spec && typeof spec === 'object') {
    return { ...SFX_PRESETS.clean_pulse, ...spec };
  }

  const effSet = def?.set || setKey || 'general';
  const effType = def?.type || fallbackType || 'SIGNAL';
  const presetKey = SET_TYPE_SFX_FALLBACK[effSet]?.[effType] || TYPE_SFX_FALLBACK[effType] || 'clean_pulse';
  return SFX_PRESETS[presetKey] || SFX_PRESETS.clean_pulse;
}

export class PrismAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.musicFilter = null;
    this.delayNode = null;
    this.delayFeedback = null;
    this.delayWet = null;
    this.noiseBuffer = null;

    this.muted = false;
    this.musicVol = 0.48;
    this.sfxVol = 0.72;
    this.activeGenre = 'general';
    this.targetGenre = 'general';
    this.intensity = 0;
    this.sceneMode = 'menu';
    this.comboAccent = 0;

    this.running = false;
    this.stepIndex = 0;
    this.barIndex = 0;
    this.nextNoteTime = 0;
    this.timerId = null;

    const unlock = () => {
      this.ensureStarted();
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().then(() => {
          if (this.ctx) this.nextNoteTime = this.ctx.currentTime + 0.06;
        }).catch(() => {});
      }
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && this.ctx && this.running) {
        this.nextNoteTime = this.ctx.currentTime + 0.08;
      }
    });
  }

  ensureStarted() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      if (!this.running) this._startSequencer();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();

    const comp = this.ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 3.5;

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.muted ? 0 : 0.85;
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = this.musicVol;
    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = this.sfxVol;

    this.musicFilter = this.ctx.createBiquadFilter();
    this.musicFilter.type = 'lowpass';
    this.musicFilter.frequency.value = 950;
    this.musicFilter.Q.value = 1.6;

    this.delayNode = this.ctx.createDelay(1.2);
    this.delayNode.delayTime.value = 0.268;
    this.delayFeedback = this.ctx.createGain();
    this.delayFeedback.gain.value = 0.34;
    this.delayWet = this.ctx.createGain();
    this.delayWet.gain.value = 0.24;

    const delayFilter = this.ctx.createBiquadFilter();
    delayFilter.type = 'bandpass'; delayFilter.frequency.value = 1500; delayFilter.Q.value = 0.8;

    this.musicFilter.connect(this.musicGain);
    this.musicFilter.connect(this.delayNode);
    this.delayNode.connect(delayFilter);
    delayFilter.connect(this.delayFeedback);
    this.delayFeedback.connect(this.delayNode);
    delayFilter.connect(this.delayWet);
    this.delayWet.connect(this.musicGain);

    this.musicGain.connect(comp);
    this.sfxGain.connect(comp);
    comp.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);

    const bufLen = this.ctx.sampleRate;
    this.noiseBuffer = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
    const data = this.noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) data[i] = Math.random() * 2 - 1;

    this._startSequencer();
  }

  applySettings({ muted, musicVol, sfxVol }) {
    if (typeof muted === 'boolean') this.muted = muted;
    if (typeof musicVol === 'number') this.musicVol = musicVol;
    if (typeof sfxVol === 'number') this.sfxVol = sfxVol;
    if (this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.85, now, 0.04);
      this.musicGain.gain.setTargetAtTime(this.musicVol, now, 0.05);
      this.sfxGain.gain.setTargetAtTime(this.sfxVol, now, 0.05);
    }
  }

  setSceneContext(scene, dominantSet = 'general') {
    this.sceneMode = scene;
    if (GENRE_PROFILES[dominantSet]) this.targetGenre = dominantSet;
    if (scene === 'menu') { this.targetGenre = 'general'; this.intensity = 0; } else if (scene === 'tapes') { this.intensity = 0.28; }
    else if (scene === 'planning') this.intensity = 0.45;
    else if (scene === 'shop') this.intensity = 0.7;
    else if (scene === 'results') { this.intensity = Math.max(this.intensity, 2.45); this.comboAccent = 0.65; }
    else if (scene === 'combat') this.intensity = 1.0;
    this._updateFilterAndDelay();
  }

  setCombatState({ setKey, milestoneTier = 0, scoreRatio = 0 }) {
    if (setKey && GENRE_PROFILES[setKey]) { this.targetGenre = setKey; this.activeGenre = setKey; }
    this.intensity = Math.min(3.4, 1.0 + milestoneTier * 0.78 + Math.min(1.0, scoreRatio) * 0.65);
    this.comboAccent = Math.min(1.0, this.comboAccent + 0.35);
    this._updateFilterAndDelay();
  }

  _updateFilterAndDelay() {
    if (!this.ctx || !this.musicFilter) return;
    const now = this.ctx.currentTime;
    const prof = GENRE_PROFILES[this.activeGenre] || GENRE_PROFILES.general;
    const cutoff = Math.min(11500, prof.filterBase + this.intensity * 1950 + this.comboAccent * 1600);
    this.musicFilter.frequency.setTargetAtTime(cutoff, now, 0.18);
    const syncedDelay = Math.min(0.65, (60 / prof.bpm) * 0.75);
    this.delayNode.delayTime.setTargetAtTime(syncedDelay, now, 0.22);
    this.delayWet.gain.setTargetAtTime(prof.echoMix + Math.min(0.22, this.intensity * 0.06), now, 0.25);
    this.delayFeedback.gain.setTargetAtTime(this.activeGenre === 'dub' ? 0.56 : 0.32 + this.intensity * 0.04, now, 0.25);
  }

  _startSequencer() {
    if (this.running || !this.ctx) return;
    if (this.timerId) { clearInterval(this.timerId); this.timerId = null; }
    this.running = true;
    this.nextNoteTime = this.ctx.currentTime + 0.06;
    this.timerId = setInterval(() => this._scheduler(), 35);
  }

  _scheduler() {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    // Evita rafagas duplicadas cuando la pestana se suspende o WebAudio se reanuda con desfase
    if (this.nextNoteTime < now - 0.12) {
      this.nextNoteTime = now + 0.06;
    }
    let stepsScheduled = 0;
    while (this.nextNoteTime < now + 0.14 && stepsScheduled < 4) {
      const playAt = Math.max(this.nextNoteTime, now + 0.005);
      this._scheduleStep(this.stepIndex, this.barIndex, playAt);
      const prof = GENRE_PROFILES[this.activeGenre] || GENRE_PROFILES.general;
      const stepSec = 60 / prof.bpm / 4;
      const swingOffset = (this.stepIndex % 2 === 1) ? prof.swing : -prof.swing * 0.35;
      this.nextNoteTime += Math.max(0.06, stepSec + swingOffset * 0.45);
      this.stepIndex = (this.stepIndex + 1) % 16;
      if (this.stepIndex === 0) {
        this.barIndex = (this.barIndex + 1) % 4;
        this.activeGenre = this.targetGenre;
        this._updateFilterAndDelay();
      }
      this.comboAccent *= 0.92;
      stepsScheduled += 1;
    }
  }

  _scheduleStep(step, bar, t) {
    const prof = GENRE_PROFILES[this.activeGenre] || GENRE_PROFILES.general;
    const chord = CHORD_PROG[bar];
    const inten = this.intensity;

    if (step === 0 || (step === 8 && inten >= 0.45)) {
      const vol = step === 0 ? 0.095 : 0.055, dur = step === 0 ? 1.45 : 0.72;
      chord.notes.slice(0, inten >= 1.5 ? 5 : 4).forEach((n, idx) => {
        const detune = (idx % 2 === 0 ? 1 : -1) * (this.activeGenre === 'relay' ? 6 : 3);
        this._playMusicTone(MIDI_TO_HZ(n), t, dur, prof.chordWave, vol * (idx === 0 ? 1.1 : 0.82), detune);
      });
    }
    if (inten >= 0.35 && prof.bassSteps[step]) {
      const oct = (this.activeGenre === 'relay' && step % 4 === 2) ? 12 : 0;
      const note = (this.activeGenre === 'gain' && step === 14) ? chord.root + 7 : chord.root + oct;
      this._playMusicTone(MIDI_TO_HZ(note), t, 0.22, prof.bassWave, 0.14 + Math.min(0.1, inten * 0.03), 0, this.activeGenre === 'scrap' ? 520 : 0);
    }
    if (inten >= 0.4 && prof.kickSteps[step]) this._playKick(t, inten >= 1.0 ? 0.34 : 0.16, this.activeGenre === 'scrap' ? 125 : 150);
    if ((inten >= 0.65 && prof.hatSteps[step]) || (inten >= 2.2 && step % 2 === 1)) {
      this._playHat(t, (step % 4 === 2 ? 0.09 : 0.05) * Math.min(1.5, 0.6 + inten * 0.3), step % 4 === 2 ? 0.065 : 0.03);
    }
    if (inten >= 1.0 && prof.snareSteps[step]) this._playSnare(t, inten >= 1.6 ? 0.20 : 0.11, this.activeGenre === 'dub' || this.activeGenre === 'relay');
    if (inten >= 1.25 && prof.arpSteps[step]) {
      const note = chord.notes[(step + bar) % chord.notes.length] + (inten >= 2.3 ? 12 : 0);
      this._playMusicTone(MIDI_TO_HZ(note), t, 0.15, prof.arpWave, 0.065 + Math.min(0.06, (inten - 1.0) * 0.025), 4);
    }
    if (inten >= 2.8 && (step === 0 || step === 6 || step === 10 || step === 14)) {
      this._playMusicTone(MIDI_TO_HZ(chord.notes[step % chord.notes.length] + 24), t, 0.20, 'sine', 0.055, 0);
    }
  }

  _playMusicTone(freq, t, dur, type, vol, detune = 0, fmHz = 0) {
    const osc = this.ctx.createOscillator(), g = this.ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    if (detune) osc.detune.setValueAtTime(detune, t);
    if (fmHz > 0) {
      const mod = this.ctx.createOscillator(), modG = this.ctx.createGain();
      mod.frequency.setValueAtTime(fmHz, t); modG.gain.setValueAtTime(freq * 0.45, t);
      mod.connect(modG); modG.connect(osc.frequency); mod.start(t); mod.stop(t + dur + 0.02);
    }
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(this.musicFilter); osc.start(t); osc.stop(t + dur + 0.03);
  }

  _playKick(t, vol, startFreq = 148) {
    const osc = this.ctx.createOscillator(), g = this.ctx.createGain();
    osc.type = 'sine'; osc.frequency.setValueAtTime(startFreq, t); osc.frequency.exponentialRampToValueAtTime(42, t + 0.11);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    osc.connect(g); g.connect(this.musicGain); osc.start(t); osc.stop(t + 0.2);
  }

  _playSnare(t, vol, toEcho = false) {
    if (!this.noiseBuffer) return;
    const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuffer;
    const flt = this.ctx.createBiquadFilter(); flt.type = 'highpass'; flt.frequency.setValueAtTime(1100, t);
    const g = this.ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    src.connect(flt); flt.connect(g); g.connect(toEcho ? this.musicFilter : this.musicGain); src.start(t); src.stop(t + 0.16);
  }

  _playHat(t, vol, dur) {
    if (!this.noiseBuffer) return;
    const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuffer;
    const flt = this.ctx.createBiquadFilter(); flt.type = 'highpass'; flt.frequency.setValueAtTime(6800, t);
    const g = this.ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt); flt.connect(g); g.connect(this.musicGain); src.start(t); src.stop(t + dur + 0.02);
  }

  playCardSFX(cardId, setKey = 'general', comboStep = 0) {
    this.ensureStarted();
    if (!this.ctx || this.muted) return;
    const recipe = resolveCardSfxRecipe(cardId, setKey);
    const now = this.ctx.currentTime;
    const pitchLift = Math.min(7, Math.floor(comboStep * 0.5));
    const spacing = Math.min(0.068, Math.max(0.032, recipe.dur / Math.max(recipe.notes.length, 1)));

    recipe.notes.forEach((midi, idx) => {
      const t = now + idx * spacing;
      const baseHz = MIDI_TO_HZ(midi + pitchLift);
      const osc = this.ctx.createOscillator(), flt = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      osc.type = recipe.wave; osc.frequency.setValueAtTime(baseHz, t);
      if (recipe.glide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, baseHz + recipe.glide), t + recipe.dur);
      if (recipe.fm > 0) {
        const mod = this.ctx.createOscillator(), modG = this.ctx.createGain();
        mod.type = setKey === 'loop' || setKey === 'scrap' ? 'square' : 'sine';
        mod.frequency.setValueAtTime(recipe.fm, t); modG.gain.setValueAtTime(baseHz * 0.35, t);
        modG.gain.exponentialRampToValueAtTime(1, t + recipe.dur);
        mod.connect(modG); modG.connect(osc.frequency); mod.start(t); mod.stop(t + recipe.dur + 0.03);
      }
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(setKey === 'relay' || setKey === 'loop' ? 5200 : 3200, t);
      flt.Q.value = setKey === 'gain' || setKey === 'scrap' ? 4.5 : 1.5;

      const peak = 0.22 / Math.sqrt(Math.max(1, recipe.notes.length * 0.55));
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + recipe.dur);
      osc.connect(flt); flt.connect(g); g.connect(this.sfxGain);
      if (setKey === 'dub' || setKey === 'relay' || setKey === 'loop') g.connect(this.delayNode);
      osc.start(t); osc.stop(t + recipe.dur + 0.04);
    });

    if (recipe.noise > 0 && this.noiseBuffer) {
      const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuffer;
      const flt = this.ctx.createBiquadFilter(); flt.type = 'bandpass'; flt.frequency.setValueAtTime(setKey === 'scrap' ? 1400 : 3200, now);
      const ng = this.ctx.createGain(); ng.gain.setValueAtTime(recipe.noise * 0.45, now); ng.gain.exponentialRampToValueAtTime(0.0001, now + recipe.dur * 0.8);
      src.connect(flt); flt.connect(ng); ng.connect(this.sfxGain); src.start(now); src.stop(now + recipe.dur);
    }
  }

  playUI(kind, extra = 0) {
    this.ensureStarted();
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const ping = (midi, delay, dur, wave = 'triangle', vol = 0.16, slide = 0) => {
      const t = now + delay, osc = this.ctx.createOscillator(), g = this.ctx.createGain(), hz = MIDI_TO_HZ(midi);
      osc.type = wave; osc.frequency.setValueAtTime(hz, t);
      if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, hz + slide), t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g); g.connect(this.sfxGain); osc.start(t); osc.stop(t + dur + 0.03);
    };

    switch (kind) {
      case 'snap': ping(55, 0, 0.055, 'triangle', 0.18, -140); ping(79, 0.02, 0.04, 'sine', 0.08); break;
      case 'merge': [62, 69, 74, 81, 86].forEach((n, i) => ping(n, i * 0.045, 0.28, 'triangle', 0.18)); break;
      case 'buy': ping(74, 0, 0.09, 'triangle', 0.16); ping(81, 0.06, 0.14, 'sine', 0.18); break;
      case 'eject': ping(67, 0, 0.14, 'sawtooth', 0.14, -220); ping(50, 0.06, 0.14, 'square', 0.10, -80); break;
      case 'reroll': [60, 65, 69, 74].forEach((n, i) => ping(n, i * 0.03, 0.07, 'square', 0.09)); break;
      case 'milestone': { const b = 69 + extra * 5; [b, b + 4, b + 7, b + 12].forEach((n, i) => ping(n, i * 0.04, 0.34, 'sine', 0.2)); break; }
      case 'shield_break': [86, 81, 74, 67].forEach((n, i) => ping(n, i * 0.025, 0.22, 'sawtooth', 0.16, 120)); break;
      case 'shatter':
        ping(38, 0, 0.55, 'sine', 0.32, -32);
        [74, 81, 86, 91, 93, 98].forEach((n, i) => ping(n, i * 0.035, 0.42, 'triangle', 0.15, i % 2 ? 140 : -110));
        if (this.noiseBuffer) {
          const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuffer;
          const flt = this.ctx.createBiquadFilter(); flt.type = 'highpass'; flt.frequency.value = 1800;
          const ng = this.ctx.createGain(); ng.gain.setValueAtTime(0.28, now); ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
          src.connect(flt); flt.connect(ng); ng.connect(this.sfxGain); src.start(now); src.stop(now + 0.6);
        }
        break;
      case 'lose_life': ping(55, 0, 0.24, 'sawtooth', 0.18, -120); ping(46, 0.14, 0.32, 'sawtooth', 0.18, -90); break;
    }
  }
}