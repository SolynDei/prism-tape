export const DUB_CARDS = [
  {
    id: 'smelt_deck', code: 'DUB-01', name: 'Smelt Deck', set: 'dub', type: 'FILTER', rarity: 1, tier: 1, cost: 2,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['INTRO', 'ECHO'],
    params: { dupMult: [0.45, 0.90, 1.80] },
    vfx: 'molten_gold_wash', sfx: 'dub_wash',
    filterBadge: (r) => `+${Math.round([0.45, 0.90, 1.80][r] * 100)}% ECO`,
    desc: (r) => `<strong>[INTRO]</strong>: Cintas con copias duplicadas en mesa (o MK.II+) ganan <strong>+${[45, 90, 180][r]}%</strong> mult.`,
    onFilter(ctx) {
      const v = ctx.def.params.dupMult[ctx.r];
      ctx.state.dupMult += v;
      return `+${Math.round(v * 100)}% copias`;
    },
  },
  {
    id: 'raw_master', code: 'DUB-02', name: 'Raw Master', set: 'dub', type: 'SIGNAL', rarity: 1, tier: 1, cost: 2,
    base: [32, 64, 128], hits: [1, 1, 1], tags: ['MERGE', 'ECHO'],
    vfx: 'resonant_orb_shot', sfx: 'dub_orb',
    desc: () => `Al <strong>fusionarse</strong> (MK.II+), evoluciona automaticamente en una copia de <strong>Prism Master</strong> (3*).`,
    onMerge(run, card, { getCardDef, log }) {
      if (card.rank >= 2) {
        const evolved = getCardDef('prism_master');
        card.cardId = 'prism_master';
        card.rarity = evolved ? evolved.rarity : 3;
        log(`[EVOLUCION] Raw Master evoluciono a Prism Master MK.${card.rank}`);
      }
    },
  },
  {
    id: 'duplicate_seed', code: 'DUB-03', name: 'Duplicate Seed', set: 'dub', type: 'SIGNAL', rarity: 2, tier: 2, cost: 3,
    base: [44, 88, 176], hits: [1, 1, 1], tags: ['MERGE', 'ECHO'],
    vfx: 'splitting_squares', sfx: 'dub_seed',
    desc: () => `Al <strong>fusionarse</strong>, genera una copia MK.I de <strong>Prism Master</strong> (3*) directamente en tu bandeja.`,
    onMerge(run, card, { spawnOnBench, log }) {
      if (spawnOnBench('prism_master', 1)) {
        log('[DUB] Duplicate Seed genero Prism Master MK.I');
      } else {
        run.credits += 4;
        log('[DUB] Bandeja llena: +4 CR');
      }
    },
  },
  {
    id: 'prism_master', code: 'DUB-04', name: 'Prism Master', set: 'dub', type: 'SIGNAL', rarity: 3, tier: 3, cost: 5,
    base: [110, 220, 440], hits: [1, 1, 1], tags: ['ECHO'],
    params: { echoBoost: [0.45, 0.90, 1.80] },
    vfx: 'echo_rings_strike', sfx: 'dub_master',
    desc: (r) => `<strong>[ECHO]</strong>: Al emitir suma <strong>+${[45, 90, 180][r]}%</strong> mult a todas las cintas con su mismo nombre esta ronda.`,
    onAfterFire(ctx) {
      ctx.state.echoBonusByName[ctx.echoKey] = (ctx.state.echoBonusByName[ctx.echoKey] || 0) + ctx.def.params.echoBoost[ctx.r];
    },
  },
  {
    id: 're_dub_bridge', code: 'DUB-05', name: 'Re-Dub Bridge', set: 'dub', type: 'SIGNAL', rarity: 3, tier: 3, cost: 4,
    base: [68, 136, 272], hits: [1, 1, 1], tags: ['ECHO', 'MERGE'],
    params: { perMerge: [0.25, 0.45, 0.80] },
    vfx: 'twin_echo_waves', sfx: 'dub_bridge',
    desc: (r) => `Comparte nombre <strong>[ECHO]</strong> con la cinta a su izquierda y gana <strong>+${[25, 45, 80][r]}%</strong> por fusion total.`,
    getEchoKey(ctx) {
      const prevSlot = ctx.getPrevSlot();
      const prev = prevSlot !== -1 ? ctx.getSlotCard(prevSlot) : null;
      return prev ? prev.cardId : ctx.inst.cardId;
    },
    onBeforeFire(ctx) {
      ctx.shot.mult += (ctx.run.totalMerges || 0) * ctx.def.params.perMerge[ctx.r];
    },
  },
  {
    id: 'chromatic_burn', code: 'DUB-06', name: 'Chromatic Burn', set: 'dub', type: 'SIGNAL', rarity: 4, tier: 4, cost: 7,
    base: [100, 200, 400], hits: [1, 1, 1], tags: ['ECHO', 'FINISHER'],
    params: { absorbRatio: [0.60, 1.15, 1.80] },
    vfx: 'echo_vortex_pillar', sfx: 'dub_finale',
    excludeFromEchoPool: true,
    desc: (r) => `Absorbe el <strong>${[60, 115, 180][r]}%</strong> de los Lumens generados por activaciones <strong>[ECHO]</strong> previas esta ronda.`,
    onBeforeFire(ctx) {
      ctx.shot.flat += Math.floor(ctx.state.totalEchoDamage * ctx.def.params.absorbRatio[ctx.r]);
    },
  },
];
