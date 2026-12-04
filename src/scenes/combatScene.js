import { store, $, addLog, getDominantDeckSet, getStepDelay } from '../state/gameStore.js';
import {
  assignRoundEncounter, getRoundMilestones, markModeCompleted,
  generateRewardOptions, applyRewardChoice, rollShop, saveRun, clearSavedRun, saveSettings,
} from '../engine/shop.js';
import { simulatePlayback, formatCompactNum } from '../engine/combat.js';
import {
  buildCardElement, updateCardPowerArc, formatPrismDescription, formatRarityTokens, spawnFloatingPop,
} from '../ui/boardUI.js';
import { renderTraitSidebar } from '../ui/traitSidebar.js';
import { showCardTooltip, showHardwareTooltip, hideCardTooltip } from '../ui/tooltipUI.js';
import { setGlossaryCombatSnapshot, bindGlossaryBadges } from '../ui/glossaryUI.js';
import { hideTutorial } from '../ui/tutorialOverlay.js';
import { getCardIconSvg, getSetEmblemSvg, UI_ICONS } from '../ui/cardIcons.js';
import { SET_META, getCardDef, isHybridCard, rankLabel } from '../data/cards.js';
import { getCardModDef, renderModIconSvg } from '../data/cardMods.js';
import { getHardwareDef, getSlotHardwareEnhancements, renderHardwareIconSvg } from '../data/hardware.js';
import { getHeadDef, getHeadShortName, headRankLabel, renderHeadIconSvg } from '../data/heads.js';
import { resolveEncounterDef } from '../data/bosses.js';
import { recordCombatProgress, recordRunFinished } from '../state/profileStore.js';
import {
  renderHearts, renderBossBanner, renderHardwareStrip, formatRoundPad, formatRoundLabel,
} from './planningScene.js';

function fmtBigNum(n) {
  const num = Math.round(n || 0);
  return num >= 1000000 ? formatCompactNum(num) : num.toLocaleString();
}

export function syncSpeedUI() {
  if ($('combat-speed-label')) $('combat-speed-label').textContent = `x${store.settings.speed}`;
  document.querySelectorAll('#pause-speed-selector button').forEach((btn) => { btn.classList.toggle('btn-active', Number(btn.dataset.speed) === store.settings.speed); });
}

export function setSpeed(val) {
  store.settings.speed = Math.min(4, Math.max(1, val));
  saveSettings(store.settings);
  syncSpeedUI();
}

function applyCombatForecastToRail(forecast) {
  const run = store.run;
  if (!forecast || !run) return;
  store.activeCombatForecast = forecast;
  const rail = $('combat-rail');
  if (!rail) return;
  for (let s = 0; s < 6; s++) {
    const cardEl = rail.children[s]?.querySelector('.tape-card');
    if (!cardEl || !run.deck[s] || !forecast[s]) continue;
    // Mantener la lectura de Mirror Dub (COPIA MK.x) hasta el instante en que se transforma visualmente
    if (cardEl.dataset.cardId === 'mirror_dub' && !cardEl.dataset.morphed && forecast[s].effectiveCardId !== 'mirror_dub') {
      continue;
    }
    const instForArc = cardEl.__combatInstance || run.deck[s];
    updateCardPowerArc(cardEl, instForArc, forecast[s]);
  }
}

export function renderCombatSceneShell() {
  const run = store.run;
  if (!run) return;
  const enc = resolveEncounterDef(run.roundEncounter || assignRoundEncounter(run));
  store.activeCombatForecast = Array(6).fill(null);

  if ($('tabletop-scene-title')) $('tabletop-scene-title').textContent = 'BATALLA';
  if ($('tabletop-deck-title')) $('tabletop-deck-title').textContent = 'REPRODUCCION AUTOMATICA EN VIVO';

  renderHearts($('plan-hearts'), run.lives, run.maxLives);
  if ($('plan-round')) $('plan-round').textContent = formatRoundLabel(run);
  const ms = getRoundMilestones(run);
  if ($('plan-quota')) $('plan-quota').textContent = `${ms[0].value.toLocaleString()} LM`;
  if ($('plan-credits')) $('plan-credits').textContent = `${run.credits} CR`;
  if ($('plan-rerolls')) $('plan-rerolls').textContent = `${run.freeRerolls}`;
  if ($('plan-next-shop')) $('plan-next-shop').textContent = `${run.shopEvery - (run.enemiesDefeated % run.shopEvery)} vict.`;
  if ($('plan-sets-label')) $('plan-sets-label').textContent = `SETS: ${run.enabledSets.map((s) => SET_META[s]?.label.toUpperCase() || s).join(' + ')}`;

  renderHardwareStrip($('plan-hardware-row'), $('plan-hw-count'), run, { interactive: false });
  renderBossBanner($('plan-boss-banner'));
  renderTraitSidebar($('plan-traits'), run);
  syncSpeedUI();

  const passBadge = $('combat-pass-badge');
  if (passBadge) {
    const passes = run.runMods?.combatPasses || 1;
    passBadge.classList.toggle('hidden', passes <= 1);
    passBadge.classList.remove('is-side-b');
    passBadge.textContent = 'LADO A // 1/2';
  }

  $('ms-val-1').textContent = fmtBigNum(ms[0].value);
  $('ms-val-2').textContent = fmtBigNum(ms[1].value);
  $('ms-val-3').textContent = fmtBigNum(ms[2].value);
  ['ms-node-1', 'ms-node-2', 'ms-node-3'].forEach((id) => $(id).classList.remove('reached'));
  $('combat-milestone-fill').style.width = '0%';
  $('combat-cur-lumens').textContent = '0';
  if ($('combat-quota-target')) $('combat-quota-target').textContent = fmtBigNum(ms[0].value);
  if ($('combat-quota-pct')) $('combat-quota-pct').textContent = '0%';
  if ($('combat-lumens-box')) $('combat-lumens-box').classList.remove('quota-met');
  $('live-gain').textContent = `${run.permGain} (perm +${run.permGain})`;
  $('live-charge').textContent = '0';
  $('live-sync').textContent = '0';
  $('live-bw').textContent = `${run.permBandwidth} (+${Math.floor(run.permBandwidth / 10)} hits)`;
  $('arena-hit-layer').innerHTML = '';
  setGlossaryCombatSnapshot({ gain: run.permGain, charge: 0, sync: 0, bandwidth: run.permBandwidth, bwDivisor: 10 });
  bindGlossaryBadges($('scene-planning'));

  const rail = $('combat-rail');
  rail.innerHTML = '';
  for (let i = 0; i < 6; i++) {
    const slotWrap = document.createElement('div');
    slotWrap.className = 'rail-slot';
    slotWrap.innerHTML = `<div class="rail-dmg-badge" id="rail-dmg-${i}">0</div>`;
    const card = run.deck[i];
    const cardDef = card ? getCardDef(card.cardId) : null;
    const headInst = (run.deckHeads || [])[i];
    const slotHws = getSlotHardwareEnhancements(run, i, {
      def: cardDef,
      headInst,
      isHybrid: cardDef ? isHybridCard(cardDef) : false,
    });
    if (slotHws.length > 0) {
      slotWrap.classList.add('slot-has-hw');
      const hwRow = document.createElement('div');
      hwRow.className = 'rail-hw-badges';
      slotHws.forEach((hw) => {
        const pip = document.createElement('span');
        pip.className = 'slot-hw-pip';
        pip.style.setProperty('--hw-c', hw.accent);
        pip.innerHTML = renderHardwareIconSvg(hw.id, 'slot-hw-svg');
        pip.addEventListener('mouseenter', () => showHardwareTooltip(pip, hw.id, i, 6));
        pip.addEventListener('mouseleave', hideCardTooltip);
        hwRow.appendChild(pip);
      });
      slotWrap.appendChild(hwRow);
    }
    if (card) {
      const cardEl = buildCardElement(card, { mode: 'combat', liveStats: null });
      cardEl.addEventListener('mouseenter', () => showCardTooltip(cardEl, card, i, 6, store.activeCombatForecast[i], { deckSlot: i }));
      cardEl.addEventListener('mouseleave', hideCardTooltip);
      slotWrap.appendChild(cardEl);
    } else {
      const empty = document.createElement('div');
      empty.className = 'slot'; empty.style.minHeight = '118px';
      empty.innerHTML = `<div class="slot-empty-hint">--</div>`;
      slotWrap.appendChild(empty);
    }
    if (headInst) {
      const hDef = getHeadDef(headInst.headId);
      if (hDef) {
        const hRank = headInst.rank || 1;
        const chip = document.createElement('div');
        chip.className = 'rail-head-chip';
        chip.style.setProperty('--hd-border', hDef.accent);
        chip.innerHTML = `${renderHeadIconSvg(hDef.id)}<span>${formatRarityTokens(getHeadShortName(hDef.id, hRank))}${hRank > 1 ? ` ${headRankLabel(hRank)}` : ''}</span>`;
        slotWrap.appendChild(chip);
      }
    }
    const num = document.createElement('div');
    num.className = 'rail-slot-num';
    num.textContent = `${i + 1}`;
    slotWrap.appendChild(num);
    rail.appendChild(slotWrap);
  }
  store.crystal3D.spawn(enc);
  store.cardFX.start();
}

function updateCombatMilestones(lumens, snap, prevTierRef) {
  const run = store.run, ms = getRoundMilestones(run);
  const bwDiv = snap.bwDivisor || 10;
  setGlossaryCombatSnapshot(snap);
  $('combat-cur-lumens').textContent = fmtBigNum(lumens);
  const minQuota = Math.max(1, ms[0].value);
  const quotaPct = Math.round((lumens / minQuota) * 100);
  if ($('combat-quota-target')) $('combat-quota-target').textContent = fmtBigNum(ms[0].value);
  if ($('combat-quota-pct')) $('combat-quota-pct').textContent = `${quotaPct}%`;
  if ($('combat-lumens-box')) $('combat-lumens-box').classList.toggle('quota-met', lumens >= ms[0].value);
  $('live-gain').textContent = `${snap.gain} (perm +${run.permGain})`;
  $('live-charge').textContent = snap.charge;
  $('live-sync').textContent = snap.sync;
  $('live-bw').textContent = `${snap.bandwidth} (+${Math.floor(snap.bandwidth / bwDiv)} hits)`;

  let pct = lumens <= ms[0].value ? (lumens / Math.max(ms[0].value, 1)) * 45 : lumens <= ms[1].value ? 45 + ((lumens - ms[0].value) / Math.max(ms[1].value - ms[0].value, 1)) * 27 : 72 + Math.min(1, (lumens - ms[1].value) / Math.max(ms[2].value - ms[1].value, 1)) * 28;
  $('combat-milestone-fill').style.width = `${Math.min(100, pct)}%`;

  const reachedNow = ms.filter((m) => lumens >= m.value).length;
  $('ms-node-1').classList.toggle('reached', reachedNow >= 1);
  $('ms-node-2').classList.toggle('reached', reachedNow >= 2);
  $('ms-node-3').classList.toggle('reached', reachedNow >= 3);
  store.crystal3D.setDamageRatio(lumens / Math.max(ms[0].value, 1));

  if (reachedNow > prevTierRef.tier) { prevTierRef.tier = reachedNow; store.audio.playUI('milestone', reachedNow); }
  return { reachedNow, ratio: lumens / Math.max(ms[0].value, 1) };
}

function spawnArenaDamage(text, isHighlight = false) {
  const layer = $('arena-hit-layer'), pop = document.createElement('div');
  pop.className = 'arena-big-pop';
  pop.style.left = `${50 + (Math.random() * 24 - 12)}%`;
  pop.style.top = `${36 + (Math.random() * 18 - 9)}%`;
  if (isHighlight) pop.style.color = '#facc15';
  pop.textContent = text;
  layer.appendChild(pop);
  setTimeout(() => pop.remove(), 960);
}

async function waitPausable(ms, token) {
  let elapsed = 0;
  while (elapsed < ms) { if (token !== store.combatToken) return false; await new Promise((r) => setTimeout(r, 24)); if (!store.isPaused) elapsed += 24; }
  return token === store.combatToken;
}

function buildCombatBreakdown(sim) {
  const run = store.run, total = Math.max(1, sim.totalLumens || 0), rows = [];
  for (let i = 0; i < 6; i++) {
    const inst = run.deck[i]; if (!inst) continue;
    const st = sim.slotStats?.[i]; if (!st) continue;
    const origDef = getCardDef(inst.cardId), effDef = getCardDef(st.effectiveCardId || inst.cardId);
    if (!origDef || !effDef) continue;
    const dmg = st.totalDamage || 0;
    const headInst = (run.deckHeads || [])[i] || null;
    rows.push({
      slot: i, cardId: effDef.id, name: st.clonedFrom ? `${origDef.name} (${effDef.name})` : origDef.name,
      set: effDef.set, rarity: isHybridCard(effDef) ? 0 : (inst.rarity || origDef.rarity || 1), isHybrid: isHybridCard(effDef), rank: inst.rank, type: effDef.type,
      mods: Array.isArray(inst.mods) ? [...inst.mods] : [],
      headId: headInst?.headId || null,
      headRank: headInst?.rank || 1,
      totalDamage: dmg, mult: st.mult || 1, hits: st.hits || 0, triggers: st.triggers || 0,
      filterBadge: st.filterBadge || null, isBlocked: !!st.isBlocked,
      pct: sim.totalLumens > 0 ? Math.round((dmg / total) * 100) : 0,
    });
  }
  return rows;
}

export async function runCombatSequence() {
  const run = store.run;
  if (!run || store.isPlayingCombat) return;
  hideTutorial();
  store.isPlayingCombat = true;
  const myToken = ++store.combatToken;

  const sim = simulatePlayback(run), rail = $('combat-rail'), arena = $('combat-arena'), slotTotals = Array(6).fill(0);
  const tierRef = { tier: 0 };
  let lastSlot = -1, stepCounter = 0;

  store.lastCombatGenre = getDominantDeckSet();
  store.audio.setCombatState({ setKey: store.lastCombatGenre, milestoneTier: 0, scoreRatio: 0 });
  applyCombatForecastToRail(sim.initialForecast);

  if (!(await waitPausable(650, myToken))) { store.isPlayingCombat = false; return; }

  for (const step of sim.steps) {
    if (myToken !== store.combatToken) { store.isPlayingCombat = false; return; }

    if (step.kind === 'pass_flip') {
      if (lastSlot !== -1) rail.children[lastSlot]?.classList.remove('active-slot');
      for (let s = 0; s < 6; s++) rail.children[s]?.classList.remove('spent');
      lastSlot = -1;
      const passBadge = $('combat-pass-badge');
      if (passBadge) {
        passBadge.classList.remove('hidden');
        passBadge.classList.add('is-side-b');
        passBadge.textContent = `LADO B // ${step.pass}/${step.totalPasses}`;
      }
      spawnArenaDamage('LADO B // SEGUNDA VUELTA!', true);
      store.audio.playUI('milestone', 1);
      store.backdrop.pulse(0.85);
      if (step.liveForecast) applyCombatForecastToRail(step.liveForecast);
      if (!(await waitPausable(getStepDelay(), myToken))) { store.isPlayingCombat = false; return; }
      continue;
    }

    const slotWrap = rail.children[step.slot], cardEl = slotWrap?.querySelector('.tape-card');
    const setKey = step.set || 'general', cardId = step.cardId || run.deck[step.slot]?.cardId;

    if (lastSlot !== -1 && lastSlot !== step.slot) { rail.children[lastSlot]?.classList.remove('active-slot'); rail.children[lastSlot]?.classList.add('spent'); }
    lastSlot = step.slot; slotWrap?.classList.remove('spent'); slotWrap?.classList.add('active-slot');

    if (step.kind === 'clone') {
      const srcSlotEl = typeof step.targetSlot === 'number' ? rail.children[step.targetSlot] : null;
      if (srcSlotEl) srcSlotEl.classList.add('mirror-source-flash');
      store.cardFX.spawnCardFX({ cardId: 'mirror_dub', set: setKey, slot: step.slot, kind: 'clone', railEl: rail, arenaEl: arena, targetSlot: step.targetSlot ?? null, isReversed: sim.isReversed });
      store.audio.playCardSFX('mirror_clone', setKey, stepCounter++);
      store.backdrop.pulse(0.5);

      if (cardEl && step.clonedInstance) {
        cardEl.classList.add('mirror-morph-out');
        const halfDelay = Math.max(140, Math.min(280, Math.round(getStepDelay() * 0.45)));
        if (!(await waitPausable(halfDelay, myToken))) {
          if (srcSlotEl) srcSlotEl.classList.remove('mirror-source-flash');
          store.isPlayingCombat = false;
          return;
        }
        const liveSlotForecast = step.liveForecast?.[step.slot] || sim.initialForecast?.[step.slot] || null;
        const morphedEl = buildCardElement(step.clonedInstance, { mode: 'combat', liveStats: liveSlotForecast });
        morphedEl.dataset.morphed = '1';
        morphedEl.__combatInstance = step.clonedInstance;
        morphedEl.classList.add('mirror-morph-in', 'is-mirror-copy');
        morphedEl.addEventListener('mouseenter', () => showCardTooltip(morphedEl, step.clonedInstance, step.slot, 6, store.activeCombatForecast[step.slot], { deckSlot: step.slot }));
        morphedEl.addEventListener('mouseleave', hideCardTooltip);
        cardEl.replaceWith(morphedEl);

        const copiedDef = getCardDef(step.clonedInstance.cardId);
        const copiedLabel = copiedDef ? `${copiedDef.name} ${rankLabel(step.rank)}` : `COPIA ${rankLabel(step.rank)}`;
        spawnFloatingPop(slotWrap, `-> ${copiedLabel}`, step.set || 'general');
      } else {
        spawnFloatingPop(slotWrap, 'MIRROR DUB', 'loop');
      }

      if (step.liveForecast) applyCombatForecastToRail(step.liveForecast);
      const remDelay = Math.max(180, Math.round(getStepDelay() * 0.65));
      const cont = await waitPausable(remDelay, myToken);
      if (srcSlotEl) srcSlotEl.classList.remove('mirror-source-flash');
      if (!cont) { store.isPlayingCombat = false; return; }
      continue;
    }

    if (step.kind === 'blocked' || step.kind === 'rewind') {
      spawnFloatingPop(slotWrap, step.kind === 'blocked' ? (step.note || 'BLOQUEADO') : 'REBOBINAR', step.kind === 'blocked' ? 'sync' : 'loop');
      if (step.kind !== 'blocked') {
        store.cardFX.spawnCardFX({ cardId, set: setKey, slot: step.slot, kind: step.kind, railEl: rail, arenaEl: arena, targetSlot: step.targetSlot ?? null, isReversed: sim.isReversed });
        store.audio.playCardSFX('rewind_warp', setKey, stepCounter);
      } else { store.audio.playUI('lose_life'); }
      if (step.liveForecast) applyCombatForecastToRail(step.liveForecast);
      store.backdrop.pulse(0.42);
      if (!(await waitPausable(getStepDelay(), myToken))) { store.isPlayingCombat = false; return; }
      continue;
    }

    if (cardEl) { cardEl.classList.remove('firing','fx-general','fx-relay','fx-gain','fx-loop','fx-sync','fx-scrap','fx-dub'); void cardEl.offsetWidth; cardEl.classList.add('firing', `fx-${setKey}`); }
    if (setKey === 'sync' && slotWrap) { slotWrap.classList.remove('slot-sync-pulse'); void slotWrap.offsetWidth; slotWrap.classList.add('slot-sync-pulse'); }

    store.audio.playCardSFX(cardId, setKey, stepCounter++);
    store.cardFX.spawnCardFX({ cardId, set: setKey, slot: step.slot, kind: step.kind, hits: step.hits || 1, railEl: rail, arenaEl: arena, isReversed: sim.isReversed });

    if (step.kind === 'signal') {
      slotTotals[step.slot] += step.lumens;
      const badge = $(`rail-dmg-${step.slot}`); if (badge) badge.textContent = `${fmtBigNum(slotTotals[step.slot])} LM`;
      slotWrap?.classList.add('has-output');
      const intensity = Math.min(1.0, 0.25 + Math.log10(step.lumens + 10) * 0.17);
      store.backdrop.pulse(intensity); store.crystal3D.hit(intensity, setKey);
      if (step.shieldJustBroke) { store.crystal3D.breakShield(); store.audio.playUI('shield_break'); spawnArenaDamage('ESCUDO ROTO!!', true); }
      spawnArenaDamage(`${fmtBigNum(step.lumens)}!!`);
    } else {
      store.backdrop.pulse(0.24); spawnFloatingPop(slotWrap, step.note.slice(0, 24), setKey);
    }

    if (step.liveForecast) applyCombatForecastToRail(step.liveForecast);

    const { reachedNow, ratio } = updateCombatMilestones(step.snapshot.totalLumens, step.snapshot, tierRef);
    if (setKey !== 'general') store.lastCombatGenre = setKey;
    store.audio.setCombatState({ setKey, milestoneTier: reachedNow, scoreRatio: ratio });

    if (!(await waitPausable(getStepDelay(), myToken))) { store.isPlayingCombat = false; return; }
  }

  if (lastSlot !== -1) { rail.children[lastSlot]?.classList.remove('active-slot'); rail.children[lastSlot]?.classList.add('spent'); }

  const ms = getRoundMilestones(run), reachedTiers = ms.filter((m) => sim.totalLumens >= m.value).length, passed = reachedTiers >= 1;
  if (passed) { store.crystal3D.shatter(); store.audio.playUI('shatter'); store.backdrop.pulse(1.3); if (!(await waitPausable(1350, myToken))) { store.isPlayingCombat = false; return; } }
  else { store.audio.playUI('lose_life'); if (!(await waitPausable(850, myToken))) { store.isPlayingCombat = false; return; } }

  run.credits += sim.creditsEarned;
  if (sim.freeRerollsEarned > 0) run.freeRerolls += sim.freeRerollsEarned;
  if (sim.grantVipShop) run.vipShop = true;
  run.permGain = Math.min(999999, run.permGain + sim.permGainEarned);
  run.permBandwidth = Math.min(999999, run.permBandwidth + (sim.permBwEarned || 0));
  run.peakCombatLumens = Math.max(run.peakCombatLumens || 0, sim.totalLumens);
  run.totalRunLumens = (run.totalRunLumens || 0) + sim.totalLumens;

  const breakdown = buildCombatBreakdown(sim);
  let bonusCr = sim.creditsEarned, bonusReroll = sim.freeRerollsEarned || 0, earnedSurvivalReward = false;

  if (passed) {
    let hwInterest = 0;
    for (const hwId of (run.hardware || [])) {
      const hw = getHardwareDef(hwId);
      if (hw && typeof hw.onCombatVictory === 'function') hwInterest += hw.onCombatVictory(run) || 0;
    }
    bonusCr += 4 + Math.min(4, run.round) + (run.runMods?.victoryBonusCr || 0) + hwInterest;
    if (reachedTiers >= 2) bonusCr += ms[1].bonusCr;
    if (reachedTiers >= 3) { bonusCr += ms[2].bonusCr; bonusReroll += ms[2].bonusReroll; }
    run.credits += bonusCr - sim.creditsEarned;
    run.freeRerolls += bonusReroll - (sim.freeRerollsEarned || 0);
    run.enemiesDefeated += 1;

    if (run.round >= run.maxRounds && !run.endlessMode && !run.victoryClaimed) {
      run.status = 'victory_choice';
      run.victoryClaimed = true;
      const { unlockedNext, newUnlocks } = markModeCompleted(run.modeId, run);
      run.unlockedNextTape = unlockedNext;
      if (newUnlocks?.length) run.newUnlocks = [...(run.newUnlocks || []), ...newUnlocks];
    } else {
      run.pendingShopAfterReward = (run.enemiesDefeated % run.shopEvery) === 0;
      run.pendingRewards = generateRewardOptions(run, { excludeShop: run.pendingShopAfterReward });
      run.rewardPicked = false;
    }
  } else {
    run.lives = Math.max(0, run.lives - 1);
    if (run.lives <= 0) {
      run.status = 'defeat';
      clearSavedRun();
    } else {
      const cardsPlayed = run.deck.filter(Boolean).length;
      earnedSurvivalReward = sim.totalLumens >= ms[0].value * 0.25 || cardsPlayed >= 2;
      if (earnedSurvivalReward) {
        const pityCr = 2;
        bonusCr += pityCr; run.credits += pityCr;
        run.pendingRewards = generateRewardOptions(run, { excludeShop: false });
        run.rewardPicked = false;
      } else {
        run.pendingRewards = [];
        run.rewardPicked = true;
      }
      run.pendingShopAfterReward = false;
    }
  }

  run.lastCombat = {
    passed, lumens: sim.totalLumens, quota: ms[0].value, reachedTiers, bonusCr, bonusReroll,
    earnedSurvivalReward, breakdown, totals: sim.totals,
  };

  const combatUnlocks = recordCombatProgress(run, {
    passed, lumens: sim.totalLumens, reachedTiers,
    isBoss: !!run.roundEncounter?.isBoss, breakdown, totals: sim.totals,
  });
  if (combatUnlocks?.length) {
    if (!Array.isArray(run.newUnlocks)) run.newUnlocks = [];
    for (const u of combatUnlocks) {
      if (!run.newUnlocks.some((x) => x.kind === u.kind && x.id === u.id)) run.newUnlocks.push(u);
    }
  }

  if (run.status === 'defeat') {
    recordRunFinished(run, run.endlessMode ? 'endless_finish' : 'defeat');
  }

  store.isPlayingCombat = false;
  store.setScene('results');
}

function getRewardIconHtml(k) { return k === 'shop' ? UI_ICONS.shop : k === 'reroll' ? UI_ICONS.reroll : k === 'patch' ? UI_ICONS.patch : SET_META[k] ? getSetEmblemSvg(k) : UI_ICONS.reward; }

function renderResultsBreakdown(lc) {
  const wrap = $('res-breakdown-wrap'), tbody = $('res-breakdown-body'), sumEl = $('res-breakdown-summary');
  const rows = lc?.breakdown || [];
  if (!rows.length) { wrap.classList.add('hidden'); return; }
  wrap.classList.remove('hidden');

  const maxDmg = Math.max(0, ...rows.map((r) => r.totalDamage));
  const t = lc.totals || {};
  const hybridCount = rows.filter((r) => r.isHybrid).length;
  const modCount = rows.reduce((acc, r) => acc + (r.mods?.length || 0), 0);
  const hwCount = store.run?.hardware?.length || 0;
  const extraParts = [];
  if (hybridCount > 0) extraParts.push(`HIBRIDAS: ${hybridCount}`);
  if (modCount > 0) extraParts.push(`GRABADOS: ${modCount}`);
  if (hwCount > 0) extraParts.push(`HARDWARE: ${hwCount}`);
  sumEl.textContent = `GAIN: ${t.peakGain || 0} | CHG: ${t.peakCharge || 0} | SYNC: ${t.peakSync || 0}${extraParts.length ? ` | ${extraParts.join(' · ')}` : ''}`;

  tbody.innerHTML = rows.map((row) => {
    const isMvp = maxDmg > 0 && row.totalDamage === maxDmg, isFilter = row.type === 'FILTER';
    const multStr = row.isBlocked ? 'BLOQ' : isFilter ? `${row.filterBadge || 'BUFF'}${row.triggers > 1 ? ` (x${row.triggers})` : ''}` : `x${row.mult >= 10 ? row.mult.toFixed(1) : row.mult.toFixed(2).replace(/\.00$/, '.0')}${row.triggers > 1 ? ` · ${row.triggers}x` : ''}`;
    const barPct = maxDmg > 0 ? Math.round((row.totalDamage / maxDmg) * 100) : 0;

    const modPips = (row.mods || []).map((mId) => {
      const mDef = getCardModDef(mId);
      if (!mDef) return '';
      return `<span class="rb-mod-pip" style="--pip-c:${mDef.accent};" title="Grabado: ${mDef.name}">${renderModIconSvg(mDef.id)}</span>`;
    }).join('');
    const hDef = row.headId ? getHeadDef(row.headId) : null;
    const headPip = hDef
      ? `<span class="rb-head-pip" style="--pip-c:${hDef.accent};" title="Cabezal: ${hDef.name} ${headRankLabel(row.headRank || 1)}">${renderHeadIconSvg(hDef.id)}</span>`
      : '';
    const extraIcons = (modPips || headPip) ? `<span class="rb-extra-icons">${modPips}${headPip}</span>` : '';

    return `
      <tr class="${isMvp ? 'rb-mvp' : ''}">
        <td>0${row.slot + 1}</td>
        <td>
          <div class="rb-card-cell">
            <div class="rb-mini-icon set-${row.set}">${getCardIconSvg(row.cardId, row.set)}</div>
            <span class="rb-card-name">${row.name}</span>
            ${row.isHybrid ? `<span class="hybrid-tier-badge hybrid-tier-sm">${UI_ICONS.hybrid}<span>HIBRIDA</span></span>` : formatRarityTokens(`${row.rarity}*`)}
            <span class="card-rank-badge">${rankLabel(row.rank)}</span>
            ${extraIcons}
            ${isMvp ? '<span class="rb-mvp-badge">MVP</span>' : ''}
          </div>
        </td>
        <td class="num"><span class="rb-mult-pill ${isFilter ? 'is-filter' : ''}">${multStr}</span></td>
        <td class="num">
          <div class="rb-dmg-cell">
            <div class="rb-bar-track"><div class="rb-bar-fill" style="width:${barPct}%;"></div></div>
            <span class="rb-dmg-val">${isFilter && row.totalDamage <= 0 ? '--' : `${formatCompactNum(row.totalDamage)} LM`}</span>
            <span class="rb-pct">${isFilter && row.totalDamage <= 0 ? 'BUFF' : `${row.pct}%`}</span>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

export function renderResults() {
  const run = store.run;
  if (!run || !run.lastCombat) return;
  const lc = run.lastCombat;

  renderHearts($('res-hearts'), run.lives, run.maxLives);
  $('res-lumens').textContent = `${fmtBigNum(lc.lumens)} LM`;
  $('res-tiers').textContent = `${lc.reachedTiers} / 3`;
  $('res-bonus').textContent = `+${lc.bonusCr} CR${lc.bonusReroll ? ` +${lc.bonusReroll} RR` : ''}`;
  renderResultsBreakdown(lc);

  // Banner de nuevos desbloqueos (Cartas, Sets, Grabados, Hardware)
  const unlockBanner = $('res-unlocks-banner');
  const unlockList = $('res-unlocks-list');
  const freshUnlocks = run.newUnlocks || [];
  if (unlockBanner && unlockList) {
    if (freshUnlocks.length > 0) {
      unlockBanner.classList.remove('hidden');
      const kindLabel = { feature: 'SISTEMA', card: 'CARTA', set: 'SET', mod: 'GRABADO', hardware: 'HARDWARE' };
      unlockList.innerHTML = freshUnlocks.map((u) => `<span class="res-unlock-chip" title="${u.reason || ''}"><strong>${kindLabel[u.kind] || 'NUEVO'}:</strong> ${u.name}</span>`).join('');
      run.newUnlocks = [];
    } else {
      unlockBanner.classList.add('hidden');
    }
  }

  const rewardsWrap = $('res-rewards-wrap');
  const contWrap = $('res-continue-wrap');
  const nextBtn = $('res-btn-next');
  const endlessBtn = $('res-btn-endless');
  const grantSummary = $('res-grant-summary');
  const rPad = formatRoundPad(run.round);

  if (endlessBtn) endlessBtn.classList.add('hidden');

  if (run.status === 'victory_choice' || run.status === 'victory') {
    $('res-headline').textContent = 'CINTA MAESTRA COMPLETADA';
    $('res-subline').textContent = `SUPERASTE LAS ${run.maxRounds} PISTAS (${run.modeName}) // RECORD PICO: ${formatCompactNum(run.peakCombatLumens || lc.lumens)} LM`;
    rewardsWrap.classList.add('hidden');
    contWrap.classList.remove('hidden');

    if (run.unlockedNextTape) {
      grantSummary.textContent = `NUEVA CINTA DESBLOQUEADA: ${run.unlockedNextTape.code} // ${run.unlockedNextTape.name} — Puedes seguir en Modo Infinito o volver al Menu.`;
    } else {
      grantSummary.textContent = 'Victoria total registrada en tu Album. Puedes seguir en Modo Infinito (Pista 10+) o volver al Menu.';
    }

    if (endlessBtn) {
      endlessBtn.classList.remove('hidden');
      endlessBtn.textContent = 'CONTINUAR (MODO INFINITO)';
      endlessBtn.onclick = () => {
        store.audio.playUI('merge');
        run.endlessMode = true;
        run.status = 'playing';
        run.round += 1;
        run.vipShop = true;
        run.credits += 10;
        assignRoundEncounter(run);
        rollShop(run, true, store.settings);
        addLog(`MODO INFINITO ACTIVADO // Pista ${run.round}. Tienda VIP abierta con +10 CR.`);
        saveRun(run);
        store.setScene('shop');
      };
    }

    nextBtn.textContent = 'VOLVER AL MENU';
    nextBtn.onclick = () => {
      store.audio.playUI('snap');
      recordRunFinished(run, 'victory');
      clearSavedRun();
      store.run = null;
      store.setScene('menu');
    };
    return;
  }

  if (run.status === 'defeat') {
    $('res-headline').textContent = run.endlessMode ? `MODO INFINITO // PISTA ${rPad}` : 'SENAL PERDIDA // DERROTA';
    $('res-subline').textContent = run.endlessMode
      ? `ALCANZASTE LA PISTA ${run.round} EN INFINITO // RECORD PICO: ${formatCompactNum(run.peakCombatLumens || lc.lumens)} LM`
      : `SIN VIDAS EN LA PISTA ${rPad}`;
    rewardsWrap.classList.add('hidden');
    contWrap.classList.remove('hidden');
    grantSummary.textContent = 'Partida guardada en tu Historial del Album.';
    nextBtn.textContent = 'VOLVER AL MENU';
    nextBtn.onclick = () => {
      store.audio.playUI('snap');
      recordRunFinished(run, run.endlessMode ? 'endless_finish' : 'defeat');
      clearSavedRun();
      store.run = null;
      store.setScene('menu');
    };
    return;
  }

  if (lc.passed) {
    $('res-headline').textContent = `PISTA ${rPad} SUPERADA${run.endlessMode ? ' (INFINITO)' : ''}`;
    $('res-subline').textContent = lc.reachedTiers === 3 ? 'RANGO PRISMA PERFECTO (3/3 HITOS)' : `OBJETIVO SUPERADO (${lc.reachedTiers}/3 HITOS)`;
    $('res-reward-title').textContent = 'ELIGE 1 DE LAS 2 RECOMPENSAS';
  } else {
    $('res-headline').textContent = 'CUOTA NO ALCANZADA (-1 CORAZON)';
    $('res-subline').textContent = lc.earnedSurvivalReward ? `PERMANECES EN PISTA ${rPad} (${run.lives} VIDAS) // ELIGE RECOMPENSA PARA REINTENTAR` : `PERMANECES EN PISTA ${rPad} (${run.lives} VIDAS) // EQUIPA MAS CINTAS PARA OBTENER RECOMPENSA`;
    $('res-reward-title').textContent = 'ELIGE 1 RECOMPENSA DE SUPERVIVENCIA';
  }

  if (!run.rewardPicked && run.pendingRewards.length > 0) {
    rewardsWrap.classList.remove('hidden'); contWrap.classList.add('hidden');
    $('res-shop-notice').textContent = lc.passed
      ? (run.pendingShopAfterReward ? 'TIENDA DE HITO DISPONIBLE DESPUES DE ELEGIR' : `TIENDA AUTOMATICA EN ${run.shopEvery - (run.enemiesDefeated % run.shopEvery)} VICTORIAS`)
      : `REINTENTARAS LA PISTA ${rPad} TRAS ELEGIR`;
    const grid = $('rewards-grid'); grid.innerHTML = '';
    run.pendingRewards.forEach((rw) => {
      const btn = document.createElement('button');
      btn.className = `reward-card prism-border ${rw.rarityHint ? `rw-r${rw.rarityHint}` : (rw.vip ? 'rw-r4' : '')}`;
      btn.innerHTML = `<div class="reward-tag-row"><div class="reward-icon-box">${getRewardIconHtml(rw.icon)}</div><span class="tag">${formatRarityTokens(rw.badge)}</span></div><div class="reward-title">${formatRarityTokens(rw.title)}</div><div class="reward-desc">${formatPrismDescription(rw.desc)}</div><div class="reward-tag-row"><span>CLIC PARA RECLAMAR</span><span>-></span></div>`;
      btn.onclick = () => {
        store.audio.playUI('buy');
        const tl = [], { openShopNow } = applyRewardChoice(run, rw, tl, store.settings);
        tl.forEach((m) => addLog(m));
        run.rewardPicked = true;
        if (lc.passed && (run.endlessMode || run.round < run.maxRounds)) { run.round += 1; assignRoundEncounter(run); }
        store.backdrop.pulse(0.8);
        const goShop = openShopNow || run.pendingShopAfterReward; run.pendingShopAfterReward = false;
        if (goShop) { rollShop(run, true, store.settings); saveRun(run); store.setScene('shop'); } else { saveRun(run); store.setScene('planning'); }
      };
      grid.appendChild(btn);
    });
  } else {
    rewardsWrap.classList.add('hidden'); contWrap.classList.remove('hidden');
    grantSummary.textContent = lc.passed ? 'Recompensa aplicada.' : `Reorganiza tu mazo y reintenta la Pista ${rPad}.`;
    nextBtn.textContent = 'VOLVER A MESA OPTICA';
    nextBtn.onclick = () => { store.audio.playUI('snap'); store.setScene('planning'); };
  }
}

export function initCombatBindings() {
  $('combat-btn-speed').onclick = () => { store.audio.playUI('snap'); setSpeed((store.settings.speed % 4) + 1); };
}
