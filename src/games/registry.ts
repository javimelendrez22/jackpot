// The list of games. To add a game: make games/<id>/ (build.ts, logic.ts if it needs its own play,
// vals.ts, the machine component, a picker card) and register it here, in app/App.tsx (methods),
// app/vals.ts (vals) and features/machine (overlay + picker). See docs/GAMES.md.
import type { GameDef, GameId } from './types';
import { buildClassic } from './classic/build';
import { buildGrid } from './video/build';
import { buildSlot } from './pachislot/build';
import { buildScratch } from './scratch/build';
import { buildPull } from './pulltab/build';
import { buildPrizeWheel } from './prizewheel/build';
import { buildRoulette } from './roulette/build';
import { buildLoot } from './lootbox/build';
import { buildPack } from './packs/build';
import { buildBlindBox } from './blindbox/build';

export const GAMES: Record<GameId, GameDef> = {
  classic: { id: 'classic', name: 'Classic', kind: 'reels', gridKey: 'gridC', build: (k) => buildClassic(k) },
  video: { id: 'video', name: 'Video slot', kind: 'reels', gridKey: 'grid', build: (k) => buildGrid(k) },
  pachislot: { id: 'pachislot', name: 'Pachislot', kind: 'reels', gridKey: 'gridP', build: (k) => buildSlot(k) },
  scratch: { id: 'scratch', name: 'Scratch card', kind: 'ticket', build: (k) => buildScratch(k) },
  pulltab: { id: 'pulltab', name: 'Pull tab', kind: 'ticket', build: (k, x) => buildPull(k, x) },
  prizewheel: { id: 'prizewheel', name: 'Wheel Spin', kind: 'ticket', build: (k, x) => buildPrizeWheel(k, x) },
  roulette: { id: 'roulette', name: 'Roulette', kind: 'ticket', build: (k) => buildRoulette(k) },
  lootbox: { id: 'lootbox', name: 'Loot box', kind: 'ticket', build: (k, x) => buildLoot(k, x) },
  packs: { id: 'packs', name: 'Card pack', kind: 'ticket', build: (k) => buildPack(k) },
  blindbox: { id: 'blindbox', name: 'Blind box', kind: 'ticket', build: (k, x) => buildBlindBox(k, x) },
};

export const GAME_IDS = Object.keys(GAMES) as GameId[];
