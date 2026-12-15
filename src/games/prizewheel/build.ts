// Wheel Spin: a 16-segment prize wheel. Prizes and misses alternate, and the segment under the pointer is what pays.
// (Not the daily wheel: that one lives in features/wheel and has its own prizes.)
import type { TierKey } from '../../core/odds';
import { pick } from '../../core/util';
import type { Outcome } from '../types';

/** A segment: its multiplier, or 0 for a miss. */
export type PwSeg = 10 | 5 | 2 | 1 | 0;
export interface PwGrid {
  segs: PwSeg[];
  /** The point on the wheel that stops under the pointer: degrees clockwise from the start of segment 0. */
  at: number;
}

export const PW_SEGS: PwSeg[] = [10, 0, 1, 0, 5, 0, 2, 0, 1, 0, 2, 0, 5, 0, 1, 0];
export const PW_N = PW_SEGS.length;
export const PW_STEP = 360 / PW_N;
export const PW_WIN: Partial<Record<TierKey, PwSeg>> = { JACKPOT: 10, 'MEGA WIN': 5, DOUBLE: 2, WIN: 1 };
/** How close (in degrees) a near miss stops to the edge of the 10×. Every other stop stays further from an edge than this. */
export const PW_NEAR = 3;
const CLEAR = 5;

/** How the wheel sits before the spin: turned half a segment, so the pointer is on a miss. */
export const PW_REST = PW_STEP / 2;
export const PW_TURNS = 7;
export const PW_MS = 6400;
/** Fast start, long slow-down. Used both by the CSS transition and to time the peg clicks. */
export const PW_EASE: [number, number, number, number] = [0.14, 0.5, 0.18, 1];

export const pwIndex = (at: number) => Math.floor(at / PW_STEP);
/** How far to turn the wheel (clockwise) so that `at` ends under the pointer. */
export const pwTurn = (at: number) => 360 * PW_TURNS + 360 - at;

const between = (a: number, b: number) => a + Math.random() * (b - a);
const inside = (i: number) => i * PW_STEP + between(CLEAR, PW_STEP - CLEAR);

export function buildPrizeWheel(kind: TierKey, X: boolean): Outcome & { grid: PwGrid } {
  const segs = PW_SEGS;
  const all = segs.map((_, i) => i);
  const top = segs.indexOf(10);
  const beside = [(top + PW_N - 1) % PW_N, (top + 1) % PW_N];
  const want = PW_WIN[kind];
  if (want) {
    const i = pick(all.filter((j) => segs[j] === want));
    return { grid: { segs, at: inside(i) }, cells: [i], near: [], lineText: 'The wheel stopped on ' + want + '×' };
  }
  if (kind === 'SO CLOSE') {
    // On the miss just before or just after the 10×, right by the peg between them.
    const gap = between(1, PW_NEAR);
    const after = Math.random() < 0.5;
    const at = after ? beside[1] * PW_STEP + gap : (beside[0] + 1) * PW_STEP - gap;
    return { grid: { segs, at }, cells: [], near: [top], lineText: 'One peg away from the 10×' };
  }
  const i = pick(all.filter((j) => segs[j] === 0 && !beside.includes(j)));
  return { grid: { segs, at: inside(i) }, cells: [], near: [], lineText: X ? 'The wheel stopped on coal' : 'The wheel stopped on a miss' };
}

/** When each peg passes the pointer, in ms from the start of the spin. */
export function pwPegTimes(turn: number): number[] {
  const [x1, y1, x2, y2] = PW_EASE;
  const bez = (a: number, b: number, u: number) => 3 * (1 - u) * (1 - u) * u * a + 3 * (1 - u) * u * u * b + u * u * u;
  const out: number[] = [];
  let peg = Math.floor(PW_REST / PW_STEP);
  for (let k = 1; k <= 2000; k++) {
    const u = k / 2000;
    const now = Math.floor((PW_REST + (turn - PW_REST) * bez(y1, y2, u)) / PW_STEP);
    if (now > peg) {
      peg = now;
      out.push(bez(x1, x2, u) * PW_MS);
    }
  }
  return out;
}
