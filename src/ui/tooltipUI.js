import { store, $ } from '../state/gameStore.js';
import { buildCardTooltipHtml, formatPrismDescription } from './boardUI.js';
import { renderRarityStarsSvg } from './cardIcons.js';
import { RARITY_META, getCardDef } from '../data/cards.js';
import { getHeadDef, getHeadDesc, headRankIdx, headRankLabel, renderHeadIconSvg } from '../data/heads.js';
import { canMergeCards, canApplyPatch, canMergeHeads } from '../engine/shop.js';

let tooltipTimer = null;

export function hideCardTooltip() {
  clearTimeout(tooltipTimer);
  const el = $('card-tooltip');
  if (!el) return;
  el.classList.remove('visible');
  el.setAttribute('aria-hidden', 'true');
}

function positionTooltipOver(targetEl, index, totalCols) {
  const el = $('card-tooltip');
  const rect = targetEl.getBoundingClientRect();
  const ttW = el.offsetWidth || 315, ttH = el.offsetHeight || 190, margin = 12;
  let left = index <= 1 ? rect.left : index >= totalCols - 2 ? rect.right - ttW : rect.left + (rect.width / 2) - (ttW / 2);
  left = Math.max(margin, Math.min(window.innerWidth - ttW - margin, left));
  let top = rect.top - ttH - 12;
  if (top < margin) top = Math.min(window.innerHeight - ttH - margin, rect.bottom + 12);
  el.style.left = `${Math.round(left)}px`;
  el.style.top = `${Math.round(top)}px`;
}

export function showCardTooltip(cardEl, cardInstance, index, totalCols, liveStats = null) {
  if (store.dragPayload || !cardInstance) return;
  clearTimeout(tooltipTimer);
  tooltipTimer = setTimeout(() => {
    if (store.dragPayload) return;
    const el = $('card-tooltip');
    if (!el) return;
    el.innerHTML = buildCardTooltipHtml(cardInstance, liveStats);
    el.classList.add('visible');
    el.setAttribute('aria-hidden', 'false');
    positionTooltipOver(cardEl, index, totalCols);
  }, 65);
}

export function showHeadTooltip(headEl, headInput, index, totalCols) {
  if (store.dragPayload || !headInput) return;
  const headId = typeof headInput === 'string' ? headInput : headInput.headId;
  const rank = typeof headInput === 'string' ? 1 : (headInput.rank || 1);
  const def = getHeadDef(headId);
  if (!def) return;
  clearTimeout(tooltipTimer);
  tooltipTimer = setTimeout(() => {
    if (store.dragPayload) return;
    const el = $('card-tooltip');
    if (!el) return;
    const rMeta = RARITY_META[def.rarity] || RARITY_META[2];
    const r = headRankIdx(rank);
    const mkStrip = [0, 1, 2].map((idx) => {
      const lbl = ['MK.I', 'MK.II', 'MK.III'][idx];
      const txt = typeof def.mkSummary === 'function' ? def.mkSummary(idx) : lbl;
      return `<span class="tt-mk-pill ${r === idx ? 'active' : ''}">${lbl}: ${txt}</span>`;
    }).join('');

    el.innerHTML = `
      <div class="tt-bar tt-rarity-${def.rarity}"></div>
      <div class="tt-head">
        <div class="tt-icon">${renderHeadIconSvg(def.id)}</div>
        <div class="tt-titles">
          <div class="tt-name-row"><strong class="tt-name">${def.name}</strong><span class="card-rank-badge">${headRankLabel(rank)}</span></div>
          <div class="tt-meta-row"><span class="tt-rarity-tag tt-r-${def.rarity}">${renderRarityStarsSvg(def.rarity)}<span>${rMeta.label}</span></span><span class="tag">${def.code}</span></div>
        </div>
      </div>
      <div class="tt-desc">${formatPrismDescription(getHeadDesc(def.id, rank))}</div>
      <div class="tt-mk-row">${mkStrip}</div>
      <div class="tt-hint">Arrastra sobre un cabezal identico del mismo MK para fusionar (hasta MK.III), o a un circulo del Deck.</div>
    `;
    el.classList.add('visible');
    el.setAttribute('aria-hidden', 'false');
    positionTooltipOver(headEl, index, totalCols);
  }, 65);
}

export function clearHoverMergeHighlights() {
  document.querySelectorAll('.hover-merge-match, .hover-merge-origin').forEach((el) => {
    el.classList.remove('hover-merge-match', 'hover-merge-origin');
    el.removeAttribute('data-hover-merge');
  });
}

export function highlightHoverMergeMatches(probeCard, originEl, originZone, originIndex) {
  clearHoverMergeHighlights();
  const run = store.run;
  if (!run || !probeCard || store.dragPayload) return;
  const activeSceneEl = $(`scene-${store.currentScene}`);
  if (!activeSceneEl) return;

  const mkRoman = ['', 'MK.I', 'MK.II', 'MK.III', 'MK.IV'];
  let matchCount = 0;

  activeSceneEl.querySelectorAll('.slot[data-zone]').forEach((slotEl) => {
    const z = slotEl.dataset.zone, idx = Number(slotEl.dataset.index);
    if (z === originZone && idx === originIndex) return;
    const other = run[z]?.[idx];
    if (!other) return;
    if (canMergeCards(probeCard, other)) {
      slotEl.classList.add('hover-merge-match');
      slotEl.dataset.hoverMerge = `FUSION -> ${mkRoman[other.rank + 1]}`;
      matchCount++;
    } else if (canApplyPatch(probeCard, other)) {
      slotEl.classList.add('hover-merge-match');
      slotEl.dataset.hoverMerge = `MEJORAR -> ${mkRoman[other.rank + 1]}`;
      matchCount++;
    }
  });

  if (store.currentScene === 'shop' && originZone !== 'shop') {
    activeSceneEl.querySelectorAll('.shop-slot[data-shop-index]').forEach((shopSlotEl) => {
      const sIdx = Number(shopSlotEl.dataset.shopIndex);
      const offer = run.shop?.[sIdx];
      if (!offer || offer.sold) return;
      const def = getCardDef(offer.cardId);
      if (!def) return;
      const shopVirtual = { uid: `shop_probe_${sIdx}`, cardId: offer.cardId, rarity: def.rarity, rank: 1 };
      if (canMergeCards(probeCard, shopVirtual)) {
        shopSlotEl.classList.add('hover-merge-match');
        shopSlotEl.dataset.hoverMerge = 'FUSION -> MK.II';
        matchCount++;
      }
    });
  }

  if (matchCount > 0 && originEl) {
    originEl.classList.add('hover-merge-origin');
    if (originZone === 'shop') originEl.dataset.hoverMerge = `FUSIONABLE (${matchCount})`;
  }
}

export function highlightHoverHeadMergeMatches(probeHead, originEl, originZone, originIndex) {
  clearHoverMergeHighlights();
  const run = store.run;
  if (!run || !probeHead || store.dragPayload) return;
  const activeSceneEl = $(`scene-${store.currentScene}`);
  if (!activeSceneEl) return;

  let matchCount = 0;
  activeSceneEl.querySelectorAll('.head-socket[data-head-zone]').forEach((sockEl) => {
    const z = sockEl.dataset.headZone, idx = Number(sockEl.dataset.headIndex);
    if (z === originZone && idx === originIndex) return;
    const other = run[z]?.[idx];
    if (!other) return;
    if (canMergeHeads(probeHead, other)) {
      sockEl.classList.add('hover-merge-match');
      sockEl.dataset.hoverMerge = `FUSION -> ${headRankLabel((other.rank || 1) + 1)}`;
      matchCount++;
    }
  });

  if (store.currentScene === 'shop' && originZone !== 'headShop') {
    activeSceneEl.querySelectorAll('.head-offer-card[data-head-shop-index]').forEach((offerEl) => {
      const sIdx = Number(offerEl.dataset.headShopIndex);
      const offer = run.headShop?.[sIdx];
      if (!offer || offer.sold) return;
      const shopVirtual = { uid: `head_shop_probe_${sIdx}`, headId: offer.headId, rank: 1 };
      if (canMergeHeads(probeHead, shopVirtual)) {
        offerEl.classList.add('hover-merge-match');
        offerEl.dataset.hoverMerge = 'FUSION -> MK.II';
        matchCount++;
      }
    });
  }

  if (matchCount > 0 && originEl) {
    originEl.classList.add('hover-merge-origin');
    if (originZone === 'headShop') originEl.dataset.hoverMerge = `FUSIONABLE (${matchCount})`;
  }
}
