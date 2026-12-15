// Card pack: five cards, opened one by one. The last one is the hit slot, and the best card decides the cash.
// Only the hit slot is ever better than a common, so no pack shows two prizes.
import type { TierKey } from '../../core/odds';
import { pick, shuffle } from '../../core/util';
import type { Outcome } from '../types';
import { CURRENT_SET } from './sets';
import type { CardSet, PkRarity } from './sets/types';

export interface PkCard {
  id: string;
  rarity: PkRarity;
}

/** Cards in a pack, and the slot that can hold something good. */
export const PK_N = 5;
export const PK_HIT = PK_N - 1;

/** What each rarity trades in for. Commons and misprints trade for nothing. */
export const PK_TIER: Record<PkRarity, TierKey | null> = {
  COMMON: null,
  UNCOMMON: 'WIN',
  RARE: 'DOUBLE',
  ULTRA: 'MEGA WIN',
  LEGENDARY: 'JACKPOT',
  MISPRINT: null,
};
/** Best first, for the pay table. */
export const PK_PRIZES: PkRarity[] = ['LEGENDARY', 'ULTRA', 'RARE', 'UNCOMMON'];

const HIT: Record<TierKey, PkRarity> = {
  JACKPOT: 'LEGENDARY',
  'MEGA WIN': 'ULTRA',
  DOUBLE: 'RARE',
  WIN: 'UNCOMMON',
  'SO CLOSE': 'MISPRINT',
  'NO WIN': 'COMMON',
};
const TIMES: Partial<Record<TierKey, string>> = { JACKPOT: '10×', 'MEGA WIN': '5×', DOUBLE: '2×', WIN: '1×' };

export function buildPack(kind: TierKey, set: CardSet = CURRENT_SET): Outcome & { set: string } {
  const of = (r: PkRarity) => set.cards.filter((c) => c.rarity === r);
  const grid: PkCard[] = shuffle(of('COMMON'))
    .slice(0, PK_N)
    .map((c) => ({ id: c.id, rarity: 'COMMON' as PkRarity }));
  const rarity = HIT[kind];
  let lineText = 'All commons in this pack';
  if (rarity !== 'COMMON') {
    const c = pick(of(rarity === 'MISPRINT' ? 'LEGENDARY' : rarity));
    grid[PK_HIT] = { id: c.id, rarity };
    lineText = TIMES[kind]
      ? `${c.name}, ${set.labels[rarity]}: trades for ${TIMES[kind]} cash`
      : `${c.name}, but it’s a ${set.labels.MISPRINT.toLowerCase()}: no trade value`;
  }
  return { grid, cells: TIMES[kind] ? [PK_HIT] : [], near: kind === 'SO CLOSE' ? [PK_HIT] : [], lineText, set: set.id };
}
