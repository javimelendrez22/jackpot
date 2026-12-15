// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import type { V } from '../../app/viewTypes';

export function FreshStartPanel({ v }: { v: V }) {
  return (
    <section
      aria-labelledby="resetTitle"
      style={{
        background: v.T.panel,
        border: `1px solid ${v.T.line}`,
        borderRadius: '16px',
        padding: '16px 20px',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px 24px',
      }}
    >
      <div style={{ flex: '1 1 320px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <h2 id="resetTitle" style={{ margin: '0', fontFamily: 'Bungee, sans-serif', fontSize: '18px', color: v.T.hot }}>
          Fresh start
        </h2>
        <p style={{ margin: '0', fontSize: '13px', color: v.T.muted }}>
          Wipe every all-time stat back to zero. Your tasks, rewards and theme stay. You’ll be asked twice.
        </p>
      </div>
      <button
        id="rsOpen"
        onClick={v.resetOpen}
        style={{
          flex: 'none',
          minHeight: '44px',
          padding: '0 16px',
          borderRadius: '10px',
          border: `1px solid ${v.T.hot}`,
          background: 'transparent',
          color: v.T.hot,
          fontWeight: '700',
          fontSize: '14px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" />
        </svg>
        Reset all-time stats
      </button>
    </section>
  );
}
