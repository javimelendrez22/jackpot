// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import './video.css';
import type { V } from '../../app/viewTypes';

export function VideoPickerCard({ v }: { v: V }) {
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
        <div
          aria-hidden="true"
          style={{
            width: '100px',
            background: '#101820',
            border: `3px solid ${v.T.neon}`,
            borderRadius: '10px',
            padding: '6px',
            boxShadow: `0 0 18px ${v.T.neonGlow}`,
            display: 'flex',
            flexDirection: 'column',
            gap: '5px',
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '2px' }}>
            <div style={{ height: '9px', background: '#FF2D55' }} />
            <div style={{ height: '9px', background: '#18E34A' }} />
            <div style={{ height: '9px', background: '#4DA3FF' }} />
            <div style={{ height: '9px', background: '#B15CFF' }} />
          </div>
          <div
            style={{
              height: '24px',
              background: '#05080B',
              borderRadius: '4px',
              display: 'grid',
              placeItems: 'center',
              fontFamily: 'Poppins, sans-serif',
              fontStyle: 'italic',
              fontWeight: '800',
              fontSize: '12px',
              color: '#FFFFFF',
            }}
          >
            Jackpot
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
              gap: '2px',
              background: '#05080B',
              padding: '3px',
              borderRadius: '4px',
              boxShadow: `0 0 0 1px ${v.T.trim}`,
            }}
          >
            <div style={{ height: '10px', background: '#F1F4F7', borderRadius: '1px', display: 'grid', placeItems: 'center' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#E0213A' }} />
            </div>
            <div style={{ height: '10px', background: '#F1F4F7', borderRadius: '1px', display: 'grid', placeItems: 'center' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#7B4DFF' }} />
            </div>
            <div style={{ height: '10px', background: '#F1F4F7', borderRadius: '1px', display: 'grid', placeItems: 'center' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#F5B800' }} />
            </div>
            <div style={{ height: '10px', background: '#F1F4F7', borderRadius: '1px', display: 'grid', placeItems: 'center' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#1E9BE0' }} />
            </div>
            <div style={{ height: '10px', background: '#F1F4F7', borderRadius: '1px', display: 'grid', placeItems: 'center' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '1px', background: '#12181F' }} />
            </div>
            <div style={{ height: '10px', background: '#F1F4F7', borderRadius: '1px', display: 'grid', placeItems: 'center' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#1E9BE0' }} />
            </div>
            <div style={{ height: '10px', background: '#F1F4F7', borderRadius: '1px', display: 'grid', placeItems: 'center' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#E0213A' }} />
            </div>
            <div style={{ height: '10px', background: '#F1F4F7', borderRadius: '1px', display: 'grid', placeItems: 'center' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '1px', background: '#12181F' }} />
            </div>
            <div style={{ height: '10px', background: '#F1F4F7', borderRadius: '1px', display: 'grid', placeItems: 'center' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#7B4DFF' }} />
            </div>
            <div style={{ height: '10px', background: '#F1F4F7', borderRadius: '1px', display: 'grid', placeItems: 'center' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#F5B800' }} />
            </div>
            <div style={{ height: '10px', background: '#F1F4F7', borderRadius: '1px', display: 'grid', placeItems: 'center' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#F5B800' }} />
            </div>
            <div style={{ height: '10px', background: '#F1F4F7', borderRadius: '1px', display: 'grid', placeItems: 'center' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '1px', background: '#12181F' }} />
            </div>
            <div style={{ height: '10px', background: '#F1F4F7', borderRadius: '1px', display: 'grid', placeItems: 'center' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#7B4DFF' }} />
            </div>
            <div style={{ height: '10px', background: '#F1F4F7', borderRadius: '1px', display: 'grid', placeItems: 'center' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#E0213A' }} />
            </div>
            <div style={{ height: '10px', background: '#F1F4F7', borderRadius: '1px', display: 'grid', placeItems: 'center' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#1E9BE0' }} />
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '3px 4px' }}>
            <div
              style={{
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                border: '1px solid #9AA6B2',
                background: 'radial-gradient(circle, #05080B 0.8px, transparent 1px) 0 0 / 3px 3px, #1A2733',
              }}
            />
            <div
              style={{
                width: '22px',
                height: '22px',
                borderRadius: '50%',
                background: v.T.btn,
                border: `2px solid ${v.T.trim}`,
                boxSizing: 'border-box',
              }}
            />
            <div
              style={{
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                border: '1px solid #9AA6B2',
                background: 'radial-gradient(circle, #05080B 0.8px, transparent 1px) 0 0 / 3px 3px, #1A2733',
              }}
            />
          </div>
        </div>
      </div>
      <div style={{ fontFamily: 'Bungee, sans-serif', fontSize: '20px', color: v.T.text }}>Video slot</div>
      <div style={{ fontSize: '13px', color: v.T.muted, textAlign: 'center' }}>5 reels · 3 rows · 5 paylines</div>
      <div style={{ fontSize: '13px', color: v.T.muted, textAlign: 'center' }}>Press SPIN to play</div>
      <button
        onClick={v.pickVideo}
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
        Play <span className="m-pick-name">video</span>
      </button>
    </div>
  );
}
