// ============================================================================
// src/ui/mobileSupport.js
// Capa de interaccion tactil y sincronizacion ligera 100% exclusiva para MOVIL.
// En PC retorna de inmediato (!isMobileDevice()) sin ejecutar absolutamente nada.
// - CERO escalado 1:1: el layout usa CSS nativo responsivo horizontal.
// - Sincroniza automaticamente lecturas de cartas (.card-power-arc) a texto CSS
//   plano (sin SVG curvos <textPath> ni filtros) para cualquier carta actual o futura.
// - Control tactil completo: Tocar-para-Seleccionar/Colocar/Fusionar/Vender,
//   arrastre directo con el dedo, inspeccion por toque y vista previa en tienda.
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
import { hideTraitPopover } from './traitSidebar.js';
import { hideGlossaryTooltip } from './glossaryUI.js';
import { showSynergyOverlay, clearSynergyOverlay } from './synergyOverlay.js';
import { getCardDef } from '../data/cards.js';
import { getHeadDef } from '../data/heads.js';
import { getCardModDef } from '../data/cardMods.js';

let initialized = false;
let selectedPayload = null;
let armedHwChip = null;
let pillEl = null;
let pillTextEl = null;
let touchDrag = null;
let shopPreviewTimer = null;
let suppressShopClickUntil = 0;

function syncSingleCardArc(arcEl) {
  if (!arcEl || !(arcEl instanceof Element)) return;
  const raw = arcEl.getAttribute('data-readout-key') || '';
  const sep = raw.indexOf('|');
  const mainText = sep >= 0 ? raw.slice(0, sep) : raw;
  const multText = sep >= 0 ? raw.slice(sep + 1) : '';

  if (arcEl.dataset.mobMain !== mainText) arcEl.dataset.mobMain = mainText;
  if (arcEl.dataset.mobMult !== multText) arcEl.dataset.mobMult = multText;

  const svg = arcEl.querySelector('.power-arc-svg');
  if (svg) {
    const cls = svg.classList;
    const dmgState = cls.contains('dmg-buffed')
      ? 'buffed'
      : cls.contains('dmg-debuffed')
        ? 'debuffed'
        : cls.contains('dmg-filter')
          ? 'filter'
          : 'base';
    const multState = cls.contains('mult-buffed')
      ? 'buffed'
      : cls.contains('mult-debuffed')
        ? 'debuffed'
        : 'base';
    if (arcEl.dataset.dmgState !== dmgState) arcEl.dataset.dmgState = dmgState;
    if (arcEl.dataset.multState !== multState) arcEl.dataset.multState = multState;
  }
}

function syncSubtreeCardArcs(root) {
  if (!root || !(root instanceof Element)) return;
  if (root.matches('.card-power-arc')) syncSingleCardArc(root);
  root.querySelectorAll('.card-power-arc').forEach(syncSingleCardArc);
}

function initMobileCardArcObserver() {
  syncSubtreeCardArcs(document.body);
  if (typeof MutationObserver === 'undefined') return;
  const obs = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === 'attributes' && m.target instanceof Element) {
        syncSingleCardArc(m.target);
      } else if (m.type === 'childList') {
        for (const node of m.addedNodes) {
          if (node.nodeType === 1) syncSubtreeCardArcs(node);
        }
      }
    }
  });
  obs.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['data-readout-key'],
  });
}

function ensureSelectPill() {
  if (pillEl && pillEl.isConnected) return;
  pillEl = document.createElement('div');
  pillEl.className = 'mob-select-pill';
  pillEl.id = 'mob-select-pill';
  pillEl.innerHTML = `<span id="mob-select-pill-text"></span><button type="button" class="mob-select-pill-cancel" id="mob-select-pill-cancel">CERRAR</button>`;
  document.body.appendChild(pillEl);
  pillTextEl = pillEl.querySelector('#mob-select-pill-text');
  pillEl.querySelector('#mob-select-pill-cancel').onclick = (e) => {
    e.stopPropagation();
    clearMobileSelection();
  };
}

function showPillMessage(text) {
  ensureSelectPill();
  if (pillTextEl) pillTextEl.textContent = text;
  pillEl.classList.add('is-visible');
}

export function clearMobileSelection() {
  selectedPayload = null;
  armedHwChip = null;
  document.querySelectorAll('.mob-selected').forEach((el) => el.classList.remove('mob-selected'));
  document.querySelectorAll('.mob-eject-ready').forEach((el) => el.classList.remove('mob-eject-ready'));
  clearMergeHighlights();
  clearHoverMergeHighlights();
  clearSynergyOverlay();
  hideCardTooltip();
  hideTraitPopover();
  hideGlossaryTooltip();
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

  const actionHint = payload.kind === 'mod'
    ? 'Toca carta para grabar o EJECT'
    : payload.kind === 'head'
      ? 'Toca socket del Deck o EJECT'
      : 'Toca destino / fusionar o EJECT';
  showPillMessage(`${payload.label.toUpperCase()} · ${actionHint}`);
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

function clearShopPreviewTimer() {
  if (shopPreviewTimer) {
    clearTimeout(shopPreviewTimer);
    shopPreviewTimer = null;
  }
}

function cleanupTouchDrag() {
  clearShopPreviewTimer();
  if (touchDrag?.ghostEl) touchDrag.ghostEl.remove();
  if (touchDrag?.overEl) touchDrag.overEl.classList.remove('drag-over');
  touchDrag = null;
}

function bindMobileTouchInteraction() {
  // 1. Interaccion por toque (Seleccion, Colocacion, Inspeccion de Rasgos/Glosario/Hardware)
  document.addEventListener('click', (e) => {
    if (!document.body.classList.contains('is-mobile-mode')) return;

    // Suprimir clic de compra si acaba de hacer pulsacion larga para inspeccionar oferta en tienda
    if (Date.now() < suppressShopClickUntil && e.target.closest?.('.shop-slot, .head-offer-card, .shop-extra-offer')) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    // Ignorar controles internos de modales, tutoriales y barra de seleccion
    if (e.target.closest?.('#pause-modal, #catalog-modal, #tutorial-calibration-root, #pre-launch-gate, #mobile-portrait-guard, #mob-select-pill, #quick-glossary-popover')) {
      return;
    }

    // Inspeccion tactil de cartas en el riel durante combate
    if (store.currentScene === 'combat') {
      const combatCard = e.target.closest?.('#combat-rail .tape-card');
      if (combatCard) {
        combatCard.dispatchEvent(new MouseEvent('mouseenter', { bubbles: false }));
        return;
      }
      const glBadge = e.target.closest?.('[data-glossary]');
      if (glBadge) {
        glBadge.dispatchEvent(new MouseEvent('mouseenter', { bubbles: false }));
        return;
      }
      hideCardTooltip();
      hideGlossaryTooltip();
      return;
    }

    if (!store.run || store.isPlayingCombat) return;
    if (!['planning', 'shop'].includes(store.currentScene)) return;

    // Si hay una pieza seleccionada, priorizar soltarla en su destino
    if (selectedPayload) {
      const handled = executeMobileTargetDrop(selectedPayload, e.target);
      if (handled) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      const nextPayload = getPayloadFromElement(e.target);
      if (nextPayload) {
        selectMobilePayload(nextPayload);
        return;
      }
      clearMobileSelection();
      return;
    }

    // Proteccion de 2 toques para Hardware instalado (1er toque inspecciona, 2do toque vende)
    const hwChip = e.target.closest?.('.hw-slot-chip.filled');
    if (hwChip) {
      if (armedHwChip === hwChip) {
        clearMobileSelection();
        return; // deja pasar el onclick nativo para vender
      }
      e.preventDefault();
      e.stopPropagation();
      clearMobileSelection();
      armedHwChip = hwChip;
      hwChip.classList.add('mob-selected');
      hwChip.dispatchEvent(new MouseEvent('mouseenter', { bubbles: false }));
      showPillMessage('HARDWARE · Toca de nuevo para vender (+40% CR)');
      return;
    }

    // Inspeccion por toque en arquetipos del sidebar, badges de glosario y pips de hardware
    const inspectTarget = e.target.closest?.('.trait-pill, [data-glossary], .slot-hw-pip');
    if (inspectTarget) {
      clearMobileSelection();
      inspectTarget.dispatchEvent(new MouseEvent('mouseenter', { bubbles: false }));
      return;
    }

    // Compras directas en tienda (toque rapido compra normalmente)
    if (e.target.closest?.('.shop-slot, .head-offer-card, .shop-extra-offer')) {
      return;
    }

    const picked = getPayloadFromElement(e.target);
    if (picked) {
      selectMobilePayload(picked);
      return;
    }

    clearMobileSelection();
  }, true);

  // 2. Arrastre directo con el dedo + Pulsacion larga en tienda para ver tooltip sin comprar
  document.addEventListener('touchstart', (e) => {
    if (!document.body.classList.contains('is-mobile-mode')) return;
    clearShopPreviewTimer();
    if (!store.run || store.isPlayingCombat) return;
    if (!['planning', 'shop'].includes(store.currentScene)) return;
    if (e.touches.length !== 1) { cleanupTouchDrag(); return; }
    if (e.target.closest?.('#pause-modal, #catalog-modal, #tutorial-calibration-root, #pre-launch-gate, #mobile-portrait-guard')) return;

    const t = e.touches[0];

    // Pulsacion larga (320ms) en ofertas de tienda muestra tooltip sin comprar
    const shopOffer = e.target.closest?.('.shop-slot .tape-card, .head-offer-card:not(.sold):not(.is-locked-feature), .shop-extra-offer:not(.sold):not(.is-locked-feature)');
    if (shopOffer) {
      shopPreviewTimer = setTimeout(() => {
        shopPreviewTimer = null;
        suppressShopClickUntil = Date.now() + 900;
        clearMobileSelection();
        shopOffer.dispatchEvent(new MouseEvent('mouseenter', { bubbles: false }));
        showPillMessage('VISTA PREVIA · Toca rapido la oferta para comprar');
      }, 320);
      return;
    }

    const payload = getPayloadFromElement(e.target);
    if (!payload) return;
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
    clearShopPreviewTimer();
    if (!touchDrag || e.touches.length !== 1) return;
    const t = e.touches[0];
    const dist = Math.hypot(t.clientX - touchDrag.startX, t.clientY - touchDrag.startY);
    if (!touchDrag.dragging && dist < 10) return;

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

    if (e.cancelable) e.preventDefault();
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
    clearShopPreviewTimer();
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
  }, { passive: true });
}

export function initMobileSupport({ backdrop, settings } = {}) {
  if (initialized || !isMobileDevice()) return false;
  initialized = true;

  document.body.classList.add('is-mobile-mode', 'no-shader');

  if (settings) settings.shaderEnabled = false;
  if (backdrop) {
    backdrop.enabled = false;
    backdrop.backend = 'none';
    backdrop.backendName = 'Modo CSS Movil (0% GPU / Sin Shaders)';
    backdrop.setEnabled?.(false);
  }

  initMobileCardArcObserver();
  bindMobileTouchInteraction();
  return true;
}
