// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import { Fragment } from 'react';
import type { V } from '../../app/viewTypes';

export function TasksPage({ v }: { v: V }) {
  return (
    <div className="m-cols" style={{ display: v.tasksDisp, flexWrap: 'wrap', gap: '20px', alignItems: 'flex-start' }}>
      <section style={{ flex: '999 1 560px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div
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
          <label htmlFor="newTask" style={{ fontFamily: 'Bungee, sans-serif', fontSize: '16px' }}>
            Add a task
          </label>
          <div className="m-addrow" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <input
              id="newTask"
              value={v.draft}
              onChange={v.onDraft}
              onKeyDown={v.onDraftKey}
              placeholder="What needs doing?"
              style={{
                flex: '1 1 260px',
                minWidth: '0',
                height: '46px',
                boxSizing: 'border-box',
                padding: '0 14px',
                borderRadius: '10px',
                border: `1px solid ${v.T.line2}`,
                background: v.T.bg,
                color: v.T.text,
                font: 'inherit',
                fontSize: '15px',
              }}
            />
            <button
              onClick={v.addTask}
              style={{
                height: '46px',
                padding: '0 20px',
                border: '0',
                borderRadius: '10px',
                background: v.T.acc,
                color: v.T.onAcc,
                fontWeight: '700',
              }}
            >
              Add
            </button>
          </div>
          <div className="m-sizes" role="group" aria-label="Task size" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {(v.sizes || []).map((z: any, $index: number) => (
              <Fragment key={$index}>
                <button
                  onClick={z.pick}
                  aria-pressed={z.pressed}
                  style={{
                    minHeight: '44px',
                    padding: '0 14px',
                    borderRadius: '99px',
                    border: `1px solid ${z.bd}`,
                    background: z.bg,
                    color: z.fg,
                    fontSize: '13px',
                    fontWeight: '600',
                  }}
                >
                  {z.label}
                </button>
              </Fragment>
            ))}
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: '6px 12px',
            padding: '0 4px',
          }}
        >
          <h2 style={{ margin: '0', fontFamily: 'Bungee, sans-serif', fontSize: '18px' }}>Open tasks</h2>
          <span style={{ fontSize: '13px', color: v.T.muted }}>{v.hotHint}</span>
        </div>
        {v.noOpen ? (
          <>
            <div
              style={{
                padding: '28px',
                textAlign: 'center',
                border: `1px dashed ${v.T.line2}`,
                borderRadius: '14px',
                color: v.T.muted,
                fontSize: '15px',
              }}
            >
              Nothing open. Add a task and earn a pull.
            </div>
          </>
        ) : null}
        {(v.open || []).map((t: any, $index: number) => (
          <Fragment key={$index}>
            <div
              className={`m-task ${t.cls}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                background: v.T.panel,
                border: `1px solid ${t.bd}`,
                borderRadius: '14px',
                padding: '10px 12px',
              }}
            >
              <button
                onClick={t.complete}
                disabled={v.busy}
                aria-label={`Complete ${t.text}`}
                style={{
                  flex: 'none',
                  width: '44px',
                  height: '44px',
                  borderRadius: '99px',
                  border: `2px solid ${v.T.acc}`,
                  background: 'transparent',
                  display: 'grid',
                  placeItems: 'center',
                  padding: '0',
                }}
              >
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={v.T.acc}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </button>
              <div className="m-task-text" style={{ flex: '1', minWidth: '0' }}>
                <div style={{ fontSize: '15px', fontWeight: '500', overflowWrap: 'anywhere' }}>{t.text}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', marginTop: '3px' }}>
                  <span style={{ fontSize: '12px', color: v.T.muted }}>{t.sizeLabel}</span>
                  {t.bountyOn ? (
                    <>
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: '700',
                          color: v.T.teal,
                          border: `1px solid ${v.T.teal}`,
                          borderRadius: '99px',
                          padding: '1px 8px',
                        }}
                      >
                        {t.bountyText}
                      </span>
                    </>
                  ) : null}
                </div>
              </div>
              <span
                style={{ flex: 'none', fontFamily: "'JetBrains Mono', monospace", fontSize: '13px', fontWeight: '700', color: t.xpColor }}
              >
                {t.xpLabel}
              </span>
              <button
                onClick={t.remove}
                aria-label={`Delete ${t.text}`}
                style={{
                  flex: 'none',
                  width: '44px',
                  height: '44px',
                  border: '0',
                  background: 'transparent',
                  borderRadius: '10px',
                  display: 'grid',
                  placeItems: 'center',
                  padding: '0',
                }}
              >
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={v.T.dim}
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
          </Fragment>
        ))}
        {v.hasDone ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 4px 0' }}>
              <h2 style={{ margin: '0', fontFamily: 'Bungee, sans-serif', fontSize: '16px', color: v.T.muted }}>Banked</h2>
              <button
                onClick={v.clearDone}
                style={{
                  minHeight: '44px',
                  padding: '0 12px',
                  border: `1px solid ${v.T.line2}`,
                  background: 'transparent',
                  color: v.T.muted,
                  borderRadius: '10px',
                  fontSize: '13px',
                }}
              >
                Clear banked
              </button>
            </div>
            {(v.done || []).map((d: any, $index: number) => (
              <Fragment key={$index}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    background: v.T.sunk,
                    color: v.T.dim,
                    fontSize: '14px',
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={v.T.dim}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  <span style={{ textDecoration: 'line-through', overflowWrap: 'anywhere' }}>{d.text}</span>
                </div>
              </Fragment>
            ))}
          </>
        ) : null}
        <div
          style={{
            background: v.T.panel,
            border: `1px solid ${v.T.line}`,
            borderRadius: '16px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            marginTop: '6px',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px' }}>
            <h2 style={{ margin: '0', fontFamily: 'Bungee, sans-serif', fontSize: '18px', color: v.T.cyan }}>{v.gemTitle}</h2>
            <span style={{ fontSize: '13px', color: v.T.muted }}>{v.gemDesc}</span>
          </div>
          <div className="m-gems" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: '10px' }}>
            {(v.gems || []).map((g: any, $index: number) => (
              <Fragment key={$index}>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '14px 4px 12px',
                    borderRadius: '12px',
                    background: v.T.sunk,
                    border: `1px solid ${g.bd}`,
                    boxShadow: g.glow,
                  }}
                >
                  <div style={{ position: 'relative', opacity: g.op }}>
                    {v.notXmas ? (
                      <>
                        <svg aria-hidden="true" width="46" height="46" viewBox="0 0 24 24" style={{ display: 'block' }}>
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
                        <svg aria-hidden="true" width="46" height="46" viewBox="0 0 24 24" style={{ display: 'block' }}>
                          <circle cx="12" cy="14" r="8" fill={g.color} />
                          <rect x="9.5" y="3.5" width="5" height="3.5" rx="1" fill="#FFD452" />
                          <path d="M4.5 12.5c3.5 2 11.5 2 15 0" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.3" fill="none" />
                          <path d="M5 16.5c3.5 1.6 10.5 1.6 14 0" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" fill="none" />
                          <circle cx="8.8" cy="10.8" r="1.7" fill="#FFFFFF" fillOpacity="0.75" />
                        </svg>
                      </>
                    ) : null}
                    {g.has ? (
                      <>
                        <svg
                          aria-hidden="true"
                          className="tw"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          style={{ position: 'absolute', top: '-4px', right: '-6px' }}
                        >
                          <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="#FFFFFF" />
                        </svg>
                      </>
                    ) : null}
                  </div>
                  <div style={{ fontSize: '13px', fontWeight: '600' }}>{g.name}</div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '15px', fontWeight: '800' }}>×{g.count}</div>
                  <div style={{ fontSize: '11px', color: v.T.muted }}>{g.odds} drop</div>
                </div>
              </Fragment>
            ))}
          </div>
          <p style={{ margin: '0', fontSize: '13px', color: v.T.text }}>{v.setMsg}</p>
        </div>
        <div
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
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px' }}>
            <h2 style={{ margin: '0', fontFamily: 'Bungee, sans-serif', fontSize: '18px', color: v.T.purple }}>Achievements</h2>
            <span style={{ fontSize: '13px', color: v.T.muted }}>{v.achText} · each pays $50</span>
          </div>
          <div className="m-achs" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {(v.achs || []).map((a: any, $index: number) => (
              <Fragment key={$index}>
                <div
                  style={{
                    flex: '1 1 170px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '10px 12px',
                    borderRadius: '12px',
                    background: v.T.sunk,
                    border: `1px solid ${a.bd}`,
                    boxShadow: a.glow,
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={a.color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: 'none' }}
                  >
                    <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z" />
                    <path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" />
                  </svg>
                  <div style={{ minWidth: '0' }}>
                    <div style={{ fontSize: '13px', fontWeight: '700', color: a.nameColor }}>{a.name}</div>
                    <div style={{ fontSize: '12px', color: v.T.muted }}>{a.desc}</div>
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      </section>
      <aside style={{ flex: '1 1 340px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div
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
          <h2 style={{ margin: '0', fontFamily: 'Bungee, sans-serif', fontSize: '18px' }}>Your wins</h2>
          {v.noWins ? (
            <>
              <p style={{ margin: '0', fontSize: '13px', color: v.T.muted }}>Your wins land here. Go finish something.</p>
            </>
          ) : null}
          {(v.wins || []).map((win: any, $index: number) => (
            <Fragment key={$index}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '13px',
                  padding: '6px 0',
                  borderTop: `1px solid ${v.T.line}`,
                }}
              >
                <span style={{ flex: 'none', width: '82px', fontFamily: 'Bungee, sans-serif', fontSize: '11px', color: win.color }}>
                  {win.labelText}
                </span>
                <span
                  style={{ flex: '1', minWidth: '0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: v.T.muted }}
                >
                  {win.text}
                </span>
                <span style={{ flex: 'none', fontFamily: "'JetBrains Mono', monospace", fontWeight: '800', color: v.T.cash }}>
                  {win.cash}
                </span>
              </div>
            </Fragment>
          ))}
        </div>
        <div
          style={{
            background: v.T.panel,
            border: `1px solid ${v.T.line}`,
            borderRadius: '16px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
              <span style={{ fontWeight: '600' }}>Combo ×{v.comboMult}</span>
              <span style={{ color: v.T.muted, fontFamily: "'JetBrains Mono', monospace" }}>{v.comboClock}</span>
            </div>
            <div style={{ height: '8px', background: v.T.line, borderRadius: '99px', marginTop: '6px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${v.comboPct}%`, background: v.T.hot, borderRadius: '99px' }} />
            </div>
            <p style={{ margin: '6px 0 0', fontSize: '12px', color: v.T.muted }}>{v.comboMsg}</p>
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
              <span style={{ fontWeight: '600' }}>Jackpot meter</span>
              <span style={{ color: v.T.muted, fontFamily: "'JetBrains Mono', monospace" }}>{v.jackpot}%</span>
            </div>
            <div style={{ height: '8px', background: v.T.line, borderRadius: '99px', marginTop: '6px', overflow: 'hidden' }}>
              <div
                style={{
                  height: '100%',
                  width: `${v.jackpot}%`,
                  background: v.T.cyan,
                  boxShadow: `0 0 10px ${v.T.cyan}`,
                  borderRadius: '99px',
                  transition: 'width .6s',
                }}
              />
            </div>
            <p style={{ margin: '6px 0 0', fontSize: '12px', color: v.T.muted }}>
              Fills with every roll, faster on near misses and bigger tasks. Full meter pays $100.
            </p>
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
              <span style={{ fontWeight: '600' }}>{v.chestTitle}</span>
              <span style={{ color: v.T.muted }}>{v.chestText}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: '6px', marginTop: '6px' }}>
              {(v.pips || []).map((p: any, $index: number) => (
                <Fragment key={$index}>
                  <div style={{ height: '10px', borderRadius: '4px', background: p.bg }} />
                </Fragment>
              ))}
            </div>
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
            gap: '14px',
            alignItems: 'center',
          }}
        >
          <div style={{ alignSelf: 'stretch', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px' }}>
            <h2 style={{ margin: '0', fontFamily: 'Bungee, sans-serif', fontSize: '18px', color: v.T.hot }}>Daily wheel</h2>
            <span style={{ fontSize: '12px', color: v.T.muted }}>Free spin at your daily goal</span>
          </div>
          <div style={{ position: 'relative', width: '232px', height: '232px' }}>
            <div
              style={{
                position: 'absolute',
                inset: '0',
                borderRadius: '50%',
                border: `6px solid ${v.T.line}`,
                boxSizing: 'border-box',
                background: v.wheelFill,
                transform: `rotate(${v.wheelDeg}deg)`,
                transition: v.wheelTrans,
              }}
            >
              {(v.wheelLabels || []).map((l: any, $index: number) => (
                <Fragment key={$index}>
                  <div style={{ position: 'absolute', inset: '0', transform: `rotate(${l.deg}deg)` }}>
                    <span
                      style={{
                        position: 'absolute',
                        top: '14px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        fontFamily: 'Bungee, sans-serif',
                        fontSize: '10px',
                        color: v.T.bg,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {l.text}
                    </span>
                  </div>
                </Fragment>
              ))}
            </div>
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: '44px',
                height: '44px',
                margin: '-22px 0 0 -22px',
                borderRadius: '50%',
                background: v.T.bg,
                border: `3px solid ${v.T.text}`,
                boxSizing: 'border-box',
              }}
            />
            <svg
              aria-hidden="true"
              width="26"
              height="30"
              viewBox="0 0 26 30"
              style={{ position: 'absolute', left: '50%', top: '-10px', marginLeft: '-13px' }}
            >
              <path d="M2 2h22L13 28z" fill={v.T.text} stroke={v.T.bg} strokeWidth="2" strokeLinejoin="round" />
            </svg>
          </div>
          <button
            onClick={v.spinWheel}
            disabled={v.wheelLocked}
            className={v.wheelBtnCls}
            style={{
              minHeight: '48px',
              minWidth: '180px',
              padding: '0 22px',
              border: '0',
              borderRadius: '12px',
              background: v.wheelBg,
              color: v.wheelFg,
              fontFamily: 'Bungee, sans-serif',
              fontSize: '16px',
            }}
          >
            {v.wheelLabel}
          </button>
          <p aria-live="polite" style={{ margin: '0', fontSize: '13px', textAlign: 'center', color: v.wheelInfoColor }}>
            {v.wheelInfo}
          </p>
        </div>
        <div
          style={{
            background: v.T.panel,
            border: `1px solid ${v.T.line}`,
            borderRadius: '16px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            fontSize: '13px',
          }}
        >
          <h2 style={{ margin: '0 0 4px', fontFamily: 'Bungee, sans-serif', fontSize: '16px', color: v.T.muted }}>Pay table</h2>
          <p style={{ margin: '0 0 4px', fontSize: '12px', color: v.T.muted }}>
            5 reels, 3 rows, 5 paylines (each row, a V and an inverted V). Lines pay left to right.
          </p>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
            <span style={{ fontWeight: '600', color: v.T.hot }}>Five 7s on a line</span>
            <span>10× + Diamond · 3%</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
            <span style={{ fontWeight: '600' }}>Five of a kind</span>
            <span>5× + Ruby · 8%</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
            <span style={{ fontWeight: '600' }}>Four in a line</span>
            <span>2× + Emerald or Sapphire · 14%</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
            <span style={{ fontWeight: '600' }}>Three in a line</span>
            <span>1× + Amethyst · 20%</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
            <span style={{ fontWeight: '600' }}>7s just off the line</span>
            <span>$0 · 20%</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
            <span style={{ fontWeight: '600' }}>No line</span>
            <span>$0 · 35%</span>
          </div>
          <p style={{ margin: '4px 0 0', fontSize: '12px', color: v.T.muted }}>
            Losing spins still give the task XP and fill the jackpot meter faster.
          </p>
        </div>
      </aside>
    </div>
  );
}
