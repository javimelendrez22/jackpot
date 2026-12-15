import { parseBackup, migrateSave, backupText, pickSave, loadSave, writeSave } from '../src/core/save';
import { KEY, SAVE } from '../src/core/constants';
import { initialState } from '../src/app/App';

const memory = (init: Record<string, string> = {}) => {
  const m = { ...init };
  return { getItem: (k: string) => (k in m ? m[k] : null), setItem: (k: string, v: string) => void (m[k] = v), m };
};

// What the Design version's "Back up your save" box produces.
const designBackup = {
  app: 'jackpot',
  format: 1,
  key: 'jackpot-todo-v1',
  exportedAt: '2026-12-14T23:50:00.000Z',
  data: {
    tasks: [{ id: 'k1', text: 'Ship it', size: 'L', done: false, hot: true, createdAt: 1797000000000 }],
    rewards: [{ id: 'r1', name: 'Coffee', cost: 300 }],
    xp: 40,
    level: 6,
    coins: 812,
    totalEarned: 2400,
    vipPaid: 2,
    streak: 9,
    chips: 4,
    gems: { diamond: 1, ruby: 2 },
    stats: { jackpots: 1 },
    ledger: [{ id: 'x', at: 1, src: 'spin', cash: 50, text: 'Ship it' }],
    theme: 'xmas',
    roll: null,
  },
};

describe('backup and import', () => {
  it('reads a backup from the Design version', () => {
    const r = parseBackup(JSON.stringify(designBackup));
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.exportedAt).toBe('2026-12-14T23:50:00.000Z');
    expect(r.data.coins).toBe(812);
    expect(r.data.chips).toBe(4);
    expect(r.data.theme).toBe('xmas');
    expect(r.data.gems).toEqual({ diamond: 1, ruby: 2, emerald: 0, sapphire: 0, amethyst: 0 });
    expect(r.data.stats.jackpots).toBe(1);
    expect(r.data.stats.maxCombo).toBe(0);
  });

  it('also reads the raw localStorage value', () => {
    const r = parseBackup(JSON.stringify(designBackup.data));
    expect(r.ok && r.data.level).toBe(6);
  });

  it('turns away text that is not a save', () => {
    expect(parseBackup('hello').ok).toBe(false);
    expect(parseBackup('{"foo":1}').ok).toBe(false);
    expect(parseBackup(JSON.stringify({ ...designBackup, format: 99 })).ok).toBe(false);
  });

  it('round-trips: backup text of a state imports back to the same save', () => {
    const s = { ...initialState(1797000000000), coins: 123, chips: 2 };
    const r = parseBackup(backupText(s));
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.data).toEqual(migrateSave(pickSave(s), 1797000000000));
  });

  it('a half-played game goes back to its start, so it cannot be re-rolled', () => {
    const d = migrateSave({ tasks: [], roll: { phase: 'spinning', mode: 'video' } });
    expect(d!.roll.phase).toBe('ready');
    expect(migrateSave({ tasks: [], roll: { phase: 'done', mode: 'video' } })!.roll).toBeNull();
  });

  it('a wheel left mid-spin keeps the stop it already rolled', () => {
    const ticket = { tier: { k: 'WIN', m: 1 }, grid: { segs: [1, 0], at: 40 } };
    const d = migrateSave({ tasks: [], roll: { phase: 'spinning', mode: 'prizewheel', ticket } });
    expect(d!.roll).toEqual({ phase: 'ready', mode: 'prizewheel', ticket });
  });

  it('saves only the known fields, under the same key as before', () => {
    const mem = memory();
    writeSave({ ...initialState(), toasts: [{ id: 1 }], coins: 5 }, mem);
    const saved = JSON.parse(mem.m[KEY]);
    expect(Object.keys(saved).sort()).toEqual([...SAVE].sort());
    expect(loadSave(mem)!.coins).toBe(5);
  });
});
