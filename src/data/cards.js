import { RARITY_META, SET_META, SET_GUIDES, ALL_PLAYABLE_SETS } from './sets.js';
import { GENERAL_CARDS } from './cards/general.js';
import { RELAY_CARDS } from './cards/relay.js';
import { GAIN_CARDS } from './cards/gain.js';
import { LOOP_CARDS } from './cards/loop.js';
import { SYNC_CARDS } from './cards/sync.js';
import { SCRAP_CARDS } from './cards/scrap.js';
import { DUB_CARDS } from './cards/dub.js';

export { RARITY_META, SET_META, SET_GUIDES, ALL_PLAYABLE_SETS };

export const CARDS = [
  ...GENERAL_CARDS, ...RELAY_CARDS, ...GAIN_CARDS,
  ...LOOP_CARDS, ...SYNC_CARDS, ...SCRAP_CARDS, ...DUB_CARDS,
];

export const CARD_MAP = Object.fromEntries(CARDS.map((c) => [c.id, c]));
export function getCardDef(id) { return CARD_MAP[id] || null; }
export function rankIdx(rank) { return Math.min(Math.max(rank - 1, 0), 2); }
export function rankLabel(rank) { return ['MK.I', 'MK.II', 'MK.III', 'MK.IV'][Math.min(rank - 1, 3)]; }