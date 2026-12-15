// Every sound is synthesised with Web Audio: no audio files. Shared by all games.
// Game-only sounds live in that game's folder (scratch/logic.ts, pulltab/logic.ts).
import { pick } from './util';

export const soundMethods = {
  ctx() {
    const C = window.AudioContext || (window as any).webkitAudioContext;
    this.ac = this.ac || new C();
    return this.ac;
  },
  beep(freqs, gap, type) {
    if (this.props.sound === false) return;
    try {
      const C = window.AudioContext || (window as any).webkitAudioContext;
      this.ac = this.ac || new C();
      const ac = this.ac;
      freqs.forEach((f, i) => {
        const o = ac.createOscillator();
        const g = ac.createGain();
        const t = ac.currentTime + i * (gap || 0.09);
        o.type = type || 'square';
        o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.06, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
        o.connect(g);
        g.connect(ac.destination);
        o.start(t);
        o.stop(t + 0.17);
      });
    } catch (e) {}
  },
  sfx(name, i) {
    if (this.props.sound === false) return;
    if (name === 'stop') this.thunk(i);
    if (this.state.theme === 'xmas') {
      this.xsfx(name, i);
      return;
    }
    const M = {
      tap: [[660, 880], 0.07],
      pull: [[150, 95], 0.08, 'sawtooth'],
      stop: [[300 + (i || 0) * 70]],
      win: [[523, 784]],
      near: [[392, 370], 0.14],
      big: [[523, 659, 784, 1047, 784, 1047, 1319], 0.08],
      level: [[392, 523, 659, 784, 1047], 0.07],
      collect: [[880, 1175], 0.06],
      tick: [[1100], 0.05, 'triangle'],
      prize: [[523, 659, 784, 1047], 0.08],
      cash: [[659, 784, 988]],
      toggle: [[523, 784]],
      lose: [[311, 294, 277, 247], 0.22, 'triangle'],
    };
    const x = M[name];
    if (x) this.beep(x[0], x[1], x[2]);
  },
  bell(f, t, dur, vol) {
    const ac = this.ctx();
    const t0 = ac.currentTime + t;
    const d = dur || 0.6;
    [
      [1, 1],
      [2.76, 0.35],
      [5.4, 0.12],
    ].forEach((pv) => {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = 'sine';
      o.frequency.value = f * pv[0];
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime((vol || 0.08) * pv[1], t0 + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + d / Math.sqrt(pv[0]));
      o.connect(g);
      g.connect(ac.destination);
      o.start(t0);
      o.stop(t0 + d + 0.05);
    });
  },
  sleigh(t, hits) {
    for (let h = 0; h < hits; h++) {
      const tt = t + h * 0.07 + Math.random() * 0.02;
      [2400, 3150, 4020, 5260].forEach((f) => this.bell(f * (0.97 + Math.random() * 0.06), tt, 0.18, 0.016));
    }
  },
  tune(notes, t0, beat) {
    let t = t0;
    notes.forEach((nd) => {
      this.bell(nd[0], t, Math.max(0.35, nd[1] * beat * 1.6), 0.09);
      t += nd[1] * beat;
    });
    return t;
  },
  xsfx(name, i) {
    try {
      const E = 659.3,
        G = 784,
        C = 523.3,
        D = 587.3,
        F = 698.5;
      if (name === 'tap' || name === 'toggle' || name === 'collect') this.sleigh(0, name === 'toggle' ? 8 : 4);
      else if (name === 'pull') this.sleigh(0, 7);
      else if (name === 'stop') this.bell([C, D, E, G, 1046.5][i || 0], 0, 0.5, 0.07);
      else if (name === 'tick') this.bell(1568, 0, 0.18, 0.035);
      else if (name === 'win') {
        this.tune(
          [
            [E, 1],
            [E, 1],
            [E, 2],
          ],
          0,
          0.16,
        );
        this.sleigh(0.5, 4);
      } else if (name === 'near')
        this.tune(
          [
            [G, 1],
            [F, 1],
            [D, 2],
          ],
          0,
          0.2,
        );
      else if (name === 'lose')
        this.tune(
          [
            [392, 1],
            [349.2, 1],
            [329.6, 1],
            [261.6, 2],
          ],
          0,
          0.24,
        );
      else if (name === 'big' || name === 'prize') {
        const end = this.tune(
          [
            [E, 1],
            [E, 1],
            [E, 2],
            [E, 1],
            [E, 1],
            [E, 2],
            [E, 1],
            [G, 1],
            [C, 1.5],
            [D, 0.5],
            [E, 4],
          ],
          0,
          0.16,
        );
        this.sleigh(0, 8);
        this.sleigh(end - 0.5, 10);
      } else if (name === 'level')
        this.tune(
          [
            [D, 1],
            [G, 1],
            [G, 0.5],
            [880, 0.5],
            [G, 0.5],
            [740, 0.5],
            [E, 1],
            [E, 1],
          ],
          0,
          0.22,
        );
      else if (name === 'cash') {
        this.sleigh(0, 5);
        this.tune(
          [
            [1046.5, 1],
            [G, 1],
            [E, 2],
          ],
          0.1,
          0.14,
        );
      }
    } catch (e) {}
  },
  startHum() {
    if (this.props.sound === false) return;
    try {
      this.stopHum(true);
      const ac = this.ctx();
      const x = this.state.theme === 'xmas';
      const t = ac.currentTime;
      const o = ac.createOscillator();
      const f = ac.createBiquadFilter();
      const g = ac.createGain();
      const l = ac.createOscillator();
      const lg = ac.createGain();
      o.type = x ? 'triangle' : 'sawtooth';
      o.frequency.value = x ? 120 : 64;
      f.type = 'lowpass';
      f.frequency.value = x ? 900 : 480;
      l.frequency.value = 13;
      lg.gain.value = x ? 7 : 9;
      l.connect(lg);
      lg.connect(o.frequency);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.055, t + 0.08);
      o.connect(f);
      f.connect(g);
      g.connect(ac.destination);
      o.start(t);
      l.start(t);
      this.hum = { o, g, l, base: x ? 120 : 64 };
    } catch (e) {}
  },
  setHum(n) {
    if (!this.hum) return;
    try {
      const ac = this.ctx();
      this.hum.g.gain.setTargetAtTime(Math.max(0.0001, (0.055 * n) / 5), ac.currentTime, 0.04);
      this.hum.o.frequency.setTargetAtTime(this.hum.base * (0.75 + n * 0.07), ac.currentTime, 0.08);
    } catch (e) {}
  },
  stopHum(now) {
    try {
      const ac = this.ctx();
      const t = ac.currentTime;
      const end = now ? 0.02 : 0.18;
      [this.hum, this.riser].forEach((h) => {
        if (!h) return;
        h.g.gain.cancelScheduledValues(t);
        h.g.gain.setTargetAtTime(0.0001, t, end / 3);
        h.o.stop(t + end + 0.05);
        if (h.l) h.l.stop(t + end + 0.05);
      });
    } catch (e) {}
    this.hum = null;
    this.riser = null;
  },
  startRiser(dur) {
    if (this.props.sound === false) return;
    try {
      const ac = this.ctx();
      const t = ac.currentTime;
      const x = this.state.theme === 'xmas';
      const o = ac.createOscillator();
      const g = ac.createGain();
      const l = ac.createOscillator();
      const lg = ac.createGain();
      o.type = x ? 'sine' : 'triangle';
      o.frequency.setValueAtTime(x ? 440 : 220, t);
      o.frequency.exponentialRampToValueAtTime(x ? 1760 : 990, t + dur);
      l.frequency.value = 9;
      lg.gain.value = 0.02;
      l.connect(lg);
      lg.connect(g.gain);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.035, t + dur * 0.8);
      o.connect(g);
      g.connect(ac.destination);
      o.start(t);
      l.start(t);
      this.riser = { o, g, l };
    } catch (e) {}
  },
  spinTick(n) {
    if (this.props.sound === false || n <= 0) return;
    try {
      if (this.state.theme === 'xmas') {
        this.bell(pick([1568, 1760, 2093, 2349, 2637]), 0, 0.12, 0.012 + n * 0.003);
        return;
      }
      const ac = this.ctx();
      const t = ac.currentTime;
      const o = ac.createOscillator();
      const g = ac.createGain();
      const f = ac.createBiquadFilter();
      o.type = 'square';
      o.frequency.value = pick([900, 1100, 1300]);
      f.type = 'bandpass';
      f.frequency.value = 1800;
      f.Q.value = 4;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.03 + n * 0.006, t + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
      o.connect(f);
      f.connect(g);
      g.connect(ac.destination);
      o.start(t);
      o.stop(t + 0.04);
    } catch (e) {}
  },
  thunk(i) {
    try {
      const ac = this.ctx();
      const t = ac.currentTime;
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(170, t);
      o.frequency.exponentialRampToValueAtTime(55, t + 0.14);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.16, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(g);
      g.connect(ac.destination);
      o.start(t);
      o.stop(t + 0.2);
    } catch (e) {}
  },
  psSfx(name) {
    if (this.props.sound === false) return;
    try {
      const X = this.state.theme === 'xmas';
      const ac = this.ctx();
      const t = ac.currentTime;
      const sweep = (f0, f1, dur, type, vol) => {
        const o = ac.createOscillator();
        const g = ac.createGain();
        o.type = type;
        o.frequency.setValueAtTime(f0, t);
        o.frequency.exponentialRampToValueAtTime(f1, t + dur);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.05);
        o.connect(g);
        g.connect(ac.destination);
        o.start(t);
        o.stop(t + dur + 0.08);
      };
      if (name === 'lever') {
        this.thunk(0);
        if (X) this.sleigh(0, 4);
        else sweep(240, 120, 0.08, 'square', 0.04);
      } else if (name === 'stop') {
        if (X) this.bell(1568, 0, 0.3, 0.07);
        else sweep(1180, 760, 0.09, 'sine', 0.14);
      } else if (name === 'reach') {
        if (X)
          this.tune(
            [
              [1318.5, 0.5],
              [1568, 0.5],
              [1318.5, 0.5],
              [1568, 0.5],
              [2093, 1],
            ],
            0,
            0.11,
          );
        else this.beep([988, 1319, 988, 1319, 988, 1319, 1568], 0.085, 'square');
      } else if (name === 'lamp') {
        if (X) {
          this.bell(1046.5, 0, 0.8, 0.07);
          this.bell(1318.5, 0.04, 0.8, 0.06);
          this.bell(1568, 0.08, 0.8, 0.06);
        } else {
          sweep(900, 2600, 0.28, 'sine', 0.09);
        }
      }
    } catch (e) {}
  },
  scDing(n) {
    if (this.props.sound === false) return;
    try {
      if (this.state.theme === 'xmas') this.bell([1046.5, 1174.7, 1318.5, 1396.9, 1568, 1760][Math.max(0, n - 1) % 6], 0, 0.45, 0.06);
      else this.beep([560 + n * 80, 840 + n * 120], 0.05, 'triangle');
    } catch (e) {}
  },
  // ---------- pull-tabs
  breakBell() {
    if (this.props.sound === false) return;
    try {
      [
        [1046.5, 0],
        [1318.5, 0.45],
        [1568, 0.9],
        [2093, 1.35],
      ].forEach((b) => this.bell(b[0], b[1], 1.6, 0.1));
      if (this.state.theme === 'xmas') this.sleigh(1.6, 8);
    } catch (e) {}
  },
};
