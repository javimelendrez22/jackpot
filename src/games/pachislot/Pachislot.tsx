// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import { Fragment } from 'react';
import './pachislot.css';
import type { V } from '../../app/viewTypes';

export function Pachislot({ v }: { v: V }) {
  return (
    <>
      {v.isSlot ? (
        <>
          <div
            className={`psbody ${v.machineCls}`}
            style={{
              position: 'relative',
              isolation: 'isolate',
              width: '460px',
              maxWidth: 'calc(100vw - 24px)',
              background: v.T.pachiBody,
              border: '4px solid #C9D3DC',
              borderRadius: '26px',
              padding: '14px 14px 16px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              boxShadow: `0 0 0 3px ${v.T.neon}, 0 0 46px ${v.T.neonGlow}, 0 30px 60px rgba(0,0,0,.6)`,
            }}
          >
            <div aria-hidden="true" className={v.bulbWrap} style={{ display: 'flex', justifyContent: 'space-between', padding: '0 2px' }}>
              {(v.bulbs || []).map((b: any, $index: number) => (
                <Fragment key={$index}>
                  <div className={b.cls} style={{ background: b.bg, boxShadow: `0 0 9px ${b.bg}` }} />
                </Fragment>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
              <span
                lang="ja"
                aria-hidden="true"
                className="jp"
                style={{
                  flex: 'none',
                  width: '38px',
                  height: '38px',
                  display: 'grid',
                  placeItems: 'center',
                  border: '2px solid #FFE3E8',
                  borderRadius: '8px',
                  background: '#D7263D',
                  color: '#FFFFFF',
                  fontSize: '22px',
                  lineHeight: '1',
                  transform: 'rotate(-8deg)',
                  boxShadow: '0 0 0 2px #D7263D, 0 4px 10px rgba(0,0,0,.45)',
                }}
              >
                七
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', minWidth: '0' }}>
                <span
                  style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: '800',
                    fontStyle: 'italic',
                    fontSize: '15px',
                    letterSpacing: '-.5px',
                    lineHeight: '1',
                    color: '#FFFFFF',
                    textShadow: `0 0 12px ${v.T.accGlow2}`,
                  }}
                >
                  Jackpot
                </span>
                <span
                  lang="ja"
                  className="jp jpgold"
                  style={{ fontSize: 'clamp(24px, 7vw, 34px)', lineHeight: '1.1', letterSpacing: '1px', whiteSpace: 'nowrap' }}
                >
                  ジャックポット
                </span>
                <span lang="ja" className="jpr" style={{ fontSize: '12px', letterSpacing: '2px', color: v.psSubColor }}>
                  パチスロ ・ 三リール五ライン
                </span>
              </div>
              <span
                lang="ja"
                aria-hidden="true"
                className="jp"
                style={{
                  flex: 'none',
                  width: '38px',
                  height: '38px',
                  display: 'grid',
                  placeItems: 'center',
                  border: '2px solid #FFE3E8',
                  borderRadius: '50%',
                  background: '#D7263D',
                  color: '#FFFFFF',
                  fontSize: '22px',
                  lineHeight: '1',
                  transform: 'rotate(8deg)',
                  boxShadow: '0 0 0 2px #D7263D, 0 4px 10px rgba(0,0,0,.45)',
                }}
              >
                福
              </span>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'stretch' }}>
              <div
                lang="ja"
                aria-hidden="true"
                className="jp jpvert kglow"
                style={{
                  flex: 'none',
                  width: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px solid #FFD452',
                  borderRadius: '6px',
                  background: 'linear-gradient(180deg, #E0213A 0%, #8E1422 100%)',
                  color: '#FFF6C2',
                  fontSize: '19px',
                  letterSpacing: '6px',
                  boxShadow: 'inset 0 0 8px rgba(0,0,0,.4)',
                }}
              >
                激熱
              </div>
              <div
                className={`pslcd lcd-stripe ${v.psLcdCls}`}
                style={{
                  position: 'relative',
                  flex: '1',
                  minWidth: '0',
                  height: '150px',
                  borderRadius: '12px',
                  border: '4px solid #0A0A0F',
                  backgroundColor: v.psLcdBg,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                  overflow: 'hidden',
                  boxShadow: 'inset 0 0 34px rgba(0,0,0,.6)',
                }}
              >
                <div style={{ fontFamily: 'Bungee, sans-serif', fontSize: '11px', letterSpacing: '3px', color: 'rgba(255,255,255,.8)' }}>
                  {v.psLcdText}
                </div>
                <div
                  lang="ja"
                  className="jp"
                  style={{
                    fontSize: 'clamp(30px, 8vw, 48px)',
                    lineHeight: '1.05',
                    color: '#FFFFFF',
                    whiteSpace: 'nowrap',
                    textShadow: `0 0 18px ${v.psLcdGlow}, 0 3px 0 rgba(0,0,0,.5)`,
                  }}
                >
                  {v.psLcdJa}
                </div>
                <div
                  lang="ja"
                  className="jpr"
                  style={{ fontSize: '13px', color: 'rgba(255,255,255,.92)', textAlign: 'center', padding: '0 10px' }}
                >
                  {v.psLcdSub}
                </div>
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: '0',
                    pointerEvents: 'none',
                    background: 'linear-gradient(165deg, rgba(255,255,255,.18) 0%, rgba(255,255,255,0) 30%)',
                  }}
                />
              </div>
              <div
                lang="ja"
                aria-hidden="true"
                className="jp jpvert kglow"
                style={{
                  flex: 'none',
                  width: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px solid #FFD452',
                  borderRadius: '6px',
                  background: 'linear-gradient(180deg, #E0213A 0%, #8E1422 100%)',
                  color: '#FFF6C2',
                  fontSize: '19px',
                  letterSpacing: '6px',
                  boxShadow: 'inset 0 0 8px rgba(0,0,0,.4)',
                }}
              >
                爆裂
              </div>
            </div>
            <div
              className={v.rollDone ? `m-hide ${v.psLampCls}` : v.psLampCls}
              style={{
                alignSelf: 'center',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 18px',
                borderRadius: '99px',
                border: '3px solid #3A2A30',
                background: v.psLampBg,
                boxShadow: v.psLampGlow,
              }}
            >
              <span lang="ja" className="jp" style={{ fontSize: '20px', lineHeight: '1.1', color: v.psLampText }}>
                チャンス!
              </span>
              <span style={{ fontFamily: 'Bungee, sans-serif', fontSize: '10px', letterSpacing: '1px', color: v.psLampText }}>CHANCE</span>
            </div>
            <div
              style={{
                padding: '7px',
                borderRadius: '14px',
                background: 'linear-gradient(180deg, #F1F4F7 0%, #9AA6B2 48%, #DDE3E9 100%)',
                boxShadow: 'inset 0 2px 2px rgba(255,255,255,.8), 0 8px 18px rgba(0,0,0,.5)',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '6px',
                  background: '#05080B',
                  borderRadius: '9px',
                  padding: '5px',
                  overflow: 'hidden',
                }}
              >
                {(v.psCols || []).map((col: any, $index: number) => (
                  <Fragment key={$index}>
                    <div
                      style={{
                        position: 'relative',
                        height: 'calc(clamp(58px, min(12vw, 10vh), 88px) * 3)',
                        overflow: 'hidden',
                        borderRadius: '5px',
                        background: v.T.drum,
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
                                    height: 'clamp(58px, min(12vw, 10vh), 88px)',
                                    flex: 'none',
                                    display: 'grid',
                                    placeItems: 'center',
                                  }}
                                >
                                  {c.isR7 ? (
                                    <>
                                      <span
                                        style={{
                                          fontFamily: "'JetBrains Mono', monospace",
                                          fontWeight: '800',
                                          fontSize: 'clamp(34px, 9vw, 58px)',
                                          lineHeight: '1',
                                          color: '#E0213A',
                                          WebkitTextStroke: '2px #7A0A18',
                                        }}
                                      >
                                        7
                                      </span>
                                    </>
                                  ) : null}
                                  {c.isB7 ? (
                                    <>
                                      <span
                                        style={{
                                          fontFamily: "'JetBrains Mono', monospace",
                                          fontWeight: '800',
                                          fontSize: 'clamp(34px, 9vw, 58px)',
                                          lineHeight: '1',
                                          color: '#1E6FE0',
                                          WebkitTextStroke: '2px #0A2E6B',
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
                                          display: 'inline-block',
                                          padding: '3px 7px',
                                          borderRadius: '5px',
                                          background: '#1B2733',
                                          color: '#FFFFFF',
                                          fontFamily: 'Bungee, sans-serif',
                                          fontSize: 'clamp(12px, 3vw, 18px)',
                                        }}
                                      >
                                        BAR
                                      </span>
                                    </>
                                  ) : null}
                                  {c.isBell ? (
                                    <>
                                      <svg
                                        aria-hidden="true"
                                        width="52"
                                        height="52"
                                        viewBox="0 0 24 24"
                                        style={{ width: 'clamp(30px, 8vw, 52px)', height: 'auto', display: 'block' }}
                                      >
                                        <path
                                          d="M12 3a1.5 1.5 0 0 1 1.5 1.5v.6A6 6 0 0 1 18 11v4l2 3H4l2-3v-4a6 6 0 0 1 4.5-5.9v-.6A1.5 1.5 0 0 1 12 3z"
                                          fill="#F5C400"
                                          stroke="#A67C00"
                                          strokeWidth="1"
                                        />
                                        <circle cx="12" cy="20" r="2" fill="#A67C00" />
                                        <path
                                          d="M9 8.5a4 4 0 0 1 3-2"
                                          stroke="#FFF6C2"
                                          strokeWidth="1.2"
                                          fill="none"
                                          strokeLinecap="round"
                                        />
                                      </svg>
                                    </>
                                  ) : null}
                                  {c.isMelon ? (
                                    <>
                                      <svg
                                        aria-hidden="true"
                                        width="52"
                                        height="52"
                                        viewBox="0 0 24 24"
                                        style={{ width: 'clamp(30px, 8vw, 52px)', height: 'auto', display: 'block' }}
                                      >
                                        <circle cx="12" cy="12.5" r="9" fill="#2E9B5B" />
                                        <path
                                          d="M8 4.5c-2.2 5-2.2 11 0 16M12 3.5v18M16 4.5c2.2 5 2.2 11 0 16"
                                          stroke="#0F5A2E"
                                          strokeWidth="1.6"
                                          fill="none"
                                        />
                                        <circle cx="9" cy="8.5" r="1.6" fill="#FFFFFF" fillOpacity="0.5" />
                                      </svg>
                                    </>
                                  ) : null}
                                  {c.isCherry ? (
                                    <>
                                      <svg
                                        aria-hidden="true"
                                        width="52"
                                        height="52"
                                        viewBox="0 0 24 24"
                                        style={{ width: 'clamp(30px, 8vw, 52px)', height: 'auto', display: 'block' }}
                                      >
                                        <path
                                          d="M8 14c2-6 6-9 11-11M15 14c0-5 1.5-8 4-11"
                                          stroke="#2E9B5B"
                                          strokeWidth="1.6"
                                          fill="none"
                                          strokeLinecap="round"
                                        />
                                        <circle cx="8" cy="17" r="4.5" fill="#E0213A" />
                                        <circle cx="15.5" cy="17.5" r="4.5" fill="#C81830" />
                                        <circle cx="6.5" cy="15.5" r="1.2" fill="#FFFFFF" fillOpacity="0.7" />
                                      </svg>
                                    </>
                                  ) : null}
                                  {c.isReplay ? (
                                    <>
                                      <span
                                        style={{ fontFamily: 'Bungee, sans-serif', fontSize: 'clamp(9px, 2.3vw, 13px)', color: '#1E6FE0' }}
                                      >
                                        REPLAY
                                      </span>
                                    </>
                                  ) : null}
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
                                    height: 'clamp(58px, min(12vw, 10vh), 88px)',
                                    flex: 'none',
                                    display: 'grid',
                                    placeItems: 'center',
                                    background: c.bg,
                                    boxShadow: c.ring,
                                  }}
                                >
                                  <div className={c.wcls} style={{ display: 'grid', placeItems: 'center' }}>
                                    {c.isR7 ? (
                                      <>
                                        <span
                                          style={{
                                            fontFamily: "'JetBrains Mono', monospace",
                                            fontWeight: '800',
                                            fontSize: 'clamp(34px, 9vw, 58px)',
                                            lineHeight: '1',
                                            color: '#E0213A',
                                            WebkitTextStroke: '2px #7A0A18',
                                          }}
                                        >
                                          7
                                        </span>
                                      </>
                                    ) : null}
                                    {c.isB7 ? (
                                      <>
                                        <span
                                          style={{
                                            fontFamily: "'JetBrains Mono', monospace",
                                            fontWeight: '800',
                                            fontSize: 'clamp(34px, 9vw, 58px)',
                                            lineHeight: '1',
                                            color: '#1E6FE0',
                                            WebkitTextStroke: '2px #0A2E6B',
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
                                            display: 'inline-block',
                                            padding: '3px 7px',
                                            borderRadius: '5px',
                                            background: '#1B2733',
                                            color: '#FFFFFF',
                                            fontFamily: 'Bungee, sans-serif',
                                            fontSize: 'clamp(12px, 3vw, 18px)',
                                          }}
                                        >
                                          BAR
                                        </span>
                                      </>
                                    ) : null}
                                    {c.isBell ? (
                                      <>
                                        <svg
                                          aria-hidden="true"
                                          width="52"
                                          height="52"
                                          viewBox="0 0 24 24"
                                          style={{ width: 'clamp(30px, 8vw, 52px)', height: 'auto', display: 'block' }}
                                        >
                                          <path
                                            d="M12 3a1.5 1.5 0 0 1 1.5 1.5v.6A6 6 0 0 1 18 11v4l2 3H4l2-3v-4a6 6 0 0 1 4.5-5.9v-.6A1.5 1.5 0 0 1 12 3z"
                                            fill="#F5C400"
                                            stroke="#A67C00"
                                            strokeWidth="1"
                                          />
                                          <circle cx="12" cy="20" r="2" fill="#A67C00" />
                                          <path
                                            d="M9 8.5a4 4 0 0 1 3-2"
                                            stroke="#FFF6C2"
                                            strokeWidth="1.2"
                                            fill="none"
                                            strokeLinecap="round"
                                          />
                                        </svg>
                                      </>
                                    ) : null}
                                    {c.isMelon ? (
                                      <>
                                        <svg
                                          aria-hidden="true"
                                          width="52"
                                          height="52"
                                          viewBox="0 0 24 24"
                                          style={{ width: 'clamp(30px, 8vw, 52px)', height: 'auto', display: 'block' }}
                                        >
                                          <circle cx="12" cy="12.5" r="9" fill="#2E9B5B" />
                                          <path
                                            d="M8 4.5c-2.2 5-2.2 11 0 16M12 3.5v18M16 4.5c2.2 5 2.2 11 0 16"
                                            stroke="#0F5A2E"
                                            strokeWidth="1.6"
                                            fill="none"
                                          />
                                          <circle cx="9" cy="8.5" r="1.6" fill="#FFFFFF" fillOpacity="0.5" />
                                        </svg>
                                      </>
                                    ) : null}
                                    {c.isCherry ? (
                                      <>
                                        <svg
                                          aria-hidden="true"
                                          width="52"
                                          height="52"
                                          viewBox="0 0 24 24"
                                          style={{ width: 'clamp(30px, 8vw, 52px)', height: 'auto', display: 'block' }}
                                        >
                                          <path
                                            d="M8 14c2-6 6-9 11-11M15 14c0-5 1.5-8 4-11"
                                            stroke="#2E9B5B"
                                            strokeWidth="1.6"
                                            fill="none"
                                            strokeLinecap="round"
                                          />
                                          <circle cx="8" cy="17" r="4.5" fill="#E0213A" />
                                          <circle cx="15.5" cy="17.5" r="4.5" fill="#C81830" />
                                          <circle cx="6.5" cy="15.5" r="1.2" fill="#FFFFFF" fillOpacity="0.7" />
                                        </svg>
                                      </>
                                    ) : null}
                                    {c.isReplay ? (
                                      <>
                                        <span
                                          style={{
                                            fontFamily: 'Bungee, sans-serif',
                                            fontSize: 'clamp(9px, 2.3vw, 13px)',
                                            color: '#1E6FE0',
                                          }}
                                        >
                                          REPLAY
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
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: '0',
                    pointerEvents: 'none',
                    background: 'linear-gradient(165deg, rgba(255,255,255,.22) 0%, rgba(255,255,255,0) 32%)',
                  }}
                />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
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
                <div style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '1px', color: '#C9A9AE' }} lang="ja" className="jpr">
                  クレジット
                </div>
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
                <div style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '1px', color: '#C9A9AE' }} lang="ja" className="jpr">
                  払い出し
                </div>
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
            </div>
            <div
              aria-live="polite"
              style={{
                minHeight: '64px',
                background: v.T.bg,
                border: `2px solid ${v.T.line}`,
                borderRadius: '12px',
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
                  <div style={{ fontSize: '15px', fontWeight: '600', color: v.T.text, overflowWrap: 'anywhere' }}>{v.rollTask}</div>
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
                  <div lang="ja" className="jp" style={{ fontSize: '20px', color: '#4FC3FF' }}>
                    停止ボタンを押せ!
                  </div>
                </>
              ) : null}
              {v.rollDone ? (
                <>
                  <div className="pop" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                    <div lang="ja" className="jp" style={{ fontSize: v.resSize, lineHeight: '1.1', color: v.resColor }}>
                      {v.psResLabel}
                    </div>
                    <div lang="ja" className="jpr" style={{ fontSize: '14px', color: v.T.text }}>
                      {v.psResLine}
                    </div>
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
              className={v.rollDone ? 'm-hide' : 'm-dock pscontrols'}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px',
                borderRadius: '16px',
                background: 'rgba(0,0,0,.28)',
                borderTop: '2px solid rgba(255,255,255,.16)',
              }}
            >
              <button
                onClick={v.pull}
                disabled={v.psCantLever}
                aria-label="Start lever"
                className={`pslever ${v.psLeverCls}`}
                style={{
                  position: 'relative',
                  flex: 'none',
                  width: '60px',
                  height: '88px',
                  border: '0',
                  background: 'transparent',
                  padding: '0',
                  cursor: 'pointer',
                  opacity: v.psLeverOp,
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '10px',
                    right: '10px',
                    bottom: '0',
                    height: '16px',
                    borderRadius: '8px',
                    background: 'linear-gradient(180deg, #E6EBF0, #6B7785)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="psknob"
                  style={{
                    position: 'absolute',
                    left: '50%',
                    bottom: '10px',
                    width: '10px',
                    height: '46px',
                    marginLeft: '-5px',
                    background: 'linear-gradient(90deg, #8E9AA6, #F1F4F7 50%, #8E9AA6)',
                    borderRadius: '5px',
                    transformOrigin: '50% 100%',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      left: '50%',
                      top: '-30px',
                      width: '38px',
                      height: '38px',
                      marginLeft: '-19px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle at 35% 30%, #FFC2CE 0, #FF2D55 40%, #8E1422 100%)',
                      boxShadow: '0 0 14px rgba(255,45,85,.55)',
                    }}
                  />
                </span>
              </button>
              <div style={{ flex: '1', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '6px' }}>
                {(v.psStops || []).map((st: any, $index: number) => (
                  <Fragment key={$index}>
                    <div style={{ justifySelf: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                      <button
                        onClick={st.stop}
                        disabled={st.disabled}
                        aria-label={st.label}
                        lang="ja"
                        className="jp"
                        style={{
                          width: 'clamp(52px, 14vw, 66px)',
                          height: 'clamp(52px, 14vw, 66px)',
                          borderRadius: '50%',
                          border: '4px solid #C9D3DC',
                          background: st.bg,
                          color: st.fg,
                          fontSize: 'clamp(20px, 5vw, 26px)',
                          lineHeight: '1',
                          boxShadow: `${st.glow}, inset 0 -5px 8px rgba(0,0,0,.35)`,
                          padding: '0',
                        }}
                      >
                        止
                      </button>
                      <span lang="ja" aria-hidden="true" className="jpr" style={{ fontSize: '11px', color: 'rgba(255,255,255,.75)' }}>
                        {st.ja}
                      </span>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
            {v.rollDone ? (
              <div className="m-dock psdock" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                <button
                  onClick={v.collect}
                  aria-label={v.collectLabel}
                  className="readyg"
                  style={{
                    alignSelf: 'center',
                    minHeight: '56px',
                    padding: '0 30px',
                    borderRadius: '99px',
                    border: `4px solid ${v.T.trim}`,
                    background: v.T.btn,
                    color: v.T.onAcc,
                    fontFamily: 'Bungee, sans-serif',
                    fontSize: '18px',
                  }}
                >
                  <span lang="ja" className="jp" style={{ fontSize: '19px' }}>
                    {v.psCollectJa}
                  </span>{' '}
                  {v.psCollectAmt}
                </button>
                <button
                  onClick={v.freeAgain}
                  style={{
                    display: v.fpAgainDisp,
                    alignSelf: 'center',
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
            ) : null}
            <div
              className="m-hide"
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
        </>
      ) : null}
    </>
  );
}
