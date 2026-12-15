# The game contract

Every prize game is a folder in `src/games/`. They all follow the same contract. This means an agent can rework one game without touching the others, and the odds and payout rules hold for every game.

## The one rule

**The result is decided before the game shows anything, and the game only displays it.**

1. The player finishes a task (or spends a chip for Free Play) and picks a machine.
2. `rollTier()` in `core/odds.ts` picks the result, called a tier:

   | Tier       | Pays | Chance | Gem                |
   | ---------- | ---- | ------ | ------------------ |
   | `JACKPOT`  | 10×  | 3%     | diamond            |
   | `MEGA WIN` | 5×   | 8%     | ruby               |
   | `DOUBLE`   | 2×   | 14%    | emerald / sapphire |
   | `WIN`      | 1×   | 20%    | amethyst           |
   | `SO CLOSE` | 0    | 20%    | none (near miss)   |
   | `NO WIN`   | 0    | 35%    | none               |

3. The game's `build(tier)` lays out a board that shows exactly that tier. It shows no extra wins, and nothing that looks like a bigger prize.
4. The player plays it out: pulls the lever, stops the reels, scratches, pulls the tabs, or spins the wheel or the ball.
5. The game calls `finishRoll(R, tier, outcome)` from `features/machine/machineMethods.ts`. That function alone pays out cash, XP, gems and meters, writes the Vault statement and shows the result.

Cash for a roll = `base × multiplier ÷ 2`. `base` is the task's XP (Quick 10, Medium 25, Big 50) × 2 for a hot task × combo × bounty × 2 in Happy Hour. A game's pay table must use this formula. It's available as `base` in the game's `vals()`.

## What a game folder holds

| File                    | What it does                                                                                                                                                  |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `build.ts`              | Symbols, the default board, how to evaluate a board, and `build<Name>(tier)`, which returns an `Outcome` (`grid`, `cells` to highlight, `near` cells, `lineText`). |
| `logic.ts`              | Play actions, if the game needs its own (pachislot stop buttons, scratching, pulling tabs). A mixin object assigned onto `App`.                                   |
| `vals.ts`               | `<name>Vals(ctx)`: the view values the game's components read (`v.*`).                                                                                         |
| `<Name>.tsx`            | The machine itself, shown in the overlay while this game is played, including its result panel.                                                               |
| `<Name>PickerCard.tsx`  | Its card in the "Choose your game" picker.                                                                                                                     |
| `<name>.css`            | Classes only this game uses.                                                                                                                                   |

Shared helpers are in `games/shared/`: reel symbols, symbol drawing and reel columns.

Two kinds of game:

- **Reel games** (`kind: 'reels'`: classic, video, pachislot) roll when the player pulls. `pull()` in `machineMethods.ts` spins Classic and Video. Pachislot takes over with `playSlot()` and stops on the player's button presses.
- **Ticket games** (`kind: 'ticket'`: scratch, pulltab, prizewheel, roulette, lootbox, packs, blindbox) roll when picked, in `pickMachine()`. The ticket is stored in `roll.ticket`, and the player reveals it. Wheel Spin (`prizewheel`) is one of these: the stop is in the ticket, and `pwSpin()` only turns the wheel to it. It is separate from the daily wheel in `features/wheel`. In Roulette, the pocket the ball stops in is in the ticket too. In Blind box, the bear is: its series (bears, costumes, rarity names, box look) is data in `games/blindbox/series/`, and `BB_PAYS` in its `build.ts` says which tier each rarity pays.

### Card packs: adding a set

The card pack game (`packs`) keeps its cards apart from its play. A card set (`games/packs/sets/<name>.tsx`) holds the names, art, pack look and rarity labels, and fits the `CardSet` type in `sets/types.ts`. Baseball is the only one so far. To add another, write its file and list it in `sets/index.ts`. New packs come from `CURRENT_SET`.

Rarity sets the pay, the same way in every set: Legendary 10×, Ultra rare 5×, Rare 2×, Uncommon 1×, Common 0. A near miss is a Legendary card stamped as a misprint, which is worth $0. Only the last card in a pack can be better than a Common.

## Testing a game

`tests/payouts.test.ts` builds every game for every tier 600 times, in casino and Christmas mode. It reads each board back with an evaluator that is independent of the builder, and fails if the board would pay more or less than the tier. If you change how a game's board looks, keep its read-back in that test up to date. This test is how the "what's shown matches what's paid" rule is enforced.

## Adding a new game

1. Make `src/games/<id>/` with the files above. Write `build.ts` first, then add the game to `tests/payouts.test.ts` (read-back and near-miss check) and get it passing.
2. Register it in `games/registry.ts` (`GAMES`), and add its id to `GameId` in `games/types.ts`.
3. Plug it in. These are shared files, so keep each change small:
   - `app/App.tsx`: add its `logic.ts` mixin, if it has one.
   - `app/vals.ts`: spread in `...<name>Vals(ctx)`.
   - `features/machine/MachineOverlay.tsx`: render `<Machine v={v} />`.
   - `features/machine/MachinePicker.tsx`: render its picker card.
   - `core/constants.ts`: add it to `MODE_NAME`.
4. Make sure Free Play works: it uses the same flow, and `finishFree()` handles the payout.
5. Run `npm run check`, then play it in the browser, in both looks.

## Phones

Under 640 px wide, `styles/global.css` applies a set of `m-*` classes. A game uses these:

- `m-dock` on the row that holds the main button (Spin, Collect, Again). It stays pinned to the bottom of the screen while the machine scrolls. No parent between it and the dialog may have `overflow: hidden`; use `overflow: clip`.
- `m-hide` on decoration that can go on a phone, such as a coin tray.
- `m-pick`, `m-pick-art` and `m-pick-name` in the picker card, which becomes a one-line row.

Anything else a game needs on a phone goes in a media query in its own CSS file.
