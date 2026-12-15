// A running break, full screen. Each break type has its own scene behind the same timer and buttons.
import './breaks.css';
import type { V } from '../../app/viewTypes';
import { RealScene } from './RealScene';
import { ScreenScene } from './ScreenScene';

// Outside the component so React calls it once, when the view opens, not on every tick.
const focusOnOpen = (el: HTMLElement | null) => el?.focus({ preventScroll: true });

export function BreakScreen({ v }: { v: V }) {
  if (!v.brkFull) return null;
  const C = v.brkReal ? v.T.brkReal : v.T.brkScreen;
  return (
    <div
      ref={focusOnOpen}
      className={`brk ${v.brkReal ? 'brk-real' : 'brk-screen'}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="brkTitle"
      aria-describedby="brkSub"
      tabIndex={-1}
      onKeyDown={v.brkKey}
      style={{ background: C.sky, color: C.text }}
    >
      {v.brkReal ? <RealScene v={v} /> : <ScreenScene v={v} />}
      <div className="brk-info">
        <h2 id="brkTitle" className="brk-title">
          {v.brkTitle}
        </h2>
        <div
          className="brk-clock"
          role="timer"
          aria-label={`${v.brkClock} left`}
          style={v.brkReal ? undefined : { textShadow: `.04em .04em 0 ${C.shadow}, .08em .08em 0 ${C.shadow2}` }}
        >
          {[...v.brkClock].map((ch: string, i: number) => (
            <span key={i} className={ch === ':' ? 'brk-colon' : 'brk-digit'}>
              {ch}
            </span>
          ))}
        </div>
        <p id="brkSub" className="brk-sub" style={{ color: C.soft }}>
          {v.brkSub}
        </p>
      </div>
      <div className="brk-actions">
        <button
          onClick={v.brkHide}
          title="Back to the app. The break keeps running (Esc)"
          style={v.brkReal ? { background: C.btn, color: C.text, borderColor: C.btnLine } : { background: C.ink, color: C.text }}
        >
          Minimize
        </button>
        <button
          onClick={v.endBreak}
          style={v.brkReal ? { background: C.btn, color: C.text, borderColor: C.btnLine } : { background: C.btn, color: C.onBtn }}
        >
          End break
        </button>
      </div>
    </div>
  );
}
