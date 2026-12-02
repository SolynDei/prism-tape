import { store, $, addLog } from '../state/gameStore.js';
import { assignRoundEncounter, getRoundQuota, rollShop, buyShopItem, buyHeadItem, saveRun } from '../engine/shop.js';
import { buildCardElement, formatPrismDescription, formatRarityTokens } from '../ui/boardUI.js';
import { renderTraitSidebar, hideTraitPopover } from '../ui/traitSidebar.js';
import {
  showCardTooltip, showHeadTooltip, hideCardTooltip,
  highlightHoverMergeMatches, highlightHoverHeadMergeMatches, clearHoverMergeHighlights,
} from '../ui/tooltipUI.js';
import { renderCardGrid, renderHeadSockets, bindEjectZone } from '../ui/dragDropUI.js';
import { UI_ICONS } from '../ui/cardIcons.js';
import { SET_META, getCardDef } from '../data/cards.js';
import { getHeadDef, getHeadDesc, renderHeadIconSvg } from '../data/heads.js';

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

export function renderBossBanner(el) {
  const run = store.run;
  if (!el || !run) return;
  const enc = run.roundEncounter || assignRoundEncounter(run);
  const themeLbl = enc.baseTheme === 'white' ? 'CRISTAL BLANCO' : 'OBSIDIANA';
  const quotaStr = `${getRoundQuota(run).toLocaleString()} LM`;
  const rPad = formatRoundPad(run.round);

  if (enc.isBoss) {
    el.className = 'boss-banner is-boss';
    el.innerHTML = `
      <div class="sb-enemy-top">
        <div class="boss-crystal-pill"><svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12,2 21,9 12,22 3,9" fill="currentColor" fill-opacity="0.2"/><line x1="3" y1="9" x2="21" y2="9"/></svg></div>
        <div class="sb-enemy-head-meta">
          <div class="sb-enemy-badge-row"><span class="boss-badge">JEFE // PISTA ${rPad}</span><span class="tag">${themeLbl}</span></div>
          <span class="boss-name">${enc.name}</span>
        </div>
      </div>
      <div class="boss-rule"><strong>${enc.ruleTitle}:</strong> ${formatPrismDescription(enc.ruleDesc)}</div>
      <div class="sb-enemy-quota-row"><span>OBJETIVO DE PISTA</span><strong>${quotaStr}</strong></div>
    `;
  } else {
    const nextBoss = Math.ceil(run.round / 3) * 3;
    el.className = 'boss-banner';
    el.innerHTML = `
      <div class="sb-enemy-top">
        <div class="boss-crystal-pill"><svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12,3 20,12 12,21 4,12"/></svg></div>
        <div class="sb-enemy-head-meta">
          <div class="sb-enemy-badge-row"><span class="boss-badge">ENEMIGO // PISTA ${rPad}</span><span class="tag">${themeLbl}</span></div>
          <span class="boss-name">${enc.name}</span>
        </div>
      </div>
      <div class="boss-rule">Proximo Jefe en Pista ${formatRoundPad(nextBoss)}.</div>
      <div class="sb-enemy-quota-row"><span>OBJETIVO DE PISTA</span><strong>${quotaStr}</strong></div>
    `;
  }
}

function renderDeckPermanentStrip(el) {
  const run = store.run;
  if (!el || !run) return;
  const quota = getRoundQuota(run);
  const bwHits = Math.floor((run.permBandwidth || 0) / 10);
  const deckCount = run.deck.filter(Boolean).length;

  el.innerHTML = `
    <div class="dt-group">
      <span class="dt-label">BONOS PERMANENTES</span>
      <span class="dt-pill dt-perm-gain">GAIN PERM <strong>+${run.permGain || 0}</strong></span>
      <span class="dt-pill dt-perm-bw">BW PERM <strong>${run.permBandwidth || 0}</strong> (+${bwHits} Hits)</span>
      <span class="dt-pill dt-perm-merge">FUSIONES <strong>${run.totalMerges || 0}</strong></span>
    </div>
    <div class="dt-group">
      <span class="dt-pill">CINTAS EN DECK <strong>${deckCount} / 6</strong></span>
      <span class="dt-pill dt-total-est">OBJETIVO <strong>${quota.toLocaleString()} LM</strong></span>
    </div>
  `;
}

export function renderPlanning() {
  const run = store.run;
  if (!run) return;
  hideCardTooltip();
  clearHoverMergeHighlights();

  renderHearts($('plan-hearts'), run.lives, run.maxLives);
  if ($('plan-round')) $('plan-round').textContent = formatRoundLabel(run);
  if ($('plan-quota')) $('plan-quota').textContent = `${getRoundQuota(run).toLocaleString()} LM`;
  if ($('plan-credits')) $('plan-credits').textContent = `${run.credits} CR`;
  if ($('plan-rerolls')) $('plan-rerolls').textContent = `${run.freeRerolls}`;
  if ($('plan-permgain')) $('plan-permgain').textContent = `+${run.permGain}`;
  if ($('plan-permbw')) $('plan-permbw').textContent = `${run.permBandwidth}`;
  if ($('plan-next-shop')) $('plan-next-shop').textContent = `${run.shopEvery - (run.enemiesDefeated % run.shopEvery)} vict.`;
  if ($('plan-sets-label')) $('plan-sets-label').textContent = `SETS: ${run.enabledSets.map((s) => SET_META[s].label.toUpperCase()).join(' + ')}`;
  if ($('plan-flow-hint')) $('plan-flow-hint').textContent = run.roundEncounter?.id === 'reverse_read' ? 'ORDEN INVERTIDO: 06 -> 01' : 'Hover: arcos SVG y cartas fusionables';

  renderBossBanner($('plan-boss-banner'));
  renderTraitSidebar($('plan-traits'), run);
  renderDeckPermanentStrip($('plan-deck-telemetry'));
  renderCardGrid($('deck-grid'), 'deck', 6);
  renderHeadSockets($('deck-heads-row'), 'deckHeads', 6, $('deck-grid'));
  renderCardGrid($('bench-grid'), 'bench', 8);
  renderHeadSockets($('plan-head-bench'), 'headBench', 6, null);
}

export function renderShopScene() {
  const run = store.run;
  if (!run) return;
  hideCardTooltip();
  clearHoverMergeHighlights();

  renderHearts($('shop-hearts'), run.lives, run.maxLives);
  if ($('shop-credits')) $('shop-credits').textContent = `${run.credits} CR`;
  if ($('shop-free-rerolls')) $('shop-free-rerolls').textContent = `${run.freeRerolls}`;
  if ($('shop-next-round')) $('shop-next-round').textContent = formatRoundLabel(run);
  if ($('shop-quota')) $('shop-quota').textContent = `${getRoundQuota(run).toLocaleString()} LM`;
  if ($('shop-sets-sub')) $('shop-sets-sub').innerHTML = formatRarityTokens(`${run.vipShop ? 'VIP (3*/4*) // ' : ''}${run.enabledSets.map((s) => SET_META[s].label.toUpperCase()).join(' + ')} + GEN`);
  if ($('shop-flow-hint')) {
    $('shop-flow-hint').textContent = run.roundEncounter?.id === 'reverse_read'
      ? 'ORDEN INVERTIDO: 06 -> 01 // Organiza y combate desde aqui'
      : 'Arrastra cartas o cabezales para equipar o fusionar';
  }

  renderBossBanner($('shop-boss-banner'));
  renderTraitSidebar($('shop-traits'), run);
  renderDeckPermanentStrip($('shop-deck-telemetry'));

  const rrBtn = $('shop-btn-reroll');
  rrBtn.disabled = !(run.freeRerolls > 0 || run.credits >= run.rerollCost);
  if (run.freeRerolls > 0) {
    rrBtn.innerHTML = `${UI_ICONS.reroll}<span class="rr-title">REROLL</span><span class="rr-cost rr-free">GRATIS (${run.freeRerolls})</span><span class="rr-next-hint">Pago: ${run.rerollCost} CR</span>`;
  } else {
    rrBtn.innerHTML = `${UI_ICONS.reroll}<span class="rr-title">REROLL</span><span class="rr-cost">${run.rerollCost} CR</span><span class="rr-next-hint">Sig: ${run.rerollCost + 1} CR</span>`;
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
        if (res.ok) { tl.forEach((m) => addLog(m)); store.audio.playUI('buy'); store.backdrop.pulse(0.5); saveRun(run); renderShopScene(); }
        else { addLog(`[CABEZALES] ${res.reason}`); }
      };
    }
    headList.appendChild(row);
  });

  renderCardGrid($('shop-deck-grid'), 'deck', 6);
  renderHeadSockets($('shop-deck-heads-row'), 'deckHeads', 6, $('shop-deck-grid'));
  renderCardGrid($('shop-bench-grid'), 'bench', 8);
  renderHeadSockets($('shop-head-bench'), 'headBench', 6, null);
}

export function initPlanningAndShopBindings(onStartCombat) {
  bindEjectZone($('eject-zone'));
  bindEjectZone($('shop-eject-zone'));

  const launchCombatFromWorkspace = () => {
    if (!store.run || !store.run.deck.some(Boolean)) {
      addLog('[DECK] Coloca al menos una cinta en el Playback Deck.');
      return;
    }
    store.run.vipShop = false;
    store.audio.playUI('snap');
    hideCardTooltip();
    hideTraitPopover();
    clearHoverMergeHighlights();
    store.setScene('combat');
    onStartCombat();
  };

  $('plan-btn-fight').onclick = launchCombatFromWorkspace;
  // Desde TIENDA Y TALLER se inicia combate directo sin pasar por la escena redundante de planeamiento
  $('shop-btn-leave').onclick = launchCombatFromWorkspace;

  $('shop-btn-reroll').onclick = () => {
    if (store.run && rollShop(store.run, false)) {
      store.audio.playUI('reroll');
      store.backdrop.pulse(0.28);
      saveRun(store.run);
      renderShopScene();
    }
  };
}
