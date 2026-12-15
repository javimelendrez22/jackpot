// Blind box view values.
import type { ValsCtx } from '../../app/vals';
import { ODDS, TIER_MULT } from '../../core/odds';
import { money } from '../../core/util';
import { BB_PAYS, BB_SERIES, bbBear } from './build';

const SHAKES = ['Something shifts inside', 'Soft, with a bit of a rattle', 'Definitely a bear', 'Still a bear'];

export function blindboxVals({ app, s, T, X, R, phase, mode, base: b }: ValsCtx) {
  const on = !!R && phase !== 'choose' && mode === 'blindbox';
  const tix = on && R.ticket ? R.ticket : null;
  const bb = s.bb || {};
  const ready = on && phase === 'ready';
  const bag = !!bb.bag;
  const done = on && phase === 'done' && !!tix;
  const won = tix && BB_PAYS.find(([, k]) => k === tix.tier.k);
  const look = won ? BB_SERIES.rarity[won[0]] : null;
  const chance = (keys: string[]) => Math.round(ODDS.reduce((a, [k, p]) => a + (keys.includes(k) ? p : 0), 0) * 100) + '%';
  // The bag starts plain and only ever climbs to the rarity that was rolled.
  const glow = phase === 'spinning' && bb.glow ? BB_PAYS[BB_PAYS.length - bb.glow][0] : null;
  return {
    isBlindBox: on,
    pickBlindBox: () => app.pickMachine('blindbox'),
    bbPlaying: ready || (on && phase === 'spinning'),
    bbSealed: ready && !bag,
    bbBagReady: ready && bag,
    bbOpening: on && phase === 'spinning',
    bbShakes: bb.shakes || 0,
    bbTear: bb.tear || 0,
    bbGlow: glow ? bb.glow : 0,
    bbGlowCol: glow ? T[BB_SERIES.rarity[glow].color] : T.lever,
    bbHint:
      on && phase === 'spinning'
        ? glow
          ? BB_SERIES.rarity[glow].name + (bb.glow > 1 ? '!' : '')
          : 'Who’s in there?'
        : bag
          ? 'One more layer. Tap the bag'
          : bb.tear
            ? 'Keep pulling'
            : bb.shakes
              ? SHAKES[Math.min(bb.shakes, SHAKES.length) - 1]
              : 'Tap to shake. Drag the strip to open',
    bbBear: done ? bbBear(tix.grid.bear, tix.tier.k) : null,
    bbCoal: done && X && tix.tier.k === 'NO WIN',
    bbRank: done && won ? BB_PAYS.length - BB_PAYS.indexOf(won) : 0,
    bbRarity: look ? look.name : 'No costume',
    bbRarityCol: look ? T[look.color] : T.muted,
    bbNext: done && tix.grid.next ? bbBear(tix.grid.next, 'JACKPOT') : null,
    bbPay: BB_PAYS.map(([r, k]) => ({
      name: BB_SERIES.rarity[r].name,
      color: T[BB_SERIES.rarity[r].color],
      bears: BB_SERIES.bears[r],
      hidden: r === 'secret',
      cash: money((b * TIER_MULT[k]) / 2),
      odds: chance([k]),
    })).concat({
      name: BB_SERIES.blank.name,
      color: T.muted,
      bears: [BB_SERIES.blank],
      hidden: false,
      cash: '$0',
      odds: chance(['SO CLOSE', 'NO WIN']),
    }),
    bbShake: () => app.bbShake(),
    bbPull: (to: number) => app.bbTear(to),
    bbOpenBag: () => app.bbOpenBag(),
    bbSkip: () => app.bbSkip(),
  };
}
