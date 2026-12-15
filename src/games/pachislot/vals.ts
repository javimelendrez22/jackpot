// Pachislot view values.
import type { ValsCtx } from '../../app/vals';
import { money } from '../../core/util';
import { GRIDP0, PS_RES_JA } from './build';

export function pachislotVals({ app, s, T, X, R, res, phase, mode }: ValsCtx) {
  const lcd = (() => {
    const L = (text, ja, sub, bg, glow, cls?) => ({
      psLcdText: text,
      psLcdJa: ja,
      psLcdSub: sub,
      psLcdBg: bg,
      psLcdGlow: glow,
      psLcdCls: cls || '',
    });
    if (phase === 'ready') return L('LEVER ON', 'レバーオン', 'レバーを引いてスタート', '#1B2A6B', '#4DA3FF');
    if (phase === 'spinning')
      return s.psReach
        ? L('REACH', 'リーチ!', '7、あと一つ…', '#8E1422', '#FF2D55', 'lcd-flash')
        : L('PRESS STOP', '押して!', '好きなタイミングで止めろ', '#123A5A', '#4FC3FF');
    const k = res ? res.label : 'NO WIN';
    const line = res ? res.lineJa || res.line || '' : '';
    if (k === 'JACKPOT') return L('BIG BONUS', '大当り!', line, '#B3125A', '#FFD452', 'lcd-flash');
    if (k === 'MEGA WIN') return L('REG BONUS', 'ボーナス!', line, '#5B1AAE', '#C9A2FF', 'lcd-flash');
    if (k === 'DOUBLE') return L('WIN', '当り!', line, '#0F6B3A', '#5CF58A');
    if (k === 'WIN') return L('CHERRY', 'チェリー!', line, '#7A1030', '#FF6B8A');
    if (k === 'SO CLOSE') return L('SO CLOSE', 'おしい!', line, '#4A3410', '#FFB020');
    return L('TOO BAD', 'ざんねん', line, '#1C2430', '#7D8FA6');
  })();
  return {
    isSlot: !!R && phase !== 'choose' && mode === 'pachislot',
    pickSlot: () => app.pickMachine('pachislot'),
    psCols: (s.gridP || GRIDP0).map((col, ci) => {
      const act = mode === 'pachislot';
      const spinningCol = act && s.spinning && !(s.psStopped || [])[ci];
      const psSym = (g) => ({
        isR7: g === 'R7',
        isB7: g === 'B7',
        isBar: g === 'BAR',
        isBell: g === 'BELL',
        isMelon: g === 'MELON',
        isCherry: g === 'CHERRY',
        isReplay: g === 'REPLAY',
      });
      return {
        spinning: spinningCol,
        still: !spinningCol,
        tease: s.tease && spinningCol ? 'inset 0 0 0 3px #FF2D55, 0 0 24px rgba(255,45,85,.7)' : 'none',
        strip: spinningCol ? ((s.psStrips && s.psStrips[ci]) || col.concat(col, col, col)).map(psSym) : [],
        cells: col.map((g, ri) => {
          const win = act && !s.spinning && phase === 'done' && (s.winCells || []).some((q) => q[0] === ci && q[1] === ri);
          const nearC = act && !s.spinning && phase === 'done' && (s.nearCells || []).some((q) => q[0] === ci && q[1] === ri);
          return Object.assign(psSym(g), {
            bg: win ? (X ? '#FFF1C7' : '#DFFBE6') : 'transparent',
            ring: win ? 'inset 0 0 0 3px ' + T.acc : nearC ? 'inset 0 0 0 3px #FF3B55' : 'none',
            wcls: win ? 'winp' : '',
          });
        }),
      };
    }),
    psStops: [0, 1, 2].map((i) => {
      const can = phase === 'spinning' && mode === 'pachislot' && !(s.psStopped || [])[i];
      return {
        stop: () => app.stopReel(i),
        disabled: !can,
        label: 'Stop reel ' + (i + 1),
        ja: ['左', '中', '右'][i],
        bg: can ? '#1E6FE0' : '#2A3340',
        fg: can ? '#FFFFFF' : '#8A96A6',
        glow: can ? '0 0 18px rgba(30,111,224,.85)' : '0 0 0 rgba(0,0,0,0)',
      };
    }),
    psCantLever: !(phase === 'ready' && mode === 'pachislot'),
    psLeverCls: s.leverDown ? 'down' : phase === 'ready' ? 'beckon' : '',
    psLeverOp: phase === 'ready' || s.leverDown ? 1 : 0.6,
    psLampCls: s.psLamp ? 'lampon' : '',
    psLampBg: s.psLamp ? '#FF2D6B' : '#1A1014',
    psLampText: s.psLamp ? '#FFFFFF' : '#6A4A54',
    psLampGlow: s.psLamp ? '0 0 26px #FF2D6B, 0 0 60px rgba(255,45,107,.55)' : 'none',
    ...lcd,
    psSubColor: X ? '#FFD452' : T.accText,
    psResLabel: res ? PS_RES_JA[res.label] || res.label : '',
    psResLine: res ? res.lineJa || res.line || '' : '',
    psCollectJa: res && res.free ? '終了' : res && res.coins > 0 ? '精算' : '次のタスクへ',
    psCollectAmt: res && res.free ? 'Done' : res && res.coins > 0 ? money(res.coins) : '',
  };
}
