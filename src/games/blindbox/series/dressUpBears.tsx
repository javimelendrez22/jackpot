// Series 1: Dress-Up Bears. To add a bear, add it under its rarity; the game, pay table and tests pick it up.
import type { Series } from './types';

const star = (x: number, y: number, r: number, fill: string) => (
  <path
    key={`${x},${y}`}
    d={`M${x} ${y - r}L${x + r * 0.28} ${y - r * 0.28}L${x + r} ${y}L${x + r * 0.28} ${y + r * 0.28}L${x} ${y + r}L${x - r * 0.28} ${y + r * 0.28}L${x - r} ${y}L${x - r * 0.28} ${y - r * 0.28}Z`}
    fill={fill}
  />
);
/** A five-pointed star, for glasses and badges. */
const star5 = (x: number, y: number, r: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const d = i % 2 ? r * 0.5 : r;
    return `${(x + Math.cos(a) * d).toFixed(1)},${(y + Math.sin(a) * d).toFixed(1)}`;
  }).join(' ');
const suit = (fill: string) => <rect x="30" y="120" width="140" height="110" fill={fill} />;
/** A hood with an opening for the face. */
const hood = (fill: string, fur: string) => (
  <>
    <ellipse cx="100" cy="82" rx="66" ry="57" fill={fill} />
    <ellipse cx="100" cy="91" rx="49" ry="39" fill={fur} />
  </>
);

export const DRESS_UP_BEARS: Series = {
  name: 'Dress-Up Bears',
  boxTitle: ['DRESS-UP', 'BEARS'],
  box: { front: 'purple2', strip: 'acc', ink: 'topper' },
  rarity: {
    secret: { name: 'Secret', color: 'accText' },
    super: { name: 'Super rare', color: 'purple' },
    rare: { name: 'Rare', color: 'cyan' },
    common: { name: 'Common', color: 'text' },
  },
  blank: { id: 'bare', name: 'Bare Bear', fur: '#B98556', cream: '#F0D9B8', costume: {} },
  bears: {
    common: [
      {
        id: 'chef',
        name: 'Chef Bear',
        fur: '#C98F5A',
        cream: '#F7E3C4',
        costume: {
          sleeve: '#FFFFFF',
          body: (
            <>
              {suit('#FFFFFF')}
              <path d="M100 130v90" stroke="#C9D2DC" strokeWidth="2" />
              {[158, 176, 194].map((y) => (
                <g key={y} fill="#3A4654">
                  <circle cx="90" cy={y} r="3.5" />
                  <circle cx="110" cy={y} r="3.5" />
                </g>
              ))}
              <path d="M62 126h76l-24 18 8 16-22-12-22 12 8-16z" fill="#E2384D" />
            </>
          ),
          top: (
            <>
              <path d="M64 40C40 34 42 2 68 4c6-26 58-26 64 0 26-2 28 30 4 36z" fill="#FFFFFF" />
              <path d="M82 34V16M100 34V10M118 34V16" stroke="#D3DBE4" strokeWidth="3" strokeLinecap="round" />
              <path d="M62 36q38-9 76 0v16q-38-9-76 0z" fill="#E8EDF3" />
            </>
          ),
          hand: (
            <>
              <path d="M166 178L176 120" stroke="#A66A35" strokeWidth="6" strokeLinecap="round" />
              <ellipse cx="178" cy="110" rx="10" ry="14" transform="rotate(10 178 110)" fill="#C58446" />
            </>
          ),
        },
      },
      {
        id: 'pirate',
        name: 'Pirate Bear',
        fur: '#8A5A3C',
        cream: '#EBCBA4',
        costume: {
          sleeve: '#F4F1EA',
          boot: '#3B2A24',
          body: (
            <>
              {suit('#F4F1EA')}
              {[140, 158, 176].map((y) => (
                <rect key={y} x="30" y={y} width="140" height="9" fill="#D8384A" />
              ))}
              <rect x="30" y="188" width="140" height="40" fill="#2B3A55" />
              <rect x="30" y="184" width="140" height="11" fill="#F0B93A" />
              <rect x="90" y="181" width="20" height="17" rx="3" fill="none" stroke="#8A6416" strokeWidth="3" />
            </>
          ),
          top: (
            <>
              <path d="M48 62L142 96" stroke="#1B1F2A" strokeWidth="4" />
              <ellipse cx="126" cy="87" rx="15" ry="13" fill="#1B1F2A" />
              <path d="M28 48C48 46 46 4 100 2s52 44 72 46c-18 18-126 18-144 0z" fill="#262B3A" />
              <path d="M28 48c30 14 114 14 144 0" fill="none" stroke="#F0B93A" strokeWidth="5" strokeLinecap="round" />
              <path d="M100 44C76 28 88 14 100 24c12-10 24 4 0 20z" fill="#FFFFFF" />
            </>
          ),
        },
      },
      {
        id: 'bee',
        name: 'Bumblebee Bear',
        fur: '#D9A066',
        cream: '#FBE7C8',
        costume: {
          sleeve: '#2A2430',
          boot: '#2A2430',
          back: (
            <>
              <ellipse cx="32" cy="146" rx="32" ry="20" transform="rotate(28 32 146)" fill="#DDF4FF" fillOpacity="0.85" />
              <ellipse cx="168" cy="146" rx="32" ry="20" transform="rotate(-28 168 146)" fill="#DDF4FF" fillOpacity="0.85" />
            </>
          ),
          body: (
            <>
              {suit('#FFCB2E')}
              {[146, 172, 198].map((y) => (
                <path key={y} d={`M30 ${y}q70 12 140 0v12q-70 12-140 0z`} fill="#2A2430" />
              ))}
            </>
          ),
          top: (
            <>
              <path d="M82 38C78 16 66 4 54 0M118 38c4-22 16-34 28-38" fill="none" stroke="#2A2430" strokeWidth="5" strokeLinecap="round" />
              <circle cx="53" cy="-2" r="9" fill="#FFCB2E" />
              <circle cx="147" cy="-2" r="9" fill="#FFCB2E" />
              <path d="M54 50q46-28 92 0" fill="none" stroke="#2A2430" strokeWidth="8" strokeLinecap="round" />
            </>
          ),
        },
      },
      {
        id: 'frog',
        name: 'Frog Suit Bear',
        fur: '#C98F5A',
        cream: '#F7E3C4',
        costume: {
          noEars: true,
          sleeve: '#4DB85A',
          boot: '#3A9C49',
          body: (
            <>
              {suit('#4DB85A')}
              <ellipse cx="100" cy="184" rx="32" ry="34" fill="#D8F2B4" />
            </>
          ),
          hood: (
            <>
              <circle cx="62" cy="32" r="21" fill="#4DB85A" />
              <circle cx="138" cy="32" r="21" fill="#4DB85A" />
              {hood('#4DB85A', '#C98F5A')}
              {[62, 138].map((x) => (
                <g key={x}>
                  <circle cx={x} cy="30" r="13" fill="#FFFFFF" />
                  <circle cx={x} cy="32" r="7" fill="#1E2A22" />
                </g>
              ))}
            </>
          ),
        },
      },
    ],
    rare: [
      {
        id: 'astronaut',
        name: 'Astronaut Bear',
        fur: '#C98F5A',
        cream: '#F7E3C4',
        costume: {
          sleeve: '#EEF3F8',
          boot: '#FF8A3D',
          back: (
            <>
              <rect x="44" y="128" width="112" height="70" rx="14" fill="#8FA0B4" />
              <circle cx="100" cy="76" r="80" fill="#EEF3F8" />
              <circle cx="100" cy="76" r="71" fill="#1D3557" />
            </>
          ),
          body: (
            <>
              {suit('#EEF3F8')}
              <rect x="74" y="160" width="52" height="32" rx="6" fill="#B9C6D4" />
              <circle cx="86" cy="171" r="5" fill="#E2384D" />
              <circle cx="101" cy="171" r="5" fill="#FFCB2E" />
              <rect x="80" y="181" width="40" height="5" rx="2" fill="#3D86FF" />
              <path d="M30 206h140" stroke="#FF8A3D" strokeWidth="6" />
            </>
          ),
          top: (
            <>
              <circle cx="100" cy="76" r="71" fill="#8FD3FF" fillOpacity="0.14" />
              <path d="M44 62C50 38 66 24 86 18" fill="none" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="8" strokeLinecap="round" />
              <path d="M42 130q58 34 116 0l-6 16q-52 24-104 0z" fill="#FF8A3D" />
            </>
          ),
        },
      },
      {
        id: 'wizard',
        name: 'Wizard Bear',
        fur: '#A9784F',
        cream: '#F0D9B8',
        costume: {
          sleeve: '#3C4FB8',
          body: (
            <>
              {suit('#3C4FB8')}
              <path d="M100 128L74 230h52z" fill="#2B3A91" />
              {star(70, 168, 9, '#FFD452')}
              {star(130, 182, 9, '#FFD452')}
              {star(100, 196, 7, '#FFD452')}
            </>
          ),
          top: (
            <>
              <path d="M54 46C80 30 84-4 118-36c-2 34 14 62 28 82z" fill="#3C4FB8" />
              <path d="M54 46q46-18 92 0l-6-14q-38-12-76 2z" fill="#FFD452" />
              <ellipse cx="100" cy="49" rx="64" ry="11" fill="#2B3A91" />
              {star(100, 18, 10, '#FFD452')}
              {star(116, -6, 6, '#FFD452')}
            </>
          ),
          hand: (
            <>
              <path d="M164 182L180 118" stroke="#6B4426" strokeWidth="6" strokeLinecap="round" />
              {star(182, 106, 17, '#FFE88A')}
            </>
          ),
        },
      },
      {
        id: 'knight',
        name: 'Knight Bear',
        fur: '#C98F5A',
        cream: '#F7E3C4',
        costume: {
          noEars: true,
          sleeve: '#AEBCCB',
          boot: '#8798AA',
          back: <path d="M52 130L34 222h132l-18-92z" fill="#C92F45" />,
          body: (
            <>
              {suit('#C3CFDB')}
              <path d="M100 130v60M48 190h104" stroke="#8798AA" strokeWidth="4" />
              <path d="M82 148h36v18c0 14-12 20-18 23-6-3-18-9-18-23z" fill="#C92F45" />
              <path d="M100 150v34M84 162h32" stroke="#FFD452" strokeWidth="5" />
            </>
          ),
          hood: (
            <>
              <path d="M102 28C96-12 128-34 158-22c-12 4-14 10-12 18-14-2-24 8-26 24z" fill="#C92F45" />
              {hood('#B4C2D0', '#C98F5A')}
              <path d="M44 62C52 14 148 14 156 62q-56-20-112 0z" fill="#DCE5EE" />
              <path d="M44 62q56-20 112 0" fill="none" stroke="#8798AA" strokeWidth="4" />
              <path d="M72 40h18M110 40h18M78 50h14M108 50h14" stroke="#4A5868" strokeWidth="4" strokeLinecap="round" />
            </>
          ),
          hand: (
            <>
              <path d="M165 164L175 84l8-10 4 12-11 80z" fill="#E6EDF4" />
              <path d="M152 162l32 5" stroke="#FFD452" strokeWidth="8" strokeLinecap="round" />
              <path d="M167 168l-3 18" stroke="#6B4426" strokeWidth="7" strokeLinecap="round" />
            </>
          ),
        },
      },
    ],
    super: [
      {
        id: 'dragon',
        name: 'Dragon Bear',
        fur: '#C98F5A',
        cream: '#F7E3C4',
        costume: {
          noEars: true,
          sleeve: '#D9344C',
          boot: '#B3233A',
          back: (
            <>
              <path d="M60 150C40 92 14 96 2 104c10 8 8 20 4 28 12-2 16 8 14 20 12-4 24 4 34 18z" fill="#FF9F43" />
              <path d="M140 150c20-58 46-54 58-46-10 8-8 20-4 28-12-2-16 8-14 20-12-4-24 4-34 18z" fill="#FF9F43" />
              <path d="M130 206c34 12 54-2 52-26l12 6-10-24-16 18 10 2c0 14-20 18-40 8z" fill="#D9344C" />
            </>
          ),
          body: (
            <>
              {suit('#D9344C')}
              <ellipse cx="100" cy="184" rx="33" ry="44" fill="#FFD98A" />
              <path d="M66 162h68M66 178h68M66 194h68" stroke="#E8A93F" strokeWidth="3" />
            </>
          ),
          hood: (
            <>
              <path d="M56 46C34 34 30 6 40-12c6 22 18 30 36 38zM144 46c22-12 26-40 16-58-6 22-18 30-36 38z" fill="#FFE7B0" />
              {hood('#D9344C', '#C98F5A')}
              <path d="M84 30L90 2l12 22L114 2l4 28z" fill="#FF9F43" />
              <path
                d="M62 52l8 10 8-13 8 9 14-11 14 11 8-9 8 13 8-10"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="5"
                strokeLinejoin="round"
              />
            </>
          ),
        },
      },
      {
        id: 'disco',
        name: 'Disco Bear',
        fur: '#A9784F',
        cream: '#F7E3C4',
        costume: {
          sleeve: '#FF5FB8',
          boot: '#FFFFFF',
          back: (
            <g fill="#5A2E91">
              <circle cx="100" cy="56" r="76" />
              <circle cx="36" cy="88" r="28" />
              <circle cx="164" cy="88" r="28" />
            </g>
          ),
          body: (
            <>
              {suit('#FF5FB8')}
              {Array.from({ length: 63 }, (_, i) => (
                <rect
                  key={i}
                  x={40 + (i % 9) * 14}
                  y={128 + Math.floor(i / 9) * 14}
                  width="11"
                  height="11"
                  rx="2"
                  fill={['#FF9AD5', '#FFD3EC', '#E23C9A', '#8FE3FF'][(i * 7 + Math.floor(i / 9)) % 4]}
                />
              ))}
              <path d="M66 126h68l-34 46z" fill="#FFFFFF" />
              <circle cx="100" cy="158" r="8" fill="#FFD452" />
            </>
          ),
          top: (
            <>
              <path d="M90 84h20" stroke="#FFD452" strokeWidth="5" />
              <polygon points={star5(74, 85, 25)} fill="#2FE0D0" stroke="#FFD452" strokeWidth="5" strokeLinejoin="round" />
              <polygon points={star5(126, 85, 25)} fill="#2FE0D0" stroke="#FFD452" strokeWidth="5" strokeLinejoin="round" />
              <path d="M66 80l7-7M118 80l7-7" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
            </>
          ),
          hand: (
            <>
              <path d="M160 176l11-36" stroke="#39424E" strokeWidth="9" strokeLinecap="round" />
              <circle cx="174" cy="130" r="13" fill="#C9D6E6" />
              <path d="M163 126l20 10M166 136l14-14" stroke="#7D8FA6" strokeWidth="2" />
            </>
          ),
        },
      },
    ],
    secret: [
      {
        id: 'galaxy',
        name: 'Galaxy King Bear',
        fur: '#43309A',
        cream: '#8FE3FF',
        ink: '#FFFFFF',
        costume: {
          back: (
            <>
              <path d="M54 126C30 160 18 200 12 226q88 18 176 0c-6-26-18-66-42-100z" fill="#E0A82E" />
              <path d="M60 130C40 160 30 196 24 219q76 14 152 0c-6-23-16-59-36-89z" fill="#1B1450" />
              {star(38, 196, 7, '#FFFFFF')}
              {star(162, 196, 7, '#FFFFFF')}
            </>
          ),
          body: (
            <>
              <ellipse cx="100" cy="180" rx="34" ry="34" fill="#7B4FE0" />
              <path d="M82 172l14 14 12-18 12 22" fill="none" stroke="#8FE3FF" strokeWidth="2" />
              {star(82, 172, 8, '#FFFFFF')}
              {star(96, 187, 6, '#FFE88A')}
              {star(108, 168, 9, '#FFFFFF')}
              {star(120, 190, 7, '#FFE88A')}
            </>
          ),
          hood: (
            <>
              <path d="M44 72C60 34 120 30 152 62c-26-12-74-12-108 10z" fill="#7B4FE0" />
              {star(60, 66, 6, '#FFFFFF')}
              {star(88, 54, 8, '#FFE88A')}
              {star(142, 70, 6, '#FFFFFF')}
            </>
          ),
          top: (
            <>
              <path d="M58 128q42 22 84 0v14q-42 22-84 0z" fill="#FFF4D6" />
              <circle cx="100" cy="148" r="9" fill="#FF4D6D" stroke="#FFD452" strokeWidth="4" />
              <path d="M58 40L50-8l26 20L100-24l24 36 26-20-8 48q-42-14-84 0z" fill="#FFD452" />
              <path d="M58 40q42-14 84 0l2-12q-44-14-88 0z" fill="#E0A82E" />
              <circle cx="50" cy="-9" r="6" fill="#8FE3FF" />
              <circle cx="100" cy="-25" r="7" fill="#FF4D6D" />
              <circle cx="150" cy="-9" r="6" fill="#8FE3FF" />
            </>
          ),
        },
      },
    ],
  },
};
