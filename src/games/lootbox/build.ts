// Loot box: a strip of prize cards slides past a marker. The card under the marker is the result.
import { tierFor, TIER_MULT } from '../../core/odds';
import type { GemKey, Tier, TierKey } from '../../core/odds';
import type { Outcome } from '../types';

/** What a card on the strip holds: a paying tier, or nothing. */
export type LbCard = 'JACKPOT' | 'MEGA WIN' | 'DOUBLE' | 'WIN' | 'EMPTY';

export const LB_PRIZES = ['JACKPOT', 'MEGA WIN', 'DOUBLE', 'WIN'] as const;
/** Cards on the strip, the one it starts on, and the one it always stops on. */
export const LB_N = 46;
export const LB_START = 3;
export const LB_LAND = 40;
/** Card width and the distance from one card to the next, in px. */
export const LB_W = 104;
export const LB_STEP = 112;
/** Taps needed to break the lock. */
export const LB_HITS = 3;

const mult = (c: LbCard) => (c === 'EMPTY' ? 0 : TIER_MULT[c]);

/** Filler cards follow the real odds, so the strip never oversells the big prizes. */
function filler(): LbCard {
  const k = tierFor(Math.random());
  return k === 'SO CLOSE' || k === 'NO WIN' ? 'EMPTY' : k;
}

/** Reads a strip back: what the card under the marker pays, or whether a jackpot sits right beside an empty one. */
export function lbEval(g: LbCard[]): TierKey {
  const c = g[LB_LAND];
  if (c !== 'EMPTY') return c;
  return g[LB_LAND - 1] === 'JACKPOT' || g[LB_LAND + 1] === 'JACKPOT' ? 'SO CLOSE' : 'NO WIN';
}

/** The gem drawn on card `i`. The card that pays shows the gem that was rolled; a filler 2× card can show either of its two. */
export function lbGem(c: LbCard, i: number, tier?: Tier | null): GemKey | null {
  if (c === 'EMPTY') return null;
  if (i === LB_LAND && tier) return tier.gem;
  return c === 'JACKPOT' ? 'diamond' : c === 'MEGA WIN' ? 'ruby' : c === 'WIN' ? 'amethyst' : i % 2 ? 'emerald' : 'sapphire';
}

function line(kind: TierKey, X: boolean) {
  if (kind === 'JACKPOT') return X ? '10× cash and a snow ornament' : '10× cash and a diamond';
  if (kind === 'MEGA WIN') return X ? '5× cash and a holly ornament' : '5× cash and a ruby';
  if (kind === 'DOUBLE') return X ? '2× cash and an ornament' : '2× cash and a gem';
  if (kind === 'WIN') return X ? '1× cash and a plum ornament' : '1× cash and an amethyst';
  if (kind === 'SO CLOSE') return 'Empty, right beside the 10× prize';
  return X ? 'Nothing but coal in this one' : 'This one was empty';
}

/** `stop` is how far from the middle of the winning card the marker rests, in px. */
export function buildLoot(kind: TierKey, X: boolean): Outcome & { stop: number } {
  const g: LbCard[] = Array.from({ length: LB_N }, filler);
  const win = kind !== 'SO CLOSE' && kind !== 'NO WIN';
  g[LB_LAND] = win ? (kind as LbCard) : 'EMPTY';
  // Only a near miss may stop beside a bigger prize. After a plain loss, the neighbours stay small.
  const cap = Math.max(1, mult(g[LB_LAND]));
  [LB_LAND - 1, LB_LAND + 1].forEach((i) => {
    if (mult(g[i]) > cap) g[i] = 'EMPTY';
  });
  let stop = Math.round((Math.random() - 0.5) * 60);
  let near: number[] = [];
  if (kind === 'SO CLOSE') {
    const side = Math.random() < 0.5 ? -1 : 1;
    g[LB_LAND + side] = 'JACKPOT';
    near = [LB_LAND + side];
    stop = side * (34 + Math.round(Math.random() * 10));
  }
  return { grid: g, cells: win ? [LB_LAND] : [], near, lineText: line(kind, X), stop };
}
