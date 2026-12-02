import { CARDS, SET_META, RARITY_META, SET_GUIDES, getCardDef } from '../data/cards.js';
import { OPTICAL_HEADS, getHeadDef, getMaxHeadRank, headRankLabel } from '../data/heads.js';
import { BOSS_DEFS, NORMAL_ANOMALIES, isBossRound } from '../data/bosses.js';
import { TAPE_MODES, QUOTAS_NORMAL } from '../data/tapes.js';
import {
  loadProfile, saveProfile, discoverCard, discoverHead,
  recordMergeInProfile, recordTapeVictory,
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
  return { wasNew, unlockedNext };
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
    const anom = NORMAL_ANOMALIES[(run.round - 1) % NORMAL_ANOMALIES.length];
    run.roundEncounter = { ...anom, isBoss: false };
  }
  return run.roundEncounter;
}

export function createInitialRun({ modeId = 'tape_relay', enabledSets = null } = {}) {
  const mode = TAPE_MODES.find((m) => m.id === modeId) || TAPE_MODES[0];
  const rawSets = Array.isArray(enabledSets) && enabledSets.length > 0 ? enabledSets : mode.defaultSets;
  const validSets = rawSets.filter((s) => s !== 'general' && SET_META[s]).slice(0, mode.maxSets);
  const finalSets = validSets.length > 0 ? validSets : [...mode.defaultSets];
  const run = {
    version: 2, modeId: mode.id, modeName: mode.name, enabledSets: finalSets, scene: 'planning',
    round: 1, maxRounds: mode.maxRounds, endlessMode: false, victoryClaimed: false,
    lives: mode.lives, maxLives: mode.lives, enemiesDefeated: 0,
    shopEvery: mode.shopEvery, credits: 8, freeRerolls: 0,
    baseRerollCost: 2, shopRerollsUsed: 0, rerollCost: 2, vipShop: false,
    permGain: 0, permBandwidth: 0, totalMerges: 0,
    peakCombatLumens: 0, totalRunLumens: 0,
    deck: Array(6).fill(null), bench: Array(8).fill(null),
    deckHeads: Array(6).fill(null), headBench: Array(6).fill(null),
    shop: [], headShop: [], usedBossIds: [], roundEncounter: null,
    status: 'playing', lastCombat: null, pendingRewards: [], rewardPicked: false, pendingShopAfterReward: false,
    unlockedNextTape: null,
  };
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

export function getAllowedPool(run, { includeGeneral = true, setOverride = null, rarity = null, minRarity = 1, maxRarity = 4 } = {}) {
  return CARDS.filter((c) => {
    const cr = c.rarity || c.tier || 1;
    if (rarity !== null && cr !== rarity) return false;
    if (cr < minRarity || cr > maxRarity) return false;
    if (setOverride) return c.set === setOverride;
    if (c.set === 'general') return includeGeneral;
    return run.enabledSets.includes(c.set);
  });
}

export function pickCardByRarityOdds(run, { includeGeneral = true, setOverride = null, vip = false } = {}) {
  const weights = getRarityWeights(run.round, vip, (run.enabledSets?.length || 1) === 1);
  const pool = getAllowedPool(run, { includeGeneral, setOverride });
  if (!pool.length) return CARDS[0];
  const availRarities = [1, 2, 3, 4].filter((r) => weights[r] > 0 && pool.some((c) => c.rarity === r));
  if (!availRarities.length) return pool[Math.floor(Math.random() * pool.length)];
  const totalW = availRarities.reduce((acc, r) => acc + weights[r], 0);
  let roll = Math.random() * totalW, chosen = availRarities[availRarities.length - 1];
  for (const r of availRarities) { roll -= weights[r]; if (roll <= 0) { chosen = r; break; } }
  const bucket = pool.filter((c) => c.rarity === chosen);
  return bucket[Math.floor(Math.random() * bucket.length)];
}

export function pickCardOfExactRarity(run, rarity, { includeGeneral = true, setOverride = null } = {}) {
  let pool = getAllowedPool(run, { includeGeneral, setOverride, rarity });
  if (!pool.length) pool = getAllowedPool(run, { includeGeneral: true, rarity });
  if (!pool.length) pool = getAllowedPool(run, { includeGeneral: true });
  return pool[Math.floor(Math.random() * pool.length)];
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
  return [
    { tier: 1, value: base, bonusCr: 0, bonusReroll: 0 },
    { tier: 2, value: Math.round(base * 1.5), bonusCr: 2, bonusReroll: 0 },
    { tier: 3, value: Math.round(base * 2.2), bonusCr: 5, bonusReroll: 1 },
  ];
}
export function getRoundQuota(run) { return getRoundMilestones(run)[0].value; }
export function getMaxRank() { return 4; }

export function rollHeadShop(run) {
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

export function resetShopVisitPricing(run) {
  if (!run) return;
  run.baseRerollCost = 2;
  run.shopRerollsUsed = 0;
  run.rerollCost = run.baseRerollCost;
}

export function rollShop(run, free = false) {
  if (free) {
    resetShopVisitPricing(run);
  } else {
    if (run.freeRerolls > 0) {
      run.freeRerolls -= 1;
    } else if (run.credits >= run.rerollCost) {
      run.credits -= run.rerollCost;
      run.shopRerollsUsed = (run.shopRerollsUsed || 0) + 1;
      run.rerollCost = (run.baseRerollCost || 2) + run.shopRerollsUsed;
    } else {
      return false;
    }
  }
  run.shop = Array.from({ length: 3 }, () => {
    const def = pickCardByRarityOdds(run, { includeGeneral: true, vip: !!run.vipShop });
    return { cardId: def.id, cost: def.cost, sold: false };
  });
  rollHeadShop(run);
  return true;
}

export function createCardInstance(cardId, rank = 1) {
  const def = getCardDef(cardId);
  return { uid: nextUid(), cardId, rarity: def ? def.rarity : 1, rank, justMerged: false };
}
export function createHeadInstance(headId, rank = 1) {
  return { uid: nextUid(), headId, rank, justMerged: false };
}
function findEmptyBenchIndex(run) { return run.bench.findIndex((s) => s === null); }
function findEmptyHeadBenchIndex(run) { return (run.headBench || []).findIndex((s) => s === null); }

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
  recordMergeInProfile('head');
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
  return srcCard.cardId === dstCard.cardId && (srcCard.rarity || def.rarity) === (dstCard.rarity || getCardDef(dstCard.cardId)?.rarity) && srcCard.rank === dstCard.rank && srcCard.rank < getMaxRank();
}

export function canApplyPatch(patchCard, targetCard) {
  if (!patchCard || !targetCard || patchCard.uid === targetCard.uid) return false;
  const patchDef = getCardDef(patchCard.cardId), targetDef = getCardDef(targetCard.cardId);
  if (!patchDef?.tags.includes('PATCH') || targetDef?.tags.includes('PATCH') || targetCard.rank >= getMaxRank()) return false;
  return typeof patchDef.params?.targetRank === 'number' ? targetCard.rank === patchDef.params.targetRank : false;
}

export function applyMergeEffects(run, card, logs = []) {
  run.totalMerges += 1; card.justMerged = true;
  recordMergeInProfile('card');
  const def = getCardDef(card.cardId);
  if (!def) return;
  if (card.cardId === 'royalty_bonus') {
    const prevIdx = Math.min(Math.max(card.rank - 2, 0), 2);
    const cr = def.params.mergeCredits[prevIdx];
    run.credits += cr;
    logs.push(`[MERGE] Royalty Bonus -> +${cr} CR`);
  }
  if (card.cardId === 'raw_master' && card.rank >= 2) {
    card.cardId = 'prism_master';
    card.rarity = getCardDef('prism_master').rarity;
    logs.push(`[EVOLUCION] Raw Master evoluciono a Prism Master MK.${card.rank}`);
  }
  discoverCard(card.cardId, card.rank);
  if (card.cardId === 'duplicate_seed') {
    const emptyIdx = findEmptyBenchIndex(run);
    if (emptyIdx !== -1) {
      run.bench[emptyIdx] = createCardInstance('prism_master', 1);
      discoverCard('prism_master', 1);
      logs.push('[DUB] Duplicate Seed genero Prism Master MK.I');
    } else {
      run.credits += 4;
      logs.push('[DUB] Bandeja llena: +4 CR');
    }
  }
}

export function mergeDraggedCards(run, srcLoc, dstLoc, logs = []) {
  const srcCard = run[srcLoc.zone][srcLoc.index], dstCard = run[dstLoc.zone][dstLoc.index];
  if (!canMergeCards(srcCard, dstCard)) return false;
  const def = getCardDef(dstCard.cardId);
  run[srcLoc.zone][srcLoc.index] = null; dstCard.rank += 1;
  logs.push(`[FUSION] ${def.name} (${RARITY_META[dstCard.rarity].stars}*) ascendio a MK.${dstCard.rank}`);
  applyMergeEffects(run, dstCard, logs);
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

export function grantCardToPlayer(run, cardId, logs = [], rank = 1, { trackDiscovery = true } = {}) {
  const def = getCardDef(cardId);
  if (!def) return false;
  if (trackDiscovery) discoverCard(cardId, rank);
  const emptyBench = findEmptyBenchIndex(run);
  if (emptyBench !== -1) { run.bench[emptyBench] = createCardInstance(cardId, rank); logs.push(`[CARTA] ${def.name} (${def.rarity}*) MK.${rank}`); return true; }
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
  if (def.tags.includes('SCRAP')) {
    const r = Math.min(card.rank - 1, 2), bw = def.params.scrapBw[r], cr = def.params.scrapCredits || 0;
    run.permBandwidth = Math.min(9999, run.permBandwidth + bw); run.credits += cr;
    logs.push(`[SCRAP] ${def.name} -> +${bw} BW perm${cr ? ` y +${cr} CR` : ''}`);
  } else {
    const refund = Math.max(1, Math.floor((def.cost * card.rank) / 2));
    run.credits += refund; logs.push(`[EJECT] ${def.name} vendida -> +${refund} CR`);
  }
  return true;
}

export function spawnSandboxCard(run, cardId, logs = []) {
  return grantCardToPlayer(run, cardId, logs, 1, { trackDiscovery: false });
}

export function generateRewardOptions(run, { excludeShop = false } = {}) {
  const r = run.round, act = r <= 3 ? 1 : r <= 6 ? 2 : 3;
  const ownedCards = [...run.deck.filter(Boolean), ...run.bench.filter(Boolean)].filter((c) => !getCardDef(c.cardId)?.tags.includes('PATCH'));
  const setA = run.enabledSets[0] || 'relay', setB = run.enabledSets[1] || setA;
  const focusSet = Math.random() < 0.5 ? setA : setB, focusLabel = SET_META[focusSet].label;

  let cardCandidates = [], shopCandidates = [];
  if (act === 1) {
    // Economia apretada: creditos y rerolls gratis de tienda reducidos a la mitad
    const crShop = Math.max(4, Math.round((6 + r * 2) / 2));
    const rrShop = Math.max(1, Math.floor((2 + Math.floor(r / 2)) / 2));
    cardCandidates = [
      { id: 'act1_r2_plus_rand', kind: 'cards', icon: 'reward', badge: '2*', rarityHint: 2, title: 'Carta 2* MK.I + Aleatoria', desc: 'Obtienes 1 carta 2* MK.I de tu set activo y 1 carta aleatoria MK.I.' },
      { id: 'act1_three_rand', kind: 'cards', icon: 'dub', badge: 'LOTE x3', rarityHint: 1, title: 'Lote Inicial x3', desc: 'Obtienes 3 cartas aleatorias MK.I exclusivamente de los sets habilitados.' },
      { id: 'act1_set_focus', kind: 'cards', icon: focusSet, badge: SET_META[focusSet].code, rarityHint: 2, title: `Foco ${focusLabel}`, focusSet, desc: `Obtienes 1 carta MK.I garantizada de ${focusLabel} y 1 carta aleatoria.` },
      { id: 'act1_splice_patch', kind: 'cards', icon: 'patch', badge: '2* PARCHE', rarityHint: 2, title: 'Splice Patch + 2 CR', credits: 2, desc: 'Recibes 1 Splice Patch (2*, sube MK.I a MK.II) y +2 CR.' },
    ];
    shopCandidates = [
      { id: 'shop_credits', kind: 'shop', icon: 'shop', badge: 'TIENDA', credits: crShop, vip: false, title: `Tienda + ${crShop} CR`, desc: `Abre la Tienda y Taller (3 cintas y 2 Cabezales Opticos) con +${crShop} Creditos.` },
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
      { id: 'shop_credits', kind: 'shop', icon: 'shop', badge: 'TIENDA', credits: crShop, vip: false, title: `Tienda + ${crShop} CR`, desc: `Abre la Tienda y Taller (3 cintas y 2 Cabezales Opticos) con +${crShop} CR.` },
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

export function applyRewardChoice(run, reward, logs = []) {
  let openShopNow = false; run.vipShop = false;
  switch (reward.id) {
    case 'act1_r2_plus_rand': grantCardToPlayer(run, pickCardOfExactRarity(run, 2, { includeGeneral: false }).id, logs, 1); grantCardToPlayer(run, pickCardByRarityOdds(run, { includeGeneral: true }).id, logs, 1); break;
    case 'act1_three_rand': for (let i = 0; i < 3; i++) grantCardToPlayer(run, pickCardByRarityOdds(run, { includeGeneral: i === 2 }).id, logs, 1); break;
    case 'act1_set_focus': grantCardToPlayer(run, pickCardByRarityOdds(run, { includeGeneral: false, setOverride: reward.focusSet }).id, logs, 1); grantCardToPlayer(run, pickCardByRarityOdds(run, { includeGeneral: true }).id, logs, 1); break;
    case 'act1_splice_patch': grantCardToPlayer(run, 'splice_patch', logs, 1); run.credits += reward.credits || 2; break;
    case 'act2_r3_plus_rand': grantCardToPlayer(run, pickCardOfExactRarity(run, 3, { includeGeneral: false, setOverride: reward.focusSet }).id, logs, 1); grantCardToPlayer(run, pickCardByRarityOdds(run, { includeGeneral: true }).id, logs, 1); break;
    case 'act2_dup_plus_r2': {
      const owned = [...run.deck.filter(Boolean), ...run.bench.filter(Boolean)].filter((c) => !getCardDef(c.cardId)?.tags.includes('PATCH'));
      if (owned.length > 0) grantCardToPlayer(run, owned[Math.floor(Math.random() * owned.length)].cardId, logs, 1);
      else grantCardToPlayer(run, pickCardOfExactRarity(run, 2, { includeGeneral: false }).id, logs, 1);
      grantCardToPlayer(run, pickCardOfExactRarity(run, 2, { includeGeneral: false }).id, logs, 1); break;
    }
    case 'act2_r2_mk2': grantCardToPlayer(run, pickCardOfExactRarity(run, 2, { includeGeneral: false }).id, logs, 2); break;
    case 'act2_perm_gain_r2': run.permGain = Math.min(9999, run.permGain + reward.permGain); grantCardToPlayer(run, pickCardOfExactRarity(run, 2, { includeGeneral: false }).id, logs, 1); break;
    case 'act3_r4_legend': grantCardToPlayer(run, pickCardOfExactRarity(run, 4, { includeGeneral: false }).id, logs, 1); break;
    case 'act3_gold_patch': grantCardToPlayer(run, 'gold_master_patch', logs, 1); run.credits += reward.credits || 2; break;
    case 'act3_top_copy': {
      const owned = [...run.deck.filter(Boolean), ...run.bench.filter(Boolean)].filter((c) => !getCardDef(c.cardId)?.tags.includes('PATCH')).sort((a, b) => (b.rarity || 1) - (a.rarity || 1));
      if (owned.length > 0) grantCardToPlayer(run, owned[0].cardId, logs, 1);
      else grantCardToPlayer(run, pickCardOfExactRarity(run, 3, { includeGeneral: false }).id, logs, 1);
      grantCardToPlayer(run, pickCardOfExactRarity(run, 3, { includeGeneral: false }).id, logs, 1); break;
    }
    case 'act3_r3_mk2': grantCardToPlayer(run, pickCardOfExactRarity(run, 3, { includeGeneral: false }).id, logs, 2); break;
    case 'shop_credits': case 'shop_vip_credits': run.credits += reward.credits || 5; run.vipShop = !!reward.vip; openShopNow = true; break;
    case 'shop_rerolls': case 'shop_vip_rerolls': run.freeRerolls += reward.rerolls || 1; run.credits += reward.credits || 1; run.vipShop = !!reward.vip; openShopNow = true; break;
  }
  return { openShopNow };
}

export function saveRun(run) { if (!run || run.status !== 'playing') return; try { localStorage.setItem(SAVE_KEY, JSON.stringify({ ...run, savedAt: Date.now() })); } catch {} }
export function loadRun() {
  try {
    const raw = localStorage.getItem(SAVE_KEY); if (!raw) return null;
    const p = JSON.parse(raw); if (!p || p.version !== 2 || p.status !== 'playing') return null;
    const patchList = (arr) => (arr || []).map((c) => { if (!c) return null; const def = getCardDef(c.cardId); return def ? { ...c, rarity: c.rarity || def.rarity } : null; });
    const patchHeads = (arr, len) => {
      const base = Array.isArray(arr) ? arr.slice(0, len) : Array(len).fill(null);
      while (base.length < len) base.push(null);
      return base.map((h) => (h && getHeadDef(h.headId) ? { ...h, rank: h.rank || 1 } : null));
    };
    p.deck = patchList(p.deck); p.bench = patchList(p.bench);
    p.deckHeads = patchHeads(p.deckHeads, 6);
    p.headBench = patchHeads(p.headBench, 6);
    if (Array.isArray(p.shop) && p.shop.length > 3) p.shop = p.shop.slice(0, 3);
    if (!Array.isArray(p.headShop) || p.headShop.length === 0) rollHeadShop(p);
    else if (p.headShop.length > 2) p.headShop = p.headShop.slice(0, 2);
    if (!Array.isArray(p.usedBossIds)) p.usedBossIds = [];
    if (!p.roundEncounter) assignRoundEncounter(p);
    if (typeof p.baseRerollCost !== 'number') p.baseRerollCost = 2;
    if (typeof p.shopRerollsUsed !== 'number') p.shopRerollsUsed = 0;
    if (typeof p.rerollCost !== 'number') p.rerollCost = p.baseRerollCost + p.shopRerollsUsed;
    if (typeof p.endlessMode !== 'boolean') p.endlessMode = false;
    if (typeof p.victoryClaimed !== 'boolean') p.victoryClaimed = false;
    if (typeof p.peakCombatLumens !== 'number') p.peakCombatLumens = 0;
    if (typeof p.totalRunLumens !== 'number') p.totalRunLumens = 0;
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
