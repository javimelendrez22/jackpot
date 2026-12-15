// Classic lever slot view values.
import type { ValsCtx } from '../../app/vals';
import { buildCols } from '../shared/reelCols';
import { GRIDC0 } from './build';

export function classicVals(c: ValsCtx) {
  const { app, s, T, X, R, res, phase, mode } = c;
  return {
    isClassic: !!R && phase !== 'choose' && mode === 'classic',
    pickClassic: () => app.pickMachine('classic'),
    leverArm: X
      ? 'repeating-linear-gradient(-45deg, #FFFFFF 0 7px, #E33446 7px 14px)'
      : 'linear-gradient(90deg, #8E9AA6, #F1F4F7 50%, #8E9AA6)',
    leverArmShadow: X ? 'inset -3px 0 4px rgba(0,0,0,.25), inset 3px 0 3px rgba(255,255,255,.5)' : 'none',
    cantPull: !(phase === 'ready' && mode === 'classic'),
    leverCls: s.leverPulled ? 'pulled' : phase === 'ready' ? 'beckon' : '',
    leverOp: phase === 'ready' || s.leverPulled ? 1 : 0.55,
    archBulbs: Array.from({ length: 17 }, (_, i) => {
      const a = Math.PI * (0.035 + (0.93 * i) / 16);
      return { cls: i % 2 ? 'bulb b' : 'bulb', bg: T.bulbs[i % 5], c: (-Math.cos(a)).toFixed(4), s: Math.sin(a).toFixed(4) };
    }),
    classicLamps: (
      [
        ['READY', phase === 'ready', '#FFDF6B'],
        ['SPIN', phase === 'spinning', T.cyan],
        ['WIN', phase === 'done' && !!res && res.coins > 0, T.acc],
      ] as Array<[string, boolean, string]>
    ).map(([t, on, col]) => ({
      t,
      bg: on ? col : '#2A2D33',
      glow: on ? '0 0 10px ' + col + ', inset 0 -2px 2px rgba(0,0,0,.3)' : 'inset 0 1px 2px rgba(0,0,0,.8)',
      cls: on && t !== 'READY' ? 'lampon' : '',
    })),
    ccols: buildCols(c, s.gridC || GRIDC0, mode === 'classic' ? true : null),
  };
}
