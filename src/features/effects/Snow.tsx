// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import { Fragment } from 'react';
import type { V } from '../../app/viewTypes';

export function Snow({ v }: { v: V }) {
  return (
    <>
      {v.isXmas ? (
        <>
          <div aria-hidden="true" style={{ position: 'fixed', inset: '0', zIndex: '40', pointerEvents: 'none', overflow: 'hidden' }}>
            {(v.flakes || []).map((fl: any, $index: number) => (
              <Fragment key={$index}>
                <div
                  style={{
                    position: 'absolute',
                    top: '-12px',
                    left: `${fl.left}%`,
                    width: `${fl.size}px`,
                    height: `${fl.size}px`,
                    borderRadius: '50%',
                    background: '#FFFFFF',
                    opacity: fl.op,
                    animation: `snow ${fl.dur}s linear ${fl.delay}s infinite`,
                  }}
                />
              </Fragment>
            ))}
          </div>
        </>
      ) : null}
    </>
  );
}
