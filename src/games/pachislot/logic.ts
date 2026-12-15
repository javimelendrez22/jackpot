// Pachislot play: lever starts the reels, three stop buttons stop them on the pre-rolled result.
import { pick } from '../../core/util';
import { PS, buildSlot, psReachCheck } from './build';

export const pachislotMethods = {
  playSlot(R, tier) {
    const G: any = buildSlot(tier.k);
    G.key = 'gridP';
    this.psG = G;
    this.psTier = tier;
    this.psR = R;
    const strips = [0, 1, 2].map(() => {
      const six = [0, 1, 2, 3, 4, 5].map(() => pick(PS));
      return six.concat(six);
    });
    const pre = (tier.k === 'JACKPOT' || tier.k === 'MEGA WIN') && Math.random() < 0.5;
    this.setState({
      psStrips: strips,
      psStopped: [false, false, false],
      psReach: false,
      psLamp: pre,
      leverDown: true,
      locks: [false, false, false],
      tease: false,
    });
    this.later(() => this.setState({ leverDown: false }), 240);
    this.psSfx('lever');
    if (pre) this.later(() => this.psSfx('lamp'), 260);
    clearInterval(this.spin);
    this.spin = setInterval(() => this.spinTick((this.state.psStopped || []).filter((v) => !v).length), 70);
    this.startHum();
  },
  stopReel(i) {
    const s = this.state;
    const R = s.roll;
    if (!R || R.phase !== 'spinning' || R.mode !== 'pachislot' || !this.psG || (s.psStopped || [])[i]) return;
    const G = this.psG;
    const stopped = s.psStopped.slice();
    stopped[i] = true;
    const reach = !stopped.every(Boolean) && psReachCheck(G.grid, stopped);
    this.setState({
      psStopped: stopped,
      gridP: s.gridP.map((c, j) => (j === i ? G.grid[i] : c)),
      locks: stopped.slice(),
      psReach: reach,
      tease: reach,
    });
    this.psSfx('stop');
    this.setHum(Math.round((stopped.filter((v) => !v).length * 5) / 3));
    try {
      if (navigator.vibrate) navigator.vibrate(15);
    } catch (e) {}
    if (reach && !s.psReach) {
      this.psSfx('reach');
      this.startRiser(1.6);
    }
    if (stopped.every(Boolean)) {
      clearInterval(this.spin);
      this.stopHum();
      const bonus = this.psTier.k === 'JACKPOT' || this.psTier.k === 'MEGA WIN';
      if (bonus && !s.psLamp) {
        this.setState({ psLamp: true });
        this.psSfx('lamp');
      }
      const tier = this.psTier;
      const R0 = this.psR;
      this.later(() => this.finishRoll(R0, tier, G), bonus ? 600 : 260);
    }
  },
};
