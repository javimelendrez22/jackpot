// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import './pulltab.css';
import type { V } from '../../app/viewTypes';

export function PullTabPickerCard({ v }: { v: V }) {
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
        <div aria-hidden="true" style={{ width: '96px', transform: 'rotate(4deg)', filter: `drop-shadow(0 0 14px ${v.T.neonGlow})` }}>
          <div
            className="pttix mini"
            style={{
              background: v.ptCard,
              padding: '20px 7px 8px',
              borderRadius: '5px',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
            }}
          >
            <div
              style={{
                height: '20px',
                borderRadius: '3px',
                background: '#F4F6F8',
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                placeItems: 'center',
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: '800',
                fontSize: '14px',
                color: '#E0213A',
                boxShadow: `inset 0 0 0 2px ${v.T.acc}`,
              }}
            >
              <span>7</span>
              <span>7</span>
              <span>7</span>
            </div>
            <div style={{ position: 'relative', height: '20px', borderRadius: '3px', background: '#F4F6F8', overflow: 'hidden' }}>
              <div
                style={{
                  position: 'absolute',
                  left: '5px',
                  top: '2px',
                  fontFamily: 'Bungee, sans-serif',
                  fontSize: '9px',
                  color: '#12181F',
                }}
              >
                BAR
              </div>
              <div
                style={{
                  position: 'absolute',
                  top: '0',
                  bottom: '0',
                  left: '52%',
                  right: '-6px',
                  borderRadius: '3px',
                  background: '#1F5FD6',
                  transform: 'rotate(6deg)',
                  boxShadow: '-4px 0 6px rgba(0,0,0,.4)',
                }}
              />
            </div>
            <div style={{ height: '20px', borderRadius: '3px', background: '#7A2FD0', borderLeft: '5px solid rgba(0,0,0,.25)' }} />
            <div style={{ height: '20px', borderRadius: '3px', background: '#0E8A3A', borderLeft: '5px solid rgba(0,0,0,.25)' }} />
            <div style={{ height: '20px', borderRadius: '3px', background: '#B4560A', borderLeft: '5px solid rgba(0,0,0,.25)' }} />
          </div>
        </div>
      </div>
      <div style={{ fontFamily: 'Bungee, sans-serif', fontSize: '20px', color: v.T.text }}>Pull-Tabs</div>
      <div style={{ fontSize: '13px', color: v.T.muted, textAlign: 'center' }}>Paper ticket · 5 windows</div>
      <div style={{ fontSize: '13px', color: v.T.muted, textAlign: 'center' }}>Rip the tabs, 3 alike in a window wins</div>
      <button
        onClick={v.pickPull}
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
        Play <span className="m-pick-name">pull-tabs</span>
      </button>
    </div>
  );
}
