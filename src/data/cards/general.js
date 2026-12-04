const MK_LABELS = ['MK.I', 'MK.II', 'MK.III', 'MK.IV'];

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
    desc: (r) => `Al <strong>subir de MK</strong> desde este rango otorga <strong>+${[3, 6, 10][r]} CR</strong> inmediatos.`,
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
    desc: () => `<strong>[PARCHE]</strong>: Arrastra sobre cualquier cinta <strong>MK.I</strong> (normal o Hibrida) para subirla a <strong>MK.II</strong> al instante.`,
  },
  {
    id: 'dividend_pulse', code: 'GEN-06', name: 'Pulso Dividendo', set: 'general', type: 'SIGNAL', rarity: 3, tier: 3, cost: 5,
    base: [58, 116, 232], hits: [1, 1, 1], tags: ['ECON'],
    params: { multPerCr: [0.15, 0.28, 0.45] },
    vfx: 'star_crest_wave', sfx: 'coin_chord',
    desc: (r) => `Emite <strong>${[58, 116, 232][r]}</strong> base y gana <strong>+${[15, 28, 45][r]}% mult</strong> por cada <strong>1 CR</strong> ahorrado.`,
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
    id: 'gold_master_patch', code: 'GEN-07', name: 'Gold Master Patch', set: 'general', type: 'MOD', rarity: 4, tier: 4, cost: 7,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['PATCH'],
    params: { targetRank: 2 },
    vfx: 'rail_light_sweep', sfx: 'patch_gold',
    filterBadge: () => 'MK.II->III',
    desc: () => `<strong>[PARCHE]</strong>: Arrastra sobre cualquier cinta <strong>MK.II</strong> (normal o Hibrida) para ascenderla a <strong>MK.III</strong> al instante.`,
  },
  {
    id: 'mirror_dub', code: 'GEN-08', name: 'Mirror Dub', set: 'general', type: 'FILTER', rarity: 4, tier: 4, cost: 6,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['CLONE'],
    vfx: 'mirror_ghost', sfx: 'mirror_clone',
    filterBadge: (r) => `COPIA ${['MK.I', 'MK.II', 'MK.III'][r]}`,
    desc: (r) => `Al iniciar combate, se transforma en la <strong>cinta a su izquierda</strong> con rango <strong>${['MK.I', 'MK.II', 'MK.III'][r]}</strong> (usa el MK de <strong>Mirror Dub</strong>, aunque la cinta izquierda sea MK.I).`,
    onCombatStart(ctx) {
      const prevSlot = ctx.getPrevSlot();
      if (prevSlot === -1) return;
      const prev = ctx.getSlotCard(prevSlot);
      if (!prev) return;
      const prevDef = ctx.getCardDef(prev.cardId);
      if (!prevDef || prevDef.tags?.includes('PATCH') || prevDef.id === 'mirror_dub') return;

      const mirrorRank = ctx.inst.rank || 1;
      ctx.inst.cardId = prev.cardId;
      ctx.inst.rank = mirrorRank;
      ctx.inst.rarity = prevDef.isHybrid ? 0 : (prev.rarity || prevDef.rarity || 1);
      ctx.inst.clonedFrom = prev.cardId;
      if (Array.isArray(prev.hybridParts)) {
        ctx.inst.hybridParts = [...prev.hybridParts];
      }

      const displayTarget = prevDef.isHybrid ? 'Hibrida' : prevDef.name;
      ctx.emitPreCombatEvent({
        slot: ctx.slot,
        targetSlot: prevSlot,
        kind: 'clone',
        cardId: 'mirror_dub',
        effectiveCardId: prev.cardId,
        rank: mirrorRank,
        set: prevDef.set || 'general',
        clonedInstance: {
          uid: ctx.inst.uid,
          cardId: ctx.inst.cardId,
          rank: mirrorRank,
          rarity: ctx.inst.rarity,
          hybridParts: ctx.inst.hybridParts ? [...ctx.inst.hybridParts] : null,
          mods: Array.isArray(ctx.inst.mods) ? [...ctx.inst.mods] : [],
          bonusStats: { ...(ctx.inst.bonusStats || { base: 0, hits: 0, mult: 0 }) },
        },
        text: `Mirror Dub -> ${displayTarget} ${MK_LABELS[Math.min(Math.max(mirrorRank - 1, 0), 3)]}`,
      });
    },
  },
];
