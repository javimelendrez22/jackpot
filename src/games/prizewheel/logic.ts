// Wheel Spin play: one press turns the wheel to the stop that was rolled when the game was picked.
import { PW_MS, pwPegTimes, pwTurn } from './build';

export const prizewheelMethods = {
  pwSpin() {
    const R = this.state.roll;
    if (!R || R.mode !== 'prizewheel' || R.phase !== 'ready' || !R.ticket) return;
    const t = R.ticket;
    this.sfx('pull');
    try {
      if (navigator.vibrate) navigator.vibrate(20);
    } catch (e) {}
    this.setState({ roll: Object.assign({}, R, { phase: 'spinning' }), spinning: true });

    // A click for each peg, thinned out while the wheel is too fast to hear them apart.
    let last = -99;
    pwPegTimes(pwTurn(t.grid.at)).forEach((ms) => {
      if (ms - last < 55) return;
      last = ms;
      this.later(() => this.pwPeg(), ms);
    });
    this.startHum();
    [4, 3, 2, 1, 0].forEach((n, i) => this.later(() => this.setHum(n), 500 + i * 550));
    if (t.tier.big || t.tier.near) this.later(() => this.startRiser(2.2), PW_MS - 2200);

    this.later(() => {
      this.stopHum();
      const now = this.state.roll;
      if (!now || now.mode !== 'prizewheel' || now.phase !== 'spinning') return;
      this.finishRoll(now, t.tier, { grid: t.grid, cells: t.cells, near: t.near, lineText: t.lineText });
    }, PW_MS + 350);
  },
  pwPeg() {
    this.sfx('tick');
    try {
      document
        .getElementById('pwFlap')
        ?.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(16deg)', offset: 0.3 }, { transform: 'rotate(0)' }], { duration: 130 });
    } catch (e) {}
  },
};
