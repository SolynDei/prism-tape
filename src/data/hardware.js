// ============================================================================
// PRISM TAPE // Modificadores Globales de Deck (Hardware / Reliquias)
// 3 ranuras pasivas en el reproductor que rompen reglas globales de la run.
// Agregar una nueva reliquia solo requiere anadir su objeto declarativo aqui.
// ============================================================================

export const HARDWARE_DEFS = [
  {
    id: 'hw_filter_pulse',
    code: 'HW-01',
    name: 'Bus Activo',
    shortName: 'Filter Dano',
    slotBadge: 'BUS',
    cost: 11,
    rarity: 3,
    accent: '#5be2ff',
    glyph: `<line x1="3" y1="8" x2="21" y2="8"/><line x1="3" y1="16" x2="21" y2="16"/><polygon points="12,4 16.5,12 12,20 7.5,12" fill="currentColor" fill-opacity="0.26"/>`,
    affectsSlot({ def }) { return def?.type === 'FILTER'; },
    desc: 'Cada carta <strong>FILTER</strong> tambien emite un pulso de <strong>55 + GAIN</strong> Lumens multiplicado por tu mult global.',
    onAfterFilter(ctx) {
      const base = 55 + ctx.state.gain;
      const mult = Math.max(0.5, 1 + ctx.state.globalMult);
      const dmg = Math.round(base * mult);
      ctx.state.totalLumens += dmg;
      ctx.curSlotStats[ctx.slot].totalDamage += dmg;
      ctx.addNote(`Bus +${dmg} LM`);
    },
  },
  {
    id: 'hw_eject_amp',
    code: 'HW-02',
    name: 'Reciclador Gain',
    shortName: 'Eject +3 GN',
    slotBadge: 'EJECT',
    cost: 9,
    rarity: 2,
    accent: '#45ebd0',
    glyph: `<polygon points="12,4 19,12 5,12" fill="currentColor" fill-opacity="0.22"/><rect x="5" y="15" width="14" height="3" rx="1"/><line x1="7" y1="21" x2="17" y2="21"/>`,
    desc: 'Vender cualquier carta en <strong>EJECT</strong> otorga ademas <strong>+3 GAIN permanente</strong>.',
    onEjectAny(run, { log }) {
      run.permGain = Math.min(9999, (run.permGain || 0) + 3);
      log('[HARDWARE] Reciclador Gain -> +3 GAIN perm');
    },
  },
  {
    id: 'hw_gold_interest',
    code: 'HW-03',
    name: 'Interes Optico',
    shortName: '+CR Ahorro',
    slotBadge: '+CR',
    cost: 10,
    rarity: 2,
    accent: '#fde047',
    glyph: `<ellipse cx="12" cy="7" rx="7" ry="3" fill="currentColor" fill-opacity="0.2"/><path d="M5 7 V12 C5 13.7 8.1 15 12 15 C15.9 15 19 13.7 19 12 V7"/><path d="M5 12 V17 C5 18.7 8.1 20 12 20 C15.9 20 19 18.7 19 17 V12"/>`,
    desc: 'Al ganar un combate recibes <strong>+1 CR</strong> por cada <strong>5 CR</strong> ahorrados (maximo +5 CR).',
    onCombatVictory(run) {
      return Math.min(5, Math.floor((run.credits || 0) / 5));
    },
  },
  {
    id: 'hw_double_intro',
    code: 'HW-04',
    name: 'Pre-Cabezal Dual',
    shortName: '01+02 INTRO',
    slotBadge: 'INTRO',
    cost: 10,
    rarity: 2,
    accent: '#5be2ff',
    glyph: `<line x1="4" y1="5" x2="4" y2="19" stroke-width="2.2"/><polygon points="8,6.5 14,12 8,17.5" fill="currentColor" fill-opacity="0.25"/><polygon points="14.5,6.5 20.5,12 14.5,17.5" fill="currentColor" fill-opacity="0.25"/>`,
    affectsSlot({ slot }) { return slot === 0 || slot === 1; },
    desc: 'Tanto el <strong>Slot 01</strong> como el <strong>Slot 02</strong> cuentan como <strong>[INTRO]</strong> en combate.',
    isSlotIntro(ctx) {
      return ctx.orderIdx === 0 || ctx.orderIdx === 1;
    },
  },
  {
    id: 'hw_bw_density',
    code: 'HW-05',
    name: 'Alta Densidad',
    shortName: 'BW c/7',
    slotBadge: 'BW/7',
    cost: 12,
    rarity: 3,
    accent: '#ff8e52',
    glyph: `<rect x="3" y="5" width="18" height="14" rx="2.5" fill="currentColor" fill-opacity="0.12"/><line x1="7" y1="8.5" x2="7" y2="15.5"/><line x1="10.3" y1="7" x2="10.3" y2="17"/><line x1="13.7" y1="7" x2="13.7" y2="17"/><line x1="17" y1="8.5" x2="17" y2="15.5"/>`,
    desc: 'Reduce el umbral de <strong>BANDWIDTH</strong> de 10 a <strong>7</strong> (+1 Pulso global cada 7 BW).',
    getBandwidthDivisor() { return 7; },
  },
  {
    id: 'hw_charge_bank',
    code: 'HW-06',
    name: 'Supercondensador',
    shortName: '+6 CHG/+12 GN',
    slotBadge: 'CHG',
    cost: 10,
    rarity: 2,
    accent: '#a77dff',
    glyph: `<line x1="3" y1="12" x2="9" y2="12"/><line x1="15" y1="12" x2="21" y2="12"/><line x1="9" y1="5" x2="9" y2="19" stroke-width="2.4"/><line x1="15" y1="5" x2="15" y2="19" stroke-width="2.4"/><polygon points="12.5,8 10.2,12 12.2,12 11.5,16 13.8,12 11.8,12" fill="currentColor"/>`,
    desc: 'Inicias cada combate con <strong>+6 CHARGE</strong> y <strong>+12 GAIN</strong> instantaneos.',
    onCombatStart(ctx) {
      ctx.state.charge = Math.min(9999, ctx.state.charge + 6);
      ctx.state.gain = Math.min(9999, ctx.state.gain + 12);
    },
  },
  {
    id: 'hw_merge_forge',
    code: 'HW-07',
    name: 'Forja de Fusion',
    shortName: 'Merge +Base',
    slotBadge: 'FORJA',
    cost: 11,
    rarity: 3,
    accent: '#ffd269',
    glyph: `<polygon points="12,3 20,17 4,17" fill="currentColor" fill-opacity="0.14"/><polygon points="12,21 20,7 4,7" fill="currentColor" fill-opacity="0.14"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/>`,
    desc: 'Al fusionar cualquier cinta, ganas <strong>+2 CR</strong> y esa cinta recibe <strong>+18 dano base permanente</strong>.',
    onAnyCardMerge(run, card, { log }) {
      run.credits += 2;
      if (!card.bonusStats) card.bonusStats = { base: 0, hits: 0, mult: 0 };
      card.bonusStats.base += 18;
      log('[HARDWARE] Forja -> +2 CR y +18 Base perm');
    },
  },
  {
    id: 'hw_hybrid_catalyst',
    code: 'HW-08',
    name: 'Catalizador Hibrido',
    shortName: 'Hib +75%/+1H',
    slotBadge: 'HIB+',
    cost: 13,
    rarity: 4,
    accent: '#ff7cc8',
    unlockCondition: { id: 'hw_hybrid_catalyst', text: 'Forja tu primera Carta Hibrida' },
    glyph: `<circle cx="9.2" cy="12" r="5.5" fill="currentColor" fill-opacity="0.16"/><circle cx="14.8" cy="12" r="5.5" fill="currentColor" fill-opacity="0.16"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/>`,
    affectsSlot({ isHybrid }) { return !!isHybrid; },
    desc: 'Todas tus <strong>Cartas Hibridas</strong> ganan <strong>+75% mult</strong> y <strong>+1 Pulso</strong> adicional.',
    onBeforeFire(ctx) {
      if (ctx.isHybridCard(ctx.def)) {
        ctx.shot.mult += 0.75;
        ctx.shot.hits += 1;
        ctx.addNote('Catalizador +75%');
      }
    },
  },
  {
    id: 'hw_head_overclock',
    code: 'HW-09',
    name: 'Chasis Overclock',
    shortName: 'Cabezal +35%',
    slotBadge: '+35%',
    cost: 12,
    rarity: 3,
    accent: '#c084fc',
    glyph: `<rect x="4" y="6" width="16" height="12" rx="3" fill="currentColor" fill-opacity="0.14"/><circle cx="12" cy="12" r="3.5"/><path d="M9 3 H15 M9 21 H15"/>`,
    affectsSlot({ headInst }) { return !!headInst; },
    desc: 'Cualquier slot con un <strong>Cabezal Optico</strong> instalado gana <strong>+35% mult</strong> adicional.',
    onBeforeFire(ctx) {
      if (ctx.headDef) {
        ctx.shot.mult += 0.35;
        ctx.addNote('Chasis +35%');
      }
    },
  },
  {
    id: 'hw_ring_loop',
    code: 'HW-10',
    name: 'Bucle Circular',
    shortName: '06 -> 01 SYNC',
    slotBadge: 'LOOP',
    cost: 14,
    rarity: 4,
    accent: '#ff9c52',
    unlockCondition: { id: 'hw_ring_loop', text: 'Completa una Cinta (Pista 09)' },
    glyph: `<path d="M18.5 9 A7 7 0 1 0 19 13.5"/><polyline points="16 5.5 19 9 15 10.5"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/>`,
    affectsSlot({ slot }) { return slot === 5; },
    desc: 'El <strong>Slot 06</strong> conserva <strong>SYNC</strong> sin cortarse por huecos y otorga <strong>+50% mult</strong> al <strong>[OUTRO]</strong>.',
    onCombatStart(ctx) {
      ctx.state.syncBridgeFilters = true;
      ctx.state.outroBonusMult += 0.50;
    },
  },
];

export const HARDWARE_MAP = Object.fromEntries(HARDWARE_DEFS.map((h) => [h.id, h]));
export function getHardwareDef(id) { return HARDWARE_MAP[id] || null; }

export function renderHardwareIconSvg(hwId, className = 'hw-svg') {
  const def = getHardwareDef(hwId);
  const glyph = def?.glyph || `<rect x="4" y="4" width="16" height="16" rx="3"/>`;
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyph}</svg>`;
}

export function getSlotHardwareEnhancements(run, slotIdx, { def = null, headInst = null, isHybrid = false } = {}) {
  const active = [];
  const hwIds = Array.isArray(run?.hardware) ? run.hardware : [];
  for (const hwId of hwIds) {
    const hw = getHardwareDef(hwId);
    if (!hw || typeof hw.affectsSlot !== 'function') continue;
    if (hw.affectsSlot({ slot: slotIdx, card: run?.deck?.[slotIdx] || null, def, headInst, isHybrid, run })) {
      active.push(hw);
    }
  }
  return active;
}
