// The sealed toy box and the foil bag inside it. Colours and words come from the series and the theme.
import type { V } from '../../app/viewTypes';
import { BB_SERIES } from './build';

/** `tear` is how far the strip is torn, 0 to 100. `open` takes the lid off. */
export function BoxArt({ v, width, tear = 0, open = false }: { v: V; width: number; tear?: number; open?: boolean }) {
  const T = v.T;
  const { box, boxTitle } = BB_SERIES;
  const front = T[box.front];
  const ink = T[box.ink];
  const strip = T[box.strip];
  const x = 28 + (122 * tear) / 100;
  return (
    <svg aria-hidden="true" width={width} viewBox="0 0 200 240" style={{ display: 'block', overflow: 'visible' }}>
      <ellipse cx="106" cy="230" rx="88" ry="8" fill="#000000" fillOpacity="0.35" />
      {/* below the strip */}
      <path d="M150 98l30-18v128l-30 20z" fill={front} />
      <path d="M150 98l30-18v128l-30 20z" fill="#000000" fillOpacity="0.36" />
      <rect x="28" y="98" width="122" height="130" fill={front} />
      <g fill="#FFFFFF" fillOpacity="0.3">
        {v.isXmas
          ? [
              [40, 112],
              [138, 132],
              [42, 196],
              [134, 206],
            ].map(([a, b]) => (
              <path
                key={a}
                d={`M${a - 6} ${b}h12M${a - 3} ${b - 5}l6 10M${a + 3} ${b - 5}l-6 10`}
                stroke="#FFFFFF"
                strokeOpacity="0.75"
                strokeWidth="2"
              />
            ))
          : [
              [40, 112],
              [138, 132],
              [42, 196],
              [134, 206],
            ].map(([a, b]) => <path key={a} d={`M${a} ${b - 8}l2 6 6 2-6 2-2 6-2-6-6-2 6-2z`} />)}
      </g>
      <g fontFamily="Bungee, sans-serif" textAnchor="middle" fill={ink}>
        <text x="89" y="121" fontSize="15">
          {boxTitle[0]}
        </text>
        <text x="89" y="138" fontSize="18">
          {boxTitle[1]}
        </text>
      </g>
      <g fill={ink}>
        <circle cx="66" cy="163" r="11" />
        <circle cx="112" cy="163" r="11" />
        <ellipse cx="89" cy="185" rx="34" ry="29" />
      </g>
      <text x="89" y="202" textAnchor="middle" fontFamily="Bungee, sans-serif" fontSize="44" fill={front}>
        ?
      </text>
      {open ? <path d="M28 98l30-18h122l-30 18z" fill="#000000" fillOpacity="0.85" /> : null}
      {/* the lid, and the strip that holds it on */}
      <g className={open ? 'bb-lid' : undefined}>
        <path d="M150 62l30-18v36l-30 18z" fill={strip} />
        <path d="M150 62l30-18v36l-30 18z" fill="#000000" fillOpacity="0.4" />
        <rect x="28" y="78" width="122" height="20" fill={T.topper} />
        {tear < 100 ? (
          <>
            <rect x={x} y="78" width={150 - x} height="20" fill={strip} />
            <path d={`M${x} 78H150M${x} 98H150`} stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="1.5" strokeDasharray="4 3" />
            {tear < 40 ? (
              <path d="M98 83l6 5-6 5M110 83l6 5-6 5M122 83l6 5-6 5" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            ) : null}
            <path d={`M${x} 78c-14-4-${14 + tear / 6} 4-${14 + tear / 6} 12s${4 + tear / 6} 12 ${14 + tear / 6} 8z`} fill={strip} />
            <path
              d={`M${x} 78c-14-4-${14 + tear / 6} 4-${14 + tear / 6} 12s${4 + tear / 6} 12 ${14 + tear / 6} 8z`}
              fill="#FFFFFF"
              fillOpacity="0.4"
            />
          </>
        ) : null}
        <rect x="28" y="62" width="122" height="16" fill={front} />
        <path d="M28 62l30-18h122l-30 18z" fill={front} />
        <path d="M28 62l30-18h122l-30 18z" fill="#FFFFFF" fillOpacity="0.35" />
        {v.isXmas ? (
          <path
            d="M24 62c2-10 24-22 36-22h122c6 2 4 14-4 16-8 6-16 14-24 12-6 8-14 2-18 0-8 10-18 6-22 0-8 8-18 6-22 0-8 10-22 8-26 0-8 8-20 8-24 2-10 4-20 0-18-8z"
            fill="#FFFFFF"
          />
        ) : null}
      </g>
    </svg>
  );
}

const ZIG = Array.from({ length: 17 }, (_, i) => `${20 + i * 7.5},${i % 2 ? 10 : 18}`).join(' ');
const ZAG = Array.from({ length: 17 }, (_, i) => `${140 - i * 7.5},${i % 2 ? 198 : 190}`).join(' ');

export function BagArt({ v, width }: { v: V; width: number }) {
  return (
    <svg aria-hidden="true" width={width} viewBox="0 0 160 208" style={{ display: 'block', overflow: 'visible' }}>
      <polygon points={`${ZIG} 146,104 ${ZAG} 14,104`} fill={v.T.lever} />
      <path d="M30 40c30 14 70 14 100 0M28 168c34-12 70-12 104 0" fill="none" stroke="#000000" strokeOpacity="0.14" strokeWidth="5" />
      <path d="M36 52c-10 34-10 70-2 106l16-2c-8-34-8-68 0-100z" fill="#FFFFFF" fillOpacity="0.7" />
      <path
        d="M120 54c10 36 8 70 2 102M104 60l14 22-12 18M60 150l14-16 16 14"
        fill="none"
        stroke="#000000"
        strokeOpacity="0.16"
        strokeWidth="3"
      />
      <path d="M20 26h120M20 33h120M20 176h120M20 183h120" stroke="#000000" strokeOpacity="0.22" strokeWidth="2" />
      <g fill={v.bbGlowCol} stroke="#000000" strokeOpacity="0.25" strokeWidth="2">
        <circle cx="62" cy="86" r="9" />
        <circle cx="98" cy="86" r="9" />
        <ellipse cx="80" cy="104" rx="28" ry="23" />
      </g>
      <text x="80" y="116" textAnchor="middle" fontFamily="Bungee, sans-serif" fontSize="32" fill="#0A121A">
        ?
      </text>
    </svg>
  );
}
