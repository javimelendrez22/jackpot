// Pull tab play: drag or tap tabs to open five windows on the pre-rolled result.
import { PT_N } from './build';

export const pulltabMethods = {
  ptLive() {
    const R = this.state.roll;
    return !!R && R.mode === 'pulltab' && !!R.ticket && (R.phase === 'ready' || R.phase === 'spinning');
  },
  ptDown(i, e) {
    if (!this.ptLive() || (this.state.ptOpen || [])[i]) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (x) {}
    this.ptDrag = { i, x0: e.clientX, w: e.currentTarget.offsetWidth || 300, dx: 0, moved: false };
  },
  ptMove(i, e) {
    const d = this.ptDrag;
    if (!d || d.i !== i) return;
    d.dx = Math.max(0, e.clientX - d.x0);
    if (d.dx > 6) d.moved = true;
    if (d.dx > d.w * 0.45) {
      this.ptDrag = null;
      this.ptOpenTab(i);
      return;
    }
    if (!this.ptRaf)
      this.ptRaf = requestAnimationFrame(() => {
        this.ptRaf = null;
        const q = this.ptDrag;
        this.setState({ ptPull: q ? { i: q.i, dx: Math.round(q.dx) } : null });
      });
    if (d.moved && !d.creak) {
      d.creak = true;
      this.ptTearSnd(0.35);
    }
  },
  ptUp(i) {
    const d = this.ptDrag;
    if (!d || d.i !== i) return;
    this.ptDrag = null;
    if (d.moved) {
      this.ptNoClick = Date.now();
      this.setState({ ptPull: null });
      this.sfx('tap');
    }
  },
  ptClick(i) {
    if (Date.now() - (this.ptNoClick || 0) < 400) return;
    this.ptOpenTab(i);
  },
  ptOpenTab(i) {
    if (!this.ptLive()) return;
    const s = this.state;
    const R = s.roll;
    const open = (s.ptOpen || []).slice();
    if (open[i]) return;
    open[i] = true;
    this.setState({ ptOpen: open, ptPull: null, roll: R.phase === 'ready' ? Object.assign({}, R, { phase: 'spinning' }) : R });
    this.ptTearSnd(1);
    try {
      if (navigator.vibrate) navigator.vibrate(14);
    } catch (e) {}
    this.later(() => {
      const gone = (this.state.ptGone || []).slice();
      gone[i] = true;
      this.setState({ ptGone: gone });
    }, 560);
    const w = R.ticket.grid[i];
    const shown = open.filter(Boolean).length;
    this.later(() => {
      if (w[0] === w[1] && w[1] === w[2]) this.sfx('prize');
      else if (w.filter((x) => x === '7').length === 2) this.psSfx('reach');
      else this.scDing(shown);
    }, 260);
    if (shown === PT_N) this.ptFinish(900);
  },
  ptOpenAll() {
    if (!this.ptLive()) return;
    const R = this.state.roll;
    this.setState({ ptOpen: Array(PT_N).fill(true), ptPull: null, roll: Object.assign({}, R, { phase: 'spinning' }) });
    this.ptTearSnd(1);
    this.later(() => this.ptTearSnd(0.8), 120);
    this.later(() => this.ptTearSnd(0.7), 240);
    this.later(() => this.setState({ ptGone: Array(PT_N).fill(true) }), 600);
    this.ptFinish(700);
  },
  ptFinish(ms) {
    if (this.ptFinishing) return;
    this.ptFinishing = true;
    this.later(() => {
      this.ptFinishing = false;
      const R = this.state.roll;
      if (!R || R.mode !== 'pulltab' || R.phase === 'done' || !R.ticket) return;
      const t = R.ticket;
      this.finishRoll(R, t.tier, { grid: t.grid, cells: t.cells, near: t.near, lineText: t.lineText });
    }, ms);
  },
  ptTearSnd(vol) {
    if (this.props.sound === false) return;
    try {
      const ac = this.ctx();
      const X = this.state.theme === 'xmas';
      if (!this.tearBuf) {
        const n = Math.floor(ac.sampleRate * 0.4);
        const b = ac.createBuffer(1, n, ac.sampleRate);
        const ch = b.getChannelData(0);
        for (let i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * (Math.random() < 0.08 ? 1 : 0.45);
        this.tearBuf = b;
      }
      const t0 = ac.currentTime;
      const src = ac.createBufferSource();
      src.buffer = this.tearBuf;
      const f = ac.createBiquadFilter();
      f.type = 'bandpass';
      f.Q.value = 1.4;
      f.frequency.setValueAtTime(X ? 4200 : 3000, t0);
      f.frequency.exponentialRampToValueAtTime(X ? 1600 : 1100, t0 + 0.3);
      const g = ac.createGain();
      const v = 0.11 * vol;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(v, t0 + 0.02);
      g.gain.setValueAtTime(v, t0 + 0.2);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.34);
      src.connect(f);
      f.connect(g);
      g.connect(ac.destination);
      src.start(t0);
      src.stop(t0 + 0.36);
      if (X && vol >= 1) this.sleigh(0.05, 2);
    } catch (e) {}
  },
};
