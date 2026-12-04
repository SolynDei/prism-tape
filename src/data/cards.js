import { RARITY_META, SET_META, SET_GUIDES, ALL_PLAYABLE_SETS } from './sets.js';
import { GENERAL_CARDS } from './cards/general.js';
import { RELAY_CARDS } from './cards/relay.js';
import { GAIN_CARDS } from './cards/gain.js';
import { LOOP_CARDS } from './cards/loop.js';
import { SYNC_CARDS } from './cards/sync.js';
import { SCRAP_CARDS } from './cards/scrap.js';
import { DUB_CARDS } from './cards/dub.js';
import {
  HYBRID_CARDS,
  SET_HYBRID_COLORS,
  isDynamicHybridId,
  parseHybridCardId,
  canCrossFuseDefs,
  canonicalizeHybridDefs,
  buildHybridCardId,
  synthesizeHybridDef,
  resolveHybridDefById,
  findHybridBySets,
} from './cards/hybrids.js';

export {
  RARITY_META, SET_META, SET_GUIDES, ALL_PLAYABLE_SETS,
  HYBRID_CARDS, SET_HYBRID_COLORS,
  isDynamicHybridId, parseHybridCardId, canCrossFuseDefs,
  canonicalizeHybridDefs, buildHybridCardId, synthesizeHybridDef,
  findHybridBySets,
};

// Condiciones de desbloqueo gradual (estilo Balatro) para cartas avanzadas 3* / 4*.
// Las cartas base de cada set siempre estan disponibles desde la primera partida.
export const CARD_UNLOCK_RULES = {
  overclock_relay:   { text: 'Gana 3 combates en total' },
  optical_cascade:   { text: 'Emite 5,000+ LM en un solo combate' },
  prism_finale:      { text: 'Vence a 2 Jefes en total' },
  strobe_splitter:   { text: 'Alcanza 65 GAIN en un combate' },
  auto_rewind:       { text: 'Logra 8 activaciones en un solo combate' },
  supernova_head:    { text: 'Genera 22 CHARGE en un combate' },
  master_out:        { text: 'Alcanza 10 cargas SYNC en un combate' },
  bitrate_converter: { text: 'Recicla 3 cintas [SCRAP] en EJECT' },
  infinite_tape:     { text: 'Acumula 25 BANDWIDTH en una partida' },
  chromatic_burn:    { text: 'Realiza 6 fusiones en una partida' },
  gold_master_patch: { text: 'Asciende una cinta a rango MK.III' },
  mirror_dub:        { text: 'Completa tu primera Cinta (Pista 09)' },
};

export const BASE_CARDS = [
  ...GENERAL_CARDS, ...RELAY_CARDS, ...GAIN_CARDS,
  ...LOOP_CARDS, ...SYNC_CARDS, ...SCRAP_CARDS, ...DUB_CARDS,
];

export const CARDS = [...BASE_CARDS, ...HYBRID_CARDS];

export const CARD_MAP = Object.fromEntries(CARDS.map((c) => [c.id, c]));
export function getCardDef(id) {
  if (!id) return null;
  return CARD_MAP[id] || resolveHybridDefById(id, CARD_MAP);
}
export function rankIdx(rank) { return Math.min(Math.max((rank || 1) - 1, 0), 2); }
export function rankLabel(rank) { return ['MK.I', 'MK.II', 'MK.III', 'MK.IV'][Math.min(Math.max((rank || 1) - 1, 0), 3)]; }

export function getCardSets(def) {
  if (!def) return ['general'];
  if (Array.isArray(def.sets) && def.sets.length > 0) return def.sets;
  return def.set ? [def.set] : ['general'];
}

export function isHybridCard(def) {
  return Boolean(def && (def.isHybrid || getCardSets(def).length > 1));
}

export function cardMatchesSet(def, setKey) {
  return getCardSets(def).includes(setKey);
}

export function getCardUnlockRule(cardId) {
  return CARD_UNLOCK_RULES[cardId] || null;
}

export function getCardFilterBadge(def, r = 0, isIntro = false) {
  if (!def) return 'BUFF';
  if (typeof def.filterBadge === 'function') return def.filterBadge(r, isIntro);
  if (typeof def.filterBadge === 'string') return def.filterBadge;
  if (def.tags?.includes('PATCH')) return def.params?.targetRank === 1 ? 'MK.I->II' : 'MK.II->III';
  return 'BUFF';
}
