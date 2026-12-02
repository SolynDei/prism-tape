export const GAIN_CARDS = [
  {
    id: 'analog_amp', code: 'AMP-01', name: 'Analog Amp', set: 'gain', type: 'SIGNAL', rarity: 1, tier: 1, cost: 2,
    base: [38, 76, 152], hits: [1, 1, 1], tags: ['GAIN'],
    params: { gain: [12, 24, 48] },
    vfx: 'eq_bars_sonic', sfx: 'amp_punch',
    desc: (r) => `Antes de emitir gana <strong>+${[12, 24, 48][r]} GAIN</strong> (+1 Lumen por cada pulso esta ronda).`,
    onBeforeFire(ctx) {
      const g = ctx.addGain(ctx.def.params.gain[ctx.r]);
      ctx.addNote(`+${g} GAIN`);
    },
  },
  {
    id: 'deep_calibration', code: 'AMP-02', name: 'Deep Calibration', set: 'gain', type: 'SIGNAL', rarity: 2, tier: 2, cost: 3,
    base: [28, 56, 112], hits: [1, 1, 1], tags: ['GAIN', 'PERM'],
    params: { permGain: [5, 10, 18] },
    vfx: 'reticle_lock_strike', sfx: 'deep_sub',
    desc: (r) => `Antes de emitir gana <strong>+${[5, 10, 18][r]} GAIN permanente</strong> para toda la partida.`,
    onBeforeFire(ctx) {
      const pg = ctx.def.params.permGain[ctx.r];
      ctx.state.permGainEarned += pg;
      ctx.addGain(pg);
      ctx.addNote(`+${pg} perm`);
    },
  },
  {
    id: 'pre_amp_bus', code: 'AMP-03', name: 'Pre-Amp Bus', set: 'gain', type: 'FILTER', rarity: 2, tier: 2, cost: 3,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['GAIN'],
    params: { onSignalGain: [12, 24, 48] },
    vfx: 'rail_bus_surge', sfx: 'amp_bus',
    filterBadge: (r) => `+${[12, 24, 48][r]} GN`,
    desc: (r) => `Todas las cartas <strong>SIGNAL</strong> ganan <strong>+${[12, 24, 48][r]} GAIN</strong> antes de disparar esta ronda.`,
    onFilter(ctx) {
      const v = ctx.def.params.onSignalGain[ctx.r];
      ctx.state.preAmpGain += v;
      return `+${v} GAIN por SIGNAL`;
    },
  },
  {
    id: 'harmonic_boost', code: 'AMP-04', name: 'Harmonic Boost', set: 'gain', type: 'FILTER', rarity: 3, tier: 3, cost: 4,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['INTRO', 'GAIN'],
    params: { amp: [0.30, 0.60, 1.20], introAmp: [0.45, 0.90, 1.80] },
    vfx: 'sine_wave_ribbon', sfx: 'harmonic_swell',
    filterBadge: (r, isIntro) => `+${Math.round((isIntro ? [0.45, 0.90, 1.80][r] : [0.30, 0.60, 1.20][r]) * 100)}% GN`,
    desc: (r) => `Amplifica toda obtencion de GAIN en <strong>+${[30, 60, 120][r]}%</strong>. <strong>[INTRO]</strong>: <strong>+${[45, 90, 180][r]}%</strong>.`,
    onFilter(ctx) {
      const v = ctx.isIntro ? ctx.def.params.introAmp[ctx.r] : ctx.def.params.amp[ctx.r];
      ctx.state.gainAmp += v;
      return `+${Math.round(v * 100)}% GAIN amp`;
    },
  },
  {
    id: 'feedback_doubler', code: 'AMP-05', name: 'Feedback Doubler', set: 'gain', type: 'FILTER', rarity: 3, tier: 3, cost: 5,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['GAIN'],
    params: { multGain: [0.35, 0.70, 1.30] },
    vfx: 'double_chevron_pulse', sfx: 'amp_doubler',
    filterBadge: (r) => `x${(1 + [0.35, 0.70, 1.30][r]).toFixed(2)} GN`,
    desc: (r) => `Multiplica tu <strong>GAIN</strong> actual en <strong>+${[35, 70, 130][r]}%</strong>.`,
    onFilter(ctx) {
      const a = ctx.addGain(Math.floor(ctx.state.gain * ctx.def.params.multGain[ctx.r]));
      return `GAIN +${a}`;
    },
  },
  {
    id: 'five_track_array', code: 'AMP-06', name: 'Five-Track Array', set: 'gain', type: 'SIGNAL', rarity: 3, tier: 3, cost: 5,
    base: [16, 32, 64], hits: [5, 5, 5], tags: ['GAIN', 'MULTI'],
    params: { per10Gain: [10, 20, 40] },
    vfx: 'five_laser_tracks', sfx: 'rapid_burst',
    desc: (r) => `5 pulsos. Gana <strong>+${[10, 20, 40][r]}</strong> Lumens planos por cada 10 de <strong>GAIN</strong> actual.`,
    onBeforeFire(ctx) {
      ctx.shot.flat += Math.floor(ctx.state.gain / 10) * ctx.def.params.per10Gain[ctx.r];
    },
  },
  {
    id: 'strobe_splitter', code: 'AMP-07', name: 'Strobe Splitter', set: 'gain', type: 'SIGNAL', rarity: 4, tier: 4, cost: 7,
    base: [34, 68, 136], hits: [2, 2, 2], tags: ['GAIN', 'FINISHER'],
    params: { gainPerHit: 14 },
    vfx: 'radial_strobe_shards', sfx: 'strobe_blast',
    desc: () => `2 pulsos base. Gana <strong>+1 Pulso (Hit)</strong> adicional por cada <strong>14 de GAIN</strong> actual.`,
    onBeforeFire(ctx) {
      ctx.shot.hits += Math.floor(ctx.state.gain / ctx.def.params.gainPerHit);
    },
  },
];
