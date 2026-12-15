// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import { Fragment } from 'react';
import type { V } from '../../app/viewTypes';
import { BackupPanel } from './BackupPanel';
import { FreshStartPanel } from './FreshStartPanel';

export function VaultPage({ v }: { v: V }) {
  return (
    <div className="m-cols" style={{ display: v.vaultDisp, flexDirection: 'column', gap: '20px' }}>
      <section
        className="m-hero m-vault"
        aria-labelledby="vaultTitle"
        style={{
          position: 'relative',
          overflow: 'hidden',
          background: v.T.panel,
          border: `1px solid ${v.T.line}`,
          borderRadius: '16px',
          padding: '24px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '24px 32px',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: '-120px',
            top: '-160px',
            width: '420px',
            height: '420px',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${v.T.accGlow} 0%, transparent 65%)`,
            pointerEvents: 'none',
          }}
        />
        <svg aria-hidden="true" width="150" height="150" viewBox="0 0 150 150" style={{ position: 'relative', flex: 'none' }}>
          <rect x="6" y="6" width="138" height="138" rx="18" fill={v.T.sunk} stroke={v.T.line2} strokeWidth="3" />
          <circle cx="75" cy="75" r="54" fill={v.T.inner} stroke={v.T.acc} strokeWidth="4" />
          <circle cx="75" cy="75" r="44" fill="none" stroke={v.T.line2} strokeWidth="2" strokeDasharray="3 6" />
          <g className={v.dialCls} style={{ transformOrigin: '75px 75px' }}>
            <path d="M75 37v76M37 75h76M48 48l54 54M102 48l-54 54" stroke={v.T.text} strokeWidth="5" strokeLinecap="round" />
            <circle cx="75" cy="75" r="15" fill={v.T.acc} stroke={v.T.bg} strokeWidth="3" />
          </g>
          <circle cx="19" cy="19" r="4" fill={v.T.line2} />
          <circle cx="131" cy="19" r="4" fill={v.T.line2} />
          <circle cx="19" cy="131" r="4" fill={v.T.line2} />
          <circle cx="131" cy="131" r="4" fill={v.T.line2} />
        </svg>
        <div style={{ position: 'relative', flex: '1 1 280px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <h2 id="vaultTitle" style={{ margin: '0', fontFamily: 'Bungee, sans-serif', fontSize: '22px' }}>
            {v.vaultTitle}
          </h2>
          <div style={{ fontSize: '13px', color: v.T.muted }}>Cash balance</div>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: '800',
              fontSize: 'clamp(42px, 7vw, 64px)',
              lineHeight: '1',
              letterSpacing: '-1px',
              color: v.T.cash,
              textShadow: `0 0 24px ${v.T.accGlow}`,
            }}
          >
            {v.cash}
          </div>
          <p style={{ margin: '4px 0 0', fontSize: '14px', color: v.T.muted }}>{v.vaultSub}</p>
        </div>
        <div
          style={{
            position: 'relative',
            flex: '1 1 300px',
            minWidth: '0',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '10px',
          }}
        >
          <div style={{ padding: '12px 14px', borderRadius: '12px', background: v.T.sunk, border: `1px solid ${v.T.line}` }}>
            <div style={{ fontSize: '12px', color: v.T.muted }}>Lifetime earned</div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '20px', fontWeight: '800', color: v.T.text }}>
              {v.vEarned}
            </div>
          </div>
          <div style={{ padding: '12px 14px', borderRadius: '12px', background: v.T.sunk, border: `1px solid ${v.T.line}` }}>
            <div style={{ fontSize: '12px', color: v.T.muted }}>Spent on rewards</div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '20px', fontWeight: '800', color: v.T.text }}>
              {v.vSpent}
            </div>
          </div>
          <div
            style={{
              gridColumn: '1 / -1',
              padding: '12px 14px',
              borderRadius: '12px',
              background: v.T.sunk,
              border: `1px solid ${v.T.line}`,
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '13px', color: v.T.text }}>{v.targetMsg}</span>
              <button
                onClick={v.goRewards}
                style={{
                  minHeight: '44px',
                  padding: '0 14px',
                  borderRadius: '10px',
                  border: `1px solid ${v.T.acc}`,
                  background: 'transparent',
                  color: v.T.accText,
                  fontWeight: '700',
                  fontSize: '13px',
                }}
              >
                Go to Rewards
              </button>
            </div>
            <div style={{ height: '8px', background: v.T.line, borderRadius: '99px', overflow: 'hidden' }}>
              <div
                style={{ height: '100%', width: `${v.targetPct}%`, background: v.T.cash, borderRadius: '99px', transition: 'width .6s' }}
              />
            </div>
          </div>
        </div>
      </section>
      <section
        className="m-holdings"
        aria-label="Holdings"
        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '14px' }}
      >
        <div
          style={{
            background: v.T.panel,
            border: `1px solid ${v.T.line}`,
            borderRadius: '16px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: v.T.muted }}>
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke={v.T.cyan}
              strokeWidth="2"
              strokeLinejoin="round"
            >
              <path d="M6 3h12l4 6-10 12L2 9zM2 9h20" />
            </svg>
            {v.gemWord}
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '28px', fontWeight: '800', color: v.T.cyan }}>
            {v.gemTotal}
          </div>
          <div style={{ fontSize: '12px', color: v.T.muted }}>{v.setsText}</div>
        </div>
        <div
          style={{
            background: v.T.panel,
            border: `1px solid ${v.T.line}`,
            borderRadius: '16px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: v.T.muted }}>
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke={v.T.xp}
              strokeWidth="2"
              strokeLinejoin="round"
            >
              <path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z" />
            </svg>
            Streak shields
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '28px', fontWeight: '800', color: v.T.xp }}>
            {v.shieldCount}
          </div>
          <div style={{ fontSize: '12px', color: v.T.muted }}>Each one saves your streak on a missed day.</div>
        </div>
        <div
          style={{
            background: v.T.panel,
            border: `1px solid ${v.T.line}`,
            borderRadius: '16px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: v.T.muted }}>
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke={v.chipCol}
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10zM12 3v4M12 17v4M3 12h4M17 12h4" />
            </svg>
            {v.chipName}
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '28px', fontWeight: '800', color: v.chipCol }}>
            {v.chipCount}
          </div>
          <div style={{ fontSize: '12px', color: v.T.muted }}>1 chip plays any game in Free Play. Buy them on Rewards.</div>
        </div>
        <div
          style={{
            background: v.T.panel,
            border: `1px solid ${v.T.line}`,
            borderRadius: '16px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: v.T.muted }}>
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke={v.T.xp}
              strokeWidth="2"
              strokeLinejoin="round"
            >
              <path d="M12 2l3 7h7l-5.5 4.5 2 7.5L12 16.5 5.5 21l2-7.5L2 9h7z" />
            </svg>
            Experience
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '28px', fontWeight: '800' }}>Lv {v.level}</div>
          <div style={{ height: '8px', background: v.T.line, borderRadius: '99px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${v.xpPct}%`, background: v.T.xp, borderRadius: '99px', transition: 'width .6s' }} />
          </div>
          <div style={{ fontSize: '12px', color: v.T.muted }}>
            {v.xpText} to level {v.nextLevel}
          </div>
        </div>
        <div
          style={{
            background: v.T.panel,
            border: `1px solid ${v.T.line}`,
            borderRadius: '16px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: v.T.muted }}>
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke={v.vipColor}
              strokeWidth="2"
              strokeLinejoin="round"
            >
              <path d="M3 19h18M4 8l4 4 4-7 4 7 4-4-2 11H6z" />
            </svg>
            VIP tier
          </div>
          <div style={{ fontFamily: 'Bungee, sans-serif', fontSize: '24px', color: v.vipColor }}>{v.vipName}</div>
          <div style={{ height: '8px', background: v.T.line, borderRadius: '99px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${v.vipPct}%`, background: v.vipColor, borderRadius: '99px', transition: 'width .6s' }} />
          </div>
          <div style={{ fontSize: '12px', color: v.T.muted }}>{v.vipNext} · based on lifetime earned</div>
        </div>
        <div
          style={{
            background: v.T.panel,
            border: `1px solid ${v.T.line}`,
            borderRadius: '16px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: v.T.muted }}>
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke={v.T.cyan}
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 16a8 8 0 0 1 16 0M12 16l4-5" />
            </svg>
            Jackpot meter
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '28px', fontWeight: '800', color: v.T.cyan }}>
            {v.jackpot}%
          </div>
          <div style={{ height: '8px', background: v.T.line, borderRadius: '99px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${v.jackpot}%`, background: v.T.cyan, borderRadius: '99px', transition: 'width .6s' }} />
          </div>
          <div style={{ fontSize: '12px', color: v.T.muted }}>Pays $100 when it fills.</div>
        </div>
        <div
          style={{
            background: v.T.panel,
            border: `1px solid ${v.T.line}`,
            borderRadius: '16px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: v.T.muted }}>
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke={v.T.purple}
              strokeWidth="2"
              strokeLinejoin="round"
            >
              <path d="M3 9h18v10H3zM3 9l2-4h14l2 4M10 13h4" />
            </svg>
            {v.chestTitle}
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '28px', fontWeight: '800', color: v.T.purple }}>
            {v.chestCount}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: '6px' }}>
            {(v.pips || []).map((p: any, $index: number) => (
              <Fragment key={$index}>
                <div style={{ height: '8px', borderRadius: '4px', background: p.bg }} />
              </Fragment>
            ))}
          </div>
          <div style={{ fontSize: '12px', color: v.T.muted }}>Bigger tasks fill it faster. Opens for cash or a shield.</div>
        </div>
      </section>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'flex-start' }}>
        <section
          aria-labelledby="stmtTitle"
          style={{
            flex: '999 1 560px',
            minWidth: '0',
            background: v.T.panel,
            border: `1px solid ${v.T.line}`,
            borderRadius: '16px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
            <h2 id="stmtTitle" style={{ margin: '0', fontFamily: 'Bungee, sans-serif', fontSize: '18px' }}>
              Statement
            </h2>
            <div className="m-filters" role="group" aria-label="Filter transactions" style={{ display: 'flex', gap: '6px' }}>
              {(v.ledFilters || []).map((lf: any, $index: number) => (
                <Fragment key={$index}>
                  <button
                    onClick={lf.pick}
                    aria-pressed={lf.pressed}
                    style={{
                      minHeight: '44px',
                      padding: '0 14px',
                      borderRadius: '99px',
                      border: `1px solid ${lf.bd}`,
                      background: lf.bg,
                      color: lf.fg,
                      fontSize: '13px',
                      fontWeight: '600',
                    }}
                  >
                    {lf.label}
                  </button>
                </Fragment>
              ))}
            </div>
          </div>
          {v.noLedger ? (
            <>
              <div
                style={{
                  padding: '28px',
                  textAlign: 'center',
                  border: `1px dashed ${v.T.line2}`,
                  borderRadius: '14px',
                  color: v.T.muted,
                  fontSize: '14px',
                }}
              >
                {v.ledEmpty}
              </div>
            </>
          ) : null}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {(v.ledRows || []).map((e: any, $index: number) => (
              <Fragment key={$index}>
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 2px', borderTop: `1px solid ${v.T.line}` }}
                >
                  <div
                    aria-hidden="true"
                    style={{
                      flex: 'none',
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      background: v.T.sunk,
                      border: `1px solid ${e.color}`,
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    {e.is_spin ? (
                      <>
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={e.color}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M3 6h18v12H3zM9 6v12M15 6v12" />
                        </svg>
                      </>
                    ) : null}
                    {e.is_meter ? (
                      <>
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={e.color}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M4 16a8 8 0 0 1 16 0M12 16l4-5" />
                        </svg>
                      </>
                    ) : null}
                    {e.is_chest ? (
                      <>
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={e.color}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M3 9h18v10H3zM3 9l2-4h14l2 4M10 13h4" />
                        </svg>
                      </>
                    ) : null}
                    {e.is_set ? (
                      <>
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={e.color}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M6 3h12l4 6-10 12L2 9zM2 9h20" />
                        </svg>
                      </>
                    ) : null}
                    {e.is_wheel ? (
                      <>
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={e.color}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />
                        </svg>
                      </>
                    ) : null}
                    {e.is_ach ? (
                      <>
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={e.color}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" />
                        </svg>
                      </>
                    ) : null}
                    {e.is_vip ? (
                      <>
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={e.color}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M3 19h18M4 8l4 4 4-7 4 7 4-4-2 11H6z" />
                        </svg>
                      </>
                    ) : null}
                    {e.is_reward ? (
                      <>
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={e.color}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M3 10h18v4H3zM5 14h14v7H5zM12 10v11M12 10c-2-4-6-4-6-1s6 1 6 1M12 10c2-4 6-4 6-1s-6 1-6 1" />
                        </svg>
                      </>
                    ) : null}
                    {e.is_chips ? (
                      <>
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={e.color}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10zM12 3v4M12 17v4M3 12h4M17 12h4" />
                        </svg>
                      </>
                    ) : null}
                    {e.is_shield ? (
                      <>
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={e.color}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z" />
                        </svg>
                      </>
                    ) : null}
                  </div>
                  <div style={{ flex: '1', minWidth: '0' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '4px 8px' }}>
                      <span style={{ fontSize: '14px', fontWeight: '700', color: e.color }}>{e.title}</span>
                      <span style={{ fontSize: '12px', color: v.T.dim }}>{e.when}</span>
                    </div>
                    <div style={{ fontSize: '13px', color: v.T.muted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {e.text}
                    </div>
                  </div>
                  <div style={{ flex: 'none', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                    {e.hasCash ? (
                      <>
                        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '15px', fontWeight: '800', color: e.amtColor }}>
                          {e.amt}
                        </span>
                      </>
                    ) : null}
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: '4px' }}>
                      {(e.chips || []).map((ch: any, $index: number) => (
                        <Fragment key={$index}>
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '5px',
                              fontSize: '11px',
                              fontWeight: '700',
                              color: v.T.text,
                              border: `1px solid ${ch.color}`,
                              borderRadius: '99px',
                              padding: '1px 8px',
                            }}
                          >
                            <span
                              aria-hidden="true"
                              style={{ width: '7px', height: '7px', borderRadius: '2px', transform: 'rotate(45deg)', background: ch.color }}
                            />
                            {ch.text}
                          </span>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
          {v.ledMore ? (
            <>
              <p style={{ margin: '0', fontSize: '12px', color: v.T.muted }}>{v.ledMoreText}</p>
            </>
          ) : null}
        </section>
        <aside style={{ flex: '1 1 340px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <section
            aria-labelledby="safeTitle"
            style={{
              background: v.T.panel,
              border: `1px solid ${v.T.line}`,
              borderRadius: '16px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px' }}>
              <h2 id="safeTitle" style={{ margin: '0', fontFamily: 'Bungee, sans-serif', fontSize: '18px', color: v.T.cyan }}>
                {v.safeTitle}
              </h2>
              <span style={{ fontSize: '12px', color: v.T.muted }}>Set bonus $250</span>
            </div>
            {(v.gems || []).map((g: any, $index: number) => (
              <Fragment key={$index}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '6px 0', borderTop: `1px solid ${v.T.line}` }}>
                  <div style={{ flex: 'none', opacity: g.op }}>
                    {v.notXmas ? (
                      <>
                        <svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" style={{ display: 'block' }}>
                          <path d="M6 3h12l4 6-10 12L2 9z" fill={g.color} />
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
                        <svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" style={{ display: 'block' }}>
                          <circle cx="12" cy="14" r="8" fill={g.color} />
                          <rect x="9.5" y="3.5" width="5" height="3.5" rx="1" fill="#FFD452" />
                          <path d="M4.5 12.5c3.5 2 11.5 2 15 0" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.3" fill="none" />
                          <path d="M5 16.5c3.5 1.6 10.5 1.6 14 0" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" fill="none" />
                          <circle cx="8.8" cy="10.8" r="1.7" fill="#FFFFFF" fillOpacity="0.75" />
                        </svg>
                      </>
                    ) : null}
                  </div>
                  <div style={{ flex: '1', minWidth: '0' }}>
                    <div style={{ fontSize: '14px', fontWeight: '600' }}>{g.name}</div>
                    <div style={{ fontSize: '12px', color: v.T.muted }}>{g.odds} drop</div>
                  </div>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '18px', fontWeight: '800', color: g.countColor }}>
                    ×{g.count}
                  </span>
                </div>
              </Fragment>
            ))}
            <div style={{ borderTop: `1px solid ${v.T.line}`, paddingTop: '10px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                <span style={{ fontWeight: '600' }}>Next set</span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", color: v.T.muted }}>{v.setHave} / 5</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: '6px' }}>
                {(v.setPips || []).map((sp: any, $index: number) => (
                  <Fragment key={$index}>
                    <div style={{ height: '8px', borderRadius: '4px', background: sp.bg }} />
                  </Fragment>
                ))}
              </div>
            </div>
          </section>
          <section
            aria-labelledby="srcTitle"
            style={{
              background: v.T.panel,
              border: `1px solid ${v.T.line}`,
              borderRadius: '16px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <h2 id="srcTitle" style={{ margin: '0', fontFamily: 'Bungee, sans-serif', fontSize: '18px' }}>
              Where it came from
            </h2>
            {v.noSources ? (
              <>
                <p style={{ margin: '0', fontSize: '13px', color: v.T.muted }}>
                  Nothing earned yet. Every dollar here comes from finishing tasks.
                </p>
              </>
            ) : null}
            {(v.sources || []).map((so: any, $index: number) => (
              <Fragment key={$index}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', fontSize: '13px' }}>
                    <span style={{ fontWeight: '600' }}>{so.name}</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', color: v.T.text }}>
                      {so.amt} <span style={{ color: v.T.muted, fontWeight: '500' }}>· {so.pct}%</span>
                    </span>
                  </div>
                  <div style={{ height: '8px', background: v.T.line, borderRadius: '99px', overflow: 'hidden' }}>
                    <div
                      style={{ height: '100%', width: `${so.pct}%`, background: so.color, borderRadius: '99px', transition: 'width .6s' }}
                    />
                  </div>
                </div>
              </Fragment>
            ))}
          </section>
        </aside>
      </div>
      <BackupPanel v={v} />
      <FreshStartPanel v={v} />
    </div>
  );
}
