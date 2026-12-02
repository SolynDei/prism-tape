// ============================================================================
// PRISM TAPE // Registro Declarativo de Modificadores / Grabados de Carta
// Consumibles arrastrables sobre cualquier carta para alterarla toda la run.
// Agregar un nuevo modificador solo requiere anadir su objeto aqui.
// ============================================================================

export const CARD_MODS = [
  {
    id: 'chrome_etch',
    name: 'Grabado Cromado',
    shortLabel: '+1 HIT',
    cost: 6,
    rarity: 2,
    accent: '#38bdf8',
    glyph: `<polygon points="12,3 20,12 12,21 4,12" fill="currentColor" fill-opacity="0.16"/><line x1="12" y1="6.5" x2="12" y2="17.5"/><line x1="8" y1="12" x2="16" y2="12"/>`,
    desc: 'Anade <strong>+1 Pulso (Hit)</strong> permanente cada vez que esta cinta dispara.',
    onBeforeFire(ctx) {
      ctx.shot.hits += 1;
      ctx.addNote('Cromo +1H');
    },
  },
  {
    id: 'holo_prism',
    name: 'Laminado Prisma',
    shortLabel: 'HOLO',
    cost: 6,
    rarity: 2,
    accent: '#5be2ff',
    glyph: `<polygon points="12,3.5 21,19 3,19" fill="currentColor" fill-opacity="0.16"/><line x1="12" y1="3.5" x2="15.5" y2="19"/><line x1="12" y1="3.5" x2="8.5" y2="19"/>`,
    desc: 'Otorga <strong>+55% mult</strong> adicional cada vez que esta cinta emite.',
    onBeforeFire(ctx) {
      ctx.shot.mult += 0.55;
      ctx.addNote('Holo +55%');
    },
  },
  {
    id: 'gold_foil',
    name: 'Grabado Dorado',
    shortLabel: 'ORO',
    cost: 5,
    rarity: 2,
    accent: '#fde047',
    glyph: `<polygon points="8,3 16,3 21,8 21,16 16,21 8,21 3,16 3,8" fill="currentColor" fill-opacity="0.18"/><circle cx="12" cy="12" r="4"/><line x1="12" y1="6.5" x2="12" y2="17.5"/>`,
    desc: 'Genera <strong>+2 CR</strong> cada vez que esta cinta se activa (max 2 veces por pista).',
    onBeforeSlot(ctx) {
      const key = `mod_gold_${ctx.slot}`;
      const used = ctx.state.slotProcs[key] || 0;
      if (used < 2) {
        ctx.state.slotProcs[key] = used + 1;
        ctx.state.creditsEarned += 2;
        ctx.addNote('Oro +2 CR');
      }
    },
  },
  {
    id: 'magnetic_seal',
    name: 'Sello Magnetico',
    shortLabel: 'SCRAP',
    cost: 4,
    rarity: 1,
    accent: '#ff8e52',
    glyph: `<path d="M6 5 V13 A6 6 0 0 0 18 13 V5" fill="none"/><line x1="4" y1="7" x2="8" y2="7"/><line x1="16" y1="7" x2="20" y2="7"/><polygon points="12,10 15,15 9,15" fill="currentColor" fill-opacity="0.35"/>`,
    desc: 'Anade <strong>[SCRAP]</strong> a esta carta: al venderla en EJECT otorga <strong>+12 BANDWIDTH permanente</strong>.',
    onEject(run, card, { def, log }) {
      const bonus = 12 * (card.rank || 1);
      run.permBandwidth = Math.min(9999, (run.permBandwidth || 0) + bonus);
      log(`[SELLO SCRAP] ${def?.name || 'Cinta'} -> +${bonus} BW perm`);
    },
  },
  {
    id: 'intro_tag',
    name: 'Etiqueta INTRO',
    shortLabel: 'INTRO',
    cost: 5,
    rarity: 2,
    accent: '#5be2ff',
    overrideIntro: true,
    glyph: `<line x1="5" y1="5" x2="5" y2="19" stroke-width="2.4"/><polygon points="9,6 20,12 9,18" fill="currentColor" fill-opacity="0.24"/>`,
    desc: 'Esta carta siempre cuenta como <strong>[INTRO]</strong> sin importar su slot y gana <strong>+20% mult</strong>.',
    onBeforeFire(ctx) {
      ctx.shot.mult += 0.20;
      ctx.addNote('Etiq. INTRO');
    },
  },
  {
    id: 'outro_tag',
    name: 'Etiqueta OUTRO',
    shortLabel: 'OUTRO',
    cost: 5,
    rarity: 2,
    accent: '#ff7cc8',
    overrideOutro: true,
    glyph: `<polygon points="4,6 15,12 4,18" fill="currentColor" fill-opacity="0.24"/><line x1="19" y1="5" x2="19" y2="19" stroke-width="2.4"/>`,
    desc: 'Esta carta siempre cuenta como <strong>[OUTRO]</strong> sin importar su slot y gana <strong>+20% mult</strong>.',
    onBeforeFire(ctx) {
      ctx.shot.mult += 0.20;
      ctx.addNote('Etiq. OUTRO');
    },
  },
  {
    id: 'echo_etch',
    name: 'Cinta Resonante',
    shortLabel: 'ECHO',
    cost: 6,
    rarity: 2,
    accent: '#45ebd0',
    grantEchoTag: true,
    glyph: `<circle cx="12" cy="12" r="3" fill="currentColor" fill-opacity="0.3"/><path d="M7.5 7.5 A6.5 6.5 0 0 0 7.5 16.5"/><path d="M16.5 7.5 A6.5 6.5 0 0 1 16.5 16.5"/><path d="M4.5 4.5 A10.5 10.5 0 0 0 4.5 19.5" stroke-opacity="0.6"/><path d="M19.5 4.5 A10.5 10.5 0 0 1 19.5 19.5" stroke-opacity="0.6"/>`,
    desc: 'Anade <strong>[ECHO]</strong> a la carta, otorga <strong>+18 GAIN</strong> antes de disparar y suma su dano al pozo ECHO.',
    onBeforeSlot(ctx) {
      const g = ctx.addGain(18);
      ctx.addNote(`Reson. +${g} GN`);
    },
  },
  {
    id: 'charge_coat',
    name: 'Capa Voltaica',
    shortLabel: '+6 CHG',
    cost: 6,
    rarity: 3,
    accent: '#a77dff',
    unlockCondition: { id: 'mod_charge_coat', text: 'Genera 25 CHARGE en un combate' },
    glyph: `<polygon points="13.5,2.5 5.5,13 11.5,13 10.5,21.5 18.5,11 12.5,11" fill="currentColor" fill-opacity="0.28"/>`,
    desc: 'Inyecta <strong>+6 CHARGE</strong> justo antes de activar esta cinta.',
    onBeforeSlot(ctx) {
      ctx.addCharge(6);
      ctx.addNote('Volt +6 CHG');
    },
  },
  {
    id: 'twin_pulse',
    name: 'Doble Lectura',
    shortLabel: 'x2 ACT',
    cost: 10,
    rarity: 4,
    accent: '#ff7cc8',
    unlockCondition: { id: 'mod_twin_pulse', text: 'Vence a 2 Jefes en total' },
    glyph: `<polygon points="3.5,6 11.5,12 3.5,18" fill="currentColor" fill-opacity="0.24"/><polygon points="12.5,6 20.5,12 12.5,18" fill="currentColor" fill-opacity="0.24"/>`,
    desc: 'Esta cinta se activa <strong>+1 vez adicional</strong> por combate.',
    getExtraExecutions() {
      return 1;
    },
  },
  {
    id: 'overclock_etch',
    name: 'Nucleo Overdrive',
    shortLabel: 'OVD',
    cost: 8,
    rarity: 3,
    accent: '#c084fc',
    unlockCondition: { id: 'mod_overclock', text: 'Emite 15,000+ LM en un combate' },
    glyph: `<polygon points="12,2.5 20,7 20,17 12,21.5 4,17 4,7" fill="currentColor" fill-opacity="0.12"/><polygon points="12,6.5 14,10.2 18,12 14,13.8 12,17.5 10,13.8 6,12 10,10.2" fill="currentColor" fill-opacity="0.45"/>`,
    desc: 'Otorga <strong>+45 dano base</strong> y <strong>+45% mult</strong> a esta cinta.',
    onBeforeFire(ctx) {
      ctx.shot.base += 45;
      ctx.shot.mult += 0.45;
      ctx.addNote('Overdrive');
    },
  },
];

export const CARD_MOD_MAP = Object.fromEntries(CARD_MODS.map((m) => [m.id, m]));
export function getCardModDef(id) { return CARD_MOD_MAP[id] || null; }

export function renderModIconSvg(modId, className = 'mod-svg') {
  const def = getCardModDef(modId);
  const glyph = def?.glyph || `<circle cx="12" cy="12" r="7"/>`;
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyph}</svg>`;
}
