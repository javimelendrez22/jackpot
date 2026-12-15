// App-wide helpers: timers, bounty of the day, theme, page switching, toasts, achievements and VIP.
import { ACH, GEMS, VIP } from '../core/constants';
import { THEMES } from '../core/theme';
import { bank, dayKey, nid, pick, vipIndex } from '../core/util';

export const appMethods = {
  later(fn, ms) {
    this.timers.push(setTimeout(fn, ms));
  },
  ensureBounty() {
    const s = this.state;
    const tk = dayKey(Date.now());
    if (s.bountyDay === tk || s.roll) return;
    const open = s.tasks.filter((t) => !t.done);
    if (!open.length) return;
    this.setState({ bountyDay: tk, bountyId: pick(open).id });
  },
  toggleTheme() {
    const t = this.state.theme === 'xmas' ? 'casino' : 'xmas';
    this.setState({ theme: t });
    if (this.props.sound !== false) {
      if (t === 'xmas') this.xsfx('toggle');
      else this.beep([523, 784]);
    }
  },
  /** Paints the browser's own areas (iPhone status bar, overscroll) in the current look. */
  paintBrowser() {
    const bg = (THEMES[this.state.theme] || THEMES.casino).bg;
    document.body.style.backgroundColor = bg;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bg);
  },
  setView(v) {
    if (this.state.view === v) return;
    this.setState({ view: v, dialAt: v === 'vault' ? Date.now() : this.state.dialAt });
    this.sfx('tap');
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {}
  },
  gemName(k) {
    return this.state.theme === 'xmas' ? GEMS[k].xname + ' ornament' : GEMS[k].name;
  },
  pushToasts(list) {
    if (!list.length) return;
    const items = list.map((x) => ({ id: nid(), text: x[0], color: x[1] || '#18E34A' }));
    this.setState((st) => ({ toasts: st.toasts.concat(items).slice(-4) }));
    items.forEach((it, i) =>
      this.later(() => this.setState((st) => ({ toasts: st.toasts.filter((z) => z.id !== it.id) })), 5000 + i * 400),
    );
  },
  applyMeta(n, toasts) {
    const ach = Object.assign({}, n.achieved);
    ACH.forEach((a) => {
      if (!ach[a.id] && a.test(n)) {
        ach[a.id] = true;
        n.coins += 50;
        n.totalEarned += 50;
        bank(n, 'ach', 50, a.name);
        toasts.push(['Achievement: ' + a.name + ' · +$50', '#B98CFF']);
      }
    });
    n.achieved = ach;
    const vi = vipIndex(n.totalEarned);
    let vipUp = null;
    if (vi > n.vipPaid) {
      for (let k = n.vipPaid + 1; k <= vi; k++) {
        const b = 100 * k;
        n.coins += b;
        n.totalEarned += b;
        bank(n, 'vip', b, VIP[k][0] + ' tier reached');
        toasts.push([VIP[k][0] + ' VIP reached · +$' + b, VIP[k][2]]);
      }
      n.vipPaid = vi;
      vipUp = VIP[vi];
    }
    return vipUp;
  },
};
