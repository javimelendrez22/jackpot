// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import type { V } from '../../app/viewTypes';

export function StreakBanner({ v }: { v: V }) {
  return (
    <div
      className="m-streak"
      style={{
        fontSize: '14px',
        padding: '10px 14px',
        borderRadius: '10px',
        background: v.streakBg,
        color: v.streakFg,
        border: `1px solid ${v.streakBd}`,
      }}
    >
      {v.streakMsg}
    </div>
  );
}
