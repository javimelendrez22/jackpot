// What a blind box series is made of. A series is data only: who is in it, what they wear, and how the box looks.
import type { ReactNode } from 'react';
import type { THEMES } from '../../../core/theme';

/** A colour name from core/theme.ts, so a series follows the casino and Christmas looks. */
export type ThemeColor = {
  [K in keyof typeof THEMES.casino]: (typeof THEMES.casino)[K] extends string ? K : never;
}[keyof typeof THEMES.casino];

/** Rarities that pay, rarest first. Which tier each one pays is in build.ts. */
export type Rarity = 'secret' | 'super' | 'rare' | 'common';

/**
 * A costume is drawn over the bear in BearArt.tsx, in this order. Coordinates are the bear's own:
 * x 0 to 200, y -40 to 236, head centred on (100, 84), body from about y 130 to 214.
 */
export interface Costume {
  /** Behind the bear: wings, capes, tails. */
  back?: ReactNode;
  /** On the body. Clipped to the body's outline, so stripes and panels can overrun. */
  body?: ReactNode;
  /** Arm and foot colours, when the costume covers them. */
  sleeve?: string;
  boot?: string;
  /** Over the head but under the face: hoods and masks with a face opening. */
  hood?: ReactNode;
  /** Over everything: hats, glasses, helmets. */
  top?: ReactNode;
  /** Held in a paw. */
  hand?: ReactNode;
  /** Hides the bear's own ears, for costumes that cover them. */
  noEars?: boolean;
}

export interface Bear {
  id: string;
  name: string;
  fur: string;
  /** Muzzle, inner ears and tummy. */
  cream: string;
  /** Eyes, nose and mouth. Dark unless the fur is dark. */
  ink?: string;
  costume: Costume;
}

export interface Series {
  name: string;
  /** The words on the front of the box. */
  boxTitle: [string, string];
  box: { front: ThemeColor; strip: ThemeColor; ink: ThemeColor };
  rarity: Record<Rarity, { name: string; color: ThemeColor }>;
  bears: Record<Rarity, Bear[]>;
  /** The bear that pays nothing. It wears no costume, so it can't be mistaken for a prize. */
  blank: Bear;
}
