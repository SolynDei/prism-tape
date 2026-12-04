import { getCardDef, getCardSets, isHybridCard, getCardFilterBadge, rankIdx } from '../data/cards.js';
import { getCardModDef } from '../data/cardMods.js';
import { getHardwareDef } from '../data/hardware.js';
import { getHeadDef, getHeadShortName, headRankIdx } from '../data/heads.js';
import { resolveEncounterDef } from '../data/bosses.js';
import { QUOTAS_NORMAL } from '../data/tapes.js';

const MAX_TRIGGERS_PER_SLOT = 99;
const MAX_RESOURCE = 999999;

export function formatCompactNum(n) {
  const num = Math.round(n || 0);
  if (!Number.isFinite(num)) return 'INF';
  if (num >= 1e15) return num.toExponential(2).replace('+', '');
  if (num >= 1e12) return `${(num / 1e12).toFixed(num >= 1e13 ? 1 : 2)}T`;
  if (num >= 1e9)  return `${(num / 1e9).toFixed(num >= 1e10 ? 1 : 2)}B`;
  if (num >= 1e6)  return `${(num / 1e6).toFixed(num >= 1e7 ? 1 : 2)}M`;
  if (num >= 1e4)  return `${(num / 1e3).toFixed(1)}K`;
  return num.toLocaleString();
}

function computeRunQuota(run) {
  let base;
  if (run.round <= QUOTAS_NORMAL.length) base = QUOTAS_NORMAL[Math.max(0, run.round - 1)];
  else base = Math.round(QUOTAS_NORMAL[QUOTAS_NORMAL.length - 1] * Math.pow(2.25, run.round - QUOTAS_NORMAL.length));
  return Math.round(base * (run.runMods?.quotaMult || 1));
}

function cloneCombatState(s) {
  return {
    ...s,
    echoBonusByName: { ...s.echoBonusByName },
    setEchoBonus: { ...s.setEchoBonus },
    extraTriggers: [...s.extraTriggers],
    slotProcs: { ...s.slotProcs },
    usedFlags: { ...s.usedFlags },
    nameCounts: { ...s.nameCounts },
  };
}

function cloneSlotStats(list) {
  return list.map((st) => ({ ...st }));
}

function resolveCardMods(inst) {
  if (!inst || !Array.isArray(inst.mods) || inst.mods.length === 0) return [];
  return inst.mods.map((id) => getCardModDef(id)).filter(Boolean);
}

function resolveHardwareList(run) {
  return (run.hardware || []).map((id) => getHardwareDef(id)).filter(Boolean);
}

function isSlotBlocked(encounter, run, slot) {
  const maxSlots = run.runMods?.maxDeckSlots || 6;
  if (slot >= maxSlots) return true;
  if (!encounter) return false;
  if (typeof encounter.isSlotBlocked === 'function') return !!encounter.isSlotBlocked(slot);
  return typeof encounter.disabledSlot === 'number' && encounter.disabledSlot === slot;
}

function getExecutionOrder(encounter) {
  if (encounter && typeof encounter.getExecutionOrder === 'function') return encounter.getExecutionOrder();
  return [0, 1, 2, 3, 4, 5];
}

function getMaxTriggers(encounter) {
  if (encounter && typeof encounter.getMaxTriggers === 'function') return encounter.getMaxTriggers();
  return MAX_TRIGGERS_PER_SLOT;
}

export function simulatePlayback(run) {
  const encounter = resolveEncounterDef(run.roundEncounter);
  const hardware = resolveHardwareList(run);
  const order = getExecutionOrder(encounter);
  const isReversed = Boolean(encounter?.isReversed || order[0] === 5);
  const quota = computeRunQuota(run);
  const totalPasses = Math.max(1, run.runMods?.combatPasses || 1);

  const line = run.deck.map((inst) => (inst ? {
    ...inst,
    mods: Array.isArray(inst.mods) ? [...inst.mods] : [],
    bonusStats: { base: 0, hits: 0, mult: 0, ...(inst.bonusStats || {}) },
  } : null));
  const heads = (run.deckHeads || Array(6).fill(null)).map((h) => (h ? { ...h, rank: h.rank || 1 } : null));

  let bwDivisor = 10;
  for (const hw of hardware) {
    if (typeof hw.getBandwidthDivisor === 'function') {
      bwDivisor = Math.min(bwDivisor, hw.getBandwidthDivisor());
    }
  }

  const state = {
    totalLumens: 0, creditsEarned: 0, freeRerollsEarned: 0, grantVipShop: false,
    permGainEarned: 0, permBwEarned: 0,
    gain: run.permGain || 0, gainAmp: 0, preAmpGain: 0,
    charge: 0, chargeValue: 0.10, onFilterCharge: 0,
    bandwidth: run.permBandwidth || 0, multiHitMult: 0,
    globalFlat: 0, globalMult: run.runMods?.bonusGlobalMult || 0, dupMult: 0,
    nextSignalFlat: 0, nextSignalMult: 0,
    syncActive: false, syncStacks: 0, syncGainMult: 1, syncBridgeFilters: false, outroBonusMult: 0,
    echoBonusByName: {}, setEchoBonus: {}, totalEchoDamage: 0,
    prevActivations: 0, prevSlotsFired: 0, totalHitsLanded: 0,
    shieldBroken: true,
    extraTriggers: Array(6).fill(0),
    slotProcs: {},
    usedFlags: {},
    peakGain: run.permGain || 0, peakCharge: 0, totalChargeGenerated: 0, peakSync: 0,
    distinctSetCount: 1,
    nameCounts: {},
    bwDivisor,
  };

  // Pre-combat hooks: Encounter (Normal Affix or Boss) & Hardware Relics
  const preCombatEvents = [];
  if (encounter && typeof encounter.onCombatStart === 'function') {
    encounter.onCombatStart({ run, state, encounter, boss: encounter, order, line, heads, quota });
  }
  for (const hw of hardware) {
    if (typeof hw.onCombatStart === 'function') {
      hw.onCombatStart({ run, state, encounter, order, line, heads, quota });
    }
  }

  // Pre-combat hooks: Cards (e.g. Mirror Dub)
  for (let orderIdx = 0; orderIdx < order.length; orderIdx++) {
    const slot = order[orderIdx];
    const inst = line[slot];
    if (!inst) continue;
    const def = getCardDef(inst.cardId);
    if (def && typeof def.onCombatStart === 'function') {
      def.onCombatStart({
        run, state, encounter, boss: encounter, order, orderIdx, slot, inst, def, quota,
        getPrevSlot: () => (orderIdx > 0 ? order[orderIdx - 1] : -1),
        getNextSlot: () => (orderIdx + 1 < order.length ? order[orderIdx + 1] : -1),
        getSlotCard: (s) => line[s] || null,
        getCardDef,
        emitPreCombatEvent: (ev) => preCombatEvents.push(ev),
      });
    }
  }

  // Deck composition metadata after pre-combat transformations
  const nameCounts = {};
  const distinctSets = new Set();
  line.forEach((c, idx) => {
    if (!c) return;
    nameCounts[c.cardId] = (nameCounts[c.cardId] || 0) + 1;
    if (!isSlotBlocked(encounter, run, idx)) {
      const d = getCardDef(c.cardId);
      if (d) getCardSets(d).forEach((s) => distinctSets.add(s));
    }
  });
  state.nameCounts = nameCounts;
  state.distinctSetCount = Math.max(1, distinctSets.size);

  let lastOccupiedOrderIdx = -1;
  for (let idx = order.length - 1; idx >= 0; idx--) {
    const s = order[idx];
    if (line[s] && !isSlotBlocked(encounter, run, s)) {
      lastOccupiedOrderIdx = idx;
      break;
    }
  }
  const lastOccupiedSlot = lastOccupiedOrderIdx >= 0 ? order[lastOccupiedOrderIdx] : order[order.length - 1];

  const slotStats = Array.from({ length: 6 }, (_, s) => {
    const inst = line[s];
    const def = inst ? getCardDef(inst.cardId) : null;
    const r = inst ? rankIdx(inst.rank) : 0;
    const bStats = inst?.bonusStats || { base: 0, hits: 0, mult: 0 };
    const isAttack = def && (def.type === 'SIGNAL' || (def.base[r] + (bStats.base || 0)) > 0);
    const baseHits = def ? Math.max(0, def.hits[r] + (isAttack ? (bStats.hits || 0) : 0)) : 0;
    const baseDmg = isAttack ? Math.max(0, (def.base[r] + (bStats.base || 0)) * baseHits) : 0;
    return {
      slot: s,
      cardId: run.deck[s]?.cardId || null,
      effectiveCardId: inst?.cardId || null,
      clonedFrom: inst?.clonedFrom || null,
      type: def?.type || null,
      baseDamage: baseDmg,
      baseHits,
      totalDamage: 0,
      lastDamage: baseDmg,
      hits: baseHits,
      mult: 1,
      triggers: 0,
      isBlocked: isSlotBlocked(encounter, run, s),
      filterBadge: def && !isAttack ? getCardFilterBadge(def, r, order.indexOf(s) === 0) : null,
      fired: false,
    };
  });

  function makeStateHelpers(curState, notes) {
    return {
      addGain(raw) {
        const gained = Math.floor(raw * (1 + curState.gainAmp));
        curState.gain = Math.min(MAX_RESOURCE, curState.gain + gained);
        if (curState.gain > curState.peakGain) curState.peakGain = curState.gain;
        return gained;
      },
      addCharge(raw) {
        curState.charge = Math.min(MAX_RESOURCE, curState.charge + raw);
        curState.totalChargeGenerated += raw;
        if (curState.charge > curState.peakCharge) curState.peakCharge = curState.charge;
      },
      addSync(raw) {
        curState.syncStacks += raw;
        if (curState.syncStacks > curState.peakSync) curState.peakSync = curState.syncStacks;
      },
      addBandwidth(raw) {
        curState.bandwidth = Math.min(MAX_RESOURCE, curState.bandwidth + raw);
      },
      addExtraTriggers(targetSlot, amount) {
        if (targetSlot >= 0 && targetSlot < 6) {
          curState.extraTriggers[targetSlot] = Math.min(MAX_TRIGGERS_PER_SLOT, curState.extraTriggers[targetSlot] + amount);
        }
      },
      addNote(txt) {
        if (txt && notes) notes.push(txt);
      },
    };
  }

  function makeSnap(curState, passIdx = 0) {
    return {
      totalLumens: curState.totalLumens,
      gain: curState.gain,
      charge: curState.charge,
      sync: curState.syncStacks,
      bandwidth: curState.bandwidth,
      bwDivisor: curState.bwDivisor,
      hitsLanded: curState.totalHitsLanded,
      shieldBroken: curState.shieldBroken,
      pass: passIdx + 1,
      totalPasses,
    };
  }

  function runSimulationEngine({
    curState, curSlotStats, startPass = 0, startOrderIdx = 0,
    initialLastFiredOrderIdx = -1, dryRun = false, stepsOut = null,
  }) {
    const maxCap = getMaxTriggers(encounter);

    const projectForecast = (nextPass, nextOrderIdx, curLastFired) => {
      const dryState = cloneCombatState(curState);
      const dryStats = cloneSlotStats(curSlotStats);
      if (nextPass < totalPasses) {
        runSimulationEngine({
          curState: dryState,
          curSlotStats: dryStats,
          startPass: nextPass,
          startOrderIdx: nextOrderIdx,
          initialLastFiredOrderIdx: curLastFired,
          dryRun: true,
          stepsOut: null,
        });
      }
      return Array.from({ length: 6 }, (_, s) => {
        const inst = line[s];
        if (!inst) return null;
        const def = getCardDef(inst.cardId);
        if (!def) return null;
        const useReal = nextPass >= totalPasses || (nextPass === totalPasses - 1 && curSlotStats[s].fired);
        const src = useReal ? curSlotStats[s] : dryStats[s];
        return {
          effectiveCardId: inst.cardId,
          damage: src.isBlocked ? 0 : src.totalDamage,
          mult: src.mult,
          hits: src.hits,
          triggers: src.triggers,
          baseDamage: src.baseDamage,
          type: def.type,
          filterBadge: src.filterBadge,
          isBlocked: src.isBlocked,
          fired: curSlotStats[s].fired,
        };
      });
    };

    const executeSingleActivation = (slot, orderIdx, passIdx, execNum, execTotal, isRewindEcho = false, rewindBonusMult = 0, curLastFired = -1) => {
      const inst = line[slot];
      if (!inst) return;
      const def = getCardDef(inst.cardId);
      if (!def || def.tags?.includes('PATCH')) return;

      const headInst = heads[slot] || null;
      const headId = headInst ? headInst.headId : null;
      const headDef = headId ? getHeadDef(headId) : null;
      const hr = headRankIdx(headInst?.rank || 1);
      const r = rankIdx(inst.rank);
      const mods = resolveCardMods(inst);

      const hwIntro = hardware.some((hw) => typeof hw.isSlotIntro === 'function' && hw.isSlotIntro({ orderIdx, slot }));
      const modIntro = mods.some((m) => m.overrideIntro);
      const modOutro = mods.some((m) => m.overrideOutro);
      const rawIntro = (orderIdx === 0) || Boolean(headDef?.overrideIntro) || hwIntro || modIntro;
      const isIntro = encounter?.blockIntro ? false : rawIntro;
      const isOutro = (slot === lastOccupiedSlot) || Boolean(headDef?.overrideOutro) || modOutro;

      const notes = [];
      if (isRewindEcho) notes.push(rewindBonusMult > 0 ? `REBOBINADO +${Math.round(rewindBonusMult * 100)}%` : 'REBOBINADO');

      const helpers = makeStateHelpers(curState, notes);
      const baseCtx = {
        run, state: curState, encounter, boss: encounter, hardware, order, orderIdx, passIdx, slot,
        inst, def, r, headInst, headId, headDef, hr, mods, quota, curSlotStats,
        isIntro, isOutro, isRewindEcho, dryRun,
        getPrevSlot: () => (orderIdx > 0 ? order[orderIdx - 1] : -1),
        getNextSlot: () => (orderIdx + 1 < order.length ? order[orderIdx + 1] : -1),
        getSlotCard: (s) => line[s] || null,
        getCardDef, getCardSets, isHybridCard,
        ...helpers,
      };

      // 1. Pre-slot hooks (Heads + Card Mods)
      if (headDef && typeof headDef.onBeforeSlot === 'function') headDef.onBeforeSlot(baseCtx);
      for (const m of mods) {
        if (typeof m.onBeforeSlot === 'function') m.onBeforeSlot(baseCtx);
      }

      // 2. FILTER branch
      if (def.type === 'FILTER') {
        if (!curState.syncBridgeFilters && !def.preserveSync && !headDef?.preserveSync) {
          curState.syncActive = false;
        }
        let filterNote = typeof def.onFilter === 'function' ? (def.onFilter(baseCtx) || '') : 'Filtro aplicado';

        if (curState.onFilterCharge > 0 && !def.skipOnFilterCharge) {
          helpers.addCharge(curState.onFilterCharge);
          filterNote += ` (+${curState.onFilterCharge} CHG)`;
        }
        if (headDef && typeof headDef.onAfterFilter === 'function') headDef.onAfterFilter(baseCtx);
        for (const m of mods) {
          if (typeof m.onAfterFilter === 'function') m.onAfterFilter(baseCtx);
        }
        for (const hw of hardware) {
          if (typeof hw.onAfterFilter === 'function') hw.onAfterFilter(baseCtx);
        }
        if (encounter && typeof encounter.onAfterFilter === 'function') encounter.onAfterFilter(baseCtx);

        curState.prevActivations += 1;
        curSlotStats[slot].triggers += 1;
        curSlotStats[slot].mult = curSlotStats[slot].triggers;
        curSlotStats[slot].filterBadge = getCardFilterBadge(def, r, isIntro);
        curSlotStats[slot].fired = true;

        if (!dryRun && stepsOut) {
          const nextIdx = orderIdx + 1;
          stepsOut.push({
            slot, cardId: def.id, cardName: def.name, set: def.set, headId, rank: inst.rank, kind: 'filter', lumens: 0,
            pass: passIdx + 1, totalPasses,
            execIndex: execNum, execTotal, note: [filterNote, ...notes].filter(Boolean).join(' | '),
            snapshot: makeSnap(curState, passIdx),
            liveForecast: projectForecast(nextIdx < order.length ? passIdx : passIdx + 1, nextIdx < order.length ? nextIdx : 0, orderIdx),
          });
        }
        return;
      }

      // 3. SIGNAL / MOD-attack branch
      // Si es una Hibrida FILTER + SIGNAL, aplica primero su mitad FILTER antes de preparar el disparo
      if (typeof def.onPreSignalFilter === 'function') {
        const preFilterNote = def.onPreSignalFilter(baseCtx);
        if (preFilterNote) helpers.addNote(preFilterNote);
        if (curState.onFilterCharge > 0 && !def.skipPreFilterCharge) {
          helpers.addCharge(curState.onFilterCharge);
          helpers.addNote(`+${curState.onFilterCharge} CHG`);
        }
        if (headDef && typeof headDef.onAfterFilter === 'function') headDef.onAfterFilter(baseCtx);
        for (const m of mods) {
          if (typeof m.onAfterFilter === 'function') m.onAfterFilter(baseCtx);
        }
        for (const hw of hardware) {
          if (typeof hw.onAfterFilter === 'function') hw.onAfterFilter(baseCtx);
        }
        if (encounter && typeof encounter.onAfterFilter === 'function') encounter.onAfterFilter(baseCtx);
      }

      const bStats = inst.bonusStats || { base: 0, hits: 0, mult: 0 };
      const cardSets = getCardSets(def);
      const echoKey = typeof def.getEchoKey === 'function' ? def.getEchoKey(baseCtx) : inst.cardId;

      const shot = {
        base: def.base[r] + (bStats.base || 0),
        hits: Math.max(1, def.hits[r] + (bStats.hits || 0) + Math.floor(curState.bandwidth / curState.bwDivisor)),
        flat: curState.globalFlat,
        mult: curState.globalMult + (bStats.mult || 0) + (rewindBonusMult || 0),
        retainChargeRatio: 0,
        chargeMultFactor: 1,
        effectiveMult: 0,
        perHitBase: 1,
        output: 0,
        displayMult: 1,
        shieldJustBroke: false,
      };
      const ctx = { ...baseCtx, shot, echoKey };

      // 3a. Head, Mod, Hardware & Encounter onBeforeFire hooks
      if (headDef && typeof headDef.onBeforeFire === 'function') headDef.onBeforeFire(ctx);
      for (const m of mods) {
        if (typeof m.onBeforeFire === 'function') m.onBeforeFire(ctx);
      }
      for (const hw of hardware) {
        if (typeof hw.onBeforeFire === 'function') hw.onBeforeFire(ctx);
      }
      if (encounter && typeof encounter.onBeforeFire === 'function') encounter.onBeforeFire(ctx);

      // 3b. Global passive buffs
      if (curState.preAmpGain > 0) helpers.addGain(curState.preAmpGain);

      if (curState.nextSignalFlat > 0) {
        const inc = typeof def.onReceiveRelayFlat === 'function'
          ? def.onReceiveRelayFlat(curState.nextSignalFlat, ctx)
          : curState.nextSignalFlat;
        shot.flat += inc;
        helpers.addNote(`Relevo +${inc}`);
        curState.nextSignalFlat = 0;
      }
      if (curState.nextSignalMult > 0) {
        shot.mult += curState.nextSignalMult;
        helpers.addNote(`Relevo +${Math.round(curState.nextSignalMult * 100)}%`);
        curState.nextSignalMult = 0;
      }
      if (curState.dupMult > 0 && ((curState.nameCounts[inst.cardId] || 0) >= 2 || inst.rank >= 2)) {
        shot.mult += curState.dupMult;
      }
      if (curState.echoBonusByName[echoKey]) shot.mult += curState.echoBonusByName[echoKey];
      if (Array.isArray(def.hybridParts)) {
        for (const partId of def.hybridParts) {
          if (partId !== echoKey && curState.echoBonusByName[partId]) {
            shot.mult += curState.echoBonusByName[partId];
          }
        }
      }
      for (const sKey of cardSets) {
        if (curState.setEchoBonus[sKey]) shot.mult += curState.setEchoBonus[sKey];
      }

      // 3c. Card onBeforeFire hook
      if (typeof def.onBeforeFire === 'function') def.onBeforeFire(ctx);

      // 3d. Positional / multi-hit / CHARGE resolution
      if (isOutro && curState.outroBonusMult > 0) shot.mult += curState.outroBonusMult;
      if (shot.hits >= 2 && curState.multiHitMult > 0) shot.mult += curState.multiHitMult;

      if (curState.charge > 0) {
        shot.mult += curState.charge * curState.chargeValue * shot.chargeMultFactor;
        helpers.addNote(`CHG x${curState.charge}`);
        curState.charge = shot.retainChargeRatio > 0 ? Math.floor(curState.charge * shot.retainChargeRatio) : 0;
        if (shot.retainChargeRatio > 0 && curState.charge > 0) helpers.addNote(`Retuvo ${curState.charge} CHG`);
      }

      shot.effectiveMult = Math.max(-0.6, shot.mult);

      // 3e. Head multiplier transform hook
      if (headDef && typeof headDef.onTransformMult === 'function') headDef.onTransformMult(ctx);

      // 3f. Base output calculation
      shot.perHitBase = Math.max(1, shot.base + shot.flat + curState.gain);
      shot.output = shot.perHitBase * shot.hits * (1 + shot.effectiveMult);
      shot.displayMult = 1 + shot.effectiveMult;

      // 3g. onModifyDamage hooks (Card -> Head -> Mods -> Hardware -> Encounter)
      if (typeof def.onModifyDamage === 'function') def.onModifyDamage(ctx);
      if (headDef && typeof headDef.onModifyDamage === 'function') headDef.onModifyDamage(ctx);
      for (const m of mods) {
        if (typeof m.onModifyDamage === 'function') m.onModifyDamage(ctx);
      }
      for (const hw of hardware) {
        if (typeof hw.onModifyDamage === 'function') hw.onModifyDamage(ctx);
      }
      if (encounter && typeof encounter.onModifyDamage === 'function') encounter.onModifyDamage(ctx);

      curState.totalHitsLanded += shot.hits;
      shot.output = Number.isFinite(shot.output) ? Math.max(0, Math.round(shot.output)) : Number.MAX_SAFE_INTEGER;
      curState.totalLumens += shot.output;

      // 3h. onAfterFire hooks (Head -> Card -> Mods -> Hardware -> Encounter)
      if (headDef && typeof headDef.onAfterFire === 'function') headDef.onAfterFire(ctx);
      if (typeof def.onAfterFire === 'function') def.onAfterFire(ctx);
      for (const m of mods) {
        if (typeof m.onAfterFire === 'function') m.onAfterFire(ctx);
      }
      for (const hw of hardware) {
        if (typeof hw.onAfterFire === 'function') hw.onAfterFire(ctx);
      }
      if (encounter && typeof encounter.onAfterFire === 'function') encounter.onAfterFire(ctx);

      const hasEchoTag = def.tags?.includes('ECHO') || mods.some((m) => m.grantEchoTag);
      if (hasEchoTag && !def.excludeFromEchoPool) {
        curState.totalEchoDamage += shot.output;
      }

      curState.prevActivations += 1;
      curSlotStats[slot].totalDamage += shot.output;
      curSlotStats[slot].lastDamage = shot.output;
      curSlotStats[slot].hits = shot.hits;
      curSlotStats[slot].mult = Number(Math.max(0.1, shot.displayMult).toFixed(2));
      curSlotStats[slot].triggers += 1;
      curSlotStats[slot].fired = true;

      if (!dryRun && stepsOut) {
        const nextIdx = orderIdx + 1;
        stepsOut.push({
          slot, cardId: def.id, cardName: def.name, set: def.set, headId,
          headName: headDef ? getHeadShortName(headId, headInst?.rank || 1) : null,
          rank: inst.rank, kind: 'signal', lumens: shot.output, effectiveMult: curSlotStats[slot].mult,
          hits: shot.hits, shieldJustBroke: shot.shieldJustBroke,
          pass: passIdx + 1, totalPasses,
          execIndex: execNum, execTotal, note: notes.join(' | ') || `${shot.hits}x golpe`,
          snapshot: makeSnap(curState, passIdx),
          liveForecast: projectForecast(nextIdx < order.length ? passIdx : passIdx + 1, nextIdx < order.length ? nextIdx : 0, curLastFired),
        });
      }
    };

    let lastFiredOrderIdx = initialLastFiredOrderIdx;
    for (let passIdx = startPass; passIdx < totalPasses; passIdx++) {
      const fromIdx = passIdx === startPass ? startOrderIdx : 0;
      if (passIdx > startPass) {
        // Transicion automatica LADO A -> LADO B: conserva recursos escalados, reinicia usos de rebobinador
        for (const k of Object.keys(curState.usedFlags)) {
          if (k.startsWith('rewind_used_')) delete curState.usedFlags[k];
        }
        curState.extraTriggers = Array(6).fill(0);
        if (!dryRun && stepsOut) {
          stepsOut.push({
            slot: 0, cardId: null, kind: 'pass_flip', set: 'relay', pass: passIdx + 1, totalPasses,
            note: `LADO B // VUELTA ${passIdx + 1}`,
            snapshot: makeSnap(curState, passIdx),
            liveForecast: projectForecast(passIdx, 0, -1),
          });
        }
        lastFiredOrderIdx = -1;
      }

      for (let orderIdx = fromIdx; orderIdx < order.length; orderIdx++) {
        const slot = order[orderIdx], inst = line[slot];

        if (isSlotBlocked(encounter, run, slot)) {
          if (inst) {
            curSlotStats[slot].fired = true;
            if (!dryRun && stepsOut) {
              const bDef = getCardDef(inst.cardId);
              const nextIdx = orderIdx + 1;
              stepsOut.push({
                slot, cardId: inst.cardId, cardName: bDef?.name || 'Cinta', set: bDef?.set || 'general',
                kind: 'blocked', lumens: 0, pass: passIdx + 1, totalPasses,
                note: slot >= (run.runMods?.maxDeckSlots || 6) ? 'SLOT SELLADO' : 'BLOQUEADO POR JEFE',
                snapshot: makeSnap(curState, passIdx),
                liveForecast: projectForecast(nextIdx < order.length ? passIdx : passIdx + 1, nextIdx < order.length ? nextIdx : 0, lastFiredOrderIdx),
              });
            }
          }
          if (!curState.syncBridgeFilters) curState.syncActive = false;
          continue;
        }

        if (!inst) {
          if (!curState.syncBridgeFilters) curState.syncActive = false;
          continue;
        }
        const def = getCardDef(inst.cardId);
        if (!def || def.tags?.includes('PATCH')) continue;

        const headInst = heads[slot] || null;
        const headDef = headInst ? getHeadDef(headInst.headId) : null;
        const hr = headRankIdx(headInst?.rank || 1);
        const mods = resolveCardMods(inst);

        let bonusExec = 0;
        if (headDef && typeof headDef.getExtraExecutions === 'function') {
          bonusExec += headDef.getExtraExecutions({ run, state: curState, slot, inst, def, headInst, hr });
        }
        for (const m of mods) {
          if (typeof m.getExtraExecutions === 'function') {
            bonusExec += m.getExtraExecutions({ run, state: curState, slot, inst, def });
          }
        }

        const baseExec = (inst.rank >= 4 ? 2 : 1) + bonusExec;
        let totalExecutions = Math.min(maxCap, baseExec + curState.extraTriggers[slot]);

        for (let exec = 0; exec < totalExecutions; exec++) {
          totalExecutions = Math.min(maxCap, baseExec + curState.extraTriggers[slot]);
          executeSingleActivation(slot, orderIdx, passIdx, exec + 1, totalExecutions, false, 0, orderIdx);
        }

        if (headDef && typeof headDef.onAfterSlotExecutions === 'function') {
          headDef.onAfterSlotExecutions({
            run, state: curState, encounter, boss: encounter, order, orderIdx, slot, inst, def, headInst, hr, lastFiredOrderIdx,
            retriggerPreviousSlot({ count = 1, bonusMult = 0 } = {}) {
              if (lastFiredOrderIdx === -1) return;
              const prevSlot = order[lastFiredOrderIdx];
              for (let rw = 0; rw < count; rw++) {
                if (curSlotStats[prevSlot].triggers >= maxCap) break;
                if (!dryRun && stepsOut) {
                  const nextIdx = orderIdx + 1;
                  stepsOut.push({
                    slot, targetSlot: prevSlot, cardId: null, kind: 'rewind', set: 'loop',
                    pass: passIdx + 1, totalPasses,
                    note: `REBOBINADOR -> Slot 0${prevSlot + 1}`,
                    snapshot: makeSnap(curState, passIdx),
                    liveForecast: projectForecast(nextIdx < order.length ? passIdx : passIdx + 1, nextIdx < order.length ? nextIdx : 0, orderIdx),
                  });
                }
                executeSingleActivation(prevSlot, lastFiredOrderIdx, passIdx, rw + 1, count, true, bonusMult, orderIdx);
              }
            },
          });
        }

        curState.prevSlotsFired += 1;
        lastFiredOrderIdx = orderIdx;
      }
    }
  }

  // Initial dry-run forecast across all passes
  const dryInitState = cloneCombatState(state);
  const dryInitStats = cloneSlotStats(slotStats);
  runSimulationEngine({
    curState: dryInitState,
    curSlotStats: dryInitStats,
    startPass: 0,
    startOrderIdx: 0,
    initialLastFiredOrderIdx: -1,
    dryRun: true,
    stepsOut: null,
  });

  const initialForecast = Array.from({ length: 6 }, (_, s) => {
    const inst = line[s];
    if (!inst) return null;
    const def = getCardDef(inst.cardId);
    if (!def) return null;
    const src = dryInitStats[s];
    return {
      effectiveCardId: inst.cardId,
      damage: src.isBlocked ? 0 : src.totalDamage,
      mult: src.mult,
      hits: src.hits,
      triggers: src.triggers,
      baseDamage: src.baseDamage,
      type: def.type,
      filterBadge: src.filterBadge,
      isBlocked: src.isBlocked,
      fired: false,
    };
  });

  const steps = preCombatEvents.map((ev) => ({ ...ev, liveForecast: initialForecast }));

  // Live combat execution
  runSimulationEngine({
    curState: state,
    curSlotStats: slotStats,
    startPass: 0,
    startOrderIdx: 0,
    initialLastFiredOrderIdx: -1,
    dryRun: false,
    stepsOut: steps,
  });

  return {
    isReversed,
    totalPasses,
    bwDivisor,
    totalLumens: state.totalLumens,
    creditsEarned: state.creditsEarned,
    freeRerollsEarned: state.freeRerollsEarned,
    grantVipShop: state.grantVipShop,
    permGainEarned: state.permGainEarned,
    permBwEarned: state.permBwEarned,
    slotStats,
    initialForecast,
    totals: {
      peakGain: state.peakGain,
      finalGain: state.gain,
      peakCharge: state.peakCharge,
      totalCharge: state.totalChargeGenerated,
      peakSync: state.peakSync,
      finalSync: state.syncStacks,
      finalBandwidth: state.bandwidth,
      totalHits: state.totalHitsLanded,
    },
    steps,
  };
}
