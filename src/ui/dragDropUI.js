import { store, addLog, getDominantDeckSet } from '../state/gameStore.js';
import {
  canApplyPatch, applyPatchCard, canMergeCards, mergeDraggedCards,
  canMergeHeads, mergeDraggedHeads, ejectCard, ejectHead, saveRun,
} from '../engine/shop.js';
import { buildCardElement, formatRarityTokens } from './boardUI.js';
import { showSynergyOverlay, clearSynergyOverlay } from './synergyOverlay.js';
import {
  showCardTooltip, showHeadTooltip, hideCardTooltip,
  highlightHoverMergeMatches, highlightHoverHeadMergeMatches, clearHoverMergeHighlights,
} from './tooltipUI.js';
import { getHeadDef, getHeadShortName, headRankLabel, renderHeadIconSvg } from '../data/heads.js';

export function refreshActiveWorkspace() {
  if (!store.run) return;
  saveRun(store.run);
  store.audio.setSceneContext(store.currentScene, getDominantDeckSet());
  if (store.currentScene === 'shop') store.renderShopScene();
  else if (store.currentScene === 'planning') store.renderPlanning();
}

export function clearMergeHighlights() {
  document.querySelectorAll('.slot.drop-merge-ready, .head-socket.drop-merge-ready').forEach((s) => {
    s.classList.remove('drop-merge-ready');
    s.removeAttribute('data-merge-label');
  });
}

function highlightValidCardTargets(srcLoc) {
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
    }
  });
}

function highlightValidHeadTargets(srcLoc) {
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

function handleCardDrop(src, dst) {
  const run = store.run;
  if (!run || store.isPlayingCombat || !src || !dst) return;
  if (src.zone === dst.zone && src.index === dst.index) return;
  const srcCard = run[src.zone][src.index], dstCard = run[dst.zone][dst.index];
  if (!srcCard) return;

  if (canApplyPatch(srcCard, dstCard)) {
    const tl = [];
    if (applyPatchCard(run, src, dst, tl)) { tl.forEach((m) => addLog(m)); store.audio.playUI('merge'); store.backdrop.pulse(0.95); }
    else { tl.forEach((m) => addLog(m)); }
    refreshActiveWorkspace();
    return;
  }
  if (canMergeCards(srcCard, dstCard)) {
    const tl = [];
    if (mergeDraggedCards(run, src, dst, tl)) { tl.forEach((m) => addLog(m)); store.audio.playUI('merge'); store.backdrop.pulse(0.95); }
    refreshActiveWorkspace();
    return;
  }
  run[dst.zone][dst.index] = srcCard;
  run[src.zone][src.index] = dstCard;
  store.audio.playUI('snap');
  refreshActiveWorkspace();
}

function handleHeadDrop(src, dst) {
  const run = store.run;
  if (!run || store.isPlayingCombat || !src || !dst) return;
  if (src.zone === dst.zone && src.index === dst.index) return;
  const srcHead = run[src.zone][src.index], dstHead = run[dst.zone][dst.index];
  if (!srcHead) return;

  if (canMergeHeads(srcHead, dstHead)) {
    const tl = [];
    if (mergeDraggedHeads(run, src, dst, tl)) {
      tl.forEach((m) => addLog(m));
      store.audio.playUI('merge');
      store.backdrop.pulse(0.95);
    }
    refreshActiveWorkspace();
    return;
  }

  run[dst.zone][dst.index] = srcHead;
  run[src.zone][src.index] = dstHead;
  store.audio.playUI('snap');
  store.backdrop.pulse(0.35);
  refreshActiveWorkspace();
}

export function renderCardGrid(containerEl, zoneName, count) {
  const run = store.run;
  containerEl.innerHTML = '';
  const list = run[zoneName];
  const boss = run.roundEncounter?.isBoss ? run.roundEncounter : null;
  const isReversed = boss?.id === 'reverse_read';

  for (let i = 0; i < count; i++) {
    const slot = document.createElement('div');
    slot.className = 'slot';
    slot.dataset.zone = zoneName;
    slot.dataset.index = i;
    if (zoneName === 'deck') {
      if (isReversed ? i === 5 : i === 0) slot.classList.add('slot-intro');
      if (isReversed ? i === 0 : i === 5) slot.classList.add('slot-outro');
      if (boss?.id === 'dead_slot' && i === boss.disabledSlot) slot.classList.add('slot-boss-disabled');
    }

    const labelText = zoneName === 'deck'
      ? (isReversed ? (i === 5 ? '06 // INTRO' : i === 0 ? '01 // OUTRO' : `0${i + 1}`) : (i === 0 ? '01 // INTRO' : i === 5 ? '06 // OUTRO' : `0${i + 1}`))
      : `B-0${i + 1}`;
    slot.innerHTML = `<div class="slot-label"><span>${labelText}</span></div>`;

    slot.addEventListener('dragover', (e) => { if (store.dragPayload?.kind !== 'card') return; e.preventDefault(); slot.classList.add('drag-over'); });
    slot.addEventListener('dragleave', () => slot.classList.remove('drag-over'));
    slot.addEventListener('drop', (e) => {
      e.preventDefault();
      slot.classList.remove('drag-over');
      clearMergeHighlights();
      clearHoverMergeHighlights();
      if (store.dragPayload?.kind === 'card') {
        const src = store.dragPayload;
        store.dragPayload = null;
        handleCardDrop(src, { zone: zoneName, index: i });
      }
    });

    const card = list[i];
    if (card) {
      const cardEl = buildCardElement(card, { mode: zoneName === 'deck' ? 'deck' : 'bench', liveStats: null });
      cardEl.draggable = true;

      cardEl.addEventListener('mouseenter', () => {
        showCardTooltip(cardEl, card, i, count, null);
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
        clearHoverMergeHighlights();
        if (zoneName === 'deck') clearSynergyOverlay(containerEl);
        store.dragPayload = { kind: 'card', zone: zoneName, index: i };
        cardEl.classList.add('is-dragging');
        if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
        highlightValidCardTargets(store.dragPayload);
      });
      cardEl.addEventListener('dragend', () => { cardEl.classList.remove('is-dragging'); store.dragPayload = null; clearMergeHighlights(); });
      slot.appendChild(cardEl);
    } else {
      const empty = document.createElement('div');
      empty.className = 'slot-empty-hint';
      empty.textContent = zoneName === 'deck' ? 'CINTA' : 'VACIO';
      slot.appendChild(empty);
    }
    containerEl.appendChild(slot);
  }
}

export function renderHeadSockets(containerEl, zoneName, count, linkedDeckGridEl = null) {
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

export function bindEjectZone(el) {
  if (!el) return;
  el.ondragover = (e) => { if (store.dragPayload) { e.preventDefault(); el.classList.add('drag-over'); } };
  el.ondragleave = () => el.classList.remove('drag-over');
  el.ondrop = (e) => {
    e.preventDefault();
    el.classList.remove('drag-over');
    clearMergeHighlights();
    clearHoverMergeHighlights();
    if (!store.dragPayload || !store.run) return;
    const tl = [];
    if (store.dragPayload.kind === 'card' && ejectCard(store.run, store.dragPayload.zone, store.dragPayload.index, tl)) { tl.forEach((m) => addLog(m)); store.audio.playUI('eject'); store.backdrop.pulse(0.45); }
    else if (store.dragPayload.kind === 'head' && ejectHead(store.run, store.dragPayload.zone, store.dragPayload.index, tl)) { tl.forEach((m) => addLog(m)); store.audio.playUI('eject'); store.backdrop.pulse(0.45); }
    store.dragPayload = null;
    refreshActiveWorkspace();
  };
}
