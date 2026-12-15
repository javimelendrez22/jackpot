// The card pack machine: the pack to rip open, the deck to flip through, the tray of flipped cards, and the result.
import type { CSSProperties } from 'react';
import './packs.css';
import type { V } from '../../app/viewTypes';
import { PK_N } from './build';
import { CardBack, CardFace, Pack } from './PackArt';

const mono = "'JetBrains Mono', monospace";
const bungee = 'Bungee, sans-serif';
const CARD_W = 186;
/** The name and the tray wait for the card to turn over, so they don't give it away. */
const turnDelay = (c: any) => (c.level >= 3 ? '0.75s' : '0.35s');

/** What bursts out behind the current card. A rarer card gets more of it. */
function Burst({ v }: { v: V }) {
  const c = v.pkCur;
  if (!c || !c.level) return null;
  const cols: string[] = c.level >= 4 ? v.T.bulbs : [c.color];
  const n = c.level >= 4 ? 20 : 12;
  const wedge = 360 / n;
  const rays = Array.from({ length: n }, (_, i) => {
    const a = i * wedge;
    return `${cols[i % cols.length]} ${a}deg ${a + wedge / 2}deg, transparent ${a + wedge / 2}deg ${a + wedge}deg`;
  });
  return (
    <>
      {c.level >= 2 ? (
        <div className="pkrays" style={{ background: `conic-gradient(${rays.join(', ')})`, opacity: [0, 0, 0.35, 0.6, 0.85][c.level] }} />
      ) : null}
      {Array.from({ length: c.level }, (_, i) => (
        <div
          key={i}
          className="pkring"
          style={{ border: `${3 + c.level}px solid ${cols[i % cols.length]}`, animationDelay: 0.35 + i * 0.16 + 's' }}
        />
      ))}
    </>
  );
}

function Deck({ v }: { v: V }) {
  const left = PK_N - v.pkShown;
  const c = v.pkCur;
  return (
    <div style={{ position: 'relative', width: CARD_W + 'px', height: CARD_W * 1.4 + 'px', perspective: '900px' }}>
      {/* The cards still face down, fanned out a little so you can count them. */}
      {Array.from({ length: left }, (_, i) => {
        const top = i === left - 1;
        const k = c ? left - i : left - 1 - i;
        return (
          <div key={i} style={{ position: 'absolute', inset: '0', transform: `translate(${k * 7}px, ${-k * 3}px) rotate(${k * 1.2}deg)` }}>
            <div className={top && v.pkCharge ? 'pkcharge' : ''}>
              <CardBack v={v} width={CARD_W} />
            </div>
          </div>
        );
      })}
      {c && !v.pkCharge ? (
        <div
          key={v.pkShown}
          className={c.level >= 3 ? 'pkcard slow' : 'pkcard'}
          style={{ '--pk-pop': 1 + c.level * 0.05 } as CSSProperties}
        >
          <div className="pkside">
            <CardFace v={v} c={c} width={CARD_W} />
          </div>
          <div className="pkside back">
            <CardBack v={v} width={CARD_W} />
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Stage({ v }: { v: V }) {
  const T = v.T;
  const inner = (
    <>
      {v.pkWrapped ? null : <Burst key={v.pkShown} v={v} />}
      {v.pkWrapped ? (
        <span style={{ position: 'relative', display: 'grid', placeItems: 'center' }}>
          {v.pkRipping ? (
            <span style={{ position: 'absolute', top: '4px' }}>
              <CardBack v={v} width={168} />
            </span>
          ) : null}
          <span className={v.pkRipping ? '' : 'pkidle'}>
            <Pack v={v} width={180} rip={v.pkRipping} />
          </span>
        </span>
      ) : (
        <Deck v={v} />
      )}
    </>
  );
  const style: CSSProperties = {
    position: 'relative',
    width: '100%',
    height: '312px',
    padding: '0',
    display: 'grid',
    placeItems: 'center',
    borderRadius: '12px',
    background: T.topper,
    border: `2px solid ${T.line2}`,
    boxSizing: 'border-box',
    overflow: 'hidden',
    color: T.text,
  };
  // Stays the same button while the cards are flipped, so keyboard focus isn't lost between them.
  return v.pkPlaying ? (
    <button onClick={v.pkTap} aria-label={v.pkAction} style={style}>
      {inner}
    </button>
  ) : (
    <div style={style}>{inner}</div>
  );
}

function Tray({ v }: { v: V }) {
  const T = v.T;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${PK_N}, minmax(0, 1fr))`, gap: '6px' }}>
      {v.pkCards.map((c: any, i: number) => (
        <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', minWidth: '0' }}>
          {c.up ? (
            <div
              className="pkslot"
              style={{
                animationDelay: turnDelay(c),
                borderRadius: '5px',
                boxShadow: c.win ? `0 0 0 3px ${T.trim}, 0 0 18px ${T.accGlow2}` : c.near ? `0 0 0 3px ${T.hot}` : 'none',
              }}
            >
              <CardFace v={v} c={c} width={52} mini />
            </div>
          ) : (
            <div
              style={{
                width: '52px',
                height: '72.8px',
                boxSizing: 'border-box',
                borderRadius: '5px',
                border: `2px dashed ${T.line2}`,
                background: T.topper,
              }}
            />
          )}
          <span
            key={c.up ? 'up' : 'down'}
            className={c.up ? 'pkname' : ''}
            style={{
              animationDelay: c.up ? turnDelay(c) : undefined,
              fontSize: '11px',
              lineHeight: '1.1',
              fontWeight: '700',
              color: c.up ? c.color : T.muted,
              whiteSpace: 'nowrap',
            }}
          >
            {c.up ? c.label : i + 1}
          </span>
        </div>
      ))}
    </div>
  );
}

function PayTable({ v }: { v: V }) {
  const T = v.T;
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '7px',
        padding: '12px 14px',
        borderRadius: '10px',
        background: 'rgba(0,0,0,.3)',
      }}
    >
      {v.pkPay.map((p: any) => (
        <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: T.text }}>
          <span style={{ width: '14px', height: '19px', borderRadius: '3px', background: p.frame }} />
          <span style={{ flex: '1', minWidth: '0' }}>{p.name}</span>
          <span style={{ fontFamily: mono, fontWeight: '800', color: T.cash }}>{p.cash}</span>
          <span style={{ width: '34px', textAlign: 'right', fontFamily: mono }}>
            <span className="sr">chance </span>
            {p.odds}
          </span>
        </div>
      ))}
      <div style={{ fontSize: '12px', color: T.text }}>{v.pkPayNote} Your best card pays.</div>
    </div>
  );
}

function Result({ v }: { v: V }) {
  const T = v.T;
  return (
    <>
      <div
        className="pop"
        aria-live="polite"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
          textAlign: 'center',
          padding: '12px',
          borderRadius: '12px',
          background: 'rgba(0,0,0,.34)',
        }}
      >
        <div style={{ fontFamily: bungee, fontSize: v.resSize, lineHeight: '1.05', color: v.resColor }}>{v.resLabel}</div>
        <div style={{ fontSize: '14px', fontWeight: '600', color: T.text }}>{v.resLine}</div>
        <div style={{ fontFamily: mono, fontSize: '24px', fontWeight: '800' }}>
          <span style={{ color: T.xp }}>{v.resXp}</span> <span style={{ color: T.cash }}>{v.resCash}</span>
        </div>
        {v.resHasGem ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '15px', fontWeight: '700', color: T.text }}>
            <span
              style={{ width: '13px', height: '13px', borderRadius: '99px', background: v.resGemColor, border: `1.5px solid ${T.text}` }}
            />
            +1 {v.resGemName}
          </div>
        ) : null}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px' }}>
          {v.resBadges.map((k: any, i: number) => (
            <span
              key={i}
              style={{ fontFamily: bungee, fontSize: '12px', color: T.bg, background: k.color, borderRadius: '8px', padding: '4px 10px' }}
            >
              {k.text}
            </span>
          ))}
        </div>
        <div style={{ fontSize: '12px', color: T.text }}>{v.resDetail}</div>
      </div>
      <div className="m-dock" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
        <button
          onClick={v.collect}
          className="readyg"
          style={{
            minHeight: '56px',
            padding: '0 30px',
            borderRadius: '99px',
            border: `3px solid ${T.trim}`,
            background: T.btn,
            color: T.onAcc,
            fontFamily: bungee,
            fontSize: '18px',
          }}
        >
          {v.collectLabel}
        </button>
        <button
          onClick={v.freeAgain}
          style={{
            display: v.fpAgainDisp,
            minHeight: '48px',
            padding: '0 20px',
            borderRadius: '99px',
            border: `2px solid ${v.chipCol}`,
            background: 'rgba(0,0,0,.35)',
            color: v.chipCol,
            fontFamily: bungee,
            fontSize: '14px',
          }}
        >
          {v.fpAgainLabel}
        </button>
      </div>
    </>
  );
}

export function CardPack({ v }: { v: V }) {
  if (!v.isPacks) return null;
  const T = v.T;
  return (
    <div
      className={v.machineCls}
      style={{
        width: '440px',
        maxWidth: 'calc(100vw - 24px)',
        boxSizing: 'border-box',
        padding: '18px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        borderRadius: '20px',
        border: `2px solid ${T.trim}`,
        background: T.cab,
        boxShadow: `0 0 26px ${T.accGlow}, 0 30px 60px rgba(0,0,0,.6)`,
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: '800',
            fontStyle: 'italic',
            fontSize: '24px',
            letterSpacing: '-1px',
            lineHeight: '1',
            color: '#FFFFFF',
            textShadow: `0 0 14px ${T.accGlow2}`,
          }}
        >
          Jackpot
        </div>
        <h2 style={{ margin: '6px 0 0', fontFamily: bungee, fontWeight: '400', fontSize: '28px', lineHeight: '1', color: T.trim }}>
          Card pack
        </h2>
      </div>
      <Stage v={v} />
      {v.pkPlaying ? (
        <div
          aria-live="polite"
          style={{ minHeight: '20px', textAlign: 'center', fontFamily: bungee, fontSize: '15px', lineHeight: '20px', color: T.text }}
        >
          <span
            key={v.pkHint}
            className={v.pkCur && !v.pkCharge ? 'pkname' : ''}
            style={{ animationDelay: v.pkCur && !v.pkCharge ? turnDelay(v.pkCur) : undefined }}
          >
            {v.pkHint}
          </span>
        </div>
      ) : null}
      <Tray v={v} />
      {v.pkPlaying ? (
        <>
          <PayTable v={v} />
          <div className="m-dock" style={{ display: 'flex', justifyContent: 'center' }}>
            <button
              onClick={v.pkAll}
              disabled={v.pkAllUp}
              style={{
                minHeight: '48px',
                padding: '0 22px',
                borderRadius: '12px',
                border: `2px solid ${T.trim}`,
                background: 'rgba(0,0,0,.25)',
                color: T.text,
                fontFamily: bungee,
                fontSize: '14px',
                opacity: v.pkAllUp ? 0.5 : 1,
              }}
            >
              Reveal all
            </button>
          </div>
        </>
      ) : null}
      {v.rollDone ? <Result v={v} /> : null}
    </div>
  );
}
