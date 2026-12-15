// The small version of a running break, shown after the full-screen view (BreakScreen) is minimized.
import type { V } from '../../app/viewTypes';

export function BreakBanner({ v }: { v: V }) {
  return (
    <>
      {v.brkOn && !v.brkFull ? (
        <>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px 18px',
              padding: '14px 18px',
              borderRadius: '12px',
              background: v.T.panel,
              border: `2px solid ${v.brkColor}`,
              boxShadow: `0 0 22px ${v.brkGlow}`,
            }}
          >
            <div style={{ flex: '1 1 260px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <span style={{ fontFamily: 'Bungee, sans-serif', fontSize: '18px', color: v.brkColor }}>{v.brkTitle}</span>
              <span style={{ fontSize: '13px', color: v.T.muted }}>{v.brkSub}</span>
            </div>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: '800', fontSize: '30px', letterSpacing: '-0.5px' }}>
              {v.brkClock}
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <button
                id="brkShow"
                onClick={v.brkShow}
                style={{
                  minHeight: '44px',
                  padding: '0 16px',
                  borderRadius: '10px',
                  border: `1px solid ${v.T.line2}`,
                  background: 'transparent',
                  color: v.T.text,
                  fontWeight: '700',
                  fontSize: '13px',
                }}
              >
                Full screen
              </button>
              <button
                onClick={v.endBreak}
                style={{
                  minHeight: '44px',
                  padding: '0 16px',
                  borderRadius: '10px',
                  border: `1px solid ${v.T.line2}`,
                  background: 'transparent',
                  color: v.T.text,
                  fontWeight: '700',
                  fontSize: '13px',
                }}
              >
                End break
              </button>
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}
