// ============================================================================
// LAMPYRIS GAMES // Intro Cinematica Directa al Menu
// Modulo 100% autocontenido:
// 1. Pantalla negra + precarga real de datos/recursos del juego.
// 2. Entrada optica prismatica (enfoque de lente + convergencia RGB + anillos
//    de cristal + luciernagas luminosas) revelando lampyrislogo.png.
// 3. Climax con barrido especular y destellos cristalinos en estrella.
// 4. Transicion diagonal de cristales y prismas que barre limpiamente el logo
//    y revela directamente el Menu Principal.
// ============================================================================

import { loadProfile } from '../state/profileStore.js';
import { loadRun } from '../engine/shop.js';

const LOGO_SRC = './src/lampyrislogo.png';

function easeOutQuint(t) { return 1 - Math.pow(1 - t, 5); }
function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

function buildDiagonalOpenClip(u) {
  if (u <= 0.0001) return 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
  if (u >= 1.9999) return 'polygon(100% 100%, 100% 100%, 100% 100%)';
  if (u <= 1) {
    const p = (u * 100).toFixed(3);
    return `polygon(${p}% 0%, 100% 0%, 100% 100%, 0% 100%, 0% ${p}%)`;
  }
  const v = ((u - 1) * 100).toFixed(3);
  return `polygon(100% ${v}%, 100% 100%, ${v}% 100%)`;
}

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function preloadGameAssets(onProgress) {
  const steps = [
    { label: 'CARGANDO IDENTIDAD OPTICA', task: () => loadImage(LOGO_SRC) },
    { label: 'SINCRONIZANDO TIPOGRAFIAS', task: () => (document.fonts ? document.fonts.ready.catch(() => {}) : Promise.resolve()) },
    { label: 'LEYENDO PERFIL Y ALBUM', task: () => { try { loadProfile(); loadRun(); } catch { /* ignore */ } return Promise.resolve(); } },
    { label: 'COMPILANDO SHADER PRISMATICO', task: () => fetch('./shaders/prism_fx.wgsl').then((r) => (r.ok ? r.text() : '')).catch(() => '') },
  ];

  for (let i = 0; i < steps.length; i++) {
    onProgress(Math.round(((i + 0.35) / steps.length) * 100), steps[i].label);
    await steps[i].task();
    onProgress(Math.round(((i + 1) / steps.length) * 100), steps[i].label);
  }
  onProgress(100, 'PRISM TAPE // LISTO');
}

function buildOverlayDom() {
  const existing = document.getElementById('intro-lampyris-overlay');
  if (existing) existing.remove();

  const root = document.createElement('div');
  root.id = 'intro-lampyris-overlay';
  root.innerHTML = `
    <div class="intro-black-veil" id="intro-black-veil">
      <canvas id="intro-bg-canvas" aria-hidden="true"></canvas>

      <div class="intro-logo-stage" id="intro-logo-stage">
        <div class="intro-logo-wrap">
          <img class="intro-logo-chroma chroma-cyan" id="intro-chroma-c" src="${LOGO_SRC}" alt="" aria-hidden="true" draggable="false" />
          <img class="intro-logo-chroma chroma-magenta" id="intro-chroma-m" src="${LOGO_SRC}" alt="" aria-hidden="true" draggable="false" />
          <img class="intro-logo-img" id="intro-logo-img" src="${LOGO_SRC}" alt="Lampyris Games" draggable="false" />
          <div class="intro-logo-sheen" aria-hidden="true"></div>
        </div>
        <div class="intro-studio-caption">PRESENTS // PRISM TAPE</div>
      </div>

      <div class="intro-loader-bar-wrap" id="intro-loader-wrap">
        <div class="intro-loader-label" id="intro-loader-label">INICIALIZANDO...</div>
        <div class="intro-loader-track"><div class="intro-loader-fill" id="intro-loader-fill"></div></div>
      </div>
    </div>

    <canvas id="intro-prism-canvas" aria-hidden="true"></canvas>
  `;
  document.body.appendChild(root);
  return root;
}

export function runLampyrisIntro({ audio = null, backdrop = null, onRevealMenu = null } = {}) {
  const overlay = buildOverlayDom();
  const veilEl = overlay.querySelector('#intro-black-veil');
  const bgCanvas = overlay.querySelector('#intro-bg-canvas');
  const bgCtx = bgCanvas.getContext('2d');
  const fgCanvas = overlay.querySelector('#intro-prism-canvas');
  const fgCtx = fgCanvas.getContext('2d');
  const logoStage = overlay.querySelector('#intro-logo-stage');
  const logoImgEl = overlay.querySelector('#intro-logo-img');
  const chromaC = overlay.querySelector('#intro-chroma-c');
  const chromaM = overlay.querySelector('#intro-chroma-m');
  const loaderWrap = overlay.querySelector('#intro-loader-wrap');
  const loaderLabel = overlay.querySelector('#intro-loader-label');
  const loaderFill = overlay.querySelector('#intro-loader-fill');

  // Asegura centrado del logo dentro del velo recortable
  veilEl.style.display = 'flex';
  veilEl.style.flexDirection = 'column';
  veilEl.style.alignItems = 'center';
  veilEl.style.justifyContent = 'center';

  let w = window.innerWidth;
  let h = window.innerHeight;
  let rafId = null;
  let finished = false;
  let menuRevealed = false;
  let phase = 'loading'; // loading -> logo_in -> logo_hold -> transition_to_menu -> done
  let phaseStart = performance.now();

  const motes = Array.from({ length: 42 }, (_, i) => {
    const ang = Math.random() * Math.PI * 2;
    const dist = 160 + Math.random() * Math.max(w, h) * 0.45;
    return {
      ang,
      dist,
      baseDist: dist,
      angSpd: (Math.random() < 0.5 ? 1 : -1) * (0.12 + Math.random() * 0.25),
      r: 1.1 + Math.random() * 2.5,
      hue: i % 3 === 0 ? 45 : (i % 3 === 1 ? 194 : 288),
      phase: Math.random() * Math.PI * 2,
    };
  });

  const glints = [
    { rx: -0.22, ry: -0.18, start: 0.12, dur: 0.55, size: 22, hue: 192 },
    { rx:  0.24, ry: -0.15, start: 0.26, dur: 0.58, size: 26, hue: 46  },
    { rx:  0.00, ry: -0.02, start: 0.42, dur: 0.62, size: 32, hue: 48  },
    { rx: -0.16, ry:  0.22, start: 0.55, dur: 0.52, size: 18, hue: 300 },
    { rx:  0.28, ry:  0.20, start: 0.66, dur: 0.50, size: 20, hue: 196 },
  ];

  let transShards = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = Math.max(320, window.innerWidth);
    h = Math.max(240, window.innerHeight);
    for (const [c, ctx] of [[bgCanvas, bgCtx], [fgCanvas, fgCtx]]) {
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }
  window.addEventListener('resize', resize);
  resize();

  function drawStarGlint(ctx, x, y, size, hue, alpha) {
    if (alpha <= 0.01 || size <= 1) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.globalCompositeOperation = 'screen';

    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, size);
    g.addColorStop(0, `rgba(255, 255, 255, ${(alpha * 0.95).toFixed(3)})`);
    g.addColorStop(0.28, `hsla(${hue}, 100%, 78%, ${(alpha * 0.58).toFixed(3)})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, size, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, -size * 1.15);
    ctx.lineTo(size * 0.14, -size * 0.14);
    ctx.lineTo(size * 1.15, 0);
    ctx.lineTo(size * 0.14, size * 0.14);
    ctx.lineTo(0, size * 1.15);
    ctx.lineTo(-size * 0.14, size * 0.14);
    ctx.lineTo(-size * 1.15, 0);
    ctx.lineTo(-size * 0.14, -size * 0.14);
    ctx.closePath();
    ctx.fillStyle = `rgba(255, 255, 255, ${(alpha * 0.92).toFixed(3)})`;
    ctx.fill();
    ctx.restore();
  }

  function drawDiamondShard(ctx, x, y, len, wid, rot, hue, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.moveTo(0, -len * 0.5);
    ctx.lineTo(wid * 0.52, -len * 0.06);
    ctx.lineTo(0, len * 0.5);
    ctx.lineTo(-wid * 0.52, len * 0.06);
    ctx.closePath();

    const g = ctx.createLinearGradient(-wid * 0.5, -len * 0.5, wid * 0.5, len * 0.5);
    g.addColorStop(0, `hsla(${hue}, 100%, 84%, ${(alpha * 0.68).toFixed(3)})`);
    g.addColorStop(0.5, `rgba(255, 255, 255, ${(alpha * 0.58).toFixed(3)})`);
    g.addColorStop(1, `hsla(${(hue + 95) % 360}, 100%, 76%, ${(alpha * 0.62).toFixed(3)})`);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = `rgba(255, 255, 255, ${(alpha * 0.92).toFixed(3)})`;
    ctx.lineWidth = 1.25;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, -len * 0.5);
    ctx.lineTo(0, len * 0.5);
    ctx.strokeStyle = `hsla(${(hue + 45) % 360}, 100%, 92%, ${(alpha * 0.55).toFixed(3)})`;
    ctx.lineWidth = 0.85;
    ctx.stroke();
    ctx.restore();
  }

  function startTransitionToMenu() {
    if (phase === 'transition_to_menu' || phase === 'done') return;
    phase = 'transition_to_menu';
    phaseStart = performance.now();
    overlay.classList.add('is-revealing');
    loaderWrap.classList.add('is-hidden');

    if (!menuRevealed) {
      menuRevealed = true;
      if (typeof onRevealMenu === 'function') onRevealMenu();
      try { backdrop?.pulse?.(0.95); } catch { /* ignore */ }
      try { audio?.playUI?.('milestone', 1); } catch { /* ignore */ }
    }

    transShards = Array.from({ length: 24 }, (_, i) => ({
      tLine: (i + 0.5) / 24 + (Math.random() - 0.5) * 0.03,
      offset: (Math.random() - 0.5) * 52,
      len: 30 + Math.random() * 64,
      wid: 10 + Math.random() * 19,
      rot: (Math.random() - 0.5) * 0.55,
      spin: (Math.random() - 0.5) * 2.5,
      hue: (185 + i * 20) % 360,
    }));
  }

  // Opcional: clic o tecla adelanta limpiamente a la transicion al menu
  const onSkip = (e) => {
    if (e?.type === 'keydown' && e.code !== 'Space' && e.code !== 'Enter' && e.code !== 'Escape') return;
    if (phase === 'logo_in' || phase === 'logo_hold') {
      startTransitionToMenu();
    }
  };
  overlay.addEventListener('pointerdown', onSkip);
  window.addEventListener('keydown', onSkip);

  function drawBgGeometry(now, energy) {
    bgCtx.clearRect(0, 0, w, h);
    if (energy <= 0.01) return;

    const cx = w * 0.5;
    const cy = h * 0.49;
    const baseR = Math.min(w, h) * 0.30;
    const t = now * 0.001;

    bgCtx.save();
    bgCtx.globalCompositeOperation = 'screen';

    const aura = bgCtx.createRadialGradient(cx, cy, 8, cx, cy, baseR * 1.45);
    aura.addColorStop(0, `rgba(255, 212, 86, ${(energy * 0.16).toFixed(3)})`);
    aura.addColorStop(0.42, `rgba(116, 232, 255, ${(energy * 0.09).toFixed(3)})`);
    aura.addColorStop(0.74, `rgba(196, 138, 255, ${(energy * 0.05).toFixed(3)})`);
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    bgCtx.fillStyle = aura;
    bgCtx.fillRect(0, 0, w, h);

    for (let k = 0; k < 2; k++) {
      const sides = k === 0 ? 4 : 6;
      const rad = baseR * (k === 0 ? 1.04 : 0.84) * (0.92 + energy * 0.08);
      const rot = t * (k === 0 ? 0.14 : -0.18) + k * 0.5;
      bgCtx.save();
      bgCtx.translate(cx, cy);
      bgCtx.rotate(rot);
      bgCtx.beginPath();
      for (let i = 0; i <= sides; i++) {
        const a = (i * Math.PI * 2) / sides;
        const px = Math.cos(a) * rad;
        const py = Math.sin(a) * rad;
        if (i === 0) bgCtx.moveTo(px, py);
        else bgCtx.lineTo(px, py);
      }
      bgCtx.closePath();
      bgCtx.strokeStyle = k === 0
        ? `rgba(176, 236, 255, ${(energy * 0.18).toFixed(3)})`
        : `rgba(255, 218, 120, ${(energy * 0.16).toFixed(3)})`;
      bgCtx.lineWidth = 1.1;
      bgCtx.stroke();
      bgCtx.restore();
    }

    for (const m of motes) {
      m.ang += m.angSpd * 0.016;
      const targetDist = m.baseDist * (0.58 + (1 - energy) * 0.45);
      m.dist += (targetDist - m.dist) * 0.03;
      const mx = cx + Math.cos(m.ang) * m.dist;
      const my = cy + Math.sin(m.ang) * m.dist * 0.72;
      const tw = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * 2.8 + m.phase));
      bgCtx.fillStyle = `hsla(${m.hue}, 96%, 80%, ${(tw * energy * 0.48).toFixed(3)})`;
      bgCtx.beginPath();
      bgCtx.arc(mx, my, m.r, 0, Math.PI * 2);
      bgCtx.fill();
    }

    bgCtx.restore();
  }

  function drawDiagonalPrismFront(u, raw) {
    let x1, y1, x2, y2;
    if (u <= 1) {
      x1 = u * w; y1 = 0;
      x2 = 0;     y2 = u * h;
    } else {
      const v = u - 1;
      x1 = w;     y1 = v * h;
      x2 = v * w; y2 = h;
    }
    const dx = x2 - x1, dy = y2 - y1;
    if (Math.hypot(dx, dy) < 6) return;

    const nx = h / Math.hypot(w, h);
    const ny = w / Math.hypot(w, h);
    const lineAngle = Math.atan2(dy, dx);
    const envelope = Math.sin(raw * Math.PI);
    const alpha = Math.min(1, 0.26 + envelope * 0.94);

    fgCtx.save();
    fgCtx.globalCompositeOperation = 'screen';

    const drawStrip = (shift, lw, col, blur = 0) => {
      fgCtx.save();
      fgCtx.strokeStyle = col;
      fgCtx.lineWidth = lw;
      fgCtx.lineCap = 'round';
      if (blur > 0) { fgCtx.shadowColor = col; fgCtx.shadowBlur = blur; }
      fgCtx.beginPath();
      fgCtx.moveTo(x1 + nx * shift, y1 + ny * shift);
      fgCtx.lineTo(x2 + nx * shift, y2 + ny * shift);
      fgCtx.stroke();
      fgCtx.restore();
    };

    drawStrip(0,   68, `rgba(128, 234, 255, ${(alpha * 0.20).toFixed(3)})`, 30);
    drawStrip(-26, 17, `rgba(98, 230, 255, ${(alpha * 0.60).toFixed(3)})`, 14);
    drawStrip(-11, 11, `rgba(182, 138, 255, ${(alpha * 0.60).toFixed(3)})`, 12);
    drawStrip(11,  11, `rgba(255, 128, 206, ${(alpha * 0.58).toFixed(3)})`, 12);
    drawStrip(24,  13, `rgba(255, 214, 106, ${(alpha * 0.52).toFixed(3)})`, 14);
    drawStrip(0,   5.2, `rgba(255, 255, 255, ${(alpha * 0.98).toFixed(3)})`, 18);

    for (const s of transShards) {
      const px = x1 + dx * s.tLine + nx * (s.offset * (0.4 + envelope * 0.85));
      const py = y1 + dy * s.tLine + ny * (s.offset * (0.4 + envelope * 0.85));
      drawDiamondShard(fgCtx, px, py, s.len * (0.7 + envelope * 0.55), s.wid * (0.7 + envelope * 0.42), lineAngle + s.rot + raw * s.spin, s.hue, alpha);
    }
    fgCtx.restore();
  }

  function tick(now) {
    if (finished) return;
    const elapsed = (now - phaseStart) * 0.001;

    fgCtx.clearRect(0, 0, w, h);

    if (phase === 'loading') {
      drawBgGeometry(now, 0.22);
    } else if (phase === 'logo_in') {
      const dur = 1.55;
      const t = Math.min(1, elapsed / dur);
      const e = easeOutQuint(t);

      const op = 0.05 + e * 0.95;
      const sc = 0.88 + e * 0.12;
      const blur = Math.max(0, (1 - e) * 12);
      const chromaShift = (1 - e) * 20;
      const chromaOp = Math.sin(t * Math.PI) * 0.65 * (1 - t * 0.45);

      logoStage.style.opacity = op.toFixed(3);
      logoStage.style.transform = `scale(${sc.toFixed(4)})`;
      logoStage.style.filter = blur > 0.15 ? `blur(${blur.toFixed(2)}px)` : 'none';

      chromaC.style.opacity = chromaOp.toFixed(3);
      chromaC.style.transform = `translate(${(-chromaShift).toFixed(2)}px, ${(-chromaShift * 0.35).toFixed(2)}px)`;
      chromaM.style.opacity = chromaOp.toFixed(3);
      chromaM.style.transform = `translate(${chromaShift.toFixed(2)}px, ${(chromaShift * 0.35).toFixed(2)}px)`;

      drawBgGeometry(now, 0.25 + e * 0.75);

      if (t > 0.35 && t < 0.92) {
        const fp = (t - 0.35) / 0.57;
        const fa = Math.sin(fp * Math.PI) * 0.42;
        fgCtx.save();
        fgCtx.globalCompositeOperation = 'screen';
        const gw = w * (0.25 + fp * 0.45);
        const g = fgCtx.createLinearGradient(w * 0.5 - gw * 0.5, h * 0.46, w * 0.5 + gw * 0.5, h * 0.46);
        g.addColorStop(0, 'rgba(120,234,255,0)');
        g.addColorStop(0.35, `rgba(120,234,255,${(fa * 0.55).toFixed(3)})`);
        g.addColorStop(0.5, `rgba(255,244,210,${fa.toFixed(3)})`);
        g.addColorStop(0.65, `rgba(255,190,110,${(fa * 0.55).toFixed(3)})`);
        g.addColorStop(1, 'rgba(230,150,255,0)');
        fgCtx.fillStyle = g;
        fgCtx.fillRect(w * 0.5 - gw * 0.5, h * 0.46 - 2, gw, 4);
        fgCtx.restore();
      }

      if (t >= 0.58) logoStage.classList.add('is-caption-on');
      if (t >= 1) {
        phase = 'logo_hold';
        phaseStart = now;
        logoStage.style.filter = 'none';
        chromaC.style.opacity = '0';
        chromaM.style.opacity = '0';
        logoStage.classList.add('is-sheen');
      }
    } else if (phase === 'logo_hold') {
      const dur = 1.15;
      const breathe = 1 + Math.sin(elapsed * 3.4) * 0.011;
      logoStage.style.opacity = '1';
      logoStage.style.transform = `scale(${breathe.toFixed(4)})`;

      drawBgGeometry(now, 1.0);

      const rect = logoImgEl.getBoundingClientRect();
      const lcx = rect.left + rect.width * 0.5;
      const lcy = rect.top + rect.height * 0.5;
      for (const gl of glints) {
        if (elapsed >= gl.start && elapsed <= gl.start + gl.dur) {
          const gp = (elapsed - gl.start) / gl.dur;
          const ga = Math.sin(gp * Math.PI);
          drawStarGlint(fgCtx, lcx + gl.rx * rect.width, lcy + gl.ry * rect.height, gl.size * (0.65 + ga * 0.55), gl.hue, ga);
        }
      }

      if (elapsed >= dur) {
        startTransitionToMenu();
      }
    } else if (phase === 'transition_to_menu') {
      // El propio frente diagonal de cristales barre limpiamente el velo + logo y abre el Menu Principal
      const dur = 0.88;
      const raw = Math.min(1, elapsed / dur);
      const eased = easeInOutCubic(raw);
      const u = eased * 2;

      drawBgGeometry(now, Math.max(0, 1 - raw * 1.1));
      veilEl.style.clipPath = buildDiagonalOpenClip(u);
      drawDiagonalPrismFront(u, raw);

      if (raw >= 1) {
        cleanup();
        return;
      }
    }

    rafId = requestAnimationFrame(tick);
  }

  function cleanup() {
    finished = true;
    phase = 'done';
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('keydown', onSkip);
    overlay.removeEventListener('pointerdown', onSkip);
    overlay.remove();
  }

  rafId = requestAnimationFrame(tick);

  preloadGameAssets((pct, label) => {
    if (loaderFill) loaderFill.style.width = `${pct}%`;
    if (loaderLabel) loaderLabel.textContent = label;
  }).then(() => {
    if (phase === 'loading') {
      phase = 'logo_in';
      phaseStart = performance.now();
    }
  });
}
