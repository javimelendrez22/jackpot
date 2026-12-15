// Card pack view values.
import type { ValsCtx } from '../../app/vals';
import { ODDS, TIER_MULT } from '../../core/odds';
import { money } from '../../core/util';
import { PK_HIT, PK_N, PK_PRIZES, PK_TIER } from './build';
import type { PkCard } from './build';
import { cardOf, setOf } from './sets';
import type { PkRarity } from './sets/types';

/** How big the reveal is: 0 nothing, 4 the works. */
const LEVEL: Record<PkRarity, number> = { COMMON: 0, MISPRINT: 0, UNCOMMON: 1, RARE: 2, ULTRA: 3, LEGENDARY: 4 };

export function packsVals({ app, s, T, X, R, phase, mode, base: b }: ValsCtx) {
  const on = !!R && phase !== 'choose' && mode === 'packs';
  const tix = on && R.ticket ? R.ticket : null;
  const set = setOf(tix && tix.set);
  const done = on && phase === 'done';
  const ready = on && phase === 'ready';
  const step = ready ? 0 : done ? PK_N + 1 : s.pkStep || 0;
  const shown = Math.max(0, step - 1);
  const charge = !!s.pkCharge && on && !done;

  const color: Record<PkRarity, string> = {
    COMMON: T.muted,
    UNCOMMON: T.teal,
    RARE: X ? T.cash : T.xp,
    ULTRA: X ? T.hot : T.purple,
    LEGENDARY: T.trim,
    MISPRINT: T.hot,
  };
  const frame: Record<PkRarity, string> = {
    COMMON: T.dim,
    UNCOMMON: color.UNCOMMON,
    RARE: `linear-gradient(135deg, ${color.RARE} 30%, ${T.text} 50%, ${color.RARE} 70%)`,
    ULTRA: `linear-gradient(135deg, ${color.ULTRA} 15%, ${T.text} 32%, ${color.ULTRA} 50%, ${T.text} 68%, ${color.ULTRA} 85%)`,
    LEGENDARY: `linear-gradient(135deg, ${T.bulbs.concat(T.bulbs[0]).join(', ')})`,
    MISPRINT: `repeating-linear-gradient(45deg, ${T.dim} 0 7px, ${T.line2} 7px 14px)`,
  };
  const trade = (r: PkRarity) => {
    const k = PK_TIER[r];
    return money(k ? (b * TIER_MULT[k]) / 2 : 0);
  };
  const cards = tix
    ? tix.grid.map((c: PkCard, i: number) => ({
        def: cardOf(set, c.id),
        label: set.labels[c.rarity],
        misprint: c.rarity === 'MISPRINT',
        level: LEVEL[c.rarity],
        color: color[c.rarity],
        frame: frame[c.rarity],
        cash: trade(c.rarity),
        up: i < shown,
        win: done && (s.winCells || []).indexOf(i) >= 0,
        near: done && (s.nearCells || []).indexOf(i) >= 0,
      }))
    : [];
  const cur = shown > 0 ? cards[shown - 1] : null;
  return {
    isPacks: on,
    pickPacks: () => app.pickMachine('packs'),
    pkSet: set,
    pkLook: set.packLook(T),
    pkWrapped: on && step === 0,
    pkRipping: on && !ready && step === 0,
    pkPlaying: on && !done,
    pkShown: shown,
    pkCards: cards,
    pkCur: cur,
    pkCharge: charge,
    pkAllUp: shown >= PK_N,
    pkHint: ready
      ? 'Tap the pack to rip it open'
      : step === 0
        ? 'Here they come…'
        : charge
          ? 'Something shiny…'
          : cur
            ? cur.def.name + ' · ' + cur.label
            : 'Tap to flip the first card',
    pkAction: ready ? 'Rip open the pack' : 'Flip card ' + Math.min(PK_N, shown + 1) + ' of ' + PK_N,
    pkPay: PK_PRIZES.map((r) => ({
      name: set.labels[r],
      frame: frame[r],
      cash: trade(r),
      odds: Math.round(ODDS.find((o) => o[0] === PK_TIER[r])[1] * 100) + '%',
    })),
    pkPayNote: `${set.labels.COMMON} and ${set.labels.MISPRINT.toLowerCase()} cards trade for $0.`,
    pkTap: () => (ready ? app.pkRip() : app.pkFlip()),
    pkAll: () => app.pkAll(),
  };
}
