// ============================================================================
// PRISM TAPE // Enemigos Normales (con afijos ligeros) y Jefes Declarativos
// Sin mecanicas tediosas de reordenamiento inverso; cada encuentro reta
// el armado de builds, sinonimias, economia o ritmo de disparos.
// ============================================================================

export const NORMAL_ANOMALIES = [
  {
    id: 'anom_ico', name: 'Prisma Icosaedro', baseTheme: 'white', shape: 'icosahedron',
    ruleTitle: 'Faceta Multi-Pulso',
    ruleDesc: 'Ataques de <strong>2+ pulsos</strong> ganan <strong>+20% dano</strong>; ataques de 1 solo pulso infligen <strong>-15%</strong>.',
    onModifyDamage(ctx) {
      if (ctx.shot.hits >= 2) {
        ctx.shot.output *= 1.20;
        ctx.shot.displayMult *= 1.20;
        ctx.addNote('Faceta +20%');
      } else {
        ctx.shot.output *= 0.85;
        ctx.shot.displayMult *= 0.85;
        ctx.addNote('Faceta -15%');
      }
    },
  },
  {
    id: 'anom_spire', name: 'Aguja Obsidiana', baseTheme: 'black', shape: 'bipyramid',
    ruleTitle: 'Enfoque Unico',
    ruleDesc: 'Ataques de <strong>1 solo pulso</strong> ganan <strong>+25% dano</strong>; ataques de 3+ pulsos infligen <strong>-15%</strong>.',
    onModifyDamage(ctx) {
      if (ctx.shot.hits === 1) {
        ctx.shot.output *= 1.25;
        ctx.shot.displayMult *= 1.25;
        ctx.addNote('Enfoque +25%');
      } else if (ctx.shot.hits >= 3) {
        ctx.shot.output *= 0.85;
        ctx.shot.displayMult *= 0.85;
        ctx.addNote('Enfoque -15%');
      }
    },
  },
  {
    id: 'anom_hex', name: 'Cristal Hexagonal', baseTheme: 'white', shape: 'hex_prism',
    ruleTitle: 'Escudo de Resonancia',
    ruleDesc: 'Reduce un <strong>-25% el dano</strong> hasta que se haya activado al menos <strong>1 carta FILTER</strong> en el combate.',
    onCombatStart(ctx) {
      ctx.state.usedFlags.hex_filter_seen = false;
    },
    onAfterFilter(ctx) {
      ctx.state.usedFlags.hex_filter_seen = true;
    },
    onModifyDamage(ctx) {
      if (!ctx.state.usedFlags.hex_filter_seen) {
        ctx.shot.output *= 0.75;
        ctx.shot.displayMult *= 0.75;
        ctx.addNote('Sin FILTER -25%');
      }
    },
  },
  {
    id: 'anom_twin', name: 'Nucleo Dual', baseTheme: 'black', shape: 'twin_octa',
    ruleTitle: 'Eco Singular',
    ruleDesc: 'Cintas <strong>unicas</strong> en el Deck ganan <strong>+20% mult</strong>; copias repetidas pierden <strong>-20% mult</strong>.',
    onBeforeFire(ctx) {
      const cnt = ctx.state.nameCounts[ctx.inst.cardId] || 1;
      if (cnt === 1) {
        ctx.shot.mult += 0.20;
        ctx.addNote('Unica +20%');
      } else {
        ctx.shot.mult -= 0.20;
        ctx.addNote('Repetida -20%');
      }
    },
  },
  {
    id: 'anom_void', name: 'Lente Vacio', baseTheme: 'white', shape: 'torus_lens',
    ruleTitle: 'Espacio Limpio',
    ruleDesc: 'Otorga <strong>+25% mult global</strong> por cada <strong>slot vacio</strong> en tu Deck (recompensa mazos compactos).',
    onCombatStart(ctx) {
      const emptyCount = ctx.line.filter((c) => !c).length;
      if (emptyCount > 0) ctx.state.globalMult += emptyCount * 0.25;
    },
  },
  {
    id: 'anom_prism', name: 'Monolito Armonico', baseTheme: 'black', shape: 'star_crystal',
    ruleTitle: 'Cruce Espectral',
    ruleDesc: 'Si tienes <strong>2+ Sets distintos</strong> en el Deck, las cartas <strong>[OUTRO]</strong> ganan <strong>+45% mult</strong>.',
    onBeforeFire(ctx) {
      if (ctx.isOutro && ctx.state.distinctSetCount >= 2) {
        ctx.shot.mult += 0.45;
        ctx.addNote('Cruce +45%');
      }
    },
  },
];

export const BOSS_DEFS = [
  {
    id: 'dead_slot', name: 'MONOLITO FRACTURADO', ruleTitle: 'Cabezal Desalineado',
    ruleDesc: 'El <strong>Slot 03</strong> queda bloqueado por interferencia y la cinta colocada ahi <strong>no se activara</strong>.',
    baseTheme: 'white', shape: 'boss_monolith', disabledSlot: 2,
    isSlotBlocked(slot) { return slot === this.disabledSlot; },
  },
  {
    id: 'hit_shield', name: 'OCTAEDRO BLINDADO', ruleTitle: 'Blindaje de Frecuencia',
    ruleDesc: 'Reduce un <strong>-45%</strong> el dano recibido hasta que acumules <strong>6 golpes (hits)</strong> totales; al 6.o golpe el escudo se rompe.',
    baseTheme: 'white', shape: 'boss_tesseract', shieldHits: 6,
    onCombatStart(ctx) {
      ctx.state.shieldBroken = false;
    },
    onModifyDamage(ctx) {
      const req = this.shieldHits || 6;
      if (!ctx.state.shieldBroken) {
        const nextTotal = ctx.state.totalHitsLanded + ctx.shot.hits;
        if (nextTotal >= req) {
          ctx.state.shieldBroken = true;
          ctx.shot.shieldJustBroke = true;
          ctx.addNote('ESCUDO ROTO');
        } else {
          ctx.shot.output *= 0.55;
          ctx.shot.displayMult *= 0.55;
          ctx.addNote(`Blindaje ${nextTotal}/${req}`);
        }
      }
    },
  },
  {
    id: 'charge_leech', name: 'SIFON VOLTAICO', ruleTitle: 'Drenaje de Carga',
    ruleDesc: 'Cada <strong>CHARGE</strong> vale <strong>-35% menos</strong> y el jefe drena <strong>2 CHARGE</strong> tras cada SIGNAL sin retencion.',
    baseTheme: 'black', shape: 'boss_orbital',
    onCombatStart(ctx) {
      ctx.state.chargeValue = Number((ctx.state.chargeValue * 0.65).toFixed(4));
    },
    onAfterFire(ctx) {
      if (ctx.state.charge > 0 && ctx.shot.retainChargeRatio <= 0) {
        ctx.state.charge = Math.max(0, ctx.state.charge - 2);
        ctx.addNote('Sifon -2 CHG');
      }
    },
  },
  {
    id: 'filter_drain', name: 'VACIO ESPECTRAL', ruleTitle: 'Atenuador de Filtros',
    ruleDesc: 'Cada carta <strong>FILTER</strong> que se active resta <strong>-20%</strong> al multiplicador global de la ronda.',
    baseTheme: 'black', shape: 'boss_hourglass',
    onAfterFilter(ctx) {
      ctx.state.globalMult -= 0.20;
      ctx.addNote('JEFE -20%');
    },
  },
  {
    id: 'rarity_tax', name: 'CRISTAL ARISTOCRATA', ruleTitle: 'Barrera de Frecuencia',
    ruleDesc: 'Las cintas <strong>1*</strong> pierden <strong>-35% mult</strong>, pero las cintas <strong>3* y 4*</strong> ganan <strong>+25% mult</strong>.',
    baseTheme: 'white', shape: 'boss_crown',
    onBeforeFire(ctx) {
      if (ctx.isHybridCard(ctx.def)) return;
      const rar = ctx.inst.rarity || ctx.def.rarity || 1;
      if (rar <= 1) {
        ctx.shot.mult -= 0.35;
        ctx.addNote('1* -35%');
      } else if (rar >= 3) {
        ctx.shot.mult += 0.25;
        ctx.addNote('3*+ +25%');
      }
    },
  },
  {
    id: 'adaptive_shell', name: 'PRISMA ADAPTATIVO', ruleTitle: 'Coraza Reactiva',
    ruleDesc: 'Al superar el <strong>50% de la cuota</strong>, endurece su coraza (<strong>-25% dano</strong> restante), pero cada golpe posterior da <strong>+1 CR</strong> (max 3).',
    baseTheme: 'black', shape: 'boss_nexus',
    onModifyDamage(ctx) {
      const halfQuota = Math.floor((ctx.quota || 100) * 0.5);
      if (ctx.state.totalLumens >= halfQuota) {
        ctx.shot.output *= 0.75;
        ctx.shot.displayMult *= 0.75;
        const used = ctx.state.slotProcs.adaptive_cr || 0;
        if (used < 3) {
          ctx.state.slotProcs.adaptive_cr = used + 1;
          ctx.state.creditsEarned += 1;
          ctx.addNote('Coraza -25% / +1 CR');
        } else {
          ctx.addNote('Coraza -25%');
        }
      }
    },
  },
];

export const BOSS_MAP = Object.fromEntries(BOSS_DEFS.map((b) => [b.id, b]));
export const ANOMALY_MAP = Object.fromEntries(NORMAL_ANOMALIES.map((a) => [a.id, a]));

export function getBossDef(id) { return BOSS_MAP[id] || null; }
export function getAnomalyDef(id) { return ANOMALY_MAP[id] || null; }

export function resolveEncounterDef(roundEncounter) {
  if (!roundEncounter) return null;
  if (roundEncounter.isBoss) {
    const def = getBossDef(roundEncounter.id) || BOSS_DEFS[0];
    return { ...def, ...roundEncounter, isBoss: true };
  }
  const anom = getAnomalyDef(roundEncounter.id) || NORMAL_ANOMALIES[0];
  return { ...anom, ...roundEncounter, isBoss: false };
}

export function resolveBossDef(roundEncounter) {
  return resolveEncounterDef(roundEncounter);
}

export function isBossRound(round) { return round > 0 && round % 3 === 0; }
