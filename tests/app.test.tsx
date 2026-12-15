import { createRef } from 'react';
import { render, screen, act, fireEvent } from '@testing-library/react';
import { App } from '../src/app/App';
import { ODDS, makeTier } from '../src/core/odds';
import { GAMES } from '../src/games/registry';
import { THEMES } from '../src/core/theme';
import { KEY } from '../src/core/constants';

const memory = (init: Record<string, string> = {}) => {
  const m = { ...init };
  return { getItem: (k: string) => (k in m ? m[k] : null), setItem: (k: string, v: string) => void (m[k] = v), m };
};

function mount(save?: object) {
  const mem = memory(save ? { [KEY]: JSON.stringify(save) } : {});
  const ref = createRef<App>();
  const utils = render(<App ref={ref} sound={false} storage={mem} />);
  return { ...utils, app: ref.current as any, mem };
}

const quiet = {
  achieved: Object.fromEntries(
    ['first', 'goal', 'combo', 'streak3', 'streak7', 'bounty', 'happy', 'diamond', 'set', 'jackpot', 'level5', 'k1'].map((k) => [k, true]),
  ),
};
const base = { tasks: [{ id: 't1', text: 'Write tests', size: 'M', done: false, hot: false, createdAt: 1 }], rewards: [], ...quiet };

describe('the app', () => {
  it('renders the wordmark, the stats and the starter tasks', () => {
    mount();
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Jackpot');
    expect(screen.getByRole('button', { name: /Complete Reply to the email/ })).toBeTruthy();
  });

  it('loads a saved game', () => {
    mount({ ...base, coins: 777 });
    expect(screen.getAllByText('$777').length).toBeGreaterThan(0);
  });

  it('paints the browser bar and page edge in the current look', () => {
    document.head.innerHTML = '<meta name="theme-color" content="#000000" />';
    const bar = () => document.querySelector('meta[name="theme-color"]')!.getAttribute('content');
    const { app } = mount({ ...base, theme: 'xmas' });
    expect(bar()).toBe(THEMES.xmas.bg);
    act(() => app.toggleTheme());
    expect(bar()).toBe(THEMES.casino.bg);
    expect(document.body.style.backgroundColor).not.toBe('');
  });

  it('finishing a task opens the machine picker with every game', () => {
    const { app } = mount(base);
    act(() => app.complete('t1'));
    expect(app.state.roll.phase).toBe('choose');
    for (const g of Object.values(GAMES))
      expect(
        screen.getByRole('button', {
          name: new RegExp(
            'Play ' +
              ({
                pulltab: 'pull',
                scratch: 'scratcher',
                prizewheel: 'wheel',
                lootbox: 'loot box',
                packs: 'card pack',
                blindbox: 'blind box',
              }[g.id as string] ?? g.id),
          ),
        }),
      ).toBeTruthy();
  });

  it.each(Object.keys(GAMES))('picking %s shows that machine and no other', (id) => {
    const { app } = mount(base);
    act(() => app.complete('t1'));
    act(() => app.pickMachine(id));
    const v = app.renderVals();
    const flags = {
      classic: 'isClassic',
      video: 'isVideo',
      pachislot: 'isSlot',
      scratch: 'isScratch',
      pulltab: 'isPull',
      prizewheel: 'isPrizeWheel',
      roulette: 'isRoulette',
      lootbox: 'isLoot',
      packs: 'isPacks',
      blindbox: 'isBlindBox',
    };
    expect(
      Object.entries(flags)
        .filter(([, f]) => v[f])
        .map(([g]) => g),
    ).toEqual([id]);
  });

  it('a losing spin still pays the task XP, never cash', () => {
    const { app } = mount(base);
    act(() => app.complete('t1'));
    const R = app.state.roll;
    const G = GAMES.video.build('NO WIN', false);
    act(() => app.finishRoll(R, makeTier('NO WIN'), G));
    expect(app.state.coins).toBe(0);
    expect(app.state.xp).toBe(25);
    expect(app.state.totalDone).toBe(1);
    expect(app.state.streak).toBe(1);
  });

  it.each([
    ['WIN', 1],
    ['DOUBLE', 2],
    ['MEGA WIN', 5],
    ['JACKPOT', 10],
  ] as const)('a %s pays base × %i ÷ 2 in cash', (k, m) => {
    const { app } = mount({ ...base, jackpot: 0, chestPts: 0 });
    act(() => app.complete('t1'));
    const R = app.state.roll;
    act(() => app.finishRoll(R, makeTier(k), GAMES.classic.build(k, false)));
    expect(app.state.coins).toBe(Math.round((25 * m) / 2));
    expect(app.state.ledger[0]).toMatchObject({ src: 'spin', tier: k, cash: Math.round((25 * m) / 2) });
  });

  it('Free Play costs one chip and changes nothing real', () => {
    const { app } = mount({ ...base, chips: 2, coins: 100, xp: 10 });
    act(() => app.startFree());
    act(() => app.pickMachine('classic'));
    expect(app.state.chips).toBe(1);
    const R = app.state.roll;
    act(() => app.finishRoll(R, makeTier('JACKPOT'), GAMES.classic.build('JACKPOT', false)));
    expect(app.state.coins).toBe(100);
    expect(app.state.xp).toBe(10);
    expect(app.state.result.free).toBe(true);
  });

  it.each([false, true])('Wheel Spin pays what it stops on (Free Play: %s)', (free) => {
    vi.useFakeTimers();
    try {
      for (const r of [0.01, 0.05, 0.2, 0.4, 0.6, 0.9]) {
        const { app, unmount } = mount({ ...base, chips: 1, jackpot: 0, chestPts: 0 });
        act(() => (free ? app.startFree() : app.complete('t1')));
        const rnd = vi.spyOn(Math, 'random').mockReturnValue(r);
        act(() => app.pickMachine('prizewheel'));
        rnd.mockRestore();
        const { grid, tier } = app.state.roll.ticket;
        act(() => screen.getByRole('button', { name: 'Spin the wheel' }).click());
        expect(app.state.roll.phase).toBe('spinning');
        act(() => void vi.advanceTimersByTime(7000));
        expect(app.state.roll.phase).toBe('done');
        // Read the stop from the turn the wheel is drawn with.
        const turn = parseFloat(app.renderVals().pwTransform.slice(7));
        const mult = grid.segs[Math.floor((((-turn % 360) + 360) % 360) / (360 / grid.segs.length))];
        expect(mult).toBe(tier.m);
        expect(app.state.result.coins).toBe(Math.round((25 * mult) / 2));
        expect(app.state.coins).toBe(free ? 0 : Math.round((25 * mult) / 2));
        expect(app.state.xp > 0 || app.state.level > 1).toBe(!free);
        expect(app.state.chips).toBe(free ? 0 : 1);
        unmount();
      }
    } finally {
      vi.useRealTimers();
    }
  });

  it('roulette pays what was rolled when it was picked, even after a reload', () => {
    vi.useFakeTimers();
    try {
      const { app, mem, unmount } = mount({ ...base, chips: 1, jackpot: 0, chestPts: 0 });
      act(() => app.complete('t1'));
      act(() => app.pickMachine('roulette'));
      act(() => app.pull()); // the slots' lever does nothing here
      expect(app.state.roll.phase).toBe('ready');
      const { grid, tier } = app.state.roll.ticket;
      act(() => app.rouletteSpin());
      expect(app.state.roll.phase).toBe('spinning');
      unmount();

      const again = mount(JSON.parse(mem.m[KEY])).app;
      expect(again.state.roll.phase).toBe('ready');
      expect(again.state.roll.ticket.grid).toEqual(grid);
      act(() => again.rouletteSpin());
      act(() => vi.advanceTimersByTime(7000));
      expect(again.state.result.label).toBe(tier.k);
      expect(again.state.coins).toBe(Math.round((25 * grid.bets[grid.pocket]) / 2));
      expect(again.state.totalDone).toBe(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it('a loot box pays the cash and gem on its card, once, and a skipped box leaves the next one alone', () => {
    vi.useFakeTimers();
    try {
      const { app } = mount({ ...base, chips: 2 });
      act(() => app.complete('t1'));
      act(() => app.pickMachine('lootbox'));
      const R = app.state.roll;
      const win = { ...GAMES.lootbox.build('DOUBLE', false), tier: makeTier('DOUBLE', 0.1), serial: '1' };
      act(() => app.setState({ roll: { ...R, ticket: win } }));
      const hit = () => act(() => screen.getByRole('button', { name: 'Hit the lock' }).click());
      hit();
      hit();
      expect(app.state.roll.phase).toBe('ready');
      hit();
      expect(app.state.roll.phase).toBe('spinning');
      act(() => screen.getByRole('button', { name: 'Skip' }).click());
      expect(app.state.roll.phase).toBe('done');
      expect(app.state.ledger.filter((e: any) => e.src === 'spin')).toMatchObject([{ cash: 25, gems: ['emerald'], mode: 'lootbox' }]);
      expect(app.state.gems.emerald).toBe(1);

      act(() => app.collect());
      act(() => app.startFree());
      act(() => app.pickMachine('lootbox'));
      act(() => app.lbOpen());
      act(() => vi.advanceTimersByTime(5000));
      expect(app.state.roll.phase).toBe('spinning');
      act(() => vi.advanceTimersByTime(1000));
      expect(app.state.roll.phase).toBe('done');
      expect(app.state.ledger.filter((e: any) => e.src === 'spin').length).toBe(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it.each([false, true])('a card pack pays what its best card says (Free Play: %s)', (free) => {
    vi.useFakeTimers();
    try {
      for (const k of ['JACKPOT', 'MEGA WIN', 'DOUBLE', 'WIN', 'SO CLOSE', 'NO WIN'] as const) {
        const { app, unmount } = mount({ ...base, chips: 1, jackpot: 0, chestPts: 0 });
        act(() => (free ? app.startFree() : app.complete('t1')));
        act(() => app.pickMachine('packs'));
        const ticket = { ...GAMES.packs.build(k, false), tier: makeTier(k), serial: '1' };
        act(() => app.setState({ roll: { ...app.state.roll, ticket } }));
        act(() => screen.getByRole('button', { name: 'Rip open the pack' }).click());
        act(() => void vi.advanceTimersByTime(900));
        for (let i = 1; i <= 5; i++) act(() => screen.getByRole('button', { name: `Flip card ${i} of 5` }).click());
        expect(app.state.roll.phase).toBe('spinning');
        const before = app.state.coins;
        act(() => void vi.advanceTimersByTime(3500));
        expect(app.state.roll.phase).toBe('done');
        // Read the cash off the cards themselves.
        const best = Math.max(...app.renderVals().pkCards.map((c: any) => Number(c.cash.slice(1))));
        expect(best).toBe(Math.round((25 * makeTier(k).m) / 2));
        expect(app.state.result.coins).toBe(best);
        expect(app.state.coins - before).toBe(free ? 0 : best);
        expect(app.state.xp > 0 || app.state.level > 1).toBe(!free);
        unmount();
      }
    } finally {
      vi.useRealTimers();
    }
  });

  it('revealing a whole card pack at once pays once, and leaves the next pack alone', () => {
    vi.useFakeTimers();
    try {
      const { app } = mount({ ...base, chips: 1 });
      act(() => app.complete('t1'));
      act(() => app.pickMachine('packs'));
      act(() =>
        app.setState({ roll: { ...app.state.roll, ticket: { ...GAMES.packs.build('JACKPOT', false), tier: makeTier('JACKPOT') } } }),
      );
      act(() => app.pkRip());
      act(() => void vi.advanceTimersByTime(900));
      for (let i = 0; i < 5; i++) act(() => app.pkFlip());
      expect(app.state.pkCharge).toBe(true);
      const all = () => act(() => screen.getByRole('button', { name: 'Reveal all' }).click());
      all();
      all();
      act(() => void vi.advanceTimersByTime(1900));
      expect(app.state.roll.phase).toBe('done');
      expect(app.state.totalDone).toBe(1);
      expect(app.state.ledger.filter((e: any) => e.src === 'spin')).toMatchObject([{ cash: 125, mode: 'packs' }]);

      act(() => app.collect());
      act(() => app.startFree());
      act(() => app.pickMachine('packs'));
      act(() => void vi.advanceTimersByTime(5000));
      expect(app.state.roll.phase).toBe('ready');
      expect(app.state.pkStep).toBe(0);
      all();
      act(() => void vi.advanceTimersByTime(3000));
      expect(app.state.roll.phase).toBe('done');
      expect(app.state.ledger.filter((e: any) => e.src === 'spin').length).toBe(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it.each([false, true])('a blind box pays what its bear is listed at (Free Play: %s)', (free) => {
    vi.useFakeTimers();
    try {
      for (const { 0: k } of ODDS) {
        const { app, unmount } = mount({ ...base, chips: 1, jackpot: 0, chestPts: 0 });
        act(() => (free ? app.startFree() : app.complete('t1')));
        act(() => app.pickMachine('blindbox'));
        const ticket = { ...GAMES.blindbox.build(k, false), tier: makeTier(k), serial: '1' };
        act(() => app.setState({ roll: { ...app.state.roll, ticket } }));
        const row = (name: string) => app.renderVals().bbPay.find((p: any) => p.name === name);
        act(() => screen.getByRole('button', { name: 'Shake the box' }).click());
        fireEvent.change(screen.getByRole('slider', { name: 'Tear the strip' }), { target: { value: '60' } });
        expect(app.state.bb).toMatchObject({ shakes: 1, tear: 60 });
        act(() => screen.getByRole('button', { name: 'Tear it open' }).click());
        act(() => screen.getAllByRole('button', { name: 'Open the bag' })[0].click());
        expect(app.state.roll.phase).toBe('spinning');
        // On the way there, the bag never glows for a rarer bear than the one inside.
        const ranks = { WIN: 1, DOUBLE: 2, 'MEGA WIN': 3, JACKPOT: 4 } as Record<string, number>;
        for (let t = 0; t < 4000 && app.state.roll.phase === 'spinning'; t += 50) {
          expect(app.renderVals().bbGlow).toBeLessThanOrEqual(ranks[k] ?? 0);
          act(() => void vi.advanceTimersByTime(50));
        }
        expect(app.state.roll.phase).toBe('done');
        const v = app.renderVals();
        const listed = row(v.bbRarity === 'No costume' ? v.bbBear.name : v.bbRarity);
        expect('$' + app.state.result.coins).toBe(listed.cash);
        expect(app.state.coins).toBe(free ? 0 : Math.round((25 * makeTier(k).m) / 2));
        expect(app.state.xp > 0 || app.state.level > 1).toBe(!free);
        unmount();
      }
    } finally {
      vi.useRealTimers();
    }
  });

  it('a skipped blind box leaves the next one alone, and a reload keeps the same bear', () => {
    vi.useFakeTimers();
    try {
      const { app, mem, unmount } = mount({ ...base, chips: 2 });
      act(() => app.startFree());
      act(() => app.pickMachine('blindbox'));
      act(() => app.bbTear(100));
      act(() => app.bbOpenBag());
      act(() => app.bbSkip());
      expect(app.state.roll.phase).toBe('done');
      act(() => app.freeAgain());
      act(() => app.pickMachine('blindbox'));
      expect(app.renderVals().bbSealed).toBe(true);
      act(() => void vi.advanceTimersByTime(6000));
      expect(app.state.roll.phase).toBe('ready');
      const { grid } = app.state.roll.ticket;
      unmount();
      const again = mount(JSON.parse(mem.m[KEY])).app;
      expect(again.renderVals().bbSealed).toBe(true);
      expect(again.state.roll.ticket.grid).toEqual(grid);
    } finally {
      vi.useRealTimers();
    }
  });

  it('imports a backup from the Vault', () => {
    const { app, mem } = mount(base);
    const backup = JSON.stringify({ app: 'jackpot', format: 1, data: { ...base, coins: 4321, level: 7, chips: 9 } });
    act(() => app.setState({ importTxt: backup }));
    act(() => app.checkImport());
    expect(app.state.importPending).toBeTruthy();
    expect(app.state.coins).toBe(0);
    act(() => app.doImport());
    expect(app.state.coins).toBe(4321);
    expect(app.state.level).toBe(7);
    expect(JSON.parse(mem.m[KEY]).chips).toBe(9);
  });
});
