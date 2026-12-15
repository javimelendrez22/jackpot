// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import { Fragment } from 'react';
import type { V } from '../../app/viewTypes';

export function RewardsPage({ v }: { v: V }) {
  return (
    <div className="m-cols" style={{ display: v.rewDisp, flexDirection: 'column', gap: '20px' }}>
      <section
        className="m-hero"
        aria-labelledby="rewTitle"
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
          gap: '20px 32px',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '-140px',
            top: '-180px',
            width: '420px',
            height: '420px',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${v.T.accGlow} 0%, transparent 65%)`,
            pointerEvents: 'none',
          }}
        />
        <div style={{ position: 'relative', flex: '1 1 320px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <h2 id="rewTitle" style={{ margin: '0', fontFamily: 'Bungee, sans-serif', fontSize: '26px' }}>
            Rewards
          </h2>
          <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.5', color: v.T.muted }}>
            Spend what your tasks earned on real life. Real breaks rest your brain, so they cost less. Screen breaks cost double. The longer
            the break, the more each minute costs.
          </p>
        </div>
        <div
          className="m-trio"
          style={{
            position: 'relative',
            flex: '1 1 340px',
            minWidth: '0',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: '10px',
          }}
        >
          <div style={{ padding: '12px 14px', borderRadius: '12px', background: v.T.sunk, border: `1px solid ${v.T.line}` }}>
            <div style={{ fontSize: '12px', color: v.T.muted }}>Cash</div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '20px', fontWeight: '800', color: v.T.cash }}>{v.cash}</div>
          </div>
          <div style={{ padding: '12px 14px', borderRadius: '12px', background: v.T.sunk, border: `1px solid ${v.T.line}` }}>
            <div style={{ fontSize: '12px', color: v.T.muted }}>Real today</div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '20px', fontWeight: '800', color: v.T.text }}>
              {v.brkRealToday}
            </div>
          </div>
          <div style={{ padding: '12px 14px', borderRadius: '12px', background: v.T.sunk, border: `1px solid ${v.T.line}` }}>
            <div style={{ fontSize: '12px', color: v.T.muted }}>Screen today</div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '20px', fontWeight: '800', color: v.T.text }}>
              {v.brkScreenToday}
            </div>
          </div>
        </div>
      </section>
      <section
        className="m-hero m-chips"
        aria-labelledby="chipTitle"
        style={{
          position: 'relative',
          overflow: 'hidden',
          background: v.T.panel,
          border: `1px solid ${v.chipBd}`,
          borderRadius: '16px',
          padding: '20px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '18px 28px',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: '-120px',
            bottom: '-200px',
            width: '380px',
            height: '380px',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${v.chipGlow} 0%, transparent 65%)`,
            pointerEvents: 'none',
          }}
        />
        <div style={{ position: 'relative', flex: '1 1 280px', minWidth: '0', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <svg aria-hidden="true" width="64" height="64" viewBox="0 0 48 48" style={{ display: 'block', flex: 'none' }}>
            <circle cx="24" cy="24" r="22" fill={v.chipCol} />
            <circle cx="24" cy="24" r="18.5" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeDasharray="6 8.53" />
            <circle cx="24" cy="24" r="12.5" fill="#000000" fillOpacity="0.22" />
            <circle cx="24" cy="24" r="12.5" fill="none" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="1.4" strokeDasharray="2 3" />
            <path d="M24 17l2 5h5l-4 3 1.6 5-4.6-3-4.6 3 1.6-5-4-3h5z" fill="#FFFFFF" fillOpacity="0.9" />
          </svg>
          <div style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '4px 12px' }}>
              <h2 id="chipTitle" style={{ margin: '0', fontFamily: 'Bungee, sans-serif', fontSize: '20px', color: v.chipCol }}>
                {v.chipName}
              </h2>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '15px', fontWeight: '800', color: v.T.text }}>
                {v.chipBal}
              </span>
            </div>
            <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.5', color: v.T.muted }}>
              Trade cash for chips, then spend 1 chip to play any machine whenever you like, no task needed. Free Play wins are play money:
              they look real but don’t add to your cash, XP or gems. Chips can’t be turned back into cash.
            </p>
            <div>
              <button
                onClick={v.startFree}
                disabled={v.fpNoChips}
                style={{
                  marginTop: '4px',
                  minHeight: '44px',
                  padding: '0 18px',
                  borderRadius: '10px',
                  border: '0',
                  background: v.fpBtnBg,
                  color: v.fpBtnFg,
                  fontFamily: 'Bungee, sans-serif',
                  fontSize: '14px',
                }}
              >
                {v.fpBtnLabel}
              </button>
            </div>
          </div>
        </div>
        <div
          className="m-trio"
          style={{
            position: 'relative',
            flex: '1 1 320px',
            minWidth: '0',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: '10px',
          }}
        >
          {(v.chipPacks || []).map((c: any, $index: number) => (
            <Fragment key={$index}>
              <div
                style={{
                  boxSizing: 'border-box',
                  minWidth: '0',
                  padding: '12px 10px',
                  borderRadius: '12px',
                  background: v.T.sunk,
                  border: `1px solid ${c.bd}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '4px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '.4px', textTransform: 'uppercase', color: c.saveCol }}>
                  {c.save}
                </div>
                <div style={{ fontFamily: 'Bungee, sans-serif', fontSize: '16px', whiteSpace: 'nowrap' }}>{c.qty}</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '15px', fontWeight: '800', color: v.T.cash }}>
                  {c.price}
                </div>
                <div style={{ fontSize: '11px', color: v.T.muted }}>{c.each}</div>
                <button
                  onClick={c.buy}
                  disabled={c.locked}
                  aria-label={c.aria}
                  style={{
                    marginTop: '4px',
                    width: '100%',
                    minHeight: '44px',
                    padding: '0 8px',
                    borderRadius: '10px',
                    border: '0',
                    background: c.bg,
                    color: c.fg,
                    fontWeight: '700',
                    fontSize: '13px',
                  }}
                >
                  Buy
                </button>
              </div>
            </Fragment>
          ))}
        </div>
      </section>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'stretch' }}>
        {(v.brkGroups || []).map((g: any, $index: number) => (
          <Fragment key={$index}>
            <section
              aria-labelledby={g.hid}
              style={{
                flex: '1 1 340px',
                minWidth: '0',
                boxSizing: 'border-box',
                background: v.T.panel,
                border: `1px solid ${g.bd}`,
                borderRadius: '16px',
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    flex: 'none',
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    display: 'grid',
                    placeItems: 'center',
                    background: g.tint,
                  }}
                >
                  {g.isReal ? (
                    <>
                      <svg
                        aria-hidden="true"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={g.color}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 21c0-9 5-15 15-16-1 10-7 15-15 16zM5 21l8-8" />
                      </svg>
                    </>
                  ) : null}
                  {g.isScreen ? (
                    <>
                      <svg
                        aria-hidden="true"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={g.color}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="6" y="2" width="12" height="20" rx="2.5" />
                        <path d="M11 18h2" />
                      </svg>
                    </>
                  ) : null}
                </div>
                <div style={{ flex: '1', minWidth: '0' }}>
                  <h2 id={g.hid} style={{ margin: '0', fontFamily: 'Bungee, sans-serif', fontSize: '20px', color: g.color }}>
                    {g.title}
                  </h2>
                  <div style={{ fontSize: '12px', fontWeight: '600', color: v.T.muted }}>{g.tag}</div>
                </div>
              </div>
              <p style={{ margin: '0 0 4px', fontSize: '13px', lineHeight: '1.5', color: v.T.muted }}>{g.desc}</p>
              {(g.rows || []).map((r: any, $index: number) => (
                <Fragment key={$index}>
                  <div
                    style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderTop: `1px solid ${v.T.line}` }}
                  >
                    <div style={{ flex: '1', minWidth: '0' }}>
                      <div style={{ fontFamily: 'Bungee, sans-serif', fontSize: '18px' }}>{r.len}</div>
                      <div className="m-rate" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                        <div
                          aria-hidden="true"
                          style={{ width: '56px', height: '6px', borderRadius: '99px', background: v.T.line, overflow: 'hidden' }}
                        >
                          <div style={{ height: '100%', width: `${r.ratePct}%`, background: g.color, borderRadius: '99px' }} />
                        </div>
                        <span style={{ fontSize: '12px', color: v.T.muted }}>{r.rate}</span>
                      </div>
                    </div>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '17px', fontWeight: '800', color: v.T.cash }}>
                      {r.price}
                    </span>
                    <button
                      onClick={r.start}
                      disabled={r.locked}
                      aria-label={r.aria}
                      style={{
                        minHeight: '44px',
                        minWidth: '84px',
                        padding: '0 14px',
                        borderRadius: '10px',
                        border: '0',
                        background: r.bg,
                        color: r.fg,
                        fontWeight: '700',
                        fontSize: '13px',
                      }}
                    >
                      Start
                    </button>
                  </div>
                </Fragment>
              ))}
            </section>
          </Fragment>
        ))}
      </div>
      <div
        style={{
          background: v.T.panel,
          border: `1px solid ${v.T.line}`,
          borderRadius: '16px',
          padding: '18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: '6px 12px' }}>
          <h2 style={{ margin: '0', fontFamily: 'Bungee, sans-serif', fontSize: '18px' }}>Your rewards</h2>
          <span style={{ fontSize: '12px', color: v.T.muted }}>Treats you set the price on</span>
        </div>
        <div>
          <div style={{ fontSize: '13px', color: v.T.text }}>{v.targetMsg}</div>
          <div style={{ height: '8px', background: v.T.line, borderRadius: '99px', marginTop: '6px', overflow: 'hidden' }}>
            <div
              style={{ height: '100%', width: `${v.targetPct}%`, background: v.T.cash, borderRadius: '99px', transition: 'width .6s' }}
            />
          </div>
        </div>
        {(v.rewards || []).map((w: any, $index: number) => (
          <Fragment key={$index}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '6px 0', borderTop: `1px solid ${v.T.line}` }}>
              <div style={{ flex: '1', minWidth: '0', fontSize: '14px', overflowWrap: 'anywhere' }}>{w.name}</div>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '13px', fontWeight: '700', color: v.T.cash }}>
                {w.cost}
              </span>
              <button
                onClick={w.redeem}
                disabled={w.locked}
                style={{
                  minHeight: '44px',
                  padding: '0 14px',
                  borderRadius: '10px',
                  border: '0',
                  background: w.bg,
                  color: w.fg,
                  fontWeight: '700',
                  fontSize: '13px',
                }}
              >
                Redeem
              </button>
              <button
                className="m-remove"
                onClick={w.remove}
                aria-label={`Remove ${w.name}`}
                style={{
                  width: '36px',
                  height: '44px',
                  border: '0',
                  background: 'transparent',
                  display: 'grid',
                  placeItems: 'center',
                  padding: '0',
                }}
              >
                <svg
                  aria-hidden="true"
                  width="14"
                  height="14"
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
        <div
          className="m-rform"
          style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', borderTop: `1px solid ${v.T.line}`, paddingTop: '12px' }}
        >
          <label htmlFor="rName" style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>
            Reward name
          </label>
          <input
            id="rName"
            value={v.rName}
            onChange={v.onRName}
            placeholder="Your own reward"
            style={{
              flex: '1 1 150px',
              minWidth: '0',
              height: '44px',
              boxSizing: 'border-box',
              padding: '0 12px',
              borderRadius: '10px',
              border: `1px solid ${v.T.line2}`,
              background: v.T.bg,
              color: v.T.text,
              font: 'inherit',
              fontSize: '14px',
            }}
          />
          <label htmlFor="rCost" style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>
            Cost in dollars
          </label>
          <input
            id="rCost"
            value={v.rCost}
            onChange={v.onRCost}
            inputMode="numeric"
            placeholder="$ cost"
            style={{
              width: '84px',
              height: '44px',
              boxSizing: 'border-box',
              padding: '0 12px',
              borderRadius: '10px',
              border: `1px solid ${v.T.line2}`,
              background: v.T.bg,
              color: v.T.text,
              font: 'inherit',
              fontSize: '14px',
            }}
          />
          <button
            onClick={v.addReward}
            style={{
              height: '44px',
              padding: '0 14px',
              borderRadius: '10px',
              border: `1px solid ${v.T.acc}`,
              background: 'transparent',
              color: v.T.accText,
              fontWeight: '700',
            }}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
