import { getCardDef } from '../data/cards.js';

const SET_PALETTES = {
  general: { c1: '#93b4ff', c2: '#e2e8f0' },
  relay:   { c1: '#5be2ff', c2: '#ff7cc8' },
  gain:    { c1: '#45ebd0', c2: '#6eb2ff' },
  loop:    { c1: '#a77dff', c2: '#4ceeff' },
  sync:    { c1: '#ff9c52', c2: '#ff62b0' },
  scrap:   { c1: '#ff8e52', c2: '#4be2f2' },
  dub:     { c1: '#ffd269', c2: '#c484ff' },
};

// Fallback automatico de VFX por (set, type) para que cualquier carta nueva
// sin propiedad `vfx` explicita reciba efectos coherentes con su arquetipo.
export const SET_TYPE_VFX_FALLBACK = {
  general: { SIGNAL: 'pulse_beam',          FILTER: 'rail_light_sweep',   MOD: 'rail_light_sweep' },
  relay:   { SIGNAL: 'diamond_lance',       FILTER: 'rainbow_curtain',    MOD: 'relay_arc_and_beam' },
  gain:    { SIGNAL: 'eq_bars_sonic',       FILTER: 'rail_bus_surge',     MOD: 'double_chevron_pulse' },
  loop:    { SIGNAL: 'electric_star_lance', FILTER: 'lightning_arc_up',   MOD: 'capacitor_discharge' },
  sync:    { SIGNAL: 'chain_snap_dual',     FILTER: 'daisy_rail_nodes',   MOD: 'clock_ring_link' },
  scrap:   { SIGNAL: 'sawtooth_fire_spikes',FILTER: 'scanner_grid_sweep', MOD: 'tape_ribbon_whip' },
  dub:     { SIGNAL: 'echo_rings_strike',   FILTER: 'molten_gold_wash',   MOD: 'resonant_orb_shot' },
};

const TYPE_VFX_FALLBACK = {
  SIGNAL: 'pulse_beam',
  FILTER: 'rail_light_sweep',
  MOD: 'rail_light_sweep',
};

export function resolveCardVfxConfig({ cardId = null, cardDef = null, vfx = null, set = 'general', type = 'SIGNAL', kind = 'signal' } = {}) {
  if (kind === 'clone') return { style: 'mirror_ghost' };
  if (kind === 'rewind') return { style: 'rewind_back_arc' };

  const def = cardDef || (cardId ? getCardDef(cardId) : null);
  const effSet = def?.set || set || 'general';
  const effType = def?.type || type || (kind === 'filter' ? 'FILTER' : 'SIGNAL');
  const spec = vfx ?? def?.vfx ?? null;

  if (typeof spec === 'string' && spec.length > 0) return { style: spec };
  if (spec && typeof spec === 'object') {
    const fallbackStyle = SET_TYPE_VFX_FALLBACK[effSet]?.[effType] || TYPE_VFX_FALLBACK[effType] || 'pulse_beam';
    return {
      style: spec.preset || spec.style || fallbackStyle,
      c1: spec.c1 || null,
      c2: spec.c2 || null,
      dur: typeof spec.dur === 'number' ? spec.dur : null,
    };
  }
  const fallbackStyle = SET_TYPE_VFX_FALLBACK[effSet]?.[effType] || TYPE_VFX_FALLBACK[effType] || 'pulse_beam';
  return { style: fallbackStyle };
}

export class CardCombatFX {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.effects = [];
    this.active = false;
    this.rafId = null;
    this.lastTs = 0;
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const isMob = document.body?.classList?.contains('is-mobile-mode');
    const dpr = isMob ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    this.w = window.innerWidth; this.h = window.innerHeight;
    this.canvas.width = Math.floor(this.w * dpr); this.canvas.height = Math.floor(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  start() {
    this.resize();
    if (this.active) return;
    this.active = true; this.lastTs = performance.now();
    const tick = (ts) => {
      if (!this.active) return;
      const dt = Math.min(0.05, (ts - this.lastTs) * 0.001);
      this.lastTs = ts; this._render(dt);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop() {
    this.active = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.rafId = null; this.effects = [];
    if (this.ctx) this.ctx.clearRect(0, 0, this.w || 1, this.h || 1);
  }

  _centerOf(el) {
    if (!el) return { x: this.w * 0.5, y: this.h * 0.78 };
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.35 };
  }

  spawnCardFX({ cardId, cardDef = null, vfx = null, set, type = null, slot, kind, hits = 1, railEl, arenaEl, targetSlot = null, isReversed = false }) {
    if (!this.active) this.start();
    const basePal = SET_PALETTES[set] || SET_PALETTES.general;
    const src = this._centerOf(railEl?.children[slot]);
    let dst = { x: this.w * 0.55, y: this.h * 0.36 };
    if (arenaEl) { const ar = arenaEl.getBoundingClientRect(); dst = { x: ar.left + ar.width * 0.5, y: ar.top + ar.height * 0.5 }; }
    const railRect = railEl ? railEl.getBoundingClientRect() : { left: this.w * 0.15, right: this.w * 0.85, top: this.h * 0.72, height: 140 };
    const cfg = resolveCardVfxConfig({ cardId, cardDef, vfx, set, type, kind });
    const pal = { c1: cfg.c1 || basePal.c1, c2: cfg.c2 || basePal.c2 };

    const nextIdx = isReversed ? Math.max(0, slot - 1) : Math.min(5, slot + 1);
    const prevIdx = isReversed ? Math.min(5, slot + 1) : Math.max(0, slot - 1);
    const outroIdx = isReversed ? 0 : 5;
    this.effects.push({
      style: cfg.style, pal, src, dst,
      next: this._centerOf(railEl?.children[nextIdx]),
      prev: this._centerOf(railEl?.children[prevIdx]),
      outro: this._centerOf(railEl?.children[outroIdx]),
      customTgt: targetSlot !== null ? this._centerOf(railEl?.children[targetSlot]) : null,
      railRect, hits: Math.min(8, Math.max(1, hits)), t: 0, dur: cfg.dur || 0.98,
    });
  }

  _drawBeam(ctx, x1, y1, x2, y2, w, col, alpha) {
    ctx.save(); ctx.globalAlpha = Math.max(0, alpha); ctx.lineCap = 'round';
    ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
  }

  _drawArcJump(ctx, p1, p2, height, col1, col2, prog, alpha) {
    const cx = (p1.x + p2.x) * 0.5, cy = Math.min(p1.y, p2.y) - height;
    ctx.save(); ctx.globalAlpha = alpha;
    const g = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y); g.addColorStop(0, col1); g.addColorStop(1, col2);
    ctx.strokeStyle = g; ctx.shadowColor = col1; ctx.shadowBlur = 14; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.quadraticCurveTo(cx, cy, p2.x, p2.y); ctx.stroke();
    const t = Math.min(1, prog * 1.4), mt = 1 - t;
    ctx.fillStyle = '#ffffff'; ctx.beginPath();
    ctx.arc(mt * mt * p1.x + 2 * mt * t * cx + t * t * p2.x, mt * mt * p1.y + 2 * mt * t * cy + t * t * p2.y, 7, 0, Math.PI * 2);
    ctx.fill(); ctx.restore();
  }

  _drawLightning(ctx, x1, y1, x2, y2, segs, jitter, col, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(x1, y1);
    for (let i = 1; i < segs; i++) {
      const f = i / segs;
      ctx.lineTo(x1 + (x2 - x1) * f + (Math.random() - 0.5) * jitter, y1 + (y2 - y1) * f + (Math.random() - 0.5) * jitter);
    }
    ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
  }

  _drawStarburst(ctx, x, y, r, col, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 22;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 === 0 ? r : r * 0.22, a = (i * Math.PI) / 4;
      if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad); else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath(); ctx.fill(); ctx.restore();
  }

  _render(dt) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const e = this.effects[i];
      e.t += dt;
      const p = e.t / e.dur;
      if (p >= 1) { this.effects.splice(i, 1); continue; }
      const alpha = p < 0.2 ? p / 0.2 : Math.max(0, 1 - (p - 0.2) / 0.8);
      const travel = Math.min(1, p * 2.2);
      const mx = e.src.x + (e.dst.x - e.src.x) * travel, my = e.src.y + (e.dst.y - e.src.y) * travel;
      const { c1, c2 } = e.pal;

      switch (e.style) {
        case 'pulse_beam':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 5, c1, alpha);
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 2, '#ffffff', alpha); break;
        case 'frost_slash':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 4, c1, alpha * 0.7);
          if (p > 0.25) { ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = '#ffffff'; ctx.shadowColor = c1; ctx.shadowBlur = 16; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(e.dst.x - 58, e.dst.y + 42); ctx.lineTo(e.dst.x + 58, e.dst.y - 42); ctx.stroke(); ctx.restore(); } break;
        case 'coin_shower_beam':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 4, c1, alpha * 0.8);
          for (let k = 0; k < 5; k++) { ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = '#facc15'; ctx.fillStyle = 'rgba(250,204,21,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(e.src.x + (k - 2) * 18, e.src.y - p * 120 - (k % 2) * 20, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore(); } break;
        case 'star_crest_wave':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 6, '#facc15', alpha * 0.85);
          this._drawStarburst(ctx, mx, my, 28 * (1 - p * 0.3), '#facc15', alpha); break;
        case 'mirror_ghost':
          this._drawArcJump(ctx, e.prev, e.src, 52, '#5be2ff', '#ff7cc8', p, alpha); break;
        case 'rewind_back_arc':
          this._drawArcJump(ctx, e.src, e.customTgt || e.prev, 72, '#a77dff', '#4ceeff', p, alpha); break;
        case 'diamond_lance':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 7, c1, alpha * 0.65);
          this._drawBeam(ctx, e.src.x + 3, e.src.y, mx + 3, my, 2.5, c2, alpha);
          ctx.save(); ctx.globalAlpha = alpha; ctx.translate(mx, my); ctx.fillStyle = '#ffffff'; ctx.shadowColor = c1; ctx.shadowBlur = 16; ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(10, 0); ctx.lineTo(0, 14); ctx.lineTo(-10, 0); ctx.closePath(); ctx.fill(); ctx.restore(); break;
        case 'dual_refract_beams':
          for (const side of [-1, 1]) { ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = side < 0 ? c1 : c2; ctx.shadowColor = side < 0 ? c1 : c2; ctx.shadowBlur = 14; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.moveTo(e.src.x, e.src.y); ctx.quadraticCurveTo((e.src.x + e.dst.x) * 0.5 + side * 95, (e.src.y + e.dst.y) * 0.5, mx, my); ctx.stroke(); ctx.restore(); } break;
        case 'relay_arc_and_beam':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 4.5, c1, alpha * 0.8);
          this._drawArcJump(ctx, e.src, e.next, 52, c1, c2, p, alpha); break;
        case 'starburst_flare':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 8, '#ffffff', alpha);
          this._drawStarburst(ctx, e.dst.x, e.dst.y, 68 * Math.sin(Math.min(1, p * 1.4) * Math.PI), '#ffffff', alpha);
          this._drawStarburst(ctx, e.dst.x, e.dst.y, 44 * Math.sin(Math.min(1, p * 1.4) * Math.PI), c1, alpha); break;
        case 'rail_light_sweep': {
          const sx = e.railRect.left + (e.railRect.right - e.railRect.left) * p;
          ctx.save(); ctx.globalAlpha = alpha * 0.85;
          const g = ctx.createLinearGradient(sx - 60, 0, sx + 60, 0); g.addColorStop(0, 'transparent'); g.addColorStop(0.5, c1); g.addColorStop(1, 'transparent');
          ctx.fillStyle = g; ctx.fillRect(sx - 60, e.railRect.top - 10, 120, e.railRect.height + 20); ctx.restore(); break;
        }
        case 'rainbow_curtain': {
          const sx = e.railRect.left + (e.railRect.right - e.railRect.left) * p;
          ctx.save(); ctx.globalAlpha = alpha * 0.78;
          const g = ctx.createLinearGradient(sx - 90, 0, sx + 90, 0); g.addColorStop(0, 'transparent'); g.addColorStop(0.25, '#5be2ff'); g.addColorStop(0.5, '#c084fc'); g.addColorStop(0.75, '#ff7cc8'); g.addColorStop(1, 'transparent');
          ctx.fillStyle = g; ctx.fillRect(sx - 90, e.railRect.top - 30, 180, e.railRect.height + 40); ctx.restore(); break;
        }
        case 'overclock_arc_beam':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 6, c2, alpha * 0.85);
          this._drawArcJump(ctx, e.src, e.next, 70, c2, '#facc15', p, alpha); break;
        case 'cascade_orb_transfer':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 8, c1, alpha * 0.75);
          this._drawArcJump(ctx, e.src, e.next, 82, c1, c2, p, alpha);
          this._drawStarburst(ctx, e.next.x, e.next.y, 26 * (1 - p), c2, alpha); break;
        case 'converge_prism_pillar':
          this._drawBeam(ctx, e.src.x, e.src.y, e.dst.x, e.dst.y, 16 * alpha, c1, alpha * 0.6);
          this._drawBeam(ctx, e.src.x - 7, e.src.y, e.dst.x - 7, e.dst.y, 5, '#5be2ff', alpha);
          this._drawBeam(ctx, e.src.x + 7, e.src.y, e.dst.x + 7, e.dst.y, 5, '#ff7cc8', alpha);
          this._drawStarburst(ctx, e.dst.x, e.dst.y, 85 * (1 - p * 0.4), '#ffffff', alpha); break;
        case 'eq_bars_sonic':
          for (let b = -2; b <= 2; b++) this._drawBeam(ctx, e.src.x + b * 10, e.src.y + 10, e.src.x + b * 10, e.src.y - (26 + Math.abs(Math.sin(p * 12 + b)) * 38) * alpha, 4, c1, alpha);
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 6, c1, alpha * 0.8); break;
        case 'reticle_lock_strike':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 4, c1, alpha);
          ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = c1; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.arc(e.dst.x, e.dst.y, 54 * (1.2 - p * 0.5), 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(e.dst.x - 62, e.dst.y); ctx.lineTo(e.dst.x + 62, e.dst.y); ctx.moveTo(e.dst.x, e.dst.y - 62); ctx.lineTo(e.dst.x, e.dst.y + 62); ctx.stroke(); ctx.restore(); break;
        case 'rail_bus_surge':
          this._drawBeam(ctx, e.railRect.left, e.src.y, e.railRect.right, e.src.y, 8 * alpha, c1, alpha * 0.75);
          this._drawBeam(ctx, e.railRect.left, e.src.y, e.railRect.right, e.src.y, 2.5, '#ffffff', alpha); break;
        case 'sine_wave_ribbon':
          ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = c1; ctx.shadowColor = c1; ctx.shadowBlur = 14; ctx.lineWidth = 3.5; ctx.beginPath();
          for (let x = e.railRect.left; x <= e.railRect.right; x += 14) { const y = e.src.y - 26 + Math.sin(x * 0.045 - p * 14) * 20; if (x === e.railRect.left) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
          ctx.stroke(); ctx.restore(); break;
        case 'double_chevron_pulse':
          for (let k = 0; k < 2; k++) { const yy = e.src.y - (p * 110 + k * 28); ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = k === 0 ? c1 : c2; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(e.src.x - 28, yy + 16); ctx.lineTo(e.src.x, yy); ctx.lineTo(e.src.x + 28, yy + 16); ctx.stroke(); ctx.restore(); } break;
        case 'five_laser_tracks':
          for (let k = -2; k <= 2; k++) { const lp = Math.max(0, Math.min(1, p * 2.5 - (k + 2) * 0.12)); const sx = e.src.x + k * 14; this._drawBeam(ctx, sx, e.src.y, sx + (e.dst.x - sx) * lp, e.src.y + (e.dst.y - e.src.y) * lp, 3.2, k % 2 === 0 ? c1 : c2, alpha); } break;
        case 'radial_strobe_shards':
          for (let k = 0; k < Math.max(4, e.hits); k++) { const off = (k - (e.hits - 1) / 2) * 18; this._drawBeam(ctx, e.src.x + off * 0.4, e.src.y, mx + off * 0.25, my, 3, k % 2 === 0 ? c1 : '#ffffff', alpha); }
          this._drawStarburst(ctx, e.dst.x, e.dst.y, 52 * alpha, c1, alpha); break;
        case 'lightning_arc_up':
          this._drawLightning(ctx, e.src.x, e.src.y, e.src.x, e.src.y - 160, 7, 26, c1, alpha);
          this._drawLightning(ctx, e.src.x, e.src.y, e.next.x, e.next.y, 6, 18, c2, alpha * 0.85); break;
        case 'capacitor_discharge':
          this._drawBeam(ctx, e.src.x - 16, e.src.y - 34, e.src.x - 16, e.src.y + 10, 4, c2, alpha);
          this._drawBeam(ctx, e.src.x + 16, e.src.y - 34, e.src.x + 16, e.src.y + 10, 4, c2, alpha);
          this._drawLightning(ctx, e.src.x - 16, e.src.y - 12, e.src.x + 16, e.src.y - 12, 5, 16, c1, alpha);
          this._drawArcJump(ctx, e.src, e.next, 64, c1, c2, p, alpha); break;
        case 'circuit_rail_grid':
          this._drawLightning(ctx, e.railRect.left, e.src.y - 16, e.railRect.right, e.src.y - 16, 12, 14, c1, alpha); break;
        case 'rewind_vortex_next':
          this._drawArcJump(ctx, e.src, e.next, 76, c1, c2, p, alpha);
          ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = c2; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(e.next.x, e.next.y, 38 * (1 - p * 0.4), p * 8, p * 8 + Math.PI * 1.4); ctx.stroke(); ctx.restore(); break;
        case 'tesla_double_helix':
          for (const side of [-1, 1]) { ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = side < 0 ? c1 : c2; ctx.lineWidth = 3; ctx.beginPath(); for (let s = 0; s <= 12; s++) { const xx = e.src.x + Math.sin(s * 0.8 + p * 12) * 22 * side, yy = e.src.y - s * 13; if (s === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); } ctx.stroke(); ctx.restore(); } break;
        case 'electric_star_lance':
          this._drawLightning(ctx, e.src.x, e.src.y, mx, my, 9, 24, c1, alpha);
          this._drawLightning(ctx, e.src.x, e.src.y, mx, my, 9, 14, '#ffffff', alpha); break;
        case 'supernova_implosion':
          this._drawBeam(ctx, e.src.x, e.src.y, e.dst.x, e.dst.y, 14 * alpha, c1, alpha * 0.8);
          this._drawLightning(ctx, e.src.x, e.src.y, e.dst.x, e.dst.y, 10, 32, c2, alpha);
          this._drawStarburst(ctx, e.dst.x, e.dst.y, 92 * Math.sin(Math.min(1, p * 1.3) * Math.PI), c1, alpha);
          this._drawStarburst(ctx, e.dst.x, e.dst.y, 55 * Math.sin(Math.min(1, p * 1.3) * Math.PI), '#ffffff', alpha); break;
        case 'clock_ring_link':
          ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = c1; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(e.src.x, e.src.y, 32 + p * 22, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 5, c1, alpha);
          this._drawArcJump(ctx, e.src, e.next, 48, c1, c2, p, alpha); break;
        case 'chain_snap_dual':
          this._drawArcJump(ctx, e.prev, e.src, 36, c1, c2, p, alpha);
          this._drawBeam(ctx, e.src.x - 6, e.src.y, mx - 6, my, 3.5, c1, alpha);
          this._drawBeam(ctx, e.src.x + 6, e.src.y, mx + 6, my, 3.5, c2, alpha); break;
        case 'chain_bridge_outro':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 4.5, c1, alpha);
          this._drawArcJump(ctx, e.src, e.outro, 86, c1, c2, p, alpha); break;
        case 'energy_arch_strike':
          this._drawArcJump(ctx, e.prev, e.next, 58, c1, '#45ebd0', p, alpha);
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 5, c2, alpha); break;
        case 'daisy_rail_nodes':
          this._drawBeam(ctx, e.railRect.left, e.src.y, e.railRect.right, e.src.y, 4, c2, alpha);
          for (let k = 0; k < 6; k++) { ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = c1; ctx.beginPath(); ctx.arc(e.railRect.left + ((e.railRect.right - e.railRect.left) * (k + 0.5)) / 6, e.src.y, 7 * alpha, 0, Math.PI * 2); ctx.fill(); ctx.restore(); } break;
        case 'sync_converge_cannon':
          this._drawArcJump(ctx, { x: e.railRect.left + 40, y: e.src.y }, e.src, 74, c1, c2, p, alpha);
          this._drawBeam(ctx, e.src.x, e.src.y, e.dst.x, e.dst.y, 15 * alpha, c2, alpha * 0.85);
          this._drawBeam(ctx, e.src.x, e.src.y, e.dst.x, e.dst.y, 5, '#ffffff', alpha);
          this._drawStarburst(ctx, e.dst.x, e.dst.y, 76 * alpha, c1, alpha); break;
        case 'tape_ribbon_whip':
          ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = c1; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(e.src.x, e.src.y); ctx.bezierCurveTo(e.src.x - 80, e.src.y - 120, e.dst.x + 80, e.dst.y + 80, mx, my); ctx.stroke(); ctx.restore(); break;
        case 'chrome_crescent_cut':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 4, c2, alpha * 0.7);
          ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = '#ffffff'; ctx.shadowColor = c2; ctx.shadowBlur = 16; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(e.dst.x, e.dst.y, 52, -0.8 + p * 2, 1.2 + p * 2); ctx.stroke(); ctx.restore(); break;
        case 'scanner_grid_sweep':
          this._drawBeam(ctx, e.railRect.left, e.railRect.top + e.railRect.height * p, e.railRect.right, e.railRect.top + e.railRect.height * p, 3.5, c2, alpha); break;
        case 'sawtooth_fire_spikes':
          this._drawLightning(ctx, e.src.x - 10, e.src.y, mx, my, 8, 28, c1, alpha);
          this._drawLightning(ctx, e.src.x + 10, e.src.y, mx, my, 8, 22, c2, alpha); break;
        case 'pixel_cube_transmute':
          for (let k = 0; k < 6; k++) { ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = p < 0.5 ? c1 : '#45ebd0'; ctx.fillRect(e.src.x + (k - 2.5) * 18 - 5, e.src.y - p * 110 - (k % 3) * 18 - 5, 10, 10); ctx.restore(); } break;
        case 'infinity_loop_barrage':
          for (let k = 0; k < 3; k++) this._drawBeam(ctx, e.src.x + (k - 1) * 16, e.src.y, mx, my, 4 + k, k === 1 ? '#ffffff' : c1, alpha);
          this._drawStarburst(ctx, e.dst.x, e.dst.y, 64 * alpha, c2, alpha); break;
        case 'molten_gold_wash': {
          const sx = e.railRect.left + (e.railRect.right - e.railRect.left) * p;
          ctx.save(); ctx.globalAlpha = alpha * 0.75;
          const g = ctx.createLinearGradient(sx - 75, 0, sx + 75, 0); g.addColorStop(0, 'transparent'); g.addColorStop(0.5, c1); g.addColorStop(1, 'transparent');
          ctx.fillStyle = g; ctx.fillRect(sx - 75, e.railRect.top - 10, 150, e.railRect.height + 20); ctx.restore(); break;
        }
        case 'resonant_orb_shot':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 4, c1, alpha * 0.65);
          ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = c1; ctx.shadowColor = c2; ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(mx, my, 12, 0, Math.PI * 2); ctx.fill(); ctx.restore(); break;
        case 'splitting_squares':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 4, c1, alpha * 0.6);
          for (const s of [-1, 1]) { ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = s < 0 ? c1 : c2; ctx.lineWidth = 2.5; ctx.strokeRect(mx + s * p * 28 - 9, my - 9, 18, 18); ctx.restore(); } break;
        case 'echo_rings_strike':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 7, c1, alpha * 0.85);
          for (let r = 0; r < 2; r++) { ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = r === 0 ? c1 : c2; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(e.src.x, e.src.y, 20 + p * 90 + r * 24, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); } break;
        case 'twin_echo_waves':
          this._drawArcJump(ctx, e.prev, e.src, 44, c1, c2, p, alpha);
          this._drawBeam(ctx, e.src.x - 5, e.src.y, mx - 5, my, 4, c1, alpha);
          this._drawBeam(ctx, e.src.x + 5, e.src.y, mx + 5, my, 4, c2, alpha); break;
        case 'echo_vortex_pillar':
          this._drawArcJump(ctx, { x: e.railRect.left + 40, y: e.src.y }, e.src, 80, c1, c2, p, alpha);
          this._drawBeam(ctx, e.src.x, e.src.y, e.dst.x, e.dst.y, 16 * alpha, c1, alpha * 0.85);
          this._drawBeam(ctx, e.src.x, e.src.y, e.dst.x, e.dst.y, 6, c2, alpha);
          this._drawStarburst(ctx, e.dst.x, e.dst.y, 88 * alpha, c1, alpha); break;
        default:
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 5, c1, alpha);
      }
    }
  }
}