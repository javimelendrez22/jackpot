// Loot box view values.
import type { ValsCtx } from '../../app/vals';
import { GEMS } from '../../core/constants';
import { ODDS, TIER_MULT } from '../../core/odds';
import { money } from '../../core/util';
import { LB_HITS, LB_LAND, LB_PRIZES, LB_START, LB_STEP, LB_W, lbGem } from './build';
import type { LbCard } from './build';

export function lootboxVals({ app, s, T, X, R, phase, mode, base: b }: ValsCtx) {
  const on = !!R && phase !== 'choose' && mode === 'lootbox';
  const tix = on && R.ticket ? R.ticket : null;
  const hits = s.lbHits || 0;
  const done = on && phase === 'done';
  const at = (i: number) => -(i * LB_STEP + LB_W / 2);
  const card = (c: LbCard, i: number) => {
    const gem = lbGem(c, i, tix && tix.tier);
    const win = done && (s.winCells || []).indexOf(i) >= 0;
    const near = done && (s.nearCells || []).indexOf(i) >= 0;
    return {
      empty: !gem,
      gemColor: gem ? GEMS[gem].color : T.line2,
      gemName: gem ? (X ? GEMS[gem].xname : GEMS[gem].name) : X ? 'Coal' : 'Empty',
      cash: gem ? money((b * TIER_MULT[c]) / 2) : '$0',
      cashColor: gem ? T.cash : T.dim,
      cls: win ? 'winp' : '',
      ring: win ? `0 0 0 3px ${T.acc}, 0 0 20px ${T.accGlow2}` : near ? `0 0 0 3px ${T.hot}` : 'none',
      op: done && !win && !near && i !== LB_LAND ? 0.45 : 1,
    };
  };
  return {
    isLoot: on,
    pickLoot: () => app.pickMachine('lootbox'),
    lbReady: on && phase === 'ready',
    lbSliding: on && phase === 'spinning',
    lbPlaying: on && (phase === 'ready' || phase === 'spinning'),
    lbHits: hits,
    lbHint:
      phase === 'spinning'
        ? 'What’s inside?'
        : hits === 0
          ? X
            ? 'Tap the present to unwrap it'
            : 'Tap the box to break the lock'
          : LB_HITS - hits + (LB_HITS - hits === 1 ? ' more tap' : ' more taps'),
    lbCards: tix ? tix.grid.map(card) : [],
    lbFrom: at(LB_START) + 'px',
    lbTo: at(LB_LAND) - (tix ? tix.stop || 0 : 0) + 'px',
    lbPay: LB_PRIZES.map((k) => {
      const gems = k === 'DOUBLE' ? ['emerald', 'sapphire'] : [lbGem(k, 0)];
      return {
        colors: gems.map((g) => GEMS[g].color),
        name: gems.map((g) => (X ? GEMS[g].xname : GEMS[g].name)).join(' or '),
        cash: money((b * TIER_MULT[k]) / 2),
        odds: Math.round(ODDS.find((o) => o[0] === k)[1] * 100) + '%',
      };
    }),
    lbHit: () => app.lbHit(),
    lbOpen: () => app.lbOpen(),
    lbSkip: () => app.lbSkip(),
  };
}
