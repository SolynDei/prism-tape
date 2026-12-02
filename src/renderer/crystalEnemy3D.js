function vecSub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
function vecCross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function vecDot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function vecNorm(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }

function rotPt(p, rx, ry, rz) {
  let [x, y, z] = p;
  let c = Math.cos(rx), s = Math.sin(rx);
  let y1 = y * c - z * s, z1 = y * s + z * c; y = y1; z = z1;
  c = Math.cos(ry); s = Math.sin(ry);
  let x1 = x * c + z * s; z1 = -x * s + z * c; x = x1; z = z1;
  c = Math.cos(rz); s = Math.sin(rz);
  x1 = x * c - y * s; y1 = x * s + y * c;
  return [x1, y1, z];
}

function makeIcosahedron(scale = 1) {
  const t = (1 + Math.sqrt(5)) / 2;
  const verts = [
    [-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1],
  ].map((v) => { const n = vecNorm(v); return [n[0] * scale, n[1] * scale, n[2] * scale]; });
  const faces = [
    [0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],
    [3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1],
  ];
  return { verts, faces };
}

function makeOctahedron(sx = 1, sy = 1.45, sz = 1, offset = [0, 0, 0]) {
  const [ox, oy, oz] = offset;
  const verts = [[ox,oy+sy,oz],[ox,oy-sy,oz],[ox+sx,oy,oz],[ox-sx,oy,oz],[ox,oy,oz+sz],[ox,oy,oz-sz]];
  const faces = [[0,4,2],[0,2,5],[0,5,3],[0,3,4],[1,2,4],[1,5,2],[1,3,5],[1,4,3]];
  return { verts, faces };
}

function makeHexPrism(rad = 0.85, height = 1.45, offset = [0, 0, 0]) {
  const [ox, oy, oz] = offset;
  const verts = [[ox, oy + height * 0.85, oz], [ox, oy - height * 0.85, oz]];
  for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; verts.push([ox + Math.cos(a) * rad, oy + height * 0.42, oz + Math.sin(a) * rad]); }
  for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; verts.push([ox + Math.cos(a) * rad, oy - height * 0.42, oz + Math.sin(a) * rad]); }
  const faces = [];
  for (let i = 0; i < 6; i++) {
    const n = (i + 1) % 6, t0 = 2 + i, t1 = 2 + n, b0 = 8 + i, b1 = 8 + n;
    faces.push([0, t1, t0], [1, b0, b1], [t0, t1, b1], [t0, b1, b0]);
  }
  return { verts, faces };
}

function makePrismRing(majorR = 1.15, minorR = 0.24, segs = 10, tubeSegs = 4) {
  const verts = [];
  const faces = [];
  for (let i = 0; i < segs; i++) {
    const u = (i * Math.PI * 2) / segs;
    const cu = Math.cos(u), su = Math.sin(u);
    for (let j = 0; j < tubeSegs; j++) {
      const v = (j * Math.PI * 2) / tubeSegs;
      const r = majorR + Math.cos(v) * minorR;
      verts.push([cu * r, Math.sin(v) * minorR, su * r]);
    }
  }
  for (let i = 0; i < segs; i++) {
    const ni = (i + 1) % segs;
    for (let j = 0; j < tubeSegs; j++) {
      const nj = (j + 1) % tubeSegs;
      const a = i * tubeSegs + j, b = ni * tubeSegs + j, c = ni * tubeSegs + nj, d = i * tubeSegs + nj;
      faces.push([a, b, c], [a, c, d]);
    }
  }
  return { verts, faces };
}

function makeHourglass(rad = 0.92, height = 1.65) {
  const verts = [[0, 0, 0], [0, height * 0.92, 0], [0, -height * 0.92, 0]];
  const sides = 6;
  for (let i = 0; i < sides; i++) {
    const a = (i * Math.PI * 2) / sides;
    verts.push([Math.cos(a) * rad, height * 0.62, Math.sin(a) * rad]);
  }
  for (let i = 0; i < sides; i++) {
    const a = (i * Math.PI * 2) / sides + Math.PI / sides;
    verts.push([Math.cos(a) * rad, -height * 0.62, Math.sin(a) * rad]);
  }
  const faces = [];
  for (let i = 0; i < sides; i++) {
    const n = (i + 1) % sides;
    const t0 = 3 + i, t1 = 3 + n, b0 = 3 + sides + i, b1 = 3 + sides + n;
    faces.push([1, t1, t0], [0, t0, t1], [2, b0, b1], [0, b1, b0]);
  }
  return { verts, faces };
}

function makeStarCrystal(innerR = 0.56, outerR = 1.38) {
  const base = makeOctahedron(innerR, innerR, innerR);
  const verts = [...base.verts];
  const faces = [];
  for (const f of base.faces) {
    const va = verts[f[0]], vb = verts[f[1]], vc = verts[f[2]];
    const cx = (va[0] + vb[0] + vc[0]) / 3, cy = (va[1] + vb[1] + vc[1]) / 3, cz = (va[2] + vb[2] + vc[2]) / 3;
    const n = vecNorm([cx, cy, cz]);
    const tipIdx = verts.length;
    verts.push([n[0] * outerR, n[1] * outerR, n[2] * outerR]);
    faces.push([f[0], f[1], tipIdx], [f[1], f[2], tipIdx], [f[2], f[0], tipIdx]);
  }
  return { verts, faces };
}

function makeFacetCube(s = 0.92) {
  const verts = [
    [-s,-s,-s],[s,-s,-s],[s,s,-s],[-s,s,-s],
    [-s,-s,s],[s,-s,s],[s,s,s],[-s,s,s],
  ];
  const faces = [
    [0,2,1],[0,3,2],[4,5,6],[4,6,7],
    [0,1,5],[0,5,4],[2,3,7],[2,7,6],
    [0,4,7],[0,7,3],[1,2,6],[1,6,5],
  ];
  return { verts, faces };
}

function buildEnemyParts(shape) {
  switch (shape) {
    case 'bipyramid':
      return [
        { mesh: makeOctahedron(0.88, 1.55, 0.88), orbit: null, spin: [0.22, 0.75, 0.1] },
        { mesh: makeOctahedron(0.32, 0.55, 0.32), orbit: { r: 1.55, spd: 1.1, phase: 0, tilt: 0.4 }, spin: [0.8, 1.2, 0.3] },
        { mesh: makeOctahedron(0.28, 0.48, 0.28), orbit: { r: 1.55, spd: 1.1, phase: Math.PI, tilt: 0.4 }, spin: [0.8, -1.2, 0.3] },
      ];
    case 'hex_prism':
      return [
        { mesh: makeHexPrism(0.85, 1.4), orbit: null, spin: [0.25, 0.65, 0.18] },
        { mesh: makeOctahedron(0.26, 0.42, 0.26), orbit: { r: 1.45, spd: -0.9, phase: 0.6, tilt: -0.35 }, spin: [1.1, 0.9, 0.2] },
      ];
    case 'twin_octa':
      return [
        { mesh: makeOctahedron(0.82, 1.15, 0.82, [0, 0.28, 0]), orbit: null, spin: [0.3, 0.8, 0.15] },
        { mesh: makeOctahedron(0.75, 0.95, 0.75, [0, -0.35, 0]), orbit: null, spin: [-0.25, -0.9, 0.2] },
      ];
    case 'torus_lens':
      return [
        { mesh: makePrismRing(1.18, 0.24, 12, 4), orbit: null, spin: [0.65, 0.55, 0.22] },
        { mesh: makeOctahedron(0.42, 0.62, 0.42), orbit: null, spin: [-0.4, -1.1, 0.3] },
      ];
    case 'star_crystal':
      return [
        { mesh: makeStarCrystal(0.55, 1.38), orbit: null, spin: [0.32, 0.72, 0.22] },
        { mesh: makeOctahedron(0.22, 0.4, 0.22), orbit: { r: 1.65, spd: 1.2, phase: 0.4, tilt: 0.5 }, spin: [1.1, 0.8, 0.4] },
        { mesh: makeOctahedron(0.22, 0.4, 0.22), orbit: { r: 1.65, spd: 1.2, phase: 3.54, tilt: -0.5 }, spin: [-1.1, 0.8, 0.4] },
      ];
    case 'boss_monolith':
      return [
        { mesh: makeHexPrism(0.72, 1.85), orbit: null, spin: [0.14, 0.55, 0.08] },
        { mesh: makeOctahedron(0.42, 1.15, 0.42), orbit: { r: 1.55, spd: 0.85, phase: 0, tilt: 0.25 }, spin: [0.3, 1.3, 0.2] },
        { mesh: makeOctahedron(0.42, 1.15, 0.42), orbit: { r: 1.55, spd: 0.85, phase: 2.09, tilt: 0.25 }, spin: [0.3, 1.3, 0.2] },
        { mesh: makeOctahedron(0.42, 1.15, 0.42), orbit: { r: 1.55, spd: 0.85, phase: 4.18, tilt: 0.25 }, spin: [0.3, 1.3, 0.2] },
        { mesh: makeIcosahedron(0.45), orbit: { r: 2.15, spd: -0.65, phase: 1.0, tilt: -0.5 }, spin: [0.9, 0.7, 0.4] },
      ];
    case 'boss_orbital':
      return [
        { mesh: makeIcosahedron(1.12), orbit: null, spin: [0.28, 0.68, 0.18] },
        ...Array.from({ length: 6 }, (_, i) => ({ mesh: makeOctahedron(0.24, 0.52, 0.24), orbit: { r: 1.88, spd: 1.05, phase: (i * Math.PI) / 3, tilt: 0.52 }, spin: [0.9, 1.4, 0.4] })),
        ...Array.from({ length: 4 }, (_, i) => ({ mesh: makeOctahedron(0.2, 0.38, 0.2), orbit: { r: 1.52, spd: -1.35, phase: (i * Math.PI) / 2, tilt: -0.65 }, spin: [-1.1, 0.8, 0.5] })),
      ];
    case 'boss_tesseract':
      return [
        { mesh: makeFacetCube(0.95), orbit: null, spin: [0.32, 0.58, 0.24] },
        { mesh: makeOctahedron(0.68, 1.08, 0.68), orbit: null, spin: [-0.45, -0.92, 0.18] },
        ...Array.from({ length: 4 }, (_, i) => ({ mesh: makeOctahedron(0.26, 0.48, 0.26), orbit: { r: 1.75, spd: 0.9, phase: (i * Math.PI) / 2, tilt: 0.4 }, spin: [0.8, 1.2, 0.3] })),
      ];
    case 'boss_hourglass':
      return [
        { mesh: makeHourglass(0.96, 1.72), orbit: null, spin: [0.16, 0.68, 0.08] },
        { mesh: makePrismRing(1.38, 0.16, 12, 4), orbit: null, spin: [0.55, -0.85, 0.35] },
        ...Array.from({ length: 4 }, (_, i) => ({ mesh: makeOctahedron(0.22, 0.45, 0.22), orbit: { r: 1.85, spd: -1.1, phase: (i * Math.PI) / 2, tilt: 0.3 }, spin: [0.9, 1.1, 0.4] })),
      ];
    case 'boss_crown':
      return [
        { mesh: makeHexPrism(0.68, 1.65), orbit: null, spin: [0.12, 0.58, 0.06] },
        { mesh: makePrismRing(1.32, 0.2, 12, 4), orbit: null, spin: [0.88, 0.42, 0.15] },
        ...Array.from({ length: 5 }, (_, i) => ({ mesh: makeOctahedron(0.24, 0.72, 0.24), orbit: { r: 1.72, spd: 0.78, phase: (i * Math.PI * 2) / 5, tilt: 0.22 }, spin: [0.3, 1.2, 0.2] })),
      ];
    case 'boss_nexus':
      return [
        { mesh: makeStarCrystal(0.62, 1.48), orbit: null, spin: [0.24, 0.74, 0.16] },
        { mesh: makePrismRing(1.52, 0.16, 12, 4), orbit: null, spin: [0.68, 0.45, 0.35] },
        { mesh: makePrismRing(1.52, 0.14, 12, 4), orbit: null, spin: [-0.48, -0.78, -0.25] },
      ];
    case 'boss_cathedral':
      return [
        { mesh: makeOctahedron(1.05, 1.65, 1.05), orbit: null, spin: [0.18, 0.6, 0.08] },
        { mesh: makeIcosahedron(0.68), orbit: null, spin: [-0.45, -0.85, 0.25] },
        ...Array.from({ length: 5 }, (_, i) => ({ mesh: makeHexPrism(0.26, 0.95), orbit: { r: 1.82, spd: 0.75, phase: (i * Math.PI * 2) / 5, tilt: 0.35 }, spin: [0.4, 1.1, 0.3] })),
      ];
    default:
      return [{ mesh: makeIcosahedron(1.18), orbit: null, spin: [0.3, 0.72, 0.15] }];
  }
}

export class CrystalEnemy3D {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.active = false;
    this.rafId = null;
    this.lastTs = 0;
    this.time = 0;
    this.baseTheme = 'white';
    this.isBoss = false;
    this.parts = [];
    this.damageRatio = 0;
    this.targetDamage = 0;
    this.hitFlash = 0;
    this.recoil = 0;
    this.shieldActive = false;
    this.shattered = false;
    this.shards = [];
    this.rings = [];
    this.sparks = [];
    this.w = 320;
    this.h = 200;
    this.dpr = 1;
    window.addEventListener('resize', () => this.resize());
    if (typeof ResizeObserver !== 'undefined' && this.canvas.parentElement) {
      this._ro = new ResizeObserver(() => this.resize());
      this._ro.observe(this.canvas.parentElement);
    }
  }

  resize() {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    const cw = Math.max(1, Math.round(rect.width));
    const ch = Math.max(1, Math.round(rect.height));
    const isMob = document.body?.classList?.contains('is-mobile-mode');
    const dpr = isMob ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    if (this.w === cw && this.h === ch && this.dpr === dpr && this.canvas.width === Math.round(cw * dpr) && this.canvas.height === Math.round(ch * dpr)) {
      return;
    }
    this.w = cw;
    this.h = ch;
    this.dpr = dpr;
    this.canvas.width = Math.round(cw * dpr);
    this.canvas.height = Math.round(ch * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  spawn(encounter) {
    this.baseTheme = encounter?.baseTheme || 'white';
    this.isBoss = !!encounter?.isBoss;
    this.shieldActive = encounter?.id === 'hit_shield';
    this.parts = buildEnemyParts(encounter?.shape || 'icosahedron');
    this.damageRatio = 0; this.targetDamage = 0; this.hitFlash = 0; this.recoil = 0;
    this.shattered = false; this.shards = []; this.rings = []; this.sparks = [];
    this.resize();
    this.start();
  }

  setDamageRatio(ratio) { this.targetDamage = Math.max(0, Math.min(1.2, ratio)); }

  breakShield() {
    this.shieldActive = false;
    this.rings.push({ r: 42, maxR: 220, alpha: 1, hue: 195, width: 4 });
    this.hitFlash = 1.0;
  }

  _getLayout() {
    const isCombat = !!this.canvas.closest?.('.is-combat-mode');
    const topPad = isCombat ? Math.min(82, this.h * 0.28) : Math.min(24, this.h * 0.16);
    const availH = Math.max(48, this.h - topPad);
    const cx = this.w * 0.5;
    const cy = topPad + availH * 0.52;
    const baseDim = Math.min(this.w, availH);
    const scale = baseDim * (this.isBoss ? 0.245 : 0.275);
    return { cx, cy, scale };
  }

  hit(intensity = 0.6, setKey = 'relay') {
    if (this.shattered) return;
    this.hitFlash = Math.min(1.2, this.hitFlash + 0.55 + intensity * 0.45);
    this.recoil = Math.min(26, this.recoil + 7 + intensity * 12);
    const setHue = { relay: 195, gain: 165, loop: 270, sync: 330, scrap: 28, dub: 46, general: 215 }[setKey] || 195;
    this.rings.push({ r: 22, maxR: 130 + intensity * 85, alpha: 0.9, hue: setHue, width: 2.2 + intensity * 1.5 });
    const { cx, cy } = this._getLayout();
    const count = Math.floor(7 + intensity * 11);
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2, spd = 90 + Math.random() * 240;
      this.sparks.push({ x: cx + (Math.random() - 0.5) * 40, y: cy + (Math.random() - 0.5) * 40, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 35, size: 3 + Math.random() * 5, hue: (setHue + (Math.random() - 0.5) * 90 + 360) % 360, life: 1.0 });
    }
  }

  shatter() {
    if (this.shattered) return;
    this.shattered = true;
    this.hitFlash = 1.4;
    const { cx, cy, scale } = this._getLayout();
    this.rings.push({ r: 16, maxR: Math.max(this.w, this.h) * 0.55, alpha: 1, hue: 195, width: 5 });
    this.rings.push({ r: 8, maxR: Math.max(this.w, this.h) * 0.42, alpha: 0.95, hue: 315, width: 3.5 });

    this.shards = [];
    for (const part of this.parts) {
      const wv = this._transformPartVerts(part, this.time);
      for (const face of part.mesh.faces) {
        const a = wv[face[0]], b = wv[face[1]], c = wv[face[2]];
        const center = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (a[2] + b[2] + c[2]) / 3];
        const local = [vecSub(a, center), vecSub(b, center), vecSub(c, center)];
        const dir = vecNorm([center[0] + (Math.random() - 0.5) * 0.5, center[1] + (Math.random() - 0.5) * 0.5, center[2] + 0.3]);
        const spd = 160 + Math.random() * 340;
        this.shards.push({
          x: cx + center[0] * scale, y: cy - center[1] * scale, vx: dir[0] * spd, vy: -dir[1] * spd - 65,
          local, scale: scale * (0.85 + Math.random() * 0.3),
          rx: Math.random() * 6, ry: Math.random() * 6, rz: Math.random() * 6,
          vrx: (Math.random() - 0.5) * 9, vry: (Math.random() - 0.5) * 9, vrz: (Math.random() - 0.5) * 9,
          hue: Math.random() * 360, life: 1.0,
        });
      }
    }
  }

  start() {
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

  stop() { this.active = false; if (this.rafId) cancelAnimationFrame(this.rafId); this.rafId = null; }

  _transformPartVerts(part, t) {
    let ox = 0, oy = 0, oz = 0;
    if (part.orbit) {
      const ang = t * part.orbit.spd + part.orbit.phase;
      ox = Math.cos(ang) * part.orbit.r;
      oz = Math.sin(ang) * part.orbit.r;
      oy = Math.sin(ang * 1.2) * part.orbit.r * part.orbit.tilt;
    }
    const rx = t * part.spin[0], ry = t * part.spin[1], rz = t * part.spin[2];
    const floatY = Math.sin(t * 1.7) * 0.08;
    return part.mesh.verts.map((v) => { const rv = rotPt(v, rx, ry, rz); return [rv[0] + ox, rv[1] + oy + floatY, rv[2] + oz]; });
  }

  _render(dt) {
    this.resize();
    const ctx = this.ctx, w = this.w, h = this.h;
    ctx.clearRect(0, 0, w, h);

    this.damageRatio += (this.targetDamage - this.damageRatio) * Math.min(1, dt * 6);
    this.hitFlash = Math.max(0, this.hitFlash - dt * 2.8);
    this.recoil *= Math.pow(0.02, dt);

    const layout = this._getLayout();
    const cx = layout.cx + (Math.random() - 0.5) * this.recoil * 0.45;
    const cy = layout.cy + (Math.random() - 0.5) * this.recoil * 0.35;
    const scale = layout.scale;

    const auraHue = (this.time * 36 + this.damageRatio * 120) % 360;
    const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, scale * 2.25);
    grad.addColorStop(0, this.baseTheme === 'white'
      ? `hsla(${auraHue}, 90%, 88%, ${0.24 + this.hitFlash * 0.32})`
      : `hsla(${auraHue}, 95%, 64%, ${0.22 + this.hitFlash * 0.35})`);
    grad.addColorStop(0.55, `hsla(${(auraHue + 90) % 360}, 90%, 62%, 0.09)`);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    for (let i = this.rings.length - 1; i >= 0; i--) {
      const rg = this.rings[i];
      rg.r += (rg.maxR - rg.r) * Math.min(1, dt * 6.5);
      rg.alpha -= dt * 1.45;
      if (rg.alpha <= 0) { this.rings.splice(i, 1); continue; }
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, rg.r, 0, Math.PI * 2);
      ctx.strokeStyle = `hsla(${rg.hue}, 100%, 74%, ${rg.alpha})`; ctx.lineWidth = rg.width; ctx.stroke(); ctx.restore();
    }

    if (!this.shattered) {
      if (this.isBoss) {
        ctx.save(); ctx.translate(cx, cy);
        for (let r = 0; r < 2; r++) {
          ctx.save(); ctx.rotate(this.time * (r === 0 ? 0.35 : -0.5) + r * 1.1); ctx.scale(1, 0.36 + r * 0.12);
          ctx.beginPath(); ctx.arc(0, 0, scale * (1.85 + r * 0.32), 0, Math.PI * 2);
          ctx.strokeStyle = `hsla(${(this.time * 55 + r * 140) % 360}, 95%, 75%, 0.38)`; ctx.lineWidth = 1.6; ctx.setLineDash([12, 8]); ctx.stroke(); ctx.restore();
        }
        ctx.restore();
      }

      if (this.shieldActive) {
        ctx.save(); ctx.translate(cx, cy); ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = (k * Math.PI) / 3 + this.time * 0.25;
          const sx = Math.cos(a) * scale * 1.65, sy = Math.sin(a) * scale * 1.65;
          if (k === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
        }
        ctx.closePath(); ctx.strokeStyle = 'rgba(112,232,255,0.72)'; ctx.fillStyle = 'rgba(112,232,255,0.08)'; ctx.lineWidth = 2.2; ctx.fill(); ctx.stroke(); ctx.restore();
      }

      const lightDir = vecNorm([Math.cos(this.time * 0.9) * 0.9, 0.55 + Math.sin(this.time * 0.6) * 0.35, 0.85]);
      const viewDir = [0, 0, 1], camZ = 5.4;
      const drawFaces = [];
      let fId = 0;

      for (const part of this.parts) {
        const wv = this._transformPartVerts(part, this.time);
        const proj = wv.map((v) => { const p = camZ / (camZ - v[2]); return [cx + v[0] * scale * p, cy - v[1] * scale * p, v[2]]; });
        for (const f of part.mesh.faces) {
          const va = wv[f[0]], vb = wv[f[1]], vc = wv[f[2]];
          const normal = vecNorm(vecCross(vecSub(vb, va), vecSub(vc, va)));
          drawFaces.push({ pa: proj[f[0]], pb: proj[f[1]], pc: proj[f[2]], normal, avgZ: (va[2] + vb[2] + vc[2]) / 3, faceId: fId++ });
        }
      }

      drawFaces.sort((a, b) => a.avgZ - b.avgZ);

      for (const f of drawFaces) {
        const ndv = Math.abs(vecDot(f.normal, viewDir));
        const ndl = Math.max(0, vecDot(f.normal, lightDir));
        const fresnel = Math.pow(1 - ndv, 2.0);
        const halfV = vecNorm([lightDir[0], lightDir[1], lightDir[2] + 1]);
        const spec = Math.pow(Math.max(0, Math.abs(vecDot(f.normal, halfV))), 14);
        const hue = (f.normal[0] * 140 + f.normal[1] * 110 + this.time * 48 + this.damageRatio * 70 + 720) % 360;
        const isFront = f.normal[2] >= 0;

        let fillStyle;
        if (this.baseTheme === 'white') {
          const lit = Math.min(98, 72 + ndl * 20 + spec * 24 + this.hitFlash * 25);
          const alpha = isFront ? (0.34 + fresnel * 0.42 + spec * 0.22) : 0.14;
          fillStyle = `hsla(${hue}, ${45 + fresnel * 55}%, ${lit}%, ${alpha.toFixed(3)})`;
        } else {
          const lit = Math.min(92, 9 + ndl * 18 + fresnel * 44 + spec * 55 + this.hitFlash * 38);
          const sat = 30 + fresnel * 70 + ndl * 25;
          const alpha = isFront ? (0.52 + fresnel * 0.36) : 0.22;
          fillStyle = `hsla(${hue}, ${sat}%, ${lit}%, ${alpha.toFixed(3)})`;
        }

        ctx.beginPath(); ctx.moveTo(f.pa[0], f.pa[1]); ctx.lineTo(f.pb[0], f.pb[1]); ctx.lineTo(f.pc[0], f.pc[1]); ctx.closePath();
        ctx.fillStyle = fillStyle; ctx.fill();

        const edgeAlpha = isFront ? (0.35 + fresnel * 0.58 + this.hitFlash * 0.35) : 0.12;
        ctx.strokeStyle = `hsla(${(hue + 35) % 360}, 100%, ${this.baseTheme === 'white' ? 84 : 74}%, ${edgeAlpha.toFixed(3)})`;
        ctx.lineWidth = isFront ? (1.1 + fresnel * 1.4) : 0.7;
        ctx.stroke();

        if (isFront && this.damageRatio > 0.15) {
          const crackThresh = ((f.faceId * 37) % 100) / 100;
          if (crackThresh < this.damageRatio * 1.05) {
            const mx = (f.pa[0] + f.pb[0] + f.pc[0]) / 3, my = (f.pa[1] + f.pb[1] + f.pc[1]) / 3;
            const e1x = (f.pa[0] + f.pb[0]) * 0.5, e1y = (f.pa[1] + f.pb[1]) * 0.5;
            const e2x = (f.pb[0] + f.pc[0]) * 0.5, e2y = (f.pb[1] + f.pc[1]) * 0.5;
            ctx.beginPath(); ctx.moveTo(e1x, e1y); ctx.lineTo(mx + (f.pa[0] - mx) * 0.18, my + (f.pa[1] - my) * 0.18); ctx.lineTo(mx, my);
            if (this.damageRatio > 0.52) ctx.lineTo(e2x, e2y);
            ctx.strokeStyle = `hsla(${(hue + 180) % 360}, 100%, 90%, ${(0.5 + this.damageRatio * 0.5).toFixed(2)})`;
            ctx.lineWidth = 1.2 + this.damageRatio * 1.1; ctx.stroke();
          }
        }
      }
    }

    for (let i = this.shards.length - 1; i >= 0; i--) {
      const sh = this.shards[i];
      sh.x += sh.vx * dt; sh.y += sh.vy * dt; sh.vy += 320 * dt;
      sh.rx += sh.vrx * dt; sh.ry += sh.vry * dt; sh.rz += sh.vrz * dt;
      sh.life -= dt * 0.85;
      if (sh.life <= 0) { this.shards.splice(i, 1); continue; }
      const pts = sh.local.map((p) => { const r = rotPt(p, sh.rx, sh.ry, sh.rz); return [sh.x + r[0] * sh.scale, sh.y - r[1] * sh.scale]; });
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[1][0], pts[1][1]); ctx.lineTo(pts[2][0], pts[2][1]); ctx.closePath();
      const lit = this.baseTheme === 'white' ? 84 : 58;
      ctx.fillStyle = `hsla(${(sh.hue + this.time * 120) % 360}, 95%, ${lit}%, ${(sh.life * 0.78).toFixed(2)})`;
      ctx.strokeStyle = `hsla(${(sh.hue + 60) % 360}, 100%, 88%, ${sh.life.toFixed(2)})`;
      ctx.lineWidth = 1.3; ctx.fill(); ctx.stroke();
    }

    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const sp = this.sparks[i];
      sp.x += sp.vx * dt; sp.y += sp.vy * dt; sp.vy += 260 * dt; sp.life -= dt * 1.9;
      if (sp.life <= 0) { this.sparks.splice(i, 1); continue; }
      ctx.save(); ctx.translate(sp.x, sp.y); ctx.rotate(sp.life * 4);
      ctx.fillStyle = `hsla(${sp.hue}, 100%, 82%, ${sp.life.toFixed(2)})`;
      ctx.beginPath(); ctx.moveTo(0, -sp.size); ctx.lineTo(sp.size * 0.6, 0); ctx.lineTo(0, sp.size); ctx.lineTo(-sp.size * 0.6, 0); ctx.closePath(); ctx.fill(); ctx.restore();
    }
  }
}