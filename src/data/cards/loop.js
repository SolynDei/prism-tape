export const LOOP_CARDS = [
  {
    id: 'static_charge', code: 'LOP-01', name: 'Static Charge', set: 'loop', type: 'FILTER', rarity: 1, tier: 1, cost: 2,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['CHARGE'],
    params: { charge: [6, 12, 24] },
    vfx: 'lightning_arc_up', sfx: 'electric_zap',
    filterBadge: (r) => `+${[6, 12, 24][r]} CHG`,
    desc: (r) => `Otorga <strong>+${[6, 12, 24][r]} CHARGE</strong> (+10% mult c/u a la siguiente carta SIGNAL).`,
    onFilter(ctx) {
      const c = ctx.def.params.charge[ctx.r];
      ctx.addCharge(c);
      return `+${c} CHARGE`;
    },
  },
  {
    id: 'capacitor_bank', code: 'LOP-02', name: 'Capacitor Bank', set: 'loop', type: 'FILTER', rarity: 2, tier: 2, cost: 3,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['CHARGE'],
    params: { charge: [14, 28, 56] },
    vfx: 'capacitor_discharge', sfx: 'capacitor_hum',
    filterBadge: (r) => `+${[14, 28, 56][r]} CHG`,
    desc: (r) => `Almacena <strong>+${[14, 28, 56][r]} CHARGE</strong> en el condensador de linea.`,
    onFilter(ctx) {
      const c = ctx.def.params.charge[ctx.r];
      ctx.addCharge(c);
      return `+${c} CHARGE`;
    },
  },
  {
    id: 'signal_bus', code: 'LOP-03', name: 'Signal Bus', set: 'loop', type: 'FILTER', rarity: 2, tier: 2, cost: 3,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['CHARGE'],
    params: { onFilterCharge: [4, 8, 16] },
    vfx: 'circuit_rail_grid', sfx: 'circuit_tick',
    skipOnFilterCharge: true,
    filterBadge: (r) => `+${[4, 8, 16][r]} BUS`,
    desc: (r) => `Cada vez que se activa una carta <strong>FILTER</strong> esta ronda, genera <strong>+${[4, 8, 16][r]} CHARGE</strong>.`,
    onFilter(ctx) {
      const c = ctx.def.params.onFilterCharge[ctx.r];
      ctx.state.onFilterCharge += c;
      return `Bus +${c} CHG`;
    },
  },
  {
    id: 'flash_discharge', code: 'LOP-06', name: 'Flash Discharge', set: 'loop', type: 'SIGNAL', rarity: 2, tier: 2, cost: 3,
    base: [50, 100, 200], hits: [1, 1, 1], tags: ['CHARGE'],
    params: { retainRatio: [0.35, 0.50, 0.65] },
    vfx: 'electric_star_lance', sfx: 'electric_snap',
    desc: (r) => `Al consumir <strong>CHARGE</strong>, conserva el <strong>${[35, 50, 65][r]}%</strong> para la siguiente senal.`,
    onBeforeFire(ctx) {
      ctx.shot.retainChargeRatio = Math.max(ctx.shot.retainChargeRatio, ctx.def.params.retainRatio[ctx.r]);
    },
  },
  {
    id: 'voltage_multiplier', code: 'LOP-05', name: 'Voltage Multiplier', set: 'loop', type: 'FILTER', rarity: 3, tier: 3, cost: 5,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['CHARGE'],
    params: { chargeStepBonus: [0.06, 0.12, 0.24] },
    vfx: 'tesla_double_helix', sfx: 'voltage_rise',
    filterBadge: (r) => `+${Math.round([0.06, 0.12, 0.24][r] * 100)}% CHG`,
    desc: (r) => `Cada carga de <strong>CHARGE</strong> vale <strong>+${[6, 12, 24][r]}%</strong> extra esta ronda (base 10%).`,
    onFilter(ctx) {
      ctx.state.chargeValue += ctx.def.params.chargeStepBonus[ctx.r];
      return `CHG ${Math.round(ctx.state.chargeValue * 100)}%`;
    },
  },
  {
    id: 'auto_rewind', code: 'LOP-04', name: 'Auto-Rewind', set: 'loop', type: 'FILTER', rarity: 4, tier: 4, cost: 6,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['RETRIGGER'],
    params: { extraTriggers: [1, 2, 3] },
    vfx: 'rewind_vortex_next', sfx: 'rewind_warp',
    filterBadge: (r) => `+${[1, 2, 3][r]} REW`,
    desc: (r) => `<strong>Re-dispara</strong> la cinta inmediatamente a su derecha <strong>+${[1, 2, 3][r]} veces</strong> (cascada hasta 99).`,
    onFilter(ctx) {
      const extra = ctx.def.params.extraTriggers[ctx.r];
      const nextSlot = ctx.getNextSlot();
      if (nextSlot !== -1) {
        ctx.addExtraTriggers(nextSlot, extra);
        return `Rewind -> 0${nextSlot + 1}`;
      }
      return 'Sin cinta sig.';
    },
  },
  {
    id: 'supernova_head', code: 'LOP-07', name: 'Supernova Head', set: 'loop', type: 'SIGNAL', rarity: 4, tier: 4, cost: 7,
    base: [110, 220, 440], hits: [2, 2, 2], tags: ['OUTRO', 'FINISHER'],
    vfx: 'supernova_implosion', sfx: 'supernova_boom',
    desc: () => `<strong>Duplica</strong> el multiplicador obtenido de <strong>CHARGE</strong>. <strong>[OUTRO]</strong>: +1 Pulso adicional.`,
    onBeforeFire(ctx) {
      ctx.shot.chargeMultFactor *= 2;
      if (ctx.isOutro) {
        ctx.shot.hits += 1;
        ctx.addNote('[OUTRO]');
      }
    },
  },
];
