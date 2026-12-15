// Card pack play: rip the pack, then flip the five cards one by one. The pack was rolled when it was picked.
import { PK_HIT, PK_N } from './build';
import type { PkRarity } from './sets/types';

/** How long the wrapper takes to tear off. Must match .pkrip in packs.css. */
const RIP_MS = 850;
/** How long the hit slot shakes before a big card, or a misprint of one, turns over. */
const CHARGE_MS = 1300;
/** How long each kind of last card is shown off before the payout. */
const SHOW_MS: Record<PkRarity, number> = { COMMON: 750, UNCOMMON: 900, RARE: 1100, ULTRA: 1400, LEGENDARY: 1800, MISPRINT: 1100 };
const CHIME: Partial<Record<PkRarity, number>> = { UNCOMMON: 1, RARE: 3, ULTRA: 5, LEGENDARY: 6 };

const reduced = () => typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const buzz = (p: number | number[]) => {
  try {
    if (navigator.vibrate) navigator.vibrate(p);
  } catch (e) {}
};

// state.pkStep: 0 = still wrapped, 1 = cards out but all face down, 1 + n = n cards face up.
export const packsMethods = {
  /** True while this exact pack is being opened. Timers left over from an earlier pack must not touch the next one. */
  pkLive(t) {
    const R = this.state.roll;
    return !!t && !!R && R.mode === 'packs' && R.phase === 'spinning' && R.ticket === t;
  },
  pkRip() {
    const R = this.state.roll;
    if (!R || R.mode !== 'packs' || R.phase !== 'ready' || !R.ticket) return false;
    const t = R.ticket;
    this.setState({ pkStep: 0, pkCharge: false, roll: Object.assign({}, R, { phase: 'spinning' }) });
    this.ptTearSnd(1);
    buzz([20, 30, 40]);
    this.later(
      () => {
        if (this.pkLive(t) && this.state.pkStep === 0) this.setState({ pkStep: 1 });
      },
      reduced() ? 150 : RIP_MS,
    );
    return true;
  },
  pkFlip() {
    const s = this.state;
    const t = s.roll && s.roll.ticket;
    if (!this.pkLive(t) || s.pkStep < 1 || s.pkStep > PK_N || s.pkCharge) return;
    const i = s.pkStep - 1;
    if (i < PK_HIT) {
      this.setState({ pkStep: s.pkStep + 1 });
      this.sfx('tick');
      buzz(12);
      return;
    }
    if (!(t.tier.big || t.tier.near) || reduced()) {
      this.pkLast(t);
      return;
    }
    this.setState({ pkCharge: true });
    this.startRiser(CHARGE_MS / 1000);
    buzz([15, 60, 15, 60, 15, 60, 30]);
    this.later(() => {
      if (this.pkLive(t) && this.state.pkCharge) this.pkLast(t);
    }, CHARGE_MS);
  },
  /** Turns the last card over, then pays out. */
  pkLast(t) {
    const rarity: PkRarity = t.grid[PK_HIT].rarity;
    this.stopHum();
    this.setState({ pkStep: PK_N + 1, pkCharge: false });
    if (CHIME[rarity]) this.scDing(CHIME[rarity]);
    else this.sfx('tick');
    buzz(rarity === 'LEGENDARY' ? [40, 30, 80] : 20);
    this.later(() => {
      if (this.pkLive(t)) this.finishRoll(this.state.roll, t.tier, { grid: t.grid, cells: t.cells, near: t.near, lineText: t.lineText });
    }, SHOW_MS[rarity]);
  },
  /** Skips to all five cards face up. */
  pkAll() {
    const R = this.state.roll;
    if (!R || !R.ticket) return;
    const t = R.ticket;
    if (this.pkRip()) {
      this.later(
        () => {
          if (this.pkLive(t) && this.state.pkStep <= PK_N && !this.state.pkCharge) this.pkLast(t);
        },
        reduced() ? 200 : RIP_MS + 50,
      );
      return;
    }
    if (this.pkLive(t) && this.state.pkStep >= 1 && this.state.pkStep <= PK_N) this.pkLast(t);
  },
};
