import { TAPE_MODES } from '../data/tapes.js';
import { CARDS } from '../data/cards.js';
import { OPTICAL_HEADS } from '../data/heads.js';

const LEGACY_PROGRESS_KEY = 'prism_tape_progress_v1';
const PROFILE_KEY = 'prism_tape_profile_v2';
const MAX_HISTORY = 25;

export const TAPE_ACHIEVEMENTS = [
  { id: 'clear', label: 'COMPLETADA', desc: 'Supera la Pista 09 de esta cinta.' },
  { id: 'flawless', label: 'SIN DANO', desc: 'Completa la Pista 09 sin perder ninguna vida.' },
  { id: 'boss_prism', label: 'PRISMA 3/3', desc: 'Alcanza 3/3 hitos contra un Jefe en esta cinta.' },
  { id: 'endless_12', label: 'INFINITO 12+', desc: 'Supera la Pista 12 en Modo Infinito.' },
];

export const GLOBAL_ACHIEVEMENTS = [
  { id: 'first_clear', label: 'PRIMERA MAESTRA', desc: 'Completa tu primera cinta (Pista 09).' },
  { id: 'all_sets_clear', label: 'ARQUITECTO OPTICO', desc: 'Completa las 6 cintas de sets dedicados.' },
  { id: 'master_all', label: 'COLECCION COMPLETA', desc: 'Completa las 7 cintas del selector.' },
  { id: 'lumens_500k', label: 'SUPERNOVA 500K', desc: 'Emite 500,000+ Lumens en un solo combate.' },
  { id: 'lumens_2m', label: 'HIPERPRISMA 2M', desc: 'Emite 2,000,000+ Lumens en un solo combate.' },
  { id: 'cards_half', label: 'ARCHIVISTA 50%', desc: 'Descubre al menos 24 cartas distintas.' },
  { id: 'cards_all', label: 'ARCHIVO MAESTRO', desc: 'Descubre las 48 cartas del juego.' },
  { id: 'heads_10', label: 'INGENIERO OPTICO', desc: 'Descubre al menos 10 cabezales opticos.' },
  { id: 'head_mk3', label: 'CABEZAL MK.III', desc: 'Fusiona un cabezal optico hasta nivel MK.III.' },
  { id: 'endless_15', label: 'SENAL ETERNA', desc: 'Alcanza la Pista 15 en Modo Infinito.' },
];

function createEmptyTapeStat() {
  return {
    completed: false,
    clears: 0,
    bestLumens: 0,
    maxRoundReached: 0,
    bestEndlessRound: 0,
    flawlessClears: 0,
    bossPrismClears: 0,
    achievements: [],
  };
}

function createEmptyProfile() {
  return {
    version: 2,
    completedModes: [],
    tapeStats: {},
    discoveredCards: {},
    discoveredHeads: {},
    globalAchievements: [],
    records: {
      bestSingleCombatLumens: { value: 0, modeId: null, round: 0, date: null },
      bestRunTotalLumens: { value: 0, modeId: null, round: 0, date: null },
      highestRound: { value: 0, modeId: null, date: null },
      totalRuns: 0,
      totalVictories: 0,
      totalCombatsWon: 0,
      totalMerges: 0,
      totalHeadMerges: 0,
      totalLumensLifetime: 0,
    },
    runHistory: [],
  };
}

function normalizeProfile(raw) {
  const base = createEmptyProfile();
  if (!raw || typeof raw !== 'object') return base;

  const p = {
    ...base,
    ...raw,
    completedModes: Array.isArray(raw.completedModes) ? [...new Set(raw.completedModes)] : [],
    tapeStats: raw.tapeStats && typeof raw.tapeStats === 'object' ? { ...raw.tapeStats } : {},
    discoveredCards: raw.discoveredCards && typeof raw.discoveredCards === 'object' ? { ...raw.discoveredCards } : {},
    discoveredHeads: raw.discoveredHeads && typeof raw.discoveredHeads === 'object' ? { ...raw.discoveredHeads } : {},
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
  if (!arr.includes(id)) {
    arr.push(id);
    return true;
  }
  return false;
}

function evaluateGlobalAchievements(profile) {
  const ga = profile.globalAchievements;
  const completed = profile.completedModes;
  if (completed.length >= 1) addUnique(ga, 'first_clear');

  const sixDedicated = ['tape_relay', 'tape_gain', 'tape_loop', 'tape_sync', 'tape_scrap', 'tape_dub'];
  if (sixDedicated.every((id) => completed.includes(id))) addUnique(ga, 'all_sets_clear');
  if (TAPE_MODES.every((m) => completed.includes(m.id))) addUnique(ga, 'master_all');

  if ((profile.records.bestSingleCombatLumens?.value || 0) >= 500000) addUnique(ga, 'lumens_500k');
  if ((profile.records.bestSingleCombatLumens?.value || 0) >= 2000000) addUnique(ga, 'lumens_2m');

  const cardCount = Object.keys(profile.discoveredCards).length;
  if (cardCount >= 24) addUnique(ga, 'cards_half');
  if (cardCount >= CARDS.length) addUnique(ga, 'cards_all');

  const headCount = Object.keys(profile.discoveredHeads).length;
  if (headCount >= 10) addUnique(ga, 'heads_10');
  if (Object.values(profile.discoveredHeads).some((h) => (h?.maxRank || 1) >= 3)) addUnique(ga, 'head_mk3');

  if ((profile.records.highestRound?.value || 0) >= 15) addUnique(ga, 'endless_15');
}

export function getTapeStat(modeId) {
  const profile = loadProfile();
  return { ...createEmptyTapeStat(), ...(profile.tapeStats[modeId] || {}) };
}

export function discoverCard(cardId, rank = 1, damage = 0) {
  if (!cardId) return;
  const profile = loadProfile();
  const cur = profile.discoveredCards[cardId] || { count: 0, maxRank: 1, bestDamage: 0, firstSeenAt: Date.now() };
  cur.count = (cur.count || 0) + 1;
  cur.maxRank = Math.max(cur.maxRank || 1, rank || 1);
  cur.bestDamage = Math.max(cur.bestDamage || 0, Math.round(damage || 0));
  profile.discoveredCards[cardId] = cur;
  evaluateGlobalAchievements(profile);
  saveProfile(profile);
}

export function recordCardCombatDamage(cardId, rank, damage) {
  if (!cardId) return;
  const profile = loadProfile();
  const cur = profile.discoveredCards[cardId] || { count: 1, maxRank: rank || 1, bestDamage: 0, firstSeenAt: Date.now() };
  cur.maxRank = Math.max(cur.maxRank || 1, rank || 1);
  cur.bestDamage = Math.max(cur.bestDamage || 0, Math.round(damage || 0));
  profile.discoveredCards[cardId] = cur;
  saveProfile(profile);
}

export function discoverHead(headId, rank = 1) {
  if (!headId) return;
  const profile = loadProfile();
  const cur = profile.discoveredHeads[headId] || { count: 0, maxRank: 1, firstSeenAt: Date.now() };
  cur.count = (cur.count || 0) + 1;
  cur.maxRank = Math.max(cur.maxRank || 1, rank || 1);
  profile.discoveredHeads[headId] = cur;
  evaluateGlobalAchievements(profile);
  saveProfile(profile);
}

export function recordMergeInProfile(kind = 'card') {
  const profile = loadProfile();
  if (kind === 'head') profile.records.totalHeadMerges = (profile.records.totalHeadMerges || 0) + 1;
  else profile.records.totalMerges = (profile.records.totalMerges || 0) + 1;
  saveProfile(profile);
}

export function recordCombatProgress(run, { passed, lumens, reachedTiers, isBoss, breakdown = [] }) {
  if (!run) return;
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

  profile.records.totalLumensLifetime = (profile.records.totalLumensLifetime || 0) + Math.max(0, Math.round(lumens || 0));
  if (passed) profile.records.totalCombatsWon = (profile.records.totalCombatsWon || 0) + 1;

  if (lumens > (profile.records.bestSingleCombatLumens?.value || 0)) {
    profile.records.bestSingleCombatLumens = { value: lumens, modeId: run.modeId, round: run.round, date: now };
  }
  if ((run.totalRunLumens || 0) > (profile.records.bestRunTotalLumens?.value || 0)) {
    profile.records.bestRunTotalLumens = { value: run.totalRunLumens || 0, modeId: run.modeId, round: run.round, date: now };
  }
  if (run.round > (profile.records.highestRound?.value || 0)) {
    profile.records.highestRound = { value: run.round, modeId: run.modeId, date: now };
  }

  for (const row of breakdown) {
    if (!row?.cardId) continue;
    const cur = profile.discoveredCards[row.cardId] || { count: 1, maxRank: row.rank || 1, bestDamage: 0, firstSeenAt: now };
    cur.maxRank = Math.max(cur.maxRank || 1, row.rank || 1);
    cur.bestDamage = Math.max(cur.bestDamage || 0, Math.round(row.totalDamage || 0));
    profile.discoveredCards[row.cardId] = cur;
  }

  for (const h of (run.deckHeads || [])) {
    if (!h?.headId) continue;
    const cur = profile.discoveredHeads[h.headId] || { count: 1, maxRank: h.rank || 1, firstSeenAt: now };
    cur.maxRank = Math.max(cur.maxRank || 1, h.rank || 1);
    profile.discoveredHeads[h.headId] = cur;
  }

  evaluateGlobalAchievements(profile);
  saveProfile(profile);
}

export function recordTapeVictory(run) {
  if (!run) return { wasNew: false, unlockedNext: null };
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
  evaluateGlobalAchievements(profile);
  saveProfile(profile);

  const unlockedNext = TAPE_MODES.find((m) => m.requires === run.modeId) || null;
  return { wasNew, unlockedNext };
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
    outcome, // 'victory' | 'endless_finish' | 'defeat'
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

  evaluateGlobalAchievements(profile);
  saveProfile(profile);
}

export function getCollectionSummary() {
  const profile = loadProfile();
  const discoveredCardCount = Object.keys(profile.discoveredCards).filter((id) => CARDS.some((c) => c.id === id)).length;
  const discoveredHeadCount = Object.keys(profile.discoveredHeads).filter((id) => OPTICAL_HEADS.some((h) => h.id === id)).length;
  const totalItems = CARDS.length + OPTICAL_HEADS.length;
  const pct = Math.round(((discoveredCardCount + discoveredHeadCount) / Math.max(1, totalItems)) * 100);
  return {
    discoveredCardCount,
    totalCards: CARDS.length,
    discoveredHeadCount,
    totalHeads: OPTICAL_HEADS.length,
    completedTapes: profile.completedModes.length,
    totalTapes: TAPE_MODES.length,
    pct,
  };
}
