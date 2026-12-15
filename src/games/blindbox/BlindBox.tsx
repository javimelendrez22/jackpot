// The blind box machine: the sealed box, the bag inside it, the bear on its stand, and the result.
import type { CSSProperties } from 'react';
import './blindbox.css';
import type { V } from '../../app/viewTypes';
import { BearArt } from './BearArt';
import { BagArt, BoxArt } from './BoxArt';
import { BB_SERIES } from './build';

const mono = "'JetBrains Mono', monospace";
const bungee = 'Bungee, sans-serif';

function Sealed({ v }: { v: V }) {
  return (
    <div className="bb-box">
      <button className="bb-plain" onClick={v.bbShake} aria-label="Shake the box">
        <span key={v.bbShakes} className={v.bbShakes ? 'bb-shake' : 'bb-idle'}>
          <BoxArt v={v} width={230} tear={v.bbTear} />
        </span>
      </button>
      <input
        className="bb-strip"
        type="range"
        min="0"
        max="100"
        value={v.bbTear}
        onChange={(e) => v.bbPull(Number(e.target.value))}
        aria-label="Tear the strip"
      />
    </div>
  );
}

function Bag({ v }: { v: V }) {
  return (
    <>
      <div className="bb-gone">
        <BoxArt v={v} width={230} tear={100} open />
      </div>
      <button className="bb-plain bb-rise" onClick={v.bbOpenBag} disabled={v.bbOpening} aria-label="Open the bag">
        <span
          key={v.bbOpening ? 'g' + v.bbGlow : 'still'}
          className={v.bbOpening ? (v.bbGlow ? 'bb-step' : 'bb-rustle') : 'bb-idle'}
          style={{ filter: `drop-shadow(0 0 ${8 + v.bbGlow * 9}px ${v.bbGlowCol})`, '--bb-size': 1 + v.bbGlow * 0.035 } as CSSProperties}
        >
          <BagArt v={v} width={172} />
        </span>
      </button>
    </>
  );
}

function Reveal({ v }: { v: V }) {
  const T = v.T;
  return (
    <div className="bb-reveal" style={{ '--bb-c': v.bbRarityCol } as CSSProperties}>
      {v.bbRank >= 3 ? <div className={v.bbRank === 4 ? 'bb-rays bb-rays-top' : 'bb-rays'} /> : null}
      {v.bbRank >= 2 ? <div className="bb-ring" /> : null}
      {v.bbRank === 4 ? <div className="bb-ring bb-ring-2" /> : null}
      {v.bbRank >= 3
        ? [
            [12, 18],
            [84, 12],
            [8, 62],
            [88, 58],
            [26, 4],
            [72, 40],
          ]
            .slice(0, v.bbRank === 4 ? 6 : 4)
            .map(([l, t], i) => (
              <svg
                key={i}
                aria-hidden="true"
                className="tw bb-spark"
                viewBox="0 0 20 20"
                style={{ left: l + '%', top: t + '%', animationDelay: i * 0.25 + 's' }}
              >
                <path d="M10 0l2.5 7.5L20 10l-7.5 2.5L10 20l-2.5-7.5L0 10l7.5-2.5z" fill={v.bbRarityCol} />
              </svg>
            ))
        : null}
      <div className="bb-stand" style={{ background: T.topper, borderColor: v.bbRarityCol }} />
      <div className={'bb-bear bb-bear-' + v.bbRank} role="img" aria-label={`${v.bbBear.name}. ${v.bbRarity}.`}>
        <BearArt bear={v.bbBear} width={158} coal={v.bbCoal} />
      </div>
      {v.bbNext ? (
        <div className="bb-next" style={{ borderColor: T.hot, background: T.sunk, color: T.text }}>
          <div className="bb-next-art">
            <div className="bb-next-bear">
              <BearArt bear={v.bbNext} width={42} />
            </div>
            <div className="bb-next-box" style={{ background: T[BB_SERIES.box.front] }} />
          </div>
          Next box
        </div>
      ) : null}
      <div className="bb-plate" style={{ background: T.topper, borderColor: v.bbRarityCol }}>
        <span style={{ fontFamily: bungee, fontSize: '15px', color: T.text }}>{v.bbBear.name}</span>
        <span style={{ fontSize: '12px', fontWeight: '700', color: v.bbRarityCol }}>{v.bbRarity}</span>
      </div>
    </div>
  );
}

function PayTable({ v }: { v: V }) {
  const T = v.T;
  return (
    <div className="bb-pay" style={{ background: 'rgba(0,0,0,.42)', color: T.text }}>
      {v.bbPay.map((p: any) => (
        <div key={p.name} className="bb-row">
          <span style={{ fontWeight: '700', color: p.color }}>{p.name}</span>
          <span className="bb-mini">
            {p.bears.map((b: any) => (
              <BearArt key={b.id} bear={b} width={24} style={p.hidden ? { filter: 'brightness(0) invert(.55)' } : undefined} />
            ))}
          </span>
          <span style={{ fontFamily: mono, fontWeight: '800', textAlign: 'right', color: p.cash === '$0' ? T.muted : T.cash }}>
            {p.cash}
          </span>
          <span style={{ fontFamily: mono, textAlign: 'right' }}>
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
          background: 'rgba(0,0,0,.5)',
        }}
      >
        <div style={{ fontFamily: bungee, fontSize: v.resSize, lineHeight: '1.05', color: v.resColor }}>{v.resLabel}</div>
        <div style={{ fontSize: '14px', fontWeight: '600', color: T.text }}>{v.resLine}</div>
        <div style={{ fontFamily: mono, fontSize: '24px', fontWeight: '800' }}>
          <span style={{ color: T.xp }}>{v.resXp}</span> <span style={{ color: T.cash }}>{v.resCash}</span>
        </div>
        {v.resHasGem ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '15px', fontWeight: '700', color: v.resGemColor }}>
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
              {v.isXmas ? (
                <>
                  <circle cx="12" cy="14" r="8" fill={v.resGemColor} />
                  <rect x="9.5" y="3.5" width="5" height="3.5" rx="1" fill={T.trim} />
                </>
              ) : (
                <>
                  <path d="M6 3h12l4 6-10 12L2 9z" fill={v.resGemColor} />
                  <path d="M6 3h12l-3 6H9z" fill="#FFFFFF" fillOpacity="0.5" />
                </>
              )}
            </svg>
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
      <div className="m-dock bb-dock">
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

export function BlindBox({ v }: { v: V }) {
  if (!v.isBlindBox) return null;
  const T = v.T;
  return (
    <div
      className={'bb-cab ' + v.machineCls}
      style={{ border: `2px solid ${T.trim}`, background: T.cab, boxShadow: `0 0 26px ${T.accGlow}, 0 30px 60px rgba(0,0,0,.6)` }}
    >
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ margin: '0', fontFamily: bungee, fontWeight: '400', fontSize: '28px', lineHeight: '1', color: T.trim }}>Blind box</h2>
        <div style={{ marginTop: '5px', fontSize: '13px', color: T.text }}>{BB_SERIES.name}</div>
      </div>
      <div className="bb-stage">
        {v.bbSealed ? <Sealed v={v} /> : null}
        {v.bbBagReady || v.bbOpening ? <Bag v={v} /> : null}
        {v.bbBear ? <Reveal v={v} /> : null}
      </div>
      {v.bbPlaying ? (
        <>
          <div
            aria-live="polite"
            style={{
              minHeight: '22px',
              textAlign: 'center',
              fontFamily: bungee,
              fontSize: '15px',
              color: v.bbGlow ? v.bbGlowCol : T.text,
            }}
          >
            {v.bbHint}
          </div>
          <PayTable v={v} />
          <div className="m-dock bb-dock">
            {v.bbOpening ? null : (
              <button
                onClick={v.bbSealed ? () => v.bbPull(100) : v.bbOpenBag}
                className="readyg"
                style={{
                  minHeight: '52px',
                  padding: '0 26px',
                  borderRadius: '99px',
                  border: `3px solid ${T.trim}`,
                  background: T.btn,
                  color: T.onAcc,
                  fontFamily: bungee,
                  fontSize: '16px',
                }}
              >
                {v.bbSealed ? 'Tear it open' : 'Open the bag'}
              </button>
            )}
            <button
              onClick={v.bbSkip}
              style={{
                minHeight: '48px',
                padding: '0 20px',
                borderRadius: '99px',
                border: `2px solid ${T.trim}`,
                background: 'rgba(0,0,0,.25)',
                color: T.text,
                fontFamily: bungee,
                fontSize: '14px',
              }}
            >
              Skip
            </button>
          </div>
        </>
      ) : null}
      {v.rollDone ? <Result v={v} /> : null}
    </div>
  );
}
