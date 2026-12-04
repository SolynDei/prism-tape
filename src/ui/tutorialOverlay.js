// ============================================================================
// src/ui/tutorialOverlay.js
// PRISM TAPE // Protocolo de Calibracion + Micro-Tutoriales Contextuales
// Maquina de estados declarativa con cola ordenada, spotlight SVG <mask>
// no bloqueante (pointer-events: none) y flechas Bezier animadas para D&D.
// ============================================================================

import { store } from '../state/gameStore.js';
import {
  loadProfile,
  isFeatureUnlocked,
  isCoreTutorialDone,
  markCoreTutorialDone,
  isTutorialStepSeen,
  markTutorialStepSeen,
  resetTutorialState,
} from '../state/profileStore.js';
import { canMergeCards, canApplyPatch, getHybridRecipeTarget } from '../engine/shop.js';
import { getCardDef } from '../data/cards.js';
import { isBossRound } from '../data/bosses.js';

const PRISM_ICON_SVG = `<svg class="tut-kicker-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="12,2 21,12 12,22 3,12" fill="currentColor" fill-opacity="0.18"/><line x1="12" y1="2" x2="12" y2="22" stroke-opacity="0.7"/></svg>`;

let rootEl = null;
let svgEl = null;
let cardEl = null;
let initialized = false;
let rafRelayout = null;

const state = {
  active: false,
  sceneName: null,
  queue: [],       // cola de pasos declarativos pendientes
  queueIndex: 0,
  isCoreFlow: false,
};

function isModalBlocking() {
  const pauseOpen = document.getElementById('pause-modal')?.classList.contains('open');
  const albumOpen = document.getElementById('catalog-modal')?.classList.contains('open');
  const introOpen = Boolean(document.getElementById('intro-lampyris-overlay'));
  const preGateOpen = Boolean(document.getElementById('pre-launch-gate'));
  const portraitGuardOpen = document.getElementById('mobile-portrait-guard')?.classList.contains('is-open');
  return Boolean(pauseOpen || albumOpen || introOpen || preGateOpen || portraitGuardOpen);
}

function getVisibleRect(el) {
  if (!el || !el.isConnected) return null;
  const r = el.getBoundingClientRect();
  if (r.width < 4 || r.height < 4) return null;
  if (r.bottom < 0 || r.top > window.innerHeight || r.right < 0 || r.left > window.innerWidth) return null;
  const style = window.getComputedStyle(el);
  if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) return null;
  return r;
}

function queryVisible(selector) {
  if (!selector) return null;
  if (typeof selector === 'function') {
    try {
      const el = selector();
      return getVisibleRect(el) ? el : null;
    } catch {
      return null;
    }
  }
  if (selector instanceof Element) return getVisibleRect(selector) ? selector : null;
  try {
    const el = document.querySelector(selector);
    return getVisibleRect(el) ? el : null;
  } catch {
    return null;
  }
}

function getSlotElement(sceneRootId, zone, index) {
  const root = document.getElementById(sceneRootId);
  if (!root) return null;
  return root.querySelector(`.slot[data-zone="${zone}"][data-index="${index}"]`);
}

function findFirstBenchCardSlot(sceneRootId) {
  const run = store.run;
  if (!run) return null;
  const idx = (run.bench || []).findIndex(Boolean);
  if (idx === -1) return null;
  return getSlotElement(sceneRootId, 'bench', idx);
}

function findFirstEmptyDeckSlot(sceneRootId) {
  const run = store.run;
  if (!run) return null;
  const maxSlots = run.runMods?.maxDeckSlots || 6;
  for (let i = 0; i < maxSlots; i++) {
    if (!run.deck[i]) return getSlotElement(sceneRootId, 'deck', i);
  }
  return null;
}

function findFirstOccupiedDeckSlot(sceneRootId) {
  const run = store.run;
  if (!run) return null;
  for (let i = 0; i < 6; i++) {
    if (run.deck[i]) return getSlotElement(sceneRootId, 'deck', i);
  }
  return null;
}

function findMk1MergePair(sceneRootId) {
  const run = store.run;
  if (!run) return null;
  const entries = [];
  (run.bench || []).forEach((card, index) => { if (card && (card.rank || 1) === 1) entries.push({ zone: 'bench', index, card }); });
  (run.deck || []).forEach((card, index) => { if (card && (card.rank || 1) === 1) entries.push({ zone: 'deck', index, card }); });
  for (let i = 0; i < entries.length; i++) {
    for (let j = i + 1; j < entries.length; j++) {
      if (canMergeCards(entries[i].card, entries[j].card)) {
        const elA = getSlotElement(sceneRootId, entries[i].zone, entries[i].index);
        const elB = getSlotElement(sceneRootId, entries[j].zone, entries[j].index);
        if (elA && elB) return [elA, elB];
      }
    }
  }
  return null;
}

function findHybridPair(sceneRootId) {
  const run = store.run;
  if (!run) return null;
  const entries = [];
  (run.bench || []).forEach((card, index) => { if (card && (card.rank || 1) === 1) entries.push({ zone: 'bench', index, card }); });
  (run.deck || []).forEach((card, index) => { if (card && (card.rank || 1) === 1) entries.push({ zone: 'deck', index, card }); });
  for (let i = 0; i < entries.length; i++) {
    for (let j = i + 1; j < entries.length; j++) {
      if (getHybridRecipeTarget(entries[i].card, entries[j].card, store.settings)) {
        const elA = getSlotElement(sceneRootId, entries[i].zone, entries[i].index);
        const elB = getSlotElement(sceneRootId, entries[j].zone, entries[j].index);
        if (elA && elB) return [elA, elB];
      }
    }
  }
  return null;
}

function findFirstHeadBenchSocket(sceneRootId) {
  const run = store.run;
  if (!run) return null;
  const idx = (run.headBench || []).findIndex(Boolean);
  if (idx === -1) return null;
  const root = document.getElementById(sceneRootId);
  return root?.querySelector(`.head-socket[data-head-zone="headBench"][data-head-index="${idx}"]`) || null;
}

function findFirstEmptyDeckHeadSocket(sceneRootId) {
  const run = store.run;
  if (!run) return null;
  const idx = (run.deckHeads || []).findIndex((h) => !h);
  const targetIdx = idx === -1 ? 0 : idx;
  const root = document.getElementById(sceneRootId);
  return root?.querySelector(`.head-socket[data-head-zone="deckHeads"][data-head-index="${targetIdx}"]`) || null;
}

function wasUnlockedAtRunStart(run, featureKey) {
  if (!isFeatureUnlocked(featureKey, store.settings)) return false;
  if (store.settings?.testerMode) return true;
  if (!run?.runStartFeatures) return true;
  return Boolean(run.runStartFeatures[featureKey]);
}

function getAllRunCardEntries(run) {
  if (!run) return [];
  const entries = [];
  (run.bench || []).forEach((card, index) => { if (card) entries.push({ zone: 'bench', index, card, def: getCardDef(card.cardId) }); });
  (run.deck || []).forEach((card, index) => { if (card) entries.push({ zone: 'deck', index, card, def: getCardDef(card.cardId) }); });
  return entries;
}

function hasScrapCard(run) {
  return getAllRunCardEntries(run).some((e) => e.def?.tags?.includes('SCRAP'));
}

function findScrapOrBenchSlot(sceneRootId) {
  const run = store.run;
  if (!run) return null;
  const scrapEntry = getAllRunCardEntries(run).find((e) => e.def?.tags?.includes('SCRAP'));
  if (scrapEntry) return getSlotElement(sceneRootId, scrapEntry.zone, scrapEntry.index);
  return findFirstBenchCardSlot(sceneRootId) || findFirstOccupiedDeckSlot(sceneRootId);
}

function findPatchAndTarget(sceneRootId) {
  const run = store.run;
  if (!run) return null;
  const entries = getAllRunCardEntries(run);
  const patchEntry = entries.find((e) => e.def?.tags?.includes('PATCH'));
  if (!patchEntry) return null;
  const patchEl = getSlotElement(sceneRootId, patchEntry.zone, patchEntry.index);
  if (!patchEl) return null;
  const targetEntry = entries.find((e) => e !== patchEntry && canApplyPatch(patchEntry.card, e.card));
  const targetEl = targetEntry ? getSlotElement(sceneRootId, targetEntry.zone, targetEntry.index) : null;
  return { patchEntry, patchEl, targetEl };
}

function findIntroOutroInfo(sceneRootId) {
  const run = store.run;
  if (!run) return null;
  const entries = getAllRunCardEntries(run);
  // Priorizar cartas que todavia no esten en su slot ideal, o cualquier carta INTRO/OUTRO presente
  const maxSlots = run.runMods?.maxDeckSlots || 6;
  const matching = entries.filter((e) => e.def?.tags?.includes('INTRO') || e.def?.tags?.includes('OUTRO'));
  if (!matching.length) return null;
  const pick = matching.find((e) => {
    const isIntro = e.def.tags.includes('INTRO');
    const idealIdx = isIntro ? 0 : (maxSlots - 1);
    return !(e.zone === 'deck' && e.index === idealIdx);
  }) || matching[0];
  const isIntro = pick.def.tags.includes('INTRO');
  const idealIdx = isIntro ? 0 : (maxSlots - 1);
  const cardElSlot = getSlotElement(sceneRootId, pick.zone, pick.index);
  const idealSlotEl = getSlotElement(sceneRootId, 'deck', idealIdx);
  const alreadyPlaced = pick.zone === 'deck' && pick.index === idealIdx;
  return { pick, isIntro, idealIdx, cardElSlot, idealSlotEl, alreadyPlaced };
}

// ============================================================================
// DEFINICIONES DECLARATIVAS DE PASOS
// ============================================================================

function buildCoreCalibrationQueue() {
  const hasMergePair = Boolean(findMk1MergePair('scene-planning'));
  const steps = [
    {
      id: 'core_flow',
      kicker: 'CALIBRACION',
      title: 'FLUJO DE LA CINTA',
      body: 'El Deck reproduce tus cartas de izquierda (<strong>01</strong>) a derecha (<strong>06</strong>). Supera la <strong>Cuota Minima</strong> para ganar la pista.',
      actionBadge: 'LECTURA AUTOMATICA 01 -> 06',
      nextLabel: 'SIGUIENTE',
      targets: () => [queryVisible('#deck-grid'), queryVisible('#plan-quota')].filter(Boolean),
    },
    {
      id: 'core_place',
      kicker: 'CALIBRACION',
      title: 'COLOCA UNA CINTA EN EL DECK',
      body: 'Las <strong>FILTER</strong> potencian y las <strong>SIGNAL</strong> emiten Lumens. El orden actualiza al instante los arcos de poder y la telemetria.',
      actionBadge: 'ARRASTRA UNA CINTA AL DECK',
      nextLabel: 'SIGUIENTE',
      advanceOn: ['deck_place'],
      arrow: true,
      targets: () => {
        const src = findFirstBenchCardSlot('scene-planning');
        const dst = findFirstEmptyDeckSlot('scene-planning');
        if (src && dst) return [src, dst];
        return [queryVisible('#deck-grid'), queryVisible('#plan-deck-telemetry')].filter(Boolean);
      },
    },
  ];

  if (hasMergePair) {
    steps.push({
      id: 'core_merge',
      kicker: 'CALIBRACION',
      title: 'FUSIONA COPIAS IGUALES',
      body: 'Tienes <strong>2 copias MK.I identicas</strong>. Arrastra una sobre la otra para ascenderla a <strong>MK.II</strong> y multiplicar su potencia.',
      actionBadge: 'ARRASTRA UNA COPIA SOBRE LA OTRA',
      nextLabel: 'SIGUIENTE',
      advanceOn: ['card_merge'],
      arrow: true,
      shouldSkip: () => !findMk1MergePair('scene-planning'),
      targets: () => findMk1MergePair('scene-planning') || [queryVisible('#bench-grid')].filter(Boolean),
    });
  }

  steps.push({
    id: 'core_fight',
    kicker: 'CALIBRACION',
    title: 'INICIAR REPRODUCCION',
    body: 'Cuando tu orden este listo, pulsa <strong>INICIAR BATALLA</strong>. Toda la estrategia ocurre antes de presionar Play.',
    actionBadge: 'PULSA INICIAR BATALLA',
    nextLabel: 'ENTENDIDO',
    advanceOn: ['start_combat'],
    markCoreOnComplete: true,
    targets: () => [queryVisible('#plan-btn-fight')].filter(Boolean),
  });

  return steps;
}

function buildResultsStep() {
  return {
    id: 'tip_results',
    seenKey: 'results',
    kicker: 'DIAGNOSTICO // RESULTADOS',
    title: 'DESGLOSE Y RECOMPENSAS',
    body: 'Revisa el aporte y <strong>MVP</strong> de cada carta, elige <strong>1 de las 2 recompensas</strong> y usa el boton <strong>?</strong> del panel lateral para consultar mecanicas.',
    actionBadge: 'ELIGE 1 RECOMPENSA PARA AVANZAR',
    nextLabel: 'SIGUIENTE',
    targets: () => {
      const a = queryVisible('#res-breakdown-wrap');
      const b = queryVisible('#rewards-grid');
      if (a && b) return [a, b];
      return [a || b || queryVisible('.results-summary-bar')].filter(Boolean);
    },
  };
}

function buildMilestonesStep() {
  return {
    id: 'tip_milestones',
    seenKey: 'milestones',
    kicker: 'DIAGNOSTICO // METAS DE PISTA',
    title: 'LAS 3 METAS DE CUOTA',
    body: '<strong>Meta 1/3</strong> supera la pista, <strong>Meta 2/3</strong> suma <strong>+2 CR</strong> extra y <strong>Meta 3/3 (Prisma)</strong> otorga <strong>+5 CR y +1 Reroll gratis</strong>.',
    actionBadge: 'MAXIMIZA HITOS PARA ESCALAR TU ECONOMIA',
    nextLabel: 'ENTENDIDO',
    targets: () => {
      const tiers = queryVisible('#res-tiers')?.closest('.metric-chip') || queryVisible('#res-tiers');
      const bonus = queryVisible('#res-bonus')?.closest('.metric-chip') || queryVisible('#res-bonus');
      if (tiers && bonus) return [tiers, bonus];
      return [queryVisible('.results-summary-bar')].filter(Boolean);
    },
  };
}

function buildLifeLostStep(run) {
  const isBoss = Boolean(run?.roundEncounter?.isBoss || isBossRound(run?.round || 1));
  const targetLabel = isBoss ? 'al mismo Jefe' : 'esta misma pista';
  const hasReward = Boolean(run?.lastCombat?.earnedSurvivalReward);
  return {
    id: 'tip_life_lost',
    seenKey: 'life_lost',
    kicker: 'ALERTA // CORAZON PERDIDO',
    title: 'PERDISTE 1 VIDA',
    body: `No alcanzaste la cuota minima y perdiste <strong>1 corazon</strong>. ${hasReward ? 'Recibes <strong>+2 CR y 1 recompensa</strong> de rescate' : 'Ajusta tu Deck'} y volveras a enfrentar ${targetLabel} para revancha.`,
    actionBadge: 'REFORZA TU CINTA Y REINTENTA',
    nextLabel: 'ENTENDIDO',
    targets: () => {
      const hearts = queryVisible('#res-hearts');
      const rewards = queryVisible('#rewards-grid');
      if (hearts && rewards) return [hearts, rewards];
      return [hearts || queryVisible('.results-summary-bar')].filter(Boolean);
    },
  };
}

function buildBossStep() {
  return {
    id: 'tip_boss',
    seenKey: 'boss',
    kicker: 'ALERTA // PISTA DE JEFE',
    title: 'INTERFERENCIA DE JEFE',
    body: 'Cada <strong>3 pistas</strong> aparece un Jefe con una regla especial que altera el combate. Lee su condicion aqui y adapta tu Deck antes de dar Play.',
    actionBadge: 'AJUSTA TU BUILD ANTES DEL PLAY',
    nextLabel: 'ENTENDIDO',
    targets: () => [queryVisible('#plan-boss-banner')].filter(Boolean),
  };
}

function buildShopStep() {
  return {
    id: 'tip_shop',
    seenKey: 'shop',
    requireShopOpen: true,
    kicker: 'TERMINAL // TIENDA Y TALLER',
    title: 'VITRINAS Y REROLL',
    body: 'Explora las <strong>3 vitrinas</strong> (Cintas, Cabezales y Taller) y arma tu Deck directo aqui. Recuerda que puedes <strong>plegar la tienda</strong> para inspeccionar al enemigo 3D.',
    actionBadge: 'COMPRA O RENOVA CON REROLL',
    nextLabel: 'ENTENDIDO',
    targets: () => [queryVisible('.shop-showcase-grid'), queryVisible('#shop-btn-reroll')].filter(Boolean),
  };
}

function buildHeadsStep(sceneName) {
  const isShop = sceneName === 'shop';
  const rootId = isShop ? 'scene-shop' : 'scene-planning';
  return {
    id: 'tip_heads',
    seenKey: 'heads',
    requireShopOpen: isShop,
    kicker: 'DESBLOQUEO // CABEZALES OPTICOS',
    title: 'EQUIPA CABEZALES BAJO EL DECK',
    body: 'Arrastra cada <strong>Cabezal Optico</strong> a los sockets bajo el Deck para potenciar esa posicion. <strong>2 cabezales iguales</strong> se fusionan hasta MK.III.',
    actionBadge: 'ARRASTRA AL SOCKET BAJO EL DECK',
    nextLabel: 'ENTENDIDO',
    advanceOn: ['head_equip'],
    arrow: true,
    targets: () => {
      const benchHead = findFirstHeadBenchSocket(rootId);
      const deckSock = findFirstEmptyDeckHeadSocket(rootId) || queryVisible(isShop ? '#shop-deck-heads-row' : '#deck-heads-row');
      if (benchHead && deckSock) return [benchHead, deckSock];
      const shopHeads = isShop ? queryVisible('#head-shop-list') : null;
      if (shopHeads && deckSock) return [shopHeads, deckSock];
      return [shopHeads || benchHead || deckSock].filter(Boolean);
    },
  };
}

function buildHybridsStep() {
  return {
    id: 'tip_hybrids',
    seenKey: 'hybrids',
    kicker: 'SISTEMA // FUSIONES HIBRIDAS',
    title: 'UNE 2 EFECTOS EN UNA HIBRIDA',
    body: 'Arrastra <strong>2 cartas MK.I normales</strong> de <strong>sets distintos</strong> para crear una <strong>Hibrida</strong> que combina ambos efectos (max 2 efectos). Subela a MK.II+ con otra Hibrida exacta o Parches.',
    actionBadge: 'COMBINA 2 CARTAS MK.I DE SETS DISTINTOS',
    nextLabel: 'ENTENDIDO',
    advanceOn: ['hybrid_merge'],
    arrow: () => Boolean(findHybridPair('scene-planning')),
    targets: () => {
      const pair = findHybridPair('scene-planning');
      if (pair) return pair;
      return [queryVisible('#deck-grid'), queryVisible('#bench-grid')].filter(Boolean);
    },
  };
}

function buildModsStep(sceneName) {
  const isShop = sceneName === 'shop';
  const rootId = isShop ? 'scene-shop' : 'scene-planning';
  return {
    id: 'tip_mods',
    seenKey: 'mods',
    requireShopOpen: isShop,
    kicker: 'DESBLOQUEO // GRABADOS DE CARTA',
    title: 'GRABADOS PERMANENTES',
    body: 'Compra <strong>Grabados</strong> en el Taller y arrastralos directo sobre cualquier cinta para sellar una mejora permanente durante toda la partida.',
    actionBadge: 'ARRASTRA UN GRABADO SOBRE UNA CARTA',
    nextLabel: 'ENTENDIDO',
    advanceOn: ['mod_apply'],
    arrow: () => {
      const tok = document.querySelector(`#${rootId} .mod-token`);
      const cardSlot = findFirstOccupiedDeckSlot(rootId) || findFirstBenchCardSlot(rootId);
      return Boolean(tok && cardSlot);
    },
    targets: () => {
      const tok = queryVisible(`#${rootId} .mod-token`);
      const cardSlot = findFirstOccupiedDeckSlot(rootId) || findFirstBenchCardSlot(rootId);
      if (tok && cardSlot) return [tok, cardSlot];
      if (isShop) return [queryVisible('#shop-extras-strip')].filter(Boolean);
      return [queryVisible('#plan-mod-bench')].filter(Boolean);
    },
  };
}

function buildHardwareStep(sceneName) {
  const isShop = sceneName === 'shop';
  return {
    id: 'tip_hardware',
    seenKey: 'hardware',
    requireShopOpen: isShop,
    kicker: 'DESBLOQUEO // HARDWARE',
    title: 'RELIQUIAS PASIVAS GLOBALES',
    body: 'El <strong>Hardware</strong> otorga reglas pasivas permanentes a toda tu partida. Pasa el mouse por el panel o por los badges del slot para inspeccionarlas.',
    actionBadge: 'PASIVA ACTIVA TODA LA RUN',
    nextLabel: 'ENTENDIDO',
    targets: () => {
      if (isShop) return [queryVisible('#shop-hardware-box'), queryVisible('#shop-extras-strip')].filter(Boolean);
      return [queryVisible('#plan-hardware-box')].filter(Boolean);
    },
  };
}

function buildEjectScrapStep(sceneName) {
  const isShop = sceneName === 'shop';
  const rootId = isShop ? 'scene-shop' : 'scene-planning';
  const ejectSel = isShop ? '#shop-eject-zone' : '#eject-zone';
  const hasScrap = hasScrapCard(store.run);
  return {
    id: 'tip_eject_scrap',
    seenKey: 'eject_scrap',
    kicker: 'ECONOMIA // ZONA EJECT Y SCRAP',
    title: hasScrap ? 'RECICLA CINTAS [SCRAP]' : 'VENDE CINTAS EN EJECT',
    body: 'Arrastra cartas sobrantes a <strong>EJECT / SCRAP</strong> para recuperar <strong>CR</strong>. Las cartas con etiqueta <strong>[SCRAP]</strong> generan <strong>BANDWIDTH</strong> permanente (+1 pulso global cada 10 BW).',
    actionBadge: 'ARRASTRA UNA CARTA A EJECT / SCRAP',
    nextLabel: 'ENTENDIDO',
    advanceOn: ['card_eject'],
    arrow: () => Boolean(findScrapOrBenchSlot(rootId) && queryVisible(ejectSel)),
    targets: () => {
      const cardSlot = findScrapOrBenchSlot(rootId);
      const ejectEl = queryVisible(ejectSel);
      if (cardSlot && ejectEl) return [cardSlot, ejectEl];
      return [ejectEl || cardSlot].filter(Boolean);
    },
  };
}

function buildFirstPatchStep(sceneName) {
  const isShop = sceneName === 'shop';
  const rootId = isShop ? 'scene-shop' : 'scene-planning';
  const info = findPatchAndTarget(rootId);
  const reqRank = info?.patchEntry?.def?.params?.targetRank === 2 ? 'MK.II' : 'MK.I';
  const nextRank = reqRank === 'MK.II' ? 'MK.III' : 'MK.II';
  return {
    id: 'tip_first_patch',
    seenKey: 'first_patch',
    kicker: 'MEJORA // PARCHE DE CINTA',
    title: 'APLICA TU PRIMER PARCHE',
    body: `Los <strong>Parches</strong> no disparan en combate: arrastralo directo sobre cualquier cinta <strong>${reqRank}</strong> (incluso Hibridas) para ascenderla al instante a <strong>${nextRank}</strong>.`,
    actionBadge: `ARRASTRA EL PARCHE SOBRE UNA CINTA ${reqRank}`,
    nextLabel: 'ENTENDIDO',
    advanceOn: ['card_merge'],
    arrow: () => {
      const pair = findPatchAndTarget(rootId);
      return Boolean(pair?.patchEl && pair?.targetEl);
    },
    targets: () => {
      const pair = findPatchAndTarget(rootId);
      if (pair?.patchEl && pair?.targetEl) return [pair.patchEl, pair.targetEl];
      if (pair?.patchEl) return [pair.patchEl, queryVisible(isShop ? '#shop-deck-grid' : '#deck-grid')].filter(Boolean);
      return [queryVisible(isShop ? '#shop-bench-grid' : '#bench-grid')].filter(Boolean);
    },
  };
}

function buildIntroOutroStep(sceneName) {
  const isShop = sceneName === 'shop';
  const rootId = isShop ? 'scene-shop' : 'scene-planning';
  const info = findIntroOutroInfo(rootId);
  const tagName = info?.isIntro ? '[INTRO]' : '[OUTRO]';
  const slotNum = info?.isIntro ? '01' : `0${(info?.idealIdx ?? 5) + 1}`;
  const cardName = info?.pick?.def?.name || 'esta carta';
  return {
    id: 'tip_intro_outro',
    seenKey: 'intro_outro',
    kicker: 'POSICIONAMIENTO // ETIQUETA DE SLOT',
    title: `POSICION ${tagName} -> SLOT ${slotNum}`,
    body: `<strong>${cardName}</strong> tiene la etiqueta <strong>${tagName}</strong>: activa su bono especial al colocarse en el <strong>Slot ${slotNum}</strong> del Deck. El orden de lectura multiplica tu sinergia.`,
    actionBadge: info?.alreadyPlaced ? `ACTIVO EN SLOT ${slotNum}` : `COLOCA ${tagName} EN EL SLOT ${slotNum}`,
    nextLabel: 'ENTENDIDO',
    arrow: () => {
      const cur = findIntroOutroInfo(rootId);
      return Boolean(cur && !cur.alreadyPlaced && cur.cardElSlot && cur.idealSlotEl);
    },
    targets: () => {
      const cur = findIntroOutroInfo(rootId);
      if (cur?.cardElSlot && cur?.idealSlotEl && !cur.alreadyPlaced) return [cur.cardElSlot, cur.idealSlotEl];
      if (cur?.idealSlotEl) return [cur.idealSlotEl];
      return [queryVisible(isShop ? '#shop-deck-grid' : '#deck-grid')].filter(Boolean);
    },
  };
}

function buildNewSetUnlockedStep() {
  return {
    id: 'tip_new_set_unlocked',
    seenKey: 'new_set_unlocked',
    kicker: 'DESBLOQUEO // NUEVO SET',
    title: 'COMBINA SETS LIBREMENTE',
    body: 'Desbloqueaste un nuevo <strong>Set</strong>. Puedes combinar libremente <strong>2 (o hasta 3) sets</strong> en cualquier Cinta para descubrir sinergias, arquetipos y fusiones hibridas nuevas.',
    actionBadge: 'ELIGE TU COMBINACION DE SETS AQUI',
    nextLabel: 'ENTENDIDO',
    targets: () => {
      const grid = queryVisible('#scene-tapes .set-toggle-grid');
      if (grid) return [grid];
      return [queryVisible('#scene-tapes .set-picker-box')].filter(Boolean);
    },
  };
}

function buildEndlessModeStep(sceneName) {
  const isShop = sceneName === 'shop';
  return {
    id: 'tip_endless_mode',
    seenKey: 'endless_mode',
    kicker: 'FELICIDADES // PISTA 09 COMPLETADA',
    title: 'MODO INFINITO ACTIVADO',
    body: 'Excelente trabajo completando la Cinta. A partir de la <strong>Pista 10</strong> las cuotas escalan exponencialmente (<strong>x2.25 por pista</strong>) y tus mejores records quedan guardados en el <strong>Album</strong>.',
    actionBadge: 'LLEVA TU BUILD AL LIMITE',
    nextLabel: 'A POR EL RECORD',
    targets: () => {
      const roundChip = queryVisible(isShop ? '#shop-next-round' : '#plan-round')?.closest('.metric-chip');
      const quotaChip = queryVisible(isShop ? '#shop-quota' : '#plan-quota')?.closest('.metric-chip');
      const out = [roundChip, quotaChip].filter(Boolean);
      return out.length ? out : [queryVisible(isShop ? '#shop-deck-telemetry' : '#plan-deck-telemetry')].filter(Boolean);
    },
  };
}

// ============================================================================
// DOM & RENDERIZADO DEL SPOTLIGHT SVG + FLECHA BEZIER + TARJETA INTELIGENTE
// ============================================================================

function ensureDom() {
  if (rootEl && rootEl.isConnected) return;
  const old = document.getElementById('tutorial-calibration-root');
  if (old) old.remove();

  rootEl = document.createElement('div');
  rootEl.id = 'tutorial-calibration-root';
  rootEl.style.display = 'none';
  rootEl.setAttribute('aria-live', 'polite');

  svgEl = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svgEl.id = 'tutorial-spotlight-svg';
  svgEl.setAttribute('aria-hidden', 'true');

  cardEl = document.createElement('aside');
  cardEl.className = 'tut-card';
  cardEl.setAttribute('role', 'dialog');
  cardEl.setAttribute('aria-label', 'Protocolo de Calibracion');

  rootEl.appendChild(svgEl);
  rootEl.appendChild(cardEl);
  document.body.appendChild(rootEl);
}

function clearMobileTutHighlights() {
  document.querySelectorAll('.mob-tut-target').forEach((el) => el.classList.remove('mob-tut-target'));
}

function clearP1Dimming() {
  document.body.classList.remove('tutorial-calibrating-p1');
  clearMobileTutHighlights();
}

function getCurrentStep() {
  if (!state.active) return null;
  return state.queue[state.queueIndex] || null;
}

function rectOverlapArea(a, b) {
  const x = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
  const y = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
  return x * y;
}

function placeCardSmart(targetRects) {
  if (!cardEl) return;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const margin = 14;
  const cw = cardEl.offsetWidth || 356;
  const ch = cardEl.offsetHeight || 168;

  if (!targetRects.length) {
    cardEl.style.left = `${Math.round((vw - cw) * 0.5)}px`;
    cardEl.style.top = `${Math.round((vh - ch) * 0.5)}px`;
    return;
  }

  // Union bounding box de los objetivos resaltados
  const union = targetRects.reduce((acc, r) => ({
    left: Math.min(acc.left, r.left),
    top: Math.min(acc.top, r.top),
    right: Math.max(acc.right, r.right),
    bottom: Math.max(acc.bottom, r.bottom),
  }), { left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity });

  const cx = (union.left + union.right) * 0.5;
  const cy = (union.top + union.bottom) * 0.5;
  const gap = 16;

  const candidates = [
    // Arriba centrado sobre los objetivos
    { left: cx - cw * 0.5, top: union.top - ch - gap },
    // Abajo centrado bajo los objetivos
    { left: cx - cw * 0.5, top: union.bottom + gap },
    // Izquierda de los objetivos
    { left: union.left - cw - gap, top: cy - ch * 0.5 },
    // Derecha de los objetivos
    { left: union.right + gap, top: cy - ch * 0.5 },
    // 4 cuadrantes seguros del viewport
    { left: margin, top: margin },
    { left: vw - cw - margin, top: margin },
    { left: margin, top: vh - ch - margin },
    { left: vw - cw - margin, top: vh - ch - margin },
  ];

  let best = null;
  let bestScore = Infinity;

  for (const cand of candidates) {
    const clampedLeft = Math.max(margin, Math.min(vw - cw - margin, cand.left));
    const clampedTop = Math.max(margin, Math.min(vh - ch - margin, cand.top));
    const box = { left: clampedLeft, top: clampedTop, right: clampedLeft + cw, bottom: clampedTop + ch };

    let overlap = 0;
    for (const tr of targetRects) {
      const padded = { left: tr.left - 8, top: tr.top - 8, right: tr.right + 8, bottom: tr.bottom + 8 };
      overlap += rectOverlapArea(box, padded);
    }

    // Penaliza levemente estar muy lejos del centro de atencion si hay empate con 0 overlap
    const dist = Math.hypot((box.left + cw * 0.5) - cx, (box.top + ch * 0.5) - cy);
    const score = overlap * 100 + dist * 0.15;
    if (score < bestScore) {
      bestScore = score;
      best = box;
    }
  }

  cardEl.style.left = `${Math.round(best.left)}px`;
  cardEl.style.top = `${Math.round(best.top)}px`;
}

function renderSpotlightSvg(targetRects, showArrow) {
  if (!svgEl) return;
  const W = window.innerWidth;
  const H = window.innerHeight;
  svgEl.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svgEl.setAttribute('width', `${W}`);
  svgEl.setAttribute('height', `${H}`);

  const pad = 6;
  const cutouts = targetRects.map((r) => ({
    x: Math.max(2, r.left - pad),
    y: Math.max(2, r.top - pad),
    w: Math.min(W - 4, r.width + pad * 2),
    h: Math.min(H - 4, r.height + pad * 2),
    cx: r.left + r.width * 0.5,
    cy: r.top + r.height * 0.5,
  }));

  const maskHoles = cutouts.map((c) => `<rect x="${c.x.toFixed(1)}" y="${c.y.toFixed(1)}" width="${c.w.toFixed(1)}" height="${c.h.toFixed(1)}" rx="10" ry="10" fill="black"/>`).join('');

  const frames = cutouts.map((c) => {
    const k = 12;
    const x1 = c.x, y1 = c.y, x2 = c.x + c.w, y2 = c.y + c.h;
    return `
      <rect class="tut-cutout-frame" x="${x1.toFixed(1)}" y="${y1.toFixed(1)}" width="${c.w.toFixed(1)}" height="${c.h.toFixed(1)}" rx="10" ry="10"/>
      <path class="tut-cutout-corner" d="M ${x1} ${y1 + k} L ${x1} ${y1} L ${x1 + k} ${y1} M ${x2 - k} ${y1} L ${x2} ${y1} L ${x2} ${y1 + k} M ${x2} ${y2 - k} L ${x2} ${y2} L ${x2 - k} ${y2} M ${x1 + k} ${y2} L ${x1} ${y2} L ${x1} ${y2 - k}"/>
    `;
  }).join('');

  let arrowHtml = '';
  if (showArrow && cutouts.length >= 2) {
    const p1 = cutouts[0];
    const p2 = cutouts[1];
    const dist = Math.hypot(p2.cx - p1.cx, p2.cy - p1.cy);
    const lift = Math.min(110, Math.max(46, dist * 0.28));
    const midX = (p1.cx + p2.cx) * 0.5;
    const midY = Math.min(p1.cy, p2.cy) - lift;
    const clampedMidY = Math.max(24, midY);
    const d = `M ${p1.cx.toFixed(1)} ${p1.cy.toFixed(1)} Q ${midX.toFixed(1)} ${clampedMidY.toFixed(1)} ${p2.cx.toFixed(1)} ${p2.cy.toFixed(1)}`;
    arrowHtml = `
      <path id="tut-arrow-curve" class="tut-drag-glow" d="${d}"/>
      <path class="tut-drag-path" d="${d}" marker-end="url(#tutArrowHead)"/>
      <circle class="tut-drag-origin-ring" cx="${p1.cx.toFixed(1)}" cy="${p1.cy.toFixed(1)}" r="6"/>
      <polygon class="tut-drag-traveler" points="0,-6 6,0 0,6 -6,0">
        <animateMotion dur="1.35s" repeatCount="indefinite" rotate="auto" path="${d}"/>
      </polygon>
    `;
  }

  svgEl.innerHTML = `
    <defs>
      <linearGradient id="tutPrismGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#7ceeff"/>
        <stop offset="50%" stop-color="#d8b4fe"/>
        <stop offset="100%" stop-color="#ff86d2"/>
      </linearGradient>
      <filter id="tutGlow" x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="3" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <marker id="tutArrowHead" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#ff86d2"/>
      </marker>
      <mask id="tut-spotlight-mask">
        <rect x="0" y="0" width="${W}" height="${H}" fill="white"/>
        ${maskHoles}
      </mask>
    </defs>
    <rect x="0" y="0" width="${W}" height="${H}" fill="rgba(4, 6, 12, 0.70)" mask="url(#tut-spotlight-mask)"/>
    ${frames}
    ${arrowHtml}
  `;
}

function renderActiveStep() {
  const step = getCurrentStep();
  if (!step || isModalBlocking()) {
    hideTutorial();
    return;
  }

  // Si un paso condicional ya no aplica, avanza automaticamente sin trabarse
  if (typeof step.shouldSkip === 'function' && step.shouldSkip()) {
    advanceStep({ markSeen: false });
    return;
  }

  // Asegura que la vitrina plegable de tienda este desplegada si el tutorial senala la tienda
  if (step.requireShopOpen) {
    const stage = document.getElementById('shop-top-stage');
    if (stage && !stage.classList.contains('is-shop-open')) {
      stage.classList.add('is-shop-open');
      const toggleBtn = document.getElementById('shop-btn-toggle');
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
      const lbl = document.getElementById('shop-handle-label');
      if (lbl) lbl.textContent = 'GUARDAR';
    }
  }

  ensureDom();

  const els = typeof step.targets === 'function' ? step.targets() : [];
  const targetRects = els.map(getVisibleRect).filter(Boolean);
  const showArrow = typeof step.arrow === 'function' ? Boolean(step.arrow()) : Boolean(step.arrow);

  document.body.classList.toggle('tutorial-calibrating-p1', Boolean(state.isCoreFlow));

  const total = state.queue.length;
  const num = state.queueIndex + 1;
  const stepCode = state.isCoreFlow
    ? `${step.kicker} // PASO 0${num}/0${total}`
    : step.kicker;

  const queueBadge = !state.isCoreFlow && total > 1
    ? `<span class="tut-queue-pill">AVISO ${num}/${total}</span>`
    : '';

  const dotsHtml = state.isCoreFlow
    ? `<div class="tut-dots">${state.queue.map((_, i) => `<span class="tut-dot ${i < state.queueIndex ? 'is-done' : i === state.queueIndex ? 'is-active' : ''}"></span>`).join('')}</div>`
    : '<span></span>';

  const nextText = step.nextLabel || (num < total ? 'SIGUIENTE' : 'ENTENDIDO');

  cardEl.innerHTML = `
    <div class="tut-card-head">
      <span class="tut-kicker">${PRISM_ICON_SVG}<span>${stepCode}</span></span>
      ${queueBadge}
    </div>
    <h3 class="tut-title">${step.title}</h3>
    <p class="tut-body">${step.body}</p>
    ${step.actionBadge ? `<div class="tut-action-badge"><span class="tut-action-dot"></span><span>${step.actionBadge}</span></div>` : ''}
    <div class="tut-card-foot">
      <button type="button" class="tut-btn-skip" id="tut-btn-skip">OMITIR</button>
      ${dotsHtml}
      <button type="button" class="tut-btn-next" id="tut-btn-next">${nextText}</button>
    </div>
  `;

  cardEl.querySelector('#tut-btn-next').onclick = () => {
    try { store.audio?.playUI?.('snap'); } catch { /* ignore */ }
    advanceStep({ markSeen: true });
  };

  cardEl.querySelector('#tut-btn-skip').onclick = () => {
    try { store.audio?.playUI?.('snap'); } catch { /* ignore */ }
    skipCurrentFlow();
  };

  rootEl.style.display = '';
  rootEl.classList.add('is-visible');
  clearMobileTutHighlights();
  if (document.body.classList.contains('is-mobile-mode')) {
    els.forEach((el) => el?.classList?.add('mob-tut-target'));
    if (svgEl) svgEl.innerHTML = '';
  } else {
    renderSpotlightSvg(targetRects, showArrow);
  }
  placeCardSmart(targetRects);
}

function scheduleRelayout() {
  if (!state.active) return;
  if (rafRelayout) cancelAnimationFrame(rafRelayout);
  rafRelayout = requestAnimationFrame(() => {
    rafRelayout = null;
    if (state.active) renderActiveStep();
  });
}

function advanceStep({ markSeen = true } = {}) {
  const cur = getCurrentStep();
  if (cur && markSeen) {
    if (cur.seenKey) markTutorialStepSeen(cur.seenKey);
    if (cur.markCoreOnComplete) markCoreTutorialDone();
  }
  state.queueIndex += 1;
  if (state.queueIndex >= state.queue.length) {
    if (state.isCoreFlow) markCoreTutorialDone();
    hideTutorial();
    // Tras cerrar la calibracion base, verificar si habia algun aviso contextual pendiente en la misma escena
    const currentScene = store.currentScene;
    if (currentScene && ['tapes', 'planning', 'shop', 'results'].includes(currentScene) && !store.isPlayingCombat) {
      setTimeout(() => evaluateTutorialForScene(currentScene), 90);
    }
    return;
  }
  renderActiveStep();
}

function skipCurrentFlow() {
  if (state.isCoreFlow) {
    markCoreTutorialDone();
  } else {
    for (let i = state.queueIndex; i < state.queue.length; i++) {
      const s = state.queue[i];
      if (s?.seenKey) markTutorialStepSeen(s.seenKey);
    }
  }
  hideTutorial();
}

function startQueue(steps, { isCoreFlow = false, sceneName = null } = {}) {
  if (!Array.isArray(steps) || !steps.length) {
    hideTutorial();
    return;
  }
  state.active = true;
  state.sceneName = sceneName;
  state.queue = steps;
  state.queueIndex = 0;
  state.isCoreFlow = isCoreFlow;
  renderActiveStep();
}

function collectReactiveWorkspaceSteps(run, sceneName) {
  const out = [];
  if (!run || !isCoreTutorialDone()) return out;
  const rootId = sceneName === 'shop' ? 'scene-shop' : 'scene-planning';

  if (!isTutorialStepSeen('first_patch') && findPatchAndTarget(rootId)) {
    out.push(buildFirstPatchStep(sceneName));
  }

  const benchCount = (run.bench || []).filter(Boolean).length;
  if (!isTutorialStepSeen('eject_scrap') && (benchCount >= 6 || hasScrapCard(run))) {
    out.push(buildEjectScrapStep(sceneName));
  }

  if (!isTutorialStepSeen('intro_outro') && findIntroOutroInfo(rootId)) {
    out.push(buildIntroOutroStep(sceneName));
  }

  return out;
}

// ============================================================================
// API PUBLICA EXPORTADA
// ============================================================================

export function hideTutorial() {
  state.active = false;
  state.queue = [];
  state.queueIndex = 0;
  state.isCoreFlow = false;
  clearP1Dimming();
  if (rafRelayout) {
    cancelAnimationFrame(rafRelayout);
    rafRelayout = null;
  }
  if (rootEl) {
    rootEl.classList.remove('is-visible');
    rootEl.style.display = 'none';
    if (svgEl) svgEl.innerHTML = '';
    if (cardEl) cardEl.innerHTML = '';
  }
}

export function evaluateTutorialForScene(sceneName) {
  if (!sceneName || store.isPlayingCombat || isModalBlocking()) {
    hideTutorial();
    return;
  }

  // Selector de Cintas (#scene-tapes): aviso al desbloquear un nuevo Set (no requiere run activa)
  if (sceneName === 'tapes') {
    if (state.active && state.sceneName === 'tapes') {
      scheduleRelayout();
      return;
    }
    const unlockedSetsCount = loadProfile().unlockedSets?.length || 2;
    if ((unlockedSetsCount > 2 || store.settings?.testerMode) && !isTutorialStepSeen('new_set_unlocked')) {
      startQueue([buildNewSetUnlockedStep()], { isCoreFlow: false, sceneName });
    } else {
      hideTutorial();
    }
    return;
  }

  const run = store.run;
  // En combate, menu o sin run activa nunca se muestra tutorial de tablero
  if (!run || !['planning', 'shop', 'results'].includes(sceneName)) {
    hideTutorial();
    return;
  }

  // 1. Calibracion Inicial Base (Pista 01 en #scene-planning cuando !coreDone)
  if (sceneName === 'planning' && !isCoreTutorialDone() && (run.round || 1) === 1) {
    if (state.active && state.isCoreFlow) {
      scheduleRelayout();
      return;
    }
    startQueue(buildCoreCalibrationQueue(), { isCoreFlow: true, sceneName });
    return;
  }

  // Si ya hay una cola activa para esta misma escena, solo reposicionarla
  if (state.active && state.sceneName === sceneName) {
    scheduleRelayout();
    return;
  }

  const queue = [];

  if (sceneName === 'results') {
    const lc = run.lastCombat;
    if (lc && !lc.passed && (run.lives || 0) > 0 && !isTutorialStepSeen('life_lost')) {
      queue.push(buildLifeLostStep(run));
    }
    if (!isTutorialStepSeen('results')) {
      queue.push(buildResultsStep());
    }
    if (!isTutorialStepSeen('milestones')) {
      queue.push(buildMilestonesStep());
    }
  } else if (sceneName === 'planning') {
    if (run.endlessMode && !isTutorialStepSeen('endless_mode')) {
      queue.push(buildEndlessModeStep('planning'));
    }

    const isBoss = Boolean(run.roundEncounter?.isBoss || isBossRound(run.round));
    if (isBoss && !isTutorialStepSeen('boss')) {
      queue.push(buildBossStep());
    }

    // Excepcion Cabezales: si ya obtuvo un cabezal en su estuche en planning, mostrar de inmediato
    const hasHeadInBench = (run.headBench || []).some(Boolean);
    if (hasHeadInBench && isFeatureUnlocked('heads', store.settings) && !isTutorialStepSeen('heads')) {
      queue.push(buildHeadsStep('planning'));
    }

    // Mecanicas desbloqueables (solo a partir de la siguiente partida tras desbloquearse)
    if (wasUnlockedAtRunStart(run, 'hybrids') && !isTutorialStepSeen('hybrids')) {
      queue.push(buildHybridsStep());
    }
    if (wasUnlockedAtRunStart(run, 'mods') && !isTutorialStepSeen('mods')) {
      queue.push(buildModsStep('planning'));
    }
    if (wasUnlockedAtRunStart(run, 'hardware') && !isTutorialStepSeen('hardware')) {
      queue.push(buildHardwareStep('planning'));
    }

    queue.push(...collectReactiveWorkspaceSteps(run, 'planning'));
  } else if (sceneName === 'shop') {
    if (run.endlessMode && !isTutorialStepSeen('endless_mode')) {
      queue.push(buildEndlessModeStep('shop'));
    }

    if (!isTutorialStepSeen('shop')) {
      queue.push(buildShopStep());
    }

    // Excepcion Cabezales: disparar de inmediato la 1ra vez que estan disponibles en tienda o estuche
    const headsAvailableInShop = isFeatureUnlocked('heads', store.settings) && ((run.headShop || []).length > 0 || (run.headBench || []).some(Boolean));
    if (headsAvailableInShop && !isTutorialStepSeen('heads')) {
      queue.push(buildHeadsStep('shop'));
    }

    // Mecanicas desbloqueables (siguiente partida tras desbloquearse)
    if (wasUnlockedAtRunStart(run, 'mods') && !isTutorialStepSeen('mods')) {
      queue.push(buildModsStep('shop'));
    }
    if (wasUnlockedAtRunStart(run, 'hardware') && !isTutorialStepSeen('hardware')) {
      queue.push(buildHardwareStep('shop'));
    }

    queue.push(...collectReactiveWorkspaceSteps(run, 'shop'));
  }

  if (queue.length > 0) {
    startQueue(queue, { isCoreFlow: false, sceneName });
  } else {
    hideTutorial();
  }
}

export function notifyTutorialEvent(eventName, _payload = {}) {
  if (!eventName) return;

  if (eventName === 'start_combat') {
    const cur = getCurrentStep();
    if (state.active && state.isCoreFlow) {
      markCoreTutorialDone();
    } else if (cur?.seenKey) {
      markTutorialStepSeen(cur.seenKey);
    }
    hideTutorial();
    return;
  }

  // Si acaba de comprar un cabezal en tienda y aun no vio el tutorial de cabezales, mostrarlo con flecha al socket
  if (eventName === 'head_acquired') {
    if (isFeatureUnlocked('heads', store.settings) && !isTutorialStepSeen('heads')) {
      const scene = store.currentScene;
      if (scene === 'shop' || scene === 'planning') {
        if (!state.active) {
          startQueue([buildHeadsStep(scene)], { isCoreFlow: false, sceneName: scene });
        } else {
          scheduleRelayout();
        }
        return;
      }
    }
  }

  if (eventName === 'workspace_rendered') {
    if (state.active) {
      scheduleRelayout();
    } else if (
      store.run &&
      !store.isPlayingCombat &&
      !isModalBlocking() &&
      ['planning', 'shop'].includes(store.currentScene)
    ) {
      const reactive = collectReactiveWorkspaceSteps(store.run, store.currentScene);
      if (reactive.length > 0) {
        requestAnimationFrame(() => {
          if (!state.active && !isModalBlocking()) {
            startQueue(reactive, { isCoreFlow: false, sceneName: store.currentScene });
          }
        });
      }
    }
    return;
  }

  if (!state.active) return;

  const cur = getCurrentStep();
  if (cur && Array.isArray(cur.advanceOn) && cur.advanceOn.includes(eventName)) {
    // Espera un frame para que el DOM del workspace se re-renderice antes de medir el siguiente paso
    requestAnimationFrame(() => advanceStep({ markSeen: true }));
    return;
  }

  scheduleRelayout();
}

export function resetTutorialProgress() {
  resetTutorialState();
  hideTutorial();
}

export function initTutorialSystem() {
  if (initialized) return;
  initialized = true;
  ensureDom();
  window.addEventListener('resize', scheduleRelayout);
}
