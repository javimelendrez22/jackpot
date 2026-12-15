// Scratch card play: canvas foil you scratch off; six spots reveal the pre-rolled result.
import { SC0 } from './build';

export const scratchMethods = {
  attachFoil(el) {
    if (!el) {
      this.foilEl = null;
      return;
    }
    if (el === this.foilEl) return;
    this.foilEl = el;
    this.foilTries = 0;
    try {
      requestAnimationFrame(() => this.drawFoil());
    } catch (e) {
      this.drawFoil();
    }
  },
  spotRects(W, H, d) {
    const g = 10 * d;
    const w = (W - 2 * g) / 3;
    const h = (H - g) / 2;
    return [0, 1, 2, 3, 4, 5].map((i) => ({ x: (i % 3) * (w + g), y: Math.floor(i / 3) * (h + g), w, h }));
  },
  drawFoil() {
    const el = this.foilEl;
    if (!el) return;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    if (!w || !h) {
      this.foilTries = (this.foilTries || 0) + 1;
      if (this.foilTries < 40) requestAnimationFrame(() => this.drawFoil());
      return;
    }
    const d = Math.min(2, window.devicePixelRatio || 1);
    this.foilD = d;
    el.width = Math.round(w * d);
    el.height = Math.round(h * d);
    const c = el.getContext('2d');
    const W = el.width;
    const H = el.height;
    const X = this.state.theme === 'xmas';
    c.globalCompositeOperation = 'source-over';
    const gr = c.createLinearGradient(0, 0, W, H);
    const stops = X
      ? ['#A87400', '#FFE89A', '#D4A017', '#FFF4C2', '#C08A0A', '#FFE07A']
      : ['#7D8896', '#E6EBF0', '#AEB8C2', '#F5F7FA', '#8E9AA6', '#DDE3E9'];
    stops.forEach((col, i) => gr.addColorStop(i / (stops.length - 1), col));
    c.fillStyle = gr;
    c.fillRect(0, 0, W, H);
    c.save();
    c.globalAlpha = 0.13;
    c.strokeStyle = '#FFFFFF';
    c.lineWidth = 5 * d;
    for (let x = -H; x < W; x += 18 * d) {
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x + H, H);
      c.stroke();
    }
    c.restore();
    const dots = Math.round((W * H) / (55 * d * d));
    for (let i = 0; i < dots; i++) {
      c.fillStyle = Math.random() < 0.5 ? 'rgba(255,255,255,.55)' : 'rgba(0,0,0,.12)';
      c.fillRect(Math.random() * W, Math.random() * H, d, d);
    }
    const ink = X ? 'rgba(92,58,0,.6)' : 'rgba(40,52,66,.55)';
    this.spotRects(W, H, d).forEach((r) => {
      c.strokeStyle = ink;
      c.lineWidth = 1.5 * d;
      c.setLineDash([4 * d, 4 * d]);
      c.strokeRect(r.x + 6 * d, r.y + 6 * d, r.w - 12 * d, r.h - 12 * d);
      c.setLineDash([]);
      c.fillStyle = ink;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = 18 * d + 'px sans-serif';
      c.fillText('✦', r.x + r.w / 2, r.y + r.h / 2 - 12 * d);
      c.font = 12 * d + 'px Bungee, Impact, sans-serif';
      c.fillText('SCRATCH', r.x + r.w / 2, r.y + r.h / 2 + 10 * d);
    });
    const rev = this.state.scRev || [];
    this.spotRects(W, H, d).forEach((r, i) => {
      if (rev[i]) c.clearRect(r.x - 1, r.y - 1, r.w + 2, r.h + 2);
    });
    const R = this.state.roll;
    if (R && R.phase === 'done') c.clearRect(0, 0, W, H);
  },
  scPos(e) {
    const el = this.foilEl;
    const r = el.getBoundingClientRect();
    return { x: ((e.clientX - r.left) * el.width) / (r.width || 1), y: ((e.clientY - r.top) * el.height) / (r.height || 1) };
  },
  scDown(e) {
    const R = this.state.roll;
    if (!R || R.mode !== 'scratch' || !this.foilEl || (R.phase !== 'ready' && R.phase !== 'spinning')) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (x) {}
    try {
      e.preventDefault();
    } catch (x) {}
    this.scIsDown = true;
    const p = this.scPos(e);
    this.scLast = p;
    this.scratchAt(p, p);
    if (R.phase === 'ready') this.setState({ roll: Object.assign({}, R, { phase: 'spinning' }) });
  },
  scMove(e) {
    if (!this.scIsDown || !this.foilEl) return;
    const p = this.scPos(e);
    this.scratchAt(this.scLast, p);
    this.scLast = p;
    const t = Date.now();
    if (t - (this.scChk || 0) > 90) {
      this.scChk = t;
      this.scCheck();
    }
  },
  scUp() {
    if (!this.scIsDown) return;
    this.scIsDown = false;
    this.scCheck();
  },
  scratchAt(a, b) {
    const el = this.foilEl;
    if (!el) return;
    const c = el.getContext('2d');
    const d = this.foilD || 1;
    c.save();
    c.globalCompositeOperation = 'destination-out';
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.lineWidth = 32 * d;
    c.beginPath();
    c.moveTo(a.x, a.y);
    c.lineTo(b.x + 0.01, b.y);
    c.stroke();
    for (let k = 0; k < 4; k++) {
      const an = Math.random() * 6.283;
      const rr = (14 + Math.random() * 6) * d;
      c.beginPath();
      c.arc(b.x + Math.cos(an) * rr, b.y + Math.sin(an) * rr, (2 + Math.random() * 4) * d, 0, 6.283);
      c.fill();
    }
    c.restore();
    this.scratchSnd(Math.hypot(b.x - a.x, b.y - a.y) / d);
  },
  scCheck() {
    const el = this.foilEl;
    const R = this.state.roll;
    if (!el || !R || R.mode !== 'scratch' || R.phase === 'done' || !el.width) return;
    const c = el.getContext('2d');
    const d = this.foilD || 1;
    const rev = (this.state.scRev || []).slice();
    const newly = [];
    this.spotRects(el.width, el.height, d).forEach((r, i) => {
      if (rev[i]) return;
      const x = Math.floor(r.x);
      const y = Math.floor(r.y);
      const w = Math.max(1, Math.floor(r.w));
      const h = Math.max(1, Math.floor(r.h));
      let data;
      try {
        data = c.getImageData(x, y, w, h).data;
      } catch (er) {
        return;
      }
      let clear = 0;
      let tot = 0;
      const st = Math.max(1, Math.round(3 * d));
      for (let yy = 0; yy < h; yy += st)
        for (let xx = 0; xx < w; xx += st) {
          tot += 1;
          if (data[(yy * w + xx) * 4 + 3] < 128) clear += 1;
        }
      if (clear / tot >= 0.5) {
        rev[i] = true;
        newly.push(i);
        c.clearRect(r.x - 1, r.y - 1, r.w + 2, r.h + 2);
      }
    });
    if (!newly.length) return;
    const grid = R.ticket ? R.ticket.grid : SC0;
    const prev = (this.state.scRev || []).slice();
    const before = prev.filter(Boolean).length;
    this.setState({ scRev: rev });
    const shown = rev.filter(Boolean).length;
    this.scDing(shown);
    const n7 = grid.filter((g, i) => rev[i] && g === '7').length;
    const n7b = grid.filter((g, i) => prev[i] && g === '7').length;
    if (n7 === 2 && n7b < 2 && shown < 6) {
      this.psSfx('reach');
    }
    try {
      if (navigator.vibrate) navigator.vibrate(12);
    } catch (e) {}
    if (shown === 6 && before < 6) this.scFinish();
  },
  scRevealAll() {
    const R = this.state.roll;
    if (!R || R.mode !== 'scratch' || (R.phase !== 'ready' && R.phase !== 'spinning')) return;
    const el = this.foilEl;
    if (el && el.width) el.getContext('2d').clearRect(0, 0, el.width, el.height);
    this.setState({ scRev: [true, true, true, true, true, true], roll: Object.assign({}, R, { phase: 'spinning' }) });
    this.sfx('pull');
    this.scFinish();
  },
  scFinish() {
    if (this.scFinishing) return;
    this.scFinishing = true;
    this.scIsDown = false;
    this.later(() => {
      this.scFinishing = false;
      const R = this.state.roll;
      if (!R || R.mode !== 'scratch' || R.phase === 'done' || !R.ticket) return;
      const t = R.ticket;
      this.finishRoll(R, t.tier, { grid: t.grid, cells: t.cells, near: t.near, lineText: t.lineText });
    }, 450);
  },
  scratchSnd(dist) {
    if (this.props.sound === false || dist < 2) return;
    const now = Date.now();
    if (now - (this.scSndAt || 0) < 55) return;
    this.scSndAt = now;
    try {
      const ac = this.ctx();
      if (!this.noiseBuf) {
        const n = Math.floor(ac.sampleRate * 0.08);
        const b = ac.createBuffer(1, n, ac.sampleRate);
        const ch = b.getChannelData(0);
        for (let i = 0; i < n; i++) ch[i] = Math.random() * 2 - 1;
        this.noiseBuf = b;
      }
      const src = ac.createBufferSource();
      src.buffer = this.noiseBuf;
      const f = ac.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.value = (this.state.theme === 'xmas' ? 5200 : 3400) + Math.random() * 900;
      f.Q.value = 0.9;
      const g = ac.createGain();
      const t0 = ac.currentTime;
      const v = Math.min(0.09, 0.03 + dist * 0.0015);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(v, t0 + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.07);
      src.connect(f);
      f.connect(g);
      g.connect(ac.destination);
      src.start(t0);
      src.stop(t0 + 0.08);
    } catch (e) {}
  },
};

/** Called once from the App constructor: stable handlers for the foil canvas. */
export function scratchInit(app: any) {
  app.foilRef = (el) => app.attachFoil(el);
  app.scH = { down: (e) => app.scDown(e), move: (e) => app.scMove(e), up: () => app.scUp(), all: () => app.scRevealAll() };
}
