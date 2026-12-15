import { VIP, BOUNTY_PCT, GEM_ORDER, DAY, CHIP } from './constants';

export function dayKey(t) {
  const d = new Date(t);
  return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
}
export function need(l) {
  return 100 + (l - 1) * 50;
}
export function pick(a) {
  return a[Math.floor(Math.random() * a.length)];
}
export function shuffle(a) {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const x = b[i];
    b[i] = b[j];
    b[j] = x;
  }
  return b;
}
export function fmtMult(m) {
  return String(Math.round(m * 100) / 100);
}
export function money(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}
export function mmss(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}
export function gemZero() {
  return { diamond: 0, ruby: 0, emerald: 0, sapphire: 0, amethyst: 0 };
}
export function statsZero() {
  return { maxCombo: 0, jackpots: 0, bounties: 0, happyTasks: 0, goalHit: 0 };
}
export function vipIndex(e) {
  let i = 0;
  VIP.forEach((v, k) => {
    if (e >= v[1]) i = k;
  });
  return i;
}
export function bountyPct(t, s, now) {
  return t && s.bountyId === t.id && s.bountyDay === dayKey(now) ? BOUNTY_PCT : 0;
}
export function randomGem() {
  const r = Math.random() * 97;
  return r < 10 ? 'ruby' : r < 35 ? 'emerald' : r < 57 ? 'sapphire' : 'amethyst';
}
export function addGems(g0, sets0, keys) {
  const gems = Object.assign(gemZero(), g0);
  keys.forEach((k) => {
    gems[k] += 1;
  });
  const sets = Math.min.apply(
    null,
    GEM_ORDER.map((k) => gems[k]),
  );
  let setsPaid = sets0 || 0;
  let bonus = 0;
  if (sets > setsPaid) {
    bonus = 250 * (sets - setsPaid);
    setsPaid = sets;
  }
  return { gems, setsPaid, bonus };
}
export let uid = Date.now();
export function nid() {
  uid += 1;
  return 'k' + uid;
}
export function bank(n, src, cash, text = '', extra = null) {
  const e = Object.assign({ id: nid(), at: Date.now(), src, cash: cash || 0, text: text || '' }, extra || {});
  n.ledger = [e].concat(n.ledger || []).slice(0, 120);
  if (cash > 0) {
    const by = Object.assign({}, n.earnedBy);
    by[src] = (by[src] || 0) + cash;
    n.earnedBy = by;
  }
}
export function fmtWhen(t, now) {
  const tm = new Date(t).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  if (dayKey(t) === dayKey(now)) return 'Today ' + tm;
  if (dayKey(t) === dayKey(now - DAY)) return 'Yesterday ' + tm;
  return new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ', ' + tm;
}
export function freeRoll() {
  return {
    phase: 'choose',
    mode: null,
    free: true,
    text: 'Any game, no task needed',
    size: 'M',
    hot: false,
    bPct: 0,
    happy: false,
    comboMult: 1,
  };
}
export function chipLabel(q, X) {
  return q + ' ' + (q === 1 ? (X ? CHIP.xone : CHIP.one) : X ? CHIP.xname : CHIP.name);
}
