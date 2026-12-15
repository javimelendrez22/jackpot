// Video slot (5x3, five lines) view values.
import type { ValsCtx } from '../../app/vals';
import { money } from '../../core/util';
import { buildCols } from '../shared/reelCols';
import { GRID0, LINES, LINE_COLORS } from './build';

export function videoVals(c: ValsCtx) {
  const { app, s, T, R, phase, mode, base: b } = c;
  const vwc =
    R && mode !== 'classic' && mode !== 'pachislot' && mode !== 'scratch' && mode !== 'pulltab' && mode !== 'lootbox' && !s.spinning
      ? s.winCells || []
      : [];
  const vli = vwc.length >= 3 ? LINES.findIndex((L) => vwc.every((q) => L[q[0]] === q[1])) : -1;
  return {
    isVideo:
      !!R &&
      phase !== 'choose' &&
      mode !== 'classic' &&
      mode !== 'pachislot' &&
      mode !== 'scratch' &&
      mode !== 'pulltab' &&
      mode !== 'lootbox',
    pickVideo: () => app.pickMachine('video'),
    pots: [
      ['Grand', 10, '#FF2D55', 'five 7s'],
      ['Major', 5, '#18E34A', 'five alike'],
      ['Minor', 2, '#4DA3FF', 'four in line'],
      ['Mini', 1, '#B15CFF', 'three in line'],
    ].map((q: any) => ({ name: q[0], amount: money((b * q[1]) / 2), color: q[2], glow: q[2] + '88', glow2: q[2] + '33', rule: q[3] })),
    sideBulbs: Array.from({ length: 7 }, (_, i) => ({ cls: i % 2 ? 'bulb b' : 'bulb', bg: T.bulbs[(i + 2) % 5] })),
    lineRows: [[1, 3], [0], [2, 4]].map((row) => ({
      tabs: row.map((li) => ({
        n: li + 1,
        bg: LINE_COLORS[li],
        op: vli >= 0 && vli !== li ? 0.3 : 1,
        cls: vli === li ? 'vline' : '',
        glow: vli === li ? '0 0 12px ' + LINE_COLORS[li] : 'none',
      })),
    })),
    vidLineOn: vli >= 0,
    vidLineColor: vli >= 0 ? LINE_COLORS[vli] : '#FFFFFF',
    vidL0: vli === 0,
    vidL1: vli === 1,
    vidL2: vli === 2,
    vidL3: vli === 3,
    vidL4: vli === 4,
    tickerText:
      (vli >= 0 ? 'WINNER ON LINE ' + (vli + 1) + ' ✦ ' : '') +
      (R && R.free ? 'FREE PLAY ✦ PLAY MONEY ✦ ' : '') +
      'LINES PAY LEFT TO RIGHT ✦ 3 IN A LINE PAYS 1× ✦ 4 IN A LINE PAYS 2× ✦ 5 ALIKE PAYS 5× ✦ FIVE 7s PAY 10× ✦ ' +
      (R && R.free ? 'NO CASH PAID IN FREE PLAY ✦' : 'FINISH TASKS TO SPIN ✦'),
    cols: buildCols(c, s.grid || GRID0, mode === 'classic' ? null : true),
  };
}
