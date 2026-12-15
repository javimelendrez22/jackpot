// The bear itself, drawn once; a costume from the series data is layered on top of it.
import { useId } from 'react';
import type { CSSProperties } from 'react';
import type { Bear } from './series/types';

const BODY = 'M64 126C44 156 42 216 100 216s56-60 36-90z';

export function BearArt({ bear, width, coal, style }: { bear: Bear; width: number; coal?: boolean; style?: CSSProperties }) {
  const clip = 'bb' + useId().replace(/\W/g, '');
  const { fur, cream, costume: c } = bear;
  const ink = bear.ink || '#2B1D16';
  const sleeve = c.sleeve || fur;
  return (
    <svg aria-hidden="true" width={width} viewBox="0 -40 200 276" style={{ display: 'block', flex: 'none', overflow: 'visible', ...style }}>
      <clipPath id={clip}>
        <path d={BODY} />
      </clipPath>
      {c.back}
      <path d={BODY} fill={fur} />
      <g clipPath={`url(#${clip})`}>
        {c.body || (
          <>
            <ellipse cx="100" cy="180" rx="30" ry="30" fill={cream} />
            <ellipse cx="100" cy="180" rx="24" ry="24" fill="none" stroke={fur} strokeWidth="2" strokeDasharray="5 5" />
          </>
        )}
        <path d="M130 120c14 40 8 80-30 98h60V120z" fill="#000000" fillOpacity="0.12" />
      </g>
      {[72, 128].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="216" rx="24" ry="16" fill={c.boot || fur} />
          {c.boot ? null : <ellipse cx={x} cy="218" rx="13" ry="8" fill={cream} />}
        </g>
      ))}
      {c.hand}
      <ellipse cx="50" cy="160" rx="13" ry="27" transform="rotate(22 50 160)" fill={sleeve} />
      <ellipse cx="150" cy="160" rx="13" ry="27" transform="rotate(-22 150 160)" fill={sleeve} />
      {c.sleeve ? (
        <>
          <circle cx="42" cy="180" r="11" fill={fur} />
          <circle cx="158" cy="180" r="11" fill={fur} />
        </>
      ) : null}
      {c.noEars
        ? null
        : [54, 146].map((x) => (
            <g key={x}>
              <circle cx={x} cy="44" r="21" fill={fur} />
              <circle cx={x} cy="45" r="11" fill={cream} />
            </g>
          ))}
      <ellipse cx="100" cy="84" rx="60" ry="50" fill={fur} />
      {c.hood}
      <circle cx="66" cy="104" r="8" fill="#FF7E8A" fillOpacity="0.5" />
      <circle cx="134" cy="104" r="8" fill="#FF7E8A" fillOpacity="0.5" />
      <ellipse cx="100" cy="104" rx="23" ry="17" fill={cream} />
      <ellipse cx="100" cy="96" rx="8" ry="5.5" fill={bear.ink ? '#1B1450' : ink} />
      <path
        d="M100 101v6m-9 2q9 8 18 0"
        fill="none"
        stroke={bear.ink ? '#1B1450' : ink}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[75, 125].map((x) => (
        <g key={x}>
          <circle cx={x} cy="87" r="6" fill={ink} />
          <circle cx={x + 2} cy="85" r="2" fill={bear.ink ? '#8FE3FF' : '#FFFFFF'} />
        </g>
      ))}
      {c.top}
      {coal ? (
        <>
          <path d="M78 186l6-18 16-8 18 6 6 18-12 12H88z" fill="#2B3331" />
          <path d="M84 168l16-8 18 6-16 8z" fill="#56625E" />
          <circle cx="74" cy="182" r="11" fill={fur} />
          <circle cx="127" cy="182" r="11" fill={fur} />
        </>
      ) : null}
    </svg>
  );
}
