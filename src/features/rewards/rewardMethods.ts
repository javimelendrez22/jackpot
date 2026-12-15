// Spending cash: breaks, your own rewards and Neon Chips.
import { THEMES } from '../../core/theme';
import { bank, chipLabel, nid } from '../../core/util';

export const rewardMethods = {
  startBreak(kind, min, cost) {
    const s = this.state;
    if (s.brk || s.coins < cost) return;
    const real = kind === 'real';
    const label = min + '-min ' + (real ? 'real' : 'screen') + ' break';
    const n = {
      coins: s.coins - cost,
      ledger: s.ledger,
      earnedBy: s.earnedBy,
      brk: { kind, min, until: Date.now() + min * 60000 },
      confetti: this.makeRain(10, 20),
    };
    bank(n, 'reward', -cost, label, { brk: kind, min });
    this.setState(n);
    this.pushToasts([
      [
        real ? 'Break time. ' + min + ' minutes, no screens. Go.' : min + ' minutes of screen time. Enjoy it.',
        real ? '#18E34A' : '#FF4D6D',
      ],
    ]);
    this.sfx('cash');
    this.later(() => this.setState({ confetti: [] }), 3000);
  },
  checkBreak() {
    const b = this.state.brk;
    if (!b || Date.now() < b.until) return;
    this.setState({ brk: null });
    this.pushToasts([[b.kind === 'real' ? 'Break’s over. Welcome back.' : 'Screen time’s up. Phone down, back to it.', '#4FC3FF']]);
    this.breakBell();
  },
  endBreak() {
    const b = this.state.brk;
    if (!b) return;
    this.setState({ brk: null });
    this.pushToasts([[b.kind === 'real' ? 'Back early. Nice.' : 'Back early from your phone. Nice.', '#4FC3FF']]);
    this.sfx('tap');
  },
  redeem(id) {
    const w = this.state.rewards.find((r) => r.id === id);
    if (!w || this.state.coins < w.cost) return;
    const n = {
      coins: this.state.coins - w.cost,
      ledger: this.state.ledger,
      earnedBy: this.state.earnedBy,
      confetti: this.makeRain(10, 20),
    };
    bank(n, 'reward', -w.cost, w.name);
    this.setState(n);
    this.pushToasts([['Cashed in: ' + w.name + '. You earned it.', '#18E34A']]);
    this.sfx('cash');
    this.later(() => this.setState({ confetti: [] }), 3000);
  },
  buyChips(qty, cost) {
    const s = this.state;
    if (!(qty > 0) || s.coins < cost) return;
    const X = s.theme === 'xmas';
    const n = {
      coins: s.coins - cost,
      chips: (s.chips || 0) + qty,
      ledger: s.ledger,
      earnedBy: s.earnedBy,
      confetti: this.makeRain(10, 20),
    };
    bank(n, 'chips', -cost, chipLabel(qty, X), { chipsIn: qty });
    this.setState(n);
    this.pushToasts([['+' + chipLabel(qty, X) + '. Save them for Free Play.', (THEMES[s.theme] || THEMES.casino).chip]]);
    this.sfx('cash');
    this.later(() => this.setState({ confetti: [] }), 3000);
  },
  addReward() {
    const name = this.state.rName.trim();
    const cost = parseInt(this.state.rCost, 10);
    if (!name || !(cost > 0)) return;
    this.setState({ rewards: this.state.rewards.concat([{ id: nid(), name, cost }]), rName: '', rCost: '' });
  },
};
