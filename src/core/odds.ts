// THE ONLY PLACE THE ODDS LIVE.
// Every game (task spins and Free Play alike) gets its result from rollTier() and only *displays* it.
// A game must never decide a payout itself: what the reels show must match what is paid.

export type TierKey = 'JACKPOT' | 'MEGA WIN' | 'DOUBLE' | 'WIN' | 'SO CLOSE' | 'NO WIN';
export type GemKey = 'diamond' | 'ruby' | 'emerald' | 'sapphire' | 'amethyst';

export interface Tier {
  k: TierKey;
  /** Cash multiplier: 10, 5, 2, 1 or 0. */
  m: number;
  big?: boolean;
  near?: boolean;
  gem: GemKey | null;
}

/** Shared odds for every game: 10× 3%, 5× 8%, 2× 14%, 1× 20%, near miss 20%, no win 35%. */
export const ODDS: ReadonlyArray<readonly [TierKey, number]> = [
  ['JACKPOT', 0.03],
  ['MEGA WIN', 0.08],
  ['DOUBLE', 0.14],
  ['WIN', 0.2],
  ['SO CLOSE', 0.2],
  ['NO WIN', 0.35],
];

export const TIER_MULT: Record<TierKey, number> = { JACKPOT: 10, 'MEGA WIN': 5, DOUBLE: 2, WIN: 1, 'SO CLOSE': 0, 'NO WIN': 0 };

export function makeTier(k: TierKey, r: number = Math.random()): Tier {
  if (k === 'JACKPOT') return { k, m: 10, big: true, gem: 'diamond' };
  if (k === 'MEGA WIN') return { k, m: 5, big: true, gem: 'ruby' };
  if (k === 'DOUBLE') return { k, m: 2, gem: r < 0.5 ? 'emerald' : 'sapphire' };
  if (k === 'WIN') return { k, m: 1, gem: 'amethyst' };
  if (k === 'SO CLOSE') return { k, m: 0, near: true, gem: null };
  return { k: 'NO WIN', m: 0, gem: null };
}

/** Picks a result. `r` is a number in [0, 1); pass one in tests to get a fixed result. */
export function tierFor(r: number): TierKey {
  let acc = 0;
  for (const [k, p] of ODDS) {
    acc = Math.round((acc + p) * 1e9) / 1e9; // exact thresholds: .03 .11 .25 .45 .65
    if (r < acc) return k;
  }
  return 'NO WIN';
}

export function rollTier(r: number = Math.random()): Tier {
  return makeTier(tierFor(r));
}
