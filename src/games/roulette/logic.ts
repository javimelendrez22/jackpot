// Roulette play: the result was rolled when the game was picked. Spinning only plays it out.
// The motion itself is CSS (roulette.css); the times here match its keyframes.
export const ROULETTE_MS = 6000;

export const rouletteMethods = {
  rouletteSpin() {
    const R = this.state.roll;
    if (!R || R.phase !== 'ready' || R.mode !== 'roulette' || !R.ticket) return;
    const { tier } = R.ticket;
    const calm = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const total = calm ? 1200 : ROULETTE_MS;
    this.setState({ roll: Object.assign({}, R, { phase: 'spinning' }), spinning: true, winCells: [], nearCells: [] });
    this.sfx('pull');
    try {
      if (navigator.vibrate) navigator.vibrate(20);
    } catch (e) {}
    if (!calm) {
      this.startHum();
      // The ball clicks past the frets, slower and slower, then knocks its way into the pocket.
      for (let t = 120, gap = 60; t < total * 0.76; t += gap, gap *= 1.045) {
        const n = Math.ceil(5 * (1 - t / total));
        this.later(() => {
          this.spinTick(n);
          this.setHum(n);
        }, t);
      }
      [0.8, 0.87, 0.96].forEach((f, i) => this.later(() => this.sfx('stop', i), total * f));
      if (tier.big || tier.near) this.later(() => this.startRiser(total * 0.00024), total * 0.72);
    }
    this.later(() => {
      this.stopHum();
      this.finishRoll(R, tier, R.ticket);
    }, total + 150);
  },
};
