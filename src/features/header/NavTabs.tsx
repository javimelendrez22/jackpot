// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import type { V } from '../../app/viewTypes';

export function NavTabs({ v }: { v: V }) {
  return (
    <nav className="m-tabs" aria-label="Pages" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
      <button
        onClick={v.goTasks}
        aria-current={v.tasksCur}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          minHeight: '48px',
          padding: '0 18px',
          borderRadius: '12px',
          border: `1px solid ${v.tabTasks.bd}`,
          background: v.tabTasks.bg,
          color: v.tabTasks.fg,
          fontFamily: 'Bungee, sans-serif',
          fontSize: '15px',
        }}
      >
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 6h11M9 12h11M9 18h11M3.5 6l1.5 1.5L7 5M3.5 12l1.5 1.5L7 11M3.5 18l1.5 1.5L7 17" />
        </svg>
        <span>Tasks</span>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '12px',
            fontWeight: '800',
            padding: '2px 8px',
            borderRadius: '99px',
            background: v.tabTasks.chipBg,
            color: v.tabTasks.chipFg,
          }}
        >
          {v.openCount}
        </span>
      </button>
      <button
        onClick={v.goRewards}
        aria-current={v.rewCur}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          minHeight: '48px',
          padding: '0 18px',
          borderRadius: '12px',
          border: `1px solid ${v.tabRew.bd}`,
          background: v.tabRew.bg,
          color: v.tabRew.fg,
          fontFamily: 'Bungee, sans-serif',
          fontSize: '15px',
        }}
      >
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 10h18v4H3zM5 14h14v7H5zM12 10v11M12 10c-2-4-6-4-6-1s6 1 6 1M12 10c2-4 6-4 6-1s-6 1-6 1" />
        </svg>
        <span>Rewards</span>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '12px',
            fontWeight: '800',
            padding: '2px 8px',
            borderRadius: '99px',
            background: v.tabRew.chipBg,
            color: v.tabRew.chipFg,
          }}
        >
          {v.rewChip}
        </span>
      </button>
      <button
        onClick={v.goVault}
        aria-current={v.vaultCur}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          minHeight: '48px',
          padding: '0 18px',
          borderRadius: '12px',
          border: `1px solid ${v.tabVault.bd}`,
          background: v.tabVault.bg,
          color: v.tabVault.fg,
          fontFamily: 'Bungee, sans-serif',
          fontSize: '15px',
        }}
      >
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="4" width="18" height="15" rx="2" />
          <circle cx="12" cy="11.5" r="3.5" />
          <path d="M12 8v-1M12 16v-1M8.5 11.5h-1M16.5 11.5h-1M6 19v2M18 19v2" />
        </svg>
        <span>Vault</span>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '12px',
            fontWeight: '800',
            padding: '2px 8px',
            borderRadius: '99px',
            background: v.tabVault.chipBg,
            color: v.tabVault.chipFg,
          }}
        >
          {v.cash}
        </span>
      </button>
      <button
        onClick={v.startFree}
        aria-label={v.fpNavAria}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          minHeight: '48px',
          padding: '0 18px',
          borderRadius: '12px',
          border: `1px solid ${v.chipCol}`,
          background: v.T.panel,
          color: v.chipCol,
          fontFamily: 'Bungee, sans-serif',
          fontSize: '15px',
          boxShadow: `0 0 14px ${v.chipGlow}`,
        }}
      >
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10zM12 3v4M12 17v4M3 12h4M17 12h4" />
        </svg>
        <span>Free Play</span>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '12px',
            fontWeight: '800',
            padding: '2px 8px',
            borderRadius: '99px',
            background: v.T.sunk,
            color: v.chipCol,
          }}
        >
          {v.chipCount}
        </span>
      </button>
    </nav>
  );
}
