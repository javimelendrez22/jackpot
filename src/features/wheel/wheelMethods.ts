// Daily wheel: one free spin after hitting the daily goal.
import { HAPPY_MS, WHEEL } from '../../core/constants';
import { addGems, bank, dayKey, randomGem } from '../../core/util';

export const wheelMethods = {
  spinWheel() {
    const s = this.state;
    const goal = this.props.dailyGoal ?? 5;
    const tk = dayKey(Date.now());
    const today = s.todayKey === tk ? s.today : 0;
    if (s.wheelSpinning || today < goal || s.wheelDay === tk) return;
    const total = WHEEL.reduce((a, b) => a + b.w, 0);
    let r = Math.random() * total;
    let idx = 0;
    for (let i = 0; i < WHEEL.length; i++) {
      r -= WHEEL[i].w;
      if (r < 0) {
        idx = i;
        break;
      }
    }
    const center = idx * 45 + 22.5;
    const cur = s.wheelDeg;
    const target = cur + 360 * 6 + ((((360 - center - (cur % 360)) % 360) + 360) % 360);
    this.setState({ wheelSpinning: true, wheelDeg: target, wheelDay: tk, wheelMsg: '' });
    let t = 0;
    let gap = 45;
    while (t < 4300) {
      this.later(() => this.sfx('tick'), t);
      t += gap;
      gap *= 1.09;
    }
    this.later(() => this.wheelPrize(idx), 4750);
  },
  wheelPrize(idx) {
    const p = WHEEL[idx];
    const n = Object.assign({}, this.state, { wheelSpinning: false });
    const toasts = [];
    let msg = '';
    if (p.cash) {
      n.coins += p.cash;
      n.totalEarned += p.cash;
      msg = 'You won $' + p.cash + '!';
      bank(n, 'wheel', p.cash, 'Free spin prize');
    }
    if (p.shield) {
      n.shields += 1;
      msg = 'You won a Streak Shield!';
      bank(n, 'wheel', 0, 'Free spin prize', { shield: 1 });
    }
    if (p.happy) {
      n.happyUntil = Date.now() + HAPPY_MS;
      msg = (n.theme === 'xmas' ? 'Jolly hour!' : 'Happy hour!') + ' 2× everything for 15 minutes.';
    }
    if (p.gems || p.diamond) {
      const keys = p.diamond ? ['diamond'] : [randomGem(), randomGem()];
      const g = addGems(n.gems, n.setsPaid, keys);
      n.gems = g.gems;
      n.setsPaid = g.setsPaid;
      bank(n, 'wheel', 0, 'Free spin prize', { gems: keys });
      if (g.bonus) {
        n.coins += g.bonus;
        n.totalEarned += g.bonus;
        bank(n, 'set', g.bonus, 'One of each, all five');
        toasts.push(['Full gem set! +$250', '#4FC3FF']);
      }
      msg = 'You won ' + keys.map((k) => this.gemName(k)).join(' + ') + '!';
    }
    n.wheelMsg = msg;
    this.applyMeta(n, toasts);
    const big = p.diamond || p.happy || p.cash >= 100;
    n.confetti = this.makeRain(p.cash ? Math.min(30, 6 + Math.round(p.cash / 10)) : 6, big ? 36 : 14);
    n.fireworks = this.makeFireworks(big ? 5 : 2);
    this.setState(n);
    this.pushToasts([[msg, '#FF4D6D']].concat(toasts));
    this.sfx('prize');
    this.later(() => this.setState({ confetti: [], fireworks: [] }), 3200);
  },
};
