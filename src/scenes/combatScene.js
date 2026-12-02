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
import { showCardTooltip, hideCardTooltip } from '../ui/tooltipUI.js';
import { getCardIconSvg, getSetEmblemSvg, UI_ICONS } from '../ui/cardIcons.js';
import { SET_META, getCardDef, rankLabel } from '../data/cards.js';
import { getHeadDef, getHeadShortName, headRankLabel, renderHeadIconSvg } from '../data/heads.js';
import { recordCombatProgress, recordRunFinished } from '../state/profileStore.js';
import { renderHearts, formatRoundPad, formatRoundLabel } from './planningScene.js';

export function syncSpeedUI() {
  $('combat-speed-label').textContent = `x${store.settings.speed}`;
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
    if (cardEl && run.deck[s] && forecast[s]) updateCardPowerArc(cardEl, run.deck[s], forecast[s]);
  }
}

export function renderCombatSceneShell() {
  const run = store.run;
  if (!run) return;
  const enc = run.roundEncounter || assignRoundEncounter(run);
  store.activeCombatForecast = Array(6).fill(null);

  renderHearts($('combat-hearts'), run.lives, run.maxLives);
  $('combat-round').textContent = formatRoundLabel(run);
  syncSpeedUI();
  renderTraitSidebar($('combat-traits'), run);

  const ms = getRoundMilestones(run);
  if ($('combat-quota')) $('combat-quota').textContent = `${ms[0].value.toLocaleString()} LM`;
  if ($('combat-credits')) $('combat-credits').textContent = `${run.credits} CR`;
  if ($('combat-rerolls')) $('combat-rerolls').textContent = `${run.freeRerolls}`;

  const hud = $('arena-enemy-hud');
  hud.classList.toggle('is-boss', !!enc.isBoss);
  const rPad = formatRoundPad(run.round);
  if ($('arena-enemy-badge')) $('arena-enemy-badge').textContent = enc.isBoss ? `JEFE // PISTA ${rPad}` : `ENEMIGO // PISTA ${rPad}`;
  $('arena-enemy-name').textContent = enc.name;
  $('arena-enemy-rule').innerHTML = enc.isBoss
    ? `<strong>${enc.ruleTitle}:</strong> ${formatPrismDescription(enc.ruleDesc)}`
    : (enc.baseTheme === 'white' ? 'Prisma de Cuarzo Blanco // Sin regla especial.' : 'Cristal de Obsidiana // Sin regla especial.');
  $('ms-val-1').textContent = ms[0].value.toLocaleString();
  $('ms-val-2').textContent = ms[1].value.toLocaleString();
  $('ms-val-3').textContent = ms[2].value.toLocaleString();
  ['ms-node-1', 'ms-node-2', 'ms-node-3'].forEach((id) => $(id).classList.remove('reached'));
  $('combat-milestone-fill').style.width = '0%';
  $('combat-cur-lumens').textContent = '0';
  $('live-gain').textContent = `${run.permGain} (perm +${run.permGain})`;
  $('live-charge').textContent = '0';
  $('live-sync').textContent = '0';
  $('live-bw').textContent = `${run.permBandwidth} (+${Math.floor(run.permBandwidth / 10)} hits)`;
  $('arena-hit-layer').innerHTML = '';

  const rail = $('combat-rail');
  rail.innerHTML = '';
  for (let i = 0; i < 6; i++) {
    const slotWrap = document.createElement('div');
    slotWrap.className = 'rail-slot';
    slotWrap.innerHTML = `<div class="rail-dmg-badge" id="rail-dmg-${i}">0</div>`;
    const card = run.deck[i];
    if (card) {
      const cardEl = buildCardElement(card, { mode: 'combat', liveStats: null });
      cardEl.addEventListener('mouseenter', () => showCardTooltip(cardEl, card, i, 6, store.activeCombatForecast[i]));
      cardEl.addEventListener('mouseleave', hideCardTooltip);
      slotWrap.appendChild(cardEl);
    } else {
      const empty = document.createElement('div');
      empty.className = 'slot'; empty.style.minHeight = '118px';
      empty.innerHTML = `<div class="slot-empty-hint">--</div>`;
      slotWrap.appendChild(empty);
    }
    const headInst = (run.deckHeads || [])[i];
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
  $('combat-cur-lumens').textContent = lumens.toLocaleString();
  $('live-gain').textContent = `${snap.gain} (perm +${run.permGain})`;
  $('live-charge').textContent = snap.charge;
  $('live-sync').textContent = snap.sync;
  $('live-bw').textContent = `${snap.bandwidth} (+${Math.floor(snap.bandwidth / 10)} hits)`;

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
    rows.push({
      slot: i, cardId: effDef.id, name: st.clonedFrom ? `${origDef.name} (${effDef.name})` : origDef.name,
      set: effDef.set, rarity: inst.rarity || origDef.rarity || 1, rank: inst.rank, type: effDef.type,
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
    const slotWrap = rail.children[step.slot], cardEl = slotWrap?.querySelector('.tape-card');
    const setKey = step.set || 'general', cardId = step.cardId || run.deck[step.slot]?.cardId;

    if (lastSlot !== -1 && lastSlot !== step.slot) { rail.children[lastSlot]?.classList.remove('active-slot'); rail.children[lastSlot]?.classList.add('spent'); }
    lastSlot = step.slot; slotWrap?.classList.remove('spent'); slotWrap?.classList.add('active-slot');

    if (step.kind === 'clone' || step.kind === 'blocked' || step.kind === 'rewind') {
      spawnFloatingPop(slotWrap, step.kind === 'clone' ? 'MIRROR DUB' : step.kind === 'blocked' ? 'BLOQUEADO' : 'REBOBINAR', step.kind === 'blocked' ? 'sync' : 'loop');
      if (step.kind !== 'blocked') {
        store.cardFX.spawnCardFX({ cardId, set: setKey, slot: step.slot, kind: step.kind, railEl: rail, arenaEl: arena, targetSlot: step.targetSlot ?? null, isReversed: sim.isReversed });
        store.audio.playCardSFX(step.kind === 'clone' ? 'mirror_dub' : 'auto_rewind', setKey, stepCounter);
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
      const badge = $(`rail-dmg-${step.slot}`); if (badge) badge.textContent = `${slotTotals[step.slot].toLocaleString()} LM`;
      slotWrap?.classList.add('has-output');
      const intensity = Math.min(1.0, 0.25 + Math.log10(step.lumens + 10) * 0.17);
      store.backdrop.pulse(intensity); store.crystal3D.hit(intensity, setKey);
      if (step.shieldJustBroke) { store.crystal3D.breakShield(); store.audio.playUI('shield_break'); spawnArenaDamage('ESCUDO ROTO!!', true); }
      spawnArenaDamage(`${step.lumens.toLocaleString()}!!`);
    } else {
      store.backdrop.pulse(0.24); spawnFloatingPop(slotWrap, step.note.slice(0, 22), setKey);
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
  run.permGain = Math.min(9999, run.permGain + sim.permGainEarned);
  run.permBandwidth = Math.min(9999, run.permBandwidth + (sim.permBwEarned || 0));
  run.peakCombatLumens = Math.max(run.peakCombatLumens || 0, sim.totalLumens);
  run.totalRunLumens = (run.totalRunLumens || 0) + sim.totalLumens;

  const breakdown = buildCombatBreakdown(sim);
  recordCombatProgress(run, {
    passed, lumens: sim.totalLumens, reachedTiers,
    isBoss: !!run.roundEncounter?.isBoss, breakdown,
  });

  let bonusCr = sim.creditsEarned, bonusReroll = 0, earnedSurvivalReward = false;

  if (passed) {
    bonusCr += 4 + Math.min(4, run.round);
    if (reachedTiers >= 2) bonusCr += ms[1].bonusCr;
    if (reachedTiers >= 3) { bonusCr += ms[2].bonusCr; bonusReroll += ms[2].bonusReroll; }
    run.credits += bonusCr - sim.creditsEarned;
    run.freeRerolls += bonusReroll;
    run.enemiesDefeated += 1;

    if (run.round >= run.maxRounds && !run.endlessMode && !run.victoryClaimed) {
      // Pista 9 completada: permite elegir entre Continuar (Modo Infinito) o Volver al Menu
      run.status = 'victory_choice';
      run.victoryClaimed = true;
      const { unlockedNext } = markModeCompleted(run.modeId, run);
      run.unlockedNextTape = unlockedNext;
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
  sumEl.textContent = `GAIN PICO: ${t.peakGain || 0} | CHARGE PICO: ${t.peakCharge || 0} | SYNC: ${t.peakSync || 0}`;

  tbody.innerHTML = rows.map((row) => {
    const isMvp = maxDmg > 0 && row.totalDamage === maxDmg, isFilter = row.type === 'FILTER';
    const multStr = row.isBlocked ? 'BLOQ' : isFilter ? `${row.filterBadge || 'BUFF'}${row.triggers > 1 ? ` (x${row.triggers})` : ''}` : `x${row.mult >= 10 ? row.mult.toFixed(1) : row.mult.toFixed(2).replace(/\.00$/, '.0')}${row.triggers > 1 ? ` · ${row.triggers}x` : ''}`;
    const barPct = maxDmg > 0 ? Math.round((row.totalDamage / maxDmg) * 100) : 0;

    return `
      <tr class="${isMvp ? 'rb-mvp' : ''}">
        <td>0${row.slot + 1}</td>
        <td>
          <div class="rb-card-cell">
            <div class="rb-mini-icon set-${row.set}">${getCardIconSvg(row.cardId, row.set)}</div>
            <span class="rb-card-name">${row.name}</span>
            ${formatRarityTokens(`${row.rarity}*`)}
            <span class="card-rank-badge">${rankLabel(row.rank)}</span>
            ${isMvp ? '<span class="rb-mvp-badge">MVP</span>' : ''}
          </div>
        </td>
        <td class="num"><span class="rb-mult-pill ${isFilter ? 'is-filter' : ''}">${multStr}</span></td>
        <td class="num">
          <div class="rb-dmg-cell">
            <div class="rb-bar-track"><div class="rb-bar-fill" style="width:${barPct}%;"></div></div>
            <span class="rb-dmg-val">${isFilter ? '--' : `${formatCompactNum(row.totalDamage)} LM`}</span>
            <span class="rb-pct">${isFilter ? 'BUFF' : `${row.pct}%`}</span>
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
  $('res-lumens').textContent = `${lc.lumens.toLocaleString()} LM`;
  $('res-tiers').textContent = `${lc.reachedTiers} / 3`;
  $('res-bonus').textContent = `+${lc.bonusCr} CR${lc.bonusReroll ? ` +${lc.bonusReroll} RR` : ''}`;
  renderResultsBreakdown(lc);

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
        rollShop(run, true);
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
        const tl = [], { openShopNow } = applyRewardChoice(run, rw, tl);
        tl.forEach((m) => addLog(m));
        run.rewardPicked = true;
        if (lc.passed && (run.endlessMode || run.round < run.maxRounds)) { run.round += 1; assignRoundEncounter(run); }
        store.backdrop.pulse(0.8);
        const goShop = openShopNow || run.pendingShopAfterReward; run.pendingShopAfterReward = false;
        if (goShop) { rollShop(run, true); saveRun(run); store.setScene('shop'); } else { saveRun(run); store.setScene('planning'); }
      };
      grid.appendChild(btn);
    });
  } else {
    rewardsWrap.classList.add('hidden'); contWrap.classList.remove('hidden');
    grantSummary.textContent = lc.passed ? 'Recompensa aplicada.' : `Reorganiza tu mazo y reintenta la Pista ${rPad}.`;
    nextBtn.textContent = 'IR A PLANEAMIENTO';
    nextBtn.onclick = () => { store.audio.playUI('snap'); store.setScene('planning'); };
  }
}

export function initCombatBindings() {
  $('combat-btn-speed').onclick = () => { store.audio.playUI('snap'); setSpeed((store.settings.speed % 4) + 1); };
}
