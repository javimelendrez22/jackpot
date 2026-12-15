import type { V } from '../../app/viewTypes';
import { BoxArt } from './BoxArt';

export function BlindBoxPickerCard({ v }: { v: V }) {
  const T = v.T;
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
        background: T.sunk,
        border: `2px solid ${T.line}`,
      }}
    >
      <div
        className="m-pick-art"
        style={{ height: '160px', display: 'flex', alignItems: 'center', filter: `drop-shadow(0 0 14px ${T.purpleGlow})` }}
      >
        <div>
          <BoxArt v={v} width={128} />
        </div>
      </div>
      <div style={{ fontFamily: 'Bungee, sans-serif', fontSize: '20px', color: T.text }}>Blind box</div>
      <div style={{ fontSize: '13px', color: T.muted, textAlign: 'center' }}>Bears in costumes</div>
      <div style={{ fontSize: '13px', color: T.muted, textAlign: 'center' }}>Rarer bear, bigger cash</div>
      <button
        onClick={v.pickBlindBox}
        style={{
          minHeight: '48px',
          padding: '0 16px',
          borderRadius: '12px',
          border: '0',
          background: T.acc,
          color: T.onAcc,
          fontFamily: 'Bungee, sans-serif',
          fontSize: '14px',
          whiteSpace: 'nowrap',
        }}
      >
        Play <span className="m-pick-name">blind box</span>
      </button>
    </div>
  );
}
