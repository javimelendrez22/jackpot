// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import type { V } from '../../app/viewTypes';

export function HappyHourBanner({ v }: { v: V }) {
  return (
    <>
      {v.happyOn ? (
        <>
          <div
            className="pulse"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              padding: '14px 18px',
              borderRadius: '12px',
              background: v.T.hot,
              color: v.T.happyText,
            }}
          >
            <span style={{ fontFamily: 'Bungee, sans-serif', fontSize: '20px' }}>{v.happyName}</span>
            <span style={{ fontWeight: '700', fontSize: '15px' }}>2× XP and cash on every task</span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: '800', fontSize: '20px' }}>{v.happyClock} left</span>
          </div>
        </>
      ) : null}
    </>
  );
}
