// The roulette machine: the wheel, the table with the chips on it, and the result panel.
import './roulette.css';
import type { V } from '../../app/viewTypes';
import { ROULETTE_STEP } from './build';

const MONO = "'JetBrains Mono', monospace";
const BUNGEE = 'Bungee, sans-serif';

/** A ring slice one pocket wide, centred on 12 o'clock, between radii r0 and r1. */
function slice(r0: number, r1: number) {
  const a = ((ROULETTE_STEP / 2) * Math.PI) / 180;
  const x = (r: number) => (r * Math.sin(a)).toFixed(2);
  const y = (r: number) => (-r * Math.cos(a)).toFixed(2);
  return `M-${x(r0)} ${y(r0)}L-${x(r1)} ${y(r1)}A${r1} ${r1} 0 0 1 ${x(r1)} ${y(r1)}L${x(r0)} ${y(r0)}A${r0} ${r0} 0 0 0 -${x(r0)} ${y(r0)}Z`;
}
const POCKET = slice(106, 170);

function Chip({ c }: { c: any }) {
  return (
    <span className="roulette-chip" style={{ backgroundColor: c.bg, color: c.fg }}>
      {c.text}
    </span>
  );
}

function Wheel({ v }: { v: V }) {
  return (
    <div className={'roulette-wheel ' + v.rouletteMotion} style={v.rouletteVars} role="img" aria-label={v.rouletteWheelSr}>
      <div
        className="roulette-layer"
        style={{
          borderRadius: '50%',
          background: v.T.sunk,
          border: `5px solid ${v.T.trim}`,
          boxSizing: 'border-box',
          boxShadow: `inset 0 0 18px rgba(0,0,0,.9), 0 0 26px ${v.T.accGlow}`,
        }}
      />
      <div className="roulette-layer roulette-clip">
        <div className="roulette-layer roulette-rotor">
          <svg viewBox="-200 -200 400 400" width="100%" height="100%" style={{ display: 'block' }}>
            <circle r="173" fill={v.T.trim} />
            {v.roulettePockets.map((p: any) => (
              <g key={p.n} transform={`rotate(${p.deg})`}>
                <path d={POCKET} style={{ fill: p.bg }} stroke={v.T.lever} strokeWidth="1" />
                <text y="-151" textAnchor="middle" fontFamily={MONO} fontWeight="800" fontSize="15" fill="#FFFFFF">
                  {p.n}
                </text>
              </g>
            ))}
            <circle r="141" fill="none" stroke={v.T.lever} strokeWidth="1" strokeOpacity=".7" />
            <circle r="106" fill={v.T.panel} stroke={v.T.trim} strokeWidth="2" />
            {v.roulettePockets.map((p: any) =>
              p.chip ? (
                <g key={p.n} transform={`rotate(${p.deg})`}>
                  <circle cy="-94" r="7.9" style={{ fill: p.chip.bg }} />
                  <text
                    y="-90.3"
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontWeight="800"
                    fontSize="10.5"
                    letterSpacing="-.8"
                    fill={p.chip.fg}
                  >
                    {p.chip.text.replace('×', '')}
                  </text>
                </g>
              ) : null,
            )}
            {v.roulettePockets.map((p: any) =>
              p.ring ? (
                <path
                  key={p.n}
                  d={POCKET}
                  transform={`rotate(${p.deg})`}
                  fill="none"
                  stroke={p.ring}
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
              ) : null,
            )}
            {[0, 90, 180, 270].map((d) => (
              <g key={d} transform={`rotate(${d})`}>
                <path d="M-3 -40L-2 -70h4L3 -40Z" fill={v.T.lever} />
                <circle cy="-72" r="5.5" fill={v.T.trim} />
              </g>
            ))}
          </svg>
          <div className="roulette-layer roulette-orbit">
            <div className="roulette-layer roulette-drop">
              <div className="roulette-ball" />
            </div>
          </div>
        </div>
      </div>
      <div
        className={v.rouletteHub ? 'pop' : ''}
        style={{
          position: 'absolute',
          inset: '38%',
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          boxSizing: 'border-box',
          background: v.rouletteHub ? v.rouletteHub.bg : v.T.cab,
          border: `4px solid ${v.rouletteHub ? v.rouletteHub.ring : v.T.trim}`,
          boxShadow: '0 4px 14px rgba(0,0,0,.7)',
          fontFamily: BUNGEE,
          fontSize: '38px',
          lineHeight: '1',
          color: '#FFFFFF',
        }}
      >
        {v.rouletteHub ? v.rouletteHub.n : null}
      </div>
    </div>
  );
}

function Table({ v }: { v: V }) {
  return (
    <div style={{ padding: '10px', borderRadius: '14px', background: v.rouletteFelt, border: `2px solid ${v.rouletteFeltLine}` }}>
      <span className="sr">Chips on the table: {v.rouletteChipsSr}</span>
      <div className="roulette-table" aria-hidden="true">
        {v.rouletteCells.map((c: any) => (
          <div
            key={c.n}
            className={'roulette-cell ' + (c.zero ? 'roulette-zero ' : '') + c.cls}
            style={{
              ...c.pos,
              background: c.bg,
              opacity: c.dim ? 0.45 : 1,
              boxShadow: c.ring ? `0 0 0 3px ${c.ring}, 0 0 14px ${c.ring}` : 'none',
              zIndex: c.ring ? 1 : 0,
              fontFamily: MONO,
              fontWeight: '800',
              fontSize: '15px',
              color: '#FFFFFF',
            }}
          >
            {c.chip ? (
              <>
                <span className="roulette-n">{c.n}</span>
                <Chip c={c.chip} />
              </>
            ) : (
              c.n
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function Result({ v }: { v: V }) {
  return (
    <>
      <div
        className="pop"
        aria-live="polite"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
          textAlign: 'center',
          padding: '12px',
          borderRadius: '14px',
          background: 'rgba(0,0,0,.6)',
        }}
      >
        <div style={{ fontFamily: BUNGEE, fontSize: v.resSize, lineHeight: '1.05', color: v.resColor }}>{v.resLabel}</div>
        <div style={{ fontSize: '14px', fontWeight: '600', color: v.T.text }}>{v.resLine}</div>
        <div style={{ fontFamily: MONO, fontSize: '24px', fontWeight: '800' }}>
          <span style={{ color: v.T.xp }}>{v.resXp}</span> <span style={{ color: v.T.cash }}>{v.resCash}</span>
        </div>
        {v.resHasGem ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" style={{ display: 'block' }}>
              {v.isXmas ? (
                <>
                  <circle cx="12" cy="14" r="8" fill={v.resGemColor} />
                  <rect x="9.5" y="3.5" width="5" height="3.5" rx="1" fill="#FFD452" />
                </>
              ) : (
                <>
                  <path d="M6 3h12l4 6-10 12L2 9z" fill={v.resGemColor} />
                  <path d="M6 3h12l-3 6H9z" fill="#FFFFFF" fillOpacity="0.5" />
                  <path d="M2 9l10 12L9 9z" fill="#000000" fillOpacity="0.22" />
                </>
              )}
            </svg>
            <span style={{ fontSize: '15px', fontWeight: '700', color: v.resGemColor }}>+1 {v.resGemName}</span>
          </div>
        ) : null}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px' }}>
          {v.resBadges.map((k: any, i: number) => (
            <span
              key={i}
              style={{ fontFamily: BUNGEE, fontSize: '12px', color: v.T.bg, background: k.color, borderRadius: '8px', padding: '4px 10px' }}
            >
              {k.text}
            </span>
          ))}
        </div>
        <div style={{ fontSize: '12px', color: v.T.text }}>{v.resDetail}</div>
      </div>
      <div className="m-dock" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
        <button
          onClick={v.collect}
          className="readyg"
          style={{
            minHeight: '56px',
            padding: '0 30px',
            borderRadius: '99px',
            border: `3px solid ${v.T.trim}`,
            background: v.T.btn,
            color: v.T.onAcc,
            fontFamily: BUNGEE,
            fontSize: '18px',
          }}
        >
          {v.collectLabel}
        </button>
        <button
          onClick={v.freeAgain}
          style={{
            display: v.fpAgainDisp,
            minHeight: '48px',
            padding: '0 20px',
            borderRadius: '99px',
            border: `2px solid ${v.chipCol}`,
            background: 'rgba(0,0,0,.35)',
            color: v.chipCol,
            fontFamily: BUNGEE,
            fontSize: '14px',
          }}
        >
          {v.fpAgainLabel}
        </button>
      </div>
    </>
  );
}

export function Roulette({ v }: { v: V }) {
  if (!v.isRoulette) return null;
  return (
    <div
      className={'roulette-cab ' + v.machineCls}
      style={{ background: v.T.cab, border: `3px solid ${v.T.trim}`, boxShadow: `0 0 40px ${v.T.accGlow}, 0 30px 60px rgba(0,0,0,.6)` }}
    >
      <Wheel v={v} />
      <div className="roulette-side">
        {v.rollDone ? (
          <Result v={v} />
        ) : (
          <div style={{ textAlign: 'center' }} aria-live="polite">
            <h2
              style={{
                margin: '0 0 4px',
                fontFamily: BUNGEE,
                fontWeight: '400',
                fontSize: 'clamp(24px, 6.5vw, 34px)',
                lineHeight: '1.1',
                color: v.T.text,
                textShadow: `0 0 16px ${v.T.accGlow2}`,
              }}
            >
              Roulette
            </h2>
            <p style={{ margin: '0', fontSize: '14px', fontWeight: '600', color: v.T.text }}>{v.rouletteStatus}. Land on one to win it.</p>
          </div>
        )}
        <Table v={v} />
        {v.rollDone ? null : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '6px' }}>
              {v.roulettePay.map((p: any) => (
                <div
                  key={p.chip.text}
                  className="roulette-pay"
                  style={{
                    padding: '8px 2px',
                    borderRadius: '10px',
                    background: 'rgba(0,0,0,.32)',
                    textAlign: 'center',
                  }}
                >
                  <Chip c={p.chip} />
                  <span style={{ fontFamily: MONO, fontSize: '15px', fontWeight: '800', color: v.T.text }}>{p.amt}</span>
                  <span className="roulette-on" style={{ fontSize: '11px', color: v.T.text }}>
                    {p.on}
                  </span>
                </div>
              ))}
            </div>
            <button
              onClick={v.rouletteSpin}
              disabled={!v.rouletteReady}
              className={v.rouletteReady ? 'm-dock readyg' : 'm-dock'}
              style={{
                alignSelf: 'center',
                minHeight: '56px',
                padding: '0 34px',
                borderRadius: '99px',
                border: `3px solid ${v.T.trim}`,
                background: v.T.btn,
                color: v.T.onAcc,
                opacity: v.rouletteReady ? 1 : 0.5,
                fontFamily: BUNGEE,
                fontSize: '18px',
              }}
            >
              {v.rouletteReady ? 'Spin the ball' : 'Spinning…'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
