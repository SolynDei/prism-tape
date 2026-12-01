function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function buildDiagonalClipPolygon(u) {
  if (u <= 0.0001) return 'polygon(0% 0%, 0% 0%, 0% 0%)';
  if (u >= 1.9999) return 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
  if (u <= 1) {
    const p = (u * 100).toFixed(3);
    return `polygon(0% 0%, ${p}% 0%, 0% ${p}%)`;
  }
  const v = ((u - 1) * 100).toFixed(3);
  return `polygon(0% 0%, 100% 0%, 100% ${v}%, ${v}% 100%, 0% 100%)`;
}

export class SceneTransitionEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.rafId = null;
    this.activeState = null;
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    window.addEventListener('resize', () => this.resize());
    this.resize();
  }

  resize() {
    if (!this.canvas || !this.ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = Math.max(320, window.innerWidth);
    this.h = Math.max(240, window.innerHeight);
    this.canvas.width = Math.floor(this.w * dpr);
    this.canvas.height = Math.floor(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  cancelActive() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.activeState) {
      const { fromEl, toEl } = this.activeState;
      if (fromEl) {
        fromEl.classList.remove('scene-leaving', 'scene-entering', 'active');
        fromEl.style.clipPath = '';
      }
      if (toEl) {
        toEl.classList.remove('scene-leaving', 'scene-entering');
        toEl.style.clipPath = '';
        toEl.classList.add('active');
      }
      this.activeState = null;
    }
    if (this.ctx) this.ctx.clearRect(0, 0, this.w, this.h);
  }

  run(fromEl, toEl, { duration = 640, onBeforeReveal = null, onComplete = null } = {}) {
    this.cancelActive();

    if (!fromEl || !toEl || fromEl === toEl || !this.ctx) {
      document.querySelectorAll('.scene').forEach((s) => {
        s.classList.remove('active', 'scene-leaving', 'scene-entering');
        s.style.clipPath = '';
      });
      if (toEl) toEl.classList.add('active');
      if (onBeforeReveal) onBeforeReveal();
      if (onComplete) onComplete();
      return;
    }

    this.resize();
    document.querySelectorAll('.scene').forEach((s) => {
      if (s !== fromEl && s !== toEl) {
        s.classList.remove('active', 'scene-leaving', 'scene-entering');
        s.style.clipPath = '';
      }
    });

    fromEl.classList.remove('scene-entering');
    fromEl.classList.add('active', 'scene-leaving');
    toEl.classList.remove('scene-leaving');
    toEl.classList.add('active', 'scene-entering');
    toEl.style.clipPath = buildDiagonalClipPolygon(0);

    // Permite renderizar la nueva escena ya con dimensiones reales antes del primer frame
    if (onBeforeReveal) onBeforeReveal();

    // Fragmentos cristalinos distribuidos a lo largo del frente diagonal
    const shards = Array.from({ length: 18 }, (_, i) => ({
      tLine: (i + 0.5) / 18 + (Math.random() - 0.5) * 0.04,
      offset: (Math.random() - 0.5) * 44,
      len: 26 + Math.random() * 54,
      wid: 9 + Math.random() * 18,
      rot: (Math.random() - 0.5) * 0.55,
      spin: (Math.random() - 0.5) * 2.2,
      hue: (185 + i * 24) % 360,
    }));

    const startTs = performance.now();
    this.activeState = { fromEl, toEl, onComplete };

    const tick = (now) => {
      const raw = Math.min(1, (now - startTs) / duration);
      const eased = easeInOutCubic(raw);
      const u = eased * 2;

      toEl.style.clipPath = buildDiagonalClipPolygon(u);
      this._drawCrystalWavefront(u, raw, shards);

      if (raw < 1) {
        this.rafId = requestAnimationFrame(tick);
      } else {
        this.rafId = null;
        fromEl.classList.remove('active', 'scene-leaving');
        toEl.classList.remove('scene-entering');
        toEl.style.clipPath = '';
        this.ctx.clearRect(0, 0, this.w, this.h);
        this.activeState = null;
        if (onComplete) onComplete();
      }
    };

    this.rafId = requestAnimationFrame(tick);
  }

  _drawCrystalWavefront(u, raw, shards) {
    const ctx = this.ctx, w = this.w, h = this.h;
    ctx.clearRect(0, 0, w, h);

    // Extremos exactos de la recta diagonal x/W + y/H = u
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
    const len = Math.hypot(dx, dy);
    if (len < 6) return;

    // Normal apuntando de esquina superior izquierda -> inferior derecha
    const nx = h / Math.hypot(w, h);
    const ny = w / Math.hypot(w, h);
    const lineAngle = Math.atan2(dy, dx);
    const envelope = Math.sin(raw * Math.PI);
    const alpha = Math.min(1, 0.25 + envelope * 0.95);

    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // Banda de refraccion prismatica RGB desplazada a lo largo del filo
    const drawStrip = (shift, lw, col, blur = 0) => {
      ctx.save();
      ctx.strokeStyle = col;
      ctx.lineWidth = lw;
      ctx.lineCap = 'round';
      if (blur > 0) { ctx.shadowColor = col; ctx.shadowBlur = blur; }
      ctx.beginPath();
      ctx.moveTo(x1 + nx * shift, y1 + ny * shift);
      ctx.lineTo(x2 + nx * shift, y2 + ny * shift);
      ctx.stroke();
      ctx.restore();
    };

    // Halo vitreo ancho
    drawStrip(0,   58, `rgba(120, 226, 255, ${(alpha * 0.16).toFixed(3)})`, 26);
    drawStrip(-22, 16, `rgba(91, 226, 255, ${(alpha * 0.55).toFixed(3)})`, 14);
    drawStrip(-9,  10, `rgba(176, 132, 252, ${(alpha * 0.58).toFixed(3)})`, 12);
    drawStrip(9,   10, `rgba(255, 120, 200, ${(alpha * 0.58).toFixed(3)})`, 12);
    drawStrip(21,  12, `rgba(250, 212, 108, ${(alpha * 0.45).toFixed(3)})`, 12);
    // Filo central blanco de cristal cortado
    drawStrip(0,   4.5, `rgba(255, 255, 255, ${(alpha * 0.96).toFixed(3)})`, 14);

    // Fragmentos romboides de cristal refractando sobre el barrido
    for (const s of shards) {
      const px = x1 + dx * s.tLine + nx * (s.offset * (0.4 + envelope * 0.8));
      const py = y1 + dy * s.tLine + ny * (s.offset * (0.4 + envelope * 0.8));
      const a = lineAngle + s.rot + raw * s.spin;
      const sl = s.len * (0.65 + envelope * 0.55);
      const sw = s.wid * (0.65 + envelope * 0.45);

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(a);

      // Rombo principal de cristal
      ctx.beginPath();
      ctx.moveTo(0, -sl * 0.5);
      ctx.lineTo(sw * 0.52, -sl * 0.08);
      ctx.lineTo(0, sl * 0.5);
      ctx.lineTo(-sw * 0.52, sl * 0.08);
      ctx.closePath();

      const g = ctx.createLinearGradient(-sw * 0.5, -sl * 0.5, sw * 0.5, sl * 0.5);
      g.addColorStop(0, `hsla(${s.hue}, 100%, 84%, ${(alpha * 0.62).toFixed(3)})`);
      g.addColorStop(0.5, `rgba(255, 255, 255, ${(alpha * 0.52).toFixed(3)})`);
      g.addColorStop(1, `hsla(${(s.hue + 95) % 360}, 100%, 76%, ${(alpha * 0.55).toFixed(3)})`);
      ctx.fillStyle = g;
      ctx.fill();

      ctx.strokeStyle = `rgba(255, 255, 255, ${(alpha * 0.88).toFixed(3)})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Faceta interna
      ctx.beginPath();
      ctx.moveTo(0, -sl * 0.5);
      ctx.lineTo(0, sl * 0.5);
      ctx.strokeStyle = `hsla(${(s.hue + 45) % 360}, 100%, 88%, ${(alpha * 0.55).toFixed(3)})`;
      ctx.lineWidth = 0.9;
      ctx.stroke();

      ctx.restore();
    }

    ctx.restore();
  }
}