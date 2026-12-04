import { store, $, addLog, getDominantDeckSet } from '../state/gameStore.js';
import {
  canApplyPatch, applyPatchCard, canMergeCards, mergeDraggedCards,
  canCrossFuseCards, crossFuseDraggedCards, getHybridRecipeTarget,
  canMergeHeads, mergeDraggedHeads, applyModConsumableToCard,
  ejectCard, ejectHead, saveRun,
} from '../engine/shop.js';
import { buildCardElement, formatPrismDescription, formatRarityTokens, renderCardTitleHtml, renderCardDescriptionHtml } from './boardUI.js';
import { showSynergyOverlay, clearSynergyOverlay } from './synergyOverlay.js';
import {
  showCardTooltip, showHeadTooltip, showModTooltip, showHardwareTooltip, showSlotEnhancementsTooltip, hideCardTooltip,
  highlightHoverMergeMatches, highlightHoverHeadMergeMatches, clearHoverMergeHighlights,
} from './tooltipUI.js';
import { getCardIconSvg, getSetEmblemSvg, renderRarityStarsSvg, UI_ICONS } from './cardIcons.js';
import { getCardDef, getCardSets, isHybridCard, SET_META, RARITY_META } from '../data/cards.js';
import { getCardModDef, renderModIconSvg } from '../data/cardMods.js';
import { getSlotHardwareEnhancements, renderHardwareIconSvg } from '../data/hardware.js';
import { getHeadDef, getHeadShortName, headRankLabel, renderHeadIconSvg } from '../data/heads.js';
import { resolveEncounterDef } from '../data/bosses.js';
import { notifyTutorialEvent } from './tutorialOverlay.js';

let _activePreviewKey = null;

export function hideHybridFusionPreview() {
  _activePreviewKey = null;
  const el = $('hybrid-fusion-preview');
  if (!el) return;
  el.classList.remove('visible', 'pos-left', 'pos-right');
  el.setAttribute('aria-hidden', 'true');
}

function showHybridFusionPreview(hybridDef, srcDef, dstDef, clientX = 0, clientY = 0) {
  const el = $('hybrid-fusion-preview');
  if (!el || !hybridDef) return;
  const key = `${hybridDef.id}|${srcDef?.id || ''}|${dstDef?.id || ''}`;
  if (_activePreviewKey !== key) {
    _activePreviewKey = key;
    const sets = getCardSets(hybridDef);
    const setBadges = sets.map((s) => `<span class="card-set-badge set-badge-${s}">${getSetEmblemSvg(s)}<span>${SET_META[s]?.label || s}</span></span>`).join('');
    const isAttack = hybridDef.type === 'SIGNAL' || (hybridDef.base?.[0] || 0) > 0;
    const statPill = isAttack
      ? `<span class="hfp-stat-pill">BASE <strong>${hybridDef.base[0]}</strong> × <strong>${hybridDef.hits[0]}</strong> HITS</span>`
      : `<span class="hfp-stat-pill">TIPO <strong>${hybridDef.type}</strong></span>`;
    el.innerHTML = `
      <div class="hfp-kicker">${UI_ICONS.hybrid}<span>VISTA PREVIA // FUSION HIBRIDA</span></div>
      <div class="hfp-recipe-row">
        <span class="hfp-part set-${srcDef?.set || 'general'}">${srcDef?.name || 'Cinta A'}</span>
        <span class="hfp-plus">+</span>
        <span class="hfp-part set-${dstDef?.set || 'general'}">${dstDef?.name || 'Cinta B'}</span>
      </div>
      <div class="hfp-card-head">
        <div class="hfp-icon set-${hybridDef.set}" style="--set-c1:${hybridDef.colorA || '#5be2ff'};--set-c2:${hybridDef.colorB || '#ff7cc8'};">${getCardIconSvg(hybridDef.id, hybridDef.set)}</div>
        <div class="hfp-titles">
          <div class="hfp-name-row"><strong>${renderCardTitleHtml(hybridDef)}</strong><span class="card-rank-badge">MK.I</span></div>
          <div class="hfp-meta-row">
            <span class="tt-rarity-tag tt-r-hybrid">${UI_ICONS.hybrid}<span>FUSION HIBRIDA</span></span>
            ${setBadges}
          </div>
          ${statPill}
        </div>
      </div>
      <div class="hfp-desc">${renderCardDescriptionHtml(hybridDef, 0)}</div>
      <div class="hfp-foot">Solo sets distintos en MK.I · Maximo 2 efectos (sube a MK.II+ con copia exacta o Parches)</div>
    `;
  }

  el.classList.add('visible');
  el.setAttribute('aria-hidden', 'false');

  const margin = 14;
  const offsetX = 78;
  const offsetY = 44;
  const w = el.offsetWidth || 350;
  const h = el.offsetHeight || 225;

  // Costado superior derecho alejado del cursor y de la carta arrastrada; si no cabe, costado superior izquierdo
  const fitsRight = (clientX + offsetX + w + margin) <= window.innerWidth;
  let left = fitsRight ? (clientX + offsetX) : (clientX - w - offsetX);
  left = Math.max(margin, Math.min(window.innerWidth - w - margin, left));

  let top = clientY - h - offsetY;
  if (top < margin) top = Math.max(margin, Math.min(window.innerHeight - h - margin, clientY - Math.round(h * 0.55)));

  el.style.left = `${Math.round(left)}px`;
  el.style.top = `${Math.round(top)}px`;
}

export function refreshActiveWorkspace() {
  if (!store.run) return;
  saveRun(store.run);
  store.audio.setSceneContext(store.currentScene, getDominantDeckSet());
  if (store.currentScene === 'shop') store.renderShopScene();
  else if (store.currentScene === 'planning') store.renderPlanning();
}

export function clearMergeHighlights() {
  document.querySelectorAll('.slot.drop-merge-ready, .slot.drop-hybrid-ready, .slot.drop-mod-ready, .head-socket.drop-merge-ready').forEach((s) => {
    s.classList.remove('drop-merge-ready', 'drop-hybrid-ready', 'drop-mod-ready');
    s.removeAttribute('data-merge-label');
    s.removeAttribute('data-hybrid-label');
    s.removeAttribute('data-mod-label');
  });
}

export function highlightValidCardTargets(srcLoc) {
  clearMergeHighlights();
  const run = store.run;
  if (!run || !srcLoc) return;
  const srcCard = run[srcLoc.zone][srcLoc.index];
  if (!srcCard) return;

  const mkRoman = ['', 'MK.I', 'MK.II', 'MK.III', 'MK.IV'];
  document.querySelectorAll('.slot[data-zone]').forEach((slotEl) => {
    const z = slotEl.dataset.zone, idx = Number(slotEl.dataset.index);
    if (z === srcLoc.zone && idx === srcLoc.index) return;
    const dstCard = run[z]?.[idx];
    if (!dstCard) return;
    if (canApplyPatch(srcCard, dstCard)) {
      slotEl.classList.add('drop-merge-ready');
      slotEl.dataset.mergeLabel = `MEJORAR -> ${mkRoman[dstCard.rank + 1]}`;
    } else if (canMergeCards(srcCard, dstCard)) {
      slotEl.classList.add('drop-merge-ready');
      slotEl.dataset.mergeLabel = `FUSIONAR -> ${mkRoman[dstCard.rank + 1]}`;
    } else {
      const hybridDef = getHybridRecipeTarget(srcCard, dstCard, store.settings);
      if (hybridDef) {
        slotEl.classList.add('drop-hybrid-ready');
        slotEl.dataset.hybridLabel = 'FUSION -> HIBRIDA';
      }
    }
  });
}

export function highlightValidModTargets(modId) {
  clearMergeHighlights();
  const run = store.run;
  const mDef = getCardModDef(modId);
  if (!run || !mDef) return;
  document.querySelectorAll('.slot[data-zone]').forEach((slotEl) => {
    const z = slotEl.dataset.zone, idx = Number(slotEl.dataset.index);
    const dstCard = run[z]?.[idx];
    if (!dstCard) return;
    const def = getCardDef(dstCard.cardId);
    if (!def || def.tags?.includes('PATCH')) return;
    if ((dstCard.mods || []).includes(modId)) return;
    slotEl.classList.add('drop-mod-ready');
    slotEl.dataset.modLabel = `GRABAR ${mDef.shortLabel}`;
  });
}

export function highlightValidHeadTargets(srcLoc) {
  clearMergeHighlights();
  const run = store.run;
  if (!run || !srcLoc) return;
  const srcHead = run[srcLoc.zone]?.[srcLoc.index];
  if (!srcHead) return;

  document.querySelectorAll('.head-socket[data-head-zone]').forEach((sockEl) => {
    const z = sockEl.dataset.headZone, idx = Number(sockEl.dataset.headIndex);
    if (z === srcLoc.zone && idx === srcLoc.index) return;
    const dstHead = run[z]?.[idx];
    if (canMergeHeads(srcHead, dstHead)) {
      sockEl.classList.add('drop-merge-ready');
      sockEl.dataset.mergeLabel = `FUSION -> ${headRankLabel((dstHead.rank || 1) + 1)}`;
    }
  });
}

export function handleCardDrop(src, dst) {
  const run = store.run;
  if (!run || store.isPlayingCombat || !src || !dst) return;
  if (src.zone === dst.zone && src.index === dst.index) return;
  const srcCard = run[src.zone][src.index], dstCard = run[dst.zone][dst.index];
  if (!srcCard) return;

  if (canApplyPatch(srcCard, dstCard)) {
    const tl = [];
    const ok = applyPatchCard(run, src, dst, tl);
    if (ok) { tl.forEach((m) => addLog(m)); store.audio.playUI('merge'); store.backdrop.pulse(0.95); }
    else { tl.forEach((m) => addLog(m)); }
    refreshActiveWorkspace();
    if (ok) notifyTutorialEvent('card_merge');
    return;
  }
  if (canMergeCards(srcCard, dstCard)) {
    const tl = [];
    const ok = mergeDraggedCards(run, src, dst, tl);
    if (ok) { tl.forEach((m) => addLog(m)); store.audio.playUI('merge'); store.backdrop.pulse(0.95); }
    refreshActiveWorkspace();
    if (ok) notifyTutorialEvent('card_merge');
    return;
  }
  if (canCrossFuseCards(srcCard, dstCard, store.settings)) {
    const tl = [];
    const ok = crossFuseDraggedCards(run, src, dst, tl, store.settings);
    if (ok) {
      tl.forEach((m) => addLog(m));
      store.audio.playUI('milestone', 2);
      store.backdrop.pulse(1.25);
    }
    refreshActiveWorkspace();
    if (ok) notifyTutorialEvent('hybrid_merge');
    return;
  }
  run[dst.zone][dst.index] = srcCard;
  run[src.zone][src.index] = dstCard;
  store.audio.playUI('snap');
  refreshActiveWorkspace();
  if (dst.zone === 'deck') notifyTutorialEvent('deck_place', { src, dst });
}

export function handleHeadDrop(src, dst) {
  const run = store.run;
  if (!run || store.isPlayingCombat || !src || !dst) return;
  if (src.zone === dst.zone && src.index === dst.index) return;
  const srcHead = run[src.zone][src.index], dstHead = run[dst.zone][dst.index];
  if (!srcHead) return;

  if (canMergeHeads(srcHead, dstHead)) {
    const tl = [];
    const ok = mergeDraggedHeads(run, src, dst, tl);
    if (ok) {
      tl.forEach((m) => addLog(m));
      store.audio.playUI('merge');
      store.backdrop.pulse(0.95);
    }
    refreshActiveWorkspace();
    if (ok) notifyTutorialEvent('head_equip');
    return;
  }

  run[dst.zone][dst.index] = srcHead;
  run[src.zone][src.index] = dstHead;
  store.audio.playUI('snap');
  store.backdrop.pulse(0.35);
  refreshActiveWorkspace();
  if (dst.zone === 'deckHeads') notifyTutorialEvent('head_equip', { src, dst });
}

export function renderCardGrid(containerEl, zoneName, count) {
  if (!containerEl) return;
  const run = store.run;
  containerEl.innerHTML = '';
  const list = run[zoneName];
  const encounter = resolveEncounterDef(run.roundEncounter);
  const maxDeckSlots = run.runMods?.maxDeckSlots || 6;

  const hasDoubleIntro = (run.hardware || []).includes('hw_double_intro');

  for (let i = 0; i < count; i++) {
    const slot = document.createElement('div');
    slot.className = 'slot';
    slot.dataset.zone = zoneName;
    slot.dataset.index = i;
    const card = list[i];
    const cardDef = card ? getCardDef(card.cardId) : null;
    let slotHws = [];
    if (zoneName === 'deck') {
      if (i === 0 || (i === 1 && hasDoubleIntro)) slot.classList.add('slot-intro');
      if (i === maxDeckSlots - 1) slot.classList.add('slot-outro');
      if (i >= maxDeckSlots) slot.classList.add('slot-sealed');
      else {
        const isBlocked = typeof encounter?.isSlotBlocked === 'function' ? encounter.isSlotBlocked(i) : (encounter?.disabledSlot === i);
        if (isBlocked) slot.classList.add('slot-boss-disabled');
      }
      slotHws = getSlotHardwareEnhancements(run, i, {
        def: cardDef,
        headInst: (run.deckHeads || [])[i] || null,
        isHybrid: cardDef ? isHybridCard(cardDef) : false,
      });
      if (slotHws.length > 0) slot.classList.add('slot-has-hw');
    }

    const labelText = zoneName === 'deck'
      ? (i === 0 ? '01 // INTRO' : (i === 1 && hasDoubleIntro) ? '02 // INTRO' : i === maxDeckSlots - 1 ? `0${i + 1} // OUTRO` : `0${i + 1}`)
      : `B-0${i + 1}`;
    const labelBar = document.createElement('div');
    labelBar.className = 'slot-label';
    labelBar.innerHTML = `<span>${labelText}</span>`;

    if (slotHws.length > 0) {
      const hwBadges = document.createElement('div');
      hwBadges.className = 'slot-hw-badges';
      slotHws.forEach((hw) => {
        const pip = document.createElement('span');
        pip.className = 'slot-hw-pip';
        pip.style.setProperty('--hw-c', hw.accent);
        pip.innerHTML = renderHardwareIconSvg(hw.id, 'slot-hw-svg');
        pip.addEventListener('mouseenter', (ev) => {
          ev.stopPropagation();
          showHardwareTooltip(pip, hw.id, i, count);
        });
        pip.addEventListener('mouseleave', hideCardTooltip);
        hwBadges.appendChild(pip);
      });
      hwBadges.addEventListener('mouseenter', () => {
        if (slotHws.length > 1) showSlotEnhancementsTooltip(hwBadges, i, slotHws, i, count);
      });
      labelBar.appendChild(hwBadges);
    }
    slot.appendChild(labelBar);

    slot.addEventListener('dragover', (e) => {
      if (store.dragPayload?.kind !== 'card' && store.dragPayload?.kind !== 'mod') return;
      e.preventDefault();
      slot.classList.add('drag-over');
      if (store.dragPayload?.kind === 'card') {
        const srcLoc = store.dragPayload;
        const srcCard = run[srcLoc.zone]?.[srcLoc.index];
        const dstCard = run[zoneName]?.[i];
        const hybridDef = (srcLoc.zone !== zoneName || srcLoc.index !== i)
          ? getHybridRecipeTarget(srcCard, dstCard, store.settings)
          : null;
        if (hybridDef) {
          showHybridFusionPreview(hybridDef, getCardDef(srcCard?.cardId), getCardDef(dstCard?.cardId), e.clientX, e.clientY);
        } else {
          hideHybridFusionPreview();
        }
      }
    });
    slot.addEventListener('dragleave', (e) => {
      if (e.relatedTarget && slot.contains(e.relatedTarget)) return;
      slot.classList.remove('drag-over');
      hideHybridFusionPreview();
    });
    slot.addEventListener('drop', (e) => {
      e.preventDefault();
      slot.classList.remove('drag-over');
      hideHybridFusionPreview();
      clearMergeHighlights();
      clearHoverMergeHighlights();
      if (store.dragPayload?.kind === 'card') {
        const src = store.dragPayload;
        store.dragPayload = null;
        handleCardDrop(src, { zone: zoneName, index: i });
      } else if (store.dragPayload?.kind === 'mod') {
        const src = store.dragPayload;
        store.dragPayload = null;
        const tl = [];
        if (applyModConsumableToCard(run, src.index, { zone: zoneName, index: i }, tl)) {
          tl.forEach((m) => addLog(m));
          store.audio.playUI('merge');
          store.backdrop.pulse(0.8);
          refreshActiveWorkspace();
          notifyTutorialEvent('mod_apply');
        } else {
          tl.forEach((m) => addLog(m));
        }
      }
    });

    if (card) {
      const cardEl = buildCardElement(card, { mode: zoneName === 'deck' ? 'deck' : 'bench', liveStats: null });
      cardEl.draggable = true;

      cardEl.addEventListener('mouseenter', () => {
        showCardTooltip(cardEl, card, i, count, null, { deckSlot: zoneName === 'deck' ? i : null });
        highlightHoverMergeMatches(card, slot, zoneName, i);
        if (zoneName === 'deck') showSynergyOverlay(containerEl, run, i);
      });
      cardEl.addEventListener('mouseleave', () => {
        hideCardTooltip();
        clearHoverMergeHighlights();
        if (zoneName === 'deck') clearSynergyOverlay(containerEl);
      });
      cardEl.addEventListener('dragstart', (e) => {
        hideCardTooltip();
        hideHybridFusionPreview();
        clearHoverMergeHighlights();
        if (zoneName === 'deck') clearSynergyOverlay(containerEl);
        store.dragPayload = { kind: 'card', zone: zoneName, index: i };
        cardEl.classList.add('is-dragging');
        if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
        highlightValidCardTargets(store.dragPayload);
      });
      cardEl.addEventListener('dragend', () => {
        cardEl.classList.remove('is-dragging');
        store.dragPayload = null;
        hideHybridFusionPreview();
        clearMergeHighlights();
      });
      slot.appendChild(cardEl);
    } else {
      const empty = document.createElement('div');
      empty.className = 'slot-empty-hint';
      empty.textContent = zoneName === 'deck' ? (i >= maxDeckSlots ? 'SELLADO' : 'CINTA') : 'VACIO';
      slot.appendChild(empty);
    }
    containerEl.appendChild(slot);
  }
}

export function renderHeadSockets(containerEl, zoneName, count, linkedDeckGridEl = null) {
  if (!containerEl) return;
  const run = store.run;
  containerEl.innerHTML = '';
  const list = run[zoneName] || Array(count).fill(null);

  for (let i = 0; i < count; i++) {
    const inst = list[i], def = inst ? getHeadDef(inst.headId) : null;
    const rank = inst?.rank || 1;
    const wrap = document.createElement('div');
    wrap.className = `head-socket-wrap ${def ? 'has-head' : ''}`;
    const socket = document.createElement('div');
    socket.className = 'head-socket';
    socket.dataset.headZone = zoneName;
    socket.dataset.headIndex = i;

    socket.addEventListener('dragover', (e) => { if (store.dragPayload?.kind !== 'head') return; e.preventDefault(); socket.classList.add('drag-over'); });
    socket.addEventListener('dragleave', () => socket.classList.remove('drag-over'));
    socket.addEventListener('drop', (e) => {
      e.preventDefault();
      socket.classList.remove('drag-over');
      clearMergeHighlights();
      clearHoverMergeHighlights();
      if (store.dragPayload?.kind === 'head') {
        const src = store.dragPayload;
        store.dragPayload = null;
        handleHeadDrop(src, { zone: zoneName, index: i });
      }
    });

    if (def) {
      const disc = document.createElement('div');
      disc.className = `head-disc hd-r${def.rarity} hd-rank-${rank}`;
      if (inst.justMerged) { disc.classList.add('merged-anim'); inst.justMerged = false; }
      disc.draggable = true;
      disc.innerHTML = `${renderHeadIconSvg(def.id)}<span class="head-rank-pip">${headRankLabel(rank)}</span>`;
      disc.addEventListener('mouseenter', () => {
        showHeadTooltip(disc, inst, i, count);
        highlightHoverHeadMergeMatches(inst, socket, zoneName, i);
        if (linkedDeckGridEl) showSynergyOverlay(linkedDeckGridEl, run, i);
      });
      disc.addEventListener('mouseleave', () => {
        hideCardTooltip();
        clearHoverMergeHighlights();
        if (linkedDeckGridEl) clearSynergyOverlay(linkedDeckGridEl);
      });
      disc.addEventListener('dragstart', (e) => {
        hideCardTooltip();
        clearHoverMergeHighlights();
        if (linkedDeckGridEl) clearSynergyOverlay(linkedDeckGridEl);
        store.dragPayload = { kind: 'head', zone: zoneName, index: i };
        disc.classList.add('is-dragging');
        if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
        highlightValidHeadTargets(store.dragPayload);
      });
      disc.addEventListener('dragend', () => { disc.classList.remove('is-dragging'); store.dragPayload = null; clearMergeHighlights(); });
      socket.appendChild(disc);
    }

    const cap = document.createElement('div');
    cap.className = 'head-socket-caption';
    cap.innerHTML = def ? formatRarityTokens(getHeadShortName(def.id, rank)) : (zoneName === 'deckHeads' ? `MOD 0${i + 1}` : `H-0${i + 1}`);
    wrap.appendChild(socket);
    wrap.appendChild(cap);
    containerEl.appendChild(wrap);
  }
}

export function renderModBench(containerEl) {
  if (!containerEl || !store.run) return;
  const list = store.run.modBench || Array(4).fill(null);
  containerEl.innerHTML = '';

  list.forEach((item, idx) => {
    if (!item) {
      const empty = document.createElement('span');
      empty.className = 'mod-token-empty';
      empty.textContent = `M-0${idx + 1}`;
      containerEl.appendChild(empty);
      return;
    }
    const def = getCardModDef(item.modId);
    if (!def) return;
    const tok = document.createElement('div');
    tok.className = 'mod-token';
    tok.dataset.modIndex = idx;
    tok.style.setProperty('--mod-c', def.accent);
    tok.draggable = true;
    tok.innerHTML = `${renderModIconSvg(def.id, 'mod-tok-svg')}<span>${def.shortLabel}</span>`;
    tok.addEventListener('mouseenter', () => showModTooltip(tok, def.id, idx, list.length));
    tok.addEventListener('mouseleave', hideCardTooltip);
    tok.addEventListener('dragstart', (e) => {
      hideCardTooltip();
      hideHybridFusionPreview();
      clearHoverMergeHighlights();
      store.dragPayload = { kind: 'mod', index: idx, modId: def.id };
      if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
      highlightValidModTargets(def.id);
    });
    tok.addEventListener('dragend', () => { store.dragPayload = null; hideHybridFusionPreview(); clearMergeHighlights(); });
    containerEl.appendChild(tok);
  });
}

export function applyModToSlot(modIndex, dst) {
  const run = store.run;
  if (!run || store.isPlayingCombat || !dst) return false;
  const tl = [];
  if (applyModConsumableToCard(run, modIndex, dst, tl)) {
    tl.forEach((m) => addLog(m));
    store.audio.playUI('merge');
    store.backdrop.pulse(0.8);
    refreshActiveWorkspace();
    notifyTutorialEvent('mod_apply');
    return true;
  }
  tl.forEach((m) => addLog(m));
  return false;
}

export function ejectPayload(payload) {
  if (!payload || !store.run || store.isPlayingCombat) return false;
  const tl = [];
  let didEject = false;
  if (payload.kind === 'card' && ejectCard(store.run, payload.zone, payload.index, tl)) { tl.forEach((m) => addLog(m)); store.audio.playUI('eject'); store.backdrop.pulse(0.45); didEject = true; }
  else if (payload.kind === 'head' && ejectHead(store.run, payload.zone, payload.index, tl)) { tl.forEach((m) => addLog(m)); store.audio.playUI('eject'); store.backdrop.pulse(0.45); didEject = true; }
  else if (payload.kind === 'mod' && store.run.modBench?.[payload.index]) {
    const mDef = getCardModDef(store.run.modBench[payload.index].modId);
    store.run.modBench[payload.index] = null;
    const refund = Math.max(2, Math.floor((mDef?.cost || 5) * 0.4));
    store.run.credits += refund;
    addLog(`[EJECT GRABADO] ${mDef?.name || 'Grabado'} vendido -> +${refund} CR`);
    store.audio.playUI('eject');
    didEject = true;
  }
  refreshActiveWorkspace();
  if (didEject) notifyTutorialEvent('card_eject');
  return didEject;
}

export function bindEjectZone(el) {
  if (!el) return;
  el.ondragover = (e) => { if (store.dragPayload) { e.preventDefault(); el.classList.add('drag-over'); hideHybridFusionPreview(); } };
  el.ondragleave = () => el.classList.remove('drag-over');
  el.ondrop = (e) => {
    e.preventDefault();
    el.classList.remove('drag-over');
    hideHybridFusionPreview();
    clearMergeHighlights();
    clearHoverMergeHighlights();
    if (!store.dragPayload || !store.run) return;
    const payload = store.dragPayload;
    store.dragPayload = null;
    ejectPayload(payload);
  };
}
