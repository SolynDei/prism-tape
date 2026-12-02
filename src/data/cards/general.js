export const GENERAL_CARDS = [
  {
    id: 'raw_signal', code: 'GEN-01', name: 'Raw Signal', set: 'general', type: 'SIGNAL', rarity: 1, tier: 1, cost: 2,
    base: [32, 64, 128], hits: [1, 1, 1], tags: [],
    vfx: 'pulse_beam', sfx: 'clean_pulse',
    desc: (r) => `Emite <strong>${[32, 64, 128][r]}</strong> Lumens limpios. Base fiable de primeros turnos.`,
  },
  {
    id: 'cold_open', code: 'GEN-02', name: 'Cold Open', set: 'general', type: 'SIGNAL', rarity: 1, tier: 1, cost: 2,
    base: [30, 60, 120], hits: [1, 1, 1], tags: ['INTRO'],
    params: { introFlat: [34, 68, 136] },
    vfx: 'frost_slash', sfx: 'bright_chime',
    desc: (r) => `<strong>[INTRO]</strong>: +<strong>${[34, 68, 136][r]}</strong> Lumens planos en Slot 01. Fuerte al inicio, facil de reemplazar luego.`,
    onBeforeFire(ctx) {
      if (ctx.isIntro) {
        ctx.shot.flat += ctx.def.params.introFlat[ctx.r];
        ctx.addNote('[INTRO]');
      }
    },
  },
  {
    id: 'coin_op_tape', code: 'GEN-03', name: 'Coin-Op Tape', set: 'general', type: 'SIGNAL', rarity: 2, tier: 2, cost: 3,
    base: [58, 116, 232], hits: [1, 1, 1], tags: ['ECON'],
    params: { credits: [2, 4, 7] },
    vfx: 'coin_shower_beam', sfx: 'coin_jingle',
    desc: (r) => `Antes de emitir otorga <strong>+${[2, 4, 7][r]} CR</strong> (Creditos) para la tienda.`,
    onBeforeFire(ctx) {
      const cr = ctx.def.params.credits[ctx.r];
      ctx.state.creditsEarned += cr;
      ctx.addNote(`+${cr} CR`);
    },
  },
  {
    id: 'royalty_bonus', code: 'GEN-04', name: 'Royalty Bonus', set: 'general', type: 'SIGNAL', rarity: 2, tier: 2, cost: 3,
    base: [105, 210, 420], hits: [1, 1, 1], tags: ['MERGE', 'ECON'],
    params: { mergeCredits: [3, 6, 10] },
    vfx: 'star_crest_wave', sfx: 'coin_chord',
    desc: (r) => `Al <strong>fusionarse</strong> desde este rango otorga <strong>+${[3, 6, 10][r]} CR</strong> inmediatos.`,
    onMerge(run, card, { def, log }) {
      const prevIdx = Math.min(Math.max(card.rank - 2, 0), 2);
      const cr = def.params.mergeCredits[prevIdx];
      run.credits += cr;
      log(`[MERGE] Royalty Bonus -> +${cr} CR`);
    },
  },
  {
    id: 'splice_patch', code: 'GEN-05', name: 'Splice Patch', set: 'general', type: 'MOD', rarity: 2, tier: 2, cost: 4,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['PATCH'],
    params: { targetRank: 1 },
    vfx: 'rail_light_sweep', sfx: 'patch_sweep',
    filterBadge: () => 'MK.I->II',
    desc: () => `<strong>[PARCHE]</strong>: Arrastra sobre cualquier cinta <strong>MK.I</strong> para subirla a <strong>MK.II</strong> al instante.`,
  },
  {
    id: 'gold_master_patch', code: 'GEN-06', name: 'Gold Master Patch', set: 'general', type: 'MOD', rarity: 4, tier: 4, cost: 7,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['PATCH'],
    params: { targetRank: 2 },
    vfx: 'rail_light_sweep', sfx: 'patch_gold',
    filterBadge: () => 'MK.II->III',
    desc: () => `<strong>[PARCHE]</strong>: Arrastra sobre cualquier cinta <strong>MK.II</strong> para ascenderla a <strong>MK.III</strong> al instante.`,
  },
  {
    id: 'mirror_dub', code: 'GEN-07', name: 'Mirror Dub', set: 'general', type: 'FILTER', rarity: 4, tier: 4, cost: 6,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['CLONE'],
    vfx: 'mirror_ghost', sfx: 'mirror_clone',
    filterBadge: () => 'CLONE',
    desc: () => `Al iniciar combate, se transforma en una <strong>copia exacta de la cinta a su izquierda</strong> (con su rango).`,
    onCombatStart(ctx) {
      const prevSlot = ctx.getPrevSlot();
      if (prevSlot === -1) return;
      const prev = ctx.getSlotCard(prevSlot);
      if (!prev) return;
      const prevDef = ctx.getCardDef(prev.cardId);
      if (!prevDef) return;
      ctx.inst.cardId = prev.cardId;
      ctx.inst.rarity = prev.rarity || prevDef.rarity || 1;
      ctx.inst.clonedFrom = prev.cardId;
      ctx.emitPreCombatEvent({
        slot: ctx.slot,
        kind: 'clone',
        cardId: 'mirror_dub',
        effectiveCardId: prev.cardId,
        set: prevDef.set || 'general',
        text: `Mirror Dub copio a ${prevDef.name}`,
      });
    },
  },
  {
    id: 'coupon_reel', code: 'GEN-08', name: 'Carrete Cupon', set: 'general', type: 'FILTER', rarity: 1, tier: 1, cost: 3,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['ECON'],
    params: { rerolls: [1, 1, 2], gMult: [0.15, 0.30, 0.55] },
    vfx: 'coin_shower_beam', sfx: 'coin_jingle',
    filterBadge: (r) => `+${[1, 1, 2][r]} RR`,
    desc: (r) => `Otorga <strong>+${[1, 1, 2][r]} Reroll gratis</strong> para la tienda (1 vez/pista) y <strong>+${[15, 30, 55][r]}% mult global</strong>.`,
    onFilter(ctx) {
      const key = `coupon_${ctx.slot}`;
      if (!ctx.state.usedFlags[key]) {
        ctx.state.usedFlags[key] = true;
        const rr = ctx.def.params.rerolls[ctx.r];
        ctx.state.freeRerollsEarned += rr;
        ctx.addNote(`+${rr} RR`);
      }
      const gm = ctx.def.params.gMult[ctx.r];
      ctx.state.globalMult += gm;
      ctx.addNote(`+${Math.round(gm * 100)}% Glb`);
    },
  },
  {
    id: 'dividend_pulse', code: 'GEN-09', name: 'Pulso Dividendo', set: 'general', type: 'SIGNAL', rarity: 2, tier: 2, cost: 4,
    base: [42, 84, 168], hits: [1, 1, 1], tags: ['ECON'],
    params: { multPerCr: [0.12, 0.22, 0.36] },
    vfx: 'star_crest_wave', sfx: 'coin_chord',
    desc: (r) => `Emite <strong>${[42, 84, 168][r]}</strong> base y gana <strong>+${[12, 22, 36][r]}% mult</strong> por cada <strong>1 CR</strong> que tengas ahorrado.`,
    onBeforeFire(ctx) {
      const cr = Math.max(0, (ctx.run?.credits || 0) + (ctx.state.creditsEarned || 0));
      const bonus = cr * ctx.def.params.multPerCr[ctx.r];
      if (bonus > 0) {
        ctx.shot.mult += bonus;
        ctx.addNote(`Dividendo +${Math.round(bonus * 100)}%`);
      }
    },
  },
  {
    id: 'voucher_tape', code: 'GEN-10', name: 'Cinta VIP', set: 'general', type: 'FILTER', rarity: 2, tier: 2, cost: 4,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['ECON'],
    params: { credits: [2, 4, 7] },
    vfx: 'molten_gold_wash', sfx: 'patch_gold',
    filterBadge: (r) => `VIP +${[2, 4, 7][r]}CR`,
    desc: (r) => `Activa <strong>Tienda VIP</strong> garantizada (3*/4*) para tu proxima visita y genera <strong>+${[2, 4, 7][r]} CR</strong> (1 vez/pista).`,
    onFilter(ctx) {
      const key = `vip_${ctx.slot}`;
      if (!ctx.state.usedFlags[key]) {
        ctx.state.usedFlags[key] = true;
        const cr = ctx.def.params.credits[ctx.r];
        ctx.state.creditsEarned += cr;
        ctx.state.grantVipShop = true;
        ctx.addNote(`VIP +${cr} CR`);
      }
    },
  },
  {
    id: 'phantom_dub', code: 'GEN-11', name: 'Copia Fantasma', set: 'general', type: 'FILTER', rarity: 2, tier: 2, cost: 4,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['CLONE'],
    params: { bonusMult: [0.0, 0.25, 0.60] },
    vfx: 'mirror_ghost', sfx: 'mirror_clone',
    filterBadge: () => 'COPIA ->',
    desc: (r) => `Al iniciar combate, crea una <strong>copia temporal de la cinta a su derecha</strong> (con +<strong>${[0, 25, 60][r]}% mult</strong> bonus en este combate).`,
    onCombatStart(ctx) {
      const nextSlot = ctx.getNextSlot();
      if (nextSlot === -1) return;
      const next = ctx.getSlotCard(nextSlot);
      if (!next) return;
      const nextDef = ctx.getCardDef(next.cardId);
      if (!nextDef || nextDef.tags?.includes('PATCH')) return;
      const rIdx = Math.min(Math.max((ctx.inst.rank || 1) - 1, 0), 2);
      const bm = ctx.def.params.bonusMult[rIdx] || 0;
      ctx.inst.cardId = next.cardId;
      ctx.inst.rarity = next.rarity ?? nextDef.rarity ?? 1;
      ctx.inst.clonedFrom = next.cardId;
      if (!ctx.inst.bonusStats) ctx.inst.bonusStats = { base: 0, hits: 0, mult: 0 };
      ctx.inst.bonusStats.mult += bm;
      ctx.emitPreCombatEvent({
        slot: ctx.slot,
        kind: 'clone',
        cardId: 'phantom_dub',
        effectiveCardId: next.cardId,
        set: nextDef.set || 'general',
        text: `Copia Fantasma replico a ${nextDef.name}`,
      });
    },
  },
  {
    id: 'prism_broker', code: 'GEN-12', name: 'Corredor Prisma', set: 'general', type: 'FILTER', rarity: 3, tier: 3, cost: 5,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['ECON', 'SCRAP'],
    params: { credits: [3, 5, 8], ejectCr: [6, 10, 16] },
    vfx: 'coin_shower_beam', sfx: 'coin_chord',
    filterBadge: (r) => `+${[3, 5, 8][r]}CR +RR`,
    desc: (r) => `Genera <strong>+${[3, 5, 8][r]} CR</strong> y <strong>+1 Reroll gratis</strong> (1 vez/pista). Al venderla en <strong>EJECT</strong> paga <strong>+${[6, 10, 16][r]} CR</strong>.`,
    onFilter(ctx) {
      const key = `broker_${ctx.slot}`;
      if (!ctx.state.usedFlags[key]) {
        ctx.state.usedFlags[key] = true;
        const cr = ctx.def.params.credits[ctx.r];
        ctx.state.creditsEarned += cr;
        ctx.state.freeRerollsEarned += 1;
        ctx.addNote(`+${cr} CR +1 RR`);
      }
    },
    onEject(run, card, { def, log }) {
      const rIdx = Math.min(Math.max((card.rank || 1) - 1, 0), 2);
      const payout = def.params.ejectCr[rIdx];
      run.credits += payout;
      log(`[BROKER EJECT] Corredor Prisma liquidado -> +${payout} CR`);
      return true;
    },
  },
  {
    id: 'echo_stencil', code: 'GEN-13', name: 'Molde Espectral', set: 'general', type: 'FILTER', rarity: 3, tier: 3, cost: 5,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['CLONE'],
    params: { extraActs: [1, 1, 2], gMult: [0.20, 0.40, 0.70] },
    vfx: 'rail_light_sweep', sfx: 'mirror_clone',
    filterBadge: (r) => `+${[1, 1, 2][r]} ACT <-`,
    desc: (r) => `Al iniciar combate, duplica los <strong>Grabados</strong> de la carta a su izquierda y otorga a ese slot <strong>+${[1, 1, 2][r]} activacion(es) extra</strong> y <strong>+${[20, 40, 70][r]}% mult global</strong>.`,
    onCombatStart(ctx) {
      const prevSlot = ctx.getPrevSlot();
      if (prevSlot === -1) return;
      const prev = ctx.getSlotCard(prevSlot);
      if (!prev) return;
      const rIdx = Math.min(Math.max((ctx.inst.rank || 1) - 1, 0), 2);
      const extra = ctx.def.params.extraActs[rIdx];
      ctx.state.extraTriggers[prevSlot] = Math.min(99, (ctx.state.extraTriggers[prevSlot] || 0) + extra);
      if (Array.isArray(prev.mods) && prev.mods.length) {
        ctx.inst.mods = [...new Set([...(ctx.inst.mods || []), ...prev.mods])];
      }
      ctx.emitPreCombatEvent({
        slot: ctx.slot,
        kind: 'clone',
        cardId: 'echo_stencil',
        effectiveCardId: ctx.inst.cardId,
        set: 'general',
        text: `Molde Espectral potencio Slot 0${prevSlot + 1} (+${extra} ACT)`,
      });
    },
    onFilter(ctx) {
      const gm = ctx.def.params.gMult[ctx.r];
      ctx.state.globalMult += gm;
      ctx.addNote(`Molde +${Math.round(gm * 100)}%`);
    },
  },
];
