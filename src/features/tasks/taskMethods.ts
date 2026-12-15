// Task list actions. complete() banks the task and opens the machine picker.
import { COMBO_MS, DAY } from '../../core/constants';
import { bank, bountyPct, dayKey, nid, pick } from '../../core/util';

export const taskMethods = {
  addTask() {
    const text = this.state.draft.trim();
    if (!text) return;
    const hasHot = this.state.tasks.some((t) => t.hot && !t.done);
    const t = { id: nid(), text, size: this.state.size, done: false, hot: !hasHot, createdAt: Date.now() };
    this.setState({ tasks: [t].concat(this.state.tasks), draft: '' });
  },
  remove(id) {
    this.setState({ tasks: this.state.tasks.filter((t) => t.id !== id) });
  },
  complete(id) {
    const s = this.state;
    if (s.roll) return;
    const task = s.tasks.find((t) => t.id === id);
    if (!task || task.done) return;
    const now = Date.now();
    const tk = dayKey(now);
    const yk = dayKey(now - DAY);
    const goal = this.props.dailyGoal ?? 5;
    let streak = s.streak;
    let shields = s.shields;
    let usedShield = false;
    const today = (s.todayKey === tk ? s.today : 0) + 1;
    if (s.lastDay !== tk) {
      if (s.lastDay === yk) streak += 1;
      else if (s.lastDay && shields > 0) {
        shields -= 1;
        streak += 1;
        usedShield = true;
      } else streak = 1;
    }
    const combo = s.lastDoneAt && now - s.lastDoneAt < COMBO_MS ? s.combo + 1 : 1;
    const comboMult = Math.min(3, 1 + 0.25 * (combo - 1));
    const happy = s.happyUntil > now;
    const bPct = bountyPct(task, s, now);
    let tasks = s.tasks.map((t) => (t.id === id ? Object.assign({}, t, { done: true, hot: false }) : t));
    const open = tasks.filter((t) => !t.done);
    if (task.hot || !open.some((t) => t.hot)) {
      const h = open.length ? pick(open).id : null;
      tasks = tasks.map((t) => Object.assign({}, t, { hot: t.id === h }));
    }
    const stats = Object.assign({}, s.stats, {
      maxCombo: Math.max(s.stats.maxCombo, combo),
      goalHit: s.stats.goalHit + (today === goal ? 1 : 0),
    });
    const led = { ledger: s.ledger, earnedBy: s.earnedBy };
    if (usedShield) bank(led, 'shield', 0, 'Kept your streak alive', { shield: -1 });
    this.setState({
      ledger: led.ledger,
      tasks,
      streak,
      shields,
      lastDay: tk,
      todayKey: tk,
      today,
      combo,
      lastDoneAt: now,
      totalDone: s.totalDone + 1,
      stats,
      result: null,
      winCells: [],
      nearCells: [],
      psLamp: false,
      psReach: false,
      roll: { phase: 'choose', mode: null, text: task.text, size: task.size, hot: task.hot, bPct, happy, comboMult },
    });
    if (today === goal) this.pushToasts([['Daily goal hit! Your free wheel spin is unlocked.', '#18E34A']]);
    this.sfx('tap');
  },
};
