// Blind box: one sealed box, one bear inside. The bear's rarity is the result.
import type { TierKey } from '../../core/odds';
import { pick } from '../../core/util';
import type { Outcome } from '../types';
import { DRESS_UP_BEARS } from './series/dressUpBears';
import type { Bear, Rarity } from './series/types';

/** The series in the box. */
export const BB_SERIES = DRESS_UP_BEARS;

/** What each rarity pays, rarest first. The multipliers themselves are in core/odds.ts. */
export const BB_PAYS: ReadonlyArray<readonly [Rarity, TierKey]> = [
  ['secret', 'JACKPOT'],
  ['super', 'MEGA WIN'],
  ['rare', 'DOUBLE'],
  ['common', 'WIN'],
];

/** Bear ids: the one in your box, and on a near miss the one in the box beside it. */
export interface BbGrid {
  bear: string;
  next: string | null;
}

export const bbRarity = (id: string | null): Rarity | null =>
  BB_PAYS.find(([r]) => BB_SERIES.bears[r].some((b) => b.id === id))?.[0] ?? null;

/** How far up the rarities a tier is: 0 for a loss, 1 (common) to 4 (secret). */
export const bbRank = (tier: TierKey) => {
  const i = BB_PAYS.findIndex(([, k]) => k === tier);
  return i < 0 ? 0 : BB_PAYS.length - i;
};

/** Finds a bear by id. A saved box whose bear has since left the series shows another one worth the same. */
export function bbBear(id: string, tier: TierKey): Bear {
  const r = BB_PAYS.find(([, k]) => k === tier)?.[0];
  const same = r ? BB_SERIES.bears[r] : [BB_SERIES.blank];
  return same.find((b) => b.id === id) || same[0];
}

export function buildBlindBox(kind: TierKey, X: boolean): Outcome & { grid: BbGrid } {
  const won = BB_PAYS.find(([, k]) => k === kind);
  if (won) {
    const bear = pick(BB_SERIES.bears[won[0]]);
    return { grid: { bear: bear.id, next: null }, cells: ['bear'], near: [], lineText: `${bear.name}, ${BB_SERIES.rarity[won[0]].name}` };
  }
  const near = kind === 'SO CLOSE';
  return {
    grid: { bear: BB_SERIES.blank.id, next: near ? pick(BB_SERIES.bears.secret).id : null },
    cells: [],
    near: near ? ['next'] : [],
    lineText: near
      ? `${BB_SERIES.blank.name}. The ${BB_SERIES.rarity.secret.name} one was in the next box`
      : `${BB_SERIES.blank.name}. No costume${X ? ', just coal' : ', no cash'}`,
  };
}
