// Classic 3-reel lever slot: lays out reels that show a given result.
import { SYM, NON7 } from '../shared/reelSymbols';
import { pick } from '../../core/util';

export const GRIDC0 = [
  ['★', '7', '$'],
  ['◆', 'BAR', '7'],
  ['$', '★', '◆'],
];
export function classicEval(m) {
  if (m[0] === m[1] && m[1] === m[2]) return m[0] === '7' ? 'JACKPOT' : 'MEGA WIN';
  if (m[0] === m[1] && m[0] !== '7') return 'DOUBLE';
  if (m.indexOf('$') >= 0) return 'WIN';
  return 'NO WIN';
}
export function buildClassic(kind) {
  for (let a = 0; a < 800; a++) {
    const g = [0, 1, 2].map(() => [pick(SYM), pick(SYM), pick(SYM)]);
    let near = [];
    if (kind === 'JACKPOT') {
      g[0][1] = '7';
      g[1][1] = '7';
      g[2][1] = '7';
    } else if (kind === 'MEGA WIN') {
      const x = pick(NON7.filter((z) => z !== '$'));
      g[0][1] = x;
      g[1][1] = x;
      g[2][1] = x;
    } else if (kind === 'DOUBLE') {
      const x = pick(NON7);
      g[0][1] = x;
      g[1][1] = x;
    } else if (kind === 'WIN') {
      g[Math.floor(Math.random() * 3)][1] = '$';
    } else if (kind === 'SO CLOSE') {
      const off = pick([0, 2]);
      g[0][1] = '7';
      g[1][1] = '7';
      g[2][off] = '7';
      near = [
        [0, 1],
        [1, 1],
        [2, off],
      ];
    }
    const m = [g[0][1], g[1][1], g[2][1]];
    const ev = classicEval(m);
    const want = kind === 'SO CLOSE' ? 'NO WIN' : kind;
    if (ev !== want) continue;
    if (kind === 'SO CLOSE' && (m[2] === '7' || m[2] === '$')) continue;
    let cells = [];
    if (kind === 'JACKPOT' || kind === 'MEGA WIN')
      cells = [
        [0, 1],
        [1, 1],
        [2, 1],
      ];
    else if (kind === 'DOUBLE')
      cells = [
        [0, 1],
        [1, 1],
      ];
    else if (kind === 'WIN') cells = m.map((x, c) => (x === '$' ? [c, 1] : null)).filter(Boolean);
    const nm = (x) => (x === '◆' ? 'diamonds' : x === '★' ? 'stars' : x + 's');
    const lineText =
      kind === 'JACKPOT'
        ? 'Three 7s on the line'
        : kind === 'MEGA WIN'
          ? 'Three ' + nm(m[0]) + ' on the line'
          : kind === 'DOUBLE'
            ? 'A pair of ' + nm(m[0])
            : kind === 'WIN'
              ? 'A $ on the line'
              : kind === 'SO CLOSE'
                ? 'The third 7 stopped just off the line'
                : 'No pay on the line';
    return { grid: g, cells, near, lineText };
  }
  return { grid: GRIDC0, cells: [], near: [], lineText: '' };
}
