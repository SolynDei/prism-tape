export const QUOTAS_NORMAL = [90, 165, 290, 560, 1200, 3000, 9500, 36000, 150000];

// Orden progresivo de desbloqueo de Sets (relay + gain disponibles desde el inicio)
export const SET_UNLOCK_CHAIN = ['relay', 'gain', 'loop', 'sync', 'scrap', 'dub'];

export const TAPE_MODES = [
  {
    id: 'tape_standard', code: 'TAPE-01', name: 'CINTA ESTANDAR', genreLabel: 'Mix Optico',
    subtitle: 'Reglas Clasicas · 2 Sets Libres', requires: null, selectableSets: true,
    ruleBadge: 'ESTANDAR // 6 SLOTS · 4 VIDAS',
    desc: 'Experiencia equilibrada estilo Balatro. Combina libremente 2 sets desbloqueados para dominar sinergias y fusiones hibridas.',
    defaultSets: ['relay', 'gain'], minSets: 1, maxSets: 2, maxRounds: 9, lives: 4, shopEvery: 3,
    runMods: { startCredits: 8, quotaMult: 1.0, combatPasses: 1, maxDeckSlots: 6, maxHardwareSlots: 3 },
    accent1: '#5be2ff', accent2: '#ff7cc8',
  },
  {
    id: 'tape_gold', code: 'TAPE-02', name: 'CINTA DORADA', genreLabel: 'Electro-Jazz Funk',
    subtitle: 'Economia Agresiva · 3 Vidas', requires: 'tape_standard', selectableSets: true,
    ruleBadge: '+14 CR INICIAL · 1er REROLL GRATIS · 3 VIDAS',
    desc: 'Empiezas con 14 CR, ganas +2 CR extra por victoria y el primer reroll de cada tienda cuesta 0 CR, pero solo tienes 3 vidas.',
    defaultSets: ['relay', 'gain'], minSets: 1, maxSets: 2, maxRounds: 9, lives: 3, shopEvery: 3,
    runMods: { startCredits: 14, victoryBonusCr: 2, freeFirstReroll: true, quotaMult: 1.05, combatPasses: 1, maxDeckSlots: 6, maxHardwareSlots: 3 },
    accent1: '#ffd269', accent2: '#45ebd0',
  },
  {
    id: 'tape_optical', code: 'TAPE-03', name: 'CINTA OPTICA // TALLER', genreLabel: 'Neon Synthwave',
    subtitle: '2 Cabezales Iniciales · +1 Hardware', requires: 'tape_standard', selectableSets: true,
    ruleBadge: '2 CABEZALES 2* · 4 SLOTS HARDWARE · +15% CUOTA',
    desc: 'Inicias con 2 Cabezales Opticos 2* y 4 ranuras pasivas de Hardware para romper las reglas, pero las cuotas son +15% mayores.',
    defaultSets: ['relay', 'gain'], minSets: 1, maxSets: 2, maxRounds: 9, lives: 4, shopEvery: 3,
    runMods: { startCredits: 6, startRandomHeads: 2, quotaMult: 1.15, combatPasses: 1, maxDeckSlots: 6, maxHardwareSlots: 4 },
    accent1: '#a77dff', accent2: '#4ceeff',
  },
  {
    id: 'tape_dual_side', code: 'TAPE-04', name: 'DOBLE CARA // LADO A-B', genreLabel: 'Glitch Hyper-Electro',
    subtitle: '2 Vueltas Automaticas · Tienda c/2 Vict.', requires: 'tape_gold', selectableSets: true,
    ruleBadge: 'LADO A -> LADO B (x2 VUELTAS) · TIENDA c/2',
    desc: 'Cada combate reproduce 2 vueltas seguidas (Lado A y Lado B) acumulando GAIN, SYNC y CHARGE entre ambas caras. Cuotas x1.85.',
    defaultSets: ['relay', 'gain'], minSets: 1, maxSets: 2, maxRounds: 9, lives: 4, shopEvery: 2,
    runMods: { startCredits: 8, quotaMult: 1.85, combatPasses: 2, maxDeckSlots: 6, maxHardwareSlots: 3 },
    accent1: '#ff9c52', accent2: '#ff62b0',
  },
  {
    id: 'tape_hybrid', code: 'TAPE-05', name: 'CINTA HIBRIDA // 3 SETS', genreLabel: 'Cyberpunk Retrowave',
    subtitle: 'Mezcla 3 Sets · Parche + Grabado Inicial', requires: 'tape_optical', selectableSets: true,
    ruleBadge: 'HASTA 3 SETS · SPLICE PATCH + MOD INICIAL',
    desc: 'Disenada para Fusiones Cruzadas: combina hasta 3 sets simultaneos y arranca con 1 Splice Patch y 1 Modificador de Carta.',
    defaultSets: ['relay', 'gain'], minSets: 2, maxSets: 3, maxRounds: 9, lives: 3, shopEvery: 3,
    runMods: { startCredits: 8, startPatch: 'splice_patch', startRandomMod: true, quotaMult: 1.10, combatPasses: 1, maxDeckSlots: 6, maxHardwareSlots: 3 },
    accent1: '#ff8e52', accent2: '#4be2f2',
  },
  {
    id: 'tape_overclock', code: 'TAPE-06', name: 'CINTA OVERCLOCK', genreLabel: 'Industrial Bitcrush',
    subtitle: '5 Slots · +35% Mult Global · Tienda VIP', requires: 'tape_dual_side', selectableSets: true,
    ruleBadge: '5 SLOTS DECK · +35% MULT BASE · SIEMPRE VIP',
    desc: 'El Slot 06 esta sellado, pero todas tus cartas ganan +35% multiplicador global y cada visita a Tienda tiene probabilidades VIP.',
    defaultSets: ['relay', 'gain'], minSets: 1, maxSets: 2, maxRounds: 9, lives: 3, shopEvery: 3,
    runMods: { startCredits: 9, bonusGlobalMult: 0.35, alwaysVip: true, quotaMult: 1.15, combatPasses: 1, maxDeckSlots: 5, maxHardwareSlots: 3 },
    accent1: '#c084fc', accent2: '#ff7cc8',
  },
  {
    id: 'tape_prisma', code: 'TAPE-07', name: 'MAESTRA PRISMA', genreLabel: 'Space Dub Jazz',
    subtitle: 'Desafio Final · Reliquia + Cabezal 3* Inicial', requires: 'tape_hybrid', selectableSets: true,
    ruleBadge: '1 HARDWARE + CABEZAL 3* · +25% CUOTA',
    desc: 'El reto definitivo: elige hasta 3 sets, empieza con 1 Reliquia de Hardware, 1 Cabezal 3* y 1 Modificador, ante cuotas +25%.',
    defaultSets: ['relay', 'gain'], minSets: 2, maxSets: 3, maxRounds: 9, lives: 4, shopEvery: 3,
    runMods: { startCredits: 10, startRandomHardware: 1, startRandomHeads: 1, startHeadRarity: 3, startRandomMod: true, quotaMult: 1.25, combatPasses: 1, maxDeckSlots: 6, maxHardwareSlots: 3 },
    accent1: '#5be2ff', accent2: '#facc15',
  },
];

export function getTapeMode(id) {
  return TAPE_MODES.find((m) => m.id === id) || TAPE_MODES[0];
}
