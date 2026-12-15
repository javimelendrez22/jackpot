// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import { Fragment } from 'react';
import './pulltab.css';
import type { V } from '../../app/viewTypes';

export function PullTab({ v }: { v: V }) {
  return (
    <>
      {v.isPull ? (
        <>
          <div
            className={v.machineCls}
            style={{
              width: '420px',
              maxWidth: 'calc(100vw - 24px)',
              filter: `drop-shadow(0 0 22px ${v.T.neonGlow}) drop-shadow(0 30px 40px rgba(0,0,0,.6))`,
            }}
          >
            <div
              className="pttix"
              style={{
                background: v.ptCard,
                borderRadius: '10px',
                padding: '34px 16px 20px',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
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
                  No. {v.ptSerial}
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
                  5 TABS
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
                  Pull-Tabs
                </h2>
              </div>
              <p style={{ margin: '0', textAlign: 'center', fontSize: '13px', fontWeight: '600', color: v.T.text }}>
                Three alike in one window wins that prize
              </p>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  padding: '10px',
                  borderRadius: '12px',
                  background: '#0A0F14',
                  border: `2px solid ${v.T.trim}`,
                  boxShadow: 'inset 0 0 14px rgba(0,0,0,.8)',
                }}
              >
                {(v.ptWins || []).map((w: any, $index: number) => (
                  <Fragment key={$index}>
                    <div
                      style={{
                        position: 'relative',
                        height: 'clamp(58px, 15vw, 68px)',
                        borderRadius: '7px',
                        overflow: 'hidden',
                        background: w.bg,
                        boxShadow: w.ring,
                      }}
                    >
                      <span className="sr">{w.sr}</span>
                      <div
                        aria-hidden="true"
                        style={{
                          height: '100%',
                          display: 'grid',
                          gridTemplateColumns: '26px repeat(3, minmax(0, 1fr))',
                          alignItems: 'center',
                          paddingRight: '6px',
                          boxSizing: 'border-box',
                        }}
                      >
                        <span
                          style={{
                            alignSelf: 'stretch',
                            display: 'grid',
                            placeItems: 'center',
                            background: 'rgba(10,15,20,.08)',
                            borderRight: '2px dashed rgba(10,15,20,.18)',
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: '12px',
                            fontWeight: '800',
                            color: '#3A4450',
                          }}
                        >
                          {w.n}
                        </span>
                        {(w.cells || []).map((c: any, $index: number) => (
                          <Fragment key={$index}>
                            <div className={c.wcls} style={{ display: 'grid', placeItems: 'center' }}>
                              {c.isSeven ? (
                                <>
                                  <span
                                    style={{
                                      fontFamily: "'JetBrains Mono', monospace",
                                      fontWeight: '800',
                                      fontSize: 'clamp(30px, 8.5vw, 40px)',
                                      lineHeight: '1',
                                      color: c.red,
                                    }}
                                  >
                                    7
                                  </span>
                                </>
                              ) : null}
                              {c.isBar ? (
                                <>
                                  <span
                                    style={{
                                      display: 'block',
                                      padding: '3px 7px 2px',
                                      borderRadius: '4px',
                                      background: c.barBg,
                                      boxShadow: 'inset 0 0 0 2px rgba(255,255,255,.35)',
                                      fontFamily: 'Bungee, sans-serif',
                                      fontSize: 'clamp(13px, 3.6vw, 16px)',
                                      lineHeight: '1.2',
                                      color: '#FFFFFF',
                                    }}
                                  >
                                    BAR
                                  </span>
                                </>
                              ) : null}
                              {c.isBell ? (
                                <>
                                  <svg
                                    width="40"
                                    height="40"
                                    viewBox="0 0 24 24"
                                    style={{ display: 'block', width: 'clamp(32px, 9vw, 40px)', height: 'auto' }}
                                  >
                                    <path
                                      d="M12 3.5c-3.6 0-6 2.8-6 6.5v4.2L4 17.5h16l-2-3.3V10c0-3.7-2.4-6.5-6-6.5z"
                                      fill="#F5B800"
                                      stroke="#8A5A00"
                                      strokeWidth="1.1"
                                    />
                                    <circle cx="12" cy="19.4" r="1.9" fill="#8A5A00" />
                                    <path
                                      d="M8.6 8.2c.5-1.4 1.7-2.3 3-2.5"
                                      stroke="#FFF3B0"
                                      strokeWidth="1.4"
                                      fill="none"
                                      strokeLinecap="round"
                                    />
                                    {c.bow ? (
                                      <>
                                        <path d="M12 3.6L8.4 1.6v4zM12 3.6l3.6-2v4z" fill="#E33446" />
                                        <circle cx="12" cy="3.6" r="1.1" fill="#B7202F" />
                                      </>
                                    ) : null}
                                  </svg>
                                </>
                              ) : null}
                              {c.isCherry ? (
                                <>
                                  <svg
                                    width="40"
                                    height="40"
                                    viewBox="0 0 24 24"
                                    style={{ display: 'block', width: 'clamp(32px, 9vw, 40px)', height: 'auto' }}
                                  >
                                    <path
                                      d="M8 15.5C9 10.5 11.5 6.5 16 4M16 15.5V4"
                                      stroke="#2E7D32"
                                      strokeWidth="1.6"
                                      fill="none"
                                      strokeLinecap="round"
                                    />
                                    <path d="M16 4c2-1.6 5-1.1 6.2.6-2.1 1.5-4.7 1.4-6.2-.6z" fill="#3BB56C" />
                                    <circle cx="8" cy="17" r="4.2" fill="#E0213A" />
                                    <circle cx="16" cy="17" r="4.2" fill="#C2122B" />
                                    <circle cx="6.6" cy="15.6" r="1.1" fill="#FFFFFF" fillOpacity="0.7" />
                                    <circle cx="14.6" cy="15.6" r="1.1" fill="#FFFFFF" fillOpacity="0.7" />
                                  </svg>
                                </>
                              ) : null}
                              {c.isHolly ? (
                                <>
                                  <svg
                                    width="40"
                                    height="40"
                                    viewBox="0 0 24 24"
                                    style={{ display: 'block', width: 'clamp(32px, 9vw, 40px)', height: 'auto' }}
                                  >
                                    <path
                                      d="M12 13C9 10.6 5 10.4 1.5 12.6c1.6 1 1.6 2.6 1 4.2 2-1 4.2-1 5.8 0 .2-1.7 1.7-3.2 3.7-3.8z"
                                      fill="#1F8A4C"
                                    />
                                    <path
                                      d="M12 13c3-2.4 7-2.6 10.5-.4-1.6 1-1.6 2.6-1 4.2-2-1-4.2-1-5.8 0-.2-1.7-1.7-3.2-3.7-3.8z"
                                      fill="#2E9B5B"
                                    />
                                    <circle cx="10" cy="11.4" r="2.3" fill="#E33446" />
                                    <circle cx="14" cy="11.4" r="2.3" fill="#D11F33" />
                                    <circle cx="12" cy="8.4" r="2.3" fill="#F04455" />
                                    <circle cx="11.3" cy="7.7" r=".7" fill="#FFFFFF" fillOpacity="0.75" />
                                  </svg>
                                </>
                              ) : null}
                            </div>
                          </Fragment>
                        ))}
                      </div>
                      {w.covered ? (
                        <>
                          <button
                            aria-label={w.label}
                            onClick={w.pull}
                            onPointerDown={w.down}
                            onPointerMove={w.move}
                            onPointerUp={w.up}
                            onPointerCancel={w.up}
                            disabled={w.off}
                            style={{
                              position: 'absolute',
                              inset: '0',
                              width: '100%',
                              padding: '0',
                              border: '0',
                              borderRadius: '7px',
                              background: w.tab,
                              color: '#FFFFFF',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '10px',
                              touchAction: 'pan-y',
                              cursor: 'grab',
                              transformOrigin: '0 50%',
                              transform: w.tf,
                              opacity: w.op,
                              transition: w.tr,
                              boxShadow:
                                '-10px 0 16px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.35), inset 0 -3px 0 rgba(0,0,0,.25)',
                            }}
                          >
                            <span
                              aria-hidden="true"
                              style={{
                                flex: 'none',
                                alignSelf: 'stretch',
                                width: '18px',
                                borderRight: '2px dashed rgba(255,255,255,.55)',
                                background: 'repeating-linear-gradient(0deg, rgba(0,0,0,.25) 0 2px, transparent 2px 5px)',
                              }}
                            />
                            <span
                              aria-hidden="true"
                              style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', fontWeight: '800', opacity: '.8' }}
                            >
                              #{w.n}
                            </span>
                            <span
                              aria-hidden="true"
                              style={{
                                flex: '1',
                                textAlign: 'center',
                                fontFamily: 'Bungee, sans-serif',
                                fontSize: '17px',
                                letterSpacing: '2px',
                                textShadow: '0 2px 0 rgba(0,0,0,.3)',
                              }}
                            >
                              Pull
                            </span>
                            <svg
                              aria-hidden="true"
                              width="34"
                              height="20"
                              viewBox="0 0 34 20"
                              style={{ flex: 'none', marginRight: '12px' }}
                            >
                              <path
                                d="M2 10h26M21 3l7 7-7 7"
                                stroke="#FFFFFF"
                                strokeWidth="3"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            <span
                              aria-hidden="true"
                              style={{
                                position: 'absolute',
                                inset: '4px 4px 4px 24px',
                                border: '2px dashed rgba(255,255,255,.3)',
                                borderRadius: '4px',
                                pointerEvents: 'none',
                              }}
                            />
                          </button>
                        </>
                      ) : null}
                    </div>
                  </Fragment>
                ))}
              </div>
              {v.ptPlaying ? (
                <>
                  <div
                    aria-live="polite"
                    style={{
                      minHeight: '22px',
                      textAlign: 'center',
                      fontFamily: 'Bungee, sans-serif',
                      fontSize: '17px',
                      color: v.ptHintColor,
                    }}
                  >
                    {v.ptHint}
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
                    {(v.ptPay || []).map((p: any, $index: number) => (
                      <Fragment key={$index}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '0' }}>
                          <span className="sr">{p.sr}</span>
                          <span aria-hidden="true" style={{ display: 'flex', gap: '1px' }}>
                            {(p.syms || []).map((c: any, $index: number) => (
                              <Fragment key={$index}>
                                <span style={{ width: '18px', height: '20px', display: 'grid', placeItems: 'center' }}>
                                  {c.isSeven ? (
                                    <>
                                      <span
                                        style={{
                                          fontFamily: "'JetBrains Mono', monospace",
                                          fontWeight: '800',
                                          fontSize: '15px',
                                          lineHeight: '1',
                                          color: '#FF5A5A',
                                        }}
                                      >
                                        7
                                      </span>
                                    </>
                                  ) : null}
                                  {c.isBar ? (
                                    <>
                                      <span
                                        style={{
                                          display: 'block',
                                          padding: '2px 2px 1px',
                                          borderRadius: '2px',
                                          background: c.barBg,
                                          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.6)',
                                          fontFamily: 'Bungee, sans-serif',
                                          fontSize: '7px',
                                          lineHeight: '1',
                                          color: '#FFFFFF',
                                        }}
                                      >
                                        BAR
                                      </span>
                                    </>
                                  ) : null}
                                  {c.isBell ? (
                                    <>
                                      <svg width="17" height="17" viewBox="0 0 24 24" style={{ display: 'block' }}>
                                        <path d="M12 3.5c-3.6 0-6 2.8-6 6.5v4.2L4 17.5h16l-2-3.3V10c0-3.7-2.4-6.5-6-6.5z" fill="#F5B800" />
                                        <circle cx="12" cy="19.4" r="1.9" fill="#C99A1E" />
                                      </svg>
                                    </>
                                  ) : null}
                                  {c.isCherry ? (
                                    <>
                                      <svg width="17" height="17" viewBox="0 0 24 24" style={{ display: 'block' }}>
                                        <path d="M8 15.5C9 10.5 11.5 6.5 16 4M16 15.5V4" stroke="#3BB56C" strokeWidth="2" fill="none" />
                                        <circle cx="8" cy="17" r="4.4" fill="#FF4A5E" />
                                        <circle cx="16" cy="17" r="4.4" fill="#E0213A" />
                                      </svg>
                                    </>
                                  ) : null}
                                  {c.isHolly ? (
                                    <>
                                      <svg width="17" height="17" viewBox="0 0 24 24" style={{ display: 'block' }}>
                                        <path
                                          d="M12 13C9 10.6 5 10.4 1.5 12.6c1.6 1 1.6 2.6 1 4.2 2-1 4.2-1 5.8 0 .2-1.7 1.7-3.2 3.7-3.8zM12 13c3-2.4 7-2.6 10.5-.4-1.6 1-1.6 2.6-1 4.2-2-1-4.2-1-5.8 0-.2-1.7-1.7-3.2-3.7-3.8z"
                                          fill="#3BB56C"
                                        />
                                        <circle cx="10" cy="11" r="2.6" fill="#FF4A5E" />
                                        <circle cx="14" cy="11" r="2.6" fill="#FF4A5E" />
                                      </svg>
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
                      onClick={v.ptOpenAll}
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
                      Open all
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
