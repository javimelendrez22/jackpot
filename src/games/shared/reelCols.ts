// Turns a reel grid into what the Classic and Video machines draw: spinning strips, stopped cells, win/near rings.
import type { ValsCtx } from '../../app/vals';

export function buildCols({ s, T, X, sym }: ValsCtx, grid: string[][], active: boolean | null) {
  return grid.map((col, ci) => {
    const spinningCol = !!active && s.spinning && !(s.locks && s.locks[ci]);
    return {
      spinning: spinningCol,
      still: !spinningCol,
      tease: s.tease && spinningCol ? 'inset 0 0 0 3px ' + T.acc + ', 0 0 22px ' + T.accGlow2 : 'none',
      strip: spinningCol ? ((s.strips && s.strips[ci]) || col.concat(col, col, col)).map((g) => sym(g)) : [],
      cells: col.map((g, ri) => {
        const win = !!active && !s.spinning && (s.winCells || []).some((q) => q[0] === ci && q[1] === ri);
        const nearC = !!active && !s.spinning && (s.nearCells || []).some((q) => q[0] === ci && q[1] === ri);
        return Object.assign(sym(g), {
          bg: win ? (X ? '#FFF1C7' : '#DFFBE6') : 'transparent',
          ring: win ? 'inset 0 0 0 3px ' + T.acc : nearC ? 'inset 0 0 0 3px #FF3B55' : 'none',
          wcls: win ? 'winp' : '',
        });
      }),
    };
  });
}
