// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import { Fragment } from 'react';
import type { V } from '../../app/viewTypes';

export function Toasts({ v }: { v: V }) {
  return (
    <div
      className={v.showMachine ? 'm-toasts m-toasts-top' : 'm-toasts'}
      role="status"
      aria-live="polite"
      style={{
        position: 'fixed',
        left: '50%',
        bottom: '20px',
        zIndex: '70',
        width: '340px',
        marginLeft: '-170px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        pointerEvents: 'none',
      }}
    >
      {(v.toasts || []).map((o: any, $index: number) => (
        <Fragment key={$index}>
          <div
            className="pop"
            style={{
              background: v.T.text,
              color: v.T.bg,
              padding: '12px 16px',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: '700',
              textAlign: 'center',
              boxShadow: `0 0 0 3px ${o.color}, 0 12px 40px rgba(0,0,0,.5)`,
            }}
          >
            {o.text}
          </div>
        </Fragment>
      ))}
    </div>
  );
}
