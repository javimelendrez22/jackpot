// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import type { V } from '../../app/viewTypes';

export function Flash({ v }: { v: V }) {
  return (
    <>
      {v.flash ? (
        <>
          <div
            aria-hidden="true"
            style={{
              position: 'fixed',
              inset: '0',
              zIndex: '61',
              background: v.T.flash,
              pointerEvents: 'none',
              animation: 'flash .7s ease-out forwards',
            }}
          />
        </>
      ) : null}
    </>
  );
}
