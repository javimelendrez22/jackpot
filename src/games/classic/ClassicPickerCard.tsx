// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import './classic.css';
import type { V } from '../../app/viewTypes';

export function ClassicPickerCard({ v }: { v: V }) {
  return (
    <div
      className="m-pick"
      style={{
        flex: '1 1 172px',
        maxWidth: '250px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '10px',
        padding: '20px 12px',
        borderRadius: '18px',
        background: v.T.sunk,
        border: `2px solid ${v.T.line}`,
      }}
    >
      <div className="m-pick-art" style={{ height: '160px', display: 'flex', alignItems: 'center' }}>
        <div aria-hidden="true" style={{ width: '132px', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <div style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
            <div
              style={{
                height: '42px',
                background: '#0B0B0E',
                border: '3px solid #B8C2CC',
                borderBottom: '0',
                borderRadius: '60px 60px 0 0',
              }}
            />
            <div style={{ background: '#1C1C23', borderLeft: '3px solid #B8C2CC', borderRight: '3px solid #B8C2CC', padding: '8px 6px' }}>
              <div
                style={{
                  position: 'relative',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '3px',
                  background: '#000000',
                  padding: '3px',
                }}
              >
                <div
                  style={{
                    height: '26px',
                    background: '#FFFFFF',
                    display: 'grid',
                    placeItems: 'center',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: '800',
                    fontSize: '14px',
                    color: '#E0213A',
                  }}
                >
                  7
                </div>
                <div
                  style={{
                    height: '26px',
                    background: '#FFFFFF',
                    display: 'grid',
                    placeItems: 'center',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: '800',
                    fontSize: '14px',
                    color: '#E0213A',
                  }}
                >
                  7
                </div>
                <div
                  style={{
                    height: '26px',
                    background: '#FFFFFF',
                    display: 'grid',
                    placeItems: 'center',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: '800',
                    fontSize: '14px',
                    color: '#E0213A',
                  }}
                >
                  7
                </div>
                <div style={{ position: 'absolute', left: '0', right: '0', top: '50%', height: '2px', background: '#FF2D2D' }} />
              </div>
            </div>
            <div
              style={{ height: '26px', background: '#0B0B0E', border: '3px solid #B8C2CC', borderTop: '0', borderRadius: '0 0 6px 6px' }}
            />
          </div>
          <div style={{ position: 'relative', width: '14px', height: '74px' }}>
            <div style={{ position: 'absolute', left: '5px', top: '10px', width: '4px', height: '58px', background: '#C9D3DC' }} />
            <div
              style={{
                position: 'absolute',
                left: '0',
                top: '0',
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                background: '#22222A',
                border: '1px solid #7A7A86',
              }}
            />
          </div>
        </div>
      </div>
      <div style={{ fontFamily: 'Bungee, sans-serif', fontSize: '20px', color: v.T.text }}>Classic</div>
      <div style={{ fontSize: '13px', color: v.T.muted, textAlign: 'center' }}>3 reels · 1 payline</div>
      <div style={{ fontSize: '13px', color: v.T.muted, textAlign: 'center' }}>Pull the lever to spin</div>
      <button
        onClick={v.pickClassic}
        style={{
          minHeight: '48px',
          padding: '0 16px',
          borderRadius: '12px',
          border: '0',
          background: v.T.acc,
          color: v.T.onAcc,
          fontFamily: 'Bungee, sans-serif',
          fontSize: '14px',
          whiteSpace: 'nowrap',
        }}
      >
        Play <span className="m-pick-name">classic</span>
      </button>
    </div>
  );
}
