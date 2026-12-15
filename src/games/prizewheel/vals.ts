// Wheel Spin view values.
import type { ValsCtx } from '../../app/vals';
import { money } from '../../core/util';
import { PW_EASE, PW_MS, PW_REST, PW_SEGS, PW_STEP, pwTurn } from './build';
import type { PwSeg } from './build';

/** A point on the 400 × 400 wheel, `deg` clockwise from the top. */
const pt = (r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return (200 + r * Math.cos(a)).toFixed(2) + ' ' + (200 + r * Math.sin(a)).toFixed(2);
};
const wedge = (r: number, i: number) => `M200 200L${pt(r, i * PW_STEP)}A${r} ${r} 0 0 1 ${pt(r, (i + 1) * PW_STEP)}Z`;
const dot = (r: number, deg: number) => {
  const [x, y] = pt(r, deg).split(' ');
  return { x, y };
};

export function prizewheelVals({ app, s, T, X, R, phase, mode, base: b }: ValsCtx) {
  const on = !!R && phase !== 'choose' && mode === 'prizewheel';
  const tix = on && R.ticket ? R.ticket : null;
  const segs: PwSeg[] = tix ? tix.grid.segs : PW_SEGS;
  const done = on && phase === 'done';
  const moving = phase === 'spinning' || done;
  const paint = (m: PwSeg) =>
    m === 10
      ? { bg: T.trim, fg: T.trimText }
      : m === 5
        ? { bg: X ? T.acc : T.purple2, fg: X ? T.onAcc : T.bg }
        : m === 2
          ? { bg: X ? T.cash : T.xp, fg: T.bg }
          : m === 1
            ? { bg: T.lever, fg: T.bg }
            : { bg: T.sunk, fg: T.muted };
  const cells = s.winCells || [];
  const near = s.nearCells || [];
  return {
    isPrizeWheel: on,
    pickPrizeWheel: () => app.pickMachine('prizewheel'),
    pwSpin: () => app.pwSpin(),
    pwReady: phase === 'ready',
    pwHint: phase === 'spinning' ? 'Round it goes…' : 'Press Spin. The prize under the pointer is yours.',
    pwTransform: 'rotate(' + (moving && tix ? pwTurn(tix.grid.at) : PW_REST).toFixed(3) + 'deg)',
    pwTransition: phase === 'spinning' ? `transform ${PW_MS}ms cubic-bezier(${PW_EASE.join(',')})` : 'none',
    pwSegs: segs.map((m, i) => ({
      ...paint(m),
      d: wedge(176, i),
      rot: 'rotate(' + (i + 0.5) * PW_STEP + ' 200 200)',
      text: m ? m + '×' : X ? 'COAL' : 'MISS',
      size: m === 10 ? 25 : m ? 22 : 12.5,
      star: m === 10,
      op: done && cells.length && !cells.includes(i) ? 0.35 : 1,
    })),
    // Drawn on top of the wheel: the winning segment, or the 10× a near miss just missed.
    pwMarks: done ? [...cells.map((i) => ({ d: wedge(173, i), col: T.text })), ...near.map((i) => ({ d: wedge(173, i), col: T.hot }))] : [],
    pwPegs: segs.map((_, i) => dot(176, i * PW_STEP)),
    pwBulbs: Array.from({ length: 24 }, (_, i) => ({
      ...dot(190, i * 15 + 7.5),
      fill: T.bulbs[i % T.bulbs.length],
      cls: i % 2 ? 'pw-bulb pw-b' : 'pw-bulb',
    })),
    pwPay: ([10, 5, 2, 1] as PwSeg[]).map((m) => ({ ...paint(m), mult: m + '×', amt: money((b * m) / 2) })),
  };
}
