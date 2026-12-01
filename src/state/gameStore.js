import { loadSettings } from '../engine/shop.js';
import { collectOwnedSets } from '../ui/traitSidebar.js';

export const $ = (id) => document.getElementById(id);

export const store = {
  settings: { muted: false, musicVol: 0.48, sfxVol: 0.72, testerMode: false, ...loadSettings() },
  run: null,
  currentScene: 'menu',
  isPlayingCombat: false,
  combatToken: 0,
  isPaused: false,
  lastCombatGenre: null,
  activeCombatForecast: Array(6).fill(null),
  tapeCursor: 0,
  selectedNormalSets: ['relay', 'gain'],
  dragPayload: null,
  backdrop: null,
  crystal3D: null,
  cardFX: null,
  audio: null,
  catalog: null,
  setScene: () => {},
  openPauseModal: () => {},
  renderPlanning: () => {},
  renderShopScene: () => {},
};

export function addLog(msg) {
  const p = $('plan-ticker'), s = $('shop-ticker');
  if (p) p.textContent = msg;
  if (s) s.textContent = msg;
}

export function getDominantDeckSet() {
  if (!store.run) return 'general';
  const owned = collectOwnedSets(store.run);
  const deckSet = owned.find((o) => o.deck > 0 && o.set !== 'general');
  if (deckSet) return deckSet.set;
  const anySet = owned.find((o) => o.set !== 'general');
  return anySet ? anySet.set : (store.run.enabledSets?.[0] || 'general');
}

export function getStepDelay() {
  return ({ 1: 1350, 2: 720, 3: 340, 4: 130 })[store.settings.speed] || 1350;
}