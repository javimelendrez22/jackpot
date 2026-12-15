// Scratch card view values.
import type { ValsCtx } from '../../app/vals';
import { money } from '../../core/util';
import { SC, SC_MULT, SC0, scNm } from './build';

export function scratchVals({ app, s, T, X, R, phase, mode, base: b, sym }: ValsCtx) {
  const tix = R && R.mode === 'scratch' && R.ticket ? R.ticket : null;
  const rev = s.scRev || [];
  const grid = tix ? tix.grid : SC0;
  const doneSc = phase === 'done' && mode === 'scratch';
  const playing = phase === 'ready' || phase === 'spinning';
  let hint = '';
  let hintColor = T.text;
  if (phase === 'ready') hint = 'Scratch the ' + (X ? 'gold' : 'silver') + ' foil';
  else if (phase === 'spinning') {
    const cnt = {};
    let shown = 0;
    grid.forEach((g, i) => {
      if (rev[i]) {
        shown += 1;
        cnt[g] = (cnt[g] || 0) + 1;
      }
    });
    const three = SC.find((g) => cnt[g] === 3);
    const pair = SC.find((g) => cnt[g] === 2);
    if (shown === 6) hint = 'All six revealed';
    else if (three) {
      hint = 'Three ' + scNm(three, X) + '! Keep going';
      hintColor = T.trim;
    } else if (pair) {
      hint = 'Two ' + scNm(pair, X) + ' · one more pays ' + money((b * SC_MULT[pair]) / 2);
      hintColor = T.trim;
    } else hint = shown + ' of 6 revealed';
  }
  return {
    isScratch: !!R && phase !== 'choose' && mode === 'scratch',
    pickScratch: () => app.pickMachine('scratch'),
    scSerial: tix ? tix.serial : '000000',
    scPlaying: playing,
    scPE: playing ? 'auto' : 'none',
    scHint: hint,
    scHintColor: hintColor,
    scFoilCss: X
      ? 'linear-gradient(135deg, #C08A0A, #FFF4C2 45%, #D4A017 62%, #FFE07A)'
      : 'linear-gradient(135deg, #8E9AA6, #F5F7FA 45%, #AEB8C2 62%, #E6EBF0)',
    scSpots: grid.map((g, i) => {
      const win = doneSc && (s.winCells || []).indexOf(i) >= 0;
      const nearC = doneSc && (s.nearCells || []).indexOf(i) >= 0;
      return Object.assign(sym(g), {
        amt: money((b * SC_MULT[g]) / 2),
        hidden: doneSc || rev[i] ? 'false' : 'true',
        bg: win ? (X ? '#FFF1C7' : '#DFFBE6') : '#F4F6F8',
        ring: win ? 'inset 0 0 0 3px ' + T.acc : nearC ? 'inset 0 0 0 3px #FF3B55' : 'none',
        wcls: win ? 'winp' : '',
      });
    }),
    scPay: SC.map((g) => {
      const o = Object.assign(sym(g), { pcolor: g === '7' ? '#FF5A5A' : g === '★' ? (X ? '#FFD452' : '#B98CFF') : '#3BE37A' });
      return { syms: [o, o, o], amt: money((b * SC_MULT[g]) / 2), sr: 'Three ' + scNm(g, X) + ' pays' };
    }),
    foilRef: app.foilRef,
    scDown: app.scH.down,
    scMove: app.scH.move,
    scUp: app.scH.up,
    scRevealAll: app.scH.all,
  };
}
