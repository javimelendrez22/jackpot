// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import { Fragment } from 'react';
import './video.css';
import type { V } from '../../app/viewTypes';

export function VideoSlot({ v }: { v: V }) {
  return (
    <>
      {v.isVideo ? (
        <>
          <div
            className={`video-cab ${v.machineCls}`}
            style={{
              width: '700px',
              maxWidth: 'calc(100vw - 24px)',
              background: v.T.cab,
              border: `3px solid ${v.T.trim}`,
              borderRadius: '30px 30px 18px 18px',
              boxSizing: 'border-box',
              overflow: 'hidden',
              boxShadow: `0 0 0 5px ${v.T.neon}, 0 0 50px ${v.T.neonGlow}, inset 0 2px 0 rgba(255,255,255,.18), 0 30px 60px rgba(0,0,0,.6)`,
            }}
          >
            <div
              className="video-top"
              style={{
                background: v.T.topper,
                borderBottom: `3px solid ${v.T.trim}`,
                padding: '12px 18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                textAlign: 'center',
              }}
            >
              <div aria-hidden="true" className={v.bulbWrap} style={{ display: 'flex', justifyContent: 'space-between', padding: '0 2px' }}>
                {(v.bulbs || []).map((b: any, $index: number) => (
                  <Fragment key={$index}>
                    <div className={b.cls} style={{ background: b.bg, boxShadow: `0 0 9px ${b.bg}` }} />
                  </Fragment>
                ))}
              </div>
              <div
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  margin: '0 -18px',
                  padding: '10px 0 8px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <div
                  aria-hidden="true"
                  className="vrays"
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    width: '760px',
                    height: '760px',
                    margin: '-380px 0 0 -380px',
                    borderRadius: '50%',
                    background: `repeating-conic-gradient(from 0deg, ${v.T.accGlow} 0deg 7deg, transparent 7deg 15deg)`,
                    WebkitMaskImage: 'radial-gradient(circle, #000000 0%, transparent 42%)',
                    maskImage: 'radial-gradient(circle, #000000 0%, transparent 42%)',
                    pointerEvents: 'none',
                  }}
                />
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px' }}>
                  <svg aria-hidden="true" className="tw" width="18" height="18" viewBox="0 0 24 24">
                    <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="#FFFFFF" />
                  </svg>
                  <div
                    style={{
                      fontFamily: 'Poppins, sans-serif',
                      fontWeight: '800',
                      fontStyle: 'italic',
                      fontSize: 'clamp(34px, 7vw, 54px)',
                      letterSpacing: '-1.5px',
                      lineHeight: '1',
                      color: '#FFFFFF',
                      textShadow: `0 0 18px ${v.T.accGlow2}, 0 3px 0 rgba(0,0,0,.45)`,
                    }}
                  >
                    Jackpot
                  </div>
                  <svg aria-hidden="true" className="tw" width="18" height="18" viewBox="0 0 24 24" style={{ animationDelay: '.9s' }}>
                    <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="#FFFFFF" />
                  </svg>
                </div>
                <div
                  style={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: 'clamp(9px, 2.4vw, 11px)',
                    fontWeight: '700',
                    letterSpacing: 'clamp(1.5px, .5vw, 3px)',
                    whiteSpace: 'nowrap',
                    textTransform: 'uppercase',
                    color: v.T.accText,
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="vdash"
                    style={{ width: '34px', height: '2px', background: `linear-gradient(90deg, transparent, ${v.T.trim})` }}
                  />
                  Video slots · this spin could pay
                  <span
                    aria-hidden="true"
                    className="vdash"
                    style={{ width: '34px', height: '2px', background: `linear-gradient(90deg, ${v.T.trim}, transparent)` }}
                  />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '6px' }}>
                {(v.pots || []).map((pt: any, $index: number) => (
                  <Fragment key={$index}>
                    <div
                      style={{
                        position: 'relative',
                        overflow: 'hidden',
                        borderRadius: '10px',
                        padding: '6px 4px',
                        background: 'linear-gradient(180deg, #121B25 0%, #05080B 60%)',
                        border: `2px solid ${pt.color}`,
                        boxShadow: `0 0 12px ${pt.glow}, inset 0 1px 0 rgba(255,255,255,.25), inset 0 -10px 16px ${pt.glow2}`,
                      }}
                    >
                      <div
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          left: '0',
                          right: '0',
                          top: '0',
                          height: '45%',
                          background: 'linear-gradient(180deg, rgba(255,255,255,.12), rgba(255,255,255,0))',
                          pointerEvents: 'none',
                        }}
                      />
                      <div style={{ position: 'relative', fontFamily: 'Bungee, sans-serif', fontSize: '12px', color: pt.color }}>
                        {pt.name}
                      </div>
                      <div
                        style={{
                          position: 'relative',
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 'clamp(13px, 2.6vw, 18px)',
                          fontWeight: '800',
                          color: '#FFFFFF',
                          textShadow: `0 0 8px ${pt.glow}`,
                        }}
                      >
                        {pt.amount}
                      </div>
                      <div style={{ position: 'relative', fontSize: '10px', color: '#A7B4C8' }}>{pt.rule}</div>
                    </div>
                  </Fragment>
                ))}
              </div>
              <div aria-hidden="true" className={v.bulbWrap} style={{ display: 'flex', justifyContent: 'space-between', padding: '0 2px' }}>
                {(v.bulbs || []).map((b: any, $index: number) => (
                  <Fragment key={$index}>
                    <div className={b.cls} style={{ background: b.bg, boxShadow: `0 0 9px ${b.bg}` }} />
                  </Fragment>
                ))}
              </div>
            </div>
            <div style={{ padding: '16px 14px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'stretch', gap: '6px' }}>
                <div
                  aria-hidden="true"
                  className={v.bulbWrap}
                  style={{
                    flex: 'none',
                    width: '14px',
                    padding: '8px 0',
                    borderRadius: '99px',
                    background: 'linear-gradient(90deg, #05080B, #1A2733 50%, #05080B)',
                    border: `1px solid ${v.T.neon}`,
                    boxShadow: `0 0 10px ${v.T.neonGlow}`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  {(v.sideBulbs || []).map((b: any, $index: number) => (
                    <Fragment key={$index}>
                      <div className={b.cls} style={{ background: b.bg, boxShadow: `0 0 8px ${b.bg}` }} />
                    </Fragment>
                  ))}
                </div>
                <div
                  aria-hidden="true"
                  style={{
                    flex: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-around',
                    gap: '4px',
                    padding: '10px 0',
                  }}
                >
                  {(v.lineRows || []).map((lr: any, $index: number) => (
                    <Fragment key={$index}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                        {(lr.tabs || []).map((lt: any, $index: number) => (
                          <Fragment key={$index}>
                            <span
                              className={lt.cls}
                              style={{
                                display: 'block',
                                minWidth: '18px',
                                boxSizing: 'border-box',
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: '11px',
                                fontWeight: '800',
                                lineHeight: '1.5',
                                color: '#FFFFFF',
                                background: lt.bg,
                                border: '1px solid rgba(255,255,255,.55)',
                                borderRadius: '6px',
                                padding: '0 4px',
                                textAlign: 'center',
                                textShadow: '0 1px 0 rgba(0,0,0,.45)',
                                opacity: lt.op,
                                boxShadow: lt.glow,
                              }}
                            >
                              {lt.n}
                            </span>
                          </Fragment>
                        ))}
                      </div>
                    </Fragment>
                  ))}
                </div>
                <div
                  style={{
                    position: 'relative',
                    flex: '1',
                    minWidth: '0',
                    padding: '8px',
                    borderRadius: '14px',
                    background: 'linear-gradient(180deg, #F1F4F7 0%, #9AA6B2 48%, #DDE3E9 100%)',
                    boxShadow: 'inset 0 2px 2px rgba(255,255,255,.8), inset 0 -2px 3px rgba(0,0,0,.25), 0 8px 18px rgba(0,0,0,.5)',
                  }}
                >
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: '2px',
                      top: '2px',
                      width: '5px',
                      height: '5px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle at 35% 35%, #FFFFFF, #6B7785)',
                      boxShadow: '0 1px 1px rgba(0,0,0,.4)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      right: '2px',
                      top: '2px',
                      width: '5px',
                      height: '5px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle at 35% 35%, #FFFFFF, #6B7785)',
                      boxShadow: '0 1px 1px rgba(0,0,0,.4)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: '2px',
                      bottom: '2px',
                      width: '5px',
                      height: '5px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle at 35% 35%, #FFFFFF, #6B7785)',
                      boxShadow: '0 1px 1px rgba(0,0,0,.4)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      right: '2px',
                      bottom: '2px',
                      width: '5px',
                      height: '5px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle at 35% 35%, #FFFFFF, #6B7785)',
                      boxShadow: '0 1px 1px rgba(0,0,0,.4)',
                    }}
                  />
                  <div
                    style={{
                      position: 'relative',
                      display: 'grid',
                      gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
                      gap: '4px',
                      background: '#05080B',
                      borderRadius: '9px',
                      padding: '4px',
                      overflow: 'hidden',
                      boxShadow: `0 0 0 2px ${v.T.trim}, inset 0 0 12px rgba(0,0,0,.9)`,
                    }}
                  >
                    {(v.cols || []).map((col: any, $index: number) => (
                      <Fragment key={$index}>
                        <div
                          style={{
                            position: 'relative',
                            height: 'calc(clamp(52px, min(11vw, 9.5vh), 88px) * 3)',
                            overflow: 'hidden',
                            borderRadius: '4px',
                            background: `linear-gradient(180deg, transparent calc(33.333% - 1px), rgba(27,39,51,.14) calc(33.333% - 1px) 33.333%, transparent 33.333% calc(66.666% - 1px), rgba(27,39,51,.14) calc(66.666% - 1px) 66.666%, transparent 66.666%), ${v.T.drum}`,
                            boxShadow: col.tease,
                          }}
                        >
                          {col.spinning ? (
                            <>
                              <div className="reelspin" style={{ display: 'flex', flexDirection: 'column' }}>
                                {(col.strip || []).map((c: any, $index: number) => (
                                  <Fragment key={$index}>
                                    <div
                                      style={{
                                        height: 'clamp(52px, min(11vw, 9.5vh), 88px)',
                                        flex: 'none',
                                        display: 'grid',
                                        placeItems: 'center',
                                      }}
                                    >
                                      <div style={{ position: 'relative' }}>
                                        {c.isGem ? (
                                          <>
                                            <svg
                                              aria-hidden="true"
                                              width="52"
                                              height="52"
                                              viewBox="0 0 24 24"
                                              style={{ display: 'block', width: 'clamp(28px, 6.5vw, 52px)', height: 'auto' }}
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
                                              width="52"
                                              height="52"
                                              viewBox="0 0 24 24"
                                              style={{ display: 'block', width: 'clamp(28px, 6.5vw, 52px)', height: 'auto' }}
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
                                        {c.isCane ? (
                                          <>
                                            <svg
                                              aria-hidden="true"
                                              width="52"
                                              height="52"
                                              viewBox="0 0 24 24"
                                              style={{ display: 'block', width: 'clamp(28px, 6.5vw, 52px)', height: 'auto' }}
                                            >
                                              <path
                                                d="M9 22V8a4 4 0 0 1 8 0v1.5"
                                                fill="none"
                                                stroke="#F1D9DC"
                                                strokeWidth="4"
                                                strokeLinecap="round"
                                              />
                                              <path
                                                d="M9 22V8a4 4 0 0 1 8 0v1.5"
                                                fill="none"
                                                stroke="#E33446"
                                                strokeWidth="4"
                                                strokeDasharray="2.4 2.6"
                                              />
                                            </svg>
                                          </>
                                        ) : null}
                                        {c.isGift ? (
                                          <>
                                            <svg
                                              aria-hidden="true"
                                              width="52"
                                              height="52"
                                              viewBox="0 0 24 24"
                                              style={{ display: 'block', width: 'clamp(28px, 6.5vw, 52px)', height: 'auto' }}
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
                                        {c.vSeven ? (
                                          <>
                                            <svg
                                              aria-hidden="true"
                                              width="52"
                                              height="52"
                                              viewBox="0 0 24 24"
                                              style={{
                                                display: 'block',
                                                width: 'clamp(30px, 7vw, 56px)',
                                                height: 'auto',
                                                overflow: 'visible',
                                              }}
                                            >
                                              <path
                                                d="M5 3.5h14v3.6L12.2 21H7.6l6.3-13.3H5z"
                                                transform="translate(.9 1.2)"
                                                fill="#000000"
                                                fillOpacity="0.25"
                                              />
                                              <path
                                                d="M5 3.5h14v3.6L12.2 21H7.6l6.3-13.3H5z"
                                                fill="none"
                                                stroke="#5A0A14"
                                                strokeWidth="3.2"
                                                strokeLinejoin="round"
                                              />
                                              <path
                                                d="M5 3.5h14v3.6L12.2 21H7.6l6.3-13.3H5z"
                                                fill={c.color}
                                                stroke="#FFD452"
                                                strokeWidth="1.3"
                                                strokeLinejoin="round"
                                              />
                                              <path
                                                d="M6.4 5.1h11"
                                                stroke="#FFFFFF"
                                                strokeOpacity="0.65"
                                                strokeWidth="1"
                                                strokeLinecap="round"
                                              />
                                              <path
                                                d="M15.6 7.4l-5 10.6"
                                                stroke="#FFFFFF"
                                                strokeOpacity="0.3"
                                                strokeWidth="0.9"
                                                strokeLinecap="round"
                                              />
                                            </svg>
                                          </>
                                        ) : null}
                                        {c.vStar ? (
                                          <>
                                            <svg
                                              aria-hidden="true"
                                              width="52"
                                              height="52"
                                              viewBox="0 0 24 24"
                                              style={{
                                                display: 'block',
                                                width: 'clamp(30px, 7vw, 56px)',
                                                height: 'auto',
                                                overflow: 'visible',
                                              }}
                                            >
                                              <polygon
                                                points="12.0,1.8 14.7,8.9 22.3,9.3 16.4,14.0 18.3,21.3 12.0,17.2 5.7,21.3 7.6,14.0 1.7,9.3 9.3,8.9"
                                                transform="translate(.7 1)"
                                                fill="#000000"
                                                fillOpacity="0.22"
                                              />
                                              <polygon
                                                points="12.0,1.8 14.7,8.9 22.3,9.3 16.4,14.0 18.3,21.3 12.0,17.2 5.7,21.3 7.6,14.0 1.7,9.3 9.3,8.9"
                                                fill={c.color}
                                                stroke={c.dark}
                                                strokeWidth="1.4"
                                                strokeLinejoin="round"
                                              />
                                              <path
                                                d="M12 12.6L12.0 1.8L14.7 8.9zM12 12.6L22.3 9.3L16.4 14.0zM12 12.6L18.3 21.3L12.0 17.2zM12 12.6L5.7 21.3L7.6 14.0zM12 12.6L1.7 9.3L9.3 8.9z"
                                                fill="#000000"
                                                fillOpacity="0.2"
                                              />
                                              <circle cx="9.6" cy="9.6" r="1.3" fill="#FFFFFF" fillOpacity="0.8" />
                                            </svg>
                                          </>
                                        ) : null}
                                        {c.vBar ? (
                                          <>
                                            <svg
                                              aria-hidden="true"
                                              width="70"
                                              height="44"
                                              viewBox="0 0 32 20"
                                              style={{
                                                display: 'block',
                                                width: 'clamp(40px, 9.5vw, 72px)',
                                                height: 'auto',
                                                overflow: 'visible',
                                              }}
                                            >
                                              <rect x="1.6" y="2.6" width="30" height="16.4" rx="3" fill="#000000" fillOpacity="0.22" />
                                              <rect
                                                x="1"
                                                y="1.6"
                                                width="30"
                                                height="16.4"
                                                rx="3"
                                                fill="#C9D3DC"
                                                stroke="#5B6672"
                                                strokeWidth="0.6"
                                              />
                                              <rect x="2.5" y="3.1" width="27" height="13.4" rx="2" fill="#12181F" />
                                              <rect x="4" y="4.3" width="24" height="1.1" rx="0.5" fill="#E0213A" />
                                              <rect x="4" y="14.2" width="24" height="1.1" rx="0.5" fill="#E0213A" />
                                              <text
                                                x="16"
                                                y="12.9"
                                                textAnchor="middle"
                                                fontFamily="Bungee, sans-serif"
                                                fontSize="7.4"
                                                fill="#FFFFFF"
                                                letterSpacing="0.4"
                                              >
                                                BAR
                                              </text>
                                              <path
                                                d="M2.4 2.6h27"
                                                stroke="#FFFFFF"
                                                strokeOpacity="0.8"
                                                strokeWidth="0.6"
                                                strokeLinecap="round"
                                              />
                                            </svg>
                                          </>
                                        ) : null}
                                        {c.vCoin ? (
                                          <>
                                            <svg
                                              aria-hidden="true"
                                              width="52"
                                              height="52"
                                              viewBox="0 0 24 24"
                                              style={{
                                                display: 'block',
                                                width: 'clamp(30px, 7vw, 54px)',
                                                height: 'auto',
                                                overflow: 'visible',
                                              }}
                                            >
                                              <circle cx="12" cy="13.2" r="10" fill="#9A6400" />
                                              <circle cx="12" cy="12" r="10" fill="#F5B800" stroke="#8A5A00" strokeWidth="0.9" />
                                              <circle cx="12" cy="12" r="7.4" fill="#FFCD2E" stroke="#C98A00" strokeWidth="0.9" />
                                              <text
                                                x="12"
                                                y="16.1"
                                                textAnchor="middle"
                                                fontFamily="'JetBrains Mono', monospace"
                                                fontWeight="800"
                                                fontSize="11.5"
                                                fill="#0E7A2E"
                                              >
                                                $
                                              </text>
                                              <path
                                                d="M5.6 8.6a7.6 7.6 0 0 1 5-3.8"
                                                fill="none"
                                                stroke="#FFFFFF"
                                                strokeOpacity="0.85"
                                                strokeWidth="1.3"
                                                strokeLinecap="round"
                                              />
                                            </svg>
                                          </>
                                        ) : null}
                                      </div>
                                    </div>
                                  </Fragment>
                                ))}
                              </div>
                            </>
                          ) : null}
                          {col.still ? (
                            <>
                              <div className="land" style={{ display: 'flex', flexDirection: 'column' }}>
                                {(col.cells || []).map((c: any, $index: number) => (
                                  <Fragment key={$index}>
                                    <div
                                      style={{
                                        height: 'clamp(52px, min(11vw, 9.5vh), 88px)',
                                        flex: 'none',
                                        display: 'grid',
                                        placeItems: 'center',
                                        background: c.bg,
                                        boxShadow: c.ring,
                                      }}
                                    >
                                      <div className={c.wcls} style={{ position: 'relative' }}>
                                        {c.isGem ? (
                                          <>
                                            <svg
                                              aria-hidden="true"
                                              width="52"
                                              height="52"
                                              viewBox="0 0 24 24"
                                              style={{ display: 'block', width: 'clamp(28px, 6.5vw, 52px)', height: 'auto' }}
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
                                              width="52"
                                              height="52"
                                              viewBox="0 0 24 24"
                                              style={{ display: 'block', width: 'clamp(28px, 6.5vw, 52px)', height: 'auto' }}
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
                                        {c.isCane ? (
                                          <>
                                            <svg
                                              aria-hidden="true"
                                              width="52"
                                              height="52"
                                              viewBox="0 0 24 24"
                                              style={{ display: 'block', width: 'clamp(28px, 6.5vw, 52px)', height: 'auto' }}
                                            >
                                              <path
                                                d="M9 22V8a4 4 0 0 1 8 0v1.5"
                                                fill="none"
                                                stroke="#F1D9DC"
                                                strokeWidth="4"
                                                strokeLinecap="round"
                                              />
                                              <path
                                                d="M9 22V8a4 4 0 0 1 8 0v1.5"
                                                fill="none"
                                                stroke="#E33446"
                                                strokeWidth="4"
                                                strokeDasharray="2.4 2.6"
                                              />
                                            </svg>
                                          </>
                                        ) : null}
                                        {c.isGift ? (
                                          <>
                                            <svg
                                              aria-hidden="true"
                                              width="52"
                                              height="52"
                                              viewBox="0 0 24 24"
                                              style={{ display: 'block', width: 'clamp(28px, 6.5vw, 52px)', height: 'auto' }}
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
                                        {c.vSeven ? (
                                          <>
                                            <svg
                                              aria-hidden="true"
                                              width="52"
                                              height="52"
                                              viewBox="0 0 24 24"
                                              style={{
                                                display: 'block',
                                                width: 'clamp(30px, 7vw, 56px)',
                                                height: 'auto',
                                                overflow: 'visible',
                                              }}
                                            >
                                              <path
                                                d="M5 3.5h14v3.6L12.2 21H7.6l6.3-13.3H5z"
                                                transform="translate(.9 1.2)"
                                                fill="#000000"
                                                fillOpacity="0.25"
                                              />
                                              <path
                                                d="M5 3.5h14v3.6L12.2 21H7.6l6.3-13.3H5z"
                                                fill="none"
                                                stroke="#5A0A14"
                                                strokeWidth="3.2"
                                                strokeLinejoin="round"
                                              />
                                              <path
                                                d="M5 3.5h14v3.6L12.2 21H7.6l6.3-13.3H5z"
                                                fill={c.color}
                                                stroke="#FFD452"
                                                strokeWidth="1.3"
                                                strokeLinejoin="round"
                                              />
                                              <path
                                                d="M6.4 5.1h11"
                                                stroke="#FFFFFF"
                                                strokeOpacity="0.65"
                                                strokeWidth="1"
                                                strokeLinecap="round"
                                              />
                                              <path
                                                d="M15.6 7.4l-5 10.6"
                                                stroke="#FFFFFF"
                                                strokeOpacity="0.3"
                                                strokeWidth="0.9"
                                                strokeLinecap="round"
                                              />
                                            </svg>
                                          </>
                                        ) : null}
                                        {c.vStar ? (
                                          <>
                                            <svg
                                              aria-hidden="true"
                                              width="52"
                                              height="52"
                                              viewBox="0 0 24 24"
                                              style={{
                                                display: 'block',
                                                width: 'clamp(30px, 7vw, 56px)',
                                                height: 'auto',
                                                overflow: 'visible',
                                              }}
                                            >
                                              <polygon
                                                points="12.0,1.8 14.7,8.9 22.3,9.3 16.4,14.0 18.3,21.3 12.0,17.2 5.7,21.3 7.6,14.0 1.7,9.3 9.3,8.9"
                                                transform="translate(.7 1)"
                                                fill="#000000"
                                                fillOpacity="0.22"
                                              />
                                              <polygon
                                                points="12.0,1.8 14.7,8.9 22.3,9.3 16.4,14.0 18.3,21.3 12.0,17.2 5.7,21.3 7.6,14.0 1.7,9.3 9.3,8.9"
                                                fill={c.color}
                                                stroke={c.dark}
                                                strokeWidth="1.4"
                                                strokeLinejoin="round"
                                              />
                                              <path
                                                d="M12 12.6L12.0 1.8L14.7 8.9zM12 12.6L22.3 9.3L16.4 14.0zM12 12.6L18.3 21.3L12.0 17.2zM12 12.6L5.7 21.3L7.6 14.0zM12 12.6L1.7 9.3L9.3 8.9z"
                                                fill="#000000"
                                                fillOpacity="0.2"
                                              />
                                              <circle cx="9.6" cy="9.6" r="1.3" fill="#FFFFFF" fillOpacity="0.8" />
                                            </svg>
                                          </>
                                        ) : null}
                                        {c.vBar ? (
                                          <>
                                            <svg
                                              aria-hidden="true"
                                              width="70"
                                              height="44"
                                              viewBox="0 0 32 20"
                                              style={{
                                                display: 'block',
                                                width: 'clamp(40px, 9.5vw, 72px)',
                                                height: 'auto',
                                                overflow: 'visible',
                                              }}
                                            >
                                              <rect x="1.6" y="2.6" width="30" height="16.4" rx="3" fill="#000000" fillOpacity="0.22" />
                                              <rect
                                                x="1"
                                                y="1.6"
                                                width="30"
                                                height="16.4"
                                                rx="3"
                                                fill="#C9D3DC"
                                                stroke="#5B6672"
                                                strokeWidth="0.6"
                                              />
                                              <rect x="2.5" y="3.1" width="27" height="13.4" rx="2" fill="#12181F" />
                                              <rect x="4" y="4.3" width="24" height="1.1" rx="0.5" fill="#E0213A" />
                                              <rect x="4" y="14.2" width="24" height="1.1" rx="0.5" fill="#E0213A" />
                                              <text
                                                x="16"
                                                y="12.9"
                                                textAnchor="middle"
                                                fontFamily="Bungee, sans-serif"
                                                fontSize="7.4"
                                                fill="#FFFFFF"
                                                letterSpacing="0.4"
                                              >
                                                BAR
                                              </text>
                                              <path
                                                d="M2.4 2.6h27"
                                                stroke="#FFFFFF"
                                                strokeOpacity="0.8"
                                                strokeWidth="0.6"
                                                strokeLinecap="round"
                                              />
                                            </svg>
                                          </>
                                        ) : null}
                                        {c.vCoin ? (
                                          <>
                                            <svg
                                              aria-hidden="true"
                                              width="52"
                                              height="52"
                                              viewBox="0 0 24 24"
                                              style={{
                                                display: 'block',
                                                width: 'clamp(30px, 7vw, 54px)',
                                                height: 'auto',
                                                overflow: 'visible',
                                              }}
                                            >
                                              <circle cx="12" cy="13.2" r="10" fill="#9A6400" />
                                              <circle cx="12" cy="12" r="10" fill="#F5B800" stroke="#8A5A00" strokeWidth="0.9" />
                                              <circle cx="12" cy="12" r="7.4" fill="#FFCD2E" stroke="#C98A00" strokeWidth="0.9" />
                                              <text
                                                x="12"
                                                y="16.1"
                                                textAnchor="middle"
                                                fontFamily="'JetBrains Mono', monospace"
                                                fontWeight="800"
                                                fontSize="11.5"
                                                fill="#0E7A2E"
                                              >
                                                $
                                              </text>
                                              <path
                                                d="M5.6 8.6a7.6 7.6 0 0 1 5-3.8"
                                                fill="none"
                                                stroke="#FFFFFF"
                                                strokeOpacity="0.85"
                                                strokeWidth="1.3"
                                                strokeLinecap="round"
                                              />
                                            </svg>
                                          </>
                                        ) : null}
                                      </div>
                                    </div>
                                  </Fragment>
                                ))}
                              </div>
                            </>
                          ) : null}
                          <div
                            aria-hidden="true"
                            style={{
                              position: 'absolute',
                              inset: '0',
                              pointerEvents: 'none',
                              background:
                                'linear-gradient(180deg, rgba(0,0,0,.5) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 80%, rgba(0,0,0,.5) 100%)',
                            }}
                          />
                        </div>
                      </Fragment>
                    ))}
                    {v.vidLineOn ? (
                      <>
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 100 60"
                          preserveAspectRatio="none"
                          style={{
                            position: 'absolute',
                            left: '4px',
                            top: '4px',
                            width: 'calc(100% - 8px)',
                            height: 'calc(100% - 8px)',
                            pointerEvents: 'none',
                            overflow: 'visible',
                          }}
                        >
                          {v.vidL0 ? (
                            <>
                              <polyline
                                points="10,30 30,30 50,30 70,30 90,30"
                                fill="none"
                                stroke={v.vidLineColor}
                                strokeOpacity="0.35"
                                strokeWidth="12"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vectorEffect="non-scaling-stroke"
                              />
                              <polyline
                                points="10,30 30,30 50,30 70,30 90,30"
                                fill="none"
                                stroke="#FFFFFF"
                                strokeWidth="6"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vectorEffect="non-scaling-stroke"
                              />
                              <polyline
                                points="10,30 30,30 50,30 70,30 90,30"
                                fill="none"
                                stroke={v.vidLineColor}
                                strokeWidth="3.5"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vectorEffect="non-scaling-stroke"
                              />
                            </>
                          ) : null}
                          {v.vidL1 ? (
                            <>
                              <polyline
                                points="10,10 30,10 50,10 70,10 90,10"
                                fill="none"
                                stroke={v.vidLineColor}
                                strokeOpacity="0.35"
                                strokeWidth="12"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vectorEffect="non-scaling-stroke"
                              />
                              <polyline
                                points="10,10 30,10 50,10 70,10 90,10"
                                fill="none"
                                stroke="#FFFFFF"
                                strokeWidth="6"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vectorEffect="non-scaling-stroke"
                              />
                              <polyline
                                points="10,10 30,10 50,10 70,10 90,10"
                                fill="none"
                                stroke={v.vidLineColor}
                                strokeWidth="3.5"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vectorEffect="non-scaling-stroke"
                              />
                            </>
                          ) : null}
                          {v.vidL2 ? (
                            <>
                              <polyline
                                points="10,50 30,50 50,50 70,50 90,50"
                                fill="none"
                                stroke={v.vidLineColor}
                                strokeOpacity="0.35"
                                strokeWidth="12"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vectorEffect="non-scaling-stroke"
                              />
                              <polyline
                                points="10,50 30,50 50,50 70,50 90,50"
                                fill="none"
                                stroke="#FFFFFF"
                                strokeWidth="6"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vectorEffect="non-scaling-stroke"
                              />
                              <polyline
                                points="10,50 30,50 50,50 70,50 90,50"
                                fill="none"
                                stroke={v.vidLineColor}
                                strokeWidth="3.5"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vectorEffect="non-scaling-stroke"
                              />
                            </>
                          ) : null}
                          {v.vidL3 ? (
                            <>
                              <polyline
                                points="10,10 30,30 50,50 70,30 90,10"
                                fill="none"
                                stroke={v.vidLineColor}
                                strokeOpacity="0.35"
                                strokeWidth="12"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vectorEffect="non-scaling-stroke"
                              />
                              <polyline
                                points="10,10 30,30 50,50 70,30 90,10"
                                fill="none"
                                stroke="#FFFFFF"
                                strokeWidth="6"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vectorEffect="non-scaling-stroke"
                              />
                              <polyline
                                points="10,10 30,30 50,50 70,30 90,10"
                                fill="none"
                                stroke={v.vidLineColor}
                                strokeWidth="3.5"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vectorEffect="non-scaling-stroke"
                              />
                            </>
                          ) : null}
                          {v.vidL4 ? (
                            <>
                              <polyline
                                points="10,50 30,30 50,10 70,30 90,50"
                                fill="none"
                                stroke={v.vidLineColor}
                                strokeOpacity="0.35"
                                strokeWidth="12"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vectorEffect="non-scaling-stroke"
                              />
                              <polyline
                                points="10,50 30,30 50,10 70,30 90,50"
                                fill="none"
                                stroke="#FFFFFF"
                                strokeWidth="6"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vectorEffect="non-scaling-stroke"
                              />
                              <polyline
                                points="10,50 30,30 50,10 70,30 90,50"
                                fill="none"
                                stroke={v.vidLineColor}
                                strokeWidth="3.5"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vectorEffect="non-scaling-stroke"
                              />
                            </>
                          ) : null}
                        </svg>
                      </>
                    ) : null}
                    <div
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        inset: '0',
                        pointerEvents: 'none',
                        background:
                          'linear-gradient(165deg, rgba(255,255,255,.22) 0%, rgba(255,255,255,0) 32%), linear-gradient(115deg, transparent 58%, rgba(255,255,255,.1) 58% 61%, transparent 61% 64%, rgba(255,255,255,.07) 64% 65%, transparent 65%)',
                      }}
                    />
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  style={{
                    flex: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-around',
                    gap: '4px',
                    padding: '10px 0',
                  }}
                >
                  {(v.lineRows || []).map((lr: any, $index: number) => (
                    <Fragment key={$index}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                        {(lr.tabs || []).map((lt: any, $index: number) => (
                          <Fragment key={$index}>
                            <span
                              className={lt.cls}
                              style={{
                                display: 'block',
                                minWidth: '18px',
                                boxSizing: 'border-box',
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: '11px',
                                fontWeight: '800',
                                lineHeight: '1.5',
                                color: '#FFFFFF',
                                background: lt.bg,
                                border: '1px solid rgba(255,255,255,.55)',
                                borderRadius: '6px',
                                padding: '0 4px',
                                textAlign: 'center',
                                textShadow: '0 1px 0 rgba(0,0,0,.45)',
                                opacity: lt.op,
                                boxShadow: lt.glow,
                              }}
                            >
                              {lt.n}
                            </span>
                          </Fragment>
                        ))}
                      </div>
                    </Fragment>
                  ))}
                </div>
                <div
                  aria-hidden="true"
                  className={v.bulbWrap}
                  style={{
                    flex: 'none',
                    width: '14px',
                    padding: '8px 0',
                    borderRadius: '99px',
                    background: 'linear-gradient(90deg, #05080B, #1A2733 50%, #05080B)',
                    border: `1px solid ${v.T.neon}`,
                    boxShadow: `0 0 10px ${v.T.neonGlow}`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  {(v.sideBulbs || []).map((b: any, $index: number) => (
                    <Fragment key={$index}>
                      <div className={b.cls} style={{ background: b.bg, boxShadow: `0 0 8px ${b.bg}` }} />
                    </Fragment>
                  ))}
                </div>
              </div>
              <div
                className="m-hide"
                aria-hidden="true"
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  height: '26px',
                  borderRadius: '8px',
                  background: '#070203',
                  border: '2px solid #2A1F22',
                  boxShadow: 'inset 0 2px 8px rgba(0,0,0,.8)',
                }}
              >
                <div
                  className="vticker"
                  style={{
                    position: 'absolute',
                    left: '0',
                    top: '0',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    whiteSpace: 'nowrap',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '12px',
                    fontWeight: '800',
                    letterSpacing: '2px',
                    color: '#FFB547',
                    textShadow: '0 0 6px rgba(255,181,71,.85)',
                  }}
                >
                  <span style={{ paddingRight: '40px' }}>{v.tickerText}</span>
                  <span style={{ paddingRight: '40px' }}>{v.tickerText}</span>
                </div>
                <div
                  style={{
                    position: 'absolute',
                    inset: '0',
                    pointerEvents: 'none',
                    backgroundImage: 'radial-gradient(circle, transparent 0.8px, rgba(7,2,3,.55) 1.2px)',
                    backgroundSize: '3px 3px',
                  }}
                />
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <div
                  style={{
                    flex: '1 1 0',
                    minWidth: '0',
                    background: '#070203',
                    border: '2px solid #2A1F22',
                    borderRadius: '10px',
                    padding: '6px 10px',
                    boxShadow: 'inset 0 2px 8px rgba(0,0,0,.8)',
                  }}
                >
                  <div style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '2px', color: '#C9A9AE' }}>CREDIT</div>
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 'clamp(16px, 3vw, 22px)',
                      fontWeight: '800',
                      color: '#FF3B3B',
                      textShadow: '0 0 8px rgba(255,59,59,.8)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {v.ledCredit}
                  </div>
                </div>
                <div
                  style={{
                    flex: '1 1 0',
                    minWidth: '0',
                    background: '#070203',
                    border: '2px solid #2A1F22',
                    borderRadius: '10px',
                    padding: '6px 10px',
                    boxShadow: 'inset 0 2px 8px rgba(0,0,0,.8)',
                  }}
                >
                  <div style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '2px', color: '#C9A9AE' }}>WIN</div>
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 'clamp(16px, 3vw, 22px)',
                      fontWeight: '800',
                      color: '#FF3B3B',
                      textShadow: '0 0 8px rgba(255,59,59,.8)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {v.ledWin}
                  </div>
                </div>
                <div
                  style={{
                    flex: '1 1 0',
                    minWidth: '0',
                    background: '#070203',
                    border: '2px solid #2A1F22',
                    borderRadius: '10px',
                    padding: '6px 10px',
                    boxShadow: 'inset 0 2px 8px rgba(0,0,0,.8)',
                  }}
                >
                  <div style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '2px', color: '#C9A9AE' }}>LINES</div>
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 'clamp(16px, 3vw, 22px)',
                      fontWeight: '800',
                      color: '#FF3B3B',
                      textShadow: '0 0 8px rgba(255,59,59,.8)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    5
                  </div>
                </div>
              </div>
              <div
                className="video-panel"
                aria-live="polite"
                style={{
                  minHeight: '120px',
                  background: v.T.bg,
                  border: `2px solid ${v.T.line}`,
                  borderRadius: '12px',
                  padding: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  gap: '6px',
                  boxShadow: 'inset 0 2px 10px rgba(0,0,0,.5)',
                }}
              >
                {v.rollReady ? (
                  <>
                    <div style={{ fontSize: '12px', color: v.T.muted, textTransform: 'uppercase', letterSpacing: '1px' }}>Task banked</div>
                    <div style={{ fontSize: '17px', fontWeight: '600', color: v.T.text, maxWidth: '460px', overflowWrap: 'anywhere' }}>
                      {v.rollTask}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px' }}>
                      {(v.rollChips || []).map((k: any, $index: number) => (
                        <Fragment key={$index}>
                          <span
                            style={{
                              fontSize: '12px',
                              fontWeight: '700',
                              color: k.color,
                              border: `1px solid ${k.color}`,
                              borderRadius: '99px',
                              padding: '3px 10px',
                            }}
                          >
                            {k.text}
                          </span>
                        </Fragment>
                      ))}
                    </div>
                    <div style={{ fontSize: '12px', color: v.T.muted }}>Hit SPIN to play</div>
                  </>
                ) : null}
                {v.rollSpinning ? (
                  <>
                    <div style={{ fontFamily: 'Bungee, sans-serif', fontSize: '26px', color: v.T.accText }}>Good luck…</div>
                  </>
                ) : null}
                {v.rollDone ? (
                  <>
                    <div className="pop" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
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
                            <span style={{ position: 'relative' }}>
                              {v.notXmas ? (
                                <>
                                  <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" style={{ display: 'block' }}>
                                    <path d="M6 3h12l4 6-10 12L2 9z" fill={v.resGemColor} />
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
                              {v.isXmas ? (
                                <>
                                  <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" style={{ display: 'block' }}>
                                    <circle cx="12" cy="14" r="8" fill={v.resGemColor} />
                                    <rect x="9.5" y="3.5" width="5" height="3.5" rx="1" fill="#FFD452" />
                                    <path
                                      d="M4.5 12.5c3.5 2 11.5 2 15 0"
                                      stroke="#FFFFFF"
                                      strokeOpacity="0.55"
                                      strokeWidth="1.3"
                                      fill="none"
                                    />
                                    <path
                                      d="M5 16.5c3.5 1.6 10.5 1.6 14 0"
                                      stroke="#FFFFFF"
                                      strokeOpacity="0.35"
                                      strokeWidth="1"
                                      fill="none"
                                    />
                                    <circle cx="8.8" cy="10.8" r="1.7" fill="#FFFFFF" fillOpacity="0.75" />
                                  </svg>
                                </>
                              ) : null}
                              <svg
                                aria-hidden="true"
                                className="tw"
                                width="11"
                                height="11"
                                viewBox="0 0 24 24"
                                style={{ position: 'absolute', top: '-3px', right: '-4px' }}
                              >
                                <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="#FFFFFF" />
                              </svg>
                            </span>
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
                      <div style={{ fontSize: '12px', color: v.T.muted }}>{v.resDetail}</div>
                    </div>
                  </>
                ) : null}
              </div>
            </div>
            <div
              className="m-dock video-deck"
              style={{
                marginTop: '14px',
                background: v.T.deck,
                borderTop: '2px solid rgba(255,255,255,.18)',
                padding: '16px 18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '28px',
                minHeight: '104px',
                boxSizing: 'border-box',
              }}
            >
              <div
                aria-hidden="true"
                className="vgrille"
                style={{
                  flex: 'none',
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  border: '3px solid #9AA6B2',
                  background:
                    'radial-gradient(circle, #05080B 1.3px, transparent 1.7px) 0 0 / 6px 6px, radial-gradient(circle at 50% 40%, #2A3B4C, #0B121A)',
                  boxShadow: 'inset 0 3px 8px rgba(0,0,0,.8), 0 2px 0 rgba(255,255,255,.15)',
                }}
              />
              {v.rollReady ? (
                <>
                  <button
                    onClick={v.pull}
                    className="readyg"
                    style={{
                      width: '92px',
                      height: '92px',
                      borderRadius: '50%',
                      border: `4px solid ${v.T.trim}`,
                      background: v.T.btn,
                      color: v.T.onAcc,
                      fontFamily: 'Bungee, sans-serif',
                      fontSize: '20px',
                      boxShadow: 'inset 0 -6px 10px rgba(0,0,0,.35), 0 6px 0 rgba(0,0,0,.35)',
                    }}
                  >
                    Spin
                  </button>
                </>
              ) : null}
              {v.rollSpinning ? (
                <>
                  <button
                    disabled={true}
                    style={{
                      width: '92px',
                      height: '92px',
                      borderRadius: '50%',
                      border: `4px solid ${v.T.trim}`,
                      background: v.T.btn,
                      color: v.T.onAcc,
                      fontFamily: 'Bungee, sans-serif',
                      fontSize: '20px',
                      opacity: '.55',
                      transform: 'translateY(4px)',
                      boxShadow: 'inset 0 -3px 6px rgba(0,0,0,.35)',
                    }}
                  >
                    Spin
                  </button>
                </>
              ) : null}
              {v.rollDone ? (
                <>
                  <button
                    onClick={v.collect}
                    className="readyg"
                    style={{
                      minHeight: '64px',
                      padding: '0 34px',
                      borderRadius: '99px',
                      border: `4px solid ${v.T.trim}`,
                      background: v.T.btn,
                      color: v.T.onAcc,
                      fontFamily: 'Bungee, sans-serif',
                      fontSize: '20px',
                      boxShadow: 'inset 0 -6px 10px rgba(0,0,0,.35), 0 6px 0 rgba(0,0,0,.35)',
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
                </>
              ) : null}
              <div
                aria-hidden="true"
                className="vgrille"
                style={{
                  flex: 'none',
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  border: '3px solid #9AA6B2',
                  background:
                    'radial-gradient(circle, #05080B 1.3px, transparent 1.7px) 0 0 / 6px 6px, radial-gradient(circle at 50% 40%, #2A3B4C, #0B121A)',
                  boxShadow: 'inset 0 3px 8px rgba(0,0,0,.8), 0 2px 0 rgba(255,255,255,.15)',
                }}
              />
            </div>
            <div
              className="m-hide"
              aria-hidden="true"
              style={{
                position: 'relative',
                margin: '0 auto 16px',
                width: '58%',
                height: '30px',
                background: '#05080B',
                border: '3px solid #9AA6B2',
                borderTop: '0',
                borderRadius: '0 0 18px 18px',
                boxShadow: 'inset 0 10px 12px rgba(0,0,0,.85)',
                overflow: 'hidden',
              }}
            >
              {(v.trayCoins || []).map((tc: any, $index: number) => (
                <Fragment key={$index}>
                  <div
                    className="pop"
                    style={{
                      position: 'absolute',
                      bottom: `${tc.b}px`,
                      left: `${tc.l}%`,
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      background: tc.bg,
                      border: `2px solid ${tc.bd}`,
                      boxSizing: 'border-box',
                    }}
                  />
                </Fragment>
              ))}
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}
