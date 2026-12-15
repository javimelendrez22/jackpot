// Roulette view values.
import type { ValsCtx } from '../../app/vals';
import { money } from '../../core/util';
import { ROULETTE0, ROULETTE_CHIPS, ROULETTE_STEP, ROULETTE_WHEEL, rouletteBeside, rouletteColor } from './build';
import type { RouletteBoard } from './build';

const mix = (c: string, pct: number, into: string) => `color-mix(in srgb, ${c} ${pct}%, ${into})`;

export function rouletteVals({ app, s, T, X, R, phase, mode, base: b }: ValsCtx) {
  const mine = !!R && mode === 'roulette' && phase !== 'choose';
  const { bets, pocket }: RouletteBoard = mine && R.ticket ? R.ticket.grid : ROULETTE0;
  const done = mine && phase === 'done';
  const spinning = mine && phase === 'spinning';
  const pocketBg = { red: mix(X ? T.acc : T.neon, 80, '#000'), black: T.topper, green: mix(T.cash, 52, '#000') };
  const chipBg = X ? { 10: T.trim, 5: T.acc, 2: T.cash, 1: T.lever } : { 10: T.acc, 5: T.purple2, 2: T.xp, 1: T.lever };
  const chip = (m: number) => (m ? { text: m + '×', bg: chipBg[m], fg: X && m === 5 ? T.onAcc : '#0A0F14' } : null);
  const won = (n: number) => done && (s.winCells || []).includes(n);
  const near = (n: number) => done && (s.nearCells || []).includes(n);
  const ringOf = (n: number) => (won(n) ? T.trim : near(n) ? T.hot : done && n === pocket ? T.text : '');

  // Angles. The ball rides on the rotor, so its angle is measured from the 0 pocket.
  const at = ROULETTE_WHEEL.indexOf(pocket) * ROULETTE_STEP;
  const rest = ((pocket * 53) % 81) - 40; // where the winning pocket comes to rest: somewhere near the top
  const prizeSide = bets[rouletteBeside(pocket)[0]] >= 5 ? -1 : 1; // a near miss touches the big prize on its last hop
  const live = spinning || done;
  return {
    isRoulette: mine,
    pickRoulette: () => app.pickMachine('roulette'),
    rouletteSpin: () => app.rouletteSpin(),
    rouletteReady: mine && phase === 'ready',
    rouletteSpinning: spinning,
    rouletteMotion: spinning ? 'roulette-go' : done ? 'roulette-set' : '',
    // Only set once the ball is moving, so nothing on the page gives the result away early.
    rouletteVars: live
      ? {
          '--roulette-rotor': 720 + rest - at + 'deg',
          '--roulette-ball': at - 2520 + 'deg',
          '--roulette-hop': prizeSide * ROULETTE_STEP + 'deg',
        }
      : {},
    roulettePockets: ROULETTE_WHEEL.map((n, i) => ({
      n,
      deg: i * ROULETTE_STEP,
      bg: pocketBg[rouletteColor(n)],
      chip: chip(bets[n]),
      ring: ringOf(n),
    })),
    rouletteCells: bets.map((m, n) => {
      const col = Math.floor((n - 1) / 3);
      const row = 2 - ((n - 1) % 3);
      return {
        n,
        zero: n === 0,
        // Wide screens use the usual 12 × 3 table; phones fold it into two blocks of 6 × 3.
        pos: n ? { '--c': col + 2, '--r': row + 1, '--pc': (col % 6) + 1, '--pr': row + 2 + (col > 5 ? 3 : 0) } : {},
        bg: pocketBg[rouletteColor(n)],
        chip: chip(m),
        ring: ringOf(n),
        dim: done && !ringOf(n),
        cls: won(n) ? 'winp' : '',
      };
    }),
    rouletteChipsSr: ROULETTE_CHIPS.map(
      ({ m }) =>
        m +
        '× on ' +
        bets
          .map((q, n) => (q === m ? n : -1))
          .filter((n) => n >= 0)
          .join(', '),
    ).join('. '),
    roulettePay: ROULETTE_CHIPS.map(({ m, n }) => ({
      chip: chip(m),
      amt: money((b * m) / 2),
      on: n === 1 ? 'on 0' : 'on ' + n + ' numbers',
    })),
    rouletteFelt: mix(T.cash, 16, T.sunk),
    rouletteFeltLine: mix(T.cash, 38, T.sunk),
    rouletteHub: done ? { n: pocket, bg: pocketBg[rouletteColor(pocket)], ring: ringOf(pocket) } : null,
    rouletteStatus: spinning ? 'No more bets' : 'Your chips are down',
    rouletteWheelSr: done
      ? 'The ball stopped on ' + pocket + ' ' + rouletteColor(pocket)
      : spinning
        ? 'The wheel is spinning'
        : 'Roulette wheel',
    rouletteMini:
      'conic-gradient(from ' +
      -ROULETTE_STEP / 2 +
      'deg, ' +
      ROULETTE_WHEEL.map((n, i) => `${pocketBg[rouletteColor(n)]} ${i * ROULETTE_STEP}deg ${(i + 1) * ROULETTE_STEP}deg`).join(', ') +
      ')',
  };
}
