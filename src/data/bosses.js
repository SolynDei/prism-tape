export const BOSS_DEFS = [
  { id: 'dead_slot', name: 'MONOLITO FRACTURADO', ruleTitle: 'Cabezal Desalineado', ruleDesc: 'El <strong>Slot 03</strong> queda bloqueado por interferencia y la cinta colocada ahi <strong>no se activara</strong>.', baseTheme: 'white', shape: 'boss_monolith', disabledSlot: 2 },
  { id: 'reverse_read', name: 'ESPEJO INVERSO', ruleTitle: 'Rebobinado Forzado', ruleDesc: 'La cinta se reproduce al reves: desde el <strong>Slot 06 hacia el Slot 01</strong>. Reordena tus buffs y rematadores.', baseTheme: 'black', shape: 'boss_orbital' },
  { id: 'hit_shield', name: 'OCTAEDRO BLINDADO', ruleTitle: 'Blindaje de Frecuencia', ruleDesc: 'Reduce un <strong>-45%</strong> el dano recibido hasta que acumules <strong>6 golpes (hits)</strong> totales; al 6.o golpe el escudo se rompe.', baseTheme: 'white', shape: 'boss_cathedral', shieldHits: 6 },
  { id: 'intro_jam', name: 'PRISMA CERO', ruleTitle: 'Estatica de Apertura', ruleDesc: 'Anula por completo todos los bonos posicionales <strong>[INTRO]</strong> durante este combate.', baseTheme: 'black', shape: 'boss_orbital' },
  { id: 'filter_drain', name: 'VACIO ESPECTRAL', ruleTitle: 'Atenuador de Filtros', ruleDesc: 'Cada carta <strong>FILTER</strong> que se active resta <strong>-20%</strong> al multiplicador global de la ronda.', baseTheme: 'black', shape: 'boss_cathedral' },
  { id: 'trigger_cap', name: 'CRISTAL ESTASIS', ruleTitle: 'Limitador de Ciclo', ruleDesc: 'Ningun slot puede activarse mas de <strong>2 veces</strong> por combate (corta bucles largos y re-disparos).', baseTheme: 'white', shape: 'boss_monolith', maxTriggers: 2 },
];

export const NORMAL_ANOMALIES = [
  { id: 'anom_ico',   name: 'Prisma Icosaedro',  baseTheme: 'white', shape: 'icosahedron' },
  { id: 'anom_spire', name: 'Aguja Obsidiana',   baseTheme: 'black', shape: 'bipyramid' },
  { id: 'anom_hex',   name: 'Cristal Hexagonal', baseTheme: 'white', shape: 'hex_prism' },
  { id: 'anom_twin',  name: 'Nucleo Dual',       baseTheme: 'black', shape: 'twin_octa' },
];

export function isBossRound(round) { return round === 3 || round === 6 || round === 9; }