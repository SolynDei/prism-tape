function scrapEjectHandler(run, card, { def, log }) {
  const r = Math.min(Math.max((card.rank || 1) - 1, 0), 2);
  const bw = def.params.scrapBw[r];
  const cr = def.params.scrapCredits || 0;
  run.permBandwidth = Math.min(9999, (run.permBandwidth || 0) + bw);
  run.credits += cr;
  log(`[SCRAP] ${def.name} -> +${bw} BW perm${cr ? ` y +${cr} CR` : ''}`);
  return true;
}

export const SCRAP_CARDS = [
  {
    id: 'blank_reel', code: 'SCR-01', name: 'Blank Reel', set: 'scrap', type: 'MOD', rarity: 1, tier: 1, cost: 2,
    base: [18, 36, 72], hits: [1, 1, 1], tags: ['SCRAP'],
    params: { scrapBw: [4, 10, 24], scrapCredits: 0 },
    vfx: 'tape_ribbon_whip', sfx: 'scrap_crush',
    desc: (r) => `<strong>[SCRAP]</strong>: Al vender en EJECT da 0 CR, pero otorga <strong>+${[4, 10, 24][r]} BANDWIDTH</strong> permanente (+1 Pulso global c/10).`,
    onEject: scrapEjectHandler,
  },
  {
    id: 'chrome_cassette', code: 'SCR-02', name: 'Chrome Cassette', set: 'scrap', type: 'MOD', rarity: 2, tier: 2, cost: 3,
    base: [32, 64, 128], hits: [1, 1, 1], tags: ['SCRAP'],
    params: { scrapBw: [8, 20, 45], scrapCredits: 1 },
    vfx: 'chrome_crescent_cut', sfx: 'scrap_cut',
    desc: (r) => `<strong>[SCRAP]</strong>: Al vender otorga <strong>+${[8, 20, 45][r]} BANDWIDTH</strong> permanente y +1 CR.`,
    onEject: scrapEjectHandler,
  },
  {
    id: 'clock_directive', code: 'SCR-03', name: 'Clock Directive', set: 'scrap', type: 'FILTER', rarity: 2, tier: 2, cost: 3,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['INTRO', 'BW'],
    params: { tempBw: [6, 12, 24], multiHitMult: [0.40, 0.80, 1.60] },
    vfx: 'scanner_grid_sweep', sfx: 'scrap_scan',
    filterBadge: (r) => `+${[6, 12, 24][r]} BW`,
    desc: (r) => `<strong>+${[6, 12, 24][r]} BANDWIDTH</strong> temporal y <strong>+${[40, 80, 160][r]}%</strong> mult a ataques multi-pulso.`,
    onFilter(ctx) {
      const bw = ctx.def.params.tempBw[ctx.r];
      ctx.addBandwidth(bw);
      ctx.state.multiHitMult += ctx.def.params.multiHitMult[ctx.r];
      return `+${bw} BW`;
    },
  },
  {
    id: 'echo_fire', code: 'SCR-04', name: 'Echo Fire', set: 'scrap', type: 'SIGNAL', rarity: 2, tier: 2, cost: 3,
    base: [26, 52, 104], hits: [2, 2, 2], tags: ['BW', 'MULTI'],
    params: { bwScale: [1.8, 3.4, 5.5] },
    vfx: 'sawtooth_fire_spikes', sfx: 'scrap_fire',
    desc: (r) => `2 pulsos. Suma <strong>${[180, 340, 550][r]}%</strong> de tu <strong>BANDWIDTH</strong> actual como dano plano extra.`,
    onBeforeFire(ctx) {
      ctx.shot.flat += Math.floor(ctx.state.bandwidth * ctx.def.params.bwScale[ctx.r]);
    },
  },
  {
    id: 'bitrate_converter', code: 'SCR-05', name: 'Bitrate Converter', set: 'scrap', type: 'FILTER', rarity: 3, tier: 3, cost: 5,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['BW', 'GAIN'],
    params: { convRatio: [1.2, 2.0, 3.2] },
    vfx: 'pixel_cube_transmute', sfx: 'scrap_convert',
    filterBadge: (r) => `${Math.round([1.2, 2.0, 3.2][r] * 100)}% BW`,
    desc: (r) => `Convierte el <strong>${[120, 200, 320][r]}%</strong> de tu <strong>BANDWIDTH</strong> actual en <strong>GAIN</strong> esta ronda.`,
    onFilter(ctx) {
      const a = ctx.addGain(Math.floor(ctx.state.bandwidth * ctx.def.params.convRatio[ctx.r]));
      return `BW -> +${a} GAIN`;
    },
  },
  {
    id: 'infinite_tape', code: 'SCR-06', name: 'Infinite Tape', set: 'scrap', type: 'SIGNAL', rarity: 4, tier: 4, cost: 7,
    base: [42, 84, 168], hits: [3, 3, 3], tags: ['BW', 'FINISHER'],
    params: { rampPerHit: [0.20, 0.40, 0.70] },
    vfx: 'infinity_loop_barrage', sfx: 'scrap_finale',
    desc: (r) => `3 pulsos. Cada pulso sucesivo aumenta su propio mult en <strong>+${[20, 40, 70][r]}%</strong> acumulable.`,
    onModifyDamage(ctx) {
      const ramp = ctx.def.params.rampPerHit[ctx.r];
      let out = 0;
      for (let h = 0; h < ctx.shot.hits; h++) {
        out += ctx.shot.perHitBase * (1 + ctx.shot.effectiveMult + h * ramp);
      }
      ctx.shot.output = out;
      ctx.shot.displayMult = 1 + ctx.shot.effectiveMult + ((ctx.shot.hits - 1) * ramp) * 0.5;
    },
  },
];
