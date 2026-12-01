import { store, $ } from '../state/gameStore.js';
import { buildCardTooltipHtml, formatPrismDescription } from './boardUI.js';
import { renderRarityStarsSvg } from './cardIcons.js';
import { RARITY_META, getCardDef } from '../data/cards.js';
import { getHeadDef, renderHeadIconSvg } from '../data/heads.js';
import { canMergeCards, canApplyPatch } from '../engine/shop.js';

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

export function showHeadTooltip(headEl, headId, index, totalCols) {
  if (store.dragPayload || !headId) return;
  const def = getHeadDef(headId);
  if (!def) return;
  clearTimeout(tooltipTimer);
  tooltipTimer = setTimeout(() => {
    if (store.dragPayload) return;
    const el = $('card-tooltip');
    if (!el) return;
    const rMeta = RARITY_META[def.rarity] || RARITY_META[2];
    el.innerHTML = `
      <div class="tt-bar tt-rarity-${def.rarity}"></div>
      <div class="tt-head">
        <div class="tt-icon">${renderHeadIconSvg(def.id)}</div>
        <div class="tt-titles">
          <div class="tt-name-row"><strong class="tt-name">${def.name}</strong><span class="tag">CABEZAL</span></div>
          <div class="tt-meta-row"><span class="tt-rarity-tag tt-r-${def.rarity}">${renderRarityStarsSvg(def.rarity)}<span>${rMeta.label}</span></span><span class="tag">${def.code}</span></div>
        </div>
      </div>
      <div class="tt-desc">${formatPrismDescription(def.desc)}</div>
      <div class="tt-hint">Arrastra a un circulo del Deck (1 por slot), a almacen o a EJECT para vender.</div>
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