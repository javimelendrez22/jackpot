// Real break: a quiet lake at night. The moon crosses the sky from left to right as the break runs.
import type { V } from '../../app/viewTypes';

const STARS = Array.from({ length: 46 }, (_, i) => ({
  left: (i * 61.8 + 7) % 100,
  top: (i * 37.3 + (i % 5) * 3 + 2) % 50,
  size: i % 7 === 0 ? 3 : 2,
  delay: -(i % 9),
}));

// left/right edge (%), height (% of the view), how far the base sits from the bottom (%)
const PINES: [string, number, number, number][] = [
  ['left', -3, 34, 17],
  ['left', 8, 25, 18],
  ['left', 17, 18, 18],
  ['right', -4, 38, 16],
  ['right', 9, 27, 17],
];

function Pine({ C }: { C: any }) {
  return (
    <svg viewBox="0 0 60 120" height="100%" width="100%">
      <path d="M27 100h6v20h-6z" fill={C.pine} />
      <path
        d="M30 2Q35 22 46 38Q40 40 38 38Q44 58 54 72Q46 75 42 72Q48 92 60 106Q30 114 0 106Q12 92 18 72Q14 75 6 72Q16 58 22 38Q20 40 14 38Q25 22 30 2z"
        fill={C.pine}
      />
      <path
        d="M30 2Q34 18 42 31Q36 28 31 33Q25 27 18 31Q26 18 30 2zM20 46Q30 40 40 46Q44 57 50 65Q42 61 37 67Q30 60 24 67Q18 61 10 65Q16 57 20 46zM17 79Q30 73 43 79Q47 90 54 99Q45 94 39 101Q30 94 21 101Q14 94 6 99Q13 90 17 79z"
        fill={C.pineCap}
      />
    </svg>
  );
}

export function RealScene({ v }: { v: V }) {
  const C = v.T.brkReal;
  const moonX = 10 + 80 * v.brkPct;
  const moonY = 15 - 8.5 * Math.sin(Math.PI * v.brkPct);
  return (
    <div className="brk-scene" aria-hidden="true">
      {STARS.map((s, i) => (
        <i
          key={i}
          className="brk-star"
          style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, background: C.star, animationDelay: `${s.delay}s` }}
        />
      ))}
      <div className="brk-aurora" style={{ background: `linear-gradient(0deg, transparent, ${C.aurora1} 45%, transparent)` }} />
      <div className="brk-aurora two" style={{ background: `linear-gradient(0deg, transparent, ${C.aurora2} 45%, transparent)` }} />
      <div
        className="brk-moon"
        style={{
          left: `${moonX}%`,
          top: `${moonY}%`,
          background: C.moon,
          boxShadow: `0 0 40px 12px ${C.moonGlow}, 0 0 120px 40px ${C.moonGlow}`,
        }}
      />
      <svg className="brk-hills" viewBox="0 0 1600 200" preserveAspectRatio="none">
        <path d="M0 110C140 60 230 30 340 66S560 140 700 96 930 10 1060 44s220 80 330 50 150-40 210-30V200H0z" fill={C.far} />
        <path d="M0 160C180 120 320 112 480 142s300 30 460 4 300-40 430-12 170 18 230 8V200H0z" fill={C.near} />
      </svg>
      <svg className="brk-cabin" viewBox="0 0 80 60">
        <g className="brk-smoke" fill="none" stroke={C.soft} strokeWidth="2.5" strokeLinecap="round">
          <path d="M56 16c-4-4 4-6 0-11" />
        </g>
        <path d="M52 18h8v16h-8z" fill={C.wall} />
        <path d="M14 34h52v24H14z" fill={C.wall} />
        <path d="M6 37L40 14l34 23-4 3-30-19-30 19z" fill={C.roof} />
        <path d="M24 41h11v10H24zM46 41h11v10H46z" fill={C.window} />
      </svg>
      <div className="brk-water" style={{ background: C.water }}>
        <div className="brk-glint" style={{ left: `${moonX}%` }}>
          {[34, 62, 46, 78, 40].map((w, i) => (
            <i key={i} style={{ width: `${w}%`, background: C.moon, animationDelay: `${-i * 1.3}s` }} />
          ))}
        </div>
        {[
          [8, 22, 90],
          [30, 52, 130],
          [52, 30, 70],
          [64, 66, 110],
          [84, 40, 80],
        ].map(([l, t, w], i) => (
          <i
            key={i}
            className="brk-ripple"
            style={{ left: `${l}%`, top: `${t}%`, width: w, background: C.ripple, animationDelay: `${-i * 1.7}s` }}
          />
        ))}
      </div>
      <svg className="brk-shore" viewBox="0 0 1600 200" preserveAspectRatio="none">
        <path d="M0 14C220 -6 420 6 640 24s420 22 600 6S1500 2 1600 10V200H0z" fill={C.shore} />
      </svg>
      <svg
        className="brk-chair"
        viewBox="0 0 130 84"
        fill="none"
        stroke={C.chair}
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 8L42 56L80 48M36 36H80M76 36L80 80M42 56L26 80" />
        <path d="M98 64h22v16H98z" fill={C.chair} />
        <path d="M103 48h9v11h-9zM112 51h4v5h-4" fill={C.soft} stroke={C.soft} strokeWidth="2" />
        <path className="brk-smoke" d="M108 42c-4-4 4-6 0-11" stroke={C.soft} strokeWidth="2" />
      </svg>
      {PINES.map(([side, at, h, base], i) => (
        <div key={i} className="brk-pine" style={{ [side]: `${at}%`, bottom: `${base}%`, height: `min(${h}vh, ${h * 1.35}vw)` }}>
          <Pine C={C} />
        </div>
      ))}
    </div>
  );
}
