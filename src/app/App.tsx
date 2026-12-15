// The app controller: holds all state, saves it, and mixes in the actions from each feature and game.
// Rendering is plain: renderVals() builds the view values `v`, and AppView draws them.
import { Component } from 'react';
import { DAY, KEY } from '../core/constants';
import { gemZero, statsZero, dayKey } from '../core/util';
import { loadSave, writeSave, pickSave } from '../core/save';
import { GRID0 } from '../games/video/build';
import { GRIDC0 } from '../games/classic/build';
import { GRIDP0 } from '../games/pachislot/build';
import { AppView } from './AppView';
import { buildVals } from './vals';
import { soundMethods } from '../core/sound';
import { appMethods } from './appMethods';
import { taskMethods } from '../features/tasks/taskMethods';
import { rewardMethods } from '../features/rewards/rewardMethods';
import { vaultMethods } from '../features/vault/vaultMethods';
import { wheelMethods } from '../features/wheel/wheelMethods';
import { machineMethods } from '../features/machine/machineMethods';
import { pachislotMethods } from '../games/pachislot/logic';
import { scratchMethods, scratchInit } from '../games/scratch/logic';
import { pulltabMethods } from '../games/pulltab/logic';
import { prizewheelMethods } from '../games/prizewheel/logic';
import { rouletteMethods } from '../games/roulette/logic';
import { lootboxMethods } from '../games/lootbox/logic';
import { packsMethods } from '../games/packs/logic';
import { blindboxMethods } from '../games/blindbox/logic';

export interface AppProps {
  /** Tasks per day that unlock the daily wheel. */
  dailyGoal?: number;
  sound?: boolean;
  /** Where the save lives. Defaults to the browser's localStorage; tests pass their own. */
  storage?: { getItem(k: string): string | null; setItem(k: string, v: string): void };
}

export function initialState(t0: number = Date.now()) {
  return {
    tasks: [
      { id: 'a1', text: 'Reply to the email you have been avoiding', size: 'M', done: false, hot: true, createdAt: t0 - 2 * DAY },
      { id: 'a2', text: 'Take out the recycling', size: 'S', done: false, hot: false, createdAt: t0 },
      { id: 'a3', text: 'Two focused hours on the big project', size: 'L', done: false, hot: false, createdAt: t0 - DAY },
    ],
    rewards: [
      { id: 'r1', name: 'One episode of a show', cost: 150 },
      { id: 'r2', name: 'Fancy coffee', cost: 300 },
      { id: 'r3', name: 'Guilt-free hour of gaming', cost: 500 },
    ],
    xp: 0,
    level: 1,
    coins: 0,
    totalEarned: 0,
    vipPaid: 0,
    streak: 0,
    lastDay: null,
    today: 0,
    todayKey: null,
    combo: 0,
    lastDoneAt: 0,
    jackpot: 0,
    chestPts: 0,
    bountyId: null,
    bountyDay: null,
    shields: 0,
    totalDone: 0,
    gems: gemZero(),
    setsPaid: 0,
    chips: 0,
    stats: statsZero(),
    achieved: {},
    wins: [],
    happyUntil: 0,
    wheelDay: null,
    wheelDeg: 0,
    wheelSpinning: false,
    wheelMsg: '',
    ledger: [],
    earnedBy: {},
    view: 'tasks',
    ledFilter: 'all',
    dialAt: 0,
    grid: GRID0,
    gridC: GRIDC0,
    gridP: GRIDP0,
    scRev: [false, false, false, false, false, false],
    ptOpen: [false, false, false, false, false],
    ptGone: [false, false, false, false, false],
    ptPull: null,
    lbHits: 0,
    pkStep: 0,
    pkCharge: false,
    bb: null,
    psStrips: [],
    psStopped: [true, true, true],
    psReach: false,
    psLamp: false,
    leverDown: false,
    locks: [true, true, true, true, true],
    winCells: [],
    nearCells: [],
    tease: false,
    strips: [],
    spinning: false,
    result: null,
    cashShown: 0,
    roll: null,
    leverPulled: false,
    theme: 'casino',
    draft: '',
    size: 'M',
    rName: '',
    rCost: '',
    brk: null,
    brkMin: false,
    now: t0,
    confetti: [],
    fireworks: [],
    flash: false,
    shake: false,
    toasts: [],
    resetStep: 0,
    resetTxt: '',
    backupOpen: false,
    backupTxt: '',
    backupMsg: '',
    backupOk: true,
    importTxt: '',
    importMsg: '',
    importOk: true,
    importPending: null,
  };
}

export class App extends Component<AppProps, any> {
  // Methods from the mixins below are added to the prototype at the bottom of this file.
  [key: string]: any;

  constructor(props: AppProps) {
    super(props);
    this.timers = [];
    scratchInit(this);
    this.state = initialState();
  }

  get storage() {
    return this.props.storage ?? (typeof localStorage !== 'undefined' ? localStorage : undefined);
  }

  componentDidMount() {
    const saved = loadSave(this.storage);
    if (saved) this.setState(saved);
    this.paintBrowser();
    this.tick = setInterval(() => {
      this.setState({ now: Date.now() });
      this.ensureBounty();
      this.checkBreak();
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.tick);
    clearInterval(this.spin);
    clearInterval(this.cu);
    clearInterval(this.pspin);
    this.stopHum(true);
    this.timers.forEach((t) => clearTimeout(t));
  }

  componentDidUpdate(_props: AppProps, prev: any) {
    const s = this.state;
    if (prev.theme !== s.theme) this.paintBrowser();
    if (s.roll?.phase === 'done' && prev.roll?.phase === 'spinning') this.showResult();
    if ((this._rsF || 0) !== s.resetStep) {
      const was = this._rsF || 0;
      this._rsF = s.resetStep;
      const id = s.resetStep === 1 ? 'rsKeep' : s.resetStep === 2 ? 'resetInput' : was ? 'rsOpen' : null;
      if (id)
        this.later(() => {
          try {
            const el = document.getElementById(id);
            if (el) el.focus({ preventScroll: s.resetStep === 0 });
          } catch (e) {}
        }, 30);
    }
    writeSave(s, this.storage);
  }

  renderVals() {
    return buildVals(this);
  }

  render() {
    return <AppView v={this.renderVals()} />;
  }
}

Object.assign(
  App.prototype,
  soundMethods,
  appMethods,
  taskMethods,
  rewardMethods,
  vaultMethods,
  wheelMethods,
  machineMethods,
  pachislotMethods,
  scratchMethods,
  pulltabMethods,
  prizewheelMethods,
  rouletteMethods,
  lootboxMethods,
  packsMethods,
  blindboxMethods,
);

// Re-exported for tests and tools.
export { KEY, dayKey, pickSave };
