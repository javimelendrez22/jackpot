// Video slot (5x3, five paylines): lays out reels that show a given result.
import { SYM, NON7 } from '../shared/reelSymbols';
import { pick } from '../../core/util';

export const LINES = [
  [1, 1, 1, 1, 1],
  [0, 0, 0, 0, 0],
  [2, 2, 2, 2, 2],
  [0, 1, 2, 1, 0],
  [2, 1, 0, 1, 2],
];
export const LINE_COLORS = ['#FF2D55', '#18E34A', '#4DA3FF', '#FFB020', '#B15CFF'];
export const LINE_NAMES = ['Middle line', 'Top line', 'Bottom line', 'V line', 'Inverted V line'];
export const GRID0 = [
  ['7', '★', '$'],
  ['◆', '7', 'BAR'],
  ['$', '★', 'BAR'],
  ['BAR', '◆', '★'],
  ['★', '$', '◆'],
];
export function lineWins(g) {
  const out = [];
  LINES.forEach((L, li) => {
    const s0 = g[0][L[0]];
    let n = 1;
    while (n < 5 && g[n][L[n]] === s0) n += 1;
    if (n >= 3) out.push({ li, sym: s0, n });
  });
  return out;
}
export function buildGrid(kind) {
  for (let a = 0; a < 500; a++) {
    const g = [0, 1, 2, 3, 4].map(() => [pick(SYM), pick(SYM), pick(SYM)]);
    let want = null;
    let near = [];
    if (kind === 'JACKPOT' || kind === 'MEGA WIN') {
      const li = Math.floor(Math.random() * 5);
      const x = kind === 'JACKPOT' ? '7' : pick(NON7);
      LINES[li].forEach((row, c) => {
        g[c][row] = x;
      });
      want = { li, sym: x, n: 5 };
    } else if (kind === 'DOUBLE' || kind === 'WIN') {
      const li = Math.floor(Math.random() * 5);
      const x = pick(SYM);
      const n = kind === 'DOUBLE' ? 4 : 3;
      for (let c = 0; c < n; c++) g[c][LINES[li][c]] = x;
      want = { li, sym: x, n };
    } else if (kind === 'SO CLOSE') {
      const off = pick([0, 2]);
      g[0][1] = '7';
      g[1][1] = '7';
      g[2][off] = '7';
      g[3][2 - off] = '7';
      near = [
        [0, 1],
        [1, 1],
        [2, off],
        [3, 2 - off],
      ];
    }
    const w = lineWins(g);
    const ok = want ? w.length === 1 && w[0].li === want.li && w[0].n === want.n && w[0].sym === want.sym : w.length === 0;
    if (!ok) continue;
    const cells = want ? LINES[want.li].slice(0, want.n).map((row, c) => [c, row]) : [];
    let lineText = kind === 'SO CLOSE' ? 'The 7s landed just off the line' : 'No line this time';
    if (want)
      lineText =
        LINE_NAMES[want.li] +
        ' · ' +
        ['', '', '', 'three', 'four', 'five'][want.n] +
        ' ' +
        (want.sym === '◆' ? 'diamonds' : want.sym === '★' ? 'stars' : want.sym + 's');
    return { grid: g, cells, near, lineText };
  }
  return { grid: GRID0, cells: [], near: [], lineText: '' };
}
