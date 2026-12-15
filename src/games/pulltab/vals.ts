// Pull tab view values.
import type { ValsCtx } from '../../app/vals';
import { money } from '../../core/util';
import { PT, PT_MULT, PT_N, PT0, ptNm } from './build';

export function pulltabVals({ app, s, T, X, R, phase, mode, base: b }: ValsCtx) {
  const tix = R && R.mode === 'pulltab' && R.ticket ? R.ticket : null;
  const open = s.ptOpen || [];
  const gone = s.ptGone || [];
  const pp = s.ptPull;
  const grid = tix ? tix.grid : PT0;
  const doneP = phase === 'done' && mode === 'pulltab';
  const playing = phase === 'ready' || phase === 'spinning';
  const tabs = X ? ['#B7202F', '#1F6B40', '#B7202F', '#1F6B40', '#B7202F'] : ['#C8143C', '#1F5FD6', '#7A2FD0', '#0E8A3A', '#B4560A'];
  const ps = (g) => ({
    isSeven: g === '7',
    isBar: g === 'BAR',
    isBell: g === 'BELL',
    isCherry: g === 'CHERRY' && !X,
    isHolly: g === 'CHERRY' && X,
    bow: X,
    red: X ? '#D61F33' : '#E0213A',
    barBg: X ? '#1F6B40' : '#12181F',
  });
  const spoken = (g) => (g === '7' ? '7' : g === 'BAR' ? 'BAR' : g === 'BELL' ? 'bell' : X ? 'holly' : 'cherry');
  let hint = '';
  let hintColor = T.text;
  if (phase === 'ready') hint = 'Drag or tap a tab to pull it';
  else if (phase === 'spinning') {
    const shown = open.filter(Boolean).length;
    const hit = grid.findIndex((w, i) => open[i] && w[0] === w[1] && w[1] === w[2]);
    const nr = grid.findIndex((w, i) => open[i] && !(w[0] === w[1] && w[1] === w[2]) && w.filter((x) => x === '7').length === 2);
    if (shown === PT_N) hint = 'All five open';
    else if (hit >= 0) {
      hint = 'Three ' + ptNm(grid[hit][0], X) + '! ' + money((b * PT_MULT[grid[hit][0]]) / 2);
      hintColor = T.trim;
    } else if (nr >= 0) {
      hint = 'Two 7s… so close';
      hintColor = '#FF6B7A';
    } else hint = shown + ' of ' + PT_N + ' open';
  }
  return {
    isPull: !!R && phase !== 'choose' && mode === 'pulltab',
    pickPull: () => app.pickMachine('pulltab'),
    ptSerial: tix ? tix.serial : '000000',
    ptPlaying: playing,
    ptHint: hint,
    ptHintColor: hintColor,
    ptCard: X ? 'linear-gradient(180deg, #1F6B40 0%, #0F3A23 100%)' : 'linear-gradient(180deg, #2A1E52 0%, #140E2C 100%)',
    ptWins: grid.map((w, i) => {
      const isOpen = !!open[i] || doneP;
      const tri = w[0] === w[1] && w[1] === w[2];
      const win = doneP ? (s.winCells || []).indexOf(i) >= 0 : isOpen && tri;
      const nearW = doneP ? (s.nearCells || []).indexOf(i) >= 0 : isOpen && !tri && w.filter((x) => x === '7').length === 2;
      const drag = pp && pp.i === i && !isOpen;
      return {
        n: i + 1,
        cells: w.map((g) => Object.assign(ps(g), { wcls: win ? 'winp' : '' })),
        sr: isOpen ? 'Window ' + (i + 1) + ': ' + w.map(spoken).join(', ') : 'Window ' + (i + 1) + ' is still covered',
        bg: win ? (X ? '#FFF1C7' : '#DFFBE6') : '#F4F6F8',
        ring: win ? 'inset 0 0 0 3px ' + T.acc + ', 0 0 16px ' + T.accGlow2 : nearW ? 'inset 0 0 0 3px #FF3B55' : 'none',
        covered: !doneP && !gone[i],
        off: !playing || !!open[i],
        label: 'Pull tab ' + (i + 1),
        tab: 'linear-gradient(180deg, rgba(255,255,255,.14), rgba(0,0,0,.12)), ' + tabs[i],
        tf: open[i]
          ? 'translateX(112%) rotate(9deg)'
          : drag
            ? 'translateX(' + pp.dx + 'px) rotate(' + (pp.dx * 0.012).toFixed(2) + 'deg)'
            : 'translateX(0)',
        op: open[i] ? 0 : 1,
        tr: open[i]
          ? 'transform .5s cubic-bezier(.45,.05,.7,1), opacity .35s .2s'
          : drag
            ? 'none'
            : 'transform .3s cubic-bezier(.3,1.5,.5,1)',
        pull: () => app.ptClick(i),
        down: (e) => app.ptDown(i, e),
        move: (e) => app.ptMove(i, e),
        up: () => app.ptUp(i),
      };
    }),
    ptPay: PT.map((g) => {
      const o = ps(g);
      return { syms: [o, o, o], amt: money((b * PT_MULT[g]) / 2), sr: 'Three ' + ptNm(g, X) + ' pays' };
    }),
    ptOpenAll: () => app.ptOpenAll(),
  };
}
