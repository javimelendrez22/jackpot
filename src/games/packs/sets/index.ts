import { baseball } from './baseball';
import type { CardSet, PkCardDef } from './types';

export const SETS: Record<string, CardSet> = { baseball };
/** The set new packs come from. */
export const CURRENT_SET = baseball;

export const setOf = (id?: string): CardSet => (id && SETS[id]) || CURRENT_SET;
export const cardOf = (set: CardSet, id: string): PkCardDef => set.cards.find((c) => c.id === id) || set.cards[0];
