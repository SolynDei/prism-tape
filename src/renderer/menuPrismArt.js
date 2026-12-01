function vecSub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
function vecCross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function vecDot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function vecNorm(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }

function rot3(p, rx, ry, rz) {
  let [x, y, z] = p;
  let c = Math.cos(rx), s = Math.sin(rx);
  let y1 = y * c - z * s, z1 = y * s + z * c; y = y1; z = z1;
  c = Math.cos(ry); s = Math.sin(ry);
  let x1 = x * c + z * s; z1 = -x * s + z * c; x = x1; z = z1;
  c = Math.cos(rz); s = Math.sin(rz);
  x1 = x * c - y * s; y1 = x * s + y * c;
  return [x1, y1, z];
}

function makeShardMesh(sx = 0.42, sy = 1.15, sz = 0.34, skew = 0.08) {
  const verts = [
    [skew, sy, 0],
    [-skew * 0.7, -sy, 0],
    [sx, sy * 0.08, sz * 0.12],
    [-sx * 0.92, -sy * 0.06, -sz * 0.1],
    [sx * 0.14, sy * 0.04, sz],
    [-sx * 0.16, -sy * 0.05, -sz],
  ];
  const faces = [
    [0, 4, 2], [0, 2, 5], [0, 5, 3], [0, 3, 4],
    [1, 2, 4], [1, 5, 2], [1, 3, 5], [1, 4, 3],
  ];
  return { verts, faces };
}

const SHARD_LAYOUT = [
  // Cristales principales (cluster derecho asimetrico)
  { x: 0.705, y: 0.54, s: 122, sx: 0.38, sy: 1.32, sz: 0.32, tilt: -0.05, phase: 0.2, spd: 0.34, depth: 1.0 },
  { x: 0.895, y: 0.50, s: 118, sx: 0.34, sy: 1.38, sz: 0.28, tilt: 0.82,  phase: 1.4, spd: 0.28, depth: 0.95 },
  { x: 0.815, y: 0.39, s: 94,  sx: 0.42, sy: 1.24, sz: 0.34, tilt: 0.18,  phase: 2.3, spd: 0.38, depth: 0.85 },
  { x: 0.625, y: 0.61, s: 90,  sx: 0.44, sy: 1.15, sz: 0.32, tilt: -0.58, phase: 3.1, spd: 0.32, depth: 0.82 },
  // Cristales medianos satelites
  { x: 0.755, y: 0.29, s: 64,  sx: 0.38, sy: 1.22, sz: 0.30, tilt: 0.42,  phase: 0.9, spd: 0.46, depth: 0.72 },
  { x: 0.840, y: 0.08, s: 62,  sx: 0.36, sy: 1.26, sz: 0.30, tilt: -0.08, phase: 4.1, spd: 0.41, depth: 0.65 },
  { x: 0.715, y: 0.06, s: 44,  sx: 0.40, sy: 1.12, sz: 0.28, tilt: -0.22, phase: 5.0, spd: 0.50, depth: 0.55 },
  { x: 0.585, y: 0.75, s: 62,  sx: 0.34, sy: 1.25, sz: 0.28, tilt: -1.10, phase: 2.7, spd: 0.44, depth: 0.70 },
  { x: 0.845, y: 0.66, s: 56,  sx: 0.36, sy: 1.18, sz: 0.28, tilt: 0.95,  phase: 1.9, spd: 0.48, depth: 0.78 },
  { x: 0.915, y: 0.30, s: 44,  sx: 0.32, sy: 1.28, sz: 0.26, tilt: 0.48,  phase: 3.8, spd: 0.55, depth: 0.60 },
  { x: 0.780, y: 0.69, s: 42,  sx: 0.52, sy: 0.94, sz: 0.36, tilt: 0.25,  phase: 0.6, spd: 0.52, depth: 0.75 },
  // Esquirlas pequenas dispersas
  { x: 0.625, y: 0.36, s: 32,  sx: 0.36, sy: 1.15, sz: 0.26, tilt: -0.45, phase: 4.6, spd: 0.64, depth: 0.52 },
  { x: 0.630, y: 0.84, s: 38,  sx: 0.30, sy: 1.32, sz: 0.24, tilt: -1.35, phase: 1.2, spd: 0.58, depth: 0.62 },
  { x: 0.755, y: 0.59, s: 26,  sx: 0.42, sy: 1.05, sz: 0.28, tilt: 0.14,  phase: 2.9, spd: 0.72, depth: 0.66 },
  { x: 0.970, y: 0.58, s: 28,  sx: 0.38, sy: 1.10, sz: 0.26, tilt: 0.72,  phase: 5.5, spd: 0.66, depth: 0.54 },
  { x: 0.965, y: 0.29, s: 20,  sx: 0.45, sy: 1.00, sz: 0.28, tilt: 1.05,  phase: 0.4, spd: 0.78, depth: 0.46 },
  { x: 0.705, y: 0.76, s: 22,  sx: 0.42, sy: 1.02, sz: 0.28, tilt: -0.32, phase: 3.4, spd: 0.70, depth: 0.58 },
];

export class MenuPrismArt {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.active = false;
    this.rafId = null;
    this.lastTs = 0;
    this.time = 0;
    this.w = 1280;
    this.h = 720;
    this.mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    this.shards = SHARD_LAYOUT.map((cfg, i) => ({
      ...cfg,
      mesh: makeShardMesh(cfg.sx, cfg.sy, cfg.sz, (i % 2 === 0 ? 0.08 : -0.07)),
      spinX: (i % 2 === 0 ? 0.22 : -0.18) * cfg.spd,
      spinY: (i % 3 === 0 ? 0.65 : -0.52) * cfg.spd,
    }));

    this.motes = Array.from({ length: 34 }, (_, i) => ({
      x: 0.42 + ((i * 73) % 58) / 100,
      y: ((i * 41) % 96) / 100,
      r: 1 + (i % 3) * 0.7,
      phase: i * 0.7,
      spd: 0.4 + (i % 5) * 0.14,
    }));

    this._onResize = () => this.resize();
    this._onPointer = (e) => {
      this.mouse.tx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      this.mouse.ty = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };
    window.addEventListener('resize', this._onResize);
    window.addEventListener('pointermove', this._onPointer, { passive: true });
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

  start() {
    if (!this.canvas || !this.ctx) return;
    this.resize();
    if (this.active) return;
    this.active = true;
    this.lastTs = performance.now();
    const tick = (ts) => {
      if (!this.active) return;
      const dt = Math.min(0.05, (ts - this.lastTs) * 0.001);
      this.lastTs = ts;
      this.time += dt;
      this._render(dt);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop() {
    this.active = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.rafId = null;
  }

  _drawRainbowWave(ctx, pts, width, alpha, hueShift) {
    const bands = [
      { off: -width * 0.52, col: `hsla(${(198 + hueShift) % 360}, 100%, 66%, ${alpha * 0.55})`, lw: width * 0.55 },
      { off: -width * 0.16, col: `hsla(${(152 + hueShift) % 360}, 92%, 68%, ${alpha * 0.45})`,  lw: width * 0.48 },
      { off: width * 0.16,  col: `hsla(${(42 + hueShift) % 360}, 100%, 68%, ${alpha * 0.50})`,  lw: width * 0.48 },
      { off: width * 0.50,  col: `hsla(${(328 + hueShift) % 360}, 100%, 64%, ${alpha * 0.55})`, lw: width * 0.52 },
      { off: 0,             col: `rgba(255, 255, 255, ${alpha * 0.36})`, lw: width * 0.22 },
    ];

    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.lineCap = 'round';
    ctx.filter = 'blur(12px)';
    for (const b of bands) {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1] + b.off);
      ctx.bezierCurveTo(
        pts[1][0], pts[1][1] + b.off,
        pts[2][0], pts[2][1] + b.off,
        pts[3][0], pts[3][1] + b.off
      );
      ctx.strokeStyle = b.col;
      ctx.lineWidth = b.lw;
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawSubduedVHS(ctx, w, h, px, py) {
    const cx = w * 0.855 - px * 10;
    const cy = h * 0.835 - py * 8;
    const sc = Math.min(w, h) / 760;

    // Cintas magneticas sueltas serpenteando detras de los cristales
    ctx.save();
    ctx.strokeStyle = 'rgba(26, 30, 42, 0.92)';
    ctx.lineWidth = 7 * sc;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 115 * sc, cy - 34 * sc);
    ctx.bezierCurveTo(w * 0.54, h * 0.72, w * 0.42, h * 0.48, w * 0.54, h * 0.36);
    ctx.bezierCurveTo(w * 0.62, h * 0.28, w * 0.59, h * 0.54, w * 0.49, h * 0.51);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(130, 155, 195, 0.14)';
    ctx.lineWidth = 1.4 * sc;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx + 84 * sc, cy + 44 * sc);
    ctx.bezierCurveTo(cx + 145 * sc, cy + 88 * sc, cx + 195 * sc, cy + 12 * sc, w * 1.03, h * 0.78);
    ctx.strokeStyle = 'rgba(22, 26, 36, 0.9)';
    ctx.lineWidth = 6 * sc;
    ctx.stroke();
    ctx.restore();

    // Cuerpo del casete VHS oscuro e inclinado
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.48 + Math.sin(this.time * 0.55) * 0.02);
    ctx.scale(sc, sc);

    // Sombra suave
    ctx.fillStyle = 'rgba(0, 0, 0, 0.68)';
    ctx.beginPath();
    ctx.roundRect(-132, -62, 264, 134, 10);
    ctx.fill();

    // Carcasa obsidiana mate
    const bodyGrad = ctx.createLinearGradient(-128, -68, 128, 68);
    bodyGrad.addColorStop(0, '#191d27');
    bodyGrad.addColorStop(0.5, '#0c0f16');
    bodyGrad.addColorStop(1, '#141822');
    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = 'rgba(155, 175, 210, 0.22)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-128, -66, 256, 132, 9);
    ctx.fill();
    ctx.stroke();

    // Tapa superior VHS
    ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
    ctx.fillRect(-124, -62, 248, 22);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
    ctx.beginPath();
    ctx.moveTo(-124, -40); ctx.lineTo(124, -40);
    ctx.stroke();

    // Ventana central y carretes
    ctx.fillStyle = '#07090f';
    ctx.strokeStyle = 'rgba(150, 170, 205, 0.16)';
    ctx.beginPath();
    ctx.roundRect(-84, -22, 168, 66, 8);
    ctx.fill();
    ctx.stroke();

    const drawReel = (rx) => {
      ctx.save();
      ctx.translate(rx, 11);
      ctx.rotate(this.time * 0.45);
      ctx.beginPath();
      ctx.arc(0, 0, 25, 0, Math.PI * 2);
      ctx.fillStyle = '#111520';
      ctx.strokeStyle = 'rgba(175, 195, 225, 0.22)';
      ctx.lineWidth = 1.4;
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 11, 0, Math.PI * 2);
      ctx.fillStyle = '#252b3b';
      ctx.fill();
      ctx.strokeStyle = 'rgba(220, 232, 255, 0.28)';
      for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 11, Math.sin(a) * 11);
        ctx.lineTo(Math.cos(a) * 21, Math.sin(a) * 21);
        ctx.stroke();
      }
      ctx.restore();
    };
    drawReel(-44);
    drawReel(44);

    // Etiqueta oscura sutil en medio
    ctx.fillStyle = 'rgba(22, 27, 40, 0.9)';
    ctx.fillRect(-20, -14, 40, 50);
    ctx.strokeStyle = 'rgba(120, 225, 255, 0.14)';
    ctx.strokeRect(-20, -14, 40, 50);

    ctx.restore();
  }

  _drawStarGlint(ctx, x, y, r, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalCompositeOperation = 'screen';
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.15);
    g.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
    g.addColorStop(0.35, `rgba(175, 236, 255, ${alpha * 0.45})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.15, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.9})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-r, 0); ctx.lineTo(r, 0);
    ctx.moveTo(0, -r); ctx.lineTo(0, r);
    ctx.stroke();
    ctx.restore();
  }

  _drawShard3D(ctx, sh, w, h, px, py) {
    const scaleBase = Math.min(w, h) / 760;
    const floatY = Math.sin(this.time * 0.9 * sh.spd + sh.phase) * 7 * sh.depth;
    const floatX = Math.cos(this.time * 0.65 * sh.spd + sh.phase) * 4 * sh.depth;
    const cx = sh.x * w + floatX - px * 22 * sh.depth;
    const cy = sh.y * h + floatY - py * 14 * sh.depth;
    const sc = sh.s * scaleBase;

    const rx = Math.sin(this.time * 0.6 + sh.phase) * 0.24 + this.time * sh.spinX;
    const ry = this.time * sh.spinY + sh.phase;
    const rz = sh.tilt + Math.sin(this.time * 0.5 + sh.phase) * 0.04;

    const camZ = 5.5;
    const lightDir = vecNorm([0.55 + Math.cos(this.time * 0.5) * 0.35, -0.45, 0.85]);
    const viewDir = [0, 0, 1];

    const worldVerts = sh.mesh.verts.map((v) => rot3(v, rx, ry, rz));
    const proj = worldVerts.map((v) => {
      const p = camZ / (camZ - v[2]);
      return [cx + v[0] * sc * p, cy - v[1] * sc * p, v[2]];
    });

    const faces = sh.mesh.faces.map((f) => {
      const va = worldVerts[f[0]], vb = worldVerts[f[1]], vc = worldVerts[f[2]];
      const normal = vecNorm(vecCross(vecSub(vb, va), vecSub(vc, va)));
      return {
        pa: proj[f[0]], pb: proj[f[1]], pc: proj[f[2]],
        normal, avgZ: (va[2] + vb[2] + vc[2]) / 3,
      };
    });
    faces.sort((a, b) => a.avgZ - b.avgZ);

    let brightestPt = null;
    let brightestSpec = 0;

    for (const f of faces) {
      const ndv = Math.abs(vecDot(f.normal, viewDir));
      const ndl = Math.max(0, vecDot(f.normal, lightDir));
      const fresnel = Math.pow(1 - ndv, 1.85);
      const halfV = vecNorm([lightDir[0], lightDir[1], lightDir[2] + 1]);
      const spec = Math.pow(Math.max(0, Math.abs(vecDot(f.normal, halfV))), 12);
      const isFront = f.normal[2] >= 0;
      const hue = (f.normal[0] * 170 + f.normal[1] * 140 + this.time * 32 + sh.phase * 50 + 720) % 360;

      ctx.beginPath();
      ctx.moveTo(f.pa[0], f.pa[1]);
      ctx.lineTo(f.pb[0], f.pb[1]);
      ctx.lineTo(f.pc[0], f.pc[1]);
      ctx.closePath();

      // Cristal transparente oscuro con reflejos cromáticos y especulares nitidos
      const lit = Math.min(98, 22 + ndl * 34 + fresnel * 38 + spec * 46);
      const sat = Math.min(100, 18 + fresnel * 82 + (spec > 0.35 ? 25 : 0));
      const alpha = isFront ? (0.20 + fresnel * 0.44 + spec * 0.32) : 0.11;
      ctx.fillStyle = `hsla(${hue}, ${sat}%, ${lit}%, ${alpha.toFixed(3)})`;
      ctx.fill();

      // Borde refractado RGB ligero + filo blanco cristalino
      if (isFront) {
        ctx.strokeStyle = `hsla(${(hue + 28) % 360}, 100%, 82%, ${(0.34 + fresnel * 0.56).toFixed(3)})`;
        ctx.lineWidth = 1.0 + fresnel * 1.15;
        ctx.stroke();

        if (spec > brightestSpec) {
          brightestSpec = spec;
          brightestPt = f.pa;
        }
      } else {
        ctx.strokeStyle = 'rgba(210, 232, 255, 0.12)';
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }
    }

    if (brightestPt && brightestSpec > 0.42 && sh.s >= 54) {
      this._drawStarGlint(ctx, brightestPt[0], brightestPt[1], 10 + brightestSpec * 12, Math.min(0.92, brightestSpec));
    }
  }

  _render(dt) {
    const ctx = this.ctx, w = this.w, h = this.h;
    this.mouse.x += (this.mouse.tx - this.mouse.x) * Math.min(1, dt * 4.5);
    this.mouse.y += (this.mouse.ty - this.mouse.y) * Math.min(1, dt * 4.5);

    ctx.clearRect(0, 0, w, h);

    // Fondo negro profundo con ligera transparencia para dejar respirar el shader de causticas
    const bg = ctx.createRadialGradient(w * 0.76, h * 0.52, 20, w * 0.65, h * 0.5, Math.max(w, h) * 0.92);
    bg.addColorStop(0, 'rgba(6, 9, 16, 0.62)');
    bg.addColorStop(0.55, 'rgba(3, 4, 8, 0.88)');
    bg.addColorStop(1, 'rgba(2, 3, 6, 0.95)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const waveDrift = Math.sin(this.time * 0.55) * 24;
    const waveDrift2 = Math.cos(this.time * 0.42) * 18;

    // Ondas luminosas arcoiris detras del cluster derecho
    this._drawRainbowWave(ctx, [
      [w * 0.45, h * 0.76 + waveDrift],
      [w * 0.64, h * 0.60 - waveDrift2],
      [w * 0.80, h * 0.36 + waveDrift],
      [w * 1.04, h * 0.02],
    ], Math.min(w, h) * 0.075, 0.42, this.time * 12);

    this._drawRainbowWave(ctx, [
      [w * 0.49, h * 1.05],
      [w * 0.68, h * 0.82 + waveDrift2],
      [w * 0.86, h * 0.54 - waveDrift],
      [w * 1.06, h * 0.24],
    ], Math.min(w, h) * 0.068, 0.36, this.time * 10 + 90);

    // Arco espectral suave rodeando los botones inferiores izquierdos
    this._drawRainbowWave(ctx, [
      [-w * 0.04, h * 0.74 + waveDrift2 * 0.5],
      [w * 0.08, h * 0.93 - waveDrift * 0.35],
      [w * 0.24, h * 0.91 + waveDrift2 * 0.4],
      [w * 0.37, h * 0.68],
    ], Math.min(w, h) * 0.052, 0.34, this.time * 8 + 180);

    // Casete VHS tenue y cinta suelta detras de los cristales
    this._drawSubduedVHS(ctx, w, h, this.mouse.x, this.mouse.y);

    // Polvo prismatico flotante
    ctx.save();
    for (const m of this.motes) {
      const mx = m.x * w + Math.sin(this.time * m.spd + m.phase) * 10;
      const my = m.y * h + Math.cos(this.time * m.spd * 0.8 + m.phase) * 8;
      const a = 0.22 + 0.45 * (0.5 + 0.5 * Math.sin(this.time * 2.2 + m.phase));
      ctx.fillStyle = `rgba(225, 244, 255, ${a.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(mx, my, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Cristales romboides 3D fragmentados
    for (const sh of this.shards) {
      this._drawShard3D(ctx, sh, w, h, this.mouse.x, this.mouse.y);
    }
  }
}