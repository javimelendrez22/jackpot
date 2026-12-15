# CLAUDE.md

Jackpot is a casino-style to-do list. Every finished task opens a machine picker, and the player picks a game to play for that task's reward. Rewards only come from finishing tasks. They never come from just opening the app.

It's a Vite + React + TypeScript app with no backend. Progress is saved in the browser's localStorage.

## Commands

- `npm run dev`: dev server at http://localhost:5173
- `npm run check`: type-check and run every test. **Run this before you finish.** Tests must pass.
- `npm run build`: production build in `dist/`
- `npm run format`: Prettier

## Rules that must never break

1. **One set of odds for every game.** These are 10× 3%, 5× 8%, 2× 14%, 1× 20%, near miss 20% and no win 35%, which means 45% win and 55% lose. The odds live only in `src/core/odds.ts`. Change them only if the user asks.
2. **What a game shows must match what's paid.** The result is rolled first, with `rollTier()`. The game then only lays out a board that shows that result (`build()`). A game never decides its own payout. `tests/payouts.test.ts` checks every game against every result.
3. **Losing spins still give the task's XP** and still count toward streak, daily goal and combo. Only cash and gems are a gamble.
4. **Free Play** costs 1 Neon Chip per game and pays play money only. Nothing real changes.
5. **The look.** Dark slate with neon green and a slanted white "Jackpot" wordmark (Poppins 800 italic). Christmas mode switches to pine green, red, gold, snow and bells. All colours come from `src/core/theme.ts` (`v.T.*` in components).
6. **Keep these features:** hot task, bounties, combo, jackpot meter, loot chest, gems, VIP tiers, daily wheel, achievements, Happy Hour, breaks, Neon Chips, Vault statement, backup and import, sounds.
7. **The save format** (key `jackpot-todo-v1`, fields in `SAVE` in `core/constants.ts`) must keep loading old saves. If you add a field, add it to `SAVE`, give it a default in `initialState()` (`app/App.tsx`), and backfill it in `migrateSave()` (`core/save.ts`). Add a test for it.

## How the code is laid out

```
src/
  core/        shared logic: odds.ts, constants.ts, theme.ts, util.ts, save.ts, sound.ts
  app/         App.tsx (state + lifecycle), vals.ts (builds the view values `v`), AppView.tsx
  features/    non-game parts: header, banners, tasks, rewards, vault, wheel, machine (overlay, picker, payout flow), effects
  games/       one folder per game, plus registry.ts, types.ts and shared/ (reel helpers)
  styles/      global.css (shared animations and classes)
tests/         vitest: odds, payouts per game, save/import, app behaviour
docs/GAMES.md  the game contract: what a game folder holds and how it plugs in
```

How it fits together:

- `App` (a React class component) holds all state. Each area adds its actions as a mixin object, such as `taskMethods`, `machineMethods` and `pachislotMethods`. These are assigned onto `App.prototype` at the bottom of `app/App.tsx`. Inside them, `this` is the app.
- `buildVals(app)` in `app/vals.ts` turns state into one flat object `v`: display strings, colours and click handlers. Each game adds its part from `games/<id>/vals.ts`.
- Components are plain functions of `v` (`({ v }) => JSX`). They hold no state. To change behaviour, change the actions or the vals. To change the look, change the component.
- Styles are mostly inline. Shared keyframes and classes are in `styles/global.css`. A game's own classes are in `games/<id>/<id>.css`.

## Working in parallel: who owns what

Several agents can work at the same time if each one stays in its lane. Each agent works on its own branch, or its own git worktree, and opens its own PR.

- **Game work.** For example "make the pachislot reels spin longer" or "redesign the scratch card". Stay inside `src/games/<id>/`. That folder holds the board builder, the play logic, the view values, the machine and picker components, and the CSS. Two agents on two different games won't touch the same file.
- **Feature work.** Tasks, rewards, vault and so on: stay inside `src/features/<area>/`. A new view value goes in `app/vals.ts`.
- **Shared files** need care. Change them only when the task truly needs it, keep the change small, and say so in the PR:
  - `src/core/*`
  - `src/app/*`
  - `src/games/registry.ts`, `src/games/types.ts`, `src/games/shared/*`
  - `src/features/machine/*` (the payout flow every game uses)
  - `src/styles/global.css`
  - `package.json`

  If two agents both need a shared change, one makes it first and the other rebases.
- **Sounds** are all in `core/sound.ts` (shared), apart from the scratch and tear sounds in the scratch and pull tab folders.
- Don't rename `v.*` keys that another area's components read. Add new keys instead.

## Checking your work

- `npm run check` must pass.
- For anything visual, run the dev server and look at the page at 1280 px wide and at phone width (390 px). Check both the casino and the Christmas look. To reach a machine, finish a task, or use Free Play with a chip.
- Fonts come from Google Fonts. If they're blocked where you are, headings fall back to system fonts. That isn't a bug in the app.

## Design reference

The app started as a Claude Design canvas: https://claude.ai/artifact/CsmMak9hoBKbtDqbnMZwKN (`project/Main.dc.html`). That canvas is the original look and is no longer the source. This repo is. Use the canvas only to compare against the original design.
