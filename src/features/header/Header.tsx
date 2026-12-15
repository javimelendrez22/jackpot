// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import type { V } from '../../app/viewTypes';

export function Header({ v }: { v: V }) {
  return (
    <header
      className="m-head"
      style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}
    >
      <div className="m-brand" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <h1
          style={{
            position: 'relative',
            margin: '0',
            fontFamily: 'Poppins, sans-serif',
            fontWeight: '800',
            fontStyle: 'italic',
            fontSize: '46px',
            letterSpacing: '-1.5px',
            lineHeight: '1',
            color: '#FFFFFF',
          }}
        >
          {v.isXmas ? (
            <>
              <svg
                aria-hidden="true"
                width="46"
                height="38"
                viewBox="0 0 44 36"
                style={{ position: 'absolute', left: '-12px', top: '-27px', transform: 'rotate(-16deg)' }}
              >
                <path d="M6 28C10 12 22 4 34 8c4 1.5 5 6 3 10-2-3-5-4-8-2-4 3-6 8-7 12z" fill="#E33446" />
                <rect x="2" y="25" width="27" height="8" rx="4" fill="#FFFFFF" />
                <circle cx="38" cy="19" r="5" fill="#FFFFFF" />
              </svg>
            </>
          ) : null}
          Jackpot
        </h1>
        <p style={{ margin: '0', fontSize: '13px', color: v.T.muted }}>{v.tagline}</p>
      </div>
      <div className="m-stats" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        <button
          className="m-xmas"
          onClick={v.toggleTheme}
          aria-pressed={v.xmasPressed}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            minHeight: '44px',
            padding: '10px 14px',
            borderRadius: '12px',
            border: `1px solid ${v.T.line}`,
            background: v.T.panel,
            color: v.T.text,
          }}
        >
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke={v.T.accText}
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5" />
          </svg>
          <span style={{ fontSize: '13px', fontWeight: '600' }}>Christmas</span>
          <span
            aria-hidden="true"
            style={{
              position: 'relative',
              width: '38px',
              height: '22px',
              borderRadius: '99px',
              background: v.switchBg,
              transition: 'background .2s',
            }}
          >
            <span
              style={{
                position: 'absolute',
                top: '3px',
                left: `${v.switchX}px`,
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                background: '#FFFFFF',
                transition: 'left .2s',
              }}
            />
          </span>
        </button>
        <div
          className="m-stat m-meter"
          style={{ background: v.T.panel, border: `1px solid ${v.T.line}`, borderRadius: '12px', padding: '10px 14px', minWidth: '160px' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', fontSize: '13px', color: v.T.muted }}>
            <span>
              Level <strong style={{ color: v.T.text, fontFamily: "'JetBrains Mono', monospace" }}>{v.level}</strong>
            </span>
            <span>{v.xpText}</span>
          </div>
          <div style={{ height: '8px', background: v.T.line, borderRadius: '99px', marginTop: '8px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${v.xpPct}%`, background: v.T.xp, borderRadius: '99px', transition: 'width .6s' }} />
          </div>
        </div>
        <div
          className="m-stat m-meter"
          style={{ background: v.T.panel, border: `1px solid ${v.T.line}`, borderRadius: '12px', padding: '10px 14px', minWidth: '170px' }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '10px',
              fontSize: '13px',
              color: v.T.muted,
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke={v.vipColor}
                strokeWidth="2"
                strokeLinejoin="round"
              >
                <path d="M3 19h18M4 8l4 4 4-7 4 7 4-4-2 11H6z" />
              </svg>
              <strong style={{ color: v.vipColor }}>{v.vipName}</strong> VIP
            </span>
            <span>{v.vipNext}</span>
          </div>
          <div style={{ height: '8px', background: v.T.line, borderRadius: '99px', marginTop: '8px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${v.vipPct}%`, background: v.vipColor, borderRadius: '99px', transition: 'width .6s' }} />
          </div>
        </div>
        <div
          className="m-stat m-count"
          style={{
            background: v.T.panel,
            border: `1px solid ${v.T.line}`,
            borderRadius: '12px',
            padding: '10px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <svg aria-hidden="true" width="26" height="22" viewBox="0 0 26 22" fill="none" stroke={v.T.cash} strokeWidth="2">
            <rect x="1" y="4" width="24" height="14" rx="2" />
            <circle cx="13" cy="11" r="3.5" />
            <path d="M5 8v6M21 8v6" />
          </svg>
          <div>
            <div style={{ fontSize: '12px', color: v.T.muted }}>Cash</div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '20px', fontWeight: '800', color: v.T.cash }}>{v.cash}</div>
          </div>
        </div>
        <div
          className="m-stat m-count"
          style={{
            background: v.T.panel,
            border: `1px solid ${v.T.line}`,
            borderRadius: '12px',
            padding: '10px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <svg
            aria-hidden="true"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke={v.T.hot}
            strokeWidth="2"
            strokeLinejoin="round"
          >
            <path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.5 1.2 2.5 2.2 2.5C11 8 11 5.5 12 3z" />
          </svg>
          <div>
            <div style={{ fontSize: '12px', color: v.T.muted }}>Streak</div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '20px', fontWeight: '800' }}>
              {v.streakShown}
              <span style={{ fontSize: '12px', fontWeight: '700', color: v.T.muted }}> days · {v.shieldText}</span>
            </div>
          </div>
        </div>
        <div
          className="m-stat m-today"
          style={{ background: v.T.panel, border: `1px solid ${v.T.line}`, borderRadius: '12px', padding: '10px 14px', minWidth: '140px' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: v.T.muted }}>
            <span>Today</span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", color: v.T.text }}>{v.todayText}</span>
          </div>
          <div style={{ height: '8px', background: v.T.line, borderRadius: '99px', marginTop: '8px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${v.goalPct}%`, background: v.T.acc, borderRadius: '99px', transition: 'width .6s' }} />
          </div>
        </div>
      </div>
    </header>
  );
}
