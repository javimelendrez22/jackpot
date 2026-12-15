// Pachislot (3x3, stop buttons): lays out reels that show a given result.
import { pick } from '../../core/util';

export const PS = ['R7', 'B7', 'BAR', 'BELL', 'MELON', 'CHERRY', 'REPLAY'];
export const PS_LINES = [
  [1, 1, 1],
  [0, 0, 0],
  [2, 2, 2],
  [0, 1, 2],
  [2, 1, 0],
];
export const PS_LINE_NAMES = ['Middle line', 'Top line', 'Bottom line', 'Diagonal', 'Diagonal'];
export const PS_NAMES = { R7: 'red 7s', B7: 'blue 7s', BAR: 'BARs', BELL: 'bells', MELON: 'watermelons' };
export const PS_LINE_JA = ['中段ライン', '上段ライン', '下段ライン', '右下がりライン', '右上がりライン'];
export const PS_JA = { R7: '赤7', B7: '青7', BAR: 'BAR', BELL: 'ベル', MELON: 'スイカ' };
export const PS_RES_JA = {
  JACKPOT: '大当り!',
  'MEGA WIN': 'ボーナス!',
  DOUBLE: '当り!',
  WIN: 'チェリー!',
  'SO CLOSE': 'おしい!',
  'NO WIN': 'ざんねん',
  BANKED: '貯金',
};
export const GRIDP0 = [
  ['BELL', 'R7', 'REPLAY'],
  ['MELON', 'BAR', 'B7'],
  ['REPLAY', 'BELL', 'MELON'],
];
export function psLines(g) {
  const out = [];
  PS_LINES.forEach((L, li) => {
    const a = g[0][L[0]];
    if (a === g[1][L[1]] && a === g[2][L[2]]) out.push({ li, sym: a });
  });
  return out;
}
export function buildSlot(kind) {
  for (let t = 0; t < 1000; t++) {
    const g = [0, 1, 2].map(() => [pick(PS), pick(PS), pick(PS)]);
    const li = Math.floor(Math.random() * 5);
    const L = PS_LINES[li];
    let want = null;
    let near = [];
    if (kind === 'JACKPOT') want = 'R7';
    else if (kind === 'MEGA WIN') want = 'B7';
    else if (kind === 'DOUBLE') want = pick(['BELL', 'MELON', 'BAR']);
    if (want)
      L.forEach((row, c) => {
        g[c][row] = want;
      });
    if (kind === 'WIN') g[0][Math.floor(Math.random() * 3)] = 'CHERRY';
    if (kind === 'SO CLOSE') {
      g[0][L[0]] = 'R7';
      g[1][L[1]] = 'R7';
      const adj = L[2] === 1 ? pick([0, 2]) : 1;
      g[2][adj] = 'R7';
      near = [
        [0, L[0]],
        [1, L[1]],
        [2, adj],
      ];
      if (g[2][L[2]] === 'R7') continue;
    }
    const w = psLines(g);
    const cherry = g[0].indexOf('CHERRY') >= 0;
    if (w.some((x) => x.sym === 'REPLAY' || x.sym === 'CHERRY')) continue;
    if (want) {
      if (!(w.length === 1 && w[0].li === li && w[0].sym === want && !cherry)) continue;
    } else if (kind === 'WIN') {
      if (w.length || !cherry) continue;
    } else if (w.length || cherry) continue;
    const cells = want
      ? L.map((row, c) => [c, row])
      : kind === 'WIN'
        ? g[0].map((x, r) => (x === 'CHERRY' ? [0, r] : null)).filter(Boolean)
        : [];
    const lineText = want
      ? PS_LINE_NAMES[li] + ' · three ' + PS_NAMES[want]
      : kind === 'WIN'
        ? 'Cherry on the left reel'
        : kind === 'SO CLOSE'
          ? 'The third red 7 slipped past the line'
          : 'No line this time';
    const lineJa = want
      ? PS_LINE_JA[li] + ' ・ ' + PS_JA[want] + '揃い'
      : kind === 'WIN'
        ? '左リールにチェリー'
        : kind === 'SO CLOSE'
          ? '三つ目の赤7、枠外に滑った…'
          : 'ハズレ';
    return { grid: g, cells, near, lineText, lineJa };
  }
  return { grid: GRIDP0, cells: [], near: [], lineText: '', lineJa: '' };
}
export function psReachCheck(g, stopped) {
  return PS_LINES.some((L) => {
    const st = [0, 1, 2].filter((c) => stopped[c]);
    if (st.length !== 2) return false;
    const a = g[st[0]][L[st[0]]];
    const b = g[st[1]][L[st[1]]];
    return a === b && (a === 'R7' || a === 'B7');
  });
}
