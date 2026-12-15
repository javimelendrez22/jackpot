// The baseball set. Every player and team is made up.
import type { CardSet, PkBaseRarity, PkCardDef } from './types';

interface Look {
  team: keyof typeof TEAMS;
  gear: 'bat' | 'ball' | 'mitt';
  skin: string;
  hair: string;
  face?: 'beard' | 'stache' | 'shades' | 'paint';
  long?: boolean;
}

/** [name, main colour, second colour, cap letter] */
const TEAMS = {
  dust: ['Dustville Dumplings', '#B5532A', '#FFE3B0', 'D'],
  herons: ['Harbor City Herons', '#1F5FA8', '#DDF1FF', 'H'],
  kettles: ['Copper Creek Kettles', '#7A3B8F', '#FFD9A0', 'K'],
  moose: ['Maple Bend Moose', '#2E7D4F', '#FFF3D6', 'M'],
  otters: ['Neon Bay Otters', '#0E8C93', '#E9FFF4', 'O'],
  badgers: ['Pine Ridge Badgers', '#343B47', '#FFC94A', 'B'],
} as const;

const S = ['#F3CDA8', '#D9A273', '#A9714A', '#6E452C'];
const H = ['#2A1C14', '#6B4023', '#C98B3C', '#A63F22', '#D9D9D9'];

const p = (id: string, rarity: PkBaseRarity, name: string, pos: string, look: Look): PkCardDef => ({
  id,
  rarity,
  name,
  sub: TEAMS[look.team][0] + ' · ' + pos,
  look,
});

const cards: PkCardDef[] = [
  p('bb01', 'COMMON', 'Biscuit Malloy', 'C', { team: 'dust', gear: 'mitt', skin: S[0], hair: H[1], face: 'stache' }),
  p('bb02', 'COMMON', 'Otis Plumfield', 'RF', { team: 'herons', gear: 'bat', skin: S[3], hair: H[0] }),
  p('bb03', 'COMMON', 'Lefty Quillby', 'P', { team: 'kettles', gear: 'ball', skin: S[1], hair: H[0], face: 'paint' }),
  p('bb04', 'COMMON', 'Chip Dunderly', '2B', { team: 'moose', gear: 'mitt', skin: S[0], hair: H[3], long: true }),
  p('bb05', 'COMMON', 'Rooster Appleby', 'CF', { team: 'otters', gear: 'bat', skin: S[2], hair: H[0], face: 'beard' }),
  p('bb06', 'COMMON', 'Mudge Kettlewick', '1B', { team: 'badgers', gear: 'mitt', skin: S[1], hair: H[1] }),
  p('bb07', 'COMMON', 'Sal Pepperwick', 'P', { team: 'dust', gear: 'ball', skin: S[2], hair: H[0], face: 'stache' }),
  p('bb08', 'COMMON', 'Ned Thimblewood', 'LF', { team: 'herons', gear: 'bat', skin: S[0], hair: H[2], face: 'shades' }),
  p('bb09', 'COMMON', 'Pudge Figgins', '3B', { team: 'kettles', gear: 'bat', skin: S[3], hair: H[0], face: 'beard' }),
  p('bb10', 'COMMON', 'Wink Tumbleby', 'SS', { team: 'moose', gear: 'mitt', skin: S[1], hair: H[2], long: true }),
  p('bb11', 'UNCOMMON', 'Ziggy Moonbrook', 'SS', { team: 'otters', gear: 'mitt', skin: S[2], hair: H[0], long: true }),
  p('bb12', 'UNCOMMON', 'Dash Thistledown', 'CF', { team: 'badgers', gear: 'bat', skin: S[0], hair: H[3], face: 'paint' }),
  p('bb13', 'UNCOMMON', 'Cricket Vane', 'P', { team: 'herons', gear: 'ball', skin: S[1], hair: H[0], face: 'shades' }),
  p('bb14', 'UNCOMMON', 'Tank Marrowby', '1B', { team: 'dust', gear: 'bat', skin: S[3], hair: H[0], face: 'beard' }),
  p('bb15', 'RARE', 'Comet Larkspur', 'CF', { team: 'otters', gear: 'bat', skin: S[0], hair: H[2], long: true }),
  p('bb16', 'RARE', 'Duke Ironbark', 'C', { team: 'moose', gear: 'mitt', skin: S[2], hair: H[0], face: 'stache' }),
  p('bb17', 'RARE', 'Whip Saltmarsh', 'P', { team: 'kettles', gear: 'ball', skin: S[3], hair: H[0], face: 'shades' }),
  p('bb18', 'ULTRA', 'Blaze Winterhall', 'P', { team: 'badgers', gear: 'ball', skin: S[1], hair: H[3], face: 'beard' }),
  p('bb19', 'ULTRA', 'Titan Oakenfell', 'DH', { team: 'dust', gear: 'bat', skin: S[2], hair: H[0], face: 'paint' }),
  p('bb20', 'LEGENDARY', 'Goldie Starbrook', 'SS', { team: 'herons', gear: 'bat', skin: S[0], hair: H[2], long: true, face: 'paint' }),
  p('bb21', 'LEGENDARY', 'Solomon Vale', 'P', { team: 'badgers', gear: 'ball', skin: S[3], hair: H[4], face: 'beard' }),
];

function Ball({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 20})`}>
      <circle r="20" fill="#FFFDF5" stroke="#C9C2B0" strokeWidth="1.5" />
      <path d="M-13 -15Q-3 0-13 15M13-15Q3 0 13 15" fill="none" stroke="#D8323F" strokeWidth="2" />
      <path
        d="M-12-9l5-2M-9-3l5-1M-9 3l5 1M-12 9l5 2M12-9l-5-2M9-3l-5-1M9 3l-5 1M12 9l-5 2"
        fill="none"
        stroke="#D8323F"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </g>
  );
}

/** Behind the player: an empty lot for a common, up to a full sunburst for a legend. */
function Scene({ rarity, c1, c2 }: { rarity: PkBaseRarity; c1: string; c2: string }) {
  const rays = (n: number, op: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i * 2 * Math.PI) / n;
      const b = a + Math.PI / n;
      const at = (t: number) => `${(90 + 190 * Math.cos(t)).toFixed(1)} ${(78 + 190 * Math.sin(t)).toFixed(1)}`;
      return <path key={i} d={`M90 78L${at(a)}L${at(b)}z`} fill={c2} fillOpacity={op} />;
    });
  if (rarity === 'LEGENDARY')
    return (
      <>
        <rect width="180" height="172" fill="#E5A419" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M90 78L66-120H114z" fill="#FFE588" transform={`rotate(${i * 30} 90 78)`} />
        ))}
        <circle cx="90" cy="78" r="62" fill="#FFF6CF" />
      </>
    );
  if (rarity === 'ULTRA')
    return (
      <>
        <rect width="180" height="172" fill={c1} />
        {rays(10, 0.55)}
        <circle cx="90" cy="78" r="56" fill={c2} fillOpacity="0.5" />
      </>
    );
  if (rarity === 'RARE')
    return (
      <>
        <rect width="180" height="172" fill="#142A4A" />
        <path d="M22 14L-30 172H110zM158 14L70 172H210z" fill="#FFFFFF" fillOpacity="0.2" />
        {[14, 24, 34, 146, 156, 166].map((x) => (
          <circle key={x} cx={x - 2} cy="13" r="4" fill="#FFFFFF" />
        ))}
        <path d="M0 132Q90 108 180 132V172H0z" fill="#2F8F4E" />
      </>
    );
  return (
    <>
      <rect width="180" height="172" fill={rarity === 'UNCOMMON' ? '#8FCBEA' : '#B9C7D1'} />
      {rarity === 'UNCOMMON' ? <circle cx="150" cy="28" r="15" fill="#FFF1B8" /> : null}
      <path d="M0 98h180v30H0z" fill={rarity === 'UNCOMMON' ? c1 : '#8D9BA6'} fillOpacity={rarity === 'UNCOMMON' ? 0.75 : 1} />
      <path d="M0 122Q90 108 180 122V172H0z" fill={rarity === 'UNCOMMON' ? '#4FA45F' : '#93A58C'} />
    </>
  );
}

function Art({ card, xmas }: { card: PkCardDef; xmas: boolean }) {
  const { team, gear, skin, hair, face, long } = card.look as Look;
  const [, c1, c2, letter] = TEAMS[team];
  return (
    <>
      <Scene rarity={card.rarity} c1={c1} c2={c2} />
      {gear === 'bat' ? (
        <g transform="rotate(32 140 100)">
          <path d="M133 4q7-9 14 0l-3 92h-8z" fill="#D9A55B" />
          <path d="M141 1q4 0 6 4l-3 91h-3z" fill="#B57F39" />
        </g>
      ) : null}
      {long ? <path d="M54 66q-12 46 2 62h68q14-16 2-62z" fill={hair} /> : null}
      {/* Shirt, with piping down the front. */}
      <path d="M18 172q0-42 44-50l28 10 28-10q44 8 44 50z" fill={c2} />
      <path d="M18 172q0-34 28-46l6 46zM162 172q0-34-28-46l-6 46z" fill={c1} />
      <path d="M62 122l28 22 28-22M90 144v28" fill="none" stroke={c1} strokeWidth="4" />
      <path d="M76 106h28v20q-14 12-28 0z" fill={skin} />
      <path d="M76 112q14 10 28 0v6q-14 10-28 0z" fill="#000000" fillOpacity="0.16" />
      {/* Head */}
      <circle cx="56" cy="82" r="8" fill={skin} />
      <circle cx="124" cy="82" r="8" fill={skin} />
      <path d="M58 60h64v26q0 30-32 30T58 86z" fill={skin} />
      <path d="M57 60h7v20l-7-4zM123 60h-7v20l7-4z" fill={hair} />
      {face === 'beard' ? <path d="M58 82q8 12 18 10 14-6 28 0 10 2 18-10v6q0 34-32 34T58 88z" fill={hair} /> : null}
      {face === 'stache' ? <path d="M72 98q10-10 18-4 8-6 18 4-10 4-18 0-8 4-18 0z" fill={hair} /> : null}
      {face === 'shades' ? (
        <path d="M60 72h60v6q-2 12-14 12-11 0-14-10h-4q-3 10-14 10-12 0-14-12z" fill="#141A22" />
      ) : (
        <>
          <circle cx="77" cy="79" r="4" fill="#1B1410" />
          <circle cx="103" cy="79" r="4" fill="#1B1410" />
          <path d="M69 71q8-5 15-1M96 70q7-4 15 1" fill="none" stroke={hair} strokeWidth="3.5" strokeLinecap="round" />
        </>
      )}
      {face === 'paint' ? <path d="M69 88h15M96 88h15" stroke="#1B1410" strokeWidth="5" strokeLinecap="round" /> : null}
      <path d="M81 103q9 7 18 0" fill="none" stroke={face === 'beard' ? '#FFFFFF' : '#5A2A1C'} strokeWidth="3.5" strokeLinecap="round" />
      {xmas ? (
        <>
          <path d="M56 58q4-46 44-44 30 2 40 36l-12 4q-6-12-14-14l8 18z" fill="#D32F3E" />
          <rect x="50" y="50" width="80" height="15" rx="7.5" fill="#FFFFFF" />
          <circle cx="135" cy="54" r="9" fill="#FFFFFF" />
        </>
      ) : (
        <>
          <path d="M56 62q-2-42 34-42t34 42z" fill={c1} />
          <path d="M50 64q40-20 80 0 4 6-4 6-36-12-72 0-8 0-4-6z" fill={c2} />
          <text x="90" y="49" textAnchor="middle" fontFamily="Bungee, sans-serif" fontSize="22" fill={c2}>
            {letter}
          </text>
        </>
      )}
      {gear === 'ball' ? (
        <>
          <Ball x={146} y={128} r={17} />
          <path d="M132 141q14 10 29-1l4 14q-16 12-34 4z" fill={skin} />
        </>
      ) : null}
      {gear === 'mitt' ? (
        <g transform="translate(142 134)">
          <path
            d="M-24 10q-6-22 2-30 6-4 8 4 0-14 8-13 6 0 6 11 2-13 9-11 6 1 4 14 6-8 11-3 5 8-6 28-6 17-22 16-16-2-20-16z"
            fill="#8A4B22"
          />
          <path d="M-14-14l3 15M0-17v16M13-13l-3 13" stroke="#5F3014" strokeWidth="2.5" strokeLinecap="round" />
          <Ball x={0} y={6} r={10} />
        </g>
      ) : null}
    </>
  );
}

export const baseball: CardSet = {
  id: 'baseball',
  packName: 'Big Inning',
  packKind: 'Baseball cards',
  labels: {
    COMMON: 'Common',
    UNCOMMON: 'Uncommon',
    RARE: 'Rare',
    ULTRA: 'Ultra rare',
    LEGENDARY: 'Legendary',
    MISPRINT: 'Misprint',
  },
  cards,
  packLook: (T) => ({ foil: `linear-gradient(125deg, ${T.winBg} 8%, ${T.acc} 46%, ${T.winBg} 92%)`, ink: '#FFFFFF', sub: T.trim }),
  Art,
  Emblem: ({ size }) => (
    <svg aria-hidden="true" width={size} height={size} viewBox="-21 -21 42 42" style={{ display: 'block', flex: 'none' }}>
      <Ball x={0} y={0} r={20} />
    </svg>
  ),
};
