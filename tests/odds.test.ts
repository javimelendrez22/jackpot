import { ODDS, TIER_MULT, makeTier, rollTier, tierFor } from '../src/core/odds';

describe('shared odds', () => {
  it('match the house rules: 10× 3%, 5× 8%, 2× 14%, 1× 20%, near miss 20%, no win 35%', () => {
    expect(ODDS).toEqual([
      ['JACKPOT', 0.03],
      ['MEGA WIN', 0.08],
      ['DOUBLE', 0.14],
      ['WIN', 0.2],
      ['SO CLOSE', 0.2],
      ['NO WIN', 0.35],
    ]);
    expect(ODDS.reduce((a, [, p]) => a + p, 0)).toBeCloseTo(1, 10);
  });

  it('win 45%, lose 55%', () => {
    const win = ODDS.filter(([k]) => TIER_MULT[k] > 0).reduce((a, [, p]) => a + p, 0);
    expect(win).toBeCloseTo(0.45, 10);
  });

  it('cut points are exact', () => {
    expect(tierFor(0)).toBe('JACKPOT');
    expect(tierFor(0.0299999)).toBe('JACKPOT');
    expect(tierFor(0.03)).toBe('MEGA WIN');
    expect(tierFor(0.11)).toBe('DOUBLE');
    expect(tierFor(0.25)).toBe('WIN');
    expect(tierFor(0.45)).toBe('SO CLOSE');
    expect(tierFor(0.65)).toBe('NO WIN');
    expect(tierFor(0.9999999)).toBe('NO WIN');
  });

  it('multipliers and gems per tier', () => {
    expect(makeTier('JACKPOT')).toMatchObject({ m: 10, big: true, gem: 'diamond' });
    expect(makeTier('MEGA WIN')).toMatchObject({ m: 5, big: true, gem: 'ruby' });
    expect(makeTier('DOUBLE', 0.1).gem).toBe('emerald');
    expect(makeTier('DOUBLE', 0.9).gem).toBe('sapphire');
    expect(makeTier('WIN')).toMatchObject({ m: 1, gem: 'amethyst' });
    expect(makeTier('SO CLOSE')).toMatchObject({ m: 0, near: true, gem: null });
    expect(makeTier('NO WIN')).toMatchObject({ m: 0, gem: null });
  });

  it('random rolls land near the published odds', () => {
    const N = 200_000;
    const n: Record<string, number> = {};
    for (let i = 0; i < N; i++) {
      const k = rollTier().k;
      n[k] = (n[k] || 0) + 1;
    }
    for (const [k, p] of ODDS) expect(Math.abs(n[k] / N - p)).toBeLessThan(0.005);
  });
});
