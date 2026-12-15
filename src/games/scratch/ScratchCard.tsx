// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import { Fragment } from 'react';
import './scratch.css';
import type { V } from '../../app/viewTypes';

export function ScratchCard({ v }: { v: V }) {
  return (
    <>
      {v.isScratch ? (
        <>
          <div
            className={v.machineCls}
            style={{
              width: '440px',
              maxWidth: 'calc(100vw - 24px)',
              filter: `drop-shadow(0 0 22px ${v.T.neonGlow}) drop-shadow(0 30px 40px rgba(0,0,0,.6))`,
            }}
          >
            <div
              className="sctix"
              style={{
                background: v.T.cab,
                borderRadius: '4px',
                padding: '26px 18px',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '11px',
                    fontWeight: '700',
                    letterSpacing: '1px',
                    color: v.T.text,
                  }}
                >
                  No. {v.scSerial}
                </span>
                <span
                  style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: '800',
                    fontStyle: 'italic',
                    fontSize: '26px',
                    letterSpacing: '-1px',
                    lineHeight: '1',
                    color: '#FFFFFF',
                    textShadow: `0 0 14px ${v.T.accGlow2}`,
                  }}
                >
                  Jackpot
                </span>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '11px',
                    fontWeight: '700',
                    letterSpacing: '1px',
                    color: v.T.text,
                  }}
                >
                  {v.ticketCost}
                </span>
              </div>
              <div
                style={{
                  alignSelf: 'center',
                  transform: 'skewX(-10deg)',
                  background: v.T.trim,
                  padding: '7px 24px',
                  borderRadius: '6px',
                  boxShadow: `0 4px 0 rgba(0,0,0,.35), 0 0 18px ${v.T.accGlow2}`,
                }}
              >
                <h2
                  style={{
                    margin: '0',
                    transform: 'skewX(10deg)',
                    fontFamily: 'Bungee, sans-serif',
                    fontWeight: '400',
                    fontSize: 'clamp(22px, 6.5vw, 30px)',
                    lineHeight: '1',
                    whiteSpace: 'nowrap',
                    color: v.T.trimText,
                  }}
                >
                  {'Scratch & Win'}
                </h2>
              </div>
              <p style={{ margin: '0', textAlign: 'center', fontSize: '13px', fontWeight: '600', color: v.T.text }}>
                Match 3 symbols to win that prize
              </p>
              <div
                style={{
                  padding: '10px',
                  borderRadius: '12px',
                  background: '#0A0F14',
                  border: `2px solid ${v.T.trim}`,
                  boxShadow: 'inset 0 0 14px rgba(0,0,0,.8)',
                }}
              >
                <div style={{ position: 'relative' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '10px' }}>
                    {(v.scSpots || []).map((c: any, $index: number) => (
                      <Fragment key={$index}>
                        <div
                          aria-hidden={c.hidden}
                          style={{
                            height: 'clamp(86px, 22vw, 100px)',
                            borderRadius: '8px',
                            background: c.bg,
                            boxShadow: c.ring,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '2px',
                          }}
                        >
                          <div className={c.wcls} style={{ height: '54px', display: 'grid', placeItems: 'center' }}>
                            {c.isGem ? (
                              <>
                                <svg
                                  aria-hidden="true"
                                  width="46"
                                  height="46"
                                  viewBox="0 0 24 24"
                                  style={{ display: 'block', width: 'clamp(34px, 10vw, 46px)', height: 'auto' }}
                                >
                                  <path d="M6 3h12l4 6-10 12L2 9z" fill={c.color} />
                                  <path d="M6 3h12l-3 6H9z" fill="#FFFFFF" fillOpacity="0.5" />
                                  <path d="M2 9l10 12L9 9z" fill="#000000" fillOpacity="0.22" />
                                  <path d="M22 9L12 21l3-12z" fill="#FFFFFF" fillOpacity="0.22" />
                                  <path
                                    d="M2 9h20M6 3l3 6M18 3l-3 6M9 9l3 12 3-12M12 3L9 9M12 3l3 6"
                                    stroke="#FFFFFF"
                                    strokeOpacity="0.7"
                                    strokeWidth="0.7"
                                    fill="none"
                                  />
                                </svg>
                              </>
                            ) : null}
                            {c.isOrn ? (
                              <>
                                <svg
                                  aria-hidden="true"
                                  width="46"
                                  height="46"
                                  viewBox="0 0 24 24"
                                  style={{ display: 'block', width: 'clamp(34px, 10vw, 46px)', height: 'auto' }}
                                >
                                  <circle cx="12" cy="14" r="8" fill={c.color} />
                                  <rect x="9.5" y="3.5" width="5" height="3.5" rx="1" fill="#E0A100" />
                                  <path
                                    d="M4.5 12.5c3.5 2 11.5 2 15 0"
                                    stroke="#FFFFFF"
                                    strokeOpacity="0.55"
                                    strokeWidth="1.3"
                                    fill="none"
                                  />
                                  <circle cx="8.8" cy="10.8" r="1.7" fill="#FFFFFF" fillOpacity="0.75" />
                                </svg>
                              </>
                            ) : null}
                            {c.isGift ? (
                              <>
                                <svg
                                  aria-hidden="true"
                                  width="46"
                                  height="46"
                                  viewBox="0 0 24 24"
                                  style={{ display: 'block', width: 'clamp(34px, 10vw, 46px)', height: 'auto' }}
                                >
                                  <rect x="3" y="9" width="18" height="12" rx="1.5" fill="#2E9B5B" />
                                  <rect x="2" y="6" width="20" height="4.5" rx="1" fill="#3BB56C" />
                                  <rect x="10.5" y="6" width="3" height="15" fill="#E33446" />
                                  <path
                                    d="M12 6c-2-4-6.5-4-6.5-1.5S10 6 12 6zm0 0c2-4 6.5-4 6.5-1.5S14 6 12 6z"
                                    fill="none"
                                    stroke="#E33446"
                                    strokeWidth="1.6"
                                  />
                                </svg>
                              </>
                            ) : null}
                            {c.isText ? (
                              <>
                                <span
                                  style={{
                                    fontFamily: "'JetBrains Mono', monospace",
                                    fontWeight: '800',
                                    fontSize: 'clamp(32px, 9.5vw, 46px)',
                                    lineHeight: '1',
                                    color: c.color,
                                  }}
                                >
                                  {c.g}
                                </span>
                              </>
                            ) : null}
                          </div>
                          <span
                            style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '13px', fontWeight: '800', color: '#3A4450' }}
                          >
                            {c.amt}
                          </span>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                  <canvas
                    ref={v.foilRef}
                    onPointerDown={v.scDown}
                    onPointerMove={v.scMove}
                    onPointerUp={v.scUp}
                    onPointerCancel={v.scUp}
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: '0',
                      width: '100%',
                      height: '100%',
                      borderRadius: '8px',
                      touchAction: 'none',
                      cursor: 'crosshair',
                      pointerEvents: v.scPE,
                    }}
                  />
                </div>
              </div>
              {v.scPlaying ? (
                <>
                  <div
                    aria-live="polite"
                    style={{
                      minHeight: '22px',
                      textAlign: 'center',
                      fontFamily: 'Bungee, sans-serif',
                      fontSize: '17px',
                      color: v.scHintColor,
                    }}
                  >
                    {v.scHint}
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '6px 16px',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      background: 'rgba(0,0,0,.3)',
                      border: '1px solid rgba(255,255,255,.14)',
                    }}
                  >
                    {(v.scPay || []).map((p: any, $index: number) => (
                      <Fragment key={$index}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '0' }}>
                          <span className="sr">{p.sr}</span>
                          <span aria-hidden="true" style={{ display: 'flex', gap: '1px' }}>
                            {(p.syms || []).map((c: any, $index: number) => (
                              <Fragment key={$index}>
                                <span style={{ width: '18px', height: '20px', display: 'grid', placeItems: 'center' }}>
                                  {c.isGem ? (
                                    <>
                                      <svg width="17" height="17" viewBox="0 0 24 24" style={{ display: 'block' }}>
                                        <path d="M6 3h12l4 6-10 12L2 9z" fill={c.color} />
                                        <path d="M6 3h12l-3 6H9z" fill="#FFFFFF" fillOpacity="0.5" />
                                      </svg>
                                    </>
                                  ) : null}
                                  {c.isOrn ? (
                                    <>
                                      <svg width="17" height="17" viewBox="0 0 24 24" style={{ display: 'block' }}>
                                        <circle cx="12" cy="14" r="8" fill={c.color} />
                                        <rect x="9.5" y="3.5" width="5" height="3.5" rx="1" fill="#FFD452" />
                                      </svg>
                                    </>
                                  ) : null}
                                  {c.isGift ? (
                                    <>
                                      <svg width="17" height="17" viewBox="0 0 24 24" style={{ display: 'block' }}>
                                        <rect x="3" y="9" width="18" height="12" rx="1.5" fill="#3BB56C" />
                                        <rect x="2" y="6" width="20" height="4.5" rx="1" fill="#4CC47E" />
                                        <rect x="10.5" y="6" width="3" height="15" fill="#FF4A5E" />
                                      </svg>
                                    </>
                                  ) : null}
                                  {c.isText ? (
                                    <>
                                      <span
                                        style={{
                                          fontFamily: "'JetBrains Mono', monospace",
                                          fontWeight: '800',
                                          fontSize: '15px',
                                          lineHeight: '1',
                                          color: c.pcolor,
                                        }}
                                      >
                                        {c.g}
                                      </span>
                                    </>
                                  ) : null}
                                </span>
                              </Fragment>
                            ))}
                          </span>
                          <span
                            aria-hidden="true"
                            style={{ flex: '1', minWidth: '6px', borderBottom: '2px dotted rgba(255,255,255,.25)' }}
                          />
                          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '13px', fontWeight: '800', color: v.T.cash }}>
                            {p.amt}
                          </span>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                  <div className="m-dock" style={{ display: 'flex', justifyContent: 'center' }}>
                    <button
                      onClick={v.scRevealAll}
                      style={{
                        minHeight: '48px',
                        padding: '0 22px',
                        borderRadius: '12px',
                        border: `2px solid ${v.T.trim}`,
                        background: 'rgba(0,0,0,.25)',
                        color: v.T.text,
                        fontFamily: 'Bungee, sans-serif',
                        fontSize: '14px',
                      }}
                    >
                      Reveal all
                    </button>
                  </div>
                </>
              ) : null}
              {v.rollDone ? (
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
                    <div style={{ fontFamily: 'Bungee, sans-serif', fontSize: v.resSize, lineHeight: '1.05', color: v.resColor }}>
                      {v.resLabel}
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: v.T.text }}>{v.resLine}</div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '24px', fontWeight: '800' }}>
                      <span style={{ color: v.T.xp }}>{v.resXp}</span> <span style={{ color: v.T.cash }}>{v.resCash}</span>
                    </div>
                    {v.resHasGem ? (
                      <>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                          {v.notXmas ? (
                            <>
                              <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" style={{ display: 'block' }}>
                                <path d="M6 3h12l4 6-10 12L2 9z" fill={v.resGemColor} />
                                <path d="M6 3h12l-3 6H9z" fill="#FFFFFF" fillOpacity="0.5" />
                                <path d="M2 9l10 12L9 9z" fill="#000000" fillOpacity="0.22" />
                              </svg>
                            </>
                          ) : null}
                          {v.isXmas ? (
                            <>
                              <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" style={{ display: 'block' }}>
                                <circle cx="12" cy="14" r="8" fill={v.resGemColor} />
                                <rect x="9.5" y="3.5" width="5" height="3.5" rx="1" fill="#FFD452" />
                              </svg>
                            </>
                          ) : null}
                          <span style={{ fontSize: '15px', fontWeight: '700', color: v.resGemColor }}>+1 {v.resGemName}</span>
                        </div>
                      </>
                    ) : null}
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px' }}>
                      {(v.resBadges || []).map((k: any, $index: number) => (
                        <Fragment key={$index}>
                          <span
                            style={{
                              fontFamily: 'Bungee, sans-serif',
                              fontSize: '12px',
                              color: v.T.bg,
                              background: k.color,
                              borderRadius: '8px',
                              padding: '4px 10px',
                            }}
                          >
                            {k.text}
                          </span>
                        </Fragment>
                      ))}
                    </div>
                    <div style={{ fontSize: '12px', color: v.T.text }}>{v.resDetail}</div>
                  </div>
                  <div className="m-dock" style={{ display: 'flex', justifyContent: 'center' }}>
                    <button
                      onClick={v.collect}
                      className="readyg"
                      style={{
                        minHeight: '56px',
                        padding: '0 30px',
                        borderRadius: '99px',
                        border: `3px solid ${v.T.trim}`,
                        background: v.T.btn,
                        color: v.T.onAcc,
                        fontFamily: 'Bungee, sans-serif',
                        fontSize: '18px',
                      }}
                    >
                      {v.collectLabel}
                    </button>
                    <button
                      onClick={v.freeAgain}
                      style={{
                        display: v.fpAgainDisp,
                        marginLeft: '10px',
                        minHeight: '48px',
                        padding: '0 20px',
                        borderRadius: '99px',
                        border: `2px solid ${v.chipCol}`,
                        background: 'rgba(0,0,0,.35)',
                        color: v.chipCol,
                        fontFamily: 'Bungee, sans-serif',
                        fontSize: '14px',
                      }}
                    >
                      {v.fpAgainLabel}
                    </button>
                  </div>
                </>
              ) : null}
              <div
                className="m-hide"
                aria-hidden="true"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  paddingTop: '12px',
                  borderTop: '2px dashed rgba(255,255,255,.22)',
                }}
              >
                <div
                  style={{
                    width: '120px',
                    height: '24px',
                    opacity: '.8',
                    background: `repeating-linear-gradient(90deg, ${v.T.text} 0 2px, transparent 2px 4px, ${v.T.text} 4px 5px, transparent 5px 8px, ${v.T.text} 8px 11px, transparent 11px 12px)`,
                  }}
                />
                <span style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '2px', color: v.T.text }}>
                  {v.ticketCost} · 1 TICKET
                </span>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}
