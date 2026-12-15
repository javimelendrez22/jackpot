// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import { Fragment } from 'react';
import type { V } from '../../app/viewTypes';

export function ResetDialog({ v }: { v: V }) {
  return (
    <>
      {v.resetOn ? (
        <>
          <div
            className="m-dialog"
            onClick={v.resetBackdrop}
            onKeyDown={v.resetKey}
            style={{
              position: 'fixed',
              inset: '0',
              zIndex: '66',
              background: v.T.overlay,
              display: 'flex',
              padding: '16px',
              boxSizing: 'border-box',
              overflowY: 'auto',
            }}
          >
            <div
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="rsTitle"
              aria-describedby="rsDesc"
              className="pop"
              style={{
                width: '480px',
                maxWidth: '100%',
                margin: 'auto',
                background: v.T.panel,
                border: `2px solid ${v.T.hot}`,
                borderRadius: '20px',
                padding: '24px',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                boxShadow: '0 30px 60px rgba(0,0,0,.6)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <span style={{ fontSize: '12px', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase', color: v.T.hot }}>
                  {v.resetStepText}
                </span>
                <div aria-hidden="true" style={{ display: 'flex', gap: '6px' }}>
                  <div style={{ width: '28px', height: '6px', borderRadius: '99px', background: v.T.hot }} />
                  <div style={{ width: '28px', height: '6px', borderRadius: '99px', background: v.resetPip2 }} />
                </div>
              </div>
              {v.resetStep1 ? (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <h2 id="rsTitle" style={{ margin: '0', fontFamily: 'Bungee, sans-serif', fontSize: '22px', color: v.T.text }}>
                      Reset all-time stats?
                    </h2>
                    <p id="rsDesc" style={{ margin: '0', fontSize: '14px', color: v.T.muted }}>
                      Everything below goes back to zero. Your VIP tier drops to the bottom and your statement is cleared.
                    </p>
                    <div className="m-facts" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '8px' }}>
                      {(v.resetFacts || []).map((rf: any, $index: number) => (
                        <Fragment key={$index}>
                          <div
                            style={{
                              padding: '10px 12px',
                              borderRadius: '10px',
                              background: v.T.sunk,
                              border: `1px solid ${v.T.line}`,
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'baseline',
                              gap: '8px',
                            }}
                          >
                            <span style={{ fontSize: '12px', color: v.T.muted }}>{rf.k}</span>
                            <span
                              style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '14px', fontWeight: '800', color: v.T.text }}
                            >
                              {rf.v}
                            </span>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                    <p style={{ margin: '0', fontSize: '13px', color: v.T.muted }}>
                      <span style={{ fontWeight: '700', color: v.T.text }}>Kept:</span> your task list, your rewards and Christmas mode.
                    </p>
                    <div className="m-btns" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: '10px' }}>
                      <button
                        id="rsKeep"
                        onClick={v.resetCancel}
                        style={{
                          minHeight: '44px',
                          padding: '0 18px',
                          borderRadius: '10px',
                          border: `1px solid ${v.T.line2}`,
                          background: v.T.inner,
                          color: v.T.text,
                          fontWeight: '700',
                          fontSize: '14px',
                        }}
                      >
                        Keep my stats
                      </button>
                      <button
                        onClick={v.resetNext}
                        style={{
                          minHeight: '44px',
                          padding: '0 18px',
                          borderRadius: '10px',
                          border: `1px solid ${v.T.hot}`,
                          background: 'transparent',
                          color: v.T.hot,
                          fontWeight: '700',
                          fontSize: '14px',
                        }}
                      >
                        Yes, continue
                      </button>
                    </div>
                  </div>
                </>
              ) : null}
              {v.resetStep2 ? (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <h2 id="rsTitle" style={{ margin: '0', fontFamily: 'Bungee, sans-serif', fontSize: '22px', color: v.T.text }}>
                      Are you really sure?
                    </h2>
                    <p id="rsDesc" style={{ margin: '0', fontSize: '14px', color: v.T.muted }}>
                      This can’t be undone. {v.resetLoss}
                    </p>
                    <label htmlFor="resetInput" style={{ fontSize: '13px', fontWeight: '600', color: v.T.text }}>
                      Type <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: '800', color: v.T.hot }}>RESET</span> to
                      confirm
                    </label>
                    <input
                      id="resetInput"
                      value={v.resetTxt}
                      onChange={v.onResetTxt}
                      onKeyDown={v.resetInputKey}
                      autoComplete="off"
                      spellCheck="false"
                      placeholder="RESET"
                      style={{
                        height: '46px',
                        boxSizing: 'border-box',
                        padding: '0 14px',
                        borderRadius: '10px',
                        border: `1px solid ${v.resetInputBd}`,
                        background: v.T.bg,
                        color: v.T.text,
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: '16px',
                        fontWeight: '700',
                        letterSpacing: '2px',
                      }}
                    />
                    <div className="m-btns" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '10px' }}>
                      <button
                        onClick={v.resetBack}
                        style={{
                          minHeight: '44px',
                          padding: '0 16px',
                          borderRadius: '10px',
                          border: `1px solid ${v.T.line2}`,
                          background: 'transparent',
                          color: v.T.muted,
                          fontWeight: '700',
                          fontSize: '14px',
                        }}
                      >
                        Back
                      </button>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                        <button
                          onClick={v.resetCancel}
                          style={{
                            minHeight: '44px',
                            padding: '0 18px',
                            borderRadius: '10px',
                            border: `1px solid ${v.T.line2}`,
                            background: v.T.inner,
                            color: v.T.text,
                            fontWeight: '700',
                            fontSize: '14px',
                          }}
                        >
                          Cancel
                        </button>
                        <button
                          onClick={v.resetDo}
                          disabled={v.resetLocked}
                          style={{
                            minHeight: '44px',
                            padding: '0 18px',
                            borderRadius: '10px',
                            border: '0',
                            background: v.resetBtnBg,
                            color: v.resetBtnFg,
                            fontWeight: '800',
                            fontSize: '14px',
                            cursor: v.resetCursor,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                          }}
                        >
                          <svg
                            aria-hidden="true"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" />
                          </svg>
                          Reset everything
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}
