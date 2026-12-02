export const SYNC_CARDS = [
  {
    id: 'sync_clock', code: 'SNC-01', name: 'Sync Clock', set: 'sync', type: 'SIGNAL', rarity: 1, tier: 1, cost: 2,
    base: [34, 68, 136], hits: [1, 1, 1], tags: ['SYNC'],
    params: { syncAdd: [1, 2, 3] },
    vfx: 'clock_ring_link', sfx: 'sync_tick',
    desc: (r) => `<strong>Inicia cadena SYNC</strong> (+${[1, 2, 3][r]}). Las <strong>SIGNAL</strong> adyacentes a su derecha continuan la cadena.`,
    onBeforeFire(ctx) {
      ctx.state.syncActive = true;
      const a = ctx.def.params.syncAdd[ctx.r] * ctx.state.syncGainMult;
      ctx.addSync(a);
      ctx.addNote(`SYNC +${a}`);
    },
  },
  {
    id: 'link_relay_a', code: 'SNC-02', name: 'Link Relay A', set: 'sync', type: 'SIGNAL', rarity: 1, tier: 1, cost: 2,
    base: [36, 72, 144], hits: [1, 1, 1], tags: ['SYNC'],
    params: { syncAdd: [1, 2, 3] },
    vfx: 'chain_snap_dual', sfx: 'sync_link',
    desc: (r) => `En cadena <strong>SYNC</strong>: +${[1, 2, 3][r]} cargas SYNC y <strong>+1 Pulso</strong> en este disparo.`,
    onBeforeFire(ctx) {
      if (ctx.state.syncActive) {
        ctx.addSync(ctx.def.params.syncAdd[ctx.r] * ctx.state.syncGainMult);
        ctx.shot.hits += 1;
      }
    },
  },
  {
    id: 'link_relay_b', code: 'SNC-03', name: 'Link Relay B', set: 'sync', type: 'SIGNAL', rarity: 2, tier: 2, cost: 3,
    base: [52, 104, 208], hits: [1, 1, 1], tags: ['SYNC'],
    params: { syncAdd: [2, 3, 5], outroMult: [0.30, 0.60, 1.20] },
    vfx: 'chain_bridge_outro', sfx: 'sync_link_high',
    desc: (r) => `En cadena <strong>SYNC</strong>: +${[2, 3, 5][r]} SYNC y otorga <strong>+${[30, 60, 120][r]}%</strong> mult al slot <strong>OUTRO</strong>.`,
    onBeforeFire(ctx) {
      if (ctx.state.syncActive) {
        ctx.addSync(ctx.def.params.syncAdd[ctx.r] * ctx.state.syncGainMult);
        ctx.state.outroBonusMult += ctx.def.params.outroMult[ctx.r];
      }
    },
  },
  {
    id: 'bridge_deck', code: 'SNC-04', name: 'Bridge Deck', set: 'sync', type: 'SIGNAL', rarity: 2, tier: 2, cost: 3,
    base: [48, 96, 192], hits: [1, 1, 1], tags: ['SYNC', 'GAIN'],
    params: { syncAdd: [2, 3, 4], gain: [14, 28, 56] },
    vfx: 'energy_arch_strike', sfx: 'sync_bridge',
    desc: (r) => `En cadena <strong>SYNC</strong>: +${[2, 3, 4][r]} SYNC y <strong>+${[14, 28, 56][r]} GAIN</strong>.`,
    onBeforeFire(ctx) {
      if (ctx.state.syncActive) {
        ctx.addSync(ctx.def.params.syncAdd[ctx.r] * ctx.state.syncGainMult);
        ctx.addGain(ctx.def.params.gain[ctx.r]);
      }
    },
  },
  {
    id: 'daisy_booster', code: 'SNC-05', name: 'Daisy Booster', set: 'sync', type: 'FILTER', rarity: 3, tier: 3, cost: 5,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['SYNC'],
    params: { syncMult: [2, 3, 4] },
    vfx: 'daisy_rail_nodes', sfx: 'sync_daisy',
    preserveSync: true,
    filterBadge: (r) => `x${[2, 3, 4][r]} SNC`,
    desc: (r) => `Multiplica x<strong>${[2, 3, 4][r]}</strong> las cargas <strong>SYNC</strong> generadas y evita que cartas <strong>FILTER</strong> corten la cadena.`,
    onFilter(ctx) {
      ctx.state.syncGainMult = Math.max(ctx.state.syncGainMult, ctx.def.params.syncMult[ctx.r]);
      ctx.state.syncBridgeFilters = true;
      return `SYNC x${ctx.state.syncGainMult}`;
    },
  },
  {
    id: 'master_out', code: 'SNC-06', name: 'Master Out', set: 'sync', type: 'SIGNAL', rarity: 4, tier: 4, cost: 7,
    base: [85, 170, 340], hits: [1, 1, 1], tags: ['OUTRO', 'SYNC', 'FINISHER'],
    params: { multPerSync: [0.50, 1.0, 1.75] },
    vfx: 'sync_converge_cannon', sfx: 'sync_finale',
    desc: (r) => `Por cada carga <strong>SYNC</strong>: +<strong>${[50, 100, 175][r]}%</strong> mult y <strong>+1 Pulso</strong> cada 3 SYNC.`,
    onBeforeFire(ctx) {
      if (ctx.state.syncStacks > 0) {
        ctx.shot.mult += ctx.state.syncStacks * ctx.def.params.multPerSync[ctx.r];
        ctx.shot.hits += Math.floor(ctx.state.syncStacks / 3);
      }
    },
  },
];
