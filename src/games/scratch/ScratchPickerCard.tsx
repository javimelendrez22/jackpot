// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import './scratch.css';
import type { V } from '../../app/viewTypes';

export function ScratchPickerCard({ v }: { v: V }) {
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
        <div aria-hidden="true" style={{ width: '100px', transform: 'rotate(-4deg)', filter: `drop-shadow(0 0 14px ${v.T.neonGlow})` }}>
          <div
            className="sctix mini"
            style={{ background: v.T.cab, padding: '12px 7px', borderRadius: '3px', display: 'flex', flexDirection: 'column', gap: '6px' }}
          >
            <div
              style={{
                alignSelf: 'center',
                padding: '2px 8px',
                borderRadius: '3px',
                background: v.T.trim,
                color: v.T.trimText,
                fontFamily: 'Bungee, sans-serif',
                fontSize: '10px',
                lineHeight: '1.2',
                transform: 'skewX(-10deg)',
              }}
            >
              Scratch
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '3px',
                background: '#0A0F14',
                padding: '3px',
                borderRadius: '4px',
              }}
            >
              <div
                style={{
                  height: '24px',
                  borderRadius: '2px',
                  background: '#F4F6F8',
                  display: 'grid',
                  placeItems: 'center',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: '800',
                  fontSize: '15px',
                  color: '#E0213A',
                }}
              >
                7
              </div>
              <div style={{ height: '24px', borderRadius: '2px', background: v.scFoilCss }} />
              <div
                style={{
                  height: '24px',
                  borderRadius: '2px',
                  background: '#F4F6F8',
                  display: 'grid',
                  placeItems: 'center',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: '800',
                  fontSize: '15px',
                  color: '#E0213A',
                }}
              >
                7
              </div>
              <div style={{ height: '24px', borderRadius: '2px', background: v.scFoilCss }} />
              <div style={{ position: 'relative', height: '24px', borderRadius: '2px', background: '#F4F6F8', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: '0 0 0 45%', background: v.scFoilCss }} />
                <div
                  style={{
                    position: 'absolute',
                    left: '4px',
                    top: '2px',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: '800',
                    fontSize: '15px',
                    color: '#E0213A',
                  }}
                >
                  7
                </div>
              </div>
              <div style={{ height: '24px', borderRadius: '2px', background: v.scFoilCss }} />
            </div>
            <div
              style={{
                height: '9px',
                opacity: '.75',
                background: `repeating-linear-gradient(90deg, ${v.T.text} 0 1px, transparent 1px 3px, ${v.T.text} 3px 5px, transparent 5px 6px)`,
              }}
            />
          </div>
        </div>
      </div>
      <div style={{ fontFamily: 'Bungee, sans-serif', fontSize: '20px', color: v.T.text }}>Scratcher</div>
      <div style={{ fontSize: '13px', color: v.T.muted, textAlign: 'center' }}>Scratch ticket · 6 spots</div>
      <div style={{ fontSize: '13px', color: v.T.muted, textAlign: 'center' }}>Scratch the foil, match 3 to win</div>
      <button
        onClick={v.pickScratch}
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
        Play <span className="m-pick-name">scratcher</span>
      </button>
    </div>
  );
}
