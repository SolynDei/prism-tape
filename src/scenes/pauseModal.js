import { store, $, addLog } from '../state/gameStore.js';
import { hasSavedRun, clearSavedRun, saveRun, saveSettings } from '../engine/shop.js';
import { SET_META, SET_GUIDES, ALL_PLAYABLE_SETS } from '../data/cards.js';
import { formatPrismDescription } from '../ui/boardUI.js';
import { hideCardTooltip, clearHoverMergeHighlights } from '../ui/tooltipUI.js';
import { hideTraitPopover } from '../ui/traitSidebar.js';
import { getSetEmblemSvg } from '../ui/cardIcons.js';
import { syncSpeedUI, setSpeed } from './combatScene.js';
import { renderMenu, renderTapeSelector } from './menuScene.js';
import { toggleQuickGlossary } from '../ui/glossaryUI.js';
import { hideTutorial, evaluateTutorialForScene, resetTutorialProgress } from '../ui/tutorialOverlay.js';
import { isMobileDevice } from '../ui/viewportGuard.js';
import { renderPlanning, renderShopScene } from './planningScene.js';

function switchPauseTab(tabName) {
  document.querySelectorAll('.pause-nav button').forEach((b) => b.classList.toggle('btn-active', b.dataset.ptab === tabName));
  document.querySelectorAll('.pause-section').forEach((sec) => sec.classList.toggle('active', sec.id === `ptab-${tabName}`));
  if (tabName === 'guide') renderGuideList();
  if (tabName === 'settings') renderSettingsPanel();
}

function renderGuideList() {
  const list = $('guide-list'), activeSets = store.run ? store.run.enabledSets : store.selectedNormalSets;
  list.innerHTML = ALL_PLAYABLE_SETS.map((key) => {
    const meta = SET_META[key], g = SET_GUIDES[key], isEnabled = activeSets.includes(key);
    return `<div class="guide-card ${isEnabled ? 'active-set' : ''}"><div class="guide-card-head"><div style="display:flex; align-items:center; gap:7px;">${getSetEmblemSvg(key)}<strong>${meta.label}</strong></div><span class="tag">${isEnabled ? 'HABILITADO' : meta.code}</span></div><p>${formatPrismDescription(g.how)}</p><p style="color:var(--text-muted);"><strong>Consejo:</strong> ${g.tip}</p></div>`;
  }).join('');
}

function renderSettingsPanel() {
  const s = store.settings;
  const mobile = isMobileDevice();
  const shaderBtn = $('set-toggle-shader');
  shaderBtn.disabled = mobile;
  shaderBtn.textContent = mobile ? 'DESACT. (MOVIL)' : (s.shaderEnabled ? 'ACTIVO' : 'DESACTIVADO');
  shaderBtn.classList.toggle('btn-active', !mobile && s.shaderEnabled);
  const shaderSub = $('set-shader-backend-sub');
  if (shaderSub && store.backdrop) {
    shaderSub.textContent = mobile
      ? 'Desactivado automaticamente en telefono (sin aceleracion por hardware)'
      : s.shaderEnabled
        ? `Motor activo: ${store.backdrop.backendName || 'WebGL2 (GLSL)'} — Desactivalo para maximo ahorro de GPU`
        : 'Desactivado (ahorro de GPU)';
  }
  $('set-toggle-tester').textContent = s.testerMode ? 'ACTIVO' : 'DESACTIVADO';
  $('set-toggle-tester').classList.toggle('btn-active', !!s.testerMode);
  $('set-toggle-sandbox').textContent = s.sandboxEnabled ? 'ACTIVO' : 'DESACTIVADO';
  $('set-toggle-sandbox').classList.toggle('btn-active', s.sandboxEnabled);
  $('set-btn-add-cr').disabled = !(store.run && store.run.status === 'playing' && s.sandboxEnabled);
  $('set-toggle-mute').textContent = s.muted ? 'SILENCIADO' : 'ACTIVO';
  $('set-toggle-mute').classList.toggle('btn-active', !s.muted);
  $('set-music-vol').textContent = `${Math.round(s.musicVol * 100)}%`;
  $('set-sfx-vol').textContent = `${Math.round(s.sfxVol * 100)}%`;
  $('set-btn-clear-save').disabled = !hasSavedRun();
}

export function openPauseModal(initialTab = 'main', fromMenu = false) {
  hideCardTooltip(); hideTraitPopover(); clearHoverMergeHighlights(); hideTutorial();
  store.isPaused = true;
  $('pause-title').textContent = fromMenu ? 'AJUSTES' : 'PAUSA';
  $('pause-btn-menu').classList.toggle('hidden', fromMenu);
  $('pause-btn-resume').textContent = fromMenu ? 'VOLVER' : 'CONTINUAR';
  syncSpeedUI(); switchPauseTab(initialTab);
  $('pause-modal').classList.add('open');
}

export function closePauseModal() {
  store.isPaused = false;
  $('pause-modal').classList.remove('open');
  if (store.currentScene === 'planning' && store.run) renderPlanning();
  if (store.currentScene === 'shop' && store.run) renderShopScene();
  if (store.currentScene === 'tapes') renderTapeSelector();
  if (['tapes', 'planning', 'shop', 'results'].includes(store.currentScene) && !store.isPlayingCombat) {
    requestAnimationFrame(() => evaluateTutorialForScene(store.currentScene));
  }
}

export function initPauseBindings() {
  ['plan-btn-pause', 'combat-btn-pause', 'shop-btn-pause'].forEach((id) => {
    const btn = $(id);
    if (btn) btn.onclick = () => { store.audio.playUI('snap'); openPauseModal('main', false); };
  });
  $('pause-btn-close').onclick = closePauseModal;
  $('pause-btn-resume').onclick = closePauseModal;
  $('pause-modal').addEventListener('click', (e) => { if (e.target === $('pause-modal')) closePauseModal(); });
  document.querySelectorAll('.pause-nav button').forEach((btn) => { btn.onclick = () => { store.audio.playUI('snap'); switchPauseTab(btn.dataset.ptab); }; });
  $('pause-btn-guide-jump').onclick = () => switchPauseTab('guide');
  $('pause-btn-settings-jump').onclick = () => switchPauseTab('settings');
  $('pause-btn-catalog').onclick = () => store.catalog.open();
  document.querySelectorAll('#pause-speed-selector button').forEach((btn) => { btn.onclick = () => { store.audio.playUI('snap'); setSpeed(Number(btn.dataset.speed)); }; });
  $('pause-btn-menu').onclick = () => {
    store.audio.playUI('snap');
    store.combatToken++; store.isPlayingCombat = false; store.crystal3D.stop(); store.shopCrystal3D?.stop(); store.cardFX.stop();
    if (store.run && store.run.status === 'playing') { if (store.currentScene === 'combat') store.run.scene = 'planning'; saveRun(store.run); }
    closePauseModal(); store.setScene('menu');
  };
  $('set-toggle-shader').onclick = () => { if (isMobileDevice()) return; store.settings.shaderEnabled = !store.settings.shaderEnabled; saveSettings(store.settings); store.backdrop.setEnabled(store.settings.shaderEnabled); renderSettingsPanel(); };
  $('set-toggle-tester').onclick = () => { store.settings.testerMode = !store.settings.testerMode; saveSettings(store.settings); store.audio.playUI('snap'); renderSettingsPanel(); if (store.currentScene === 'tapes') renderTapeSelector(); };
  $('set-toggle-sandbox').onclick = () => { store.settings.sandboxEnabled = !store.settings.sandboxEnabled; saveSettings(store.settings); renderSettingsPanel(); };
  $('set-btn-add-cr').onclick = () => {
    if (!store.run || !store.settings.sandboxEnabled) return;
    store.run.credits += 25; store.audio.playUI('buy'); addLog('[SANDBOX] +25 CR anadidos desde Ajustes.'); saveRun(store.run);
    if (store.currentScene === 'shop') renderShopScene(); else if (store.currentScene === 'planning') renderPlanning();
  };
  $('set-toggle-mute').onclick = () => { store.settings.muted = !store.settings.muted; saveSettings(store.settings); store.audio.applySettings(store.settings); renderSettingsPanel(); };
  $('set-music-vol').onclick = () => {
    const steps = [0, 0.25, 0.48, 0.72, 0.95], idx = steps.findIndex((v) => v > store.settings.musicVol + 0.02);
    store.settings.musicVol = idx === -1 ? 0 : steps[idx]; store.settings.muted = false;
    saveSettings(store.settings); store.audio.applySettings(store.settings); store.audio.playUI('snap'); renderSettingsPanel();
  };
  $('set-sfx-vol').onclick = () => {
    const steps = [0, 0.35, 0.72, 1.0], idx = steps.findIndex((v) => v > store.settings.sfxVol + 0.02);
    store.settings.sfxVol = idx === -1 ? 0 : steps[idx]; store.settings.muted = false;
    saveSettings(store.settings); store.audio.applySettings(store.settings); store.audio.playUI('snap'); renderSettingsPanel();
  };
  $('set-btn-clear-save').onclick = () => { clearSavedRun(); renderSettingsPanel(); if (store.currentScene === 'menu') renderMenu(); };
  const resetTutBtn = $('set-btn-reset-tutorial');
  if (resetTutBtn) {
    resetTutBtn.onclick = () => {
      resetTutorialProgress();
      store.audio.playUI('snap');
      addLog('[TUTORIAL] Progreso de calibracion y tutoriales reiniciado.');
      resetTutBtn.textContent = 'REINICIADO';
      setTimeout(() => { resetTutBtn.textContent = 'REINICIAR TUTORIALES'; }, 1400);
    };
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if ($('quick-glossary-popover')?.classList.contains('open')) toggleQuickGlossary(false);
      else if ($('catalog-modal').classList.contains('open')) $('catalog-modal').classList.remove('open');
      else if (store.isPaused) closePauseModal();
      else if (['planning', 'combat', 'shop'].includes(store.currentScene)) openPauseModal('main', false);
    }
  });
}