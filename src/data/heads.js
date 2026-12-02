export function getMaxHeadRank() { return 3; }
export function headRankIdx(rank = 1) { return Math.min(Math.max((rank || 1) - 1, 0), 2); }
export function headRankLabel(rank = 1) { return ['MK.I', 'MK.II', 'MK.III'][headRankIdx(rank)]; }

export const OPTICAL_HEADS = [
  {
    id: 'dual_head', code: 'HD-01', name: 'Cabezal Dual', cost: 17, rarity: 4,
    accent: '#5be2ff', accent2: '#ff7cc8',
    params: { extraExec: [1, 1, 2], baseMult: [0, 0.45, 0.65], introMult: [0.25, 0.65, 1.10] },
    shortName: (r = 0) => (r >= 2 ? 'Triple x3' : r === 1 ? 'Dual +45%' : 'Dual x2'),
    desc: (r = 0) => {
      const exec = 1 + [1, 1, 2][r];
      const bm = Math.round([0, 0.45, 0.65][r] * 100);
      const im = Math.round([0.25, 0.65, 1.10][r] * 100);
      return `La cinta en este slot se activa <strong>${exec} veces</strong>${bm ? ` con <strong>+${bm}% mult</strong>` : ''}. Si esta en <strong>[INTRO]</strong>, gana ademas <strong>+${im}% mult</strong>.`;
    },
    mkSummary: (r = 0) => `${1 + [1, 1, 2][r]}x act${r > 0 ? ` · +${Math.round([0, 0.45, 0.65][r] * 100)}%` : ''}`,
    glyph: `<polygon points="18,22 30,32 18,42" class="hd-core"/><polygon points="32,22 44,32 32,42" class="hd-acc"/>`,
    getExtraExecutions(ctx) {
      return this.params.extraExec[ctx.hr] ?? 1;
    },
    onBeforeFire(ctx) {
      const bm = this.params.baseMult[ctx.hr];
      if (bm > 0) { ctx.shot.mult += bm; ctx.addNote(`Dual +${Math.round(bm * 100)}%`); }
      if (ctx.isIntro) { const im = this.params.introMult[ctx.hr]; ctx.shot.mult += im; ctx.addNote(`Intro +${Math.round(im * 100)}%`); }
    },
  },
  {
    id: 'rewind_head', code: 'HD-02', name: 'Rebobinador', cost: 13, rarity: 3,
    accent: '#a77dff', accent2: '#4ceeff',
    params: { rewindCount: [1, 1, 2], rewindMult: [0, 0.45, 0.80] },
    shortName: (r = 0) => (r >= 2 ? 'Rewind 2x' : r === 1 ? 'Rewind +45%' : 'Regresa 1x'),
    desc: (r = 0) => {
      const cnt = [1, 1, 2][r];
      const bm = Math.round([0, 0.45, 0.80][r] * 100);
      return `Tras activar este slot, <strong>regresa y reactiva la cinta anterior ${cnt}x</strong>${bm ? ` otorgandole <strong>+${bm}% mult</strong>` : ''} (sin bucles infinitos).`;
    },
    mkSummary: (r = 0) => `${[1, 1, 2][r]}x eco${r > 0 ? ` · +${Math.round([0, 0.45, 0.80][r] * 100)}%` : ''}`,
    glyph: `<path d="M44 34 A13 13 0 1 1 32 19" class="hd-core"/><polyline points="26,14 32,19 26,24" class="hd-acc"/>`,
    onAfterSlotExecutions(ctx) {
      const flagKey = `rewind_used_${ctx.slot}`;
      if (ctx.state.usedFlags[flagKey] || ctx.lastFiredOrderIdx === -1) return;
      ctx.state.usedFlags[flagKey] = true;
      const rewindCount = this.params.rewindCount[ctx.hr] || 1;
      const rewindMult = this.params.rewindMult[ctx.hr] || 0;
      ctx.retriggerPreviousSlot({ count: rewindCount, bonusMult: rewindMult });
    },
  },
  {
    id: 'outro_amp_head', code: 'HD-03', name: 'Cierre Escalar', cost: 16, rarity: 4,
    accent: '#facc15', accent2: '#ff7cc8',
    params: { tiers: [[1.5, 2, 3, 4], [2, 3, 4.2, 5.5], [2.5, 4, 5.5, 7.5]] },
    shortName: (r = 0) => `Final x${[4, 5.5, 7.5][r]}`,
    desc: (r = 0) => {
      const t = [[1.5, 2, 3, 4], [2, 3, 4.2, 5.5], [2.5, 4, 5.5, 7.5]][r];
      return `Si la cinta <strong>termina en este slot</strong> (ultima carta), multiplica su output <strong>x${t[0]} / x${t[1]} / x${t[2]} / x${t[3]}</strong> segun slots previos activos.`;
    },
    mkSummary: (r = 0) => `hasta x${[4, 5.5, 7.5][r]}`,
    glyph: `<polyline points="17,41 25,33 32,37 45,21" class="hd-core"/><polyline points="37,21 45,21 45,29" class="hd-acc"/>`,
    onModifyDamage(ctx) {
      if (!ctx.isOutro) return;
      const p = ctx.state.prevSlotsFired;
      const tierTable = this.params.tiers[ctx.hr];
      const factor = p >= 4 ? tierTable[3] : p === 3 ? tierTable[2] : p === 2 ? tierTable[1] : tierTable[0];
      ctx.shot.output *= factor;
      ctx.shot.displayMult *= factor;
      ctx.addNote(`Cierre x${factor}`);
    },
  },
  {
    id: 'prism_pass_head', code: 'HD-04', name: 'Lente Relevo', cost: 12, rarity: 3,
    accent: '#5be2ff', accent2: '#a77dff',
    params: { passRatio: [1.0, 1.35, 1.75], minPass: [0.5, 0.85, 1.25] },
    shortName: (r = 0) => `Pasa ${Math.round([100, 135, 175][r])}%`,
    desc: (r = 0) => `La carta de este slot hace dano <strong>x1</strong>, pero <strong>transfiere el ${Math.round([100, 135, 175][r])}% de su multiplicador</strong> a la siguiente carta <strong>SIGNAL</strong>.`,
    mkSummary: (r = 0) => `${Math.round([100, 135, 175][r])}% mult`,
    glyph: `<polygon points="24,20 38,32 24,44" class="hd-core"/><line x1="38" y1="32" x2="48" y2="32" class="hd-acc"/><polyline points="43,27 48,32 43,37" class="hd-acc"/>`,
    onTransformMult(ctx) {
      const passed = Math.max(this.params.minPass[ctx.hr], ctx.shot.effectiveMult * this.params.passRatio[ctx.hr]);
      ctx.state.nextSignalMult += passed;
      ctx.addNote(`Pasa +${Math.round(passed * 100)}%`);
      ctx.shot.effectiveMult = 0;
    },
  },
  {
    id: 'gold_read_head', code: 'HD-05', name: 'Lector Dorado', cost: 9, rarity: 2,
    accent: '#ffd269', accent2: '#45ebd0',
    params: { credits: [3, 5, 8] },
    shortName: (r = 0) => `+${[3, 5, 8][r]} CR`,
    desc: (r = 0) => `Otorga <strong>+${[3, 5, 8][r]} CR</strong> cada vez que este slot se activa en combate (maximo 2 veces por pista).`,
    mkSummary: (r = 0) => `+${[3, 5, 8][r]} CR/act`,
    glyph: `<circle cx="32" cy="32" r="11" class="hd-core"/><path d="M32 24 V40 M28 28 H36 M28 36 H36" class="hd-acc"/>`,
    onBeforeSlot(ctx) {
      const key = `gold_head_${ctx.slot}`;
      const used = ctx.state.slotProcs[key] || 0;
      if (used < 2) {
        const cr = this.params.credits[ctx.hr];
        ctx.state.slotProcs[key] = used + 1;
        ctx.state.creditsEarned += cr;
        ctx.addNote(`Lector +${cr} CR`);
      }
    },
  },
  {
    id: 'gain_coil_head', code: 'HD-06', name: 'Bobina Gain', cost: 9, rarity: 2,
    accent: '#45ebd0', accent2: '#6eb2ff',
    params: { gain: [20, 38, 64], permGain: [2, 4, 7] },
    shortName: (r = 0) => `+${[20, 38, 64][r]} GAIN`,
    desc: (r = 0) => `Antes de activar este slot otorga <strong>+${[20, 38, 64][r]} GAIN</strong>. Si el slot emite 500+ LM, ganas ademas <strong>+${[2, 4, 7][r]} GAIN permanente</strong>.`,
    mkSummary: (r = 0) => `+${[20, 38, 64][r]} GN (+${[2, 4, 7][r]} perm)`,
    glyph: `<path d="M18 38 V30 M25 38 V24 M32 38 V19 M39 38 V26 M46 38 V32" class="hd-core"/>`,
    onBeforeSlot(ctx) {
      const g = ctx.addGain(this.params.gain[ctx.hr]);
      ctx.addNote(`Bobina +${g} GAIN`);
    },
    onAfterFire(ctx) {
      if (ctx.shot.output >= 500) {
        const pg = this.params.permGain[ctx.hr];
        ctx.state.permGainEarned += pg;
        ctx.addNote(`+${pg} GAIN perm`);
      }
    },
  },
  {
    id: 'charge_cap_head', code: 'HD-07', name: 'Condensador', cost: 9, rarity: 2,
    accent: '#a77dff', accent2: '#5be2ff',
    params: { charge: [8, 15, 25] },
    shortName: (r = 0) => `+${[8, 15, 25][r]} CHG`,
    desc: (r = 0) => `Inyecta <strong>+${[8, 15, 25][r]} CHARGE</strong> (+${[80, 150, 250][r]}% mult base al proximo SIGNAL) justo antes de disparar este slot.`,
    mkSummary: (r = 0) => `+${[8, 15, 25][r]} CHARGE`,
    glyph: `<polygon points="34,16 23,33 32,33 29,48 41,30 32,30" class="hd-core"/>`,
    onBeforeSlot(ctx) {
      const c = this.params.charge[ctx.hr];
      ctx.addCharge(c);
      ctx.addNote(`Condensador +${c} CHG`);
    },
  },
  {
    id: 'pulse_split_head', code: 'HD-08', name: 'Divisor Pulsos', cost: 12, rarity: 3,
    accent: '#38bdf8', accent2: '#45ebd0',
    params: { extraHits: [2, 3, 5] },
    shortName: (r = 0) => `+${[2, 3, 5][r]} Hits`,
    desc: (r = 0) => `Cualquier carta <strong>SIGNAL</strong> colocada en este slot dispara <strong>+${[2, 3, 5][r]} Pulsos (Hits)</strong> adicionales.`,
    mkSummary: (r = 0) => `+${[2, 3, 5][r]} Hits`,
    glyph: `<circle cx="24" cy="32" r="4" class="hd-core"/><line x1="28" y1="32" x2="44" y2="22" class="hd-acc"/><line x1="28" y1="32" x2="45" y2="32" class="hd-core"/><line x1="28" y1="32" x2="44" y2="42" class="hd-acc"/>`,
    onBeforeFire(ctx) {
      const eh = this.params.extraHits[ctx.hr];
      ctx.shot.hits += eh;
      ctx.addNote(`+${eh} Hits`);
    },
  },
  {
    id: 'sync_anchor_head', code: 'HD-09', name: 'Ancla SYNC', cost: 8, rarity: 2,
    accent: '#ff9c52', accent2: '#ff62b0',
    params: { syncAdd: [2, 4, 7] },
    preserveSync: true,
    shortName: (r = 0) => `SYNC +${[2, 4, 7][r]}`,
    desc: (r = 0) => `Inicia o mantiene activa la cadena <strong>SYNC</strong> (<strong>+${[2, 4, 7][r]} cargas</strong>) incluso si hubo un FILTER o hueco antes.`,
    mkSummary: (r = 0) => `+${[2, 4, 7][r]} SYNC`,
    glyph: `<rect x="17" y="26" width="14" height="12" rx="6" class="hd-core"/><rect x="33" y="26" width="14" height="12" rx="6" class="hd-acc"/>`,
    onBeforeSlot(ctx) {
      const sa = this.params.syncAdd[ctx.hr];
      ctx.state.syncActive = true;
      ctx.addSync(sa * ctx.state.syncGainMult);
      ctx.addNote(`Ancla SYNC +${sa}`);
    },
  },
  {
    id: 'echo_mirror_head', code: 'HD-10', name: 'Resonador Eco', cost: 11, rarity: 3,
    accent: '#ffd269', accent2: '#c484ff',
    params: { echoMult: [0.65, 1.15, 1.85] },
    shortName: (r = 0) => `Eco +${Math.round([65, 115, 185][r])}%`,
    desc: (r = 0) => `Al disparar este slot, otorga <strong>+${Math.round([65, 115, 185][r])}% mult [ECHO]</strong> a todas las cartas del <strong>mismo Set</strong> a su derecha.`,
    mkSummary: (r = 0) => `+${Math.round([65, 115, 185][r])}% ECHO`,
    glyph: `<circle cx="28" cy="32" r="7" class="hd-core"/><path d="M38 22 A14 14 0 0 1 38 42 M43 18 A20 20 0 0 1 43 46" class="hd-acc"/>`,
    onAfterFilter(ctx) {
      const em = this.params.echoMult[ctx.hr];
      ctx.getCardSets(ctx.def).forEach((s) => { ctx.state.setEchoBonus[s] = (ctx.state.setEchoBonus[s] || 0) + em; });
      ctx.addNote(`Eco +${Math.round(em * 100)}%`);
    },
    onAfterFire(ctx) {
      const em = this.params.echoMult[ctx.hr];
      ctx.getCardSets(ctx.def).forEach((s) => { ctx.state.setEchoBonus[s] = (ctx.state.setEchoBonus[s] || 0) + em; });
    },
  },
  {
    id: 'intro_override_head', code: 'HD-11', name: 'Cabezal Intro', cost: 8, rarity: 2,
    accent: '#5be2ff', accent2: '#ffffff',
    params: { bonusMult: [0, 0.40, 0.85] },
    overrideIntro: true,
    shortName: (r = 0) => (r > 0 ? `INTRO +${Math.round([0, 40, 85][r])}%` : 'Es INTRO'),
    desc: (r = 0) => `Este slot cuenta siempre como <strong>[INTRO]</strong> sin importar su posicion${r > 0 ? ` y gana <strong>+${Math.round([0, 40, 85][r])}% mult</strong>` : ''}.`,
    mkSummary: (r = 0) => (r > 0 ? `INTRO · +${Math.round([0, 40, 85][r])}%` : 'Fuerza INTRO'),
    glyph: `<line x1="20" y1="20" x2="20" y2="44" class="hd-acc"/><polygon points="26,21 46,32 26,43" class="hd-core"/>`,
    onBeforeFire(ctx) {
      const bm = this.params.bonusMult[ctx.hr];
      if (bm > 0) { ctx.shot.mult += bm; ctx.addNote(`Intro +${Math.round(bm * 100)}%`); }
    },
  },
  {
    id: 'outro_override_head', code: 'HD-12', name: 'Cabezal Outro', cost: 8, rarity: 2,
    accent: '#ff7cc8', accent2: '#ffd269',
    params: { bonusMult: [0, 0.40, 0.85] },
    overrideOutro: true,
    shortName: (r = 0) => (r > 0 ? `OUTRO +${Math.round([0, 40, 85][r])}%` : 'Es OUTRO'),
    desc: (r = 0) => `Este slot cuenta siempre como <strong>[OUTRO]</strong> sin importar su posicion${r > 0 ? ` y gana <strong>+${Math.round([0, 40, 85][r])}% mult</strong>` : ''}.`,
    mkSummary: (r = 0) => (r > 0 ? `OUTRO · +${Math.round([0, 40, 85][r])}%` : 'Fuerza OUTRO'),
    glyph: `<polygon points="18,21 38,32 18,43" class="hd-core"/><line x1="44" y1="20" x2="44" y2="44" class="hd-acc"/>`,
    onBeforeFire(ctx) {
      const bm = this.params.bonusMult[ctx.hr];
      if (bm > 0) { ctx.shot.mult += bm; ctx.addNote(`Outro +${Math.round(bm * 100)}%`); }
    },
  },
  {
    id: 'overclock_burn_head', code: 'HD-13', name: 'Laser Overclock', cost: 12, rarity: 3,
    accent: '#c084fc', accent2: '#ff7cc8',
    params: { mult: [1.30, 2.10, 3.20] },
    shortName: (r = 0) => `+${Math.round([130, 210, 320][r])}% 2*+`,
    desc: (r = 0) => `Otorga <strong>+${Math.round([130, 210, 320][r])}% multiplicador</strong> a este slot si la carta es de rareza <strong>2* o superior</strong>.`,
    mkSummary: (r = 0) => `+${Math.round([130, 210, 320][r])}% (2*+)`,
    glyph: `<path d="M32 16 L36 28 L48 32 L36 36 L32 48 L28 36 L16 32 L28 28 Z" class="hd-core"/>`,
    onBeforeFire(ctx) {
      if (ctx.isHybridCard(ctx.def) || (ctx.inst.rarity || ctx.def.rarity || 1) >= 2) {
        const om = this.params.mult[ctx.hr];
        ctx.shot.mult += om;
        ctx.addNote(`Overclock +${Math.round(om * 100)}%`);
      }
    },
  },
  {
    id: 'cascade_lens_head', code: 'HD-14', name: 'Lente Cascada', cost: 15, rarity: 4,
    accent: '#4be2f2', accent2: '#ffd269',
    params: { ratio: [0.55, 0.80, 1.15] },
    shortName: (r = 0) => `${Math.round([55, 80, 115][r])}% Relevo`,
    desc: (r = 0) => `Transfiere el <strong>${Math.round([55, 80, 115][r])}% del dano final</strong> de este slot como dano plano a la siguiente carta <strong>SIGNAL</strong>.`,
    mkSummary: (r = 0) => `${Math.round([55, 80, 115][r])}% relevo`,
    glyph: `<polyline points="17,24 27,32 17,40" class="hd-core"/><polyline points="28,24 38,32 28,40" class="hd-acc"/><polyline points="39,24 49,32 39,40" class="hd-core"/>`,
    onAfterFire(ctx) {
      const c = Math.floor(ctx.shot.output * this.params.ratio[ctx.hr]);
      ctx.state.nextSignalFlat += c;
      ctx.addNote(`Cascada +${c}`);
    },
  },
  {
    id: 'bandwidth_amp_head', code: 'HD-15', name: 'Amplificador BW', cost: 10, rarity: 2,
    accent: '#ff8e52', accent2: '#4be2f2',
    params: { tempBw: [6, 11, 18] },
    shortName: (r = 0) => `+${[6, 11, 18][r]} BW`,
    desc: (r = 0) => `Anade <strong>+${[6, 11, 18][r]} BANDWIDTH</strong> temporal antes de activar este slot (cada 10 BW otorga +1 Hit global).`,
    mkSummary: (r = 0) => `+${[6, 11, 18][r]} BW temp`,
    glyph: `<rect x="17" y="34" width="6" height="10" rx="1.5" class="hd-core"/><rect x="29" y="26" width="6" height="18" rx="1.5" class="hd-acc"/><rect x="41" y="18" width="6" height="26" rx="1.5" class="hd-core"/>`,
    onBeforeSlot(ctx) {
      const bw = this.params.tempBw[ctx.hr];
      ctx.addBandwidth(bw);
      ctx.addNote(`Amp +${bw} BW`);
    },
  },
  {
    id: 'prism_battery_head', code: 'HD-16', name: 'Bateria Prisma', cost: 13, rarity: 3,
    accent: '#a77dff', accent2: '#ffd269',
    params: { retainRatio: [0.40, 0.60, 0.80] },
    shortName: (r = 0) => `Retiene ${Math.round([40, 60, 80][r])}%`,
    desc: (r = 0) => `Tras disparar esta cinta, conserva el <strong>${Math.round([40, 60, 80][r])}% del CHARGE</strong> acumulado en lugar de descargarlo a cero.`,
    mkSummary: (r = 0) => `Retiene ${Math.round([40, 60, 80][r])}% CHG`,
    glyph: `<rect x="20" y="20" width="24" height="28" rx="4" class="hd-core"/><rect x="27" y="15" width="10" height="5" rx="1.5" class="hd-acc"/><polyline points="34,26 27,35 33,35 30,43 37,33 31,33" class="hd-acc"/>`,
    onBeforeFire(ctx) {
      ctx.shot.retainChargeRatio = Math.max(ctx.shot.retainChargeRatio, this.params.retainRatio[ctx.hr]);
    },
  },
  {
    id: 'filter_overdrive_head', code: 'HD-17', name: 'Acelerador Filtro', cost: 12, rarity: 3,
    accent: '#45ebd0', accent2: '#c084fc',
    params: { globalMult: [0.30, 0.55, 0.90], gain: [8, 16, 28] },
    shortName: (r = 0) => `FLT +${Math.round([30, 55, 90][r])}%`,
    desc: (r = 0) => `Si la cinta en este slot es <strong>FILTER</strong>, suma ademas <strong>+${Math.round([30, 55, 90][r])}% mult global</strong> y <strong>+${[8, 16, 28][r]} GAIN</strong>.`,
    mkSummary: (r = 0) => `+${Math.round([30, 55, 90][r])}% · +${[8, 16, 28][r]} GN`,
    glyph: `<polygon points="18,20 46,20 35,33 35,45 29,42 29,33" class="hd-core"/><line x1="22" y1="15" x2="42" y2="15" class="hd-acc"/>`,
    onAfterFilter(ctx) {
      const gm = this.params.globalMult[ctx.hr];
      const gn = ctx.addGain(this.params.gain[ctx.hr]);
      ctx.state.globalMult += gm;
      ctx.addNote(`Acel. +${Math.round(gm * 100)}% / +${gn} GN`);
    },
  },
  {
    id: 'spectrum_prism_head', code: 'HD-18', name: 'Prisma Espectral', cost: 16, rarity: 4,
    accent: '#5be2ff', accent2: '#facc15',
    params: { perSetMult: [0.35, 0.60, 0.95] },
    shortName: (r = 0) => `+${Math.round([35, 60, 95][r])}%/Set`,
    desc: (r = 0) => `Otorga <strong>+${Math.round([35, 60, 95][r])}% multiplicador</strong> a este slot por cada <strong>Set distinto</strong> presente en tu Deck activo.`,
    mkSummary: (r = 0) => `+${Math.round([35, 60, 95][r])}% x Set`,
    glyph: `<polygon points="32,15 48,44 16,44" class="hd-core"/><line x1="15" y1="30" x2="25" y2="30" class="hd-acc"/><line x1="39" y1="27" x2="50" y2="22" class="hd-acc"/><line x1="41" y1="34" x2="50" y2="38" class="hd-acc"/>`,
    onBeforeFire(ctx) {
      const sm = ctx.state.distinctSetCount * this.params.perSetMult[ctx.hr];
      ctx.shot.mult += sm;
      ctx.addNote(`Espectro x${ctx.state.distinctSetCount} (+${Math.round(sm * 100)}%)`);
    },
  },
  {
    id: 'scrap_recycler_head', code: 'HD-19', name: 'Reciclador Mag.', cost: 9, rarity: 2,
    accent: '#ff8e52', accent2: '#ffd269',
    params: { bwFlatRatio: [0.30, 0.55, 0.90], permBw: [1, 2, 4] },
    shortName: (r = 0) => `BW -> +${Math.round([30, 55, 90][r])}%`,
    desc: (r = 0) => `Anade el <strong>${Math.round([30, 55, 90][r])}% de tu BANDWIDTH</strong> como dano plano aqui. Si emite 400+ LM, ganas <strong>+${[1, 2, 4][r]} BW permanente</strong>.`,
    mkSummary: (r = 0) => `${Math.round([30, 55, 90][r])}% BW · +${[1, 2, 4][r]} perm`,
    glyph: `<path d="M22 25 L32 17 L42 25 M43 37 L32 47 L21 37" class="hd-core"/><circle cx="32" cy="32" r="5" class="hd-acc"/>`,
    onBeforeFire(ctx) {
      if (ctx.state.bandwidth > 0) {
        const bf = Math.floor(ctx.state.bandwidth * this.params.bwFlatRatio[ctx.hr]);
        ctx.shot.flat += bf;
        ctx.addNote(`Reciclador +${bf}`);
      }
    },
    onAfterFire(ctx) {
      if (ctx.shot.output >= 400) {
        const pbw = this.params.permBw[ctx.hr];
        ctx.state.permBwEarned += pbw;
        ctx.addNote(`+${pbw} BW perm`);
      }
    },
  },
  {
    id: 'chronos_loop_head', code: 'HD-20', name: 'Nucleo Cronos', cost: 18, rarity: 4,
    accent: '#facc15', accent2: '#5be2ff',
    params: { perPrevMult: [0.14, 0.24, 0.38], bonusHits: [1, 1, 2] },
    shortName: (r = 0) => `+${Math.round([14, 24, 38][r])}%/Act`,
    desc: (r = 0) => `Gana <strong>+${Math.round([14, 24, 38][r])}% mult</strong> por cada activacion previa en el combate. Si hubo 4+ activaciones previas, suma <strong>+${[1, 1, 2][r]} Hits</strong>.`,
    mkSummary: (r = 0) => `+${Math.round([14, 24, 38][r])}%/act · +${[1, 1, 2][r]}H`,
    glyph: `<circle cx="32" cy="32" r="14" class="hd-core"/><polyline points="32,22 32,32 40,36" class="hd-acc"/><circle cx="32" cy="18" r="2" class="hd-acc"/><circle cx="46" cy="32" r="2" class="hd-acc"/>`,
    onBeforeFire(ctx) {
      const cm = ctx.state.prevActivations * this.params.perPrevMult[ctx.hr];
      if (cm > 0) { ctx.shot.mult += cm; ctx.addNote(`Cronos +${Math.round(cm * 100)}%`); }
      if (ctx.state.prevActivations >= 4) { const bh = this.params.bonusHits[ctx.hr]; ctx.shot.hits += bh; ctx.addNote(`+${bh}H`); }
    },
  },
];

export const HEAD_MAP = Object.fromEntries(OPTICAL_HEADS.map((h) => [h.id, h]));
export function getHeadDef(id) { return HEAD_MAP[id] || null; }

export function getHeadShortName(headId, rank = 1) {
  const def = getHeadDef(headId);
  if (!def) return '';
  const r = headRankIdx(rank);
  return typeof def.shortName === 'function' ? def.shortName(r) : def.shortName;
}

export function getHeadDesc(headId, rank = 1) {
  const def = getHeadDef(headId);
  if (!def) return '';
  const r = headRankIdx(rank);
  return typeof def.desc === 'function' ? def.desc(r) : def.desc;
}

export function renderHeadIconSvg(headId) {
  const def = getHeadDef(headId);
  if (!def) return '';
  return `<svg class="head-icon-svg" viewBox="0 0 64 64" fill="none" stroke-linecap="round" stroke-linejoin="round" style="--hd-c1:${def.accent}; --hd-c2:${def.accent2};"><circle cx="32" cy="32" r="28" class="hd-ring-outer"/><circle cx="32" cy="32" r="22" class="hd-ring-inner" stroke-dasharray="5 3"/>${def.glyph}</svg>`;
}
