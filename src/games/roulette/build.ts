// Roulette: a single-zero wheel with chips already on the table. The number the ball stops on pays
// the chip sitting on it, and a number holds one chip at most, so only one prize can ever show.
import type { TierKey } from '../../core/odds';
import { pick, shuffle } from '../../core/util';
import type { Outcome } from '../types';

/** Pocket order around a European wheel, clockwise from 0. */
export const ROULETTE_WHEEL = [
  0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26,
];
export const ROULETTE_N = ROULETTE_WHEEL.length;
export const ROULETTE_STEP = 360 / ROULETTE_N;
const RED = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);

/** How many numbers hold each chip. 0 always holds the 10×. Out of 37 pockets this sits close to the real odds. */
export const ROULETTE_CHIPS = [
  { m: 10, n: 1 },
  { m: 5, n: 3 },
  { m: 2, n: 5 },
  { m: 1, n: 7 },
];
const PAYS: Partial<Record<TierKey, number>> = { JACKPOT: 10, 'MEGA WIN': 5, DOUBLE: 2, WIN: 1 };

export interface RouletteBoard {
  /** Multiplier of the chip on each number 0 to 36, or 0 for no chip. */
  bets: number[];
  /** The number the ball stops on. */
  pocket: number;
}

export function rouletteColor(n: number): 'green' | 'red' | 'black' {
  return n === 0 ? 'green' : RED.has(n) ? 'red' : 'black';
}
/** The numbers on either side of `n` on the wheel. */
export function rouletteBeside(n: number): [number, number] {
  const i = ROULETTE_WHEEL.indexOf(n);
  return [ROULETTE_WHEEL[(i + ROULETTE_N - 1) % ROULETTE_N], ROULETTE_WHEEL[(i + 1) % ROULETTE_N]];
}

/** Puts the chips down. Pockets beside a 10× or 5× stay empty: those are the near misses. */
function layChips() {
  const apart = (a: number, b: number) => Math.min(Math.abs(a - b), ROULETTE_N - Math.abs(a - b)) >= 3;
  let big = [0];
  while (big.length < 1 + ROULETTE_CHIPS[1].n) {
    const open = ROULETTE_WHEEL.map((_, i) => i).filter((i) => big.every((b) => apart(i, b)));
    big = open.length ? big.concat(pick(open)) : [0];
  }
  const bets: number[] = Array(ROULETTE_N).fill(0);
  big.forEach((i, k) => (bets[ROULETTE_WHEEL[i]] = k === 0 ? 10 : 5));
  const near = big.flatMap((i) => rouletteBeside(ROULETTE_WHEEL[i]));
  const rest: number[] = shuffle(ROULETTE_WHEEL.filter((n) => !bets[n] && !near.includes(n)));
  const doubles = ROULETTE_CHIPS[2].n;
  const singles = ROULETTE_CHIPS[3].n;
  rest.slice(0, doubles).forEach((n) => (bets[n] = 2));
  rest.slice(doubles, doubles + singles).forEach((n) => (bets[n] = 1));
  return { bets, near, empty: rest.slice(doubles + singles) };
}

/** Shown only if a save holds no board. */
export const ROULETTE0: RouletteBoard = { bets: Array(ROULETTE_N).fill(0), pocket: 0 };

export function buildRoulette(tier: TierKey): Outcome {
  const { bets, near, empty } = layChips();
  const m = PAYS[tier];
  if (m) {
    const pocket = pick(ROULETTE_WHEEL.filter((n) => bets[n] === m));
    return {
      grid: { bets, pocket },
      cells: [pocket],
      near: [],
      lineText: 'Ball on ' + pocket + ' ' + rouletteColor(pocket) + ', right on your ' + m + '× chip',
    };
  }
  if (tier === 'SO CLOSE') {
    const pocket = pick(near);
    const prize = rouletteBeside(pocket).find((n) => bets[n] >= 5)!;
    return {
      grid: { bets, pocket },
      cells: [],
      near: [pocket, prize],
      lineText: 'Ball on ' + pocket + ', one pocket from the ' + bets[prize] + '× on ' + prize,
    };
  }
  const pocket = pick(empty);
  return { grid: { bets, pocket }, cells: [], near: [], lineText: 'Ball on ' + pocket + ' ' + rouletteColor(pocket) + ', no chip there' };
}
