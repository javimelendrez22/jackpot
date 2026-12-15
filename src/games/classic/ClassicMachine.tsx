// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import { Fragment } from 'react';
import './classic.css';
import type { V } from '../../app/viewTypes';

export function ClassicMachine({ v }: { v: V }) {
  return (
    <>
      {v.isClassic ? (
        <>
          <div
            className={v.machineCls}
            style={{
              width: '440px',
              maxWidth: 'calc(100vw - 92px)',
              display: 'flex',
              flexDirection: 'column',
              filter: 'drop-shadow(0 30px 40px rgba(0,0,0,.6))',
            }}
          >
            <div aria-hidden="true" style={{ alignSelf: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div
                className="readyg"
                style={{
                  position: 'relative',
                  width: '40px',
                  height: '26px',
                  borderRadius: '20px 20px 3px 3px',
                  background: `radial-gradient(circle at 50% 80%, #FFFFFF 0, ${v.T.candle} 40%, ${v.T.candle} 72%, #3A0A14 120%)`,
                  boxShadow: `0 0 18px ${v.T.candle}`,
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    left: '8px',
                    top: '4px',
                    width: '7px',
                    height: '11px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,.6)',
                  }}
                />
              </div>
              <div
                style={{
                  width: '50px',
                  height: '9px',
                  borderRadius: '2px',
                  background: 'repeating-linear-gradient(90deg, #6B7785 0 2px, #F1F4F7 2px 5px, #AEB8C2 5px 6px)',
                  boxShadow: '0 2px 3px rgba(0,0,0,.5)',
                }}
              />
              <div
                style={{
                  width: '70px',
                  height: '8px',
                  borderRadius: '5px 5px 0 0',
                  background: 'linear-gradient(180deg, #F1F4F7, #8E9AA6)',
                }}
              />
            </div>
            <div
              className={`classic-arch ${v.bulbWrap}`}
              style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '2 / 1',
                boxSizing: 'border-box',
                padding: '6px 6px 0',
                borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
                background: 'linear-gradient(180deg, #FFFFFF 0%, #B8C2CC 30%, #6B7785 70%, #C9D3DC 100%)',
                boxShadow: `0 -4px 26px ${v.T.neonGlow}`,
              }}
            >
              <div
                style={{
                  height: '100%',
                  boxSizing: 'border-box',
                  padding: '22px 22px 0',
                  borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
                  background: 'linear-gradient(180deg, #1A1B22 0%, #0B0B0E 100%)',
                  boxShadow: 'inset 0 3px 8px rgba(0,0,0,.9)',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    height: '100%',
                    boxSizing: 'border-box',
                    paddingBottom: '12px',
                    borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    gap: '4px',
                    textAlign: 'center',
                    background: `repeating-conic-gradient(from -90deg at 50% 100%, ${v.T.decal1} 0deg 6deg, rgba(0,0,0,0) 6deg 12deg), radial-gradient(ellipse at 50% 100%, #2A1E26 0%, #0B0B0E 72%)`,
                    boxShadow: `inset 0 0 0 2px ${v.T.neon}, inset 0 0 24px ${v.T.neonGlow}`,
                  }}
                >
                  <div
                    aria-hidden="true"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '10px',
                      fontWeight: '800',
                      letterSpacing: '3px',
                      color: '#FFDF6B',
                    }}
                  >
                    <svg width="10" height="10" viewBox="0 0 24 24" style={{ display: 'block' }}>
                      <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="#FFDF6B" />
                    </svg>
                    CLASSIC
                    <svg width="10" height="10" viewBox="0 0 24 24" style={{ display: 'block' }}>
                      <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="#FFDF6B" />
                    </svg>
                  </div>
                  <div
                    style={{
                      fontFamily: 'Bungee, sans-serif',
                      fontSize: 'clamp(24px, 6.5vw, 38px)',
                      lineHeight: '1',
                      color: v.T.accText,
                      textShadow: `0 2px 0 #000000, 0 3px 0 rgba(0,0,0,.6), 0 0 16px ${v.T.accGlow2}`,
                    }}
                  >
                    Jackpot
                  </div>
                  <div style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '3px', color: '#C9D3DC' }}>3 REELS · ONE LINE</div>
                </div>
              </div>
              {(v.archBulbs || []).map((b: any, $index: number) => (
                <Fragment key={$index}>
                  <div
                    className={b.cls}
                    style={{
                      position: 'absolute',
                      left: `calc(50% + ${b.c} * (50% - 17px))`,
                      top: `calc(100% - ${b.s} * (100% - 17px))`,
                      width: '11px',
                      height: '11px',
                      margin: '-5.5px 0 0 -5.5px',
                      background: b.bg,
                      boxShadow: `0 0 9px ${b.bg}, inset 0 -2px 2px rgba(0,0,0,.3)`,
                    }}
                  />
                </Fragment>
              ))}
            </div>
            <div
              aria-hidden="true"
              style={{
                position: 'relative',
                zIndex: '1',
                height: '18px',
                margin: '0 -10px',
                borderRadius: '6px',
                boxSizing: 'border-box',
                padding: '0 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: 'linear-gradient(180deg, #FFFFFF 0%, #C9D3DC 28%, #6B7785 72%, #AEB8C2 100%)',
                boxShadow: '0 4px 8px rgba(0,0,0,.55)',
              }}
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 55%, #3A4450 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,.5)',
                }}
              />
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 55%, #3A4450 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,.5)',
                }}
              />
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 55%, #3A4450 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,.5)',
                }}
              />
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 55%, #3A4450 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,.5)',
                }}
              />
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 55%, #3A4450 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,.5)',
                }}
              />
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 55%, #3A4450 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,.5)',
                }}
              />
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 55%, #3A4450 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,.5)',
                }}
              />
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 55%, #3A4450 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,.5)',
                }}
              />
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 55%, #3A4450 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,.5)',
                }}
              />
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 55%, #3A4450 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,.5)',
                }}
              />
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 55%, #3A4450 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,.5)',
                }}
              />
            </div>
            <div
              style={{
                position: 'relative',
                background:
                  'radial-gradient(ellipse at 50% 0%, rgba(255,255,255,.07) 0%, rgba(0,0,0,0) 60%), repeating-linear-gradient(135deg, rgba(255,255,255,.025) 0 2px, rgba(0,0,0,0) 2px 9px), linear-gradient(180deg, #1C1C23 0%, #0B0B0E 100%)',
                padding: '18px 22px 14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '0',
                  top: '0',
                  bottom: '0',
                  width: '12px',
                  background:
                    'linear-gradient(180deg, rgba(255,255,255,.3), rgba(0,0,0,.3)), repeating-linear-gradient(90deg, #5B6772 0 1px, #E6EBF0 1px 3px, #9AA6B2 3px 4px)',
                  boxShadow: `2px 0 0 ${v.T.neon}, 4px 0 10px ${v.T.neonGlow}`,
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  right: '0',
                  top: '0',
                  bottom: '0',
                  width: '12px',
                  background:
                    'linear-gradient(180deg, rgba(255,255,255,.3), rgba(0,0,0,.3)), repeating-linear-gradient(90deg, #5B6772 0 1px, #E6EBF0 1px 3px, #9AA6B2 3px 4px)',
                  boxShadow: `-2px 0 0 ${v.T.neon}, -4px 0 10px ${v.T.neonGlow}`,
                }}
              />
              <div
                className={v.rollDone ? 'm-hide' : ''}
                style={{
                  position: 'relative',
                  marginTop: '6px',
                  borderRadius: '10px',
                  padding: '3px',
                  background: 'linear-gradient(180deg, #FFE68A 0%, #C9961F 50%, #FFE68A 100%)',
                  boxShadow: '0 3px 8px rgba(0,0,0,.6)',
                }}
              >
                <div
                  className="classic-pay"
                  style={{
                    position: 'relative',
                    borderRadius: '8px',
                    padding: '16px 18px 10px',
                    background: 'linear-gradient(180deg, #1E1016 0%, #0B0608 100%)',
                    boxShadow: 'inset 0 0 14px rgba(0,0,0,.9)',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: '-12px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      whiteSpace: 'nowrap',
                      fontFamily: 'Bungee, sans-serif',
                      fontSize: '11px',
                      letterSpacing: '2px',
                      color: '#2A1A00',
                      background: 'linear-gradient(180deg, #FFF1B0 0%, #E0A100 100%)',
                      borderRadius: '99px',
                      padding: '3px 12px',
                      boxShadow: '0 2px 4px rgba(0,0,0,.6)',
                    }}
                  >
                    Pay table
                  </div>
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: '5px',
                      top: '5px',
                      width: '7px',
                      height: '7px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 50%, #3A4450 100%)',
                      boxShadow: '0 1px 1px rgba(0,0,0,.6)',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '1px',
                        right: '1px',
                        top: '3px',
                        height: '1px',
                        background: '#3A4450',
                        transform: 'rotate(35deg)',
                      }}
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      right: '5px',
                      top: '5px',
                      width: '7px',
                      height: '7px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 50%, #3A4450 100%)',
                      boxShadow: '0 1px 1px rgba(0,0,0,.6)',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '1px',
                        right: '1px',
                        top: '3px',
                        height: '1px',
                        background: '#3A4450',
                        transform: 'rotate(35deg)',
                      }}
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: '5px',
                      bottom: '5px',
                      width: '7px',
                      height: '7px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 50%, #3A4450 100%)',
                      boxShadow: '0 1px 1px rgba(0,0,0,.6)',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '1px',
                        right: '1px',
                        top: '3px',
                        height: '1px',
                        background: '#3A4450',
                        transform: 'rotate(35deg)',
                      }}
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      right: '5px',
                      bottom: '5px',
                      width: '7px',
                      height: '7px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 50%, #3A4450 100%)',
                      boxShadow: '0 1px 1px rgba(0,0,0,.6)',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '1px',
                        right: '1px',
                        top: '3px',
                        height: '1px',
                        background: '#3A4450',
                        transform: 'rotate(35deg)',
                      }}
                    />
                  </span>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '12px',
                      fontWeight: '700',
                      color: '#F4F0E6',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                      <span style={{ color: '#FF5A5A' }}>7 7 7</span>
                      <span aria-hidden="true" style={{ flex: '1', minWidth: '8px', borderBottom: '2px dotted rgba(244,240,230,.25)' }} />
                      <span style={{ color: '#FFDF6B' }}>10× + gem</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                      <span>Any three alike</span>
                      <span aria-hidden="true" style={{ flex: '1', minWidth: '8px', borderBottom: '2px dotted rgba(244,240,230,.25)' }} />
                      <span style={{ color: '#FFDF6B' }}>5× + gem</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                      <span>Any pair, not 7s</span>
                      <span aria-hidden="true" style={{ flex: '1', minWidth: '8px', borderBottom: '2px dotted rgba(244,240,230,.25)' }} />
                      <span style={{ color: '#FFDF6B' }}>2× + gem</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                      <span>Any $ on the line</span>
                      <span aria-hidden="true" style={{ flex: '1', minWidth: '8px', borderBottom: '2px dotted rgba(244,240,230,.25)' }} />
                      <span style={{ color: '#FFDF6B' }}>1× + gem</span>
                    </div>
                  </div>
                </div>
              </div>
              <div aria-hidden="true" style={{ display: 'flex', justifyContent: 'center', gap: '18px' }}>
                {(v.classicLamps || []).map((lp: any, $index: number) => (
                  <Fragment key={$index}>
                    <span
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '10px',
                        fontWeight: '800',
                        letterSpacing: '2px',
                        color: '#C9D3DC',
                      }}
                    >
                      <span
                        className={lp.cls}
                        style={{
                          width: '11px',
                          height: '11px',
                          borderRadius: '50%',
                          border: '1px solid #5B6772',
                          background: lp.bg,
                          boxShadow: lp.glow,
                        }}
                      />
                      {lp.t}
                    </span>
                  </Fragment>
                ))}
              </div>
              <div
                style={{
                  position: 'relative',
                  padding: '10px 20px',
                  borderRadius: '14px',
                  background: 'linear-gradient(180deg, #F1F4F7 0%, #AEB8C2 40%, #5B6772 60%, #C9D3DC 100%)',
                  boxShadow: '0 4px 10px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.8)',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '6px',
                    top: '6px',
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 50%, #3A4450 100%)',
                    boxShadow: '0 1px 1px rgba(0,0,0,.6)',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      left: '1px',
                      right: '1px',
                      top: '3px',
                      height: '1px',
                      background: '#3A4450',
                      transform: 'rotate(35deg)',
                    }}
                  />
                </span>
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    right: '6px',
                    top: '6px',
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 50%, #3A4450 100%)',
                    boxShadow: '0 1px 1px rgba(0,0,0,.6)',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      left: '1px',
                      right: '1px',
                      top: '3px',
                      height: '1px',
                      background: '#3A4450',
                      transform: 'rotate(35deg)',
                    }}
                  />
                </span>
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '6px',
                    bottom: '6px',
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 50%, #3A4450 100%)',
                    boxShadow: '0 1px 1px rgba(0,0,0,.6)',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      left: '1px',
                      right: '1px',
                      top: '3px',
                      height: '1px',
                      background: '#3A4450',
                      transform: 'rotate(35deg)',
                    }}
                  />
                </span>
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    right: '6px',
                    bottom: '6px',
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 50%, #3A4450 100%)',
                    boxShadow: '0 1px 1px rgba(0,0,0,.6)',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      left: '1px',
                      right: '1px',
                      top: '3px',
                      height: '1px',
                      background: '#3A4450',
                      transform: 'rotate(35deg)',
                    }}
                  />
                </span>
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '4px',
                    top: '50%',
                    marginTop: '-8px',
                    width: '0',
                    height: '0',
                    borderTop: '8px solid transparent',
                    borderBottom: '8px solid transparent',
                    borderLeft: '11px solid #FF2D2D',
                    filter: 'drop-shadow(0 0 4px #FF2D2D)',
                  }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    right: '4px',
                    top: '50%',
                    marginTop: '-8px',
                    width: '0',
                    height: '0',
                    borderTop: '8px solid transparent',
                    borderBottom: '8px solid transparent',
                    borderRight: '11px solid #FF2D2D',
                    filter: 'drop-shadow(0 0 4px #FF2D2D)',
                  }}
                />
                <div
                  style={{
                    position: 'relative',
                    background: '#000000',
                    border: '6px solid #2A2A30',
                    borderRadius: '10px',
                    padding: '8px',
                    boxShadow: 'inset 0 0 18px rgba(0,0,0,.9)',
                  }}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px' }}>
                    {(v.ccols || []).map((col: any, $index: number) => (
                      <Fragment key={$index}>
                        <div
                          style={{
                            position: 'relative',
                            height: 'calc(clamp(64px, min(13vw, 12vh), 104px) * 2)',
                            overflow: 'hidden',
                            borderRadius: '6px',
                            background: v.T.drum,
                            boxShadow: col.tease,
                          }}
                        >
                          <div style={{ marginTop: 'calc(clamp(64px, min(13vw, 12vh), 104px) * -0.5)' }}>
                            {col.spinning ? (
                              <>
                                <div className="reelspin" style={{ display: 'flex', flexDirection: 'column' }}>
                                  {(col.strip || []).map((c: any, $index: number) => (
                                    <Fragment key={$index}>
                                      <div
                                        style={{
                                          height: 'clamp(64px, min(13vw, 12vh), 104px)',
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
                                          {c.isText ? (
                                            <>
                                              <span
                                                style={{
                                                  fontFamily: "'JetBrains Mono', monospace",
                                                  fontWeight: '800',
                                                  fontSize: c.fs,
                                                  color: c.color,
                                                }}
                                              >
                                                {c.g}
                                              </span>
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
                                          height: 'clamp(64px, min(13vw, 12vh), 104px)',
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
                                          {c.isText ? (
                                            <>
                                              <span
                                                style={{
                                                  fontFamily: "'JetBrains Mono', monospace",
                                                  fontWeight: '800',
                                                  fontSize: c.fs,
                                                  color: c.color,
                                                }}
                                              >
                                                {c.g}
                                              </span>
                                            </>
                                          ) : null}
                                        </div>
                                      </div>
                                    </Fragment>
                                  ))}
                                </div>
                              </>
                            ) : null}
                          </div>
                          <div
                            aria-hidden="true"
                            style={{
                              position: 'absolute',
                              inset: '0',
                              pointerEvents: 'none',
                              background:
                                'linear-gradient(180deg, rgba(0,0,0,.6) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 70%, rgba(0,0,0,.6) 100%)',
                            }}
                          />
                        </div>
                      </Fragment>
                    ))}
                  </div>
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: '0',
                      right: '0',
                      top: '50%',
                      height: '3px',
                      marginTop: '-1.5px',
                      background: '#FF2D2D',
                      boxShadow: '0 0 10px #FF2D2D',
                      opacity: '.9',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: '0',
                      pointerEvents: 'none',
                      borderRadius: '4px',
                      background: 'linear-gradient(165deg, rgba(255,255,255,.2) 0%, rgba(255,255,255,0) 34%)',
                    }}
                  />
                </div>
              </div>
              <div className="classic-leds" style={{ display: 'flex', gap: '8px' }}>
                <div
                  style={{
                    flex: '1 1 0',
                    minWidth: '0',
                    background: '#070203',
                    border: '2px solid #2A1F22',
                    borderRadius: '8px',
                    padding: '5px 8px',
                    boxShadow: 'inset 0 2px 8px rgba(0,0,0,.8)',
                  }}
                >
                  <div style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '2px', color: '#C9A9AE' }}>CREDIT</div>
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 'clamp(15px, 3vw, 20px)',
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
                    borderRadius: '8px',
                    padding: '5px 8px',
                    boxShadow: 'inset 0 2px 8px rgba(0,0,0,.8)',
                  }}
                >
                  <div style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '2px', color: '#C9A9AE' }}>WIN</div>
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 'clamp(15px, 3vw, 20px)',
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
                    borderRadius: '8px',
                    padding: '5px 8px',
                    boxShadow: 'inset 0 2px 8px rgba(0,0,0,.8)',
                  }}
                >
                  <div style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '2px', color: '#C9A9AE' }}>LINE</div>
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 'clamp(15px, 3vw, 20px)',
                      fontWeight: '800',
                      color: '#FF3B3B',
                      textShadow: '0 0 8px rgba(255,59,59,.8)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    1
                  </div>
                </div>
              </div>
              <div
                aria-live="polite"
                style={{
                  minHeight: '96px',
                  background: '#000000',
                  border: '2px solid #2A2A30',
                  borderRadius: '8px',
                  padding: '10px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  gap: '6px',
                }}
              >
                {v.rollReady ? (
                  <>
                    <div style={{ fontSize: '12px', color: '#C9D3DC', textTransform: 'uppercase', letterSpacing: '1px' }}>Task banked</div>
                    <div style={{ fontSize: '16px', fontWeight: '600', color: '#FFFFFF', overflowWrap: 'anywhere' }}>{v.rollTask}</div>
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
                  </>
                ) : null}
                {v.rollSpinning ? (
                  <>
                    <div style={{ fontFamily: 'Bungee, sans-serif', fontSize: '24px', color: '#FFDF6B' }}>Good luck…</div>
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
              <div
                className="m-dock classic-dock"
                style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '52px' }}
              >
                {v.rollReady ? (
                  <>
                    <div
                      style={{
                        fontFamily: 'Bungee, sans-serif',
                        fontSize: '14px',
                        color: '#FFDF6B',
                        background: '#2A1E00',
                        border: '2px solid #FFDF6B',
                        borderRadius: '6px',
                        padding: '9px 14px',
                        boxShadow: '0 0 12px rgba(255,223,107,.45)',
                      }}
                    >
                      Pull the lever to play
                    </div>
                  </>
                ) : null}
                {v.rollSpinning ? (
                  <>
                    <div
                      style={{
                        fontFamily: 'Bungee, sans-serif',
                        fontSize: '14px',
                        color: '#8C7A3E',
                        background: '#161000',
                        border: '2px solid #5A4C1E',
                        borderRadius: '6px',
                        padding: '9px 14px',
                      }}
                    >
                      Reels spinning
                    </div>
                  </>
                ) : null}
                {v.rollDone ? (
                  <>
                    <button
                      onClick={v.collect}
                      className="readyg"
                      style={{
                        minHeight: '50px',
                        padding: '0 24px',
                        borderRadius: '8px',
                        border: '2px solid #FFFFFF',
                        background: v.T.btn,
                        color: v.T.onAcc,
                        fontFamily: 'Bungee, sans-serif',
                        fontSize: '16px',
                      }}
                    >
                      {v.collectLabel}
                    </button>
                  </>
                ) : null}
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
            </div>
            <div
              aria-hidden="true"
              style={{
                position: 'relative',
                zIndex: '1',
                height: '12px',
                margin: '0 -10px',
                borderRadius: '6px',
                boxSizing: 'border-box',
                padding: '0 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: 'linear-gradient(180deg, #FFFFFF 0%, #C9D3DC 28%, #6B7785 72%, #AEB8C2 100%)',
                boxShadow: '0 4px 8px rgba(0,0,0,.55)',
              }}
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 55%, #3A4450 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,.5)',
                }}
              />
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 55%, #3A4450 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,.5)',
                }}
              />
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 55%, #3A4450 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,.5)',
                }}
              />
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 55%, #3A4450 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,.5)',
                }}
              />
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 55%, #3A4450 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,.5)',
                }}
              />
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 55%, #3A4450 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,.5)',
                }}
              />
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 55%, #3A4450 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,.5)',
                }}
              />
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 55%, #3A4450 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,.5)',
                }}
              />
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 55%, #3A4450 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,.5)',
                }}
              />
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 55%, #3A4450 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,.5)',
                }}
              />
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 55%, #3A4450 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,.5)',
                }}
              />
            </div>
            <div
              className="m-hide"
              style={{
                background: 'linear-gradient(180deg, #16161C 0%, #0B0B0E 100%)',
                border: '4px solid #B8C2CC',
                borderTop: '0',
                borderRadius: '0 0 14px 14px',
                padding: '14px 14px 16px',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div aria-hidden="true" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
                <svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" style={{ display: 'block' }}>
                  <path d="M6 3h12l4 6-10 12L2 9z" fill="#BFF3FF" />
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
                <span
                  style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: '800',
                    fontStyle: 'italic',
                    fontSize: '30px',
                    letterSpacing: '-1px',
                    color: '#FFFFFF',
                    textShadow: `0 0 14px ${v.T.accGlow2}`,
                  }}
                >
                  Jackpot
                </span>
                <svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" style={{ display: 'block' }}>
                  <path d="M6 3h12l4 6-10 12L2 9z" fill="#BFF3FF" />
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
              </div>
              <div aria-hidden="true" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
                <div
                  style={{
                    flex: '1 1 0',
                    maxWidth: '120px',
                    height: '46px',
                    borderRadius: '10px',
                    border: '2px solid #5B6772',
                    background:
                      'radial-gradient(circle, #050608 0 1.6px, rgba(0,0,0,0) 2.2px) 0 0 / 7px 7px, linear-gradient(180deg, #3A3F47 0%, #1E2228 100%)',
                    boxShadow: 'inset 0 2px 5px rgba(0,0,0,.7)',
                  }}
                />
                <div
                  style={{
                    position: 'relative',
                    flex: 'none',
                    width: '70px',
                    padding: '7px 0 6px',
                    borderRadius: '8px',
                    background: 'linear-gradient(180deg, #F1F4F7 0%, #8E9AA6 100%)',
                    boxShadow: '0 2px 5px rgba(0,0,0,.6)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <div
                    style={{
                      width: '22px',
                      height: '26px',
                      borderRadius: '6px',
                      background: 'linear-gradient(180deg, #2A1E00, #120C00)',
                      border: '2px solid #FFDF6B',
                      boxSizing: 'border-box',
                      display: 'grid',
                      placeItems: 'center',
                      boxShadow: '0 0 8px rgba(255,223,107,.5)',
                    }}
                  >
                    <div style={{ width: '4px', height: '16px', borderRadius: '2px', background: '#000000' }} />
                  </div>
                  <div style={{ fontSize: '9px', fontWeight: '800', lineHeight: '1.2', letterSpacing: '1px', color: '#1A1F25' }}>
                    {v.ticketCost}
                    <br />1 PULL
                  </div>
                </div>
                <div
                  style={{
                    flex: '1 1 0',
                    maxWidth: '120px',
                    height: '46px',
                    borderRadius: '10px',
                    border: '2px solid #5B6772',
                    background:
                      'radial-gradient(circle, #050608 0 1.6px, rgba(0,0,0,0) 2.2px) 0 0 / 7px 7px, linear-gradient(180deg, #3A3F47 0%, #1E2228 100%)',
                    boxShadow: 'inset 0 2px 5px rgba(0,0,0,.7)',
                  }}
                />
              </div>
              <div aria-hidden="true">
                <div
                  style={{
                    margin: '0 auto',
                    width: '68%',
                    height: '8px',
                    borderRadius: '4px',
                    background: 'linear-gradient(180deg, #FFFFFF 0%, #9AA6B2 60%, #5B6772 100%)',
                    boxShadow: '0 2px 3px rgba(0,0,0,.6)',
                  }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: 'relative',
                    margin: '0 auto',
                    width: '62%',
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
            </div>
            <div className="m-hide" aria-hidden="true" style={{ display: 'flex', justifyContent: 'space-between', padding: '0 26px' }}>
              <span
                style={{
                  width: '52px',
                  height: '10px',
                  borderRadius: '0 0 8px 8px',
                  background: 'linear-gradient(180deg, #5B6772, #22262C)',
                }}
              />
              <span
                style={{
                  width: '52px',
                  height: '10px',
                  borderRadius: '0 0 8px 8px',
                  background: 'linear-gradient(180deg, #5B6772, #22262C)',
                }}
              />
            </div>
          </div>
          <button
            onClick={v.pull}
            disabled={v.cantPull}
            aria-label="Pull the lever"
            className={`lever ${v.leverCls}`}
            style={{
              position: 'relative',
              flex: 'none',
              width: '64px',
              height: '380px',
              border: '0',
              background: 'transparent',
              padding: '0',
              cursor: 'grab',
              opacity: v.leverOp,
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '0',
                top: '50%',
                width: '34px',
                height: '118px',
                marginTop: '-59px',
                background:
                  'linear-gradient(180deg, rgba(255,255,255,.25), rgba(0,0,0,.25)), linear-gradient(90deg, #6B7785 0%, #F1F4F7 45%, #8E9AA6 100%)',
                borderRadius: '0 16px 16px 0',
                boxShadow: '0 4px 10px rgba(0,0,0,.55), inset -2px 0 0 rgba(0,0,0,.2)',
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '8px',
                  top: '9px',
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 50%, #3A4450 100%)',
                  boxShadow: '0 1px 1px rgba(0,0,0,.6)',
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    left: '1px',
                    right: '1px',
                    top: '3px',
                    height: '1px',
                    background: '#3A4450',
                    transform: 'rotate(35deg)',
                  }}
                />
              </span>
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '8px',
                  bottom: '9px',
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0, #9AA6B2 50%, #3A4450 100%)',
                  boxShadow: '0 1px 1px rgba(0,0,0,.6)',
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    left: '1px',
                    right: '1px',
                    top: '3px',
                    height: '1px',
                    background: '#3A4450',
                    transform: 'rotate(35deg)',
                  }}
                />
              </span>
            </span>
            <span
              className="arm"
              style={{
                position: 'absolute',
                left: '50%',
                bottom: '50%',
                width: '12px',
                height: '148px',
                marginLeft: '-6px',
                background: v.leverArm,
                borderRadius: '6px',
                transformOrigin: '50% 100%',
                boxShadow: v.leverArmShadow,
              }}
            >
              {v.notXmas ? (
                <>
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: '-4px',
                      top: '6px',
                      width: '20px',
                      height: '12px',
                      borderRadius: '3px',
                      background: 'linear-gradient(90deg, #6B7785, #FFFFFF 45%, #8E9AA6)',
                    }}
                  />
                </>
              ) : null}
              {v.notXmas ? (
                <>
                  <span
                    className="knob"
                    style={{
                      position: 'absolute',
                      left: '50%',
                      top: '-40px',
                      width: '50px',
                      height: '50px',
                      marginLeft: '-25px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle at 35% 30%, #7A7A86 0, #22222A 45%, #000000 100%)',
                      boxShadow: '0 4px 12px rgba(0,0,0,.6), inset 0 -4px 8px rgba(0,0,0,.5)',
                      transition: 'transform .15s',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '10px',
                        top: '8px',
                        width: '16px',
                        height: '11px',
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,.45)',
                        transform: 'rotate(-30deg)',
                      }}
                    />
                  </span>
                </>
              ) : null}
              {v.isXmas ? (
                <>
                  <span
                    className="knob"
                    style={{ position: 'absolute', left: '0', top: '-46px', width: '48px', height: '52px', transition: 'transform .15s' }}
                  >
                    <svg
                      aria-hidden="true"
                      width="48"
                      height="52"
                      viewBox="0 0 48 52"
                      style={{ display: 'block', overflow: 'visible', filter: 'drop-shadow(0 3px 6px rgba(0,0,0,.5))' }}
                    >
                      <path d="M6 52V20a15 15 0 0 1 30 0v9" fill="none" stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round" />
                      <path d="M6 52V20a15 15 0 0 1 30 0v9" fill="none" stroke="#E33446" strokeWidth="12" strokeDasharray="7 7" />
                      <path
                        d="M3 50V20a18 18 0 0 1 8-15"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeOpacity="0.55"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </>
              ) : null}
            </span>
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: '32px',
                height: '32px',
                margin: '-16px 0 0 -16px',
                borderRadius: '50%',
                background: 'radial-gradient(circle at 35% 30%, #FFFFFF 0, #AEB8C2 40%, #3A4450 100%)',
                border: '3px solid #E6EBF0',
                boxSizing: 'border-box',
                boxShadow: '0 3px 6px rgba(0,0,0,.6)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <span
                style={{ width: '10px', height: '10px', borderRadius: '50%', background: v.T.trim, boxShadow: `0 0 6px ${v.T.trim}` }}
              />
            </span>
          </button>
        </>
      ) : null}
    </>
  );
}
