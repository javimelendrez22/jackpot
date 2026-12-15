// Loot box play: tap the crate until the lock breaks, then the strip slides to the pre-rolled card.
import { LB_HITS, LB_LAND, LB_START } from './build';

/** How long the strip slides. Must match .lbstrip in lootbox.css, and so must the curve below. */
const SLIDE_MS = 5200;
const CURVE = [0.12, 0.7, 0.16, 1];

const reduced = () => typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The moments (ms) a new card passes the marker, worked out from the same curve the CSS uses. */
export function lbTicks(): number[] {
  const [x1, y1, x2, y2] = CURVE;
  const bez = (a: number, b: number, u: number) => 3 * a * u * (1 - u) ** 2 + 3 * b * u * u * (1 - u) + u ** 3;
  const total = LB_LAND - LB_START;
  const out: number[] = [];
  let card = 0;
  for (let u = 0; u <= 1; u += 0.001) {
    const passed = Math.floor(bez(y1, y2, u) * total + 0.5);
    if (passed <= card) continue;
    card = passed;
    const ms = Math.round(bez(x1, x2, u) * SLIDE_MS);
    // Cards fly by too fast to hear one by one at first.
    if (!out.length || ms - out[out.length - 1] >= 55) out.push(ms);
  }
  return out;
}

export const lootboxMethods = {
  lbHit() {
    const R = this.state.roll;
    if (!R || R.mode !== 'lootbox' || R.phase !== 'ready' || !R.ticket) return;
    const hits = (this.state.lbHits || 0) + 1;
    if (hits >= LB_HITS) {
      this.lbOpen();
      return;
    }
    this.setState({ lbHits: hits });
    this.sfx('stop', hits);
    try {
      if (navigator.vibrate) navigator.vibrate(18);
    } catch (e) {}
  },
  lbOpen() {
    const R = this.state.roll;
    if (!R || R.mode !== 'lootbox' || R.phase !== 'ready' || !R.ticket) return;
    const t = R.ticket;
    this.setState({ lbHits: LB_HITS, roll: Object.assign({}, R, { phase: 'spinning' }) });
    this.sfx('pull');
    try {
      if (navigator.vibrate) navigator.vibrate([20, 30, 40]);
    } catch (e) {}
    if (reduced()) {
      this.later(() => this.lbFinish(t), 700);
      return;
    }
    lbTicks().forEach((ms) =>
      this.later(() => {
        if (this.lbLive(t)) this.sfx('tick');
      }, ms),
    );
    this.later(() => this.lbFinish(t), SLIDE_MS + 350);
  },
  /** True while this exact box is sliding. Timers left over from a skipped box must not touch the next one. */
  lbLive(t) {
    const R = this.state.roll;
    return !!R && R.mode === 'lootbox' && R.phase === 'spinning' && R.ticket === t;
  },
  lbSkip() {
    const R = this.state.roll;
    if (R) this.lbFinish(R.ticket);
  },
  lbFinish(t) {
    if (!t || !this.lbLive(t)) return;
    this.finishRoll(this.state.roll, t.tier, { grid: t.grid, cells: t.cells, near: t.near, lineText: t.lineText });
  },
};
