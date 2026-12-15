import './roulette.css';
import type { V } from '../../app/viewTypes';

export function RoulettePickerCard({ v }: { v: V }) {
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
            position: 'relative',
            width: '132px',
            height: '132px',
            borderRadius: '99px',
            background: v.rouletteMini,
            border: `5px solid ${v.T.trim}`,
            boxSizing: 'border-box',
            boxShadow: `0 0 20px ${v.T.accGlow}`,
          }}
        >
          <div style={{ position: 'absolute', inset: '17px', borderRadius: '99px', border: '1px solid rgba(255,255,255,.55)' }} />
          <div
            style={{
              position: 'absolute',
              inset: '31px',
              borderRadius: '99px',
              background: v.T.cab,
              border: `2px solid ${v.T.trim}`,
              display: 'grid',
              placeItems: 'center',
              fontFamily: 'Bungee, sans-serif',
              fontSize: '22px',
              color: v.T.text,
            }}
          >
            0
          </div>
          <div className="roulette-ball" style={{ width: '12px', height: '12px', margin: '0', left: '55px', top: '18px' }} />
        </div>
      </div>
      <div style={{ fontFamily: 'Bungee, sans-serif', fontSize: '20px', color: v.T.text }}>Roulette</div>
      <div style={{ fontSize: '13px', color: v.T.muted, textAlign: 'center' }}>One ball · 37 pockets</div>
      <div style={{ fontSize: '13px', color: v.T.muted, textAlign: 'center' }}>Land on one of your chips to win it</div>
      <button
        onClick={v.pickRoulette}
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
        Play <span className="m-pick-name">roulette</span>
      </button>
    </div>
  );
}
