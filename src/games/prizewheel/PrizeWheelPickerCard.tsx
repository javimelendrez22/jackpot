import './prizewheel.css';
import type { V } from '../../app/viewTypes';
import { WheelFace } from './WheelFace';

export function PrizeWheelPickerCard({ v }: { v: V }) {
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
          style={{ position: 'relative', width: '148px', height: '148px', filter: `drop-shadow(0 0 14px ${v.T.accGlow2})` }}
        >
          <div
            style={{
              position: 'absolute',
              inset: '0',
              borderRadius: '50%',
              background: v.T.cab,
              border: `2px solid ${v.T.trim}`,
              boxSizing: 'border-box',
            }}
          />
          <div style={{ position: 'absolute', inset: '0', transform: v.pwTransform }}>
            <WheelFace v={v} />
          </div>
          <div
            style={{
              position: 'absolute',
              inset: '54px',
              borderRadius: '50%',
              background: v.T.btn,
              border: `2px solid ${v.T.topper}`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '-5px',
              marginLeft: '-8px',
              borderLeft: '8px solid transparent',
              borderRight: '8px solid transparent',
              borderTop: `20px solid ${v.T.hot}`,
            }}
          />
        </div>
      </div>
      <div style={{ fontFamily: 'Bungee, sans-serif', fontSize: '20px', color: v.T.text, whiteSpace: 'nowrap' }}>Wheel Spin</div>
      <div style={{ fontSize: '13px', color: v.T.muted, textAlign: 'center' }}>Prize wheel · 16 segments</div>
      <div style={{ fontSize: '13px', color: v.T.muted, textAlign: 'center' }}>One spin, the pointer picks the prize</div>
      <button
        onClick={v.pickPrizeWheel}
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
        Play <span className="m-pick-name">wheel</span>
      </button>
    </div>
  );
}
