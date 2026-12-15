import './prizewheel.css';
import type { V } from '../../app/viewTypes';
import { WheelFace } from './WheelFace';

export function PrizeWheel({ v }: { v: V }) {
  if (!v.isPrizeWheel) return null;
  return (
    <div
      className={v.machineCls}
      style={{
        width: '460px',
        maxWidth: 'calc(100vw - 24px)',
        filter: `drop-shadow(0 0 22px ${v.T.accGlow}) drop-shadow(0 30px 40px rgba(0,0,0,.6))`,
      }}
    >
      <div
        className={v.bulbWrap}
        style={{
          position: 'relative',
          background: v.T.cab,
          border: `3px solid ${v.T.trim}`,
          borderRadius: '26px',
          padding: '18px 14px 16px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        {v.isXmas ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 440 34"
            preserveAspectRatio="none"
            style={{ position: 'absolute', left: '8px', right: '8px', top: '-13px', width: 'calc(100% - 16px)', height: '30px' }}
          >
            <path
              d="M6 14Q30 2 70 8T150 6T230 8T310 5T390 8T434 14Q436 24 424 22Q410 18 400 26Q388 34 376 22Q340 14 318 22Q300 32 286 20Q240 14 214 20Q196 30 184 20Q140 14 112 22Q98 34 84 22Q50 14 34 24Q10 30 6 14Z"
              fill={v.T.text}
            />
          </svg>
        ) : null}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px', flexWrap: 'wrap', paddingTop: '4px' }}>
          <span
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: '800',
              fontStyle: 'italic',
              fontSize: '26px',
              letterSpacing: '-1px',
              lineHeight: '1',
              color: '#FFFFFF',
              textShadow: `0 0 14px ${v.T.accGlow2}`,
            }}
          >
            Jackpot
          </span>
          <h2
            style={{
              margin: '0',
              padding: '7px 16px',
              borderRadius: '6px',
              background: v.T.trim,
              color: v.T.trimText,
              fontFamily: 'Bungee, sans-serif',
              fontWeight: '400',
              fontSize: '20px',
              lineHeight: '1',
              whiteSpace: 'nowrap',
            }}
          >
            Wheel Spin
          </h2>
        </div>

        <div style={{ position: 'relative', width: '100%', maxWidth: '390px', aspectRatio: '1' }}>
          {/* the fixed rim and its bulbs */}
          <svg viewBox="0 0 400 400" aria-hidden="true" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}>
            <circle cx="200" cy="200" r="197" fill={v.T.topper} stroke={v.T.trim} strokeWidth="4" />
            {v.pwBulbs.map((b: any, i: number) => (
              <circle key={i} className={b.cls} cx={b.x} cy={b.y} r="4.5" fill={b.fill} />
            ))}
          </svg>
          <div className="pw-wheel" style={{ position: 'absolute', inset: '0', transform: v.pwTransform, transition: v.pwTransition }}>
            <WheelFace v={v} />
          </div>
          <div aria-hidden="true" style={{ position: 'absolute', left: '50%', top: '-1.5%', width: '9%', marginLeft: '-4.5%' }}>
            <svg id="pwFlap" className="pw-flap" viewBox="0 0 36 54" style={{ display: 'block', width: '100%', overflow: 'visible' }}>
              <path d="M18 53L3 10Q2 2 10 2H26Q34 2 33 10Z" fill={v.T.hot} stroke={v.T.text} strokeWidth="3" strokeLinejoin="round" />
            </svg>
          </div>
          <button
            onClick={v.pwSpin}
            disabled={!v.pwReady}
            aria-label="Spin the wheel"
            className={v.pwReady ? 'readyg' : ''}
            style={{
              position: 'absolute',
              inset: '36%',
              padding: '0',
              borderRadius: '50%',
              border: `4px solid ${v.T.trim}`,
              background: v.T.btn,
              color: v.T.onAcc,
              fontFamily: 'Bungee, sans-serif',
              fontSize: '22px',
            }}
          >
            {v.pwReady ? 'Spin' : '★'}
          </button>
        </div>

        {v.rollDone ? (
          <>
            <div
              className="pop"
              aria-live="polite"
              style={{
                alignSelf: 'stretch',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '6px',
                textAlign: 'center',
                padding: '12px',
                borderRadius: '12px',
                background: 'rgba(0,0,0,.4)',
              }}
            >
              <div style={{ fontFamily: 'Bungee, sans-serif', fontSize: v.resSize, lineHeight: '1.05', color: v.resColor }}>
                {v.resLabel}
              </div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: v.T.text }}>{v.resLine}</div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '24px', fontWeight: '800' }}>
                <span style={{ color: v.T.xp }}>{v.resXp}</span> <span style={{ color: v.T.cash }}>{v.resCash}</span>
              </div>
              {v.resHasGem ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" style={{ display: 'block' }}>
                    {v.isXmas ? (
                      <>
                        <circle cx="12" cy="14" r="8" fill={v.resGemColor} />
                        <rect x="9.5" y="3.5" width="5" height="3.5" rx="1" fill={v.T.trim} />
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
                    style={{
                      fontFamily: 'Bungee, sans-serif',
                      fontSize: '12px',
                      color: v.T.bg,
                      background: k.color,
                      borderRadius: '8px',
                      padding: '4px 10px',
                    }}
                  >
                    {k.text}
                  </span>
                ))}
              </div>
              <div style={{ fontSize: '12px', color: v.T.text }}>{v.resDetail}</div>
            </div>
            <div
              className="m-dock"
              style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
            >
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
                  fontFamily: 'Bungee, sans-serif',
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
                  background: 'rgba(0,0,0,.45)',
                  color: v.chipCol,
                  fontFamily: 'Bungee, sans-serif',
                  fontSize: '14px',
                }}
              >
                {v.fpAgainLabel}
              </button>
            </div>
          </>
        ) : (
          <>
            <p aria-live="polite" style={{ margin: '0', textAlign: 'center', fontSize: '13px', fontWeight: '600', color: v.T.text }}>
              {v.pwHint}
            </p>
            <div
              style={{
                alignSelf: 'stretch',
                display: 'grid',
                gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                gap: '8px',
                padding: '10px',
                borderRadius: '12px',
                background: 'rgba(0,0,0,.4)',
              }}
            >
              {v.pwPay.map((p: any) => (
                <div key={p.mult} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
                  <span
                    style={{
                      alignSelf: 'stretch',
                      textAlign: 'center',
                      padding: '5px 0',
                      borderRadius: '7px',
                      background: p.bg,
                      color: p.fg,
                      fontFamily: 'Bungee, sans-serif',
                      fontSize: '16px',
                      lineHeight: '1',
                    }}
                  >
                    {p.mult}
                  </span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '14px', fontWeight: '800', color: v.T.cash }}>
                    {p.amt}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
