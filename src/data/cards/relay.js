export const RELAY_CARDS = [
  {
    id: 'crystal_pulse', code: 'RLY-01', name: 'Crystal Pulse', set: 'relay', type: 'SIGNAL', rarity: 1, tier: 1, cost: 2,
    base: [38, 76, 152], hits: [1, 1, 1], tags: ['RELAY'],
    params: { relayBonus: 0.25 },
    vfx: 'diamond_lance', sfx: 'crystal_chime',
    desc: () => `Pulso prismatico estable. Amplifica en <strong>+25%</strong> cualquier dano plano transferido hacia ella.`,
    onReceiveRelayFlat(flat, ctx) {
      return Math.floor(flat * (1 + ctx.def.params.relayBonus));
    },
  },
  {
    id: 'refraction_burst', code: 'RLY-02', name: 'Refraction Burst', set: 'relay', type: 'SIGNAL', rarity: 1, tier: 1, cost: 2,
    base: [16, 32, 64], hits: [2, 2, 2], tags: ['OUTRO'],
    params: { outroFlat: [28, 56, 112] },
    vfx: 'dual_refract_beams', sfx: 'laser_beam',
    desc: (r) => `Dispara 2 pulsos. <strong>[OUTRO]</strong>: +<strong>${[28, 56, 112][r]}</strong> Lumens planos por pulso.`,
    onBeforeFire(ctx) {
      if (ctx.isOutro) {
        ctx.shot.flat += ctx.def.params.outroFlat[ctx.r];
        ctx.addNote('[OUTRO]');
      }
    },
  },
  {
    id: 'lead_in_beam', code: 'RLY-03', name: 'Lead-In Beam', set: 'relay', type: 'SIGNAL', rarity: 1, tier: 1, cost: 2,
    base: [34, 68, 136], hits: [1, 1, 1], tags: ['RELAY'],
    params: { nextFlat: [34, 68, 136] },
    vfx: 'relay_arc_and_beam', sfx: 'laser_beam',
    desc: (r) => `Transfiere <strong>+${[34, 68, 136][r]}</strong> Lumens planos a la siguiente carta <strong>SIGNAL</strong>.`,
    onAfterFire(ctx) {
      ctx.state.nextSignalFlat += ctx.def.params.nextFlat[ctx.r];
    },
  },
  {
    id: 'white_flare', code: 'RLY-04', name: 'White Flare', set: 'relay', type: 'SIGNAL', rarity: 2, tier: 2, cost: 3,
    base: [52, 74, 110], hits: [1, 1, 1], tags: ['RELAY'],
    params: { selfMult: [1.0, 2.0, 3.0] },
    vfx: 'starburst_flare', sfx: 'flare_bloom',
    desc: (r) => `Antes de emitir, multiplica su propio output en <strong>+${[100, 200, 300][r]}%</strong>.`,
    onBeforeFire(ctx) {
      ctx.shot.mult += ctx.def.params.selfMult[ctx.r];
      ctx.addNote('Flare');
    },
  },
  {
    id: 'lumen_bias', code: 'RLY-05', name: 'Lumen Bias', set: 'relay', type: 'FILTER', rarity: 2, tier: 2, cost: 3,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['BUFF'],
    params: { globalFlat: [40, 80, 160] },
    vfx: 'rail_light_sweep', sfx: 'prism_sweep',
    filterBadge: (r) => `+${[40, 80, 160][r]} LM`,
    desc: (r) => `Otorga <strong>+${[40, 80, 160][r]}</strong> Lumens planos a todas las cartas <strong>SIGNAL</strong> esta ronda.`,
    onFilter(ctx) {
      const v = ctx.def.params.globalFlat[ctx.r];
      ctx.state.globalFlat += v;
      return `+${v} planos`;
    },
  },
  {
    id: 'spectral_wash', code: 'RLY-06', name: 'Spectral Wash', set: 'relay', type: 'FILTER', rarity: 3, tier: 3, cost: 4,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['INTRO', 'BUFF'],
    params: { globalMult: [0.6, 1.2, 2.4], introMult: [0.85, 1.7, 3.4] },
    vfx: 'rainbow_curtain', sfx: 'prism_wash',
    filterBadge: (r, isIntro) => `+${Math.round((isIntro ? [0.85, 1.7, 3.4][r] : [0.6, 1.2, 2.4][r]) * 100)}%`,
    desc: (r) => `<strong>+${[60, 120, 240][r]}%</strong> mult global a <strong>SIGNAL</strong>. <strong>[INTRO]</strong>: sube a <strong>+${[85, 170, 340][r]}%</strong>.`,
    onFilter(ctx) {
      const v = ctx.isIntro ? ctx.def.params.introMult[ctx.r] : ctx.def.params.globalMult[ctx.r];
      ctx.state.globalMult += v;
      return `+${Math.round(v * 100)}% mult`;
    },
  },
  {
    id: 'overclock_relay', code: 'RLY-07', name: 'Overclock Relay', set: 'relay', type: 'SIGNAL', rarity: 3, tier: 3, cost: 5,
    base: [85, 170, 340], hits: [1, 1, 1], tags: ['RELAY'],
    params: { nextMult: [0.85, 1.7, 3.4] },
    vfx: 'overclock_arc_beam', sfx: 'relay_surge',
    desc: (r) => `Otorga <strong>+${[85, 170, 340][r]}%</strong> multiplicador a la siguiente carta <strong>SIGNAL</strong>.`,
    onAfterFire(ctx) {
      ctx.state.nextSignalMult += ctx.def.params.nextMult[ctx.r];
    },
  },
  {
    id: 'optical_cascade', code: 'RLY-08', name: 'Optical Cascade', set: 'relay', type: 'SIGNAL', rarity: 4, tier: 4, cost: 6,
    base: [100, 200, 400], hits: [1, 1, 1], tags: ['RELAY'],
    vfx: 'cascade_orb_transfer', sfx: 'cascade_rise',
    desc: () => `<strong>Relevo total</strong>: transfiere el <strong>100% de su output final</strong> como dano plano a la siguiente <strong>SIGNAL</strong>.`,
    onAfterFire(ctx) {
      ctx.state.nextSignalFlat += ctx.shot.output;
      ctx.addNote(`Relevo ${ctx.shot.output.toLocaleString()}`);
    },
  },
  {
    id: 'prism_finale', code: 'RLY-09', name: 'Prism Finale', set: 'relay', type: 'SIGNAL', rarity: 4, tier: 4, cost: 7,
    base: [72, 105, 160], hits: [1, 1, 1], tags: ['FINISHER'],
    params: { perPrev: [0.45, 0.90, 1.40] },
    vfx: 'converge_prism_pillar', sfx: 'prism_finale',
    desc: (r) => `Gana <strong>+${[45, 90, 140][r]}%</strong> multiplicador por cada activacion de carta previa en esta ronda.`,
    onBeforeFire(ctx) {
      ctx.shot.mult += ctx.state.prevActivations * ctx.def.params.perPrev[ctx.r];
      ctx.addNote(`${ctx.state.prevActivations} prev`);
    },
  },
];
