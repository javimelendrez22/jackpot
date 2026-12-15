// Builds the view values `v` that every component reads.
// Shared parts live here; each game adds its own values from games/<id>/vals.ts.
import {
  DAY,
  COMBO_MS,
  SIZES,
  GEM_ORDER,
  GEMS,
  VIP,
  WHEEL,
  ACH,
  BOUNTY_PCT,
  CHEST_FULL,
  SRC,
  SRC_ORDER,
  BREAKS,
  CHIP,
  CHIP_PACKS,
} from '../core/constants';
import { THEMES, XLABEL, FLAKES, TIER_COLOR } from '../core/theme';
import { dayKey, need, fmtMult, money, mmss, vipIndex, bountyPct, fmtWhen, chipLabel } from '../core/util';
import { makeSym } from '../games/shared/symbolView';
import { classicVals } from '../games/classic/vals';
import { videoVals } from '../games/video/vals';
import { pachislotVals } from '../games/pachislot/vals';
import { scratchVals } from '../games/scratch/vals';
import { pulltabVals } from '../games/pulltab/vals';
import { prizewheelVals } from '../games/prizewheel/vals';
import { rouletteVals } from '../games/roulette/vals';
import { lootboxVals } from '../games/lootbox/vals';
import { packsVals } from '../games/packs/vals';
import { blindboxVals } from '../games/blindbox/vals';

/** What each game's vals() receives. */
export interface ValsCtx {
  app: any;
  s: any;
  T: any;
  X: boolean;
  R: any;
  res: any;
  phase: string | null;
  mode: string | null;
  /** The base prize for this roll before the tier multiplier (cash = base × multiplier ÷ 2). */
  base: number;
  sym: ReturnType<typeof makeSym>;
}

export function buildVals(app: any) {
  const s = app.state;
  const T = THEMES[s.theme] || THEMES.casino;
  const X = s.theme === 'xmas';
  const sym = makeSym(X);
  const goal = app.props.dailyGoal ?? 5;
  const tk = dayKey(s.now);
  const yk = dayKey(s.now - DAY);
  const today = s.todayKey === tk ? s.today : 0;
  const alive = s.lastDay === tk || s.lastDay === yk || s.shields > 0;
  const n = need(s.level);
  const happyOn = s.happyUntil > s.now;
  const open = s.tasks
    .filter((t) => !t.done)
    .map((t) => {
      const b = bountyPct(t, s, s.now);
      const xpv = Math.round(SIZES[t.size].xp * (t.hot ? 2 : 1) * (1 + b / 100) * (happyOn ? 2 : 1));
      return {
        text: t.text,
        cls: t.hot ? 'hot' : '',
        bd: t.hot ? T.hot : T.line,
        sizeLabel: SIZES[t.size].label + (t.hot ? ' · hot task' : ''),
        bountyOn: b > 0,
        bountyText: 'Bounty +' + b + '% · today only',
        xpLabel: '+' + xpv + ' XP',
        xpColor: t.hot ? T.hot : b > 0 ? T.teal : T.xp,
        complete: () => app.complete(t.id),
        remove: () => app.remove(t.id),
      };
    });
  const done = s.tasks.filter((t) => t.done).map((t) => ({ text: t.text }));
  const comboLeft = s.lastDoneAt ? COMBO_MS - (s.now - s.lastDoneAt) : 0;
  const comboOn = comboLeft > 0 && s.combo > 0;
  let streakMsg = 'Finish a task today to start a streak.';
  let risk = false;
  if (s.lastDay === tk) streakMsg = 'Streak safe for today. Keep the combo rolling.';
  else if (s.lastDay === yk && s.streak > 0) {
    streakMsg = 'Streak at risk: finish one task today to keep your ' + s.streak + '-day run alive.';
    risk = true;
  }
  const sorted = s.rewards.slice().sort((a, b) => a.cost - b.cost);
  const target = sorted.find((r) => r.cost > s.coins);
  const vi = vipIndex(s.totalEarned);
  const nextV = VIP[vi + 1];
  const R = s.roll;
  const res = s.result;
  const phase = R ? R.phase : null;
  const mode = R ? R.mode : null;
  const base = R ? SIZES[R.size].xp * (R.hot ? 2 : 1) * R.comboMult * (1 + R.bPct / 100) * (R.happy ? 2 : 1) : 0;
  const ctx: ValsCtx = { app, s, T, X, R, res, phase, mode, base, sym };

  const wheelSpun = s.wheelDay === tk;
  const wheelReady = !wheelSpun && today >= goal && !s.wheelSpinning;
  const left = Math.max(0, goal - today);
  let wheelInfo = 'Finish ' + left + ' more task' + (left === 1 ? '' : 's') + ' today to unlock a free spin.';
  if (s.wheelSpinning) wheelInfo = 'Round and round…';
  else if (wheelSpun) wheelInfo = s.wheelMsg || 'Spun today. Hit your goal tomorrow to spin again.';
  else if (wheelReady) wheelInfo = 'Goal hit. Your free spin is ready.';
  const chips = [];
  if (R && R.free) {
    chips.push({ text: '1 ' + (X ? 'peppermint' : 'neon') + ' chip per game', color: T.chip });
    chips.push({ text: 'Play money, just for fun', color: T.muted });
  } else if (R) {
    chips.push({ text: SIZES[R.size].label + ' task · ' + SIZES[R.size].xp + ' XP', color: T.muted });
    if (R.hot) chips.push({ text: '2× hot task', color: T.hot });
    if (R.comboMult > 1) chips.push({ text: fmtMult(R.comboMult) + '× combo', color: T.hot });
    if (R.bPct) chips.push({ text: '+' + R.bPct + '% bounty', color: T.teal });
    if (R.happy) chips.push({ text: '2× happy hour', color: T.hot });
  }
  const onVault = s.view === 'vault';
  const onRew = s.view === 'rewards';
  const tab = (on) => ({
    bg: on ? T.acc : T.panel,
    fg: on ? T.onAcc : T.text,
    bd: on ? T.acc : T.line,
    chipBg: on ? T.onAcc : T.sunk,
    chipFg: on ? T.acc : T.muted,
  });
  const gemTotal = GEM_ORDER.reduce((a, k) => a + (s.gems[k] || 0), 0);
  const setHave = GEM_ORDER.filter((k) => (s.gems[k] || 0) > (s.setsPaid || 0)).length;
  const led = s.ledger || [];
  const lf = s.ledFilter || 'all';
  const ledShown = led.filter(
    (e) => lf === 'all' || (lf === 'in' ? e.cash > 0 || e.shield > 0 || (e.gems && e.gems.length) : e.cash < 0 || e.shield < 0),
  );
  const gname = (k) => (X ? GEMS[k].xname : GEMS[k].name);
  const ledRows = ledShown.slice(0, 40).map((e) => {
    const src = SRC[e.src] || SRC.spin;
    const col = T[src.col] || T.text;
    let title = X && src.xname ? src.xname : src.name;
    if (e.src === 'spin' && e.tier)
      title = (X ? XLABEL[e.tier] || e.tier : e.tier).toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase());
    const chips = (e.gems || []).map((k) => ({ text: '+1 ' + gname(k), color: GEMS[k].color }));
    if (e.shield) chips.push({ text: (e.shield > 0 ? '+1' : '−1') + ' shield', color: T.xp });
    if (e.chipsIn) chips.push({ text: '+' + e.chipsIn + (e.chipsIn === 1 ? ' chip' : ' chips'), color: T.chip });
    if (e.chipsOut) {
      title = 'Free Play';
      chips.push({ text: '−' + e.chipsOut + (e.chipsOut === 1 ? ' chip' : ' chips'), color: T.chip });
    }
    return {
      ['is_' + (SRC[e.src] ? e.src : 'spin')]: true,
      color: col,
      title,
      text: e.text,
      when: fmtWhen(e.at, s.now),
      hasCash: !!e.cash,
      amt: (e.cash > 0 ? '+' : '−') + money(Math.abs(e.cash)),
      amtColor: e.cash > 0 ? T.cash : T.hot,
      chips,
    };
  });
  const tracked = SRC_ORDER.reduce((a, k) => a + ((s.earnedBy || {})[k] || 0), 0);
  const earlier = Math.max(0, s.totalEarned - tracked);
  const srcList = SRC_ORDER.filter((k) => (s.earnedBy || {})[k] > 0).map((k) => ({
    name: X && SRC[k].xsum ? SRC[k].xsum : SRC[k].sum,
    v: s.earnedBy[k],
    color: T[SRC[k].col],
  }));
  if (earlier > 0) srcList.push({ name: 'Before the Vault opened', v: earlier, color: T.dim });
  srcList.sort((a, b) => b.v - a.v);
  const vaultVals: any = {
    onVault,
    tasksDisp: onVault || onRew ? 'none' : 'flex',
    vaultDisp: onVault ? 'flex' : 'none',
    rewDisp: onRew ? 'flex' : 'none',
    tasksCur: onVault || onRew ? 'false' : 'page',
    vaultCur: onVault ? 'page' : 'false',
    rewCur: onRew ? 'page' : 'false',
    tabTasks: tab(!onVault && !onRew),
    tabVault: tab(onVault),
    tabRew: tab(onRew),
    goRewards: () => app.setView('rewards'),
    openCount: s.tasks.filter((t) => !t.done).length,
    goTasks: () => app.setView('tasks'),
    goVault: () => app.setView('vault'),
    dialCls: s.now - (s.dialAt || 0) < 2000 ? 'dial' : '',
    vaultTitle: X ? 'The Vault · Santa’s safe' : 'The Vault',
    vaultSub: s.coins > 0 ? 'Every dollar in here came from a finished task.' : 'Empty for now. Finish a task to make your first deposit.',
    vEarned: money(s.totalEarned),
    vSpent: money(Math.max(0, s.totalEarned - s.coins)),
    gemWord: X ? 'Ornaments' : 'Gems',
    gemTotal,
    setsText: (s.setsPaid || 0) + ' full set' + ((s.setsPaid || 0) === 1 ? '' : 's') + ' paid out · $250 each',
    shieldCount: s.shields,
    nextLevel: s.level + 1,
    chestCount: Math.round(((s.chestPts || 0) / CHEST_FULL) * 100) + '%',
    safeTitle: X ? 'Ornament box' : 'Gem safe',
    setHave,
    setPips: GEM_ORDER.map((k) => ({ bg: (s.gems[k] || 0) > (s.setsPaid || 0) ? GEMS[k].color : T.line })),
    ledFilters: [
      ['all', 'All'],
      ['in', 'In'],
      ['out', 'Out'],
    ].map((q) => {
      const on = lf === q[0];
      return {
        label: q[1],
        pressed: on ? 'true' : 'false',
        pick: () => app.setState({ ledFilter: q[0] }),
        bg: on ? T.acc : 'transparent',
        fg: on ? T.onAcc : T.text,
        bd: on ? T.acc : T.line2,
      };
    }),
    ledRows,
    noLedger: ledRows.length === 0,
    ledEmpty:
      led.length === 0
        ? 'No transactions yet. Finish a task and your winnings land here.'
        : lf === 'out'
          ? 'Nothing spent yet. Redeem a break or a reward on the Rewards page.'
          : 'Nothing here yet.',
    ledMore: ledShown.length > 40,
    ledMoreText: 'Showing the latest 40 of ' + ledShown.length + '.',
    sources: srcList.map((q) => ({
      name: q.name,
      amt: money(q.v),
      color: q.color,
      pct: s.totalEarned > 0 ? Math.round((q.v / s.totalEarned) * 100) : 0,
    })),
    noSources: srcList.length === 0,
  };
  const brkVals = (() => {
    const b = s.brk;
    const on = !!b && b.until > s.now;
    const tk = dayKey(s.now);
    const mins = { real: 0, screen: 0 };
    led.forEach((e) => {
      if (e.brk && e.min && dayKey(e.at) === tk) mins[e.brk] = (mins[e.brk] || 0) + e.min;
    });
    const maxRate = Math.max.apply(
      null,
      BREAKS.screen.tiers.map((t) => t[1] / t[0]),
    );
    const groups = ['real', 'screen'].map((k) => {
      const B = BREAKS[k];
      const col = k === 'real' ? T.cash : T.hot;
      return {
        hid: 'brk-' + k,
        isReal: k === 'real',
        isScreen: k === 'screen',
        title: B.title,
        tag: B.tag,
        desc: B.desc,
        color: col,
        bd: col + '66',
        tint: col + '22',
        rows: B.tiers.map((t) => {
          const ok = !on && s.coins >= t[1];
          const rate = t[1] / t[0];
          return {
            len: t[0] + ' min',
            price: money(t[1]),
            rate: '$' + rate.toFixed(2) + ' a minute',
            ratePct: Math.round((rate / maxRate) * 100),
            locked: !ok,
            bg: ok ? col : T.line,
            fg: ok ? (k === 'real' ? '#04210D' : T.happyText) : T.muted,
            aria: 'Start a ' + t[0] + ' minute ' + (k === 'real' ? 'real' : 'screen') + ' break for ' + money(t[1]),
            start: () => app.startBreak(k, t[0], t[1]),
          };
        }),
      };
    });
    const all = BREAKS.real.tiers
      .concat(BREAKS.screen.tiers)
      .map((t) => t[1])
      .concat((s.rewards || []).map((w) => w.cost));
    const real = on && b.kind === 'real';
    return {
      brkOn: on,
      brkClock: on ? mmss(b.until - s.now) : '0:00',
      brkColor: real ? T.cash : T.hot,
      brkGlow: real ? 'rgba(24,227,74,.28)' : 'rgba(255,77,109,.3)',
      brkTitle: on ? (real ? 'Real break · ' : 'Screen break · ') + b.min + ' min' : '',
      brkSub: real ? 'Screens off. Walk away, a bell rings when time is up.' : 'Enjoy it. A bell rings when time is up.',
      endBreak: () => app.endBreak(),
      brkFull: on && !s.brkMin,
      brkReal: real,
      brkPct: on ? Math.min(1, Math.max(0, 1 - (b.until - s.now) / (b.min * 60000))) : 0,
      brkHide: () => app.minimizeBreak(),
      brkShow: () => app.showBreak(),
      brkKey: (e) => {
        if (e.key === 'Escape') app.minimizeBreak();
      },
      brkGroups: groups,
      brkRealToday: mins.real + ' min',
      brkScreenToday: mins.screen + ' min',
      rewChip: on ? mmss(b.until - s.now) : String(all.filter((c) => s.coins >= c).length) + ' ready',
    };
  })();
  Object.assign(vaultVals, brkVals);
  return Object.assign(vaultVals, {
    level: s.level,
    xpText: s.xp + ' / ' + n + ' XP',
    xpPct: Math.round((s.xp / n) * 100),
    vipName: VIP[vi][0],
    vipColor: VIP[vi][2],
    vipNext: nextV ? money(nextV[1] - s.totalEarned) + ' to ' + nextV[0] : 'Top tier',
    vipPct: nextV ? Math.round(((s.totalEarned - VIP[vi][1]) / (nextV[1] - VIP[vi][1])) * 100) : 100,
    cash: money(s.coins),
    streakShown: alive ? s.streak : 0,
    shieldText: s.shields + (s.shields === 1 ? ' shield' : ' shields'),
    todayText: today + ' / ' + goal,
    goalPct: Math.min(100, Math.round((today / goal) * 100)),
    happyOn,
    happyClock: mmss(s.happyUntil - s.now),
    streakMsg,
    streakBg: risk ? (X ? '#3A1414' : '#3A1424') : T.panel,
    streakFg: risk ? '#FFC2CE' : T.muted,
    streakBd: risk ? T.hot : T.line,
    draft: s.draft,
    onDraft: (e) => app.setState({ draft: e.target.value }),
    onDraftKey: (e) => {
      if (e.key === 'Enter') app.addTask();
    },
    addTask: () => app.addTask(),
    sizes: ['S', 'M', 'L'].map((k) => {
      const on = s.size === k;
      return {
        label: SIZES[k].label + ' · ' + SIZES[k].xp + ' XP',
        pick: () => app.setState({ size: k }),
        pressed: on ? 'true' : 'false',
        bg: on ? T.acc : 'transparent',
        fg: on ? T.onAcc : T.text,
        bd: on ? T.acc : T.line2,
      };
    }),
    open,
    noOpen: open.length === 0,
    done,
    hasDone: done.length > 0,
    busy: !!R,
    clearDone: () => app.setState({ tasks: s.tasks.filter((t) => !t.done) }),
    gems: GEM_ORDER.map((k) => {
      const c = s.gems[k] || 0;
      const G = GEMS[k];
      return {
        name: X ? G.xname : G.name,
        color: G.color,
        countColor: c > 0 ? T.text : T.dim,
        odds: G.odds,
        count: c,
        has: c > 0,
        op: c > 0 ? 1 : 0.3,
        bd: c > 0 ? G.color : T.line,
        glow: c > 0 ? '0 0 16px ' + G.color + '55' : 'none',
      };
    }),
    setMsg: (() => {
      const missing = GEM_ORDER.filter((k) => (s.gems[k] || 0) <= (s.setsPaid || 0)).map((k) => (X ? GEMS[k].xname : GEMS[k].name));
      return 'Sets completed: ' + (s.setsPaid || 0) + '. Next set still needs: ' + missing.join(', ') + '.';
    })(),
    achs: ACH.map((a) => {
      const on = !!s.achieved[a.id];
      return {
        name: a.name,
        desc: a.desc,
        color: on ? T.purple : T.dim,
        nameColor: on ? T.text : T.muted,
        bd: on ? T.purple : T.line,
        glow: on ? '0 0 14px ' + T.purpleGlow : 'none',
      };
    }),
    achText: Object.keys(s.achieved).length + ' / ' + ACH.length + ' unlocked',
    wins: s.wins.map((w) => Object.assign({}, w, { labelText: X ? XLABEL[w.label] || w.label : w.label })),
    noWins: s.wins.length === 0,
    comboMult: fmtMult(comboOn ? Math.min(3, 1 + 0.25 * (s.combo - 1)) : 1),
    comboClock: comboOn ? mmss(comboLeft) : '0:00',
    comboPct: comboOn ? Math.round((comboLeft / COMBO_MS) * 100) : 0,
    comboMsg: comboOn
      ? 'Finish another before the clock runs out for ×' + fmtMult(Math.min(3, 1 + 0.25 * s.combo)) + '.'
      : 'Finish tasks within 10 minutes of each other to stack a multiplier, up to ×3.',
    jackpot: s.jackpot,
    chestText: Math.round(((s.chestPts || 0) / CHEST_FULL) * 100) + '% to ' + (X ? 'unwrap' : 'open'),
    pips: [0, 1, 2, 3, 4].map((i) => {
      const f = Math.max(0, Math.min(10, (s.chestPts || 0) - i * 10)) * 10;
      return {
        bg: f >= 100 ? T.purple2 : f <= 0 ? T.line : 'linear-gradient(90deg, ' + T.purple2 + ' ' + f + '%, ' + T.line + ' ' + f + '%)',
      };
    }),
    wheelDeg: s.wheelDeg,
    wheelTrans: s.wheelSpinning ? 'transform 4.6s cubic-bezier(.12,.75,.16,1)' : 'none',
    wheelLabels: WHEEL.map((w, i) => ({ text: X && w.xt ? w.xt : w.t, deg: i * 45 + 22.5 })),
    wheelLocked: !wheelReady,
    wheelBtnCls: wheelReady ? 'readyg' : '',
    wheelBg: wheelReady ? T.acc : T.line,
    wheelFg: wheelReady ? T.onAcc : T.muted,
    wheelLabel: s.wheelSpinning ? 'Spinning…' : wheelReady ? 'Spin free' : wheelSpun ? 'Spun today' : 'Locked',
    wheelInfo,
    wheelInfoColor: wheelReady || (wheelSpun && s.wheelMsg) ? T.text : T.muted,
    spinWheel: () => app.spinWheel(),
    targetMsg: target
      ? money(target.cost - s.coins) + ' to go for ' + target.name
      : sorted.length
        ? 'You can afford anything on your list.'
        : 'Add a reward you actually want.',
    targetPct: target ? Math.round((s.coins / target.cost) * 100) : 100,
    rewards: sorted.map((w) => {
      const ok = s.coins >= w.cost;
      return {
        name: w.name,
        cost: money(w.cost),
        locked: !ok,
        bg: ok ? T.acc : T.line,
        fg: ok ? T.onAcc : T.muted,
        redeem: () => app.redeem(w.id),
        remove: () => app.setState({ rewards: s.rewards.filter((r) => r.id !== w.id) }),
      };
    }),
    chipName: X ? CHIP.xname : CHIP.name,
    chipCount: s.chips || 0,
    chipCol: T.chip,
    chipBd: T.chip + '66',
    chipGlow: T.chipGlow,
    chipBal: (s.chips || 0) === 1 ? '1 chip' : (s.chips || 0) + ' chips',
    ...(() => {
      const have = (s.chips || 0) >= 1;
      const FR = s.roll && s.roll.free;
      return {
        startFree: () => app.startFree(),
        cancelFree: () => app.cancelFree(),
        freeAgain: () => app.freeAgain(),
        fpNavAria: 'Free Play, ' + ((s.chips || 0) === 1 ? '1 chip' : (s.chips || 0) + ' chips') + ' left',
        fpNoChips: !have,
        fpBtnBg: have ? T.chip : T.line,
        fpBtnFg: have ? T.happyText : T.muted,
        fpBtnLabel: have ? 'Play now · 1 chip' : 'Buy a chip to play',
        fpCancelDisp: FR && s.roll.phase === 'choose' ? 'flex' : 'none',
        fpAgainDisp: FR && s.roll.phase === 'done' && s.result && have ? 'inline-block' : 'none',
        fpAgainLabel: 'Again · 1 chip',
        rollKicker: FR ? 'Free Play' : 'Task banked',
        rollKickerCol: FR ? T.chip : T.muted,
        ticketCost: FR ? '1 CHIP' : '1 TASK',
      };
    })(),
    chipPacks: CHIP_PACKS.map(([q, c]) => {
      const ok = s.coins >= c;
      const save = q * CHIP_PACKS[0][1] - c;
      return {
        qty: q === 1 ? '1 chip' : q + ' chips',
        price: money(c),
        each: money(c / q) + ' each',
        save: save > 0 ? 'Save ' + money(save) : 'Single',
        saveCol: save > 0 ? T.chip : T.dim,
        locked: !ok,
        bg: ok ? T.chip : T.line,
        fg: ok ? T.happyText : T.muted,
        bd: save > 0 ? T.chip + '66' : T.line,
        aria: 'Buy ' + chipLabel(q, X) + ' for ' + money(c),
        buy: () => app.buyChips(q, c),
      };
    }),
    rName: s.rName,
    rCost: s.rCost,
    onRName: (e) => app.setState({ rName: e.target.value }),
    onRCost: (e) => app.setState({ rCost: e.target.value.replace(/[^0-9]/g, '') }),
    addReward: () => app.addReward(),

    // ---------- the machine overlay, shared by every game
    showMachine: !!R,
    rollChoose: phase === 'choose',
    rollReady: phase === 'ready',
    rollSpinning: phase === 'spinning',
    rollDone: phase === 'done' && !!res,
    rollTask: R ? R.text : '',
    rollChips: chips,
    pull: () => app.pull(),
    machineCls: s.shake ? 'shake' : '',
    bulbWrap: s.spinning || s.wheelSpinning ? 'fast' : '',
    bulbs: Array.from({ length: 14 }, (_, i) => ({ cls: i % 2 ? 'bulb b' : 'bulb', bg: T.bulbs[i % 5] })),
    ledCredit: money(s.coins),
    ledWin: phase === 'done' && res ? money(s.cashShown) : '$0',
    trayCoins:
      phase === 'done' && res && res.coins > 0
        ? Array.from({ length: Math.min(16, 3 + Math.floor(res.coins / 15)) }, (_, i) => ({
            l: ((i * 37) % 88) + 3,
            b: ((i * 13) % 3) * 5 - 3,
            bg: mode === 'pachislot' ? '#DDE3E9' : X && i % 3 === 0 ? '#E33446' : '#FFD452',
            bd: mode === 'pachislot' ? '#6B7785' : X && i % 3 === 0 ? '#8E1422' : '#C99A1E',
          }))
        : [],
    resLabel: res ? (X ? XLABEL[res.label] : res.label) : '',
    resLine: res ? res.line || '' : '',
    resSize: res && res.big ? 'clamp(36px, 8vw, 56px)' : '34px',
    resColor: res
      ? res.label === 'JACKPOT'
        ? T.accText
        : res.label === 'DOUBLE'
          ? T.xp
          : res.label === 'MEGA WIN'
            ? T.purple
            : res.label === 'WIN'
              ? T.text
              : res.label === 'NO WIN'
                ? T.muted
                : TIER_COLOR[res.label]
      : T.text,
    resXp: res && !res.free ? '+' + res.xp + ' XP' : '',
    resCash: '+' + money(s.cashShown),
    resHasGem: !!(res && res.gem),
    resGemColor: res && res.gem ? GEMS[res.gem].color : T.text,
    resGemName: res && res.gem ? app.gemName(res.gem) : '',
    resBadges: res ? res.badges : [],
    resDetail: res ? res.detail : '',
    collectLabel: res && res.free ? 'Done' : res && res.coins > 0 ? 'Collect ' + money(res.coins) : 'Next task',
    collect: () => app.collect(),

    // ---------- each game's own values
    ...classicVals(ctx),
    ...videoVals(ctx),
    ...pachislotVals(ctx),
    ...scratchVals(ctx),
    ...pulltabVals(ctx),
    ...prizewheelVals(ctx),
    ...rouletteVals(ctx),
    ...lootboxVals(ctx),
    ...packsVals(ctx),
    ...blindboxVals(ctx),

    // ---------- theme, effects, reset, backup
    T,
    themeCls: T.cls,
    isXmas: X,
    notXmas: !X,
    flakes: X ? FLAKES : [],
    toggleTheme: () => app.toggleTheme(),
    xmasPressed: X ? 'true' : 'false',
    switchBg: X ? '#E33446' : T.line2,
    switchX: X ? 19 : 3,
    hotHint: (X ? 'Gold' : 'Red') + ' glow = hot task, 2×. Each day one task gets a +' + BOUNTY_PCT + '% bounty.',
    tagline: X ? 'Every finished task unwraps a present.' : 'Every finished task pulls the lever.',
    gemTitle: X ? 'Ornament box' : 'Gem vault',
    gemDesc: X
      ? 'Every roll hangs an ornament. Each full set of five pays $250.'
      : 'Every roll drops a gem. Each full set of five pays $250.',
    chestTitle: X ? 'Present' : 'Loot chest',
    happyName: X ? 'Jolly hour' : 'Happy hour',
    wheelFill:
      'conic-gradient(' +
      [0, 1, 2, 3, 4, 5, 6, 7].map((i) => T.wheel[i % 4] + ' ' + i * 45 + 'deg ' + (i + 1) * 45 + 'deg').join(', ') +
      ')',
    confetti: s.confetti,
    fireworks: s.fireworks,
    flash: !!s.flash,
    toasts: s.toasts,
    resetOn: s.resetStep > 0,
    resetStep1: s.resetStep === 1,
    resetStep2: s.resetStep === 2,
    resetStepText: 'Step ' + (s.resetStep === 2 ? 2 : 1) + ' of 2',
    resetPip2: s.resetStep === 2 ? T.hot : T.line2,
    resetOpen: () => app.openReset(),
    resetCancel: () => app.closeReset(),
    resetNext: () => app.setState({ resetStep: 2, resetTxt: '' }),
    resetBack: () => app.setState({ resetStep: 1, resetTxt: '' }),
    resetDo: () => app.doReset(),
    resetBackdrop: (e) => {
      if (e.target === e.currentTarget) app.closeReset();
    },
    resetKey: (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        app.closeReset();
      }
    },
    resetInputKey: (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        app.doReset();
      }
    },
    resetTxt: s.resetTxt,
    onResetTxt: (e) => app.setState({ resetTxt: e.target.value }),
    resetLocked: !app.resetOk(),
    resetBtnBg: app.resetOk() ? T.hot : T.line,
    resetBtnFg: app.resetOk() ? T.happyText : T.muted,
    resetCursor: app.resetOk() ? 'pointer' : 'not-allowed',
    resetInputBd: app.resetOk() ? T.hot : T.line2,
    resetFacts: [
      ['Cash', money(s.coins)],
      ['Lifetime earned', money(s.totalEarned)],
      ['Level', 'Lv ' + s.level],
      ['Streak', s.streak + (s.streak === 1 ? ' day' : ' days')],
      ['Tasks done', String(s.totalDone || 0)],
      ['VIP tier', VIP[vipIndex(s.totalEarned)][0]],
      [X ? 'Ornaments' : 'Gems', String(GEM_ORDER.reduce((a, k) => a + ((s.gems || {})[k] || 0), 0))],
      [X ? CHIP.xname : CHIP.name, String(s.chips || 0)],
      ['Achievements', Object.keys(s.achieved || {}).length + ' / ' + ACH.length],
    ].map(([k, v]) => ({ k, v })),
    backupOpen: !!s.backupOpen,
    backupExpanded: s.backupOpen ? 'true' : 'false',
    backupBtnLabel: s.backupOpen ? 'Hide backup' : 'Show backup',
    backupTxt: s.backupTxt,
    backupSize: Math.max(1, Math.round((s.backupTxt || '').length / 1024)) + ' KB',
    backupSelect: (e) => {
      try {
        e.target.select();
      } catch (x) {}
    },
    backupToggle: () => app.toggleBackup(),
    backupCopy: () => app.copyBackup(),
    backupHref: s.backupOpen ? 'data:application/json;charset=utf-8,' + encodeURIComponent(s.backupTxt || '') : '#',
    backupFile: 'jackpot-save-' + dayKey(s.now) + '.json',
    backupMsg: s.backupMsg,
    backupMsgCol: s.backupOk ? T.cash : T.hot,
    importTxt: s.importTxt,
    onImportTxt: (e) => app.setState({ importTxt: e.target.value, importPending: null, importMsg: '' }),
    importCheck: () => app.checkImport(),
    importDo: () => app.doImport(),
    importCancel: () => app.cancelImport(),
    importFile: (e) => app.importFile(e),
    importMsg: s.importMsg,
    importMsgCol: s.importOk ? T.text : T.hot,
    importReady: !!s.importPending,
    importNotReady: !s.importPending,
    importCantCheck: !(s.importTxt || '').trim(),
    resetLoss:
      s.totalEarned > 0
        ? 'You’ll lose ' + money(s.coins) + ' cash, ' + money(s.totalEarned) + ' lifetime earned and level ' + s.level + '.'
        : 'All counters go back to zero.',
  });
}
