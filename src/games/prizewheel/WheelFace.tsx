// The wheel drawing, shared by the machine and its picker card.
import type { V } from '../../app/viewTypes';

export function WheelFace({ v }: { v: V }) {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" style={{ display: 'block', width: '100%', height: '100%' }}>
      {v.pwSegs.map((g: any, i: number) => (
        <g key={i} opacity={g.op}>
          <path d={g.d} fill={g.bg} stroke={v.T.topper} strokeWidth="2" />
          <g transform={g.rot}>
            <text
              x="200"
              y={g.star ? 62 : 58}
              textAnchor="middle"
              style={{ fontFamily: 'Bungee, sans-serif', fontSize: g.size + 'px' }}
              fill={g.fg}
            >
              {g.text}
            </text>
            {g.star ? <path d="M200 70l4 8.4 9.2 1.1-6.8 6.3 1.8 9.1-8.2-4.5-8.2 4.5 1.8-9.1-6.8-6.3 9.2-1.1z" fill={g.fg} /> : null}
          </g>
        </g>
      ))}
      {v.pwMarks.map((m: any, i: number) => (
        <path key={i} className="pw-mark" d={m.d} fill="none" stroke={m.col} strokeWidth="6" strokeLinejoin="round" />
      ))}
      {v.pwPegs.map((p: any, i: number) => (
        <circle key={i} cx={p.x} cy={p.y} r="4" fill={v.T.lever} stroke={v.T.topper} strokeWidth="1" />
      ))}
    </svg>
  );
}
