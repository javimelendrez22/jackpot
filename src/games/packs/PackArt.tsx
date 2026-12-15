// The wrapper, a card's face and a card's back. All of it is drawn from the card set's data.
import type { V } from '../../app/viewTypes';

const bungee = 'Bungee, sans-serif';

/** The sealed pack. `rip` plays the top tearing off and the wrapper dropping away. */
export function Pack({ v, width, rip }: { v: V; width: number; rip?: boolean }) {
  const T = v.T;
  const { foil, ink, sub } = v.pkLook;
  const u = width / 180;
  const crimp = (edge: 'top' | 'bottom') => ({
    height: 20 * u + 'px',
    background: `repeating-linear-gradient(90deg, rgba(255,255,255,.28) 0 ${2 * u}px, rgba(0,0,0,.18) ${2 * u}px ${5 * u}px), ${foil}`,
    clipPath:
      edge === 'top'
        ? 'polygon(0 25%, 5% 0, 10% 25%, 15% 0, 20% 25%, 25% 0, 30% 25%, 35% 0, 40% 25%, 45% 0, 50% 25%, 55% 0, 60% 25%, 65% 0, 70% 25%, 75% 0, 80% 25%, 85% 0, 90% 25%, 95% 0, 100% 25%, 100% 100%, 0 100%)'
        : 'polygon(0 0, 100% 0, 100% 75%, 95% 100%, 90% 75%, 85% 100%, 80% 75%, 75% 100%, 70% 75%, 65% 100%, 60% 75%, 55% 100%, 50% 75%, 45% 100%, 40% 75%, 35% 100%, 30% 75%, 25% 100%, 20% 75%, 15% 100%, 10% 75%, 5% 100%, 0 75%)',
  });
  return (
    <div style={{ width: width + 'px', position: 'relative' }}>
      <div className={rip ? 'pktop pkrip' : 'pktop'} style={crimp('top')} />
      <div className={rip ? 'pkwrap pkrip' : 'pkwrap'}>
        <div
          style={{
            position: 'relative',
            height: 212 * u + 'px',
            background: foil,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10 * u + 'px',
            overflow: 'hidden',
            textAlign: 'center',
          }}
        >
          <div style={{ fontFamily: bungee, fontSize: 25 * u + 'px', lineHeight: '1', color: ink, textShadow: '0 2px 0 rgba(0,0,0,.45)' }}>
            {v.pkSet.packName}
          </div>
          <div
            style={{
              padding: 9 * u + 'px',
              borderRadius: '99px',
              background: T.topper,
              border: `${3 * u}px solid ${sub}`,
              display: 'flex',
            }}
          >
            <v.pkSet.Emblem size={78 * u} />
          </div>
          <div
            style={{
              padding: `${5 * u}px ${10 * u}px`,
              borderRadius: 6 * u + 'px',
              background: T.topper,
              color: '#FFFFFF',
              fontWeight: '700',
              fontSize: 13 * u + 'px',
              lineHeight: '1.1',
              whiteSpace: 'nowrap',
            }}
          >
            {v.pkSet.packKind}
          </div>
          <div className="pksheen" />
        </div>
        <div style={crimp('bottom')} />
      </div>
    </div>
  );
}

export function CardBack({ v, width }: { v: V; width: number }) {
  const T = v.T;
  return (
    <div
      style={{
        width: width + 'px',
        height: width * 1.4 + 'px',
        boxSizing: 'border-box',
        padding: width * 0.045 + 'px',
        borderRadius: width * 0.06 + 'px',
        background: T.text,
        boxShadow: '0 2px 6px rgba(0,0,0,.45)',
      }}
    >
      <div
        style={{
          height: '100%',
          borderRadius: width * 0.03 + 'px',
          background: v.pkLook.foil,
          display: 'grid',
          placeItems: 'center',
        }}
      >
        <div style={{ padding: width * 0.05 + 'px', borderRadius: '99px', background: T.topper }}>
          <v.pkSet.Emblem size={width * 0.42} />
        </div>
      </div>
    </div>
  );
}

/** A card face up. `mini` leaves off the lettering, which is too small to read in the tray. */
export function CardFace({ v, c, width, mini }: { v: V; c: any; width: number; mini?: boolean }) {
  const T = v.T;
  return (
    <div
      style={{
        position: 'relative',
        width: width + 'px',
        height: width * 1.4 + 'px',
        boxSizing: 'border-box',
        padding: width * 0.045 + 'px',
        borderRadius: width * 0.06 + 'px',
        background: c.frame,
        boxShadow: '0 2px 6px rgba(0,0,0,.45)',
        overflow: 'hidden',
      }}
    >
      <svg
        aria-hidden="true"
        viewBox={mini ? '0 0 124 178' : '0 0 180 259'}
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid slice"
        style={{ display: 'block', borderRadius: width * 0.03 + 'px', background: T.panel }}
      >
        <g
          transform={(mini ? 'translate(-28 3)' : '') + (c.misprint ? ' rotate(-7 90 86) translate(9 -5)' : '')}
          style={c.misprint ? { filter: 'grayscale(1) contrast(.8)' } : undefined}
        >
          <v.pkSet.Art card={c.def} xmas={v.isXmas} />
        </g>
        {c.misprint ? (
          <g transform={mini ? 'translate(-28 10) rotate(-14 90 86)' : 'rotate(-14 90 86)'}>
            <rect x="-20" y="84" width="220" height="32" fill={T.hot} />
            <text x="90" y="108" textAnchor="middle" fontFamily={bungee} fontSize={mini ? 19 : 24} fill={T.topper}>
              {c.label.toUpperCase()}
            </text>
          </g>
        ) : null}
        {mini ? null : (
          <>
            <rect y="172" width="180" height="87" fill={T.panel} />
            <rect y="172" width="180" height="4" fill={c.color} />
            <text x="90" y="197" textAnchor="middle" fontFamily={bungee} fontSize="14.5" fill={T.text}>
              {c.def.name}
            </text>
            <text x="90" y="212" textAnchor="middle" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fill={T.muted}>
              {c.def.sub}
            </text>
            <rect x="8" y="222" width="164" height="29" rx="6" fill={T.topper} />
            <text x="16" y="241" fontFamily="Inter, system-ui, sans-serif" fontWeight="800" fontSize="12.5" fill={c.color}>
              {c.label}
            </text>
            <text
              x="164"
              y="241.5"
              textAnchor="end"
              fontFamily="'JetBrains Mono', monospace"
              fontWeight="800"
              fontSize="14"
              fill={c.cash === '$0' ? T.muted : T.cash}
            >
              {c.cash}
            </text>
          </>
        )}
      </svg>
      {c.level >= 2 && !mini ? <div className={c.level >= 4 ? 'pkholo max' : 'pkholo'} /> : null}
    </div>
  );
}
