import { store, $, addLog } from '../state/gameStore.js';
import {
  assignRoundEncounter, getRoundQuota, rollShop, buyShopItem, buyHeadItem,
  buyModItem, buyHardwareItem, ejectHardware, saveRun,
} from '../engine/shop.js';
import { buildCardElement, formatPrismDescription, formatRarityTokens } from '../ui/boardUI.js';
import { renderTraitSidebar, hideTraitPopover } from '../ui/traitSidebar.js';
import {
  showCardTooltip, showHeadTooltip, showModTooltip, showHardwareTooltip, hideCardTooltip,
  highlightHoverMergeMatches, highlightHoverHeadMergeMatches, clearHoverMergeHighlights,
} from '../ui/tooltipUI.js';
import { renderCardGrid, renderHeadSockets, renderModBench, bindEjectZone } from '../ui/dragDropUI.js';
import { bindGlossaryBadges } from '../ui/glossaryUI.js';
import { notifyTutorialEvent } from '../ui/tutorialOverlay.js';
import { UI_ICONS } from '../ui/cardIcons.js';
import { SET_META, getCardDef } from '../data/cards.js';
import { getCardModDef, renderModIconSvg } from '../data/cardMods.js';
import { getHardwareDef, renderHardwareIconSvg } from '../data/hardware.js';
import { getHeadDef, getHeadDesc, renderHeadIconSvg } from '../data/heads.js';
import { resolveEncounterDef } from '../data/bosses.js';
import { isFeatureUnlocked, getFeatureUnlockInfo } from '../state/profileStore.js';

export function formatRoundPad(r) {
  return String(r || 1).padStart(2, '0');
}

export function formatRoundLabel(run) {
  if (!run) return '1 / 9';
  return run.endlessMode ? `${run.round} ∞` : `${run.round} / ${run.maxRounds}`;
}

export function renderHearts(el, current, max) {
  if (!el) return;
  let html = '';
  for (let i = 0; i < max; i++) html += i < current ? UI_ICONS.heartFull : UI_ICONS.heartEmpty;
  el.innerHTML = html;
}

export function renderHardwareStrip(rowEl, countEl, run, { interactive = true } = {}) {
  if (!rowEl || !run) return;
  const hwOpen = isFeatureUnlocked('hardware', store.settings);
  const owned = run.hardware || [];
  if (!hwOpen && owned.length === 0) {
    if (countEl) countEl.innerHTML = `${UI_ICONS.lockXs} BLOQ`;
    rowEl.style.gridTemplateColumns = '1fr';
    rowEl.innerHTML = `<div class="hw-slot-chip is-locked-feature" title="${getFeatureUnlockInfo('hardware')?.text || 'Completa 2 Cintas'}">${UI_ICONS.lockXs}<span>${getFeatureUnlockInfo('hardware')?.text || 'Completa 2 Cintas'}</span></div>`;
    return;
  }

  const maxSlots = run.maxHardwareSlots || 3;
  if (countEl) countEl.textContent = `${owned.length} / ${maxSlots}`;
  rowEl.style.gridTemplateColumns = `repeat(${Math.min(4, maxSlots)}, minmax(0, 1fr))`;
  rowEl.innerHTML = '';

  for (let i = 0; i < maxSlots; i++) {
    const hwId = owned[i];
    const def = hwId ? getHardwareDef(hwId) : null;
    const chip = document.createElement('div');
    chip.className = `hw-slot-chip ${def ? 'filled' : ''}`;
    if (def) {
      chip.style.setProperty('--hw-c', def.accent);
      chip.innerHTML = `${renderHardwareIconSvg(def.id, 'hw-chip-svg')}<span>${def.shortName || def.name}</span>`;
      chip.addEventListener('mouseenter', () => showHardwareTooltip(chip, def.id, 2, 3));
      chip.addEventListener('mouseleave', hideCardTooltip);
      if (interactive) {
        chip.title = 'Clic para vender Hardware (+40% CR)';
        chip.onclick = () => {
          if (store.isPlayingCombat) return;
          const tl = [];
          if (ejectHardware(run, i, tl)) {
            tl.forEach((m) => addLog(m));
            store.audio.playUI('eject');
            saveRun(run);
            if (store.currentScene === 'shop') renderShopScene();
            else renderPlanning();
          }
        };
      }
    } else {
      chip.innerHTML = `<span class="hw-empty-lbl">HW-0${i + 1}</span>`;
    }
    rowEl.appendChild(chip);
  }
}

export function renderBossBanner(el) {
  const run = store.run;
  if (!el || !run) return;
  const enc = resolveEncounterDef(run.roundEncounter || assignRoundEncounter(run));
  const themeLbl = enc.baseTheme === 'white' ? 'CRISTAL BLANCO' : 'OBSIDIANA';
  const quotaStr = `${getRoundQuota(run).toLocaleString()} LM`;
  const rPad = formatRoundPad(run.round);
  const nextBoss = Math.ceil(run.round / 3) * 3;

  el.className = enc.isBoss ? 'boss-banner is-boss' : 'boss-banner';
  el.innerHTML = `
    <div class="sb-enemy-top">
      <div class="boss-crystal-pill"><svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12,2 21,9 12,22 3,9" fill="currentColor" fill-opacity="0.2"/><line x1="3" y1="9" x2="21" y2="9"/></svg></div>
      <div class="sb-enemy-head-meta">
        <div class="sb-enemy-badge-row"><span class="boss-badge">${enc.isBoss ? `JEFE // PISTA ${rPad}` : `ENEMIGO // PISTA ${rPad}`}</span><span class="tag">${themeLbl}</span></div>
        <span class="boss-name">${enc.name}</span>
      </div>
    </div>
    <div class="boss-rule"><strong>${enc.ruleTitle || 'Anomalia'}:</strong> ${formatPrismDescription(enc.ruleDesc || `Proximo Jefe en Pista ${formatRoundPad(nextBoss)}.`)}</div>
    <div class="sb-enemy-quota-row"><span>${enc.isBoss ? 'OBJETIVO DE JEFE' : `JEFE EN PISTA ${formatRoundPad(nextBoss)}`}</span><strong>${quotaStr}</strong></div>
  `;
}

function getBwDivisor(run) {
  let div = 10;
  for (const hwId of (run.hardware || [])) {
    const hw = getHardwareDef(hwId);
    if (hw && typeof hw.getBandwidthDivisor === 'function') div = Math.min(div, hw.getBandwidthDivisor());
  }
  return div;
}

function renderDeckPermanentStrip(el) {
  const run = store.run;
  if (!el || !run) return;
  const quota = getRoundQuota(run);
  const bwDiv = getBwDivisor(run);
  const bwHits = Math.floor((run.permBandwidth || 0) / bwDiv);
  const deckCount = run.deck.filter(Boolean).length;
  const maxSlots = run.runMods?.maxDeckSlots || 6;

  el.innerHTML = `
    <div class="dt-group">
      <span class="dt-label">BONOS PERMANENTES</span>
      <span class="dt-pill dt-perm-gain" data-glossary="GAIN">GAIN PERM <strong>+${run.permGain || 0}</strong></span>
      <span class="dt-pill dt-perm-bw" data-glossary="BW">BW PERM <strong>${run.permBandwidth || 0}</strong> (+${bwHits} Hits)</span>
      <span class="dt-pill dt-perm-merge" data-glossary="ECHO">FUSIONES <strong>${run.totalMerges || 0}</strong></span>
      ${run.runMods?.combatPasses > 1 ? '<span class="dt-pill" data-glossary="INTRO">DOBLE CARA <strong>A -> B</strong></span>' : ''}
    </div>
    <div class="dt-group">
      <span class="dt-pill">CINTAS EN DECK <strong>${deckCount} / ${maxSlots}</strong></span>
      <span class="dt-pill dt-total-est">OBJETIVO <strong>${quota.toLocaleString()} LM</strong></span>
    </div>
  `;
  bindGlossaryBadges(el);
}

export function renderPlanning() {
  const run = store.run;
  if (!run) return;
  hideCardTooltip();
  clearHoverMergeHighlights();

  const enc = resolveEncounterDef(run.roundEncounter || assignRoundEncounter(run));
  const rPad = formatRoundPad(run.round);

  const headsOpen = isFeatureUnlocked('heads', store.settings) || (run.deckHeads || []).some(Boolean) || (run.headBench || []).some(Boolean);
  const modsOpen = isFeatureUnlocked('mods', store.settings) || (run.modBench || []).some(Boolean);
  const hybridsOpen = isFeatureUnlocked('hybrids', store.settings);

  if ($('tabletop-scene-title')) $('tabletop-scene-title').textContent = 'MESA OPTICA';
  if ($('tabletop-deck-title')) $('tabletop-deck-title').textContent = `CINTA DE REPRODUCCION (${run.runMods?.maxDeckSlots || 6} SLOTS${headsOpen ? ' + CABEZALES' : ''})`;
  if ($('tabletop-idle-badge')) $('tabletop-idle-badge').textContent = enc.isBoss ? `JEFE // PISTA ${rPad}` : `ENEMIGO // PISTA ${rPad}`;
  if ($('tabletop-idle-name')) $('tabletop-idle-name').textContent = enc.name;
  if ($('tabletop-idle-affix')) $('tabletop-idle-affix').innerHTML = `<strong>${enc.ruleTitle || 'Anomalia'}:</strong> ${formatPrismDescription(enc.ruleDesc || '')}`;
  if ($('tabletop-idle-enemy-pill')) $('tabletop-idle-enemy-pill').classList.toggle('is-boss', !!enc.isBoss);

  renderHearts($('plan-hearts'), run.lives, run.maxLives);
  if ($('plan-round')) $('plan-round').textContent = formatRoundLabel(run);
  if ($('plan-quota')) $('plan-quota').textContent = `${getRoundQuota(run).toLocaleString()} LM`;
  if ($('plan-credits')) $('plan-credits').textContent = `${run.credits} CR`;
  if ($('plan-rerolls')) $('plan-rerolls').textContent = `${run.freeRerolls}`;
  if ($('plan-next-shop')) $('plan-next-shop').textContent = `${run.shopEvery - (run.enemiesDefeated % run.shopEvery)} vict.`;
  if ($('plan-sets-label')) $('plan-sets-label').textContent = `SETS: ${run.enabledSets.map((s) => SET_META[s]?.label.toUpperCase() || s).join(' + ')}`;
  if ($('plan-flow-hint')) $('plan-flow-hint').textContent = hybridsOpen ? 'Hover: sinergias, fusiones y recetas hibridas' : 'Hover: sinergias y fusiones MK';

  renderHardwareStrip($('plan-hardware-row'), $('plan-hw-count'), run, { interactive: true });
  renderBossBanner($('plan-boss-banner'));
  renderTraitSidebar($('plan-traits'), run);
  renderDeckPermanentStrip($('plan-deck-telemetry'));
  renderCardGrid($('deck-grid'), 'deck', 6);
  if ($('deck-heads-row')) $('deck-heads-row').classList.toggle('hidden', !headsOpen);
  if (headsOpen) renderHeadSockets($('deck-heads-row'), 'deckHeads', 6, $('deck-grid'));
  renderCardGrid($('bench-grid'), 'bench', 8);
  if (headsOpen) {
    renderHeadSockets($('plan-head-bench'), 'headBench', 6, null);
  } else if ($('plan-head-bench')) {
    $('plan-head-bench').innerHTML = `<span class="feature-locked-pill">${UI_ICONS.lockXs} ${getFeatureUnlockInfo('heads')?.text || 'Derrota al primer Jefe (Pista 3/9)'}</span>`;
  }
  if (modsOpen) {
    renderModBench($('plan-mod-bench'));
  } else if ($('plan-mod-bench')) {
    $('plan-mod-bench').innerHTML = `<span class="feature-locked-pill">${UI_ICONS.lockXs} ${getFeatureUnlockInfo('mods')?.text || 'Completa tu primera Cinta'}</span>`;
  }

  // P1.1: Cristal 3D siempre visible y en estado de reposo durante el planeamiento
  store.crystal3D.spawn(enc);
  notifyTutorialEvent('workspace_rendered');
}

let shopWaveTimer = null;

export function setShopDrawerOpen(open, { animate = false } = {}) {
  const stage = $('shop-top-stage');
  if (!stage) return;
  const targetOpen = Boolean(open);
  const wasOpen = stage.classList.contains('is-shop-open');

  if (shopWaveTimer) {
    clearTimeout(shopWaveTimer);
    shopWaveTimer = null;
  }
  stage.classList.remove('is-wave-opening', 'is-wave-closing');

  if (animate && wasOpen !== targetOpen) {
    void stage.offsetWidth;
    stage.classList.add(targetOpen ? 'is-wave-opening' : 'is-wave-closing');
    shopWaveTimer = setTimeout(() => {
      stage.classList.remove('is-wave-opening', 'is-wave-closing');
      shopWaveTimer = null;
    }, 640);
  }

  stage.classList.toggle('is-shop-open', targetOpen);

  const toggleBtn = $('shop-btn-toggle');
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-expanded', targetOpen ? 'true' : 'false');
    toggleBtn.title = targetOpen
      ? 'Plegar tienda para ver al Jefe 3D'
      : 'Desplegar tienda de izquierda a derecha';
  }
  const handleLabel = $('shop-handle-label');
  if (handleLabel) {
    handleLabel.textContent = targetOpen ? 'GUARDAR' : 'SHOP';
  }

  if (store.shopCrystal3D) {
    requestAnimationFrame(() => store.shopCrystal3D?.resize?.());
  }
}

export function renderShopScene() {
  const run = store.run;
  if (!run) return;
  hideCardTooltip();
  clearHoverMergeHighlights();

  const enc = resolveEncounterDef(run.roundEncounter || assignRoundEncounter(run));
  const rPad = formatRoundPad(run.round);
  if ($('shop-idle-badge')) $('shop-idle-badge').textContent = enc.isBoss ? `JEFE // PISTA ${rPad}` : `ENEMIGO // PISTA ${rPad}`;
  if ($('shop-idle-name')) $('shop-idle-name').textContent = enc.name;
  if ($('shop-idle-affix')) $('shop-idle-affix').innerHTML = `<strong>${enc.ruleTitle || 'Anomalia'}:</strong> ${formatPrismDescription(enc.ruleDesc || '')}`;
  if ($('shop-idle-enemy-pill')) $('shop-idle-enemy-pill').classList.toggle('is-boss', !!enc.isBoss);
  store.shopCrystal3D?.spawn(enc);

  const headsOpen = isFeatureUnlocked('heads', store.settings);
  const modsOpen = isFeatureUnlocked('mods', store.settings);
  const hwOpen = isFeatureUnlocked('hardware', store.settings);
  const showHeadsRow = headsOpen || (run.deckHeads || []).some(Boolean) || (run.headBench || []).some(Boolean);
  const showModsRow = modsOpen || (run.modBench || []).some(Boolean);

  renderHearts($('shop-hearts'), run.lives, run.maxLives);
  if ($('shop-credits')) $('shop-credits').textContent = `${run.credits} CR`;
  if ($('shop-free-rerolls')) $('shop-free-rerolls').textContent = `${run.freeRerolls}`;
  if ($('shop-next-round')) $('shop-next-round').textContent = formatRoundLabel(run);
  if ($('shop-quota')) $('shop-quota').textContent = `${getRoundQuota(run).toLocaleString()} LM`;
  if ($('shop-sets-sub')) $('shop-sets-sub').innerHTML = formatRarityTokens(`${(run.vipShop || run.runMods?.alwaysVip) ? 'VIP (3*/4*) // ' : ''}${run.enabledSets.map((s) => SET_META[s]?.label.toUpperCase() || s).join(' + ')} + GEN`);
  if ($('shop-flow-hint')) $('shop-flow-hint').textContent = 'Arrastra cartas, cabezales o grabados para equipar o fusionar';

  renderHardwareStrip($('shop-hardware-row'), $('shop-hw-count'), run, { interactive: true });
  renderBossBanner($('shop-boss-banner'));
  renderTraitSidebar($('shop-traits'), run);
  renderDeckPermanentStrip($('shop-deck-telemetry'));

  const rrBtn = $('shop-btn-reroll');
  rrBtn.disabled = !(run.rerollCost === 0 || run.freeRerolls > 0 || run.credits >= run.rerollCost);
  if (run.rerollCost === 0) {
    rrBtn.innerHTML = `<span class="rr-left">${UI_ICONS.reroll}<span class="rr-text-col"><span class="rr-title">REROLL</span><span class="rr-next-hint">Sig: 2 CR</span></span></span><span class="rr-cost rr-free">GRATIS</span>`;
  } else if (run.freeRerolls > 0) {
    rrBtn.innerHTML = `<span class="rr-left">${UI_ICONS.reroll}<span class="rr-text-col"><span class="rr-title">REROLL</span><span class="rr-next-hint">Pago: ${run.rerollCost} CR</span></span></span><span class="rr-cost rr-free">GRATIS (${run.freeRerolls})</span>`;
  } else {
    rrBtn.innerHTML = `<span class="rr-left">${UI_ICONS.reroll}<span class="rr-text-col"><span class="rr-title">REROLL</span><span class="rr-next-hint">Sig: ${run.rerollCost + 1} CR</span></span></span><span class="rr-cost">${run.rerollCost} CR</span>`;
  }

  const grid = $('shop-grid');
  grid.innerHTML = '';
  run.shop.forEach((offer, idx) => {
    const wrap = document.createElement('div');
    wrap.className = `shop-slot ${offer.sold ? 'sold' : ''}`;
    wrap.dataset.shopIndex = idx;
    if (offer.sold) { wrap.textContent = 'ADQUIRIDA'; }
    else {
      const def = getCardDef(offer.cardId);
      const virtualShopCard = { uid: `shop_offer_${idx}`, cardId: offer.cardId, rarity: def ? def.rarity : 1, rank: 1 };
      const cardEl = buildCardElement(virtualShopCard, { mode: 'shop', showCost: true });
      cardEl.addEventListener('mouseenter', () => {
        showCardTooltip(cardEl, virtualShopCard, idx, 3, null);
        highlightHoverMergeMatches(virtualShopCard, wrap, 'shop', idx);
      });
      cardEl.addEventListener('mouseleave', () => { hideCardTooltip(); clearHoverMergeHighlights(); });
      cardEl.onclick = () => {
        const tl = [], res = buyShopItem(run, idx, tl);
        if (res.ok) { tl.forEach((m) => addLog(m)); store.audio.playUI('buy'); store.backdrop.pulse(0.45); saveRun(run); renderShopScene(); }
        else { addLog(`[TIENDA] ${res.reason}`); }
      };
      wrap.appendChild(cardEl);
    }
    grid.appendChild(wrap);
  });

  const headList = $('head-shop-list');
  headList.innerHTML = '';
  if (!headsOpen) {
    const lockRow = document.createElement('div');
    lockRow.className = 'head-offer-card is-locked-feature';
    lockRow.innerHTML = `
      <div class="locked-emblem-box">${UI_ICONS.lock}</div>
      <div class="head-offer-info">
        <div class="head-offer-top"><span class="head-offer-name">CABEZALES OPTICOS BLOQUEADOS</span></div>
        <div class="head-offer-desc">Desbloqueo: <strong>${getFeatureUnlockInfo('heads')?.text || 'Derrota al primer Jefe (Pista 3/9)'}</strong>.</div>
      </div>
    `;
    headList.appendChild(lockRow);
  } else {
    (run.headShop || []).forEach((offer, idx) => {
      const row = document.createElement('div');
      row.className = `head-offer-card ${offer.sold ? 'sold' : ''}`;
      row.dataset.headShopIndex = idx;
      if (offer.sold) { row.textContent = 'CABEZAL ADQUIRIDO'; }
      else {
        const def = getHeadDef(offer.headId);
        const virtualHead = { uid: `head_shop_offer_${idx}`, headId: offer.headId, rank: 1 };
        row.innerHTML = `<div class="head-disc hd-r${def.rarity}" style="flex-shrink:0; pointer-events:none;">${renderHeadIconSvg(def.id)}</div><div class="head-offer-info"><div class="head-offer-top"><span class="head-offer-name">${def.name}</span><span class="head-offer-cost">${offer.cost} CR</span></div><div class="head-offer-desc">${formatPrismDescription(getHeadDesc(def.id, 1))}</div></div>`;
        row.addEventListener('mouseenter', () => {
          showHeadTooltip(row, virtualHead, 2, 3);
          highlightHoverHeadMergeMatches(virtualHead, row, 'headShop', idx);
        });
        row.addEventListener('mouseleave', () => { hideCardTooltip(); clearHoverMergeHighlights(); });
        row.onclick = () => {
          const tl = [], res = buyHeadItem(run, idx, tl);
          if (res.ok) {
            tl.forEach((m) => addLog(m)); store.audio.playUI('buy'); store.backdrop.pulse(0.5); saveRun(run); renderShopScene();
            notifyTutorialEvent('head_acquired');
          }
          else { addLog(`[CABEZALES] ${res.reason}`); }
        };
      }
      headList.appendChild(row);
    });
  }

  // Ofertas de Grabado (Card Mod) + Hardware Global (Reliquia)
  const extras = $('shop-extras-strip');
  if (extras) {
    extras.innerHTML = '';
    const modOffer = run.modShop;
    const modEl = document.createElement('div');
    if (!modsOpen) {
      modEl.className = 'shop-extra-offer is-locked-feature';
      modEl.innerHTML = `
        <div class="shop-extra-icon-box is-locked">${UI_ICONS.lock}</div>
        <div class="shop-extra-info">
          <span class="shop-extra-kicker">GRABADOS BLOQUEADOS</span>
          <span class="shop-extra-desc">Desbloqueo: <strong>${getFeatureUnlockInfo('mods')?.text || 'Completa tu primera Cinta'}</strong>.</span>
        </div>
      `;
    } else if (!modOffer || modOffer.sold) {
      modEl.className = 'shop-extra-offer sold';
      modEl.textContent = 'GRABADO AGOTADO';
    } else {
      modEl.className = 'shop-extra-offer';
      const mDef = getCardModDef(modOffer.modId);
      modEl.style.setProperty('--extra-c', mDef.accent);
      modEl.innerHTML = `
        <div class="shop-extra-icon-box" style="--extra-c:${mDef.accent};">${renderModIconSvg(mDef.id, 'shop-extra-svg')}</div>
        <div class="shop-extra-info">
          <span class="shop-extra-kicker">GRABADO // ${mDef.shortLabel}</span>
          <span class="shop-extra-name">${mDef.name}</span>
          <span class="shop-extra-desc">${formatPrismDescription(mDef.desc)}</span>
        </div>
        <span class="head-offer-cost">${modOffer.cost} CR</span>
      `;
      modEl.addEventListener('mouseenter', () => showModTooltip(modEl, mDef.id, 2, 3));
      modEl.addEventListener('mouseleave', hideCardTooltip);
      modEl.onclick = () => {
        const tl = [], res = buyModItem(run, tl);
        if (res.ok) { tl.forEach((m) => addLog(m)); store.audio.playUI('buy'); store.backdrop.pulse(0.45); saveRun(run); renderShopScene(); }
        else { addLog(`[GRABADO] ${res.reason}`); }
      };
    }
    extras.appendChild(modEl);

    const hwOffer = run.hardwareShop;
    const hwEl = document.createElement('div');
    if (!hwOpen) {
      hwEl.className = 'shop-extra-offer is-locked-feature';
      hwEl.innerHTML = `
        <div class="shop-extra-icon-box is-locked">${UI_ICONS.lock}</div>
        <div class="shop-extra-info">
          <span class="shop-extra-kicker">HARDWARE BLOQUEADO</span>
          <span class="shop-extra-desc">Desbloqueo: <strong>${getFeatureUnlockInfo('hardware')?.text || 'Completa 2 Cintas'}</strong>.</span>
        </div>
      `;
    } else if (!hwOffer || hwOffer.sold) {
      hwEl.className = 'shop-extra-offer sold';
      hwEl.textContent = 'HARDWARE AGOTADO';
    } else {
      hwEl.className = 'shop-extra-offer';
      const hDef = getHardwareDef(hwOffer.hwId);
      hwEl.style.setProperty('--extra-c', hDef.accent);
      hwEl.innerHTML = `
        <div class="shop-extra-icon-box" style="--extra-c:${hDef.accent};">${renderHardwareIconSvg(hDef.id, 'shop-extra-svg')}</div>
        <div class="shop-extra-info">
          <span class="shop-extra-kicker">HARDWARE // ${hDef.code}</span>
          <span class="shop-extra-name">${hDef.name}</span>
          <span class="shop-extra-desc">${formatPrismDescription(hDef.desc)}</span>
        </div>
        <span class="head-offer-cost">${hwOffer.cost} CR</span>
      `;
      hwEl.addEventListener('mouseenter', () => showHardwareTooltip(hwEl, hDef.id, 2, 3));
      hwEl.addEventListener('mouseleave', hideCardTooltip);
      hwEl.onclick = () => {
        const tl = [], res = buyHardwareItem(run, tl);
        if (res.ok) { tl.forEach((m) => addLog(m)); store.audio.playUI('merge'); store.backdrop.pulse(0.55); saveRun(run); renderShopScene(); }
        else { addLog(`[HARDWARE] ${res.reason}`); }
      };
    }
    extras.appendChild(hwEl);
  }

  renderCardGrid($('shop-deck-grid'), 'deck', 6);
  if ($('shop-deck-heads-row')) $('shop-deck-heads-row').classList.toggle('hidden', !showHeadsRow);
  if (showHeadsRow) renderHeadSockets($('shop-deck-heads-row'), 'deckHeads', 6, $('shop-deck-grid'));
  renderCardGrid($('shop-bench-grid'), 'bench', 8);
  if (showHeadsRow) {
    renderHeadSockets($('shop-head-bench'), 'headBench', 6, null);
  } else if ($('shop-head-bench')) {
    $('shop-head-bench').innerHTML = `<span class="feature-locked-pill">${UI_ICONS.lockXs} ${getFeatureUnlockInfo('heads')?.text || 'Derrota al primer Jefe (Pista 3/9)'}</span>`;
  }
  if (showModsRow) {
    renderModBench($('shop-mod-bench'));
  } else if ($('shop-mod-bench')) {
    $('shop-mod-bench').innerHTML = `<span class="feature-locked-pill">${UI_ICONS.lockXs} ${getFeatureUnlockInfo('mods')?.text || 'Completa tu primera Cinta'}</span>`;
  }
  notifyTutorialEvent('workspace_rendered');
}

export function initPlanningAndShopBindings(onStartCombat) {
  bindEjectZone($('eject-zone'));
  bindEjectZone($('shop-eject-zone'));

  const launchCombatFromWorkspace = () => {
    if (!store.run || !store.run.deck.some(Boolean)) {
      addLog('[DECK] Coloca al menos una cinta en el Playback Deck.');
      return;
    }
    notifyTutorialEvent('start_combat');
    store.run.vipShop = Boolean(store.run.runMods?.alwaysVip);
    store.audio.playUI('snap');
    hideCardTooltip();
    hideTraitPopover();
    clearHoverMergeHighlights();
    store.shopCrystal3D?.stop();
    setShopDrawerOpen(true);
    store.setScene('combat');
    onStartCombat();
  };

  $('plan-btn-fight').onclick = launchCombatFromWorkspace;
  $('shop-btn-leave').onclick = launchCombatFromWorkspace;

  const toggleBtn = $('shop-btn-toggle');
  if (toggleBtn) {
    toggleBtn.onclick = () => {
      const stage = $('shop-top-stage');
      if (!stage) return;
      const nextOpen = !stage.classList.contains('is-shop-open');
      hideCardTooltip();
      clearHoverMergeHighlights();
      store.audio.playUI('snap');
      setShopDrawerOpen(nextOpen, { animate: true });
    };
  }

  $('shop-btn-reroll').onclick = () => {
    if (store.run && rollShop(store.run, false, store.settings)) {
      store.audio.playUI('reroll');
      store.backdrop.pulse(0.28);
      saveRun(store.run);
      renderShopScene();
    }
  };
}
