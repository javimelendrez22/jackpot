// The loot box machine: the box to break open, the sliding prize strip, and the result.
import type { CSSProperties } from 'react';
import './lootbox.css';
import type { V } from '../../app/viewTypes';
import { LB_STEP, LB_W } from './build';
import { LootCrate, LootEmpty, LootGem } from './LootArt';

const mono = "'JetBrains Mono', monospace";
const bungee = 'Bungee, sans-serif';

function Strip({ v }: { v: V }) {
  const T = v.T;
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'relative',
        height: '164px',
        borderRadius: '12px',
        background: T.topper,
        border: `2px solid ${T.line2}`,
        overflow: 'hidden',
      }}
    >
      <div
        className={v.lbSliding ? 'lbstrip go' : 'lbstrip'}
        style={
          {
            '--lb-from': v.lbFrom,
            '--lb-to': v.lbTo,
            position: 'absolute',
            left: '50%',
            top: '16px',
            display: 'flex',
            gap: LB_STEP - LB_W + 'px',
          } as CSSProperties
        }
      >
        {v.lbCards.map((c: any, i: number) => (
          <div
            key={i}
            style={{
              flex: 'none',
              width: LB_W + 'px',
              height: '128px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '7px',
              borderRadius: '10px',
              background: T.inner,
              borderBottom: `5px solid ${c.gemColor}`,
              boxShadow: c.ring,
              opacity: c.op,
            }}
          >
            <div className={c.cls}>
              {c.empty ? <LootEmpty v={v} size={42} /> : <LootGem color={c.gemColor} xmas={v.isXmas} size={42} />}
            </div>
            <div style={{ fontFamily: mono, fontWeight: '800', fontSize: '17px', lineHeight: '1', color: c.cashColor }}>{c.cash}</div>
            <div style={{ fontSize: '12px', lineHeight: '1', color: T.muted }}>{c.gemName}</div>
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', left: 'calc(50% - 1.5px)', top: '0', bottom: '0', width: '3px', background: T.trim }} />
      <svg width="22" height="12" viewBox="0 0 22 12" style={{ position: 'absolute', left: 'calc(50% - 11px)', top: '0' }}>
        <path d="M0 0h22L11 12z" fill={T.trim} />
      </svg>
      <svg width="22" height="12" viewBox="0 0 22 12" style={{ position: 'absolute', left: 'calc(50% - 11px)', bottom: '0' }}>
        <path d="M0 12h22L11 0z" fill={T.trim} />
      </svg>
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
      {v.lbPay.map((p: any) => (
        <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: T.text }}>
          <span style={{ display: 'flex', gap: '2px', width: '42px' }}>
            {p.colors.map((c: string) => (
              <LootGem key={c} color={c} xmas={v.isXmas} size={20} />
            ))}
          </span>
          <span style={{ flex: '1', minWidth: '0' }}>{p.name}</span>
          <span style={{ fontFamily: mono, fontWeight: '800', color: T.cash }}>{p.cash}</span>
          <span style={{ width: '34px', textAlign: 'right', fontFamily: mono, color: T.text }}>
            <span className="sr">chance </span>
            {p.odds}
          </span>
        </div>
      ))}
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '15px', fontWeight: '700', color: v.resGemColor }}>
            <LootGem color={v.resGemColor} xmas={v.isXmas} size={26} />
            <span>+1 {v.resGemName}</span>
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

export function LootBox({ v }: { v: V }) {
  if (!v.isLoot) return null;
  const T = v.T;
  return (
    <div
      className={v.machineCls}
      style={{
        width: '480px',
        maxWidth: 'calc(100vw - 24px)',
        boxSizing: 'border-box',
        padding: '20px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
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
          Loot box
        </h2>
      </div>
      {v.lbReady ? (
        <button
          onClick={v.lbHit}
          aria-label={v.isXmas ? 'Unwrap the present' : 'Hit the lock'}
          style={{
            display: 'grid',
            placeItems: 'center',
            height: '208px',
            padding: '0',
            border: '0',
            background: 'transparent',
            borderRadius: '12px',
          }}
        >
          <span
            key={v.lbHits}
            className={v.lbHits ? 'lbhit' : 'lbidle'}
            style={{ filter: `drop-shadow(0 0 ${12 + v.lbHits * 12}px ${T.accGlow2})` }}
          >
            <LootCrate v={v} hits={v.lbHits} width={210} />
          </span>
        </button>
      ) : (
        <Strip v={v} />
      )}
      {v.lbPlaying ? (
        <>
          <div aria-live="polite" style={{ minHeight: '22px', textAlign: 'center', fontFamily: bungee, fontSize: '16px', color: T.text }}>
            {v.lbHint}
          </div>
          <PayTable v={v} />
          <div className="m-dock" style={{ display: 'flex', justifyContent: 'center' }}>
            <button
              onClick={v.lbReady ? v.lbOpen : v.lbSkip}
              style={{
                minHeight: '48px',
                padding: '0 22px',
                borderRadius: '12px',
                border: `2px solid ${T.trim}`,
                background: 'rgba(0,0,0,.25)',
                color: T.text,
                fontFamily: bungee,
                fontSize: '14px',
              }}
            >
              {v.lbReady ? 'Open now' : 'Skip'}
            </button>
          </div>
        </>
      ) : null}
      {v.rollDone ? <Result v={v} /> : null}
    </div>
  );
}
