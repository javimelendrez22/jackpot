// Loot box drawings, shared by the machine and the picker card.
import type { V } from '../../app/viewTypes';

export function LootGem({ color, xmas, size }: { color: string; xmas: boolean; size: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" style={{ display: 'block', flex: 'none' }}>
      {xmas ? (
        <>
          <circle cx="12" cy="14" r="8" fill={color} />
          <circle cx="9" cy="11" r="2" fill="#FFFFFF" fillOpacity="0.55" />
          <rect x="9.5" y="3.5" width="5" height="3.5" rx="1" fill="#FFD452" />
        </>
      ) : (
        <>
          <path d="M6 3h12l4 6-10 12L2 9z" fill={color} />
          <path d="M6 3h12l-3 6H9z" fill="#FFFFFF" fillOpacity="0.5" />
          <path d="M2 9l10 12L9 9z" fill="#000000" fillOpacity="0.22" />
        </>
      )}
    </svg>
  );
}

/** What an empty card shows: an open, bare box, or a lump of coal at Christmas. */
export function LootEmpty({ v, size }: { v: V; size: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" style={{ display: 'block', flex: 'none' }}>
      {v.isXmas ? (
        <>
          <path d="M4 16l2-7 6-4 7 3 2 7-4 5H8z" fill="#2B3331" />
          <path d="M6 9l6-4 7 3-6 4z" fill="#56625E" />
          <path d="M4 16l2-7 7 3-2 8H8z" fill="#3C4643" />
        </>
      ) : (
        <path d="M4 10h16v9H4zM4 10L2 6h7l3 4 3-4h7l-2 4" fill="none" stroke={v.T.dim} strokeWidth="1.6" strokeLinejoin="round" />
      )}
    </svg>
  );
}

/** The box itself. Each hit (0 to 2) opens more cracks and lets more light out. */
export function LootCrate({ v, hits, width }: { v: V; hits: number; width: number }) {
  const T = v.T;
  if (v.isXmas)
    return (
      <svg aria-hidden="true" width={width} viewBox="0 0 200 176" style={{ display: 'block' }}>
        <rect x="26" y="70" width="148" height="98" rx="8" fill="#1F7A46" />
        <rect x="26" y="70" width="148" height="18" fill="#12492A" />
        <rect x="88" y="70" width="24" height="98" fill="#FFD452" />
        <g
          style={{
            transform: `translateY(${-hits * 6}px) rotate(${-hits * 2}deg)`,
            transformOrigin: '30px 80px',
            transition: 'transform .2s',
          }}
        >
          <rect x="16" y="46" width="168" height="32" rx="7" fill="#2E9B5B" />
          <rect x="88" y="46" width="24" height="32" fill="#FFE28A" />
          <path d="M100 46C84 8 44 12 54 34c5 11 28 12 46 12zM100 46c16-38 56-34 46-12-5 11-28 12-46 12z" fill="#FFD452" />
          <path d="M96 42C86 24 64 22 66 31c2 7 16 10 30 11zM104 42c10-18 32-20 30-11-2 7-16 10-30 11z" fill="#B98A12" />
          <circle cx="100" cy="43" r="9" fill="#FFE28A" />
        </g>
      </svg>
    );
  return (
    <svg aria-hidden="true" width={width} viewBox="0 0 200 176" style={{ display: 'block' }}>
      <rect x="22" y="76" width="156" height="92" rx="8" fill="#24384B" />
      <rect x="22" y="136" width="156" height="32" rx="8" fill="#15212D" />
      <rect x="28" y="66" width="144" height="16" fill={T.acc} fillOpacity={0.15 + hits * 0.4} />
      <path d="M40 76v92M160 76v92" stroke="#3D566B" strokeWidth="14" />
      <path d="M40 92v60M160 92v60" stroke={T.acc} strokeWidth="3" strokeLinecap="round" />
      <g style={{ transform: `translateY(${-hits * 5}px)`, transition: 'transform .2s' }}>
        <path d="M34 22h132l16 22v30H18V44z" fill="#2F4A61" />
        <path d="M34 22h132l16 22H18z" fill="#466780" />
        <path d="M18 72h164" stroke={T.acc} strokeWidth="4" />
      </g>
      <rect x="76" y="62" width="48" height="54" rx="9" fill="#0A121A" stroke={T.acc} strokeWidth="3" />
      <circle cx="100" cy="84" r="7" fill={T.acc} />
      <path d="M97 86h6l3 17h-12z" fill={T.acc} />
      {hits > 0 ? <path d="M80 66l14 12-9 8 13 13" fill="none" stroke="#FFFFFF" strokeWidth="2.5" /> : null}
      {hits > 1 ? (
        <path d="M121 68l-12 14 9 9-14 20M60 100l-14 12 10 12M142 98l12 14-8 14" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
      ) : null}
    </svg>
  );
}
