// ============================================================================
// src/ui/mobileSupport.js
// Capa de compatibilidad y jugabilidad 100% aislada para TELEFONOS.
// En PC no ejecuta absolutamente nada (return inmediato si !isMobileDevice()).
// - Escala la interfaz completa 1:1 al viewport horizontal sin recortes ni solapes.
// - Desactiva aceleracion por hardware (WebGPU / WebGL2) en telefonos.
// - Habilita control tactil completo: Tocar-para-Seleccionar + Tocar-para-Colocar/
//   Fusionar/Vender Y arrastre tactil con el dedo (touchstart/touchmove/touchend).
// ============================================================================

import { store } from '../state/gameStore.js';
import { isMobileDevice } from './viewportGuard.js';
import {
  handleCardDrop,
  handleHeadDrop,
  applyModToSlot,
  ejectPayload,
  highlightValidCardTargets,
  highlightValidHeadTargets,
  highlightValidModTargets,
  clearMergeHighlights,
} from './dragDropUI.js';
import {
  showCardTooltip,
  showHeadTooltip,
  showModTooltip,
  hideCardTooltip,
  highlightHoverMergeMatches,
  highlightHoverHeadMergeMatches,
  clearHoverMergeHighlights,
} from './tooltipUI.js';
import { showSynergyOverlay, clearSynergyOverlay } from './synergyOverlay.js';
import { getCardDef } from '../data/cards.js';
import { getHeadDef } from '../data/heads.js';
import { getCardModDef } from '../data/cardMods.js';

let initialized = false;
let selectedPayload = null; // { kind: 'card'|'head'|'mod', zone?, index, modId?, label }
let pillEl = null;
let pillTextEl = null;

// Estado de arrastre tactil con dedo
let touchDrag = null; // { payload, startX, startY, dragging, ghostEl, overEl }

function updateMobileStageScale() {
  if (!document.body.classList.contains('is-mobile-mode')) return;
  const vw = Math.max(320, window.innerWidth || document.documentElement.clientWidth || 844);
  const vh = Math.max(240, window.innerHeight || document.documentElement.clientHeight || 390);

  // Dimension virtual desktop base (720px de alto; ancho adaptado a la proporcion real del telefono
  // para llenar 100% de la pantalla horizontal 1:1 sin barras negras ni tarjetas aplastadas)
  const baseH = 720;
  const aspect = Math.max(1.55, vw / vh);
  const virtualW = Math.max(1220, Math.min(1620, Math.round(baseH * aspect)));
  const scale = Math.min(vw / virtualW, vh / baseH);
  const virtualH = Math.max(baseH, Math.round(vh / scale));

  const renderedW = virtualW * scale;
  const renderedH = virtualH * scale;
  const offsetX = Math.max(0, Math.round((vw - renderedW) * 0.5));
  const offsetY = Math.max(0, Math.round((vh - renderedH) * 0.5));

  const rootStyle = document.documentElement.style;
  rootStyle.setProperty('--mob-stage-w', `${virtualW}px`);
  rootStyle.setProperty('--mob-stage-h', `${virtualH}px`);
  rootStyle.setProperty('--mob-stage-scale', scale.toFixed(5));
  rootStyle.setProperty('--mob-stage-x', `${offsetX}px`);
  rootStyle.setProperty('--mob-stage-y', `${offsetY}px`);

  // Redimensionar canvases 2D tras aplicar nueva escala
  requestAnimationFrame(() => {
    store.crystal3D?.resize?.();
    store.shopCrystal3D?.resize?.();
    store.cardFX?.resize?.();
  });
}

function ensureSelectPill() {
  if (pillEl && pillEl.isConnected) return;
  pillEl = document.createElement('div');
  pillEl.className = 'mob-select-pill';
  pillEl.id = 'mob-select-pill';
  pillEl.innerHTML = `<span id="mob-select-pill-text"></span><button type="button" class="mob-select-pill-cancel" id="mob-select-pill-cancel">CANCELAR</button>`;
  document.body.appendChild(pillEl);
  pillTextEl = pillEl.querySelector('#mob-select-pill-text');
  pillEl.querySelector('#mob-select-pill-cancel').onclick = (e) => {
    e.stopPropagation();
    clearMobileSelection();
  };
}

export function clearMobileSelection() {
  selectedPayload = null;
  document.querySelectorAll('.mob-selected').forEach((el) => el.classList.remove('mob-selected'));
  document.querySelectorAll('.mob-eject-ready').forEach((el) => el.classList.remove('mob-eject-ready'));
  clearMergeHighlights();
  clearHoverMergeHighlights();
  clearSynergyOverlay();
  hideCardTooltip();
  if (pillEl) pillEl.classList.remove('is-visible');
}

function getPayloadFromElement(target) {
  const run = store.run;
  if (!run || !target) return null;

  const modTok = target.closest?.('.mod-token[data-mod-index]');
  if (modTok) {
    const idx = Number(modTok.dataset.modIndex);
    const item = run.modBench?.[idx];
    if (!item) return null;
    const def = getCardModDef(item.modId);
    return { kind: 'mod', index: idx, modId: item.modId, el: modTok, label: def?.name || 'Grabado' };
  }

  const headSock = target.closest?.('.head-socket[data-head-zone]');
  if (headSock) {
    const zone = headSock.dataset.headZone;
    const index = Number(headSock.dataset.headIndex);
    const head = run[zone]?.[index];
    if (!head) return null;
    const def = getHeadDef(head.headId);
    return { kind: 'head', zone, index, el: headSock, label: def?.name || 'Cabezal' };
  }

  const slot = target.closest?.('.slot[data-zone]');
  if (slot) {
    const zone = slot.dataset.zone;
    const index = Number(slot.dataset.index);
    const card = run[zone]?.[index];
    if (!card) return null;
    const def = getCardDef(card.cardId);
    return { kind: 'card', zone, index, el: slot, label: def?.name || 'Cinta' };
  }

  return null;
}

function selectMobilePayload(payload) {
  clearMobileSelection();
  const run = store.run;
  if (!run || !payload) return;
  selectedPayload = payload;
  payload.el?.classList.add('mob-selected');
  document.querySelectorAll('#eject-zone, #shop-eject-zone').forEach((z) => z.classList.add('mob-eject-ready'));

  if (payload.kind === 'card') {
    const card = run[payload.zone]?.[payload.index];
    if (card) {
      const count = payload.zone === 'deck' ? 6 : 8;
      showCardTooltip(payload.el, card, payload.index, count, null, { deckSlot: payload.zone === 'deck' ? payload.index : null });
      highlightValidCardTargets({ zone: payload.zone, index: payload.index });
      highlightHoverMergeMatches(card, payload.el, payload.zone, payload.index);
      if (payload.zone === 'deck') {
        const deckGrid = payload.el.closest('.deck-grid');
        if (deckGrid) showSynergyOverlay(deckGrid, run, payload.index);
      }
    }
  } else if (payload.kind === 'head') {
    const head = run[payload.zone]?.[payload.index];
    if (head) {
      showHeadTooltip(payload.el, head, payload.index, 6);
      highlightValidHeadTargets({ zone: payload.zone, index: payload.index });
      highlightHoverHeadMergeMatches(head, payload.el, payload.zone, payload.index);
    }
  } else if (payload.kind === 'mod') {
    showModTooltip(payload.el, payload.modId, payload.index, 4);
    highlightValidModTargets(payload.modId);
  }

  ensureSelectPill();
  if (pillTextEl) {
    const actionHint = payload.kind === 'mod'
      ? 'Toca una carta para grabar o EJECT para vender'
      : payload.kind === 'head'
        ? 'Toca un socket bajo el Deck o EJECT'
        : 'Toca un slot para mover/fusionar o EJECT';
    pillTextEl.textContent = `${payload.label.toUpperCase()} // ${actionHint}`;
  }
  pillEl.classList.add('is-visible');
  store.audio?.playUI?.('snap');
}

function executeMobileTargetDrop(payload, targetEl) {
  if (!payload || !targetEl || !store.run || store.isPlayingCombat) return false;

  const ejectEl = targetEl.closest?.('#eject-zone, #shop-eject-zone');
  if (ejectEl) {
    const ok = ejectPayload(payload);
    clearMobileSelection();
    return ok;
  }

  if (payload.kind === 'card') {
    const dstSlot = targetEl.closest?.('.slot[data-zone]');
    if (!dstSlot) return false;
    const dst = { zone: dstSlot.dataset.zone, index: Number(dstSlot.dataset.index) };
    if (dst.zone === payload.zone && dst.index === payload.index) {
      clearMobileSelection();
      return true;
    }
    handleCardDrop({ zone: payload.zone, index: payload.index }, dst);
    clearMobileSelection();
    return true;
  }

  if (payload.kind === 'head') {
    const dstSock = targetEl.closest?.('.head-socket[data-head-zone]');
    if (!dstSock) return false;
    const dst = { zone: dstSock.dataset.headZone, index: Number(dstSock.dataset.headIndex) };
    if (dst.zone === payload.zone && dst.index === payload.index) {
      clearMobileSelection();
      return true;
    }
    handleHeadDrop({ zone: payload.zone, index: payload.index }, dst);
    clearMobileSelection();
    return true;
  }

  if (payload.kind === 'mod') {
    const dstSlot = targetEl.closest?.('.slot[data-zone]');
    if (!dstSlot) return false;
    const dst = { zone: dstSlot.dataset.zone, index: Number(dstSlot.dataset.index) };
    applyModToSlot(payload.index, dst);
    clearMobileSelection();
    return true;
  }

  return false;
}

function cleanupTouchDrag() {
  if (touchDrag?.ghostEl) touchDrag.ghostEl.remove();
  if (touchDrag?.overEl) touchDrag.overEl.classList.remove('drag-over');
  touchDrag = null;
}

function bindMobileTouchInteraction() {
  // 1. Tap-to-Select + Tap-to-Place / Merge / Eject (delegado en Workspace Planning y Shop)
  document.addEventListener('click', (e) => {
    if (!document.body.classList.contains('is-mobile-mode')) return;
    if (!store.run || store.isPlayingCombat) return;
    if (!['planning', 'shop'].includes(store.currentScene)) return;

    // Ignorar clics dentro de modales, tutoriales o botones de barra
    if (e.target.closest?.('#pause-modal, #catalog-modal, #tutorial-calibration-root, #pre-launch-gate, #mob-select-pill, .shop-slot, .head-offer-card, .shop-extra-offer')) {
      return;
    }

    if (selectedPayload) {
      // Intentar soltar en slot / head-socket / eject
      const handled = executeMobileTargetDrop(selectedPayload, e.target);
      if (handled) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      // Si toco otra pieza manipulable de distinto tipo, cambiar seleccion
      const nextPayload = getPayloadFromElement(e.target);
      if (nextPayload) {
        selectMobilePayload(nextPayload);
        return;
      }
      // Si toco fuera, cancelar seleccion
      clearMobileSelection();
      return;
    }

    const picked = getPayloadFromElement(e.target);
    if (picked) {
      selectMobilePayload(picked);
    }
  }, true);

  // 2. Arrastre tactil con dedo (touchstart -> touchmove -> touchend)
  document.addEventListener('touchstart', (e) => {
    if (!document.body.classList.contains('is-mobile-mode')) return;
    if (!store.run || store.isPlayingCombat) return;
    if (!['planning', 'shop'].includes(store.currentScene)) return;
    if (e.touches.length !== 1) { cleanupTouchDrag(); return; }
    if (e.target.closest?.('#pause-modal, #catalog-modal, #tutorial-calibration-root, #pre-launch-gate')) return;

    const payload = getPayloadFromElement(e.target);
    if (!payload) return;
    const t = e.touches[0];
    touchDrag = {
      payload,
      startX: t.clientX,
      startY: t.clientY,
      dragging: false,
      ghostEl: null,
      overEl: null,
    };
  }, { passive: true });

  document.addEventListener('touchmove', (e) => {
    if (!touchDrag || e.touches.length !== 1) return;
    const t = e.touches[0];
    const dist = Math.hypot(t.clientX - touchDrag.startX, t.clientY - touchDrag.startY);
    if (!touchDrag.dragging && dist < 14) return;

    if (!touchDrag.dragging) {
      touchDrag.dragging = true;
      hideCardTooltip();
      const ghost = document.createElement('div');
      ghost.className = 'mob-touch-ghost';
      ghost.textContent = touchDrag.payload.label.toUpperCase();
      document.body.appendChild(ghost);
      touchDrag.ghostEl = ghost;
      if (touchDrag.payload.kind === 'card') highlightValidCardTargets(touchDrag.payload);
      else if (touchDrag.payload.kind === 'head') highlightValidHeadTargets(touchDrag.payload);
      else if (touchDrag.payload.kind === 'mod') highlightValidModTargets(touchDrag.payload.modId);
    }

    e.preventDefault();
    if (touchDrag.ghostEl) {
      touchDrag.ghostEl.style.left = `${t.clientX}px`;
      touchDrag.ghostEl.style.top = `${t.clientY}px`;
    }

    const hit = document.elementFromPoint(t.clientX, t.clientY);
    const dropTarget = hit?.closest?.('.slot[data-zone], .head-socket[data-head-zone], #eject-zone, #shop-eject-zone') || null;
    if (touchDrag.overEl !== dropTarget) {
      touchDrag.overEl?.classList.remove('drag-over');
      touchDrag.overEl = dropTarget;
      touchDrag.overEl?.classList.add('drag-over');
    }
  }, { passive: false });

  document.addEventListener('touchend', (e) => {
    if (!touchDrag) return;
    const drag = touchDrag;
    const touch = e.changedTouches?.[0];
    cleanupTouchDrag();
    if (!drag.dragging || !touch) return;

    const hit = document.elementFromPoint(touch.clientX, touch.clientY);
    if (hit) {
      executeMobileTargetDrop(drag.payload, hit);
    } else {
      clearMobileSelection();
    }
  }, { passive: true });

  document.addEventListener('touchcancel', () => {
    cleanupTouchDrag();
    clearMobileSelection();
  }, { passive: true });
}

export function initMobileSupport({ backdrop, settings } = {}) {
  if (initialized || !isMobileDevice()) return false;
  initialized = true;

  document.body.classList.add('is-mobile-mode');

  // Forzar desactivacion de aceleracion por hardware (shader WebGPU / WebGL2) en telefonos
  if (settings) settings.shaderEnabled = false;
  if (backdrop) {
    backdrop.enabled = false;
    backdrop.backend = 'none';
    backdrop.backendName = 'Desactivado en telefono (sin aceleracion GPU)';
    backdrop.setEnabled?.(false);
  }

  updateMobileStageScale();
  window.addEventListener('resize', updateMobileStageScale);
  window.addEventListener('orientationchange', () => setTimeout(updateMobileStageScale, 120));
  document.addEventListener('fullscreenchange', () => setTimeout(updateMobileStageScale, 100));
  document.addEventListener('webkitfullscreenchange', () => setTimeout(updateMobileStageScale, 100));

  bindMobileTouchInteraction();
  return true;
}
