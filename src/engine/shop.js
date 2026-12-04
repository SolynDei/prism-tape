import {
  CARDS, BASE_CARDS, SET_META, RARITY_META, SET_GUIDES,
  getCardDef, getCardSets, isHybridCard, cardMatchesSet,
  canCrossFuseDefs, synthesizeHybridDef,
} from '../data/cards.js';
import { CARD_MODS, getCardModDef } from '../data/cardMods.js';
import { HARDWARE_DEFS, getHardwareDef } from '../data/hardware.js';
import { OPTICAL_HEADS, getHeadDef, getMaxHeadRank, headRankLabel } from '../data/heads.js';
import { BOSS_DEFS, NORMAL_ANOMALIES, isBossRound, resolveEncounterDef } from '../data/bosses.js';
import { TAPE_MODES, QUOTAS_NORMAL, getTapeMode } from '../data/tapes.js';
import {
  loadProfile, saveProfile, discoverCard, discoverHead, discoverMod, discoverHardware,
  recordMergeInProfile, recordScrapEjectInProfile, recordTapeVictory,
  recordModAppliedInProfile, recordHardwareInstalledInProfile,
  isCardUnlocked, isModUnlocked, isHardwareUnlocked, isFeatureUnlocked,
} from '../state/profileStore.js';

export { TAPE_MODES, QUOTAS_NORMAL, SET_GUIDES };

const SAVE_KEY = 'prism_tape_save_v2';
const SETTINGS_KEY = 'prism_tape_settings_v2';

let _uidCounter = 1;
export function nextUid() { return `tape_${Date.now().toString(36)}_${_uidCounter++}`; }

export function loadProgress() {
  const p = loadProfile();
  return { completedModes: p.completedModes };
}
export function saveProgress(prog) {
  const p = loadProfile();
  p.completedModes = Array.isArray(prog?.completedModes) ? [...new Set(prog.completedModes)] : p.completedModes;
  saveProfile(p);
}
export function isTapeCompleted(modeId) { return loadProfile().completedModes.includes(modeId); }
export function isTapeUnlocked(mode, settings = {}) {
  if (!mode) return false;
  if (settings?.testerMode) return true;
  if (!mode.requires) return true;
  return loadProfile().completedModes.includes(mode.requires);
}
export function markModeCompleted(modeId, run = null) {
  if (run) return recordTapeVictory(run);
  const p = loadProfile();
  const wasNew = !p.completedModes.includes(modeId);
  if (wasNew) { p.completedModes.push(modeId); saveProfile(p); }
  const unlockedNext = TAPE_MODES.find((m) => m.requires === modeId) || null;
  return { wasNew, unlockedNext, newUnlocks: [] };
}

export function assignRoundEncounter(run) {
  if (isBossRound(run.round)) {
    const used = run.usedBossIds || [];
    let avail = BOSS_DEFS.filter((b) => !used.includes(b.id));
    if (!avail.length) {
      avail = [...BOSS_DEFS];
      run.usedBossIds = [];
    }
    const picked = avail[Math.floor(Math.random() * avail.length)];
    run.usedBossIds = [...(run.usedBossIds || []), picked.id];
    run.roundEncounter = { ...picked, isBoss: true };
  } else {
    const usedAnom = run.usedAnomIds || [];
    let avail = NORMAL_ANOMALIES.filter((a) => !usedAnom.includes(a.id));
    if (!avail.length) {
      avail = [...NORMAL_ANOMALIES];
      run.usedAnomIds = [];
    }
    const picked = avail[Math.floor(Math.random() * avail.length)];
    run.usedAnomIds = [...(run.usedAnomIds || []), picked.id];
    run.roundEncounter = { ...picked, isBoss: false };
  }
  return run.roundEncounter;
}

export function createInitialRun({ modeId = 'tape_standard', enabledSets = null, settings = {} } = {}) {
  const mode = getTapeMode(modeId);
  const rm = mode.runMods || {};
  const rawSets = Array.isArray(enabledSets) && enabledSets.length > 0 ? enabledSets : mode.defaultSets;
  const validSets = rawSets.filter((s) => s !== 'general' && SET_META[s]).slice(0, mode.maxSets || 2);
  const finalSets = validSets.length > 0 ? validSets : [...mode.defaultSets];
  const run = {
    version: 2, modeId: mode.id, modeName: mode.name, enabledSets: finalSets, scene: 'planning',
    runMods: { ...rm },
    round: 1, maxRounds: mode.maxRounds, endlessMode: false, victoryClaimed: false,
    lives: mode.lives, maxLives: mode.lives, enemiesDefeated: 0,
    shopEvery: mode.shopEvery, credits: rm.startCredits ?? 8, freeRerolls: 0,
    baseRerollCost: 2, shopRerollsUsed: 0, rerollCost: rm.freeFirstReroll ? 0 : 2, vipShop: Boolean(rm.alwaysVip),
    permGain: 0, permBandwidth: 0, totalMerges: 0,
    peakCombatLumens: 0, totalRunLumens: 0,
    deck: Array(6).fill(null), bench: Array(8).fill(null),
    deckHeads: Array(6).fill(null), headBench: Array(6).fill(null),
    hardware: [], maxHardwareSlots: rm.maxHardwareSlots || 3,
    modBench: Array(4).fill(null),
    shop: [], headShop: [], modShop: null, hardwareShop: null,
    usedBossIds: [], usedAnomIds: [], roundEncounter: null,
    runStartFeatures: {
      heads: isFeatureUnlocked('heads', settings),
      mods: isFeatureUnlocked('mods', settings),
      hardware: isFeatureUnlocked('hardware', settings),
      hybrids: isFeatureUnlocked('hybrids', settings),
    },
    status: 'playing', lastCombat: null, pendingRewards: [], rewardPicked: false, pendingShopAfterReward: false,
    unlockedNextTape: null, newUnlocks: [],
  };

  // Aplicar bonos iniciales de la Cinta seleccionada (respetando desbloqueos progresivos)
  if (rm.startRandomHeads > 0 && isFeatureUnlocked('heads', settings)) {
    const targetRarity = rm.startHeadRarity || 2;
    const pool = OPTICAL_HEADS.filter((h) => h.rarity === targetRarity);
    for (let i = 0; i < rm.startRandomHeads && i < run.headBench.length; i++) {
      const picked = pool[Math.floor(Math.random() * pool.length)] || OPTICAL_HEADS[0];
      run.headBench[i] = createHeadInstance(picked.id, 1);
      discoverHead(picked.id, 1);
    }
  }
  if (rm.startRandomHardware > 0 && isFeatureUnlocked('hardware', settings)) {
    const pool = HARDWARE_DEFS.filter((h) => isHardwareUnlocked(h.id, settings));
    if (pool.length) {
      const hw = pool[Math.floor(Math.random() * pool.length)];
      run.hardware.push(hw.id);
      discoverHardware(hw.id);
    }
  }
  if (rm.startRandomMod && isFeatureUnlocked('mods', settings)) {
    const pool = CARD_MODS.filter((m) => isModUnlocked(m.id, settings));
    if (pool.length) {
      const mod = pool[Math.floor(Math.random() * pool.length)];
      run.modBench[0] = { uid: nextUid(), modId: mod.id };
      discoverMod(mod.id);
    }
  }

  assignRoundEncounter(run);
  return run;
}

export function getRarityWeights(round, vip = false, singleSetMode = false) {
  let w;
  if (round <= 2) w = singleSetMode ? { 1: 72, 2: 28, 3: 0, 4: 0 } : { 1: 86, 2: 14, 3: 0, 4: 0 };
  else if (round <= 4) w = { 1: 62, 2: 32, 3: 6, 4: 0 };
  else if (round <= 6) w = { 1: 42, 2: 38, 3: 17, 4: 3 };
  else if (round <= 8) w = { 1: 24, 2: 38, 3: 29, 4: 9 };
  else w = { 1: 16, 2: 30, 3: 38, 4: 16 };

  if (vip) {
    w = {
      1: Math.max(8, Math.floor(w[1] * 0.55)),
      2: w[2],
      3: Math.max(16, Math.round(w[3] * 1.6)),
      4: Math.max(8, Math.round(w[4] * 1.75)),
    };
  }
  return w;
}

export function getAllowedPool(run, { includeGeneral = true, setOverride = null, rarity = null, minRarity = 1, maxRarity = 4, includeCraftOnly = false, settings = {} } = {}) {
  return CARDS.filter((c) => {
    if (c.craftOnly && !includeCraftOnly) return false;
    if (!isCardUnlocked(c.id, settings)) return false;
    const cr = c.rarity || c.tier || 1;
    if (rarity !== null && cr !== rarity) return false;
    if (cr < minRarity || cr > maxRarity) return false;
    if (setOverride) return cardMatchesSet(c, setOverride);
    const sets = getCardSets(c);
    if (sets.length === 1 && sets[0] === 'general') return includeGeneral;
    const nonGen = sets.filter((s) => s !== 'general');
    if (isHybridCard(c) && !c.allowPartialSet) {
      return nonGen.every((s) => run.enabledSets.includes(s));
    }
    return nonGen.some((s) => run.enabledSets.includes(s));
  });
}

export function pickCardByRarityOdds(run, { includeGeneral = true, setOverride = null, vip = false, settings = {} } = {}) {
  const weights = getRarityWeights(run.round, vip || Boolean(run.runMods?.alwaysVip), (run.enabledSets?.length || 1) === 1);
  const pool = getAllowedPool(run, { includeGeneral, setOverride, settings });
  if (!pool.length) return BASE_CARDS[0];
  const availRarities = [1, 2, 3, 4].filter((r) => weights[r] > 0 && pool.some((c) => c.rarity === r));
  if (!availRarities.length) return pool[Math.floor(Math.random() * pool.length)];
  const totalW = availRarities.reduce((acc, r) => acc + weights[r], 0);
  let roll = Math.random() * totalW, chosen = availRarities[availRarities.length - 1];
  for (const r of availRarities) { roll -= weights[r]; if (roll <= 0) { chosen = r; break; } }
  const bucket = pool.filter((c) => c.rarity === chosen);
  return bucket[Math.floor(Math.random() * bucket.length)];
}

export function pickCardOfExactRarity(run, rarity, { includeGeneral = true, setOverride = null, settings = {} } = {}) {
  let pool = getAllowedPool(run, { includeGeneral, setOverride, rarity, settings });
  if (!pool.length) pool = getAllowedPool(run, { includeGeneral: true, rarity, settings });
  if (!pool.length) pool = getAllowedPool(run, { includeGeneral: true, maxRarity: rarity, settings });
  if (!pool.length) pool = getAllowedPool(run, { includeGeneral: true, settings });
  return pool[Math.floor(Math.random() * pool.length)] || BASE_CARDS[0];
}

export function getRoundMilestones(run) {
  let base;
  if (run.round <= QUOTAS_NORMAL.length) {
    base = QUOTAS_NORMAL[Math.max(0, run.round - 1)];
  } else {
    const lastBase = QUOTAS_NORMAL[QUOTAS_NORMAL.length - 1];
    const extraRounds = run.round - QUOTAS_NORMAL.length;
    base = Math.round(lastBase * Math.pow(2.25, extraRounds));
  }
  const scaled = Math.round(base * (run.runMods?.quotaMult || 1));
  return [
    { tier: 1, value: scaled, bonusCr: 0, bonusReroll: 0 },
    { tier: 2, value: Math.round(scaled * 1.5), bonusCr: 2, bonusReroll: 0 },
    { tier: 3, value: Math.round(scaled * 2.2), bonusCr: 5, bonusReroll: 1 },
  ];
}
export function getRoundQuota(run) { return getRoundMilestones(run)[0].value; }
export function getMaxRank() { return 4; }

export function rollHeadShop(run, settings = {}) {
  if (!isFeatureUnlocked('heads', settings)) {
    run.headShop = [];
    return;
  }
  const pool = [...OPTICAL_HEADS];
  const picks = [];
  while (picks.length < 2 && pool.length > 0) {
    const weights = pool.map((h) => {
      if (run.round <= 3) return h.rarity === 2 ? 7 : h.rarity === 3 ? 2.5 : 0.7;
      if (run.round <= 6) return h.rarity === 2 ? 5 : h.rarity === 3 ? 3.5 : 1.5;
      return h.rarity === 2 ? 3 : h.rarity === 3 ? 4 : 3.2;
    });
    const total = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * total, chosenIdx = pool.length - 1;
    for (let i = 0; i < pool.length; i++) { r -= weights[i]; if (r <= 0) { chosenIdx = i; break; } }
    const h = pool.splice(chosenIdx, 1)[0];
    picks.push({ headId: h.id, cost: h.cost, sold: false });
  }
  run.headShop = picks;
}

export function rollWorkshopExtras(run, settings = {}) {
  if (isFeatureUnlocked('mods', settings)) {
    const availMods = CARD_MODS.filter((m) => isModUnlocked(m.id, settings));
    if (availMods.length) {
      const m = availMods[Math.floor(Math.random() * availMods.length)];
      run.modShop = { modId: m.id, cost: m.cost, sold: false };
    } else {
      run.modShop = null;
    }
  } else {
    run.modShop = null;
  }

  if (isFeatureUnlocked('hardware', settings)) {
    const ownedHw = new Set(run.hardware || []);
    const availHw = HARDWARE_DEFS.filter((h) => !ownedHw.has(h.id) && isHardwareUnlocked(h.id, settings));
    if (availHw.length) {
      const hw = availHw[Math.floor(Math.random() * availHw.length)];
      run.hardwareShop = { hwId: hw.id, cost: hw.cost, sold: false };
    } else {
      run.hardwareShop = null;
    }
  } else {
    run.hardwareShop = null;
  }
}

export function resetShopVisitPricing(run) {
  if (!run) return;
  run.baseRerollCost = 2;
  run.shopRerollsUsed = 0;
  run.rerollCost = run.runMods?.freeFirstReroll ? 0 : run.baseRerollCost;
}

export function rollShop(run, free = false, settings = {}) {
  if (free) {
    resetShopVisitPricing(run);
  } else {
    if (run.rerollCost === 0) {
      run.rerollCost = run.baseRerollCost || 2;
    } else if (run.freeRerolls > 0) {
      run.freeRerolls -= 1;
    } else if (run.credits >= run.rerollCost) {
      run.credits -= run.rerollCost;
      run.shopRerollsUsed = (run.shopRerollsUsed || 0) + 1;
      run.rerollCost = (run.baseRerollCost || 2) + run.shopRerollsUsed;
    } else {
      return false;
    }
  }
  const vip = Boolean(run.vipShop || run.runMods?.alwaysVip);
  run.shop = Array.from({ length: 3 }, () => {
    const def = pickCardByRarityOdds(run, { includeGeneral: true, vip, settings });
    return { cardId: def.id, cost: def.cost, sold: false };
  });
  rollHeadShop(run, settings);
  rollWorkshopExtras(run, settings);
  return true;
}

export function normalizeCardInstance(raw) {
  if (!raw || !raw.cardId) return null;
  const def = getCardDef(raw.cardId);
  if (!def) return null;
  const bs = raw.bonusStats || {};
  return {
    ...raw,
    uid: raw.uid || nextUid(),
    cardId: raw.cardId,
    hybridParts: def.hybridParts ? [...def.hybridParts] : null,
    rarity: isHybridCard(def) ? 0 : (raw.rarity || def.rarity || 1),
    rank: raw.rank || 1,
    justMerged: Boolean(raw.justMerged),
    mods: Array.isArray(raw.mods) ? [...new Set(raw.mods.filter((id) => !!getCardModDef(id)))] : [],
    bonusStats: {
      base: Number(bs.base || 0),
      hits: Number(bs.hits || 0),
      mult: Number(bs.mult || 0),
    },
  };
}

export function createCardInstance(cardId, rank = 1, { mods = [], bonusStats = null } = {}) {
  const def = getCardDef(cardId);
  return {
    uid: nextUid(),
    cardId,
    hybridParts: def?.hybridParts ? [...def.hybridParts] : null,
    rarity: def ? (isHybridCard(def) ? 0 : (def.rarity || 1)) : 1,
    rank,
    justMerged: false,
    mods: Array.isArray(mods) ? [...new Set(mods.filter((id) => !!getCardModDef(id)))] : [],
    bonusStats: {
      base: Number(bonusStats?.base || 0),
      hits: Number(bonusStats?.hits || 0),
      mult: Number(bonusStats?.mult || 0),
    },
  };
}

export function applyModToCard(card, modId) {
  if (!card || !getCardModDef(modId)) return false;
  if (!Array.isArray(card.mods)) card.mods = [];
  if (card.mods.includes(modId)) return false;
  card.mods.push(modId);
  return true;
}

export function addCardBonusStats(card, { base = 0, hits = 0, mult = 0 } = {}) {
  if (!card) return false;
  if (!card.bonusStats) card.bonusStats = { base: 0, hits: 0, mult: 0 };
  card.bonusStats.base += base;
  card.bonusStats.hits += hits;
  card.bonusStats.mult += mult;
  return true;
}

export function createHeadInstance(headId, rank = 1) {
  return { uid: nextUid(), headId, rank, justMerged: false };
}
function findEmptyBenchIndex(run) { return run.bench.findIndex((s) => s === null); }
function findEmptyHeadBenchIndex(run) { return (run.headBench || []).findIndex((s) => s === null); }
function findEmptyModBenchIndex(run) { return (run.modBench || []).findIndex((s) => s === null); }

function queueUnlocks(run, unlocks) {
  if (!run || !Array.isArray(unlocks) || !unlocks.length) return;
  if (!Array.isArray(run.newUnlocks)) run.newUnlocks = [];
  for (const u of unlocks) {
    if (!run.newUnlocks.some((x) => x.kind === u.kind && x.id === u.id)) run.newUnlocks.push(u);
  }
}

export function canMergeHeads(srcHead, dstHead) {
  if (!srcHead || !dstHead || srcHead.uid === dstHead.uid) return false;
  const r1 = srcHead.rank || 1, r2 = dstHead.rank || 1;
  return srcHead.headId === dstHead.headId && r1 === r2 && r1 < getMaxHeadRank();
}

export function mergeDraggedHeads(run, srcLoc, dstLoc, logs = []) {
  const srcHead = run[srcLoc.zone]?.[srcLoc.index];
  const dstHead = run[dstLoc.zone]?.[dstLoc.index];
  if (!canMergeHeads(srcHead, dstHead)) return false;
  const def = getHeadDef(dstHead.headId);
  run[srcLoc.zone][srcLoc.index] = null;
  dstHead.rank = (dstHead.rank || 1) + 1;
  dstHead.justMerged = true;
  run.totalMerges += 1;
  discoverHead(dstHead.headId, dstHead.rank);
  queueUnlocks(run, recordMergeInProfile('head', run));
  logs.push(`[FUSION CABEZAL] ${def?.name || 'Cabezal'} ascendio a ${headRankLabel(dstHead.rank)}`);
  return true;
}

export function buyHeadItem(run, shopIndex, logs = []) {
  const offer = (run.headShop || [])[shopIndex];
  if (!offer || offer.sold) return { ok: false, reason: 'Cabezal agotado' };
  if (run.credits < offer.cost) return { ok: false, reason: 'Creditos insuficientes' };
  const emptyIdx = findEmptyHeadBenchIndex(run);
  if (emptyIdx === -1) return { ok: false, reason: 'Almacen de cabezales lleno (fusiona, instala o vende uno)' };
  const def = getHeadDef(offer.headId);
  run.credits -= offer.cost;
  offer.sold = true;
  run.headBench[emptyIdx] = createHeadInstance(offer.headId, 1);
  discoverHead(offer.headId, 1);
  logs.push(`[CABEZAL] ${def.name} MK.I comprado por ${offer.cost} CR`);
  return { ok: true };
}

export function buyModItem(run, logs = []) {
  const offer = run.modShop;
  if (!offer || offer.sold) return { ok: false, reason: 'Grabado agotado' };
  if (run.credits < offer.cost) return { ok: false, reason: 'Creditos insuficientes' };
  if (!Array.isArray(run.modBench)) run.modBench = Array(4).fill(null);
  const emptyIdx = findEmptyModBenchIndex(run);
  if (emptyIdx === -1) return { ok: false, reason: 'Bandeja de Grabados llena (arrastra uno sobre una cinta)' };
  const def = getCardModDef(offer.modId);
  run.credits -= offer.cost;
  offer.sold = true;
  run.modBench[emptyIdx] = { uid: nextUid(), modId: offer.modId };
  discoverMod(offer.modId);
  logs.push(`[GRABADO] ${def.name} comprado por ${offer.cost} CR (arrastra sobre una cinta)`);
  return { ok: true };
}

export function applyModConsumableToCard(run, modBenchIdx, targetLoc, logs = []) {
  const item = run.modBench?.[modBenchIdx];
  const targetCard = run[targetLoc.zone]?.[targetLoc.index];
  if (!item || !targetCard) return false;
  const targetDef = getCardDef(targetCard.cardId);
  if (!targetDef || targetDef.tags?.includes('PATCH')) return false;
  const modDef = getCardModDef(item.modId);
  if (!modDef) return false;
  if (!applyModToCard(targetCard, item.modId)) {
    logs.push(`[GRABADO] ${targetDef.name} ya tiene ${modDef.name}.`);
    return false;
  }
  run.modBench[modBenchIdx] = null;
  targetCard.justMerged = true;
  recordModAppliedInProfile(item.modId);
  logs.push(`[GRABADO] ${modDef.name} aplicado a ${targetDef.name}!`);
  return true;
}

export function buyHardwareItem(run, logs = []) {
  const offer = run.hardwareShop;
  if (!offer || offer.sold) return { ok: false, reason: 'Hardware agotado' };
  if (run.credits < offer.cost) return { ok: false, reason: 'Creditos insuficientes' };
  if (!Array.isArray(run.hardware)) run.hardware = [];
  const maxHw = run.maxHardwareSlots || 3;
  if (run.hardware.length >= maxHw) return { ok: false, reason: `Slots de Hardware llenos (${maxHw}/${maxHw}) — haz clic en uno para venderlo` };
  if (run.hardware.includes(offer.hwId)) return { ok: false, reason: 'Ya tienes este Hardware instalado' };
  const def = getHardwareDef(offer.hwId);
  run.credits -= offer.cost;
  offer.sold = true;
  run.hardware.push(offer.hwId);
  discoverHardware(offer.hwId);
  recordHardwareInstalledInProfile(offer.hwId);
  logs.push(`[HARDWARE] ${def.name} instalado por ${offer.cost} CR`);
  return { ok: true };
}

export function ejectHardware(run, hwIdx, logs = []) {
  if (!Array.isArray(run.hardware) || !run.hardware[hwIdx]) return false;
  const hwId = run.hardware.splice(hwIdx, 1)[0];
  const def = getHardwareDef(hwId);
  const refund = Math.max(3, Math.floor((def?.cost || 10) * 0.4));
  run.credits += refund;
  logs.push(`[EJECT HARDWARE] ${def?.name || 'Hardware'} vendido -> +${refund} CR`);
  return true;
}

export function ejectHead(run, zone, index, logs = []) {
  const arr = run[zone];
  if (!arr || !arr[index]) return false;
  const inst = arr[index];
  const def = getHeadDef(inst.headId);
  const rank = inst.rank || 1;
  arr[index] = null;
  const refund = Math.max(3, Math.floor((def?.cost || 8) * rank * 0.4));
  run.credits += refund;
  logs.push(`[EJECT CABEZAL] ${def?.name || 'Cabezal'} ${headRankLabel(rank)} vendido -> +${refund} CR`);
  return true;
}

export function canMergeCards(srcCard, dstCard) {
  if (!srcCard || !dstCard || srcCard.uid === dstCard.uid) return false;
  const def = getCardDef(srcCard.cardId);
  if (!def || def.tags.includes('PATCH')) return false;
  if (srcCard.cardId !== dstCard.cardId) return false;
  if (srcCard.rank !== dstCard.rank || srcCard.rank >= getMaxRank()) return false;
  if (isHybridCard(def)) return true;
  return (srcCard.rarity || def.rarity) === (dstCard.rarity || getCardDef(dstCard.cardId)?.rarity);
}

// Regla estricta de Fusion Cruzada Hibrida:
// Solo dos cartas normales en rango MK.I (NO hibridas, NO parches, NO Mirror Dub) de sets distintos
// se fusionan dinamicamente combinando sus 2 efectos en una "Hibrida" MK.I.
// Una Hibrida nunca puede cruzarse con otra carta distinta (maximo 2 efectos); solo sube a MK.II+
// con otra copia exacta de la misma Hibrida al mismo MK o usando Parches.
export function getHybridRecipeTarget(srcCard, dstCard, settings = {}) {
  if (!isFeatureUnlocked('hybrids', settings)) return null;
  if (!srcCard || !dstCard || srcCard.uid === dstCard.uid) return null;
  if ((srcCard.rank || 1) !== 1 || (dstCard.rank || 1) !== 1) return null;
  const srcDef = getCardDef(srcCard.cardId), dstDef = getCardDef(dstCard.cardId);
  if (!canCrossFuseDefs(srcDef, dstDef)) return null;
  return synthesizeHybridDef(srcDef, dstDef);
}

export function canCrossFuseCards(srcCard, dstCard, settings = {}) {
  return getHybridRecipeTarget(srcCard, dstCard, settings) !== null;
}

export function canApplyPatch(patchCard, targetCard) {
  if (!patchCard || !targetCard || patchCard.uid === targetCard.uid) return false;
  const patchDef = getCardDef(patchCard.cardId), targetDef = getCardDef(targetCard.cardId);
  if (!patchDef?.tags.includes('PATCH') || targetDef?.tags.includes('PATCH') || targetCard.rank >= getMaxRank()) return false;
  return typeof patchDef.params?.targetRank === 'number' ? targetCard.rank === patchDef.params.targetRank : false;
}

export function applyMergeEffects(run, card, logs = []) {
  run.totalMerges += 1; card.justMerged = true;
  queueUnlocks(run, recordMergeInProfile('card', run));
  const def = getCardDef(card.cardId);
  if (!def) return;
  if (typeof def.onMerge === 'function') {
    def.onMerge(run, card, {
      def,
      getCardDef,
      log: (m) => logs.push(m),
      spawnOnBench: (spawnId, spawnRank = 1) => {
        const emptyIdx = findEmptyBenchIndex(run);
        if (emptyIdx === -1) return false;
        run.bench[emptyIdx] = createCardInstance(spawnId, spawnRank);
        queueUnlocks(run, discoverCard(spawnId, spawnRank));
        return true;
      },
    });
  }
  for (const hwId of (run.hardware || [])) {
    const hw = getHardwareDef(hwId);
    if (hw && typeof hw.onAnyCardMerge === 'function') hw.onAnyCardMerge(run, card, { log: (m) => logs.push(m) });
  }
  queueUnlocks(run, discoverCard(card.cardId, card.rank));
}

export function mergeDraggedCards(run, srcLoc, dstLoc, logs = []) {
  const srcCard = run[srcLoc.zone][srcLoc.index], dstCard = run[dstLoc.zone][dstLoc.index];
  if (!canMergeCards(srcCard, dstCard)) return false;
  const def = getCardDef(dstCard.cardId);
  const mergedMods = [...new Set([...(dstCard.mods || []), ...(srcCard.mods || [])])];
  const srcB = srcCard.bonusStats || { base: 0, hits: 0, mult: 0 };
  const dstB = dstCard.bonusStats || { base: 0, hits: 0, mult: 0 };
  dstCard.mods = mergedMods;
  dstCard.bonusStats = {
    base: (dstB.base || 0) + (srcB.base || 0),
    hits: (dstB.hits || 0) + (srcB.hits || 0),
    mult: (dstB.mult || 0) + (srcB.mult || 0),
  };
  run[srcLoc.zone][srcLoc.index] = null; dstCard.rank += 1;
  const rarLabel = isHybridCard(def) ? 'HIBRIDA' : `${RARITY_META[dstCard.rarity]?.stars || 1}*`;
  logs.push(`[FUSION] ${def.name} (${rarLabel}) ascendio a MK.${dstCard.rank}`);
  applyMergeEffects(run, dstCard, logs);
  return true;
}

export function crossFuseDraggedCards(run, srcLoc, dstLoc, logs = [], settings = {}) {
  const srcCard = run[srcLoc.zone][srcLoc.index], dstCard = run[dstLoc.zone][dstLoc.index];
  const hybridDef = getHybridRecipeTarget(srcCard, dstCard, settings);
  if (!hybridDef) return false;

  const mergedMods = [...new Set([...(dstCard.mods || []), ...(srcCard.mods || [])])];
  const srcB = srcCard.bonusStats || { base: 0, hits: 0, mult: 0 };
  const dstB = dstCard.bonusStats || { base: 0, hits: 0, mult: 0 };
  const hybridInst = createCardInstance(hybridDef.id, 1, {
    mods: mergedMods,
    bonusStats: {
      base: (dstB.base || 0) + (srcB.base || 0),
      hits: (dstB.hits || 0) + (srcB.hits || 0),
      mult: (dstB.mult || 0) + (srcB.mult || 0),
    },
  });
  hybridInst.justMerged = true;

  run[srcLoc.zone][srcLoc.index] = null;
  run[dstLoc.zone][dstLoc.index] = hybridInst;
  run.totalMerges += 1;
  queueUnlocks(run, recordMergeInProfile('hybrid', run));
  queueUnlocks(run, discoverCard(hybridDef.id, 1));
  for (const hwId of (run.hardware || [])) {
    const hw = getHardwareDef(hwId);
    if (hw && typeof hw.onAnyCardMerge === 'function') hw.onAnyCardMerge(run, hybridInst, { log: (m) => logs.push(m) });
  }
  logs.push(`[FUSION HIBRIDA] Forjaste ${hybridDef.name} (${hybridDef.subtitle || hybridDef.sets.map((s) => SET_META[s]?.code).join('+')}) MK.I!`);
  return true;
}

export function applyPatchCard(run, patchLoc, targetLoc, logs = []) {
  const patchCard = run[patchLoc.zone][patchLoc.index], targetCard = run[targetLoc.zone][targetLoc.index];
  const patchDef = getCardDef(patchCard?.cardId), targetDef = getCardDef(targetCard?.cardId);
  if (!canApplyPatch(patchCard, targetCard)) {
    if (patchDef?.tags.includes('PATCH') && targetDef) logs.push(`[PARCHE] ${patchDef.name} solo aplica sobre MK.${patchDef.params?.targetRank === 1 ? 'I' : 'II'}.`);
    return false;
  }
  run[patchLoc.zone][patchLoc.index] = null; targetCard.rank += 1;
  logs.push(`[PARCHE] ${targetDef.name} subio a MK.${targetCard.rank} con ${patchDef.name}`);
  applyMergeEffects(run, targetCard, logs);
  return true;
}

export function grantCardToPlayer(run, cardId, logs = [], rank = 1, { trackDiscovery = true, mods = [], bonusStats = null } = {}) {
  const def = getCardDef(cardId);
  if (!def) return false;
  if (trackDiscovery) queueUnlocks(run, discoverCard(cardId, rank));
  const emptyBench = findEmptyBenchIndex(run);
  if (emptyBench !== -1) { run.bench[emptyBench] = createCardInstance(cardId, rank, { mods, bonusStats }); logs.push(`[CARTA] ${def.name} (${isHybridCard(def) ? 'HIBRIDA' : `${def.rarity}*`}) MK.${rank}`); return true; }
  const fallbackCr = Math.max(2, def.cost * rank);
  run.credits += fallbackCr; logs.push(`[BANDEJA LLENA] ${def.name} -> +${fallbackCr} CR`);
  return true;
}

export function grantStarterCard(run, cardId) {
  return grantCardToPlayer(run, cardId, [], 1, { trackDiscovery: true });
}

export function buyShopItem(run, shopIndex, logs = []) {
  const offer = run.shop[shopIndex];
  if (!offer || offer.sold) return { ok: false, reason: 'Oferta agotada' };
  if (run.credits < offer.cost) return { ok: false, reason: 'Creditos insuficientes' };
  if (findEmptyBenchIndex(run) === -1) return { ok: false, reason: 'Bandeja llena (fusiona o vende en EJECT)' };
  run.credits -= offer.cost; offer.sold = true; grantCardToPlayer(run, offer.cardId, logs, 1, { trackDiscovery: true });
  return { ok: true };
}

export function ejectCard(run, zone, index, logs = []) {
  const card = run[zone][index];
  if (!card) return false;
  const def = getCardDef(card.cardId);
  run[zone][index] = null;
  let handled = false;
  if (def && typeof def.onEject === 'function') {
    handled = Boolean(def.onEject(run, card, { def, log: (m) => logs.push(m) }));
    if (def.tags?.includes('SCRAP')) queueUnlocks(run, recordScrapEjectInProfile(run));
  }
  for (const modId of (card.mods || [])) {
    const mDef = getCardModDef(modId);
    if (mDef && typeof mDef.onEject === 'function') mDef.onEject(run, card, { def, log: (m) => logs.push(m) });
  }
  for (const hwId of (run.hardware || [])) {
    const hw = getHardwareDef(hwId);
    if (hw && typeof hw.onEjectAny === 'function') hw.onEjectAny(run, { log: (m) => logs.push(m) });
  }
  if (!handled) {
    const refund = Math.max(1, Math.floor(((def?.cost || 2) * (card.rank || 1)) / 2));
    run.credits += refund;
    logs.push(`[EJECT] ${def?.name || 'Cinta'} vendida -> +${refund} CR`);
  }
  return true;
}

export function spawnSandboxCard(run, cardId, logs = []) {
  return grantCardToPlayer(run, cardId, logs, 1, { trackDiscovery: false });
}

export function generateRewardOptions(run, { excludeShop = false } = {}) {
  const r = run.round, act = r <= 3 ? 1 : r <= 6 ? 2 : 3;
  const ownedCards = [...run.deck.filter(Boolean), ...run.bench.filter(Boolean)].filter((c) => !getCardDef(c.cardId)?.tags.includes('PATCH'));
  const sets = run.enabledSets || ['relay'];
  const focusSet = sets[Math.floor(Math.random() * sets.length)] || 'relay';
  const focusLabel = SET_META[focusSet]?.label || focusSet;

  let cardCandidates = [], shopCandidates = [];
  if (act === 1) {
    const crShop = Math.max(4, Math.round((6 + r * 2) / 2));
    const rrShop = Math.max(1, Math.floor((2 + Math.floor(r / 2)) / 2));
    cardCandidates = [
      { id: 'act1_r2_plus_rand', kind: 'cards', icon: 'reward', badge: '2*', rarityHint: 2, title: 'Carta 2* MK.I + Aleatoria', desc: 'Obtienes 1 carta 2* MK.I de tu set activo y 1 carta aleatoria MK.I.' },
      { id: 'act1_three_rand', kind: 'cards', icon: 'dub', badge: 'LOTE x3', rarityHint: 1, title: 'Lote Inicial x3', desc: 'Obtienes 3 cartas aleatorias MK.I exclusivamente de los sets habilitados.' },
      { id: 'act1_set_focus', kind: 'cards', icon: focusSet, badge: SET_META[focusSet].code, rarityHint: 2, title: `Foco ${focusLabel}`, focusSet, desc: `Obtienes 1 carta MK.I garantizada de ${focusLabel} y 1 carta aleatoria.` },
      { id: 'act1_splice_patch', kind: 'cards', icon: 'patch', badge: '2* PARCHE', rarityHint: 2, title: 'Splice Patch + 2 CR', credits: 2, desc: 'Recibes 1 Splice Patch (2*, sube MK.I a MK.II, incluso Hibridas) y +2 CR.' },
    ];
    shopCandidates = [
      { id: 'shop_credits', kind: 'shop', icon: 'shop', badge: 'TIENDA', credits: crShop, vip: false, title: `Tienda + ${crShop} CR`, desc: `Abre la Tienda y Taller (cintas, Cabezales, Grabados y Hardware) con +${crShop} CR.` },
      { id: 'shop_rerolls', kind: 'shop', icon: 'reroll', badge: 'TIENDA', rerolls: rrShop, credits: 1, vip: false, title: `Tienda + ${rrShop} Reroll`, desc: `Abre la Tienda y Taller con +${rrShop} Reroll gratis y +1 CR.` },
    ];
  } else if (act === 2) {
    const crShop = Math.round((10 + r * 2) / 2);
    const rrShop = Math.max(2, Math.floor((3 + Math.floor(r / 2)) / 2));
    cardCandidates = [
      { id: 'act2_r3_plus_rand', kind: 'cards', icon: focusSet, badge: '3*', rarityHint: 3, focusSet, title: `Epica 3* (${focusLabel}) + Aleatoria`, desc: `Obtienes 1 carta 3* MK.I de ${focusLabel} y 1 carta aleatoria.` },
      { id: 'act2_dup_plus_r2', kind: 'cards', icon: 'dub', badge: 'COPIA + 2*', rarityHint: 2, title: 'Copia de Arsenal + 2* MK.I', desc: ownedCards.length > 0 ? 'Obtienes 1 copia MK.I de una carta que ya posees y 1 carta 2* MK.I.' : 'Obtienes 2 cartas 2* MK.I.' },
      { id: 'act2_r2_mk2', kind: 'cards', icon: 'reward', badge: '2* MK.II', rarityHint: 2, title: 'Cinta 2* Directa MK.II', desc: 'Obtienes 1 carta 2* ya mejorada directamente a MK.II.' },
      { id: 'act2_perm_gain_r2', kind: 'cards', icon: 'gain', badge: 'PERMANENTE', rarityHint: 3, permGain: 8 + r * 2, title: `+${8 + r * 2} GAIN Perm + 2* MK.I`, desc: `Ganas +${8 + r * 2} GAIN permanente y 1 carta 2* MK.I.` },
    ];
    shopCandidates = [
      { id: 'shop_credits', kind: 'shop', icon: 'shop', badge: 'TIENDA', credits: crShop, vip: false, title: `Tienda + ${crShop} CR`, desc: `Abre la Tienda y Taller (cintas, Cabezales, Grabados y Hardware) con +${crShop} CR.` },
      { id: 'shop_rerolls', kind: 'shop', icon: 'reroll', badge: 'TIENDA', rerolls: rrShop, credits: 2, vip: false, title: `Tienda + ${rrShop} Rerolls + 2 CR`, desc: `Abre la Tienda y Taller con +${rrShop} Rerolls gratis y +2 CR.` },
    ];
  } else {
    const cappedR = Math.min(r, 12);
    const crShop = Math.round((18 + cappedR * 2) / 2);
    const rrShop = 2;
    cardCandidates = [
      { id: 'act3_r4_legend', kind: 'cards', icon: focusSet, badge: '4*', rarityHint: 4, title: 'Legendaria 4* MK.I', desc: 'Obtienes 1 carta 4* MK.I garantizada de los sets habilitados.' },
      { id: 'act3_gold_patch', kind: 'cards', icon: 'patch', badge: '4* PARCHE', rarityHint: 4, credits: 2, title: 'Mejorador MK.II -> MK.III (4*)', desc: 'Obtienes 1 Gold Master Patch (4*, sube cualquier MK.II a MK.III) y +2 CR.' },
      { id: 'act3_top_copy', kind: 'cards', icon: 'dub', badge: 'COPIA TOP', rarityHint: 4, title: 'Copia de tu Carta Mayor + 3*', desc: ownedCards.length > 0 ? 'Obtienes 1 copia MK.I de tu carta de mayor rareza y 1 carta 3* MK.I.' : 'Obtienes 2 cartas 3* MK.I.' },
      { id: 'act3_r3_mk2', kind: 'cards', icon: 'reward', badge: '3* MK.II', rarityHint: 3, title: 'Epica 3* Directa MK.II', desc: 'Obtienes 1 carta 3* ya mejorada directamente a MK.II.' },
    ];
    shopCandidates = [
      { id: 'shop_vip_credits', kind: 'shop', icon: 'shop', badge: 'TIENDA VIP', credits: crShop, vip: true, title: `Tienda VIP + ${crShop} CR`, desc: `Abre Tienda VIP (probabilidad mejorada de 3* y 4*) con +${crShop} CR.` },
      { id: 'shop_vip_rerolls', kind: 'shop', icon: 'reroll', badge: 'TIENDA VIP', rerolls: rrShop, credits: 4, vip: true, title: `Tienda VIP + ${rrShop} Rerolls + 4 CR`, desc: `Abre Tienda VIP con +${rrShop} Rerolls gratis y +4 CR.` },
    ];
  }

  const cPick = cardCandidates.sort(() => Math.random() - 0.5);
  const sPick = shopCandidates.sort(() => Math.random() - 0.5);
  if (excludeShop) return [cPick[0], cPick[1]];
  return [cPick[0], sPick[0]].sort(() => Math.random() - 0.5);
}

export function applyRewardChoice(run, reward, logs = [], settings = {}) {
  let openShopNow = false; run.vipShop = Boolean(run.runMods?.alwaysVip);
  switch (reward.id) {
    case 'act1_r2_plus_rand': grantCardToPlayer(run, pickCardOfExactRarity(run, 2, { includeGeneral: false, settings }).id, logs, 1); grantCardToPlayer(run, pickCardByRarityOdds(run, { includeGeneral: true, settings }).id, logs, 1); break;
    case 'act1_three_rand': for (let i = 0; i < 3; i++) grantCardToPlayer(run, pickCardByRarityOdds(run, { includeGeneral: i === 2, settings }).id, logs, 1); break;
    case 'act1_set_focus': grantCardToPlayer(run, pickCardByRarityOdds(run, { includeGeneral: false, setOverride: reward.focusSet, settings }).id, logs, 1); grantCardToPlayer(run, pickCardByRarityOdds(run, { includeGeneral: true, settings }).id, logs, 1); break;
    case 'act1_splice_patch': grantCardToPlayer(run, 'splice_patch', logs, 1); run.credits += reward.credits || 2; break;
    case 'act2_r3_plus_rand': grantCardToPlayer(run, pickCardOfExactRarity(run, 3, { includeGeneral: false, setOverride: reward.focusSet, settings }).id, logs, 1); grantCardToPlayer(run, pickCardByRarityOdds(run, { includeGeneral: true, settings }).id, logs, 1); break;
    case 'act2_dup_plus_r2': {
      const owned = [...run.deck.filter(Boolean), ...run.bench.filter(Boolean)].filter((c) => !getCardDef(c.cardId)?.tags.includes('PATCH'));
      if (owned.length > 0) grantCardToPlayer(run, owned[Math.floor(Math.random() * owned.length)].cardId, logs, 1);
      else grantCardToPlayer(run, pickCardOfExactRarity(run, 2, { includeGeneral: false, settings }).id, logs, 1);
      grantCardToPlayer(run, pickCardOfExactRarity(run, 2, { includeGeneral: false, settings }).id, logs, 1); break;
    }
    case 'act2_r2_mk2': grantCardToPlayer(run, pickCardOfExactRarity(run, 2, { includeGeneral: false, settings }).id, logs, 2); break;
    case 'act2_perm_gain_r2': run.permGain = Math.min(9999, run.permGain + reward.permGain); grantCardToPlayer(run, pickCardOfExactRarity(run, 2, { includeGeneral: false, settings }).id, logs, 1); break;
    case 'act3_r4_legend': grantCardToPlayer(run, pickCardOfExactRarity(run, 4, { includeGeneral: false, settings }).id, logs, 1); break;
    case 'act3_gold_patch': grantCardToPlayer(run, 'gold_master_patch', logs, 1); run.credits += reward.credits || 2; break;
    case 'act3_top_copy': {
      const owned = [...run.deck.filter(Boolean), ...run.bench.filter(Boolean)].filter((c) => !getCardDef(c.cardId)?.tags.includes('PATCH')).sort((a, b) => (b.rarity || 1) - (a.rarity || 1));
      if (owned.length > 0) grantCardToPlayer(run, owned[0].cardId, logs, 1);
      else grantCardToPlayer(run, pickCardOfExactRarity(run, 3, { includeGeneral: false, settings }).id, logs, 1);
      grantCardToPlayer(run, pickCardOfExactRarity(run, 3, { includeGeneral: false, settings }).id, logs, 1); break;
    }
    case 'act3_r3_mk2': grantCardToPlayer(run, pickCardOfExactRarity(run, 3, { includeGeneral: false, settings }).id, logs, 2); break;
    case 'shop_credits': case 'shop_vip_credits': run.credits += reward.credits || 5; run.vipShop = Boolean(reward.vip || run.runMods?.alwaysVip); openShopNow = true; break;
    case 'shop_rerolls': case 'shop_vip_rerolls': run.freeRerolls += reward.rerolls || 1; run.credits += reward.credits || 1; run.vipShop = Boolean(reward.vip || run.runMods?.alwaysVip); openShopNow = true; break;
  }
  return { openShopNow };
}

export function saveRun(run) { if (!run || run.status !== 'playing') return; try { localStorage.setItem(SAVE_KEY, JSON.stringify({ ...run, savedAt: Date.now() })); } catch {} }
export function loadRun() {
  try {
    const raw = localStorage.getItem(SAVE_KEY); if (!raw) return null;
    const p = JSON.parse(raw); if (!p || p.version !== 2 || p.status !== 'playing') return null;
    const patchList = (arr, len) => {
      const base = Array.isArray(arr) ? arr.slice(0, len) : Array(len).fill(null);
      while (base.length < len) base.push(null);
      return base.map((c) => normalizeCardInstance(c));
    };
    const patchHeads = (arr, len) => {
      const base = Array.isArray(arr) ? arr.slice(0, len) : Array(len).fill(null);
      while (base.length < len) base.push(null);
      return base.map((h) => (h && getHeadDef(h.headId) ? { ...h, rank: h.rank || 1 } : null));
    };
    p.deck = patchList(p.deck, 6); p.bench = patchList(p.bench, 8);
    p.deckHeads = patchHeads(p.deckHeads, 6);
    p.headBench = patchHeads(p.headBench, 6);
    if (!p.runMods || typeof p.runMods !== 'object') p.runMods = { ...(getTapeMode(p.modeId)?.runMods || {}) };
    if (!Array.isArray(p.hardware)) p.hardware = [];
    if (typeof p.maxHardwareSlots !== 'number') p.maxHardwareSlots = p.runMods.maxHardwareSlots || 3;
    if (!Array.isArray(p.modBench)) p.modBench = Array(4).fill(null);
    if (Array.isArray(p.shop)) {
      p.shop = p.shop.slice(0, 3).map((o) => (o && getCardDef(o.cardId) ? o : { cardId: 'raw_signal', cost: 2, sold: Boolean(o?.sold) }));
    }
    if (!Array.isArray(p.headShop) || p.headShop.length === 0) rollHeadShop(p);
    else if (p.headShop.length > 2) p.headShop = p.headShop.slice(0, 2);
    if (!Array.isArray(p.usedBossIds)) p.usedBossIds = [];
    if (!Array.isArray(p.usedAnomIds)) p.usedAnomIds = [];
    if (!p.roundEncounter) assignRoundEncounter(p);
    else p.roundEncounter = resolveEncounterDef(p.roundEncounter);
    if (typeof p.baseRerollCost !== 'number') p.baseRerollCost = 2;
    if (typeof p.shopRerollsUsed !== 'number') p.shopRerollsUsed = 0;
    if (typeof p.rerollCost !== 'number') p.rerollCost = p.baseRerollCost + p.shopRerollsUsed;
    if (typeof p.endlessMode !== 'boolean') p.endlessMode = false;
    if (typeof p.victoryClaimed !== 'boolean') p.victoryClaimed = false;
    if (typeof p.peakCombatLumens !== 'number') p.peakCombatLumens = 0;
    if (typeof p.totalRunLumens !== 'number') p.totalRunLumens = 0;
    if (!Array.isArray(p.newUnlocks)) p.newUnlocks = [];
    return p;
  } catch { return null; }
}
export function hasSavedRun() { return loadRun() !== null; }
export function clearSavedRun() { try { localStorage.removeItem(SAVE_KEY); } catch {} }
export function loadSettings() {
  try {
    const r = localStorage.getItem(SETTINGS_KEY);
    return { speed: 1, shaderEnabled: true, sandboxEnabled: false, testerMode: false, muted: false, musicVol: 0.48, sfxVol: 0.72, ...(r ? JSON.parse(r) : {}) };
  } catch {
    return { speed: 1, shaderEnabled: true, sandboxEnabled: false, testerMode: false, muted: false, musicVol: 0.48, sfxVol: 0.72 };
  }
}
export function saveSettings(s) { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch {} }
