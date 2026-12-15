// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import './pachislot.css';
import type { V } from '../../app/viewTypes';

export function PachislotPickerCard({ v }: { v: V }) {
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
            background: '#2E3478',
            border: '3px solid #C9D3DC',
            borderRadius: '14px',
            padding: '6px',
            boxShadow: `0 0 16px ${v.T.neonGlow}`,
            display: 'flex',
            flexDirection: 'column',
            gap: '5px',
          }}
        >
          <div
            style={{
              height: '34px',
              borderRadius: '5px',
              background: '#B3125A',
              display: 'grid',
              placeItems: 'center',
              fontFamily: "'Dela Gothic One', sans-serif",
              fontSize: '13px',
              color: '#FFD452',
            }}
            lang="ja"
          >
            大当り
          </div>
          <div
            style={{
              alignSelf: 'center',
              padding: '1px 8px',
              borderRadius: '99px',
              background: '#FF2D6B',
              fontFamily: "'Dela Gothic One', sans-serif",
              fontSize: '8px',
              color: '#FFFFFF',
            }}
            lang="ja"
          >
            チャンス
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '3px',
              background: '#05080B',
              padding: '3px',
              borderRadius: '4px',
            }}
          >
            <div
              style={{
                height: '30px',
                background: '#FFFFFF',
                display: 'grid',
                placeItems: 'center',
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: '800',
                fontSize: '16px',
                color: '#E0213A',
              }}
            >
              7
            </div>
            <div
              style={{
                height: '30px',
                background: '#FFFFFF',
                display: 'grid',
                placeItems: 'center',
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: '800',
                fontSize: '16px',
                color: '#E0213A',
              }}
            >
              7
            </div>
            <div
              style={{
                height: '30px',
                background: '#FFFFFF',
                display: 'grid',
                placeItems: 'center',
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: '800',
                fontSize: '16px',
                color: '#E0213A',
              }}
            >
              7
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '2px 2px 0' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#FF2D55' }} />
            <div style={{ width: '14px', height: '14px', borderRadius: '50%', background: '#1E6FE0', border: '2px solid #C9D3DC' }} />
            <div style={{ width: '14px', height: '14px', borderRadius: '50%', background: '#1E6FE0', border: '2px solid #C9D3DC' }} />
            <div style={{ width: '14px', height: '14px', borderRadius: '50%', background: '#1E6FE0', border: '2px solid #C9D3DC' }} />
          </div>
        </div>
      </div>
      <div style={{ fontFamily: 'Bungee, sans-serif', fontSize: '20px', color: v.T.text }}>
        Pachislot{' '}
        <span lang="ja" className="jp" style={{ fontSize: '15px', color: v.T.accText }}>
          パチスロ
        </span>
      </div>
      <div style={{ fontSize: '13px', color: v.T.muted, textAlign: 'center' }}>Japanese slot · 3 reels, 5 lines</div>
      <div style={{ fontSize: '13px', color: v.T.muted, textAlign: 'center' }}>Pull the lever, then stop each reel yourself</div>
      <button
        onClick={v.pickSlot}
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
        Play <span className="m-pick-name">pachislot</span>
      </button>
    </div>
  );
}
