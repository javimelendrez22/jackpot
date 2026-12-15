// The prize-game flow shared by every machine: pick a machine, roll, pay out (finishRoll), collect.
// pull() is also the reel engine for the Classic and Video slots.
import { CHEST_FULL, HAPPY_MS, MODE_NAME, SIZES, SIZE_W } from '../../core/constants';
import { rollTier } from '../../core/odds';
import { FW, FWX, THEMES, TIER_COLOR } from '../../core/theme';
import { addGems, bank, fmtMult, freeRoll, money, need, nid, pick } from '../../core/util';
import { PT_N } from '../../games/pulltab/build';
import { GAMES } from '../../games/registry';
import { SYM } from '../../games/shared/reelSymbols';

export const machineMethods = {
  startFree() {
    const s = this.state;
    if (s.roll || s.spinning || s.wheelSpinning) return;
    if ((s.chips || 0) < 1) {
      const T = THEMES[s.theme] || THEMES.casino;
      this.setView('rewards');
      this.pushToasts([['Free Play costs 1 chip. Grab some below.', T.chip]]);
      return;
    }
    this.setState({ roll: freeRoll(), result: null, winCells: [], nearCells: [], psLamp: false, psReach: false });
    this.sfx('tap');
  },
  cancelFree() {
    const R = this.state.roll;
    if (!R || !R.free || R.phase !== 'choose') return;
    this.setState({ roll: null });
    this.sfx('tap');
  },
  freeAgain() {
    const s = this.state;
    const R = s.roll;
    if (!R || !R.free || R.phase !== 'done' || (s.chips || 0) < 1) return;
    this.setState({ roll: freeRoll(), result: null, winCells: [], nearCells: [], psLamp: false, psReach: false, cashShown: 0 });
    this.sfx('tap');
  },
  pickMachine(mode) {
    const R = this.state.roll;
    if (!R || R.phase !== 'choose') return;
    const extra: any = {};
    const fp: any = {};
    if (R.free) {
      const s = this.state;
      if ((s.chips || 0) < 1) return;
      fp.chips = s.chips - 1;
      fp.ledger = s.ledger;
      bank(fp, 'chips', 0, MODE_NAME[mode] || 'A game', { chipsOut: 1 });
      fp.psLamp = false;
      fp.psReach = false;
    }
    // Ticket games (scratch card, pull tab, wheel spin, roulette, loot box, card pack, blind box) are rolled up front: the player then reveals the result.
    const game = GAMES[mode];
    if (game && game.kind === 'ticket') {
      const tier = rollTier();
      extra.ticket = Object.assign(game.build(tier.k, this.state.theme === 'xmas'), {
        tier,
        serial: String(100000 + Math.floor(Math.random() * 900000)),
      });
    }
    this.ptDrag = null;
    this.ptFinishing = false;
    this.setState(
      Object.assign(
        {
          roll: Object.assign({}, R, { phase: 'ready', mode }, extra),
          winCells: [],
          nearCells: [],
          result: null,
          scRev: [false, false, false, false, false, false],
          ptOpen: Array(PT_N).fill(false),
          ptGone: Array(PT_N).fill(false),
          ptPull: null,
          lbHits: 0,
          pkStep: 0,
          pkCharge: false,
          bb: null,
        },
        fp,
      ),
    );
    this.sfx('tap');
  },
  pull() {
    const R = this.state.roll;
    if (!R || R.phase !== 'ready' || GAMES[R.mode]?.kind === 'ticket') return;
    this.sfx('pull');
    try {
      if (navigator.vibrate) navigator.vibrate(20);
    } catch (e) {}
    const C = R.mode === 'classic';
    const N = C ? 3 : 5;
    const key = C ? 'gridC' : 'grid';
    this.setState({
      leverPulled: C,
      roll: Object.assign({}, R, { phase: 'spinning' }),
      spinning: true,
      locks: Array(N).fill(false),
      winCells: [],
      nearCells: [],
      tease: false,
    });
    this.later(() => this.setState({ leverPulled: false }), 450);
    const tier = rollTier();
    if (R.mode === 'pachislot') {
      this.playSlot(R, tier);
      return;
    }
    const G = GAMES[C ? 'classic' : 'video'].build(tier.k, this.state.theme === 'xmas');
    G.key = key;
    this.locked = Array(N).fill(null);
    clearInterval(this.spin);
    const strips = Array.from({ length: N }, () => {
      const six = [0, 1, 2, 3, 4, 5].map(() => pick(SYM));
      return six.concat(six);
    });
    this.setState({ strips });
    this.spin = setInterval(() => this.spinTick(this.locked.filter((v) => !v).length), 70);
    this.startHum();
    const stops = C
      ? tier.near || tier.big
        ? [900, 1400, 2900]
        : [900, 1400, 1900]
      : tier.near
        ? [800, 1050, 2300, 2550, 2800]
        : tier.big
          ? [800, 1050, 1300, 1550, 2900]
          : [800, 1050, 1300, 1550, 1800];
    const last = stops[stops.length - 1];
    stops.forEach((ms, i) =>
      this.later(() => {
        this.locked[i] = G.grid[i];
        this.sfx('stop', i);
        this.setHum(Math.round(((N - 1 - i) * 5) / N));
        this.setState((st) => {
          const o = { locks: this.locked.map(Boolean) };
          o[key] = st[key].map((c, j) => (j === i ? G.grid[i] : c));
          return o;
        });
        if (i === 1 && (tier.big || tier.near)) {
          this.setState({ tease: true });
          this.startRiser((last - stops[1]) / 1000);
        }
        try {
          if (navigator.vibrate) navigator.vibrate(12);
        } catch (e) {}
      }, ms),
    );
    this.later(() => {
      clearInterval(this.spin);
      this.stopHum();
      this.finishRoll(R, tier, G);
    }, last + 120);
  },
  finishFree(R, tier, G) {
    // Free Play: same tier, same reels, same animation, but nothing real changes.
    const s = this.state;
    const T = THEMES[s.theme] || THEMES.casino;
    const shownCash = tier.m > 0 ? Math.round((SIZES[R.size].xp * tier.m) / 2) : 0;
    const n: any = {
      spinning: false,
      locks: [true, true, true, true, true],
      tease: false,
      psReach: false,
      winCells: G.cells,
      nearCells: G.near,
      cashShown: 0,
      roll: Object.assign({}, R, { phase: 'done' }),
    };
    if (G.key) n[G.key] = G.grid;
    n.result = {
      free: true,
      line: G.lineText,
      lineJa: G.lineJa || '',
      label: tier.k,
      xp: 0,
      coins: shownCash,
      gem: tier.gem,
      big: !!tier.big,
      near: !!tier.near,
      detail: 'Free Play is just for fun. Your cash, XP, gems and meters stay as they were.',
      badges: [{ text: 'Play money', color: T.chip }],
    };
    n.confetti = this.makeRain(tier.big ? 40 : tier.m === 2 ? 16 : tier.m === 1 ? 8 : 0, tier.big ? 40 : 0);
    n.fireworks = this.makeFireworks(tier.k === 'JACKPOT' ? 10 : tier.big ? 7 : tier.m === 2 ? 2 : 0);
    n.flash = tier.k === 'JACKPOT';
    n.shake = !!tier.big;
    this.setState(n);
    this.countUp(shownCash);
    this.sfx(tier.big ? 'big' : tier.near ? 'near' : tier.m > 0 ? 'win' : 'lose');
    try {
      if (navigator.vibrate) navigator.vibrate(tier.big ? [60, 40, 60, 40, 120] : 30);
    } catch (e) {}
    this.later(() => this.setState({ shake: false }), 600);
    this.later(() => this.setState({ confetti: [], fireworks: [], flash: false }), 3200);
  },
  finishRoll(R, tier, G) {
    if (R && R.free) {
      this.finishFree(R, tier, G);
      return;
    }
    const s = this.state;
    const now = Date.now();
    const toasts = [];
    const badges = [];
    const base = SIZES[R.size].xp * (R.hot ? 2 : 1);
    const boost = R.comboMult * (1 + R.bPct / 100) * (R.happy ? 2 : 1);
    const xpGain = Math.round(base * Math.max(1, tier.m) * boost);
    const lineCash = tier.m > 0 ? Math.round((base * tier.m * boost) / 2) : 0;
    let bonus = 0;
    const sw = SIZE_W[R.size] || 1;
    let jp = s.jackpot + Math.round(((tier.near ? 18 : tier.m === 0 ? 13 : 8) + Math.floor(Math.random() * 6)) * sw);
    const jpHit = jp >= 100;
    const pend = [];
    if (jpHit) {
      jp -= 100;
      bonus += 100;
      pend.push(['meter', 100, 'Meter filled up']);
      badges.push({ text: 'Meter full +$100', color: '#4FC3FF' });
    }
    let chestPts = (s.chestPts || 0) + Math.round(10 * sw);
    let shields = s.shields;
    if (chestPts >= CHEST_FULL) {
      chestPts -= CHEST_FULL;
      if (Math.random() < 0.3) {
        shields += 1;
        pend.push(['chest', 0, 'Found a streak shield', { shield: 1 }]);
        badges.push({ text: (s.theme === 'xmas' ? 'Present' : 'Chest') + ': shield', color: '#B98CFF' });
      } else {
        const c = pick([25, 40, 60, 80, 150]);
        bonus += c;
        pend.push(['chest', c, 'Opened when full']);
        badges.push({ text: (s.theme === 'xmas' ? 'Present' : 'Chest') + ' +$' + c, color: '#B98CFF' });
      }
    }
    const g = addGems(s.gems, s.setsPaid, tier.gem ? [tier.gem] : []);
    if (g.bonus) {
      bonus += g.bonus;
      pend.push(['set', g.bonus, 'One of each, all five']);
      badges.push({ text: (s.theme === 'xmas' ? 'Ornament set' : 'Gem set') + ' +$250', color: '#4FC3FF' });
    }
    let happyUntil = s.happyUntil;
    if (!(s.happyUntil > now) && Math.random() < 0.06) {
      happyUntil = now + HAPPY_MS;
      badges.push({ text: s.theme === 'xmas' ? 'Jolly hour!' : 'Happy hour!', color: '#FF4D6D' });
    }
    let xp = s.xp + xpGain;
    let level = s.level;
    let up = false;
    while (xp >= need(level)) {
      xp -= need(level);
      level += 1;
      up = true;
    }
    if (up) badges.push({ text: 'Level ' + level, color: '#4DA3FF' });
    const cashGain = lineCash + bonus;
    const parts = [];
    if (R.hot) parts.push('2× hot task');
    if (tier.m > 1) parts.push(tier.m + '× roll');
    if (tier.m === 0) parts.push('No cash this spin. The task XP still counts.');
    if (R.comboMult > 1) parts.push(fmtMult(R.comboMult) + '× combo');
    if (R.bPct) parts.push('+' + R.bPct + '% bounty');
    if (R.happy) parts.push('2× happy hour');
    const stats = Object.assign({}, s.stats, {
      jackpots: s.stats.jackpots + (tier.k === 'JACKPOT' ? 1 : 0),
      bounties: s.stats.bounties + (R.bPct ? 1 : 0),
      happyTasks: s.stats.happyTasks + (R.happy ? 1 : 0),
    });
    const n = Object.assign({}, s, {
      spinning: false,
      locks: [true, true, true, true, true],
      tease: false,
      winCells: G.cells,
      nearCells: G.near,
      xp,
      level,
      jackpot: jp,
      chestPts,
      shields,
      happyUntil,
      stats,
      coins: s.coins + cashGain,
      totalEarned: s.totalEarned + cashGain,
      gems: g.gems,
      setsPaid: g.setsPaid,
      cashShown: 0,
      roll: Object.assign({}, R, { phase: 'done' }),
      wins:
        tier.m > 0
          ? [{ id: nid(), label: tier.k, text: R.text, cash: '+' + money(cashGain), color: TIER_COLOR[tier.k] }].concat(s.wins).slice(0, 6)
          : s.wins,
    });
    if (G.key) n[G.key] = G.grid;
    if (lineCash > 0 || tier.gem) bank(n, 'spin', lineCash, R.text, { tier: tier.k, gems: tier.gem ? [tier.gem] : [], mode: R.mode });
    pend.forEach((a) => bank(n, a[0], a[1], a[2], a[3]));
    n.psReach = false;
    n.tease = false;
    const vipUp = this.applyMeta(n, toasts);
    if (vipUp) badges.push({ text: vipUp[0] + ' VIP', color: vipUp[2] });
    n.result = {
      line: G.lineText,
      lineJa: G.lineJa || '',
      label: tier.k,
      xp: xpGain,
      coins: cashGain,
      gem: tier.gem,
      detail: parts.join(' · ') || 'Base reward',
      big: !!tier.big,
      near: !!tier.near,
      badges,
    };
    const party = tier.big || up || jpHit || !!vipUp;
    n.confetti = this.makeRain(tier.big ? 40 : tier.m === 2 ? 16 : tier.m === 1 ? 8 : 0, party ? 40 : 0);
    n.fireworks = this.makeFireworks(tier.k === 'JACKPOT' ? 10 : tier.big ? 7 : party ? 4 : tier.m === 2 ? 2 : 0);
    n.flash = tier.k === 'JACKPOT' || jpHit;
    n.shake = !!tier.big;
    this.setState(n);
    this.pushToasts(toasts);
    this.countUp(cashGain);
    this.sfx(tier.big ? 'big' : tier.near ? 'near' : tier.m > 0 ? 'win' : 'lose');
    if (up) this.later(() => this.sfx('level'), tier.big ? 2700 : 900);
    try {
      if (navigator.vibrate) navigator.vibrate(tier.big ? [60, 40, 60, 40, 120] : 30);
    } catch (e) {}
    this.later(() => this.setState({ shake: false }), 600);
    this.later(() => this.setState({ confetti: [], fireworks: [], flash: false }), 3200);
  },
  /** On a phone, scrolls the result panel clear of the pinned Collect button if it is out of view. */
  showResult() {
    if (!window.matchMedia?.('(max-width: 640px)').matches) return;
    // After the panel's pop-in, which starts small and would measure short.
    this.later(() => {
      const el = document.querySelector('.m-machine [aria-live] .pop, .m-machine .pop[aria-live]');
      el?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' });
    }, 550);
  },
  collect() {
    this.setState({ roll: null });
    this.sfx('collect');
  },
  countUp(target) {
    clearInterval(this.cu);
    let i = 0;
    const steps = 18;
    this.cu = setInterval(() => {
      i += 1;
      this.setState({ cashShown: Math.round(target * Math.min(1, i / steps)) });
      if (i >= steps) clearInterval(this.cu);
    }, 45);
  },
  makeRain(bills, bits) {
    const out = [];
    const x = this.state.theme === 'xmas';
    for (let i = 0; i < bills; i++) {
      const box = pick(['#E33446', '#2E9B5B', '#5AB0FF']);
      const rib = box === '#E33446' ? '#FFD452' : '#FFFFFF';
      out.push(
        x
          ? {
              left: Math.round(Math.random() * 96),
              w: 28,
              h: 26,
              color:
                'linear-gradient(90deg, transparent 40%, ' +
                rib +
                ' 40% 60%, transparent 60%), linear-gradient(0deg, transparent 40%, ' +
                rib +
                ' 40% 60%, transparent 60%), ' +
                box,
              border: '0',
              radius: 4,
              label: '',
              delay: Math.round(Math.random() * 80) / 100,
              dur: 1.7 + Math.round(Math.random() * 10) / 10,
            }
          : {
              left: Math.round(Math.random() * 96),
              w: 38,
              h: 20,
              color: '#1E9E4F',
              border: '2px solid #0B6B31',
              radius: 3,
              label: '$',
              delay: Math.round(Math.random() * 80) / 100,
              dur: 1.6 + Math.round(Math.random() * 10) / 10,
            },
      );
    }
    for (let i = 0; i < bits; i++)
      out.push({
        left: Math.round(Math.random() * 100),
        w: 6 + Math.round(Math.random() * 6),
        h: 8 + Math.round(Math.random() * 10),
        color: pick(x ? FWX : FW),
        border: '0',
        radius: 2,
        label: '',
        delay: Math.round(Math.random() * 50) / 100,
        dur: 1.4 + Math.round(Math.random() * 10) / 10,
      });
    return out;
  },
  makeFireworks(n) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const P = this.state.theme === 'xmas' ? FWX : FW;
      const c1 = pick(P);
      const c2 = pick(P);
      const d = Math.round(i * 22 + Math.random() * 15) / 100;
      const parts = [];
      for (let j = 0; j < 16; j++) parts.push({ deg: j * 22.5, color: j % 2 ? c1 : c2, delay: d });
      out.push({ x: 8 + Math.round(Math.random() * 84), y: 10 + Math.round(Math.random() * 50), parts });
    }
    return out;
  },
};
