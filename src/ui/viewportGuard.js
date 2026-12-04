// ============================================================================
// src/ui/viewportGuard.js
// 1. Bloquea Ctrl+Scroll, Ctrl+/- y pinch-zoom para mantener siempre 100%.
// 2. Gestiona todos los botones 1:1 SVG de Pantalla Completa sin solapamiento.
// 3. Muestra la pantalla previa (PC: recomendacion fullscreen | Movil: pide
//    horizontal + pantalla completa) ANTES de reproducir la intro de Lampyris.
// ============================================================================

const FS_EXPAND_SVG = `<svg class="fs-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`;
const FS_COMPRESS_SVG = `<svg class="fs-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`;
const PHONE_ROTATE_SVG = `<svg class="pre-gate-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="12" y="20" width="40" height="24" rx="4" fill="currentColor" fill-opacity="0.12"/><circle cx="46" cy="32" r="2" fill="currentColor"/><path d="M22 12 A16 16 0 0 1 44 13" stroke="#7ceeff"/><polyline points="41 8 45 13 39 15" stroke="#7ceeff"/></svg>`;
const MONITOR_FS_SVG = `<svg class="pre-gate-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="12" width="48" height="34" rx="4" fill="currentColor" fill-opacity="0.10"/><line x1="24" y1="54" x2="40" y2="54"/><line x1="32" y1="46" x2="32" y2="54"/><polyline points="16 24 16 18 22 18" stroke="#7ceeff"/><polyline points="48 24 48 18 42 18" stroke="#d8b4fe"/><polyline points="16 34 16 40 22 40" stroke="#d8b4fe"/><polyline points="48 34 48 40 42 40" stroke="#ff86d2"/></svg>`;

export function isMobileDevice() {
  try {
    const q = new URLSearchParams(window.location.search).get('mobile');
    if (q === '1') return true;
    if (q === '0') return false;
  } catch { /* ignore */ }
  const ua = navigator.userAgent || '';
  const phoneUa = /Android.*Mobile|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini|Windows Phone|Mobile/i.test(ua);
  const shortSide = Math.min(window.innerWidth || 9999, window.innerHeight || 9999);
  const androidPhone = /Android/i.test(ua) && shortSide <= 620;
  const coarseTouchPhone = Boolean(
    window.matchMedia?.('(pointer: coarse)').matches &&
    window.matchMedia?.('(hover: none)').matches &&
    shortSide <= 600
  );
  return Boolean(phoneUa || androidPhone || coarseTouchPhone);
}

export function isFullscreenActive() {
  return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
}

export async function toggleFullscreen() {
  try {
    if (isFullscreenActive()) {
      if (document.exitFullscreen) await document.exitFullscreen();
      else if (document.webkitExitFullscreen) await document.webkitExitFullscreen();
    } else {
      const el = document.documentElement;
      if (el.requestFullscreen) await el.requestFullscreen();
      else if (el.webkitRequestFullscreen) await el.webkitRequestFullscreen();
    }
  } catch {
    // Algunos navegadores bloquean fullscreen sin gesto directo o en iframes
  }
  syncFullscreenButtons();
}

export async function requestFullscreenAndLandscape() {
  try {
    const el = document.documentElement;
    if (!isFullscreenActive()) {
      if (el.requestFullscreen) await el.requestFullscreen();
      else if (el.webkitRequestFullscreen) await el.webkitRequestFullscreen();
    }
  } catch { /* ignore */ }
  try {
    if (screen.orientation && typeof screen.orientation.lock === 'function') {
      await screen.orientation.lock('landscape');
    }
  } catch { /* ignore */ }
  syncFullscreenButtons();
}

export function syncFullscreenButtons() {
  const active = isFullscreenActive();
  document.querySelectorAll('.btn-fullscreen-toggle').forEach((btn) => {
    btn.innerHTML = active ? FS_COMPRESS_SVG : FS_EXPAND_SVG;
    btn.title = active ? 'Salir de Pantalla Completa (F11)' : 'Pantalla Completa (1:1)';
    btn.setAttribute('aria-label', btn.title);
    btn.classList.toggle('is-fs-active', active);
  });
}

function initZoomLock() {
  // Bloquea Ctrl + rueda del mouse (zoom de pagina)
  window.addEventListener('wheel', (e) => {
    if (e.ctrlKey || e.metaKey) e.preventDefault();
  }, { passive: false });

  // Bloquea Ctrl + '+', '-', '=', '0'
  window.addEventListener('keydown', (e) => {
    if (!(e.ctrlKey || e.metaKey)) return;
    const zoomKeys = ['+', '-', '=', '_', '0', 'Equal', 'Minus', 'Digit0', 'NumpadAdd', 'NumpadSubtract', 'Numpad0'];
    if (zoomKeys.includes(e.key) || zoomKeys.includes(e.code)) {
      e.preventDefault();
    }
  }, { passive: false });

  // Bloquea pinch-zoom en Safari / dispositivos tactiles
  ['gesturestart', 'gesturechange', 'gestureend'].forEach((ev) => {
    window.addEventListener(ev, (e) => e.preventDefault(), { passive: false });
  });
}

function initMobilePortraitWatcher() {
  if (!isMobileDevice()) return;
  let guardEl = document.getElementById('mobile-portrait-guard');
  if (!guardEl) {
    guardEl = document.createElement('div');
    guardEl.id = 'mobile-portrait-guard';
    guardEl.innerHTML = `
      <div class="pre-gate-card">
        ${PHONE_ROTATE_SVG}
        <span class="pre-gate-kicker">ORIENTACION REQUERIDA // MOVIL</span>
        <h2 class="pre-gate-title">GIRA TU DISPOSITIVO</h2>
        <div class="pre-gate-pc-notice"><strong>MODO MOVIL LIGERO:</strong> Interfaz CSS nativa adaptada para telefonos en horizontal (0% GPU, sin 3D ni efectos pesados).</div>
        <p class="pre-gate-desc">Gira tu telefono a modo <strong>horizontal</strong> para continuar jugando.</p>
        <button type="button" class="btn btn-play pre-gate-btn-main" id="mob-guard-fs-btn">ACTIVAR HORIZONTAL Y PANTALLA COMPLETA</button>
      </div>
    `;
    document.body.appendChild(guardEl);
    guardEl.querySelector('#mob-guard-fs-btn').onclick = () => requestFullscreenAndLandscape();
  }

  const sync = () => {
    const preGateOpen = Boolean(document.getElementById('pre-launch-gate'));
    const isPortrait = window.innerHeight > window.innerWidth;
    guardEl.classList.toggle('is-open', !preGateOpen && isPortrait);
  };
  window.addEventListener('resize', sync);
  window.addEventListener('orientationchange', sync);
  sync();
}

export function initViewportAndFullscreenControls() {
  initZoomLock();
  document.querySelectorAll('.btn-fullscreen-toggle').forEach((btn) => {
    btn.onclick = () => toggleFullscreen();
  });
  document.addEventListener('fullscreenchange', syncFullscreenButtons);
  document.addEventListener('webkitfullscreenchange', syncFullscreenButtons);
  syncFullscreenButtons();
  initMobilePortraitWatcher();
}

// Pantalla previa pausada ANTES de la intro de Lampyris Games
export function showPreLaunchGate({ onProceed } = {}) {
  const existing = document.getElementById('pre-launch-gate');
  if (existing) existing.remove();

  const mobile = isMobileDevice();
  const root = document.createElement('div');
  root.id = 'pre-launch-gate';

  if (mobile) {
    root.innerHTML = `
      <div class="pre-gate-card">
        ${PHONE_ROTATE_SVG}
        <span class="pre-gate-kicker">PRISM TAPE // VERSION MOVIL HORIZONTAL</span>
        <h2 class="pre-gate-title">MODO HORIZONTAL REQUERIDO</h2>
        <div class="pre-gate-pc-notice">
          <strong>MODO MOVIL LIGERO (CSS):</strong> Version optimizada para telefonos con interfaz compacta, control tactil directo y <strong>cero consumo de GPU / 3D</strong>.
        </div>
        <p class="pre-gate-desc">Coloca tu telefono en <strong>posicion horizontal</strong> (se recomienda activar pantalla completa).</p>
        <div class="pre-gate-status" id="pre-gate-orient-status"></div>
        <div class="pre-gate-actions">
          <button type="button" class="btn btn-play pre-gate-btn-main" id="pre-gate-btn-fs">PANTALLA COMPLETA Y HORIZONTAL</button>
          <button type="button" class="btn pre-gate-btn-sec" id="pre-gate-btn-continue">CONTINUAR</button>
        </div>
      </div>
    `;
  } else {
    root.innerHTML = `
      <div class="pre-gate-card">
        ${MONITOR_FS_SVG}
        <span class="pre-gate-kicker">PRISM TAPE // RECOMENDACION DE VISUALIZACION</span>
        <h2 class="pre-gate-title">PANTALLA COMPLETA RECOMENDADA</h2>
        <p class="pre-gate-desc">Se sugiere jugar en <strong>pantalla completa</strong> (escala fija 100%) para evitar errores visuales en la mesa y la tienda. Tambien puedes alternarla en cualquier momento desde la esquina superior derecha.</p>
        <div class="pre-gate-actions">
          <button type="button" class="btn btn-play pre-gate-btn-main" id="pre-gate-btn-fs">INICIAR EN PANTALLA COMPLETA</button>
          <button type="button" class="btn pre-gate-btn-sec" id="pre-gate-btn-continue">CONTINUAR EN VENTANA</button>
        </div>
      </div>
    `;
  }

  document.body.appendChild(root);

  const orientStatus = root.querySelector('#pre-gate-orient-status');
  const btnContinue = root.querySelector('#pre-gate-btn-continue');
  const btnFs = root.querySelector('#pre-gate-btn-fs');

  let completed = false;
  const finish = () => {
    if (completed) return;
    completed = true;
    window.removeEventListener('resize', updateMobileStatus);
    window.removeEventListener('orientationchange', updateMobileStatus);
    root.classList.add('is-leaving');
    setTimeout(() => {
      root.remove();
      if (typeof onProceed === 'function') onProceed();
    }, 240);
  };

  function updateMobileStatus() {
    if (!mobile || !orientStatus) return;
    const isLandscape = window.innerWidth >= window.innerHeight;
    orientStatus.textContent = isLandscape
      ? 'ORIENTACION HORIZONTAL DETECTADA // LISTO PARA INICIAR'
      : 'TELEFONO EN VERTICAL // GIRA A HORIZONTAL PARA CONTINUAR';
    orientStatus.classList.toggle('is-ready', isLandscape);
    if (btnContinue) btnContinue.disabled = !isLandscape;
  }

  if (mobile) {
    window.addEventListener('resize', updateMobileStatus);
    window.addEventListener('orientationchange', updateMobileStatus);
    updateMobileStatus();
  }

  btnFs.onclick = async () => {
    if (mobile) {
      await requestFullscreenAndLandscape();
      updateMobileStatus();
      if (window.innerWidth >= window.innerHeight) finish();
    } else {
      await toggleFullscreen();
      finish();
    }
  };

  btnContinue.onclick = () => {
    if (mobile && window.innerWidth < window.innerHeight) return;
    finish();
  };
}
