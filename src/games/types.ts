import type { Tier, TierKey } from '../core/odds';

/**
 * What every game's build() returns: a layout that SHOWS the result it was given.
 * - grid: the symbols (shape depends on the game)
 * - cells: winning positions to highlight; near: near-miss positions
 * - lineText: one line saying what happened ("Three 7s on the line")
 */
export interface Outcome {
  grid: any;
  cells: any[];
  near: any[];
  lineText: string;
  lineJa?: string;
  key?: string;
}

export type GameId =
  'classic' | 'video' | 'pachislot' | 'scratch' | 'pulltab' | 'prizewheel' | 'roulette' | 'lootbox' | 'packs' | 'blindbox';

export interface GameDef {
  id: GameId;
  name: string;
  /** 'reels': spun by the machine engine (pull). 'ticket': built up front and revealed by the player. */
  kind: 'reels' | 'ticket';
  /** Lay out a board that shows `tier`. Must never show more or less than the tier pays. */
  build(tier: TierKey, xmas: boolean): Outcome;
  /** Which state key holds this game's board between plays (reel games only). */
  gridKey?: 'grid' | 'gridC' | 'gridP';
}

export type { Tier, TierKey };
