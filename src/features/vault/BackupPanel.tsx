// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import type { V } from '../../app/viewTypes';

export function BackupPanel({ v }: { v: V }) {
  return (
    <section
      aria-labelledby="backupTitle"
      style={{
        background: v.T.panel,
        border: `1px solid ${v.T.line}`,
        borderRadius: '16px',
        padding: '16px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px 24px' }}>
        <div style={{ flex: '1 1 320px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <h2 id="backupTitle" style={{ margin: '0', fontFamily: 'Bungee, sans-serif', fontSize: '18px', color: v.T.xp }}>
            Back up your save
          </h2>
          <p style={{ margin: '0', fontSize: '13px', color: v.T.muted }}>
            Copy everything this browser has saved (tasks, cash, XP, gems, chips, streak, Vault history) so you can import it somewhere
            else. Nothing here changes.
          </p>
        </div>
        <button
          id="bkOpen"
          onClick={v.backupToggle}
          aria-expanded={v.backupExpanded}
          style={{
            flex: 'none',
            minHeight: '44px',
            padding: '0 16px',
            borderRadius: '10px',
            border: `1px solid ${v.T.xp}`,
            background: 'transparent',
            color: v.T.xp,
            fontWeight: '700',
            fontSize: '14px',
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
            <path d="M12 3v12M7 10l5 5 5-5M4 19h16" />
          </svg>
          {v.backupBtnLabel}
        </button>
      </div>
      {v.backupOpen ? (
        <>
          <label htmlFor="backupText" style={{ fontSize: '12px', color: v.T.muted }}>
            Your save · {v.backupSize}
          </label>
          <textarea
            id="backupText"
            readOnly={true}
            value={v.backupTxt}
            onFocus={v.backupSelect}
            spellCheck={false}
            style={{
              width: '100%',
              boxSizing: 'border-box',
              height: '140px',
              resize: 'vertical',
              padding: '10px 12px',
              borderRadius: '10px',
              border: `1px solid ${v.T.line2}`,
              background: v.T.sunk,
              color: v.T.text,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
              lineHeight: '1.4',
            }}
          />
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
            <button
              onClick={v.backupCopy}
              style={{
                minHeight: '44px',
                padding: '0 16px',
                borderRadius: '10px',
                border: `1px solid ${v.T.xp}`,
                background: v.T.xp,
                color: '#061426',
                fontWeight: '700',
                fontSize: '14px',
              }}
            >
              Copy backup
            </button>
            <a
              href={v.backupHref}
              download={v.backupFile}
              style={{
                minHeight: '44px',
                padding: '0 16px',
                borderRadius: '10px',
                border: `1px solid ${v.T.line2}`,
                color: v.T.text,
                fontWeight: '700',
                fontSize: '14px',
                display: 'inline-flex',
                alignItems: 'center',
                textDecoration: 'none',
              }}
            >
              Download file
            </a>
            <span role="status" style={{ fontSize: '13px', color: v.backupMsgCol }}>
              {v.backupMsg}
            </span>
          </div>
        </>
      ) : null}
      <div style={{ borderTop: `1px solid ${v.T.line}`, paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h3 id="importTitle" style={{ margin: '0', fontFamily: 'Bungee, sans-serif', fontSize: '15px', color: v.T.text }}>
          Import a backup
        </h3>
        <p style={{ margin: '0', fontSize: '13px', color: v.T.muted }}>
          Paste backup text from another browser or the old Design version, or pick a downloaded file. You’ll see what’s in it before
          anything changes.
        </p>
        <label htmlFor="importText" className="sr">
          Backup text to import
        </label>
        <textarea
          id="importText"
          value={v.importTxt}
          onChange={v.onImportTxt}
          spellCheck={false}
          placeholder='{"app":"jackpot", …}'
          style={{
            width: '100%',
            boxSizing: 'border-box',
            height: '90px',
            resize: 'vertical',
            padding: '10px 12px',
            borderRadius: '10px',
            border: `1px solid ${v.T.line2}`,
            background: v.T.sunk,
            color: v.T.text,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
            lineHeight: '1.4',
          }}
        />
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
          {v.importNotReady ? (
            <>
              <button
                onClick={v.importCheck}
                disabled={v.importCantCheck}
                style={{
                  minHeight: '44px',
                  padding: '0 16px',
                  borderRadius: '10px',
                  border: `1px solid ${v.importCantCheck ? v.T.line2 : v.T.xp}`,
                  background: 'transparent',
                  color: v.importCantCheck ? v.T.muted : v.T.xp,
                  fontWeight: '700',
                  fontSize: '14px',
                }}
              >
                Check backup
              </button>
              <label
                style={{
                  minHeight: '44px',
                  padding: '0 16px',
                  borderRadius: '10px',
                  border: `1px solid ${v.T.line2}`,
                  color: v.T.text,
                  fontWeight: '700',
                  fontSize: '14px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  cursor: 'pointer',
                }}
              >
                Choose file
                <input type="file" accept=".json,application/json,text/plain" onChange={v.importFile} className="sr" />
              </label>
            </>
          ) : null}
          {v.importReady ? (
            <>
              <button
                onClick={v.importDo}
                style={{
                  minHeight: '44px',
                  padding: '0 16px',
                  borderRadius: '10px',
                  border: `1px solid ${v.T.hot}`,
                  background: v.T.hot,
                  color: v.T.happyText,
                  fontWeight: '700',
                  fontSize: '14px',
                }}
              >
                Replace my save
              </button>
              <button
                onClick={v.importCancel}
                style={{
                  minHeight: '44px',
                  padding: '0 16px',
                  borderRadius: '10px',
                  border: `1px solid ${v.T.line2}`,
                  background: 'transparent',
                  color: v.T.text,
                  fontWeight: '700',
                  fontSize: '14px',
                }}
              >
                Cancel
              </button>
            </>
          ) : null}
        </div>
        <p role="status" style={{ margin: '0', fontSize: '13px', color: v.importMsgCol }}>
          {v.importMsg}
        </p>
      </div>
    </section>
  );
}
