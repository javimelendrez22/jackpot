// What a card set is. The game itself knows nothing about baseball: names, art, pack look and labels all come from here.
// To add a set: write sets/<name>.tsx, then list it in sets/index.ts.
import type { JSX } from 'react';

/** The rarities every set has, worst to best. MISPRINT is a top-rarity card printed wrong: it trades for nothing. */
export type PkRarity = 'COMMON' | 'UNCOMMON' | 'RARE' | 'ULTRA' | 'LEGENDARY' | 'MISPRINT';
/** A card's own rarity. Any LEGENDARY card can also turn up as a misprint, so MISPRINT is never listed. */
export type PkBaseRarity = Exclude<PkRarity, 'MISPRINT'>;

export interface PkCardDef {
  /** Saved with a half-opened pack, so don't change one once it's out. */
  id: string;
  rarity: PkBaseRarity;
  name: string;
  /** The small line under the name. */
  sub: string;
  /** Anything the set's Art needs to draw this card. */
  look: any;
}

export interface CardSet {
  id: string;
  /** Printed on the pack. */
  packName: string;
  packKind: string;
  /** What each rarity is called in this set. */
  labels: Record<PkRarity, string>;
  /** At least 5 COMMON cards, and at least one of each other rarity. */
  cards: PkCardDef[];
  /** Pack foil and lettering, from the theme's colours. */
  packLook(T: any): { foil: string; ink: string; sub: string };
  /** The picture on a card, as SVG shapes filling 180 × 172. No ids: many cards are on screen at once. */
  Art(p: { card: PkCardDef; xmas: boolean }): JSX.Element;
  /** The badge on the pack and on card backs. */
  Emblem(p: { size: number }): JSX.Element;
}
