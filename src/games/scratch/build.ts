// Scratch card: 6 spots, three alike pays that symbol's prize.
import { pick, shuffle } from '../../core/util';

export const SC = ['7', '◆', '★', '$'];
export const SC_WIN = { JACKPOT: '7', 'MEGA WIN': '◆', DOUBLE: '★', WIN: '$' };
export const SC_MULT = { '7': 10, '◆': 5, '★': 2, $: 1 };
export const SC0 = ['7', '★', '$', '◆', '$', '★'];
export function scNm(g, X) {
  return g === '7' ? '7s' : g === '◆' ? (X ? 'ornaments' : 'gems') : g === '★' ? 'stars' : X ? 'gifts' : '$ coins';
}
export function scEval(g) {
  const n = {};
  g.forEach((x) => {
    n[x] = (n[x] || 0) + 1;
  });
  const three = SC.filter((x) => n[x] >= 3);
  if (three.length !== 1 || n[three[0]] !== 3) return three.length ? 'BAD' : n['7'] === 2 ? 'SO CLOSE' : 'NO WIN';
  return Object.keys(SC_WIN).find((k) => SC_WIN[k] === three[0]);
}
export function buildScratch(kind) {
  const want = SC_WIN[kind] || null;
  for (let a = 0; a < 500; a++) {
    let g;
    if (want) {
      const o = SC.filter((x) => x !== want);
      g = [want, want, want, pick(o), pick(o), pick(o)];
    } else if (kind === 'SO CLOSE') {
      g = ['7', '7'].concat([0, 1, 2, 3].map(() => pick(['◆', '★', '$'])));
    } else g = [0, 1, 2, 3, 4, 5].map(() => pick(SC));
    g = shuffle(g);
    if (scEval(g) !== kind) continue;
    const cells = want ? g.map((x, i) => (x === want ? i : -1)).filter((i) => i >= 0) : [];
    const near = kind === 'SO CLOSE' ? g.map((x, i) => (x === '7' ? i : -1)).filter((i) => i >= 0) : [];
    const lineText =
      kind === 'JACKPOT'
        ? 'Three 7s on the ticket'
        : kind === 'MEGA WIN'
          ? 'Three diamonds on the ticket'
          : kind === 'DOUBLE'
            ? 'Three stars on the ticket'
            : kind === 'WIN'
              ? 'Three $ on the ticket'
              : kind === 'SO CLOSE'
                ? 'Two 7s, one short of the top prize'
                : 'No three alike this time';
    return { grid: g, cells, near, lineText };
  }
  return { grid: SC0, cells: [], near: [], lineText: 'No three alike this time' };
}
