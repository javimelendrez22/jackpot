// "What the reels show must always match what's paid."
// For every game and every result, the board a game lays out must read back as exactly that result.
import type { TierKey } from '../src/core/odds';
import { ODDS, makeTier } from '../src/core/odds';
import { GAMES } from '../src/games/registry';
import { classicEval, GRIDC0 } from '../src/games/classic/build';
import { lineWins, GRID0 } from '../src/games/video/build';
import { psLines, GRIDP0 } from '../src/games/pachislot/build';
import { scEval, SC_WIN, SC0 } from '../src/games/scratch/build';
import { ptEval, PT_WIN, PT0 } from '../src/games/pulltab/build';

import { lbEval, lbGem, LB_LAND, LB_W } from '../src/games/lootbox/build';

const TIERS = ODDS.map(([k]) => k) as TierKey[];
const RUNS = 300;

/** Reads what a board PAYS, independent of the builder: a paying tier, 'NONE', or 'BAD' (shows two wins). */
const readPay: Record<string, (g: any) => string> = {
  classic: (g) => {
    const ev = classicEval([g[0][1], g[1][1], g[2][1]]);
    return ev === 'NO WIN' ? 'NONE' : ev;
  },
  video: (g) => {
    const w = lineWins(g);
    if (w.length > 1) return 'BAD';
    if (w.length === 0) return 'NONE';
    const { sym, n } = w[0];
    if (n === 5) return sym === '7' ? 'JACKPOT' : 'MEGA WIN';
    return n === 4 ? 'DOUBLE' : 'WIN';
  },
  pachislot: (g) => {
    const w = psLines(g);
    const cherry = g[0].includes('CHERRY');
    if (w.length > 1 || (w.length && cherry)) return 'BAD';
    if (w.length === 1) {
      const s = w[0].sym;
      return s === 'R7' ? 'JACKPOT' : s === 'B7' ? 'MEGA WIN' : ['BELL', 'MELON', 'BAR'].includes(s) ? 'DOUBLE' : 'BAD';
    }
    return cherry ? 'WIN' : 'NONE';
  },
  scratch: (g) => {
    const t = scEval(g);
    return t === 'SO CLOSE' || t === 'NO WIN' ? 'NONE' : t;
  },
  pulltab: (g) => {
    const t = ptEval(g);
    return t === 'SO CLOSE' || t === 'NO WIN' ? 'NONE' : t;
  },
  // The card under the marker is the prize.
  lootbox: (g) => (g[LB_LAND] === 'EMPTY' ? 'NONE' : g[LB_LAND]),
};
/** A near miss must actually look like one: top symbols one short. */
const looksNear: Record<string, (g: any) => boolean> = {
  classic: (g) => g[0][1] === '7' && g[1][1] === '7' && (g[2][0] === '7' || g[2][2] === '7'),
  video: (g) => g[0][1] === '7' && g[1][1] === '7',
  pachislot: (g) => g.every((col) => col.includes('R7')),
  scratch: (g) => scEval(g) === 'SO CLOSE',
  pulltab: (g) => ptEval(g) === 'SO CLOSE',
  lootbox: (g) => lbEval(g) === 'SO CLOSE',
};
const FALLBACK: Record<string, any> = { classic: GRIDC0, video: GRID0, pachislot: GRIDP0, scratch: SC0, pulltab: PT0 };

describe.each(Object.keys(GAMES))('%s', (id) => {
  it.each(TIERS)('shows exactly %s, never more or less', (tier) => {
    for (let i = 0; i < RUNS; i++) {
      for (const xmas of [false, true]) {
        const out = GAMES[id].build(tier, xmas);
        expect(out.grid, 'fell back to the default board').not.toBe(FALLBACK[id]);
        const pays = !['SO CLOSE', 'NO WIN'].includes(tier);
        expect(readPay[id](out.grid)).toBe(pays ? tier : 'NONE');
        if (tier === 'SO CLOSE') expect(looksNear[id](out.grid)).toBe(true);
        if (pays) expect(out.cells.length).toBeGreaterThan(0);
        else expect(out.cells.length).toBe(0);
        if (tier === 'SO CLOSE') expect(out.near.length).toBeGreaterThan(0);
        expect(out.lineText).toBeTruthy();
      }
    }
  });
});

it('ticket games highlight the symbol that pays', () => {
  for (const [tier, sym] of Object.entries(SC_WIN)) {
    const out = GAMES.scratch.build(tier as TierKey, false);
    expect(out.cells.map((i: number) => out.grid[i])).toEqual([sym, sym, sym]);
  }
  for (const [tier, sym] of Object.entries(PT_WIN)) {
    const out = GAMES.pulltab.build(tier as TierKey, false);
    expect(out.grid[out.cells[0]]).toEqual([sym, sym, sym]);
  }
});

describe('loot box', () => {
  const rank = ['EMPTY', 'WIN', 'DOUBLE', 'MEGA WIN', 'JACKPOT'];

  it.each(TIERS)('%s: the marker rests on the prize card, and only a near miss stops beside a bigger one', (tier) => {
    for (let i = 0; i < RUNS; i++) {
      const out = GAMES.lootbox.build(tier, false) as any;
      expect(lbEval(out.grid)).toBe(tier);
      expect(Math.abs(out.stop)).toBeLessThan(LB_W / 2);
      if (tier === 'SO CLOSE') continue;
      const cap = Math.max(1, rank.indexOf(out.grid[LB_LAND]));
      for (const j of [LB_LAND - 1, LB_LAND + 1]) expect(rank.indexOf(out.grid[j])).toBeLessThanOrEqual(cap);
    }
  });

  it.each([0.1, 0.9])('the card that pays shows the gem that was rolled', (r) => {
    for (const k of TIERS) {
      const tier = makeTier(k, r);
      const { grid } = GAMES.lootbox.build(k, false);
      expect(lbGem(grid[LB_LAND], LB_LAND, tier)).toBe(tier.gem);
    }
  });
});
