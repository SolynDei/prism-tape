import { TAPE_MODES, SET_UNLOCK_CHAIN } from '../data/tapes.js';
import { CARDS, BASE_CARDS, HYBRID_CARDS, SET_META, CARD_UNLOCK_RULES, getCardDef, isHybridCard } from '../data/cards.js';
import { OPTICAL_HEADS } from '../data/heads.js';
import { CARD_MODS, getCardModDef } from '../data/cardMods.js';
import { HARDWARE_DEFS, getHardwareDef } from '../data/hardware.js';

const LEGACY_PROGRESS_KEY = 'prism_tape_progress_v1';
const PROFILE_KEY = 'prism_tape_profile_v2';
const MAX_HISTORY = 25;

// Mapeo de compatibilidad para partidas antiguas (v1 -> P2)
const LEGACY_MODE_MAP = {
  tape_relay: 'tape_standard',
  tape_gain: 'tape_gold',
  tape_loop: 'tape_optical',
  tape_sync: 'tape_dual_side',
  tape_scrap: 'tape_hybrid',
  tape_dub: 'tape_overclock',
  normal_dual: 'tape_prisma',
};

export const TAPE_ACHIEVEMENTS = [
  { id: 'clear', label: 'COMPLETADA', desc: 'Supera la Pista 09 de esta cinta.' },
  { id: 'flawless', label: 'SIN DANO', desc: 'Completa la Pista 09 sin perder ninguna vida.' },
  { id: 'boss_prism', label: 'PRISMA 3/3', desc: 'Alcanza 3/3 hitos contra un Jefe en esta cinta.' },
  { id: 'endless_12', label: 'INFINITO 12+', desc: 'Supera la Pista 12 en Modo Infinito.' },
];

export const GLOBAL_ACHIEVEMENTS = [
  { id: 'first_clear', label: 'PRIMERA MAESTRA', desc: 'Completa tu primera cinta (Pista 09).' },
  { id: 'all_sets_unlocked', label: 'ECOSISTEMA COMPLETO', desc: 'Desbloquea los 6 sets del juego.' },
  { id: 'master_all', label: 'COLECCION CINTAS', desc: 'Completa las 7 cintas del selector.' },
  { id: 'first_hybrid', label: 'ALQUIMIA OPTICA', desc: 'Forja tu primera Carta Hibrida por fusion cruzada.' },
  { id: 'lumens_500k', label: 'SUPERNOVA 500K', desc: 'Emite 500,000+ Lumens en un solo combate.' },
  { id: 'lumens_2m', label: 'HIPERPRISMA 2M', desc: 'Emite 2,000,000+ Lumens en un solo combate.' },
  { id: 'cards_half', label: 'ARCHIVISTA 50%', desc: 'Descubre al menos 24 cartas base distintas.' },
  { id: 'cards_all', label: 'ARCHIVO MAESTRO', desc: 'Descubre las 48 cartas base del juego.' },
  { id: 'head_mk3', label: 'CABEZAL MK.III', desc: 'Fusiona un cabezal optico hasta nivel MK.III.' },
  { id: 'endless_15', label: 'SENAL ETERNA', desc: 'Alcanza la Pista 15 en Modo Infinito.' },
];

export const FEATURE_UNLOCK_RULES = {
  heads: {
    id: 'heads',
    name: 'Cabezales Opticos',
    text: 'Derrota al primer Jefe (Pista 3/9)',
  },
  mods: {
    id: 'mods',
    name: 'Grabados de Carta',
    text: 'Completa tu primera Cinta (Pista 9/9)',
  },
  hardware: {
    id: 'hardware',
    name: 'Hardware (Reliquias)',
    text: 'Completa 2 Cintas',
  },
  hybrids: {
    id: 'hybrids',
    name: 'Fusiones Hibridas',
    text: 'Completa 3 Cintas',
  },
};

export function getFeatureUnlockInfo(featureId) {
  return FEATURE_UNLOCK_RULES[featureId] || null;
}

function createDefaultTutorialState() {
  return {
    coreDone: false,
    seen: {
      results: false,
      milestones: false,
      life_lost: false,
      boss: false,
      shop: false,
      heads: false,
      hybrids: false,
      mods: false,
      hardware: false,
      eject_scrap: false,
      first_patch: false,
      intro_outro: false,
      new_set_unlocked: false,
      endless_mode: false,
    },
  };
}

function createEmptyTapeStat() {
  return {
    completed: false, clears: 0, bestLumens: 0, maxRoundReached: 0,
    bestEndlessRound: 0, flawlessClears: 0, bossPrismClears: 0, achievements: [],
  };
}

function createEmptyProfile() {
  return {
    version: 3,
    completedModes: [],
    unlockedFeatures: [],
    unlockedSets: ['relay', 'gain'],
    unlockedCards: [],
    unlockedMods: [],
    unlockedHardware: [],
    tutorial: createDefaultTutorialState(),
    tapeStats: {},
    discoveredCards: {},
    discoveredHeads: {},
    discoveredMods: {},
    discoveredHardware: {},
    globalAchievements: [],
    records: {
      bestSingleCombatLumens: { value: 0, modeId: null, round: 0, date: null },
      bestRunTotalLumens: { value: 0, modeId: null, round: 0, date: null },
      highestRound: { value: 0, modeId: null, date: null },
      totalRuns: 0, totalVictories: 0, totalCombatsWon: 0,
      bossesDefeated: 0, scrapEjected: 0, hybridsCrafted: 0,
      totalModsApplied: 0, totalHardwareInstalled: 0,
      maxActivationsSingleCombat: 0, maxGainSingleCombat: 0,
      maxChargeSingleCombat: 0, maxSyncSingleCombat: 0,
      maxBandwidthRun: 0, maxMergesRun: 0, maxRankReached: 1,
      totalMerges: 0, totalHeadMerges: 0, totalLumensLifetime: 0,
    },
    runHistory: [],
  };
}

function normalizeProfile(raw) {
  const base = createEmptyProfile();
  if (!raw || typeof raw !== 'object') return base;

  const rawModes = Array.isArray(raw.completedModes) ? raw.completedModes : [];
  const mappedModes = [...new Set(rawModes.map((id) => LEGACY_MODE_MAP[id] || id))];

  const unlockedSets = Array.isArray(raw.unlockedSets)
    ? [...new Set(['relay', 'gain', ...raw.unlockedSets])]
    : ['relay', 'gain'];

  // Si ya tenia cintas antiguas completadas, mantener sus sets desbloqueados
  if (rawModes.includes('tape_gain')) unlockedSets.push('loop');
  if (rawModes.includes('tape_loop')) unlockedSets.push('sync');
  if (rawModes.includes('tape_sync')) unlockedSets.push('scrap');
  if (rawModes.includes('tape_scrap')) unlockedSets.push('dub');

  const tapeStats = {};
  if (raw.tapeStats && typeof raw.tapeStats === 'object') {
    for (const [k, v] of Object.entries(raw.tapeStats)) {
      const targetKey = LEGACY_MODE_MAP[k] || k;
      tapeStats[targetKey] = { ...createEmptyTapeStat(), ...(tapeStats[targetKey] || {}), ...(v || {}) };
    }
  }

  const unlockedFeatures = Array.isArray(raw.unlockedFeatures) ? [...new Set(raw.unlockedFeatures)] : [];
  const bossesDef = Number(raw.records?.bossesDefeated || 0);
  if (bossesDef >= 1 || mappedModes.length >= 1) addUnique(unlockedFeatures, 'heads');
  if (mappedModes.length >= 1) addUnique(unlockedFeatures, 'mods');
  if (mappedModes.length >= 2) addUnique(unlockedFeatures, 'hardware');
  if (mappedModes.length >= 3) addUnique(unlockedFeatures, 'hybrids');

  const defTut = createDefaultTutorialState();
  const rawTut = raw.tutorial && typeof raw.tutorial === 'object' ? raw.tutorial : {};
  const rawSeen = rawTut.seen && typeof rawTut.seen === 'object' ? rawTut.seen : {};
  const tutorial = {
    coreDone: Boolean(rawTut.coreDone),
    seen: { ...defTut.seen, ...rawSeen },
  };

  const p = {
    ...base,
    ...raw,
    version: 3,
    completedModes: mappedModes,
    unlockedFeatures,
    unlockedSets: [...new Set(unlockedSets)],
    unlockedCards: Array.isArray(raw.unlockedCards) ? [...new Set(raw.unlockedCards)] : [],
    unlockedMods: Array.isArray(raw.unlockedMods) ? [...new Set(raw.unlockedMods)] : [],
    unlockedHardware: Array.isArray(raw.unlockedHardware) ? [...new Set(raw.unlockedHardware)] : [],
    tutorial,
    tapeStats,
    discoveredCards: raw.discoveredCards && typeof raw.discoveredCards === 'object' ? { ...raw.discoveredCards } : {},
    discoveredHeads: raw.discoveredHeads && typeof raw.discoveredHeads === 'object' ? { ...raw.discoveredHeads } : {},
    discoveredMods: raw.discoveredMods && typeof raw.discoveredMods === 'object' ? { ...raw.discoveredMods } : {},
    discoveredHardware: raw.discoveredHardware && typeof raw.discoveredHardware === 'object' ? { ...raw.discoveredHardware } : {},
    globalAchievements: Array.isArray(raw.globalAchievements) ? [...new Set(raw.globalAchievements)] : [],
    records: { ...base.records, ...(raw.records || {}) },
    runHistory: Array.isArray(raw.runHistory) ? raw.runHistory.slice(0, MAX_HISTORY) : [],
  };

  for (const modeId of p.completedModes) {
    if (!p.tapeStats[modeId]) p.tapeStats[modeId] = createEmptyTapeStat();
    p.tapeStats[modeId].completed = true;
    if (p.tapeStats[modeId].maxRoundReached < 9) p.tapeStats[modeId].maxRoundReached = 9;
    if (!p.tapeStats[modeId].achievements.includes('clear')) p.tapeStats[modeId].achievements.push('clear');
  }
  return p;
}

export function loadProfile() {
  try {
    const rawProfile = localStorage.getItem(PROFILE_KEY);
    if (rawProfile) return normalizeProfile(JSON.parse(rawProfile));
    const legacyRaw = localStorage.getItem(LEGACY_PROGRESS_KEY);
    const legacy = legacyRaw ? JSON.parse(legacyRaw) : {};
    const migrated = normalizeProfile({
      completedModes: Array.isArray(legacy.completedModes) ? legacy.completedModes : [],
    });
    saveProfile(migrated);
    return migrated;
  } catch {
    return createEmptyProfile();
  }
}

export function saveProfile(profile) {
  try {
    const norm = normalizeProfile(profile);
    localStorage.setItem(PROFILE_KEY, JSON.stringify(norm));
    localStorage.setItem(LEGACY_PROGRESS_KEY, JSON.stringify({ completedModes: norm.completedModes }));
  } catch { /* ignore quota */ }
}

function ensureTapeStat(profile, modeId) {
  if (!profile.tapeStats[modeId]) profile.tapeStats[modeId] = createEmptyTapeStat();
  const st = profile.tapeStats[modeId];
  if (!Array.isArray(st.achievements)) st.achievements = [];
  return st;
}

function addUnique(arr, id) {
  if (!arr.includes(id)) { arr.push(id); return true; }
  return false;
}

export function isFeatureUnlocked(featureId, settings = {}) {
  if (settings?.testerMode) return true;
  if (!FEATURE_UNLOCK_RULES[featureId]) return true;
  const p = loadProfile();
  if (p.unlockedFeatures.includes(featureId)) return true;
  if (featureId === 'heads') return (p.records?.bossesDefeated || 0) >= 1 || p.completedModes.length >= 1;
  if (featureId === 'mods') return p.completedModes.length >= 1;
  if (featureId === 'hardware') return p.completedModes.length >= 2;
  if (featureId === 'hybrids') return p.completedModes.length >= 3;
  return false;
}

export function isSetUnlocked(setKey, settings = {}) {
  if (settings?.testerMode) return true;
  if (setKey === 'general' || setKey === 'relay' || setKey === 'gain') return true;
  return loadProfile().unlockedSets.includes(setKey);
}

export function isCardUnlocked(cardId, settings = {}) {
  if (settings?.testerMode || settings?.sandboxEnabled) return true;
  if (!CARD_UNLOCK_RULES[cardId]) return true;
  return loadProfile().unlockedCards.includes(cardId);
}

export function isModUnlocked(modId, settings = {}) {
  if (settings?.testerMode) return true;
  if (!isFeatureUnlocked('mods', settings)) return false;
  const def = getCardModDef(modId);
  if (!def?.unlockCondition) return true;
  return loadProfile().unlockedMods.includes(modId);
}

export function isHardwareUnlocked(hwId, settings = {}) {
  if (settings?.testerMode) return true;
  if (!isFeatureUnlocked('hardware', settings)) return false;
  const def = getHardwareDef(hwId);
  if (!def?.unlockCondition) return true;
  return loadProfile().unlockedHardware.includes(hwId);
}

function evaluateMilestonesAndUnlocks(profile, run = null) {
  const newUnlocks = [];
  const rec = profile.records;

  const tryUnlockFeature = (featureId, cond) => {
    if (!cond || profile.unlockedFeatures.includes(featureId)) return;
    profile.unlockedFeatures.push(featureId);
    const info = FEATURE_UNLOCK_RULES[featureId];
    newUnlocks.push({ kind: 'feature', id: featureId, name: info?.name || featureId, reason: info?.text || '' });
  };

  // Desbloqueo progresivo de sistemas del juego
  tryUnlockFeature('heads', (rec.bossesDefeated || 0) >= 1 || profile.completedModes.length >= 1);
  tryUnlockFeature('mods', profile.completedModes.length >= 1);
  tryUnlockFeature('hardware', profile.completedModes.length >= 2);
  tryUnlockFeature('hybrids', profile.completedModes.length >= 3);

  const tryUnlockCard = (cardId, cond) => {
    if (!cond || profile.unlockedCards.includes(cardId)) return;
    profile.unlockedCards.push(cardId);
    const def = getCardDef(cardId);
    newUnlocks.push({ kind: 'card', id: cardId, name: def?.name || cardId, reason: CARD_UNLOCK_RULES[cardId]?.text || '' });
  };
  const tryUnlockMod = (modId, cond) => {
    if (!cond || profile.unlockedMods.includes(modId)) return;
    profile.unlockedMods.push(modId);
    const def = getCardModDef(modId);
    newUnlocks.push({ kind: 'mod', id: modId, name: def?.name || modId, reason: def?.unlockCondition?.text || '' });
  };
  const tryUnlockHw = (hwId, cond) => {
    if (!cond || profile.unlockedHardware.includes(hwId)) return;
    profile.unlockedHardware.push(hwId);
    const def = getHardwareDef(hwId);
    newUnlocks.push({ kind: 'hardware', id: hwId, name: def?.name || hwId, reason: def?.unlockCondition?.text || '' });
  };

  // Desbloqueo gradual de cartas avanzadas
  tryUnlockCard('overclock_relay', (rec.totalCombatsWon || 0) >= 3);
  tryUnlockCard('optical_cascade', (rec.bestSingleCombatLumens?.value || 0) >= 5000);
  tryUnlockCard('prism_finale', (rec.bossesDefeated || 0) >= 2);
  tryUnlockCard('strobe_splitter', (rec.maxGainSingleCombat || 0) >= 65);
  tryUnlockCard('auto_rewind', (rec.maxActivationsSingleCombat || 0) >= 8);
  tryUnlockCard('supernova_head', (rec.maxChargeSingleCombat || 0) >= 22);
  tryUnlockCard('master_out', (rec.maxSyncSingleCombat || 0) >= 10);
  tryUnlockCard('bitrate_converter', (rec.scrapEjected || 0) >= 3);
  tryUnlockCard('infinite_tape', (rec.maxBandwidthRun || 0) >= 25);
  tryUnlockCard('chromatic_burn', (rec.maxMergesRun || 0) >= 6);
  tryUnlockCard('gold_master_patch', (rec.maxRankReached || 1) >= 3);
  tryUnlockCard('mirror_dub', profile.completedModes.length >= 1);

  // Desbloqueo gradual de mods & hardware
  tryUnlockMod('charge_coat', (rec.maxChargeSingleCombat || 0) >= 25);
  tryUnlockMod('twin_pulse', (rec.bossesDefeated || 0) >= 2);
  tryUnlockMod('overclock_etch', (rec.bestSingleCombatLumens?.value || 0) >= 15000);
  tryUnlockHw('hw_hybrid_catalyst', (rec.hybridsCrafted || 0) >= 1);
  tryUnlockHw('hw_ring_loop', profile.completedModes.length >= 1);

  // Desbloqueo gradual de sets al vencer jefes o completar cintas jugando con el ultimo set desbloqueado
  if (run) {
    const setsUsed = run.enabledSets || [];
    const curUnlocked = profile.unlockedSets;
    const latestSet = [...SET_UNLOCK_CHAIN].reverse().find((s) => curUnlocked.includes(s));
    const nextLockedSet = SET_UNLOCK_CHAIN.find((s) => !curUnlocked.includes(s));
    if (nextLockedSet) {
      const usedLatest = latestSet && setsUsed.includes(latestSet);
      const bossMilestone = (run.round >= 3 && run.lastCombat?.passed) || run.status === 'victory_choice' || run.status === 'victory';
      if ((usedLatest && bossMilestone) || (profile.completedModes.length >= curUnlocked.length - 1)) {
        if (addUnique(profile.unlockedSets, nextLockedSet)) {
          newUnlocks.push({ kind: 'set', id: nextLockedSet, name: `SET ${nextLockedSet.toUpperCase()}`, reason: 'Nuevo arquetipo disponible en el Selector de Cintas' });
        }
      }
    }
  }

  // Logros globales
  const ga = profile.globalAchievements;
  if (profile.completedModes.length >= 1) addUnique(ga, 'first_clear');
  if (SET_UNLOCK_CHAIN.every((s) => profile.unlockedSets.includes(s))) addUnique(ga, 'all_sets_unlocked');
  if (TAPE_MODES.every((m) => profile.completedModes.includes(m.id))) addUnique(ga, 'master_all');
  if ((rec.hybridsCrafted || 0) >= 1) addUnique(ga, 'first_hybrid');
  if ((rec.bestSingleCombatLumens?.value || 0) >= 500000) addUnique(ga, 'lumens_500k');
  if ((rec.bestSingleCombatLumens?.value || 0) >= 2000000) addUnique(ga, 'lumens_2m');

  const baseDiscCount = Object.keys(profile.discoveredCards).filter((id) => BASE_CARDS.some((c) => c.id === id)).length;
  if (baseDiscCount >= 24) addUnique(ga, 'cards_half');
  if (baseDiscCount >= BASE_CARDS.length) addUnique(ga, 'cards_all');
  if (Object.values(profile.discoveredHeads).some((h) => (h?.maxRank || 1) >= 3)) addUnique(ga, 'head_mk3');
  if ((rec.highestRound?.value || 0) >= 15) addUnique(ga, 'endless_15');

  return newUnlocks;
}

export function getTapeStat(modeId) {
  const profile = loadProfile();
  return { ...createEmptyTapeStat(), ...(profile.tapeStats[modeId] || {}) };
}

export function discoverCard(cardId, rank = 1, damage = 0) {
  if (!cardId) return [];
  const profile = loadProfile();
  const cur = profile.discoveredCards[cardId] || { count: 0, maxRank: 1, bestDamage: 0, firstSeenAt: Date.now() };
  cur.count = (cur.count || 0) + 1;
  cur.maxRank = Math.max(cur.maxRank || 1, rank || 1);
  cur.bestDamage = Math.max(cur.bestDamage || 0, Math.round(damage || 0));
  profile.discoveredCards[cardId] = cur;
  profile.records.maxRankReached = Math.max(profile.records.maxRankReached || 1, rank || 1);
  const unlocks = evaluateMilestonesAndUnlocks(profile);
  saveProfile(profile);
  return unlocks;
}

export function discoverHead(headId, rank = 1) {
  if (!headId) return;
  const profile = loadProfile();
  const cur = profile.discoveredHeads[headId] || { count: 0, maxRank: 1, firstSeenAt: Date.now() };
  cur.count = (cur.count || 0) + 1;
  cur.maxRank = Math.max(cur.maxRank || 1, rank || 1);
  profile.discoveredHeads[headId] = cur;
  evaluateMilestonesAndUnlocks(profile);
  saveProfile(profile);
}

export function discoverMod(modId) {
  if (!modId) return;
  const profile = loadProfile();
  profile.discoveredMods[modId] = (profile.discoveredMods[modId] || 0) + 1;
  saveProfile(profile);
}

export function discoverHardware(hwId) {
  if (!hwId) return;
  const profile = loadProfile();
  profile.discoveredHardware[hwId] = (profile.discoveredHardware[hwId] || 0) + 1;
  saveProfile(profile);
}

export function recordModAppliedInProfile(modId) {
  const profile = loadProfile();
  profile.records.totalModsApplied = (profile.records.totalModsApplied || 0) + 1;
  if (modId) profile.discoveredMods[modId] = (profile.discoveredMods[modId] || 0) + 1;
  saveProfile(profile);
}

export function recordHardwareInstalledInProfile(hwId) {
  const profile = loadProfile();
  profile.records.totalHardwareInstalled = (profile.records.totalHardwareInstalled || 0) + 1;
  if (hwId) profile.discoveredHardware[hwId] = (profile.discoveredHardware[hwId] || 0) + 1;
  saveProfile(profile);
}

export function getSetUnlockProgress(settings = {}) {
  const profile = loadProfile();
  const keys = [...SET_UNLOCK_CHAIN, 'general'];
  const rows = keys.map((key) => {
    const setCards = BASE_CARDS.filter((c) => c.set === key);
    const setOpen = isSetUnlocked(key, settings);
    const unlockedCount = setOpen ? setCards.filter((c) => isCardUnlocked(c.id, settings)).length : 0;
    const discoveredCount = setCards.filter((c) => Boolean(profile.discoveredCards[c.id])).length;
    const total = setCards.length;
    return {
      key,
      label: SET_META[key]?.label || key.toUpperCase(),
      code: SET_META[key]?.code || key.toUpperCase(),
      isHybridGroup: false,
      setUnlocked: setOpen,
      total,
      unlocked: unlockedCount,
      discovered: discoveredCount,
      pctUnlocked: Math.round((unlockedCount / Math.max(1, total)) * 100),
      pctDiscovered: Math.round((discoveredCount / Math.max(1, total)) * 100),
    };
  });

  const hybridsOpen = isFeatureUnlocked('hybrids', settings);
  const hybDiscovered = HYBRID_CARDS.filter((c) => Boolean(profile.discoveredCards[c.id])).length;
  rows.push({
    key: 'hybrid',
    label: 'Hibridas',
    code: 'HYB',
    isHybridGroup: true,
    setUnlocked: hybridsOpen,
    total: HYBRID_CARDS.length,
    unlocked: hybridsOpen ? HYBRID_CARDS.length : 0,
    discovered: hybDiscovered,
    pctUnlocked: hybridsOpen ? 100 : 0,
    pctDiscovered: Math.round((hybDiscovered / Math.max(1, HYBRID_CARDS.length)) * 100),
  });
  return rows;
}

export function recordMergeInProfile(kind = 'card', run = null) {
  const profile = loadProfile();
  if (kind === 'head') profile.records.totalHeadMerges = (profile.records.totalHeadMerges || 0) + 1;
  else if (kind === 'hybrid') {
    profile.records.hybridsCrafted = (profile.records.hybridsCrafted || 0) + 1;
    profile.records.totalMerges = (profile.records.totalMerges || 0) + 1;
  } else {
    profile.records.totalMerges = (profile.records.totalMerges || 0) + 1;
  }
  if (run) {
    profile.records.maxMergesRun = Math.max(profile.records.maxMergesRun || 0, run.totalMerges || 0);
  }
  const unlocks = evaluateMilestonesAndUnlocks(profile, run);
  saveProfile(profile);
  return unlocks;
}

export function recordScrapEjectInProfile(run = null) {
  const profile = loadProfile();
  profile.records.scrapEjected = (profile.records.scrapEjected || 0) + 1;
  if (run) profile.records.maxBandwidthRun = Math.max(profile.records.maxBandwidthRun || 0, run.permBandwidth || 0);
  const unlocks = evaluateMilestonesAndUnlocks(profile, run);
  saveProfile(profile);
  return unlocks;
}

export function recordCombatProgress(run, { passed, lumens, reachedTiers, isBoss, breakdown = [], totals = {} }) {
  if (!run) return [];
  const profile = loadProfile();
  const st = ensureTapeStat(profile, run.modeId);
  const now = Date.now();

  if (run.round > st.maxRoundReached) st.maxRoundReached = run.round;
  if (lumens > st.bestLumens) st.bestLumens = lumens;
  if (passed && run.round > run.maxRounds && run.round > st.bestEndlessRound) st.bestEndlessRound = run.round;
  if (passed && isBoss && reachedTiers >= 3) {
    st.bossPrismClears = (st.bossPrismClears || 0) + 1;
    addUnique(st.achievements, 'boss_prism');
  }
  if (passed && run.round >= 12) addUnique(st.achievements, 'endless_12');

  const rec = profile.records;
  rec.totalLumensLifetime = (rec.totalLumensLifetime || 0) + Math.max(0, Math.round(lumens || 0));
  if (passed) {
    rec.totalCombatsWon = (rec.totalCombatsWon || 0) + 1;
    if (isBoss) rec.bossesDefeated = (rec.bossesDefeated || 0) + 1;
  }

  const totalTriggers = breakdown.reduce((acc, r) => acc + (r.triggers || 0), 0);
  rec.maxActivationsSingleCombat = Math.max(rec.maxActivationsSingleCombat || 0, totalTriggers);
  rec.maxGainSingleCombat = Math.max(rec.maxGainSingleCombat || 0, totals.peakGain || 0);
  rec.maxChargeSingleCombat = Math.max(rec.maxChargeSingleCombat || 0, totals.totalCharge || totals.peakCharge || 0);
  rec.maxSyncSingleCombat = Math.max(rec.maxSyncSingleCombat || 0, totals.peakSync || 0);
  rec.maxBandwidthRun = Math.max(rec.maxBandwidthRun || 0, totals.finalBandwidth || run.permBandwidth || 0);
  rec.maxMergesRun = Math.max(rec.maxMergesRun || 0, run.totalMerges || 0);

  if (lumens > (rec.bestSingleCombatLumens?.value || 0)) {
    rec.bestSingleCombatLumens = { value: lumens, modeId: run.modeId, round: run.round, date: now };
  }
  if ((run.totalRunLumens || 0) > (rec.bestRunTotalLumens?.value || 0)) {
    rec.bestRunTotalLumens = { value: run.totalRunLumens || 0, modeId: run.modeId, round: run.round, date: now };
  }
  if (run.round > (rec.highestRound?.value || 0)) {
    rec.highestRound = { value: run.round, modeId: run.modeId, date: now };
  }

  for (const row of breakdown) {
    if (!row?.cardId) continue;
    const cur = profile.discoveredCards[row.cardId] || { count: 1, maxRank: row.rank || 1, bestDamage: 0, firstSeenAt: now };
    cur.maxRank = Math.max(cur.maxRank || 1, row.rank || 1);
    cur.bestDamage = Math.max(cur.bestDamage || 0, Math.round(row.totalDamage || 0));
    profile.discoveredCards[row.cardId] = cur;
    rec.maxRankReached = Math.max(rec.maxRankReached || 1, row.rank || 1);
  }

  for (const h of (run.deckHeads || [])) {
    if (!h?.headId) continue;
    const cur = profile.discoveredHeads[h.headId] || { count: 1, maxRank: h.rank || 1, firstSeenAt: now };
    cur.maxRank = Math.max(cur.maxRank || 1, h.rank || 1);
    profile.discoveredHeads[h.headId] = cur;
  }

  const unlocks = evaluateMilestonesAndUnlocks(profile, run);
  saveProfile(profile);
  return unlocks;
}

export function recordTapeVictory(run) {
  if (!run) return { wasNew: false, unlockedNext: null, newUnlocks: [] };
  const profile = loadProfile();
  const st = ensureTapeStat(profile, run.modeId);
  const wasNew = !profile.completedModes.includes(run.modeId);

  if (wasNew) profile.completedModes.push(run.modeId);
  st.completed = true;
  st.clears = (st.clears || 0) + 1;
  st.maxRoundReached = Math.max(st.maxRoundReached || 0, run.round);
  addUnique(st.achievements, 'clear');

  if (run.lives >= run.maxLives) {
    st.flawlessClears = (st.flawlessClears || 0) + 1;
    addUnique(st.achievements, 'flawless');
  }

  profile.records.totalVictories = (profile.records.totalVictories || 0) + 1;
  const newUnlocks = evaluateMilestonesAndUnlocks(profile, run);
  saveProfile(profile);

  const unlockedNext = TAPE_MODES.find((m) => m.requires === run.modeId) || null;
  return { wasNew, unlockedNext, newUnlocks };
}

export function recordRunFinished(run, outcome) {
  if (!run || run._historyRecorded) return;
  run._historyRecorded = true;
  const profile = loadProfile();
  const st = ensureTapeStat(profile, run.modeId);

  st.maxRoundReached = Math.max(st.maxRoundReached || 0, run.round || 1);
  if ((run.peakCombatLumens || 0) > st.bestLumens) st.bestLumens = run.peakCombatLumens || 0;
  profile.records.totalRuns = (profile.records.totalRuns || 0) + 1;

  const breakdown = run.lastCombat?.breakdown || [];
  const mvpRow = [...breakdown].sort((a, b) => (b.totalDamage || 0) - (a.totalDamage || 0))[0] || null;
  const deckSnapshot = (run.deck || []).filter(Boolean).map((c) => ({ cardId: c.cardId, rank: c.rank || 1 }));
  const headsSnapshot = (run.deckHeads || []).filter(Boolean).map((h) => ({ headId: h.headId, rank: h.rank || 1 }));

  profile.runHistory.unshift({
    id: `run_${Date.now().toString(36)}`,
    date: Date.now(),
    modeId: run.modeId,
    modeName: run.modeName,
    sets: [...(run.enabledSets || [])],
    outcome,
    roundReached: run.round || 1,
    maxRounds: run.maxRounds || 9,
    endlessMode: !!run.endlessMode,
    peakLumens: Math.round(run.peakCombatLumens || run.lastCombat?.lumens || 0),
    totalLumens: Math.round(run.totalRunLumens || run.lastCombat?.lumens || 0),
    totalMerges: run.totalMerges || 0,
    livesLeft: run.lives || 0,
    maxLives: run.maxLives || 4,
    mvpCardId: mvpRow?.cardId || deckSnapshot[0]?.cardId || null,
    mvpCardName: mvpRow?.name || null,
    deckSnapshot,
    headsSnapshot,
  });
  if (profile.runHistory.length > MAX_HISTORY) profile.runHistory = profile.runHistory.slice(0, MAX_HISTORY);

  evaluateMilestonesAndUnlocks(profile, run);
  saveProfile(profile);
}

export function getCollectionSummary() {
  const profile = loadProfile();
  const discoveredCardCount = Object.keys(profile.discoveredCards).filter((id) => CARDS.some((c) => c.id === id)).length;
  const discoveredHeadCount = Object.keys(profile.discoveredHeads).filter((id) => OPTICAL_HEADS.some((h) => h.id === id)).length;
  const discoveredModCount = Object.keys(profile.discoveredMods).filter((id) => CARD_MODS.some((m) => m.id === id)).length;
  const discoveredHwCount = Object.keys(profile.discoveredHardware).filter((id) => HARDWARE_DEFS.some((h) => h.id === id)).length;
  const totalItems = CARDS.length + OPTICAL_HEADS.length + CARD_MODS.length + HARDWARE_DEFS.length;
  const pct = Math.round(((discoveredCardCount + discoveredHeadCount + discoveredModCount + discoveredHwCount) / Math.max(1, totalItems)) * 100);
  return {
    discoveredCardCount, totalCards: CARDS.length,
    discoveredHeadCount, totalHeads: OPTICAL_HEADS.length,
    discoveredModCount, totalMods: CARD_MODS.length,
    discoveredHwCount, totalHardware: HARDWARE_DEFS.length,
    completedTapes: profile.completedModes.length, totalTapes: TAPE_MODES.length,
    unlockedSetsCount: profile.unlockedSets.length,
    pct,
  };
}

export function getTutorialState() {
  return loadProfile().tutorial;
}

export function isCoreTutorialDone() {
  return Boolean(loadProfile().tutorial?.coreDone);
}

export function markCoreTutorialDone() {
  const profile = loadProfile();
  if (!profile.tutorial.coreDone) {
    profile.tutorial.coreDone = true;
    saveProfile(profile);
  }
}

export function isTutorialStepSeen(key) {
  if (!key) return true;
  if (key === 'core' || key === 'coreDone') return isCoreTutorialDone();
  return Boolean(loadProfile().tutorial?.seen?.[key]);
}

export function markTutorialStepSeen(key) {
  if (!key) return;
  const profile = loadProfile();
  if (key === 'core' || key === 'coreDone') {
    profile.tutorial.coreDone = true;
  } else {
    profile.tutorial.seen[key] = true;
  }
  saveProfile(profile);
}

export function resetTutorialState() {
  const profile = loadProfile();
  profile.tutorial = createDefaultTutorialState();
  saveProfile(profile);
  return profile.tutorial;
}
