# Jackpot

A casino-style to-do list. Finish a task, then pick a machine and play for the reward:

- **Classic**: a 3-reel lever slot
- **Video slot**: 5×3 with five paylines
- **Pachislot**: a Japanese-style slot where you stop each reel yourself
- **Scratch card**: scratch off the foil
- **Pull tab**: pull the paper tabs
- **Wheel Spin**: spin a 16-segment prize wheel
- **Roulette**: spin the ball, and win the chip on the number it stops on
- **Loot box**: break the lock and see which cash and gem prize it stops on
- **Card pack**: rip open a pack of baseball cards and trade in the best one, where a rarer card is worth more cash
- **Blind box**: tear open a toy box and see which costumed bear is inside; rarer bears pay more

Every machine has the same odds: 45% win, 55% lose. A losing spin still gives you the task's XP. There's also a hot task, bounties, combos, a jackpot meter, a loot chest, gems, VIP tiers, a daily wheel, achievements, Happy Hour, breaks you can buy, Neon Chips for Free Play, and a Christmas mode.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run check    # type-check + tests
npm run build    # static site in dist/, host anywhere
```

## Hosting

The app is hosted with GitHub Pages at https://javimelendrez22.github.io/jackpot/. Every push to `main` runs the checks and, if they pass, publishes the new version (`.github/workflows/deploy.yml`).

## Your data

Progress is saved in your browser (localStorage), so it stays on that device and that browser. To move it:

1. In the old app, go to **Vault → Back up your save → Show backup**, then copy it or download it.
2. In this app, go to **Vault → Import a backup**, paste the text or choose the file, then click **Check backup** and **Replace my save**.

Backups from the original Claude Design version import as they are.

## Working on it

Read [CLAUDE.md](CLAUDE.md) for the rules and the layout of the code. Read [docs/GAMES.md](docs/GAMES.md) for how the games work and how to add one.
