import { getCardDef, rankIdx } from '../data/cards.js';
import { getHeadDef, getHeadShortName, headRankIdx } from '../data/heads.js';

const MAX_TRIGGERS_PER_SLOT = 99;
const MAX_RESOURCE = 9999;
const MAX_CARD_OUTPUT = 9999999;

export function formatCompactNum(n) {
  const num = Math.round(n || 0);
  if (num >= 1000000) return `${(num / 1000000).toFixed(num >= 10000000 ? 1 : 2)}M`;
  if (num >= 10000) return `${(num / 1000).toFixed(1)}K`;
  return num.toLocaleString();
}

function getFilterBadgeText(def, r, isIntro) {
  switch (def.id) {
    case 'lumen_bias': return `+${def.params.globalFlat[r]} LM`;
    case 'spectral_wash': return `+${Math.round((isIntro ? def.params.introMult[r] : def.params.globalMult[r]) * 100)}%`;
    case 'pre_amp_bus': return `+${def.params.onSignalGain[r]} GN`;
    case 'harmonic_boost': return `+${Math.round((isIntro ? def.params.introAmp[r] : def.params.amp[r]) * 100)}% GN`;
    case 'feedback_doubler': return `x${(1 + def.params.multGain[r]).toFixed(2)} GN`;
    case 'static_charge':
    case 'capacitor_bank': return `+${def.params.charge[r]} CHG`;
    case 'signal_bus': return `+${def.params.onFilterCharge[r]} BUS`;
    case 'auto_rewind': return `+${def.params.extraTriggers[r]} REW`;
    case 'voltage_multiplier': return `+${Math.round(def.params.chargeStepBonus[r] * 100)}% CHG`;
    case 'daisy_booster': return `x${def.params.syncMult[r]} SNC`;
    case 'clock_directive': return `+${def.params.tempBw[r]} BW`;
    case 'bitrate_converter': return `${Math.round(def.params.convRatio[r] * 100)}% BW`;
    case 'smelt_deck': return `+${Math.round(def.params.dupMult[r] * 100)}% ECO`;
    case 'mirror_dub': return 'CLONE';
    default: return 'BUFF';
  }
}

export function simulatePlayback(run) {
  const boss = run.roundEncounter?.isBoss ? run.roundEncounter : null;
  const isReversed = boss?.id === 'reverse_read';
  const order = isReversed ? [5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5];

  const line = run.deck.map((inst) => (inst ? { ...inst } : null));
  const heads = (run.deckHeads || Array(6).fill(null)).map((h) => (h ? { ...h, rank: h.rank || 1 } : null));
  const cloneEvents = [];

  for (let idx = 0; idx < order.length; idx++) {
    const slot = order[idx];
    const c = line[slot];
    if (c && c.cardId === 'mirror_dub') {
      const prevSlot = idx > 0 ? order[idx - 1] : -1;
      if (prevSlot !== -1 && line[prevSlot]) {
        const prev = line[prevSlot];
        c.cardId = prev.cardId;
        c.rarity = prev.rarity || getCardDef(prev.cardId)?.rarity || 1;
        c.clonedFrom = prev.cardId;
        cloneEvents.push({
          slot, kind: 'clone', cardId: 'mirror_dub', effectiveCardId: prev.cardId,
          set: getCardDef(prev.cardId)?.set || 'general',
          text: `Mirror Dub copio a ${getCardDef(prev.cardId).name}`,
        });
      }
    }
  }

  const nameCounts = {};
  const distinctSets = new Set();
  line.forEach((c, idx) => {
    if (!c) return;
    nameCounts[c.cardId] = (nameCounts[c.cardId] || 0) + 1;
    if (!(boss?.id === 'dead_slot' && idx === boss.disabledSlot)) {
      const d = getCardDef(c.cardId);
      if (d?.set) distinctSets.add(d.set);
    }
  });
  const distinctSetCount = Math.max(1, distinctSets.size);

  let lastOccupiedOrderIdx = -1;
  for (let idx = order.length - 1; idx >= 0; idx--) {
    const s = order[idx];
    if (line[s] && !(boss?.id === 'dead_slot' && s === boss.disabledSlot)) {
      lastOccupiedOrderIdx = idx;
      break;
    }
  }
  const lastOccupiedSlot = lastOccupiedOrderIdx >= 0 ? order[lastOccupiedOrderIdx] : order[order.length - 1];

  const state = {
    totalLumens: 0, creditsEarned: 0, permGainEarned: 0, permBwEarned: 0,
    gain: run.permGain || 0, gainAmp: 0, preAmpGain: 0,
    charge: 0, chargeValue: 0.10, onFilterCharge: 0,
    bandwidth: run.permBandwidth || 0, multiHitMult: 0,
    globalFlat: 0, globalMult: 0, dupMult: 0,
    nextSignalFlat: 0, nextSignalMult: 0,
    syncActive: false, syncStacks: 0, syncGainMult: 1, syncBridgeFilters: false, outroBonusMult: 0,
    echoBonusByName: {}, setEchoBonus: {}, totalEchoDamage: 0,
    prevActivations: 0, prevSlotsFired: 0, totalHitsLanded: 0,
    shieldBroken: boss?.id !== 'hit_shield',
    extraTriggers: Array(6).fill(0), goldHeadProcs: Array(6).fill(0), rewindHeadUsed: Array(6).fill(false),
    peakGain: run.permGain || 0, peakCharge: 0, totalChargeGenerated: 0, peakSync: 0,
  };

  const slotStats = Array.from({ length: 6 }, (_, s) => {
    const inst = line[s];
    const def = inst ? getCardDef(inst.cardId) : null;
    const r = inst ? rankIdx(inst.rank) : 0;
    const baseDmg = def && (def.type === 'SIGNAL' || def.base[r] > 0) ? def.base[r] * def.hits[r] : 0;
    const baseHits = def ? def.hits[r] : 0;
    return {
      slot: s, cardId: run.deck[s]?.cardId || null, effectiveCardId: inst?.cardId || null,
      clonedFrom: inst?.clonedFrom || null, type: def?.type || null,
      baseDamage: baseDmg, baseHits, totalDamage: 0, lastDamage: baseDmg,
      hits: baseHits, mult: 1, triggers: 0,
      isBlocked: boss?.id === 'dead_slot' && s === boss.disabledSlot,
      filterBadge: def?.type === 'FILTER' ? getFilterBadgeText(def, r, order.indexOf(s) === 0) : (def?.tags.includes('PATCH') ? (def.params?.targetRank === 1 ? 'MK.I->II' : 'MK.II->III') : null),
      fired: false,
    };
  });

  const buildLiveForecast = (currentOrderIdx) => {
    const upcomingOrder = order.slice(currentOrderIdx + 1);
    const nextSignalSlot = upcomingOrder.find((s) => {
      if (boss?.id === 'dead_slot' && s === boss.disabledSlot) return false;
      const it = line[s]; if (!it) return false;
      const d = getCardDef(it.cardId);
      return d && d.type !== 'FILTER' && !d.tags.includes('PATCH');
    });

    return Array.from({ length: 6 }, (_, s) => {
      const st = slotStats[s], inst = line[s];
      if (!inst) return null;
      const def = getCardDef(inst.cardId);
      if (!def) return null;

      if (st.fired) {
        return {
          effectiveCardId: inst.cardId, damage: st.totalDamage, mult: st.mult, hits: st.hits,
          triggers: st.triggers, baseDamage: st.baseDamage, type: def.type,
          filterBadge: st.filterBadge, isBlocked: st.isBlocked, fired: true,
        };
      }

      const r = rankIdx(inst.rank);
      const oIdx = order.indexOf(s);
      const headInst = heads[s];
      const headId = headInst?.headId || null;
      const headDef = headId ? getHeadDef(headId) : null;
      const hr = headRankIdx(headInst?.rank || 1);

      const rawIntro = (oIdx === 0) || (headId === 'intro_override_head');
      const isIntro = boss?.id === 'intro_jam' ? false : rawIntro;
      const isOutro = (s === lastOccupiedSlot) || (headId === 'outro_override_head');
      const dualExtra = headId === 'dual_head' ? (headDef?.params.extraExec[hr] ?? 1) : 0;
      const baseExec = (inst.rank >= 4 ? 2 : 1) + dualExtra;
      const maxCap = boss?.id === 'trigger_cap' ? (boss.maxTriggers || 2) : MAX_TRIGGERS_PER_SLOT;
      const estTriggers = Math.min(maxCap, baseExec + state.extraTriggers[s]);

      if (def.type === 'FILTER' || def.tags.includes('PATCH')) {
        return {
          effectiveCardId: inst.cardId, damage: 0, mult: estTriggers, hits: 0, triggers: estTriggers,
          baseDamage: 0, type: def.type, filterBadge: getFilterBadgeText(def, r, isIntro),
          isBlocked: st.isBlocked, fired: false,
        };
      }

      let estBw = state.bandwidth + (headId === 'bandwidth_amp_head' ? headDef.params.tempBw[hr] : 0);
      let base = def.base[r], hits = def.hits[r] + Math.floor(estBw / 10);
      let flat = state.globalFlat, mult = state.globalMult, estGain = state.gain + state.preAmpGain;

      if (headId === 'gain_coil_head') estGain += Math.floor(headDef.params.gain[hr] * (1 + state.gainAmp));
      if (headId === 'pulse_split_head') hits += headDef.params.extraHits[hr];
      if (headId === 'dual_head') {
        mult += headDef.params.baseMult[hr];
        if (isIntro) mult += headDef.params.introMult[hr];
      }
      if (headId === 'intro_override_head') mult += headDef.params.bonusMult[hr];
      if (headId === 'outro_override_head') mult += headDef.params.bonusMult[hr];
      if (headId === 'overclock_burn_head' && (inst.rarity || def.rarity || 1) >= 2) mult += headDef.params.mult[hr];
      if (headId === 'spectrum_prism_head') mult += distinctSetCount * headDef.params.perSetMult[hr];
      if (headId === 'scrap_recycler_head') flat += Math.floor(estBw * headDef.params.bwFlatRatio[hr]);
      if (headId === 'chronos_loop_head') {
        const estPrev = Math.max(state.prevActivations, oIdx);
        mult += estPrev * headDef.params.perPrevMult[hr];
        if (estPrev >= 4) hits += headDef.params.bonusHits[hr];
      }

      if (state.dupMult > 0 && (nameCounts[inst.cardId] >= 2 || inst.rank >= 2)) mult += state.dupMult;

      const prevS = oIdx > 0 ? order[oIdx - 1] : -1;
      const echoKey = (def.id === 're_dub_bridge' && prevS !== -1 && line[prevS]) ? line[prevS].cardId : inst.cardId;
      if (state.echoBonusByName[echoKey]) mult += state.echoBonusByName[echoKey];
      if (state.setEchoBonus[def.set]) mult += state.setEchoBonus[def.set];

      const headChg = headId === 'charge_cap_head' ? headDef.params.charge[hr] : 0;
      if (s === nextSignalSlot) {
        if (state.nextSignalFlat > 0) flat += def.id === 'crystal_pulse' ? Math.floor(state.nextSignalFlat * 1.25) : state.nextSignalFlat;
        if (state.nextSignalMult > 0) mult += state.nextSignalMult;
        const effCharge = state.charge + headChg;
        if (effCharge > 0) mult += effCharge * state.chargeValue * (def.id === 'supernova_head' ? 2 : 1);
      } else if (headChg > 0) {
        mult += headChg * state.chargeValue * (def.id === 'supernova_head' ? 2 : 1);
      }

      if (def.id === 'cold_open' && isIntro) flat += def.params.introFlat[r];
      if (def.id === 'refraction_burst' && isOutro) flat += def.params.outroFlat[r];
      if (def.id === 'white_flare') mult += def.params.selfMult[r];
      if (def.id === 'prism_finale') mult += state.prevActivations * def.params.perPrev[r];
      if (def.id === 'analog_amp') estGain += Math.floor(def.params.gain[r] * (1 + state.gainAmp));
      if (def.id === 'deep_calibration') estGain += Math.floor(def.params.permGain[r] * (1 + state.gainAmp));
      if (def.id === 'five_track_array') flat += Math.floor(estGain / 10) * def.params.per10Gain[r];
      if (def.id === 'strobe_splitter') hits += Math.floor(estGain / def.params.gainPerHit);
      if (def.id === 'supernova_head' && isOutro) hits += 1;
      if (def.id === 'link_relay_a' && state.syncActive) hits += 1;
      if (def.id === 'bridge_deck' && state.syncActive) estGain += Math.floor(def.params.gain[r] * (1 + state.gainAmp));
      if (def.id === 'master_out' && state.syncStacks > 0) { mult += state.syncStacks * def.params.multPerSync[r]; hits += Math.floor(state.syncStacks / 3); }
      if (def.id === 'echo_fire') flat += Math.floor(estBw * def.params.bwScale[r]);
      if (def.id === 're_dub_bridge') mult += (run.totalMerges || 0) * def.params.perMerge[r];
      if (def.id === 'chromatic_burn') flat += Math.floor(state.totalEchoDamage * def.params.absorbRatio[r]);

      if (isOutro && state.outroBonusMult > 0) mult += state.outroBonusMult;
      if (hits >= 2 && state.multiHitMult > 0) mult += state.multiHitMult;

      let effMult = Math.max(-0.6, mult);
      if (headId === 'prism_pass_head') effMult = 0;

      const perHit = Math.max(1, base + flat + estGain);
      let dmg = 0;
      if (def.id === 'infinite_tape') {
        const ramp = def.params.rampPerHit[r];
        for (let h = 0; h < hits; h++) dmg += perHit * (1 + effMult + h * ramp);
      } else {
        dmg = perHit * hits * (1 + effMult);
      }

      let displayMult = 1 + effMult;
      if (headId === 'outro_amp_head' && isOutro) {
        const occupiedBefore = order.slice(0, oIdx).filter((ps) => line[ps] && !(boss?.id === 'dead_slot' && ps === boss.disabledSlot)).length;
        const p = Math.max(state.prevSlotsFired, occupiedBefore);
        const tierTable = headDef.params.tiers[hr];
        const factor = p >= 4 ? tierTable[3] : p === 3 ? tierTable[2] : p === 2 ? tierTable[1] : tierTable[0];
        dmg *= factor; displayMult *= factor;
      }
      if (boss?.id === 'hit_shield' && !state.shieldBroken && (state.totalHitsLanded + hits) < (boss.shieldHits || 6)) {
        dmg *= 0.55; displayMult *= 0.55;
      }

      dmg = Math.min(MAX_CARD_OUTPUT, Math.max(0, Math.round(dmg * estTriggers)));
      return {
        effectiveCardId: inst.cardId, damage: st.isBlocked ? 0 : dmg,
        mult: Number(Math.max(0.1, displayMult).toFixed(2)), hits, triggers: estTriggers,
        baseDamage: st.baseDamage, type: def.type, filterBadge: null, isBlocked: st.isBlocked, fired: false,
      };
    });
  };

  const initialForecast = buildLiveForecast(-1);
  const steps = cloneEvents.map((ev) => ({ ...ev, liveForecast: initialForecast }));

  const addGain = (raw) => {
    const gained = Math.floor(raw * (1 + state.gainAmp));
    state.gain = Math.min(MAX_RESOURCE, state.gain + gained);
    if (state.gain > state.peakGain) state.peakGain = state.gain;
    return gained;
  };
  const addCharge = (raw) => {
    state.charge = Math.min(MAX_RESOURCE, state.charge + raw);
    state.totalChargeGenerated += raw;
    if (state.charge > state.peakCharge) state.peakCharge = state.charge;
  };
  const addSync = (raw) => {
    state.syncStacks += raw;
    if (state.syncStacks > state.peakSync) state.peakSync = state.syncStacks;
  };

  const makeSnap = () => ({
    totalLumens: state.totalLumens, gain: state.gain, charge: state.charge,
    sync: state.syncStacks, bandwidth: state.bandwidth,
    hitsLanded: state.totalHitsLanded, shieldBroken: state.shieldBroken,
  });

  const executeSingleActivation = (slot, orderIdx, execNum, execTotal, isRewindEcho = false, rewindBonusMult = 0) => {
    const inst = line[slot];
    if (!inst) return;
    const def = getCardDef(inst.cardId);
    if (!def || def.tags.includes('PATCH')) return;

    const headInst = heads[slot] || null;
    const headId = headInst ? headInst.headId : null;
    const headDef = headId ? getHeadDef(headId) : null;
    const hr = headRankIdx(headInst?.rank || 1);
    const r = rankIdx(inst.rank);

    const rawIntro = (orderIdx === 0) || (headId === 'intro_override_head');
    const isIntro = boss?.id === 'intro_jam' ? false : rawIntro;
    const isOutro = (slot === lastOccupiedSlot) || (headId === 'outro_override_head');

    const headNotes = [];
    if (isRewindEcho) headNotes.push(rewindBonusMult > 0 ? `REBOBINADO +${Math.round(rewindBonusMult * 100)}%` : 'REBOBINADO');
    if (headId === 'gold_read_head' && state.goldHeadProcs[slot] < 2) {
      const cr = headDef.params.credits[hr];
      state.goldHeadProcs[slot] += 1; state.creditsEarned += cr; headNotes.push(`Lector +${cr} CR`);
    }
    if (headId === 'gain_coil_head') { const g = addGain(headDef.params.gain[hr]); headNotes.push(`Bobina +${g} GAIN`); }
    if (headId === 'charge_cap_head') { const c = headDef.params.charge[hr]; addCharge(c); headNotes.push(`Condensador +${c} CHG`); }
    if (headId === 'sync_anchor_head') {
      const sa = headDef.params.syncAdd[hr];
      state.syncActive = true; addSync(sa * state.syncGainMult); headNotes.push(`Ancla SYNC +${sa}`);
    }
    if (headId === 'bandwidth_amp_head') {
      const bw = headDef.params.tempBw[hr];
      state.bandwidth = Math.min(MAX_RESOURCE, state.bandwidth + bw);
      headNotes.push(`Amp +${bw} BW`);
    }

    if (def.type === 'FILTER') {
      if (!state.syncBridgeFilters && def.id !== 'daisy_booster' && headId !== 'sync_anchor_head') state.syncActive = false;
      let note = '';
      switch (def.id) {
        case 'lumen_bias': { const v = def.params.globalFlat[r]; state.globalFlat += v; note = `+${v} planos`; break; }
        case 'spectral_wash': { const v = isIntro ? def.params.introMult[r] : def.params.globalMult[r]; state.globalMult += v; note = `+${Math.round(v * 100)}% mult`; break; }
        case 'pre_amp_bus': { const v = def.params.onSignalGain[r]; state.preAmpGain += v; note = `+${v} GAIN por SIGNAL`; break; }
        case 'harmonic_boost': { const v = isIntro ? def.params.introAmp[r] : def.params.amp[r]; state.gainAmp += v; note = `+${Math.round(v * 100)}% GAIN amp`; break; }
        case 'feedback_doubler': { const a = addGain(Math.floor(state.gain * def.params.multGain[r])); note = `GAIN +${a}`; break; }
        case 'static_charge':
        case 'capacitor_bank': { const c = def.params.charge[r]; addCharge(c); note = `+${c} CHARGE`; break; }
        case 'signal_bus': { const c = def.params.onFilterCharge[r]; state.onFilterCharge += c; note = `Bus +${c} CHG`; break; }
        case 'auto_rewind': {
          const extra = def.params.extraTriggers[r];
          const nextSlot = orderIdx + 1 < order.length ? order[orderIdx + 1] : -1;
          if (nextSlot !== -1) { state.extraTriggers[nextSlot] = Math.min(MAX_TRIGGERS_PER_SLOT, state.extraTriggers[nextSlot] + extra); note = `Rewind -> 0${nextSlot + 1}`; }
          else { note = 'Sin cinta sig.'; }
          break;
        }
        case 'voltage_multiplier': { state.chargeValue += def.params.chargeStepBonus[r]; note = `CHG ${Math.round(state.chargeValue * 100)}%`; break; }
        case 'daisy_booster': { state.syncGainMult = Math.max(state.syncGainMult, def.params.syncMult[r]); state.syncBridgeFilters = true; note = `SYNC x${state.syncGainMult}`; break; }
        case 'clock_directive': { state.bandwidth = Math.min(MAX_RESOURCE, state.bandwidth + def.params.tempBw[r]); state.multiHitMult += def.params.multiHitMult[r]; note = `+${def.params.tempBw[r]} BW`; break; }
        case 'bitrate_converter': { const a = addGain(Math.floor(state.bandwidth * def.params.convRatio[r])); note = `BW -> +${a} GAIN`; break; }
        case 'smelt_deck': { state.dupMult += def.params.dupMult[r]; note = `+${Math.round(def.params.dupMult[r] * 100)}% copias`; break; }
        default: note = 'Filtro aplicado';
      }

      if (state.onFilterCharge > 0 && def.id !== 'signal_bus') { addCharge(state.onFilterCharge); note += ` (+${state.onFilterCharge} CHG)`; }
      if (headId === 'echo_mirror_head') {
        const em = headDef.params.echoMult[hr];
        state.setEchoBonus[def.set] = (state.setEchoBonus[def.set] || 0) + em;
        headNotes.push(`Eco +${Math.round(em * 100)}%`);
      }
      if (headId === 'filter_overdrive_head') {
        const gm = headDef.params.globalMult[hr];
        const gn = addGain(headDef.params.gain[hr]);
        state.globalMult += gm;
        headNotes.push(`Acel. +${Math.round(gm * 100)}% / +${gn} GN`);
      }
      if (boss?.id === 'filter_drain') { state.globalMult -= 0.20; headNotes.push('JEFE -20%'); }

      state.prevActivations += 1;
      slotStats[slot].triggers += 1;
      slotStats[slot].mult = slotStats[slot].triggers;
      slotStats[slot].filterBadge = getFilterBadgeText(def, r, isIntro);
      slotStats[slot].fired = true;

      steps.push({
        slot, cardId: def.id, cardName: def.name, set: def.set, headId, rank: inst.rank, kind: 'filter', lumens: 0,
        execIndex: execNum, execTotal, note: [note, ...headNotes].filter(Boolean).join(' | '),
        snapshot: makeSnap(), liveForecast: buildLiveForecast(orderIdx),
      });
      return;
    }

    let base = def.base[r], hits = def.hits[r] + Math.floor(state.bandwidth / 10);
    let flat = state.globalFlat, mult = state.globalMult + (rewindBonusMult || 0);
    const notes = [...headNotes];

    if (headId === 'pulse_split_head') { const eh = headDef.params.extraHits[hr]; hits += eh; notes.push(`+${eh} Hits`); }
    if (headId === 'dual_head') {
      const bm = headDef.params.baseMult[hr];
      if (bm > 0) { mult += bm; notes.push(`Dual +${Math.round(bm * 100)}%`); }
      if (isIntro) { const im = headDef.params.introMult[hr]; mult += im; notes.push(`Intro +${Math.round(im * 100)}%`); }
    }
    if (headId === 'intro_override_head' && headDef.params.bonusMult[hr] > 0) {
      const bm = headDef.params.bonusMult[hr];
      mult += bm; notes.push(`Intro +${Math.round(bm * 100)}%`);
    }
    if (headId === 'outro_override_head' && headDef.params.bonusMult[hr] > 0) {
      const bm = headDef.params.bonusMult[hr];
      mult += bm; notes.push(`Outro +${Math.round(bm * 100)}%`);
    }
    if (headId === 'overclock_burn_head' && (inst.rarity || def.rarity || 1) >= 2) {
      const om = headDef.params.mult[hr];
      mult += om; notes.push(`Overclock +${Math.round(om * 100)}%`);
    }
    if (headId === 'spectrum_prism_head') {
      const sm = distinctSetCount * headDef.params.perSetMult[hr];
      mult += sm; notes.push(`Espectro x${distinctSetCount} (+${Math.round(sm * 100)}%)`);
    }
    if (headId === 'scrap_recycler_head' && state.bandwidth > 0) {
      const bf = Math.floor(state.bandwidth * headDef.params.bwFlatRatio[hr]);
      flat += bf; notes.push(`Reciclador +${bf}`);
    }
    if (headId === 'chronos_loop_head') {
      const cm = state.prevActivations * headDef.params.perPrevMult[hr];
      if (cm > 0) { mult += cm; notes.push(`Cronos +${Math.round(cm * 100)}%`); }
      if (state.prevActivations >= 4) { const bh = headDef.params.bonusHits[hr]; hits += bh; notes.push(`+${bh}H`); }
    }

    if (state.preAmpGain > 0) addGain(state.preAmpGain);

    if (state.nextSignalFlat > 0) { const inc = def.id === 'crystal_pulse' ? Math.floor(state.nextSignalFlat * 1.25) : state.nextSignalFlat; flat += inc; notes.push(`Relevo +${inc}`); state.nextSignalFlat = 0; }
    if (state.nextSignalMult > 0) { mult += state.nextSignalMult; notes.push(`Relevo +${Math.round(state.nextSignalMult * 100)}%`); state.nextSignalMult = 0; }
    if (state.dupMult > 0 && (nameCounts[inst.cardId] >= 2 || inst.rank >= 2)) mult += state.dupMult;

    let echoKey = inst.cardId;
    const prevSlotInOrder = orderIdx > 0 ? order[orderIdx - 1] : -1;
    if (def.id === 're_dub_bridge' && prevSlotInOrder !== -1 && line[prevSlotInOrder]) echoKey = line[prevSlotInOrder].cardId;
    if (state.echoBonusByName[echoKey]) mult += state.echoBonusByName[echoKey];
    if (state.setEchoBonus[def.set]) mult += state.setEchoBonus[def.set];

    switch (def.id) {
      case 'cold_open': if (isIntro) { flat += def.params.introFlat[r]; notes.push('[INTRO]'); } break;
      case 'coin_op_tape': { const cr = def.params.credits[r]; state.creditsEarned += cr; notes.push(`+${cr} CR`); break; }
      case 'refraction_burst': if (isOutro) { flat += def.params.outroFlat[r]; notes.push('[OUTRO]'); } break;
      case 'white_flare': mult += def.params.selfMult[r]; notes.push('Flare'); break;
      case 'prism_finale': mult += state.prevActivations * def.params.perPrev[r]; notes.push(`${state.prevActivations} prev`); break;
      case 'analog_amp': { const g = addGain(def.params.gain[r]); notes.push(`+${g} GAIN`); break; }
      case 'deep_calibration': { const pg = def.params.permGain[r]; state.permGainEarned += pg; addGain(pg); notes.push(`+${pg} perm`); break; }
      case 'five_track_array': flat += Math.floor(state.gain / 10) * def.params.per10Gain[r]; break;
      case 'strobe_splitter': hits += Math.floor(state.gain / def.params.gainPerHit); break;
      case 'supernova_head': if (isOutro) { hits += 1; notes.push('[OUTRO]'); } break;
      case 'sync_clock': { state.syncActive = true; const a = def.params.syncAdd[r] * state.syncGainMult; addSync(a); notes.push(`SYNC +${a}`); break; }
      case 'link_relay_a': if (state.syncActive) { addSync(def.params.syncAdd[r] * state.syncGainMult); hits += 1; } break;
      case 'link_relay_b': if (state.syncActive) { addSync(def.params.syncAdd[r] * state.syncGainMult); state.outroBonusMult += def.params.outroMult[r]; } break;
      case 'bridge_deck': if (state.syncActive) { addSync(def.params.syncAdd[r] * state.syncGainMult); addGain(def.params.gain[r]); } break;
      case 'master_out': if (state.syncStacks > 0) { mult += state.syncStacks * def.params.multPerSync[r]; hits += Math.floor(state.syncStacks / 3); } break;
      case 'echo_fire': flat += Math.floor(state.bandwidth * def.params.bwScale[r]); break;
      case 're_dub_bridge': mult += (run.totalMerges || 0) * def.params.perMerge[r]; break;
      case 'chromatic_burn': flat += Math.floor(state.totalEchoDamage * def.params.absorbRatio[r]); break;
    }

    if (isOutro && state.outroBonusMult > 0) mult += state.outroBonusMult;
    if (hits >= 2 && state.multiHitMult > 0) mult += state.multiHitMult;

    if (state.charge > 0) {
      const dbl = def.id === 'supernova_head' ? 2 : 1;
      mult += state.charge * state.chargeValue * dbl;
      notes.push(`CHG x${state.charge}`);
      const cardRetain = def.id === 'flash_discharge' ? def.params.retainRatio[r] : 0;
      const headRetain = headId === 'prism_battery_head' ? headDef.params.retainRatio[hr] : 0;
      const retain = Math.max(cardRetain, headRetain);
      state.charge = retain > 0 ? Math.floor(state.charge * retain) : 0;
      if (headRetain > 0 && state.charge > 0) notes.push(`Bat. retuvo ${state.charge} CHG`);
    }

    let effectiveMult = Math.max(-0.6, mult);
    if (headId === 'prism_pass_head') {
      const passed = Math.max(headDef.params.minPass[hr], effectiveMult * headDef.params.passRatio[hr]);
      state.nextSignalMult += passed; notes.push(`Pasa +${Math.round(passed * 100)}%`); effectiveMult = 0;
    }

    const perHitBase = Math.max(1, base + flat + state.gain);
    let output = 0, displayMult = 1 + effectiveMult;
    if (def.id === 'infinite_tape') {
      const ramp = def.params.rampPerHit[r];
      for (let h = 0; h < hits; h++) output += perHitBase * (1 + effectiveMult + h * ramp);
      displayMult = 1 + effectiveMult + ((hits - 1) * ramp) * 0.5;
    } else {
      output = perHitBase * hits * (1 + effectiveMult);
    }

    if (headId === 'outro_amp_head' && isOutro) {
      const p = state.prevSlotsFired;
      const tierTable = headDef.params.tiers[hr];
      const factor = p >= 4 ? tierTable[3] : p === 3 ? tierTable[2] : p === 2 ? tierTable[1] : tierTable[0];
      output *= factor; displayMult *= factor; notes.push(`Cierre x${factor}`);
    }

    let shieldJustBroke = false;
    if (boss?.id === 'hit_shield') {
      const prevBroken = state.shieldBroken; state.totalHitsLanded += hits;
      if (!prevBroken) {
        if (state.totalHitsLanded >= (boss.shieldHits || 6)) { state.shieldBroken = true; shieldJustBroke = true; notes.push('ESCUDO ROTO'); }
        else { output *= 0.55; displayMult *= 0.55; notes.push(`Blindaje ${state.totalHitsLanded}/${boss.shieldHits || 6}`); }
      }
    } else { state.totalHitsLanded += hits; }

    output = Math.min(MAX_CARD_OUTPUT, Math.max(0, Math.round(output)));
    state.totalLumens += output;

    if (headId === 'gain_coil_head' && output >= 500) {
      const pg = headDef.params.permGain[hr];
      state.permGainEarned += pg; notes.push(`+${pg} GAIN perm`);
    }
    if (headId === 'scrap_recycler_head' && output >= 400) {
      const pbw = headDef.params.permBw[hr];
      state.permBwEarned += pbw; notes.push(`+${pbw} BW perm`);
    }
    if (headId === 'cascade_lens_head') {
      const c = Math.floor(output * headDef.params.ratio[hr]);
      state.nextSignalFlat += c; notes.push(`Cascada +${c}`);
    }
    if (headId === 'echo_mirror_head') {
      state.setEchoBonus[def.set] = (state.setEchoBonus[def.set] || 0) + headDef.params.echoMult[hr];
    }

    if (def.id === 'lead_in_beam') state.nextSignalFlat += def.params.nextFlat[r];
    if (def.id === 'overclock_relay') state.nextSignalMult += def.params.nextMult[r];
    if (def.id === 'optical_cascade') { state.nextSignalFlat += output; notes.push(`Relevo ${output.toLocaleString()}`); }
    if (def.id === 'prism_master' || def.tags.includes('ECHO')) {
      if (def.id === 'prism_master') state.echoBonusByName[echoKey] = (state.echoBonusByName[echoKey] || 0) + def.params.echoBoost[r];
      if (def.id !== 'chromatic_burn') state.totalEchoDamage += output;
    }

    state.prevActivations += 1;
    slotStats[slot].totalDamage += output;
    slotStats[slot].lastDamage = output;
    slotStats[slot].hits = hits;
    slotStats[slot].mult = Number(Math.max(0.1, displayMult).toFixed(2));
    slotStats[slot].triggers += 1;
    slotStats[slot].fired = true;

    steps.push({
      slot, cardId: def.id, cardName: def.name, set: def.set, headId,
      headName: headDef ? getHeadShortName(headId, headInst?.rank || 1) : null,
      rank: inst.rank, kind: 'signal', lumens: output, effectiveMult: slotStats[slot].mult, hits, shieldJustBroke,
      execIndex: execNum, execTotal, note: notes.join(' | ') || `${hits}x golpe`,
      snapshot: makeSnap(), liveForecast: buildLiveForecast(orderIdx),
    });
  };

  let lastFiredOrderIdx = -1;
  for (let orderIdx = 0; orderIdx < order.length; orderIdx++) {
    const slot = order[orderIdx], inst = line[slot];
    if (boss?.id === 'dead_slot' && slot === boss.disabledSlot) {
      if (inst) {
        slotStats[slot].fired = true;
        steps.push({ slot, cardId: inst.cardId, cardName: getCardDef(inst.cardId)?.name || 'Cinta', set: getCardDef(inst.cardId)?.set || 'general', kind: 'blocked', lumens: 0, note: 'BLOQUEADO POR JEFE', snapshot: makeSnap(), liveForecast: buildLiveForecast(orderIdx) });
      }
      state.syncActive = false; continue;
    }
    if (!inst) { state.syncActive = false; continue; }
    const def = getCardDef(inst.cardId);
    if (!def || def.tags.includes('PATCH')) continue;

    const headInst = heads[slot] || null;
    const headId = headInst?.headId || null;
    const headDef = headId ? getHeadDef(headId) : null;
    const hr = headRankIdx(headInst?.rank || 1);
    const dualExtra = headId === 'dual_head' ? (headDef?.params.extraExec[hr] ?? 1) : 0;
    const baseExec = (inst.rank >= 4 ? 2 : 1) + dualExtra;
    const maxCap = boss?.id === 'trigger_cap' ? (boss.maxTriggers || 2) : MAX_TRIGGERS_PER_SLOT;
    let totalExecutions = Math.min(maxCap, baseExec + state.extraTriggers[slot]);

    for (let exec = 0; exec < totalExecutions; exec++) {
      totalExecutions = Math.min(maxCap, baseExec + state.extraTriggers[slot]);
      executeSingleActivation(slot, orderIdx, exec + 1, totalExecutions, false, 0);
    }

    if (headId === 'rewind_head' && !state.rewindHeadUsed[slot] && lastFiredOrderIdx !== -1) {
      const prevSlot = order[lastFiredOrderIdx];
      const rewindCount = headDef.params.rewindCount[hr] || 1;
      const rewindMult = headDef.params.rewindMult[hr] || 0;
      state.rewindHeadUsed[slot] = true;
      for (let rw = 0; rw < rewindCount; rw++) {
        if (slotStats[prevSlot].triggers >= maxCap) break;
        steps.push({ slot, targetSlot: prevSlot, cardId: 'auto_rewind', kind: 'rewind', set: 'loop', note: `REBOBINADOR -> Slot 0${prevSlot + 1}`, snapshot: makeSnap(), liveForecast: buildLiveForecast(orderIdx) });
        executeSingleActivation(prevSlot, lastFiredOrderIdx, rw + 1, rewindCount, true, rewindMult);
      }
    }
    state.prevSlotsFired += 1;
    lastFiredOrderIdx = orderIdx;
  }

  return {
    isReversed,
    totalLumens: state.totalLumens, creditsEarned: state.creditsEarned,
    permGainEarned: state.permGainEarned, permBwEarned: state.permBwEarned,
    slotStats, initialForecast,
    totals: { peakGain: state.peakGain, finalGain: state.gain, peakCharge: state.peakCharge, totalCharge: state.totalChargeGenerated, peakSync: state.peakSync, finalSync: state.syncStacks, finalBandwidth: state.bandwidth, totalHits: state.totalHitsLanded },
    steps,
  };
}
