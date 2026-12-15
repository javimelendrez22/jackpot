// Saving, loading, backup and import.
// The save is the same shape the Design version used (localStorage key 'jackpot-todo-v1'),
// so a backup copied from the old app imports here unchanged.
import { KEY, SAVE, CHEST_FULL } from './constants';
import { gemZero, statsZero, vipIndex } from './util';
import { GRID0 } from '../games/video/build';
import { GRIDC0 } from '../games/classic/build';
import { GRIDP0 } from '../games/pachislot/build';

export const BACKUP_FORMAT = 1;

export type SaveData = Record<string, any>;

/** Picks the saved fields out of the app state. */
export function pickSave(state: Record<string, any>): SaveData {
  const out: SaveData = {};
  SAVE.forEach((k) => {
    out[k] = state[k];
  });
  return out;
}

/**
 * Fills in anything an older save is missing and repairs odd values.
 * Returns null when the data isn't a Jackpot save.
 */
export function migrateSave(s: any, now: number = Date.now()): SaveData | null {
  if (!s || typeof s !== 'object' || !Array.isArray(s.tasks)) return null;
  const f: any = Object.assign(
    {
      stats: statsZero(),
      achieved: {},
      wins: [],
      happyUntil: 0,
      wheelDay: null,
      wheelDeg: 0,
      setsPaid: 0,
      roll: null,
      ledger: [],
      earnedBy: {},
    },
    s,
  );
  if (!Array.isArray(f.ledger)) f.ledger = [];
  if (!f.earnedBy || typeof f.earnedBy !== 'object') f.earnedBy = {};
  f.gems = Object.assign(gemZero(), s.gems);
  if (!(f.chips >= 0)) f.chips = 0;
  f.stats = Object.assign(statsZero(), s.stats);
  if (f.totalEarned == null) f.totalEarned = f.coins || 0;
  if (f.chestPts == null) f.chestPts = Math.min(CHEST_FULL - 1, (s.chest || 0) * 10);
  delete f.chest;
  if (f.vipPaid == null) f.vipPaid = vipIndex(f.totalEarned);
  f.tasks = f.tasks.map((t: any) => (t.createdAt ? t : Object.assign({}, t, { createdAt: now })));
  if (!Array.isArray(f.grid) || f.grid.length !== 5) f.grid = GRID0;
  if (f.roll && f.roll.phase === 'done') f.roll = null;
  if (!Array.isArray(f.gridC) || f.gridC.length !== 3) f.gridC = GRIDC0;
  if (!Array.isArray(f.gridP) || f.gridP.length !== 3) f.gridP = GRIDP0;
  // A game left half-played goes back to its start, so its result can't be re-rolled.
  if (f.roll) f.roll = Object.assign({}, f.roll, { phase: f.roll.mode ? 'ready' : 'choose' });
  // Only keep known fields.
  const out: SaveData = {};
  SAVE.forEach((k) => {
    if (k in f) out[k] = f[k];
  });
  return out;
}

export interface Storage {
  getItem(k: string): string | null;
  setItem(k: string, v: string): void;
}

export function loadSave(storage: Storage | undefined = globalThis.localStorage): SaveData | null {
  try {
    return migrateSave(JSON.parse(storage?.getItem(KEY) || 'null'));
  } catch {
    return null;
  }
}

export function writeSave(state: Record<string, any>, storage: Storage | undefined = globalThis.localStorage) {
  try {
    storage?.setItem(KEY, JSON.stringify(pickSave(state)));
  } catch {
    /* storage full or blocked: nothing to do */
  }
}

/** The backup text the Vault's "Back up your save" box shows (same format as the Design version). */
export function backupText(state: Record<string, any>, now: Date = new Date()): string {
  return JSON.stringify({ app: 'jackpot', format: BACKUP_FORMAT, key: KEY, exportedAt: now.toISOString(), data: pickSave(state) });
}

export type ImportResult = { ok: true; data: SaveData; exportedAt: string | null } | { ok: false; error: string };

/**
 * Reads backup text. Accepts the backup format, or the raw value of the old
 * 'jackpot-todo-v1' localStorage entry.
 */
export function parseBackup(text: string): ImportResult {
  let obj: any;
  try {
    obj = JSON.parse(String(text || '').trim());
  } catch {
    return { ok: false, error: 'That isn’t valid backup text. Copy the whole thing, from the first { to the last }.' };
  }
  let raw = obj;
  let exportedAt: string | null = null;
  if (obj && typeof obj === 'object' && obj.app === 'jackpot' && obj.data) {
    if (typeof obj.format === 'number' && obj.format > BACKUP_FORMAT) {
      return { ok: false, error: 'This backup comes from a newer version of Jackpot.' };
    }
    raw = obj.data;
    exportedAt = typeof obj.exportedAt === 'string' ? obj.exportedAt : null;
  }
  const data = migrateSave(raw);
  if (!data) return { ok: false, error: 'This doesn’t look like a Jackpot save: it has no task list.' };
  return { ok: true, data, exportedAt };
}
