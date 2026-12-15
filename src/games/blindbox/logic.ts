// Blind box play: shake the box if you like, tear the strip, open the inner bag, meet the bear.
// The bear was decided when the box was picked.
import { bbRank } from './build';

/** The bag rustles this long, then climbs one rarity per step up to the bear's own, then opens. */
const RUSTLE_MS = 800;
const STEP_MS = 600;
const OPEN_MS = 700;

const reduced = () => typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const buzz = (p: number | number[]) => {
  try {
    if (navigator.vibrate) navigator.vibrate(p);
  } catch (e) {}
};

export const blindboxMethods = {
  /** The box in play, if it is still sealed or its bag is still shut. */
  bbLive() {
    const R = this.state.roll;
    return R && R.mode === 'blindbox' && R.ticket && (R.phase === 'ready' || R.phase === 'spinning') ? R : null;
  },
  bbSet(part) {
    this.setState((s) => ({ bb: Object.assign({}, s.bb, part) }));
  },
  bbShake() {
    const R = this.bbLive();
    const bb = this.state.bb || {};
    if (!R || R.phase !== 'ready' || bb.bag) return;
    this.bbSet({ shakes: (bb.shakes || 0) + 1 });
    this.bbNoise([0, 0.09, 0.2], 0.05, 700);
    buzz([12, 30, 12]);
  },
  /** `to` is how far across the strip is torn, 0 to 100. It can't be stuck back on. */
  bbTear(to) {
    const R = this.bbLive();
    const bb = this.state.bb || {};
    const was = bb.tear || 0;
    if (!R || R.phase !== 'ready' || bb.bag || to <= was) return;
    if (to >= 94) {
      this.bbSet({ tear: 100, bag: true });
      this.bbNoise([0], 0.3, 2600);
      this.sfx('stop', 1);
      buzz(25);
      return;
    }
    this.bbSet({ tear: to });
    if (Math.floor(to / 8) !== Math.floor(was / 8)) this.bbNoise([0], 0.06, 2600);
  },
  bbOpenBag() {
    const R = this.bbLive();
    if (!R || R.phase !== 'ready' || !(this.state.bb || {}).bag) return;
    const t = R.ticket;
    this.bbSet({ glow: 0 });
    this.setState({ roll: Object.assign({}, R, { phase: 'spinning' }) });
    this.bbNoise([0, 0.12, 0.3, 0.42], 0.1, 3600);
    buzz([15, 40, 15]);
    if (reduced()) {
      this.later(() => this.bbFinish(t), 500);
      return;
    }
    const rank = bbRank(t.tier.k);
    for (let i = 1; i <= rank; i++)
      this.later(
        () => {
          if (this.bbLive()?.ticket !== t) return;
          this.bbSet({ glow: i });
          this.sfx('stop', i);
          buzz(10 + i * 10);
        },
        RUSTLE_MS + (i - 1) * STEP_MS,
      );
    // A loss takes as long as a common bear, so waiting gives nothing away.
    this.later(() => this.bbFinish(t), RUSTLE_MS + Math.max(0, rank - 1) * STEP_MS + OPEN_MS);
  },
  bbSkip() {
    const R = this.bbLive();
    if (R) this.bbFinish(R.ticket);
  },
  /** Timers left over from a skipped box must not finish the next one, so this checks the ticket. */
  bbFinish(t) {
    const R = this.bbLive();
    if (!R || R.ticket !== t) return;
    this.finishRoll(R, t.tier, { grid: t.grid, cells: t.cells, near: t.near, lineText: t.lineText });
  },
  /** Cardboard and foil: short bursts of filtered noise starting at each time in `at` (seconds). */
  bbNoise(at: number[], dur: number, freq: number) {
    if (this.props.sound === false) return;
    try {
      const ac = this.ctx();
      const buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
      at.forEach((s) => {
        const src = ac.createBufferSource();
        const f = ac.createBiquadFilter();
        const g = ac.createGain();
        src.buffer = buf;
        f.type = 'bandpass';
        f.frequency.value = freq * (0.85 + Math.random() * 0.3);
        g.gain.value = 0.16;
        src.connect(f);
        f.connect(g);
        g.connect(ac.destination);
        src.start(ac.currentTime + s);
      });
    } catch (e) {}
  },
};
