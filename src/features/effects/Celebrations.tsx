// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import { Fragment } from 'react';
import type { V } from '../../app/viewTypes';

export function Celebrations({ v }: { v: V }) {
  return (
    <div aria-hidden="true" style={{ position: 'fixed', inset: '0', zIndex: '60', pointerEvents: 'none', overflow: 'hidden' }}>
      {(v.confetti || []).map((c: any, $index: number) => (
        <Fragment key={$index}>
          <div
            style={{
              position: 'absolute',
              top: '-30px',
              left: `${c.left}%`,
              width: `${c.w}px`,
              height: `${c.h}px`,
              boxSizing: 'border-box',
              background: c.color,
              border: c.border,
              borderRadius: `${c.radius}px`,
              color: '#EFFFF4',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
              fontWeight: '800',
              display: 'grid',
              placeItems: 'center',
              animation: `fall ${c.dur}s ease-in ${c.delay}s forwards`,
            }}
          >
            {c.label}
          </div>
        </Fragment>
      ))}
      {(v.fireworks || []).map((f: any, $index: number) => (
        <Fragment key={$index}>
          <div style={{ position: 'absolute', left: `${f.x}%`, top: `${f.y}%`, width: '0', height: '0' }}>
            {(f.parts || []).map((q: any, $index: number) => (
              <Fragment key={$index}>
                <div style={{ position: 'absolute', left: '0', top: '0', width: '0', height: '0', transform: `rotate(${q.deg}deg)` }}>
                  <div
                    style={{
                      width: '7px',
                      height: '7px',
                      borderRadius: '99px',
                      background: q.color,
                      boxShadow: `0 0 12px ${q.color}`,
                      opacity: '0',
                      animation: `shoot 1.2s cubic-bezier(.1,.7,.3,1) ${q.delay}s forwards`,
                    }}
                  />
                </div>
              </Fragment>
            ))}
          </div>
        </Fragment>
      ))}
    </div>
  );
}
