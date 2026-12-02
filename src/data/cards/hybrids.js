// ============================================================================
// PRISM TAPE // 15 Cartas Hibridas (Fusion Cruzada entre los 6 Sets)
// Nacen en MK.I al fusionar dos cintas de sets distintos compatibles.
// Solo evolucionan fusionandose con otra copia exacta de la misma Hibrida
// (o mediante Parches).
// ============================================================================

export const HYBRID_CARDS = [
  {
    id: 'hybrid_relay_gain', code: 'HYB-01', name: 'Prism Amp',
    set: 'relay', sets: ['relay', 'gain'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [66, 132, 264], hits: [2, 2, 2], tags: ['RELAY', 'GAIN', 'HYBRID'],
    params: { gain: [16, 32, 64], relayRatio: [0.55, 0.85, 1.25] },
    vfx: 'cascade_orb_transfer', sfx: 'cascade_rise',
    desc: (r) => `<strong>[HIBRIDA]</strong> Gana <strong>+${[16, 32, 64][r]} GAIN</strong> antes de disparar (2 pulsos) y transfiere el <strong>${[55, 85, 125][r]}%</strong> de su dano final a la siguiente <strong>SIGNAL</strong>.`,
    onBeforeFire(ctx) {
      const g = ctx.addGain(ctx.def.params.gain[ctx.r]);
      ctx.addNote(`+${g} GAIN`);
    },
    onAfterFire(ctx) {
      const c = Math.floor(ctx.shot.output * ctx.def.params.relayRatio[ctx.r]);
      ctx.state.nextSignalFlat += c;
      ctx.addNote(`Relevo +${c}`);
    },
  },
  {
    id: 'hybrid_relay_loop', code: 'HYB-02', name: 'Phase Capacitor',
    set: 'relay', sets: ['relay', 'loop'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [68, 136, 272], hits: [1, 1, 1], tags: ['RELAY', 'CHARGE', 'HYBRID'],
    params: { charge: [8, 16, 30], nextMult: [0.75, 1.45, 2.50] },
    vfx: 'overclock_arc_beam', sfx: 'voltage_rise',
    desc: (r) => `<strong>[HIBRIDA]</strong> Genera <strong>+${[8, 16, 30][r]} CHARGE</strong> al disparar y otorga <strong>+${[75, 145, 250][r]}% mult</strong> a la siguiente <strong>SIGNAL</strong>.`,
    onAfterFire(ctx) {
      const c = ctx.def.params.charge[ctx.r];
      ctx.addCharge(c);
      ctx.state.nextSignalMult += ctx.def.params.nextMult[ctx.r];
      ctx.addNote(`+${c} CHG / Relevo`);
    },
  },
  {
    id: 'hybrid_relay_sync', code: 'HYB-03', name: 'Prism Link',
    set: 'relay', sets: ['relay', 'sync'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [62, 124, 248], hits: [2, 2, 2], tags: ['RELAY', 'SYNC', 'HYBRID'],
    params: { syncAdd: [2, 4, 7], relayBonus: 0.45 },
    vfx: 'chain_bridge_outro', sfx: 'sync_link_high',
    desc: (r) => `<strong>[HIBRIDA]</strong> Inicia/continua <strong>SYNC (+${[2, 4, 7][r]})</strong>, amplifica <strong>+45%</strong> el relevo recibido y suma <strong>+${[40, 80, 140][r]}%</strong> al <strong>[OUTRO]</strong>.`,
    onReceiveRelayFlat(flat, ctx) {
      return Math.floor(flat * (1 + ctx.def.params.relayBonus));
    },
    onBeforeFire(ctx) {
      ctx.state.syncActive = true;
      const a = ctx.def.params.syncAdd[ctx.r] * ctx.state.syncGainMult;
      ctx.addSync(a);
      ctx.state.outroBonusMult += [0.40, 0.80, 1.40][ctx.r];
      ctx.addNote(`SYNC +${a}`);
    },
  },
  {
    id: 'hybrid_relay_scrap', code: 'HYB-04', name: 'Scrap Prism',
    set: 'relay', sets: ['relay', 'scrap'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [52, 104, 208], hits: [2, 2, 2], tags: ['RELAY', 'BW', 'HYBRID'],
    params: { bwScale: [1.6, 3.0, 4.8], relayRatio: [0.50, 0.75, 1.10] },
    vfx: 'diamond_lance', sfx: 'scrap_fire',
    desc: (r) => `<strong>[HIBRIDA]</strong> 2 pulsos. Suma <strong>${[160, 300, 480][r]}%</strong> de tu <strong>BANDWIDTH</strong> como plano y releva el <strong>${[50, 75, 110][r]}%</strong> de su dano final.`,
    onBeforeFire(ctx) {
      ctx.shot.flat += Math.floor(ctx.state.bandwidth * ctx.def.params.bwScale[ctx.r]);
    },
    onAfterFire(ctx) {
      const c = Math.floor(ctx.shot.output * ctx.def.params.relayRatio[ctx.r]);
      ctx.state.nextSignalFlat += c;
      ctx.addNote(`Relevo +${c}`);
    },
  },
  {
    id: 'hybrid_relay_dub', code: 'HYB-05', name: 'Hologram Relay',
    set: 'relay', sets: ['relay', 'dub'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [74, 148, 296], hits: [1, 1, 1], tags: ['RELAY', 'ECHO', 'HYBRID'],
    params: { perMerge: [0.30, 0.55, 0.95], nextMult: [0.65, 1.25, 2.20] },
    vfx: 'echo_rings_strike', sfx: 'dub_master',
    desc: (r) => `<strong>[HIBRIDA] [ECHO]</strong> Gana <strong>+${[30, 55, 95][r]}% mult</strong> por fusion total y transfiere <strong>+${[65, 125, 220][r]}% mult</strong> a la siguiente <strong>SIGNAL</strong>.`,
    onBeforeFire(ctx) {
      ctx.shot.mult += (ctx.run.totalMerges || 0) * ctx.def.params.perMerge[ctx.r];
    },
    onAfterFire(ctx) {
      ctx.state.nextSignalMult += ctx.def.params.nextMult[ctx.r];
    },
  },
  {
    id: 'hybrid_gain_loop', code: 'HYB-06', name: 'Volt Overdrive',
    set: 'gain', sets: ['gain', 'loop'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [54, 108, 216], hits: [2, 2, 2], tags: ['GAIN', 'CHARGE', 'HYBRID'],
    params: { gain: [16, 32, 60], retainRatio: [0.55, 0.70, 0.85] },
    vfx: 'electric_star_lance', sfx: 'electric_snap',
    desc: (r) => `<strong>[HIBRIDA]</strong> 2 pulsos. Gana <strong>+${[16, 32, 60][r]} GAIN</strong> y conserva el <strong>${[55, 70, 85][r]}% del CHARGE</strong> al disparar.`,
    onBeforeFire(ctx) {
      const g = ctx.addGain(ctx.def.params.gain[ctx.r]);
      ctx.shot.retainChargeRatio = Math.max(ctx.shot.retainChargeRatio, ctx.def.params.retainRatio[ctx.r]);
      ctx.addNote(`+${g} GAIN`);
    },
  },
  {
    id: 'hybrid_gain_sync', code: 'HYB-07', name: 'Sync Amplifier',
    set: 'gain', sets: ['gain', 'sync'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [50, 100, 200], hits: [2, 2, 2], tags: ['GAIN', 'SYNC', 'HYBRID'],
    params: { gain: [18, 36, 72], syncAdd: [2, 4, 6] },
    vfx: 'energy_arch_strike', sfx: 'sync_bridge',
    desc: (r) => `<strong>[HIBRIDA]</strong> 2 pulsos. Inicia/mantiene <strong>SYNC (+${[2, 4, 6][r]})</strong> y suma <strong>+${[18, 36, 72][r]} GAIN</strong> (+5 GAIN extra por cada SYNC).`,
    onBeforeFire(ctx) {
      ctx.state.syncActive = true;
      const a = ctx.def.params.syncAdd[ctx.r] * ctx.state.syncGainMult;
      ctx.addSync(a);
      const g = ctx.addGain(ctx.def.params.gain[ctx.r] + ctx.state.syncStacks * 5);
      ctx.addNote(`SYNC +${a} / +${g} GN`);
    },
  },
  {
    id: 'hybrid_gain_scrap', code: 'HYB-08', name: 'Bitcrush Amp',
    set: 'gain', sets: ['gain', 'scrap'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [40, 80, 160], hits: [3, 3, 3], tags: ['GAIN', 'BW', 'MULTI', 'HYBRID'],
    params: { bwToGain: [1.0, 1.75, 2.8] },
    vfx: 'five_laser_tracks', sfx: 'rapid_burst',
    desc: (r) => `<strong>[HIBRIDA]</strong> 3 pulsos. Convierte el <strong>${[100, 175, 280][r]}%</strong> de tu <strong>BANDWIDTH</strong> en <strong>GAIN</strong> antes de disparar.`,
    onBeforeFire(ctx) {
      const g = ctx.addGain(Math.floor(ctx.state.bandwidth * ctx.def.params.bwToGain[ctx.r]));
      if (g > 0) ctx.addNote(`BW -> +${g} GN`);
    },
  },
  {
    id: 'hybrid_gain_dub', code: 'HYB-09', name: 'Master Preamp',
    set: 'gain', sets: ['gain', 'dub'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [58, 116, 232], hits: [2, 2, 2], tags: ['GAIN', 'ECHO', 'HYBRID'],
    params: { gain: [20, 40, 76], echoBoost: [0.45, 0.85, 1.50] },
    vfx: 'eq_bars_sonic', sfx: 'amp_doubler',
    desc: (r) => `<strong>[HIBRIDA] [ECHO]</strong> 2 pulsos. Gana <strong>+${[20, 40, 76][r]} GAIN</strong> y otorga <strong>+${[45, 85, 150][r]}% mult ECHO</strong> a las cartas GAIN/DUB a su derecha.`,
    onBeforeFire(ctx) {
      const g = ctx.addGain(ctx.def.params.gain[ctx.r]);
      ctx.addNote(`+${g} GAIN`);
    },
    onAfterFire(ctx) {
      const eb = ctx.def.params.echoBoost[ctx.r];
      ctx.state.setEchoBonus.gain = (ctx.state.setEchoBonus.gain || 0) + eb;
      ctx.state.setEchoBonus.dub = (ctx.state.setEchoBonus.dub || 0) + eb;
    },
  },
  {
    id: 'hybrid_loop_sync', code: 'HYB-10', name: 'Chrono Sync',
    set: 'loop', sets: ['loop', 'sync'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [60, 120, 240], hits: [2, 2, 2], tags: ['CHARGE', 'SYNC', 'HYBRID'],
    params: { syncAdd: [2, 4, 7], charge: [10, 18, 32] },
    vfx: 'clock_ring_link', sfx: 'sync_daisy',
    desc: (r) => `<strong>[HIBRIDA]</strong> Inicia/mantiene <strong>SYNC (+${[2, 4, 7][r]})</strong> e inyecta <strong>+${[10, 18, 32][r]} CHARGE</strong> al finalizar el disparo.`,
    onBeforeFire(ctx) {
      ctx.state.syncActive = true;
      const a = ctx.def.params.syncAdd[ctx.r] * ctx.state.syncGainMult;
      ctx.addSync(a);
      ctx.addNote(`SYNC +${a}`);
    },
    onAfterFire(ctx) {
      const c = ctx.def.params.charge[ctx.r];
      ctx.addCharge(c);
      ctx.addNote(`+${c} CHG`);
    },
  },
  {
    id: 'hybrid_loop_scrap', code: 'HYB-11', name: 'Arc Shredder',
    set: 'loop', sets: ['loop', 'scrap'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [46, 92, 184], hits: [3, 3, 3], tags: ['CHARGE', 'BW', 'HYBRID'],
    params: { tempBw: [5, 10, 18], chargeMult: 1.5 },
    vfx: 'tesla_double_helix', sfx: 'scrap_convert',
    desc: (r) => `<strong>[HIBRIDA]</strong> 3 pulsos. Suma <strong>+${[5, 10, 18][r]} BANDWIDTH</strong> temporal y potencia en <strong>x1.5</strong> el multiplicador obtenido de <strong>CHARGE</strong>.`,
    onBeforeFire(ctx) {
      const bw = ctx.def.params.tempBw[ctx.r];
      ctx.addBandwidth(bw);
      ctx.shot.chargeMultFactor *= ctx.def.params.chargeMult;
      ctx.addNote(`+${bw} BW`);
    },
  },
  {
    id: 'hybrid_loop_dub', code: 'HYB-12', name: 'Echo Capacitor',
    set: 'loop', sets: ['loop', 'dub'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [66, 132, 264], hits: [1, 1, 1], tags: ['CHARGE', 'ECHO', 'HYBRID'],
    params: { charge: [10, 20, 36], absorbRatio: [0.35, 0.65, 1.05] },
    vfx: 'supernova_implosion', sfx: 'dub_bridge',
    desc: (r) => `<strong>[HIBRIDA] [ECHO]</strong> Absorbe el <strong>${[35, 65, 105][r]}%</strong> del dano ECHO previo y libera <strong>+${[10, 20, 36][r]} CHARGE</strong> tras disparar.`,
    onBeforeFire(ctx) {
      const ab = Math.floor(ctx.state.totalEchoDamage * ctx.def.params.absorbRatio[ctx.r]);
      if (ab > 0) ctx.shot.flat += ab;
    },
    onAfterFire(ctx) {
      const c = ctx.def.params.charge[ctx.r];
      ctx.addCharge(c);
      ctx.addNote(`+${c} CHG`);
    },
  },
  {
    id: 'hybrid_sync_scrap', code: 'HYB-13', name: 'Pulse Chain',
    set: 'sync', sets: ['sync', 'scrap'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [44, 88, 176], hits: [2, 2, 2], tags: ['SYNC', 'BW', 'HYBRID'],
    params: { syncAdd: [2, 4, 6], bwScale: [1.5, 2.8, 4.5] },
    vfx: 'chain_snap_dual', sfx: 'sync_finale',
    desc: (r) => `<strong>[HIBRIDA]</strong> 2 pulsos. Continua <strong>SYNC (+${[2, 4, 6][r]})</strong>, suma <strong>${[150, 280, 450][r]}%</strong> de <strong>BANDWIDTH</strong> y +1 Pulso si SYNC >= 4.`,
    onBeforeFire(ctx) {
      ctx.state.syncActive = true;
      const a = ctx.def.params.syncAdd[ctx.r] * ctx.state.syncGainMult;
      ctx.addSync(a);
      ctx.shot.flat += Math.floor(ctx.state.bandwidth * ctx.def.params.bwScale[ctx.r]);
      if (ctx.state.syncStacks >= 4) ctx.shot.hits += 1;
      ctx.addNote(`SYNC +${a}`);
    },
  },
  {
    id: 'hybrid_sync_dub', code: 'HYB-14', name: 'Chorus Bus',
    set: 'sync', sets: ['sync', 'dub'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [64, 128, 256], hits: [1, 1, 1], tags: ['SYNC', 'ECHO', 'HYBRID'],
    params: { syncAdd: [2, 4, 6], multPerSync: [0.35, 0.70, 1.25] },
    vfx: 'twin_echo_waves', sfx: 'dub_finale',
    desc: (r) => `<strong>[HIBRIDA] [ECHO]</strong> Continua <strong>SYNC (+${[2, 4, 6][r]})</strong> y gana <strong>+${[35, 70, 125][r]}% mult</strong> por cada carga SYNC acumulada.`,
    onBeforeFire(ctx) {
      ctx.state.syncActive = true;
      const a = ctx.def.params.syncAdd[ctx.r] * ctx.state.syncGainMult;
      ctx.addSync(a);
      ctx.shot.mult += ctx.state.syncStacks * ctx.def.params.multPerSync[ctx.r];
      ctx.addNote(`SYNC x${ctx.state.syncStacks}`);
    },
  },
  {
    id: 'hybrid_scrap_dub', code: 'HYB-15', name: 'Magnetic Echo',
    set: 'scrap', sets: ['scrap', 'dub'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [52, 104, 208], hits: [2, 2, 2], tags: ['BW', 'ECHO', 'HYBRID'],
    params: { bwScale: [1.5, 2.8, 4.4], absorbRatio: [0.40, 0.70, 1.10] },
    vfx: 'echo_vortex_pillar', sfx: 'scrap_finale',
    excludeFromEchoPool: true,
    desc: (r) => `<strong>[HIBRIDA] [ECHO]</strong> 2 pulsos. Suma <strong>${[150, 280, 440][r]}%</strong> de <strong>BANDWIDTH</strong> y absorbe <strong>${[40, 70, 110][r]}%</strong> del dano ECHO previo.`,
    onBeforeFire(ctx) {
      ctx.shot.flat += Math.floor(ctx.state.bandwidth * ctx.def.params.bwScale[ctx.r]);
      ctx.shot.flat += Math.floor(ctx.state.totalEchoDamage * ctx.def.params.absorbRatio[ctx.r]);
    },
  },
];

export function findHybridBySets(setA, setB) {
  if (!setA || !setB || setA === setB || setA === 'general' || setB === 'general') return null;
  return HYBRID_CARDS.find((c) => c.sets.includes(setA) && c.sets.includes(setB)) || null;
}
