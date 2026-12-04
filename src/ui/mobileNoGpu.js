// ============================================================================
// src/ui/mobileNoGpu.js
// Adaptadores ligeros 100% libres de GPU, WebGL, WebGPU, 3D y Canvas para movil.
// Se instancian UNICAMENTE cuando isMobileDevice() === true, manteniendo la
// misma interfaz publica que los motores de PC para que cualquier contenido
// nuevo (sets, cartas, jefes, escenas) funcione automaticamente sin cambios.
// ============================================================================

import { loadProfile } from '../state/profileStore.js';
import { loadRun } from '../engine/shop.js';

export function createMobileNoGpuBackdrop() {
  return {
    canvas: null,
    gl: null,
    gpu: null,
    backend: 'none',
    backendName: 'Modo CSS Movil (0% GPU / Sin Shaders)',
    enabled: false,
    async init() {
      document.body?.classList?.add('no-shader');
    },
    resize() {},
    setTheme() {},
    pulse() {},
    setEnabled() {
      this.enabled = false;
      document.body?.classList?.add('no-shader');
    },
  };
}

export function createMobileNoGpuCrystal3D(canvas) {
  return {
    canvas,
    active: false,
    baseTheme: 'white',
    isBoss: false,
    damageRatio: 0,
    shieldActive: false,
    shattered: false,
    resize() {},
    spawn(encounter) {
      this.baseTheme = encounter?.baseTheme || 'white';
      this.isBoss = Boolean(encounter?.isBoss);
      this.shieldActive = encounter?.id === 'hit_shield';
      this.damageRatio = 0;
      this.shattered = false;
      const host = canvas?.parentElement;
      if (host) {
        host.dataset.mobEnemyTheme = this.baseTheme;
        host.dataset.mobBoss = this.isBoss ? '1' : '0';
        host.dataset.mobShield = this.shieldActive ? '1' : '0';
      }
    },
    setDamageRatio(ratio) {
      this.damageRatio = Math.max(0, Math.min(1.2, ratio || 0));
    },
    breakShield() {
      this.shieldActive = false;
      const host = canvas?.parentElement;
      if (host) host.dataset.mobShield = '0';
    },
    hit() {
      const panel = canvas?.closest?.('.tabletop-arena-panel');
      if (!panel) return;
      panel.classList.remove('mob-arena-hit');
      void panel.offsetWidth;
      panel.classList.add('mob-arena-hit');
    },
    shatter() {
      this.shattered = true;
      const panel = canvas?.closest?.('.tabletop-arena-panel');
      if (panel) panel.classList.add('mob-arena-shattered');
      setTimeout(() => panel?.classList?.remove('mob-arena-shattered'), 900);
    },
    start() {},
    stop() {},
  };
}

export function createMobileNoGpuCardFX() {
  return {
    active: false,
    resize() {},
    start() {},
    stop() {},
    spawnCardFX() {},
  };
}

export function createMobileNoGpuMenuArt() {
  return {
    active: false,
    resize() {},
    start() {},
    stop() {},
  };
}

export function createMobileNoGpuTransition() {
  return {
    resize() {},
    cancelActive() {},
    run(fromEl, toEl, { onBeforeReveal = null, onComplete = null } = {}) {
      document.querySelectorAll('.scene').forEach((s) => {
        s.classList.remove('active', 'scene-leaving', 'scene-entering');
        s.style.clipPath = '';
      });
      if (toEl) toEl.classList.add('active');
      if (onBeforeReveal) onBeforeReveal();
      if (onComplete) onComplete();
    },
  };
}

export function runMobileZeroGpuIntro({ onRevealMenu = null } = {}) {
  try {
    loadProfile();
    loadRun();
  } catch {
    // Ignorar errores de almacenamiento local restringido
  }
  if (typeof onRevealMenu === 'function') {
    onRevealMenu();
  }
}
