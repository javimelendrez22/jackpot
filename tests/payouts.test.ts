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
import { PW_NEAR, PW_STEP, pwTurn } from '../src/games/prizewheel/build';
import { ROULETTE0 } from '../src/games/roulette/build';
import { PK_HIT, PK_N } from '../src/games/packs/build';
import { SETS } from '../src/games/packs/sets';
import { BB_SERIES } from '../src/games/blindbox/build';
import { lbEval, lbGem, LB_LAND, LB_W } from '../src/games/lootbox/build';

const TIERS = ODDS.map(([k]) => k) as TierKey[];
const RUNS = 300;

/** The pockets around a European wheel, written out again here so the check doesn't trust the builder. */
const WHEEL_ORDER = '0 32 15 19 4 21 2 25 17 34 6 27 13 36 11 30 8 23 10 5 24 16 33 1 20 14 31 9 22 18 29 7 28 12 35 3 26'
  .split(' ')
  .map(Number);
/** Is the ball's pocket right beside a 10× or 5× chip? */
const besideBig = ({ bets, pocket }: { bets: number[]; pocket: number }) => {
  const i = WHEEL_ORDER.indexOf(pocket);
  return [i + 36, i + 1].some((j) => bets[WHEEL_ORDER[j % 37]] >= 5);
};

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
  // Every card that can be traded, added up: two of them would be two prizes.
  packs: (g) => {
    const pays: Record<string, string> = { LEGENDARY: 'JACKPOT', ULTRA: 'MEGA WIN', RARE: 'DOUBLE', UNCOMMON: 'WIN' };
    const hits = g.filter((c: any) => c.rarity !== 'COMMON' && c.rarity !== 'MISPRINT');
    return hits.length > 1 ? 'BAD' : hits.length ? (pays[hits[0].rarity] ?? 'BAD') : 'NONE';
  },
  // The rarity the bear is listed under is the prize. A bear without a costume pays nothing.
  blindbox: (g) => {
    if (g.bear === BB_SERIES.blank.id) return 'NONE';
    const listed = Object.entries(BB_SERIES.bears).filter(([, bears]) => bears.some((b) => b.id === g.bear));
    if (listed.length !== 1 || g.next) return 'BAD';
    return { secret: 'JACKPOT', super: 'MEGA WIN', rare: 'DOUBLE', common: 'WIN' }[listed[0][0]] ?? 'BAD';
  },
  // What is under the pointer once the wheel has turned as far as the machine turns it.
  prizewheel: (g) => {
    const under = (((-pwTurn(g.at) % 360) + 360) % 360) / (360 / g.segs.length);
    if (Math.min(under % 1, 1 - (under % 1)) * PW_STEP < 0.9) return 'BAD'; // on a peg: can't tell which side
    return { 10: 'JACKPOT', 5: 'MEGA WIN', 2: 'DOUBLE', 1: 'WIN', 0: 'NONE' }[g.segs[Math.floor(under)] as number] ?? 'BAD';
  },
  roulette: (g) => {
    // One chip at most per number, always the same mix of chips, and the 10× always on 0.
    if (g.bets.length !== 37 || g.bets[0] !== 10) return 'BAD';
    if (
      g.bets
        .filter(Boolean)
        .sort((a: number, b: number) => b - a)
        .join() !== '10,5,5,5,2,2,2,2,2,1,1,1,1,1,1,1'
    )
      return 'BAD';
    return { 10: 'JACKPOT', 5: 'MEGA WIN', 2: 'DOUBLE', 1: 'WIN', 0: 'NONE' }[g.bets[g.pocket] as number] ?? 'BAD';
  },
};
/** Degrees from the pointer to the edge of the 10x segment. */
const pwGap = (g: any) => {
  const from = g.segs.indexOf(10) * PW_STEP;
  const d = (a: number) => Math.abs(((g.at - a + 540) % 360) - 180);
  return Math.min(d(from), d(from + PW_STEP));
};
/** A near miss must actually look like one: top symbols one short. */
const looksNear: Record<string, (g: any) => boolean> = {
  classic: (g) => g[0][1] === '7' && g[1][1] === '7' && (g[2][0] === '7' || g[2][2] === '7'),
  video: (g) => g[0][1] === '7' && g[1][1] === '7',
  pachislot: (g) => g.every((col) => col.includes('R7')),
  scratch: (g) => scEval(g) === 'SO CLOSE',
  pulltab: (g) => ptEval(g) === 'SO CLOSE',
  lootbox: (g) => lbEval(g) === 'SO CLOSE',
  packs: (g) => g.filter((c: any) => c.rarity === 'MISPRINT').length === 1,
  blindbox: (g) => BB_SERIES.bears.secret.some((b) => b.id === g.next),
  prizewheel: (g) => pwGap(g) <= PW_NEAR,
  roulette: besideBig,
};
const FALLBACK: Record<string, any> = { classic: GRIDC0, video: GRID0, pachislot: GRIDP0, scratch: SC0, pulltab: PT0, roulette: ROULETTE0 };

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

it('a plain loss on the wheel stops well away from the 10×', () => {
  for (let i = 0; i < RUNS; i++) expect(pwGap(GAMES.prizewheel.build('NO WIN', false).grid)).toBeGreaterThan(PW_STEP);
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

it('roulette rings the pocket the ball is in, and only a near miss stops beside a big prize', () => {
  for (const tier of TIERS)
    for (let i = 0; i < RUNS; i++) {
      const { grid, cells, near } = GAMES.roulette.build(tier, false);
      if (!['SO CLOSE', 'NO WIN'].includes(tier)) expect(cells).toEqual([grid.pocket]);
      expect(besideBig(grid)).toBe(tier === 'SO CLOSE');
      if (tier === 'SO CLOSE') {
        expect(near[0]).toBe(grid.pocket);
        expect(grid.bets[near[1]]).toBeGreaterThanOrEqual(5);
      }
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

describe('card pack', () => {
  it.each(TIERS)('%s: five different cards, each drawn at its own rarity, with the prize last', (tier) => {
    for (let i = 0; i < RUNS; i++) {
      const out = GAMES.packs.build(tier, false) as any;
      const set = SETS[out.set];
      expect(new Set(out.grid.map((c: any) => c.id)).size).toBe(PK_N);
      out.grid.forEach((c: any, j: number) => {
        const own = set.cards.find((d) => d.id === c.id)!.rarity;
        expect(own).toBe(c.rarity === 'MISPRINT' ? 'LEGENDARY' : c.rarity);
        if (j !== PK_HIT) expect(c.rarity).toBe('COMMON');
      });
      // Only a near miss has a misprint in it.
      expect(out.grid.some((c: any) => c.rarity === 'MISPRINT')).toBe(tier === 'SO CLOSE');
    }
  });

  it.each(Object.values(SETS))('the $id set has enough cards of every rarity', (set) => {
    const n = (r: string) => set.cards.filter((c) => c.rarity === r).length;
    expect(n('COMMON')).toBeGreaterThanOrEqual(PK_N);
    for (const r of ['UNCOMMON', 'RARE', 'ULTRA', 'LEGENDARY']) expect(n(r)).toBeGreaterThan(0);
    expect(new Set(set.cards.map((c) => c.id)).size).toBe(set.cards.length);
  });
});

describe('blind box', () => {
  it('only a near miss shows another box', () => {
    for (const tier of TIERS)
      for (let i = 0; i < RUNS; i++) expect(!!GAMES.blindbox.build(tier, false).grid.next).toBe(tier === 'SO CLOSE');
  });

  it('every bear has its own id, and every one can turn up', () => {
    const all = [BB_SERIES.blank, ...Object.values(BB_SERIES.bears).flat()].map((b) => b.id);
    expect(new Set(all).size).toBe(all.length);
    const seen = new Set(TIERS.flatMap((k) => Array.from({ length: RUNS }, () => GAMES.blindbox.build(k, false).grid.bear)));
    expect([...seen].sort()).toEqual([...all].sort());
  });
});
