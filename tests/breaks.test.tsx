import { createRef } from 'react';
import { render, screen, act, fireEvent } from '@testing-library/react';
import { App } from '../src/app/App';
import { KEY } from '../src/core/constants';

const MIN = 60000;
const T0 = new Date('2026-03-02T12:00:00').getTime();

function mount(save: object = {}) {
  const data = { tasks: [], rewards: [], coins: 1000, ...save };
  const m: Record<string, string> = { [KEY]: JSON.stringify(data) };
  const storage = { getItem: (k: string) => m[k] ?? null, setItem: (k: string, v: string) => void (m[k] = v) };
  const ref = createRef<App>();
  const utils = render(<App ref={ref} sound={false} storage={storage} />);
  act(() => ref.current!.setView('rewards'));
  return { ...utils, app: ref.current as any, saved: () => JSON.parse(m[KEY]) };
}
const pass = (ms: number) => act(() => void vi.advanceTimersByTime(ms));
const full = () => screen.queryByRole('dialog', { name: /break · / });
const left = () => screen.getByRole('timer').getAttribute('aria-label');
const press = (name: string | RegExp) => act(() => screen.getByRole('button', { name }).click());

describe('full-screen breaks', () => {
  beforeEach(() => void vi.useFakeTimers({ now: T0 }));
  afterEach(() => void vi.useRealTimers());

  it.each([
    ['real', 'screen', 30],
    ['screen', 'real', 60],
  ])('a %s break fills the screen with its own scene and the right time', (kind, other, cost) => {
    const { app, container } = mount();
    pass(700); // start between two ticks: the clock must not read 5:01 or 4:59
    press(new RegExp(`Start a 5 minute ${kind} break`));
    expect(full()).toBeTruthy();
    expect(container.querySelector('.brk-' + kind)).toBeTruthy();
    expect(container.querySelector('.brk-' + other)).toBeNull();
    expect(left()).toBe('5:00 left');
    expect(app.state.coins).toBe(1000 - cost);
    pass(MIN);
    expect(left()).toMatch(/^(4:00|3:59) left$/);
  });

  it('hides the page behind it and takes the keyboard', () => {
    mount();
    press(/Start a 5 minute real break/);
    expect(document.activeElement).toBe(full());
    expect(screen.getAllByRole('button').map((b) => b.textContent)).toEqual(['Minimize', 'End break']);
  });

  it('ends early for good, and gives the keyboard back', () => {
    const { app } = mount();
    const start = screen.getByRole('button', { name: /Start a 5 minute real break/ });
    start.focus();
    press(/Start a 5 minute real break/);
    press('End break');
    expect(full()).toBeNull();
    expect(app.state.brk).toBeNull();
    expect(screen.getByText('Back early. Nice.')).toBeTruthy();
    pass(50);
    expect(document.activeElement).toBe(start);
  });

  it('closes by itself with one bell when time is up', () => {
    const { app } = mount();
    const bell = vi.spyOn(app, 'breakBell');
    press(/Start a 5 minute screen break/);
    pass(5 * MIN - 1500);
    expect(full()).toBeTruthy();
    for (let i = 0; i < 4; i++) pass(1000); // one tick at a time, as in the browser
    expect(full()).toBeNull();
    expect(app.state.brk).toBeNull();
    expect(bell).toHaveBeenCalledTimes(1);
  });

  it('Escape shrinks it to the banner without ending it, and it can come back', () => {
    const { app } = mount();
    press(/Start a 15 minute real break/);
    fireEvent.keyDown(full()!, { key: 'Escape' });
    expect(full()).toBeNull();
    expect(app.state.brk.min).toBe(15);
    pass(50);
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Full screen' }));
    expect(screen.getByRole('button', { name: 'End break' })).toBeTruthy();
    press('Full screen');
    expect(full()).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Full screen' })).toBeNull();
  });

  it('a break running in an older save opens full screen with the time that is left', () => {
    const { saved } = mount({ brk: { kind: 'screen', min: 30, until: T0 + 12 * MIN } });
    expect(full()).toBeTruthy();
    expect(left()).toBe('12:00 left');
    expect(saved()).not.toHaveProperty('brkMin');
  });

  it('a break that ran out while the app was closed ends on load', () => {
    const { app } = mount({ brk: { kind: 'real', min: 5, until: T0 - MIN } });
    expect(full()).toBeNull();
    pass(1000);
    expect(app.state.brk).toBeNull();
    expect(screen.getByText('Break’s over. Welcome back.')).toBeTruthy();
  });

  it('hides a half-played game until the break is over', () => {
    const roll = { phase: 'choose', mode: null, text: 'x', size: 'M', base: 25 };
    mount({ roll, brk: { kind: 'real', min: 5, until: T0 + MIN } });
    expect(screen.queryByRole('button', { name: /^Play/ })).toBeNull();
    press('End break');
    expect(screen.getAllByRole('button', { name: /^Play/ }).length).toBeGreaterThan(0);
  });
});
