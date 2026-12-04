import { store, $, addLog, getDominantDeckSet } from './state/gameStore.js';
import { TAPE_MODES, spawnSandboxCard, saveRun } from './engine/shop.js';
import { PrismBackdrop } from './renderer/glslBackdrop.js';
import { CrystalEnemy3D } from './renderer/crystalEnemy3D.js';
import { CardCombatFX } from './renderer/cardCombatFX.js';
import { MenuPrismArt } from './renderer/menuPrismArt.js';
import { SceneTransitionEngine } from './renderer/sceneTransition.js';
import { PrismAudioEngine } from './audio/prismAudio.js';
import { initEncyclopedia } from './ui/encyclopedia.js';
import { hideCardTooltip, clearHoverMergeHighlights } from './ui/tooltipUI.js';
import { hideTraitPopover } from './ui/traitSidebar.js';
import { clearSynergyOverlay } from './ui/synergyOverlay.js';
import { initGlossaryBindings, hideGlossaryTooltip, toggleQuickGlossary } from './ui/glossaryUI.js';
import { initTutorialSystem, evaluateTutorialForScene, hideTutorial } from './ui/tutorialOverlay.js';
import { initViewportAndFullscreenControls, showPreLaunchGate, isMobileDevice } from './ui/viewportGuard.js';
import { initMobileSupport, clearMobileSelection } from './ui/mobileSupport.js';
import {
  createMobileNoGpuBackdrop,
  createMobileNoGpuCrystal3D,
  createMobileNoGpuCardFX,
  createMobileNoGpuMenuArt,
  createMobileNoGpuTransition,
  runMobileZeroGpuIntro,
} from './ui/mobileNoGpu.js';
import { refreshActiveWorkspace } from './ui/dragDropUI.js';
import { renderMenu, renderTapeSelector, initMenuBindings } from './scenes/menuScene.js';
import { renderPlanning, renderShopScene, setShopDrawerOpen, initPlanningAndShopBindings } from './scenes/planningScene.js';
import { renderCombatSceneShell, runCombatSequence, renderResults, syncSpeedUI, initCombatBindings } from './scenes/combatScene.js';
import { openPauseModal, initPauseBindings } from './scenes/pauseModal.js';
import { runLampyrisIntro } from './scenes/introSequence.js';

const IS_MOBILE = isMobileDevice();
if (IS_MOBILE) {
  document.body.classList.add('is-mobile-mode', 'no-shader');
  store.settings.shaderEnabled = false;
  store.backdrop = createMobileNoGpuBackdrop();
  store.crystal3D = createMobileNoGpuCrystal3D($('enemy-3d-canvas'));
  store.shopCrystal3D = createMobileNoGpuCrystal3D($('shop-enemy-3d-canvas'));
  store.cardFX = createMobileNoGpuCardFX();
} else {
  store.backdrop = new PrismBackdrop($('prism-canvas'));
  store.backdrop.init();
  store.backdrop.setEnabled(store.settings.shaderEnabled);
  store.crystal3D = new CrystalEnemy3D($('enemy-3d-canvas'));
  store.shopCrystal3D = new CrystalEnemy3D($('shop-enemy-3d-canvas'));
  store.cardFX = new CardCombatFX($('combat-fx-canvas'));
}
store.audio = new PrismAudioEngine();
store.audio.applySettings(store.settings);

const menuArt = IS_MOBILE ? createMobileNoGpuMenuArt() : new MenuPrismArt($('menu-prism-canvas'));
const sceneTransition = IS_MOBILE ? createMobileNoGpuTransition() : new SceneTransitionEngine($('scene-transition-canvas'));
let hasBooted = false;

function getSceneElement(name) {
  // P1.1: 'planning' y 'combat' comparten la misma escena unificada (#scene-planning)
  if (name === 'combat') return $('scene-planning');
  return $(`scene-${name}`);
}

function renderSceneContent(name) {
  const tabletopEl = $('scene-planning');
  if (tabletopEl) tabletopEl.classList.toggle('is-combat-mode', name === 'combat');

  if (name === 'menu') { renderMenu(); menuArt.start(); }
  if (name === 'tapes') renderTapeSelector();
  if (name === 'planning') renderPlanning();
  if (name === 'combat') renderCombatSceneShell();
  if (name === 'results') renderResults();
  if (name === 'shop') renderShopScene();
}

function setScene(name, { instant = false } = {}) {
  hideCardTooltip();
  hideTraitPopover();
  hideGlossaryTooltip();
  hideTutorial();
  clearMobileSelection();
  clearHoverMergeHighlights();
  clearSynergyOverlay();
  if (name === 'menu') toggleQuickGlossary(false);

  const prevName = store.currentScene;
  const fromEl = getSceneElement(prevName);
  const targetEl = getSceneElement(name);
  const isTabletopModeToggle =
    (prevName === 'planning' && name === 'combat') ||
    (prevName === 'combat' && name === 'planning');
  const shouldAnimate = !IS_MOBILE && hasBooted && !instant && !isTabletopModeToggle && fromEl && targetEl && fromEl !== targetEl;

  hasBooted = true;
  store.currentScene = name;

  if (store.run && ['planning', 'results', 'shop'].includes(name)) {
    store.run.scene = name;
    saveRun(store.run);
  }

  const themeSet = name === 'results'
    ? (store.lastCombatGenre || getDominantDeckSet())
    : name === 'tapes'
      ? (TAPE_MODES[store.tapeCursor]?.defaultSets?.[0] || 'general')
      : getDominantDeckSet();
  store.audio.setSceneContext(name, themeSet);
  store.backdrop.setTheme(themeSet);

  const onTabletop = name === 'planning' || name === 'combat';

  if (shouldAnimate) {
    store.backdrop.pulse(0.65);
    sceneTransition.run(fromEl, targetEl, {
      duration: 600,
      onBeforeReveal: () => {
        if (name === 'shop' && prevName !== 'shop') setShopDrawerOpen(true);
        renderSceneContent(name);
      },
      onComplete: () => {
        if (!onTabletop) store.crystal3D.stop();
        if (name !== 'shop') store.shopCrystal3D?.stop();
        if (name !== 'combat') store.cardFX.stop();
        if (name !== 'menu') menuArt.stop();
        requestAnimationFrame(() => evaluateTutorialForScene(name));
      },
    });
  } else {
    sceneTransition.cancelActive();
    if (!onTabletop) store.crystal3D.stop();
    if (name !== 'shop') store.shopCrystal3D?.stop();
    if (name !== 'combat') store.cardFX.stop();
    if (name !== 'menu') menuArt.stop();
    document.querySelectorAll('.scene').forEach((s) => s.classList.remove('active'));
    if (targetEl) targetEl.classList.add('active');
    if (name === 'shop' && prevName !== 'shop') setShopDrawerOpen(true);
    renderSceneContent(name);
    requestAnimationFrame(() => evaluateTutorialForScene(name));
  }
}

store.setScene = setScene;
store.openPauseModal = openPauseModal;
store.renderPlanning = renderPlanning;
store.renderShopScene = renderShopScene;

store.catalog = initEncyclopedia({
  modalEl: $('catalog-modal'),
  tabsEl: $('album-tabs'),
  progressEl: $('album-progress-pill'),
  filterBarEl: $('catalog-filters'),
  gridEl: $('catalog-grid'),
  panelEl: $('album-panel'),
  subtitleEl: $('catalog-subtitle'),
  closeBtn: $('catalog-close'),
  canSpawn: () => !!store.run && store.settings.sandboxEnabled && ['planning', 'shop'].includes(store.currentScene),
  onSpawnCard: (id) => {
    if (!store.run) return;
    const tl = [];
    if (spawnSandboxCard(store.run, id, tl)) { tl.forEach((m) => addLog(m)); store.audio.playUI('buy'); store.backdrop.pulse(0.4); refreshActiveWorkspace(); }
  },
});

initViewportAndFullscreenControls();
initMobileSupport({ backdrop: store.backdrop, settings: store.settings });
initMenuBindings();
initPlanningAndShopBindings(runCombatSequence);
initCombatBindings();
initPauseBindings();
initGlossaryBindings();
initTutorialSystem();

syncSpeedUI();
showPreLaunchGate({
  onProceed: () => {
    if (IS_MOBILE) {
      runMobileZeroGpuIntro({
        onRevealMenu: () => setScene('menu', { instant: true }),
      });
      return;
    }
    runLampyrisIntro({
      audio: store.audio,
      backdrop: store.backdrop,
      onRevealMenu: () => setScene('menu', { instant: true }),
    });
  },
});
