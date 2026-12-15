// Pull tab: 5 windows of 3 symbols, three alike in one window pays.
import { pick } from '../../core/util';

export const PT = ['7', 'BAR', 'BELL', 'CHERRY'];
export const PT_WIN = { JACKPOT: '7', 'MEGA WIN': 'BAR', DOUBLE: 'BELL', WIN: 'CHERRY' };
export const PT_MULT = { '7': 10, BAR: 5, BELL: 2, CHERRY: 1 };
export const PT_N = 5;
export const PT0 = [
  ['BELL', '7', 'CHERRY'],
  ['BAR', 'CHERRY', 'BAR'],
  ['7', 'BELL', 'BELL'],
  ['CHERRY', 'BAR', '7'],
  ['BELL', 'CHERRY', 'BAR'],
];
export function ptNm(g, X) {
  return g === '7' ? '7s' : g === 'BAR' ? 'BARs' : g === 'BELL' ? 'bells' : X ? 'holly sprigs' : 'cherries';
}
export function ptFiller() {
  for (;;) {
    const w = [pick(PT), pick(PT), pick(PT)];
    if (!(w[0] === w[1] && w[1] === w[2]) && w.filter((x) => x === '7').length < 2) return w;
  }
}
export function ptEval(g) {
  const triples = [];
  const near = [];
  g.forEach((w, i) => {
    if (w[0] === w[1] && w[1] === w[2]) triples.push(i);
    else if (w.filter((x) => x === '7').length === 2) near.push(i);
  });
  if (triples.length > 1 || near.length > 1 || (triples.length && near.length)) return 'BAD';
  if (triples.length) return Object.keys(PT_WIN).find((k) => PT_WIN[k] === g[triples[0]][0]);
  return near.length ? 'SO CLOSE' : 'NO WIN';
}
export function buildPull(kind, X) {
  const want = PT_WIN[kind] || null;
  for (let a = 0; a < 500; a++) {
    const g = [0, 1, 2, 3, 4].map(() => ptFiller());
    const at = Math.floor(Math.random() * PT_N);
    if (want) g[at] = [want, want, want];
    else if (kind === 'SO CLOSE') g[at] = ['7', '7', pick(['BAR', 'BELL', 'CHERRY'])];
    if (ptEval(g) !== kind) continue;
    const n = at + 1;
    const lineText = want
      ? 'Three ' + ptNm(want, X) + ' in window ' + n
      : kind === 'SO CLOSE'
        ? 'Two 7s in window ' + n + ', the third one missed'
        : 'No three alike in any window';
    return { grid: g, cells: want ? [at] : [], near: kind === 'SO CLOSE' ? [at] : [], lineText };
  }
  return { grid: PT0, cells: [], near: [], lineText: 'No three alike in any window' };
}
