// ============================================================================
// PRISM TAPE // Motor Dinamico de Cartas Hibridas (Fusion Cruzada de Efectos)
// - Sin cartas predefinidas: cualquier par de cartas MK.I normales de sets
//   distintos fusiona dinamicamente sus 2 efectos en una carta "Hibrida".
// - Limite estricto de 2 efectos (no se pueden cruzar cartas ya hibridas ni MK.II+).
// - Para subir una Hibrida a MK.II / MK.III se requiere fusionar 2 copias
//   exactas de la misma Hibrida al mismo MK o aplicar Parches.
// ============================================================================

import { SET_META } from '../sets.js';

export const HYBRID_CARDS = [];

export const SET_HYBRID_COLORS = {
  general: '#93b4ff',
  relay: '#5be2ff',
  gain: '#45ebd0',
  loop: '#a77dff',
  sync: '#ff9c52',
  scrap: '#ff8e52',
  dub: '#ffd269',
};

const HYBRID_DEF_CACHE = new Map();

export function isDynamicHybridId(id) {
  return typeof id === 'string' && id.startsWith('hyb__');
}

export function parseHybridCardId(id) {
  if (!isDynamicHybridId(id)) return null;
  const parts = id.slice(5).split('__');
  if (parts.length !== 2 || !parts[0] || !parts[1]) return null;
  return [parts[0], parts[1]];
}

export function isEligibleForCrossFusionDef(def) {
  if (!def) return false;
  if (def.isHybrid) return false;
  if (Array.isArray(def.sets) && def.sets.length > 1) return false;
  if (def.tags?.includes('PATCH') || def.tags?.includes('CLONE')) return false;
  return Boolean(def.set);
}

export function canCrossFuseDefs(defA, defB) {
  if (!isEligibleForCrossFusionDef(defA) || !isEligibleForCrossFusionDef(defB)) return false;
  if (defA.id === defB.id) return false;
  // Solo sets distintos pueden crear una Hibrida (mismo set solo sube MK con copia exacta)
  if (defA.set === defB.set) return false;
  return true;
}

export function canonicalizeHybridDefs(defA, defB) {
  const aIsFilter = defA.type === 'FILTER';
  const bIsFilter = defB.type === 'FILTER';
  // Si una es FILTER y otra SIGNAL/MOD, el FILTER va primero para potenciar el disparo
  if (aIsFilter !== bIsFilter) {
    return aIsFilter ? [defA, defB] : [defB, defA];
  }
  const setCmp = String(defA.set || '').localeCompare(String(defB.set || ''));
  if (setCmp !== 0) return setCmp < 0 ? [defA, defB] : [defB, defA];
  return String(defA.id).localeCompare(String(defB.id)) <= 0 ? [defA, defB] : [defB, defA];
}

export function buildHybridCardId(defA, defB) {
  const [dA, dB] = canonicalizeHybridDefs(defA, defB);
  return `hyb__${dA.id}__${dB.id}`;
}

function getCardBadgeShort(def, r, isIntro = false) {
  if (!def) return 'BUFF';
  if (typeof def.filterBadge === 'function') return def.filterBadge(r, isIntro);
  if (typeof def.filterBadge === 'string') return def.filterBadge;
  return 'BUFF';
}

export function synthesizeHybridDef(rawDefA, rawDefB) {
  if (!canCrossFuseDefs(rawDefA, rawDefB)) return null;
  const [dA, dB] = canonicalizeHybridDefs(rawDefA, rawDefB);
  const id = `hyb__${dA.id}__${dB.id}`;
  if (HYBRID_DEF_CACHE.has(id)) return HYBRID_DEF_CACHE.get(id);

  const colorA = SET_HYBRID_COLORS[dA.set] || '#70e8ff';
  const colorB = SET_HYBRID_COLORS[dB.set] || '#ff7cc8';
  const setCodeA = SET_META[dA.set]?.code || String(dA.set || '').toUpperCase();
  const setCodeB = SET_META[dB.set]?.code || String(dB.set || '').toUpperCase();

  const aFilter = dA.type === 'FILTER';
  const bFilter = dB.type === 'FILTER';
  const bothFilter = aFilter && bFilter;

  let type = 'SIGNAL';
  let base = [0, 0, 0];
  let hits = [0, 0, 0];

  if (bothFilter) {
    type = 'FILTER';
    base = [0, 0, 0];
    hits = [0, 0, 0];
  } else if (aFilter && !bFilter) {
    type = 'SIGNAL';
    base = [...(dB.base || [0, 0, 0])];
    hits = [...(dB.hits || [1, 1, 1])];
  } else {
    type = 'SIGNAL';
    hits = [0, 1, 2].map((r) => Math.max(1, dA.hits?.[r] || 0, dB.hits?.[r] || 0));
    base = [0, 1, 2].map((r) => {
      const hOut = hits[r];
      const totalA = (dA.base?.[r] || 0) * Math.max(1, dA.hits?.[r] || 1);
      const totalB = (dB.base?.[r] || 0) * Math.max(1, dB.hits?.[r] || 1);
      return Math.max(1, Math.round((totalA + totalB) / hOut));
    });
  }

  const mergedTags = Array.from(new Set([...(dA.tags || []), ...(dB.tags || []), 'HYBRID']));
  const attackPart = aFilter && !bFilter ? dB : dB;

  const hybridDef = {
    id,
    code: `${setCodeA.slice(0, 3)}+${setCodeB.slice(0, 3)}`,
    name: 'Hibrida',
    subtitle: `${dA.name} + ${dB.name}`,
    set: dA.set,
    sets: [dA.set, dB.set],
    colorA,
    colorB,
    isHybrid: true,
    craftOnly: true,
    hybridParts: [dA.id, dB.id],
    partDefs: [dA, dB],
    type,
    category: 'hybrid',
    rarity: 0,
    tier: Math.max(dA.tier || 2, dB.tier || 2),
    cost: Math.max(3, (dA.cost || 2) + (dB.cost || 2) - 1),
    base,
    hits,
    tags: mergedTags,
    vfx: (!bFilter ? dB.vfx : dA.vfx) || dB.vfx || dA.vfx || 'pulse_beam',
    sfx: (!bFilter ? dB.sfx : dA.sfx) || dB.sfx || dA.sfx || 'clean_pulse',
    preserveSync: Boolean(dA.preserveSync || dB.preserveSync),
    skipOnFilterCharge: bothFilter ? Boolean(dA.skipOnFilterCharge && dB.skipOnFilterCharge) : false,
    skipPreFilterCharge: aFilter && !bFilter ? Boolean(dA.skipOnFilterCharge) : false,
    excludeFromEchoPool: Boolean(dA.excludeFromEchoPool && dB.excludeFromEchoPool),

    filterBadge: bothFilter
      ? (r, isIntro = false) => `${getCardBadgeShort(dA, r, isIntro)} · ${getCardBadgeShort(dB, r, isIntro)}`
      : undefined,

    splitParts(r) {
      return [
        {
          id: dA.id,
          set: dA.set,
          setCode: setCodeA,
          color: colorA,
          cardName: dA.name,
          rawHtml: typeof dA.desc === 'function' ? dA.desc(r) : String(dA.desc || ''),
        },
        {
          id: dB.id,
          set: dB.set,
          setCode: setCodeB,
          color: colorB,
          cardName: dB.name,
          rawHtml: typeof dB.desc === 'function' ? dB.desc(r) : String(dB.desc || ''),
        },
      ];
    },

    desc(r) {
      const p1 = typeof dA.desc === 'function' ? dA.desc(r) : String(dA.desc || '');
      const p2 = typeof dB.desc === 'function' ? dB.desc(r) : String(dB.desc || '');
      return `<span class="hyb-desc-half" style="--hyb-half-c:${colorA};color:${colorA}"><strong class="hyb-part-tag">[${setCodeA} · ${dA.name}]</strong> ${p1}</span>` +
        `<span class="hyb-desc-sep"></span>` +
        `<span class="hyb-desc-half" style="--hyb-half-c:${colorB};color:${colorB}"><strong class="hyb-part-tag">[${setCodeB} · ${dB.name}]</strong> ${p2}</span>`;
    },
  };

  if (bothFilter) {
    hybridDef.onFilter = function onHybridFilter(ctx) {
      const notes = [];
      if (typeof dA.onFilter === 'function') {
        const nA = dA.onFilter({ ...ctx, def: dA });
        if (nA) notes.push(nA);
      }
      if (typeof dB.onFilter === 'function') {
        const nB = dB.onFilter({ ...ctx, def: dB });
        if (nB) notes.push(nB);
      }
      return notes.join(' · ');
    };
  } else {
    if (aFilter && typeof dA.onFilter === 'function') {
      hybridDef.onPreSignalFilter = function onPreSignalFilter(ctx) {
        return dA.onFilter({ ...ctx, def: dA });
      };
    }

    if (typeof dA.onReceiveRelayFlat === 'function' || typeof dB.onReceiveRelayFlat === 'function') {
      hybridDef.onReceiveRelayFlat = function onHybridReceiveRelayFlat(flat, ctx) {
        let cur = flat;
        if (typeof dA.onReceiveRelayFlat === 'function') cur = dA.onReceiveRelayFlat(cur, { ...ctx, def: dA });
        if (typeof dB.onReceiveRelayFlat === 'function') cur = dB.onReceiveRelayFlat(cur, { ...ctx, def: dB });
        return cur;
      };
    }

    if (typeof dA.getEchoKey === 'function' || typeof dB.getEchoKey === 'function') {
      hybridDef.getEchoKey = function onHybridGetEchoKey(ctx) {
        if (typeof dA.getEchoKey === 'function') return dA.getEchoKey({ ...ctx, def: dA });
        return dB.getEchoKey({ ...ctx, def: dB });
      };
    }

    if (typeof dA.onBeforeFire === 'function' || typeof dB.onBeforeFire === 'function') {
      hybridDef.onBeforeFire = function onHybridBeforeFire(ctx) {
        if (typeof dA.onBeforeFire === 'function') dA.onBeforeFire({ ...ctx, def: dA });
        if (typeof dB.onBeforeFire === 'function') dB.onBeforeFire({ ...ctx, def: dB });
      };
    }

    if (typeof dA.onModifyDamage === 'function' || typeof dB.onModifyDamage === 'function') {
      hybridDef.onModifyDamage = function onHybridModifyDamage(ctx) {
        if (typeof dA.onModifyDamage === 'function') dA.onModifyDamage({ ...ctx, def: dA });
        if (typeof dB.onModifyDamage === 'function') dB.onModifyDamage({ ...ctx, def: dB });
      };
    }

    if (typeof dA.onAfterFire === 'function' || typeof dB.onAfterFire === 'function') {
      hybridDef.onAfterFire = function onHybridAfterFire(ctx) {
        if (typeof dA.onAfterFire === 'function') dA.onAfterFire({ ...ctx, def: dA });
        if (typeof dB.onAfterFire === 'function') dB.onAfterFire({ ...ctx, def: dB });
      };
    }
  }

  if (typeof dA.onMerge === 'function' || typeof dB.onMerge === 'function') {
    hybridDef.onMerge = function onHybridMerge(run, card, helpers) {
      for (const part of [dA, dB]) {
        if (typeof part.onMerge !== 'function') continue;
        // Caso especial: si una mitad es Raw Master, evolucionar solo esa mitad a Prism Master
        if (part.id === 'raw_master') {
          if (card.rank >= 2 && typeof helpers?.getCardDef === 'function') {
            const prismDef = helpers.getCardDef('prism_master');
            const otherDef = part === dA ? dB : dA;
            if (prismDef && otherDef) {
              const evolvedHybrid = synthesizeHybridDef(prismDef, otherDef);
              if (evolvedHybrid) {
                card.cardId = evolvedHybrid.id;
                card.hybridParts = [...evolvedHybrid.hybridParts];
                helpers.log?.(`[EVOLUCION] Mitad Raw Master evoluciono a Prism Master en Hibrida MK.${card.rank}`);
              }
            }
          }
          continue;
        }
        part.onMerge(run, card, { ...helpers, def: part });
      }
    };
  }

  if (typeof dA.onEject === 'function' || typeof dB.onEject === 'function') {
    hybridDef.onEject = function onHybridEject(run, card, helpers) {
      let handled = false;
      const aScrap = typeof dA.onEject === 'function';
      const bScrap = typeof dB.onEject === 'function';
      if (aScrap && dA.onEject(run, card, { ...helpers, def: dA })) handled = true;
      if (bScrap && dB.onEject(run, card, { ...helpers, def: dB })) handled = true;
      if (handled && !(aScrap && bScrap)) {
        const normalPart = aScrap ? dB : dA;
        const extraCr = Math.max(1, Math.floor((normalPart.cost || 2) * 0.5)) + Math.max(0, (card.rank || 1) - 1);
        run.credits += extraCr;
        helpers.log?.(`[EJECT] Mitad ${normalPart.name} -> +${extraCr} CR`);
      }
      return handled;
    };
  }

  HYBRID_DEF_CACHE.set(id, hybridDef);
  return hybridDef;
}

export function resolveHybridDefById(id, baseCardMap) {
  if (!isDynamicHybridId(id)) return null;
  if (HYBRID_DEF_CACHE.has(id)) return HYBRID_DEF_CACHE.get(id);
  const parts = parseHybridCardId(id);
  if (!parts) return null;
  const defA = baseCardMap[parts[0]];
  const defB = baseCardMap[parts[1]];
  if (!defA || !defB) return null;
  return synthesizeHybridDef(defA, defB);
}

// Compatibilidad legacy nula (ya no existen recetas fijas por par de sets)
export function findHybridBySets() {
  return null;
}
