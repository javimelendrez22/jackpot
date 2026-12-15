// Screen break: a pixel game level. A little phone hops to the flag, taking coins on the way, as the break runs.
import type { CSSProperties } from 'react';
import type { V } from '../../app/viewTypes';

/** Pixel art from rows of letters. Each letter is a colour in `pal`; a dot is empty. */
function Pixels({
  rows,
  pal,
  className,
  style,
}: {
  rows: string[];
  pal: Record<string, string>;
  className?: string;
  style?: CSSProperties;
}) {
  const w = rows[0].length;
  const cells = rows.flatMap((row, y) =>
    [...row.matchAll(/([^.])\1*/g)].map((m) => (
      <rect key={`${y}-${m.index}`} x={m.index} y={y} width={m[0].length} height={1} fill={pal[m[1]]} />
    )),
  );
  return (
    <svg className={className} style={style} viewBox={`0 0 ${w} ${rows.length}`} shapeRendering="crispEdges">
      {cells}
    </svg>
  );
}

const HEART = ['.kk...kk.', 'kaak.kaak', 'kawakaaak', 'kaaaaaaak', '.kaaaaak.', '..kaaak..', '...kak...', '....k....'];
const CHAT = [
  '.kkkkkkkkk.',
  'kaaaaaaaaak',
  'kaaaaaaaaak',
  'kakkakkakka'.slice(0, 10) + 'k',
  'kaaaaaaaaak',
  'kaaaaaaaaak',
  '.kkkaakkkk.',
  '...kak.....',
  '...kk......',
];
const PLAY = [
  '.kkkkkkkkkk.',
  'kaaawaaaaaak',
  'kaaawwaaaaak',
  'kaaawwwaaaak',
  'kaaawwwwaaak',
  'kaaawwwaaaak',
  'kaaawwaaaaak',
  'kaaawaaaaaak',
  '.kkkkkkkkkk.',
];
const PAD = [
  '..kkk....kkk..',
  '.kaaakkkkaaak.',
  'kaawaaaaaaawak',
  'kawwwaaaaawaak',
  'kaawaaaaaaaaak',
  'kaaaakkkkaaaak',
  'kaaak....kaaak',
  '.kkk......kkk.',
];
const COIN = ['..kk..', '.kaak.', 'kawadk', 'kaaadk', 'kaaadk', 'kawadk', '.kadk.', '..kk..'];
const BUDDY = [
  '......tt....',
  '.....hhhh...',
  '....hhhhhh..',
  '..tttttttttt',
  '..kkkkkkkk..',
  '.kbbbbbbbbk.',
  '.kbffffffbk.',
  '.kbfkffkfbk.',
  'kkbfkffkfbkk',
  '.kbffffffbk.',
  '.kbfkffkfbk.',
  '.kbffkkffbk.',
  '.kbffffffbk.',
  '.kbbbwwbbbk.',
  '..kkkkkkkk..',
  '...bb..bb...',
  '...bbb.bbb..',
];
const FLAG = [
  '.pp.........',
  '.ppaaaaa....',
  '.ppaaaaaaaa.',
  '.ppaaaaaaaaa',
  '.ppaaaaaaaa.',
  '.ppaaaaa....',
  '.pp.........',
  '.pp.........',
  '.pp.........',
  '.pp.........',
  '.pp.........',
  '.pp.........',
  '.pp.........',
  '.pp.........',
  '.pp.........',
  'kkkk........',
];
const TREE = [
  '.....ss.....',
  '....ssss....',
  '.....gg.....',
  '....gggg....',
  '...ggrggg...',
  '..gggggggg..',
  '....gggg....',
  '...gggsgg...',
  '..grgggggg..',
  '.gggggggrgg.',
  '...gggggg...',
  '..ggsggggg..',
  '.ggggggrggg.',
  'gggrggggggsg',
  '.....kk.....',
  '.....kk.....',
];

const COINS = [18, 27, 36, 45, 54, 63, 72];
const STARS = Array.from({ length: 26 }, (_, i) => [(i * 61.8 + 4) % 100, (i * 29.7) % 52, i % 4]);

export function ScreenScene({ v }: { v: V }) {
  const C = v.T.brkScreen;
  const x = 8 + 74 * v.brkPct;
  const pal = (a: string) => ({ a, k: C.ink, w: '#FFFFFF' });
  return (
    <div className="brk-scene" aria-hidden="true">
      {STARS.map(([l, t, d], i) => (
        <i key={i} className="brk-pxstar" style={{ left: `${l}%`, top: `${t}%`, background: C.star, animationDelay: `${-d * 0.6}s` }} />
      ))}
      <svg className="brk-city" viewBox="0 0 320 60" preserveAspectRatio="none" shapeRendering="crispEdges">
        <path
          d="M0 60V34h18V22h20v14h14V14h22v20h20V26h16v16h18V18h10v-8h14v8h8v22h20V28h22v12h16V16h20v16h18V22h16v20h20V30h14V60z"
          fill={C.far}
        />
        <path d="M0 60V48h26V38h16v12h30V42h24v10h36V40h20v12h34V44h26v8h30V38h22v14h30V46h26V60z" fill={C.near} />
      </svg>
      <Pixels className="brk-bit brk-bit1" rows={HEART} pal={pal(C.heart)} />
      <Pixels className="brk-bit brk-bit2" rows={CHAT} pal={pal(C.chat)} />
      <Pixels className="brk-bit brk-bit3" rows={PLAY} pal={pal(C.play)} />
      <Pixels className="brk-bit brk-bit4" rows={PAD} pal={pal(C.coin)} />
      <div className="brk-level">
        {COINS.filter((c) => c > x + 2).map((c, i) => (
          <Pixels
            key={c}
            className="brk-coin"
            rows={COIN}
            pal={{ a: C.coin, d: C.coinDark, k: C.ink, w: '#FFFFFF' }}
            style={{ left: `${c}%`, animationDelay: `${-i * 0.2}s` }}
          />
        ))}
        {v.isXmas ? (
          <Pixels className="brk-goal" rows={TREE} pal={{ g: C.dirt, r: C.heart, s: C.star, k: C.ink }} />
        ) : (
          <Pixels className="brk-goal" rows={FLAG} pal={{ p: C.pole, a: C.heart, k: C.ink }} />
        )}
        <div className="brk-runner" style={{ left: `${x}%` }}>
          <Pixels
            className="brk-buddy"
            rows={v.isXmas ? BUDDY : BUDDY.slice(4)}
            pal={{ k: C.ink, b: C.body, f: C.face, w: '#FFFFFF', h: C.hat, t: C.hatTrim }}
          />
        </div>
      </div>
      <div
        className="brk-ground"
        style={{
          backgroundColor: C.dirt,
          backgroundImage: [
            `linear-gradient(${C.ink} 0 4px, ${C.top} 4px 16px, transparent 16px)`,
            `linear-gradient(90deg, ${C.top} 50%, ${C.topDark} 50%)`,
            `linear-gradient(${C.dirtLine} 4px, transparent 4px)`,
            `linear-gradient(90deg, ${C.dirtLine} 4px, transparent 4px)`,
          ].join(','),
        }}
      />
    </div>
  );
}
