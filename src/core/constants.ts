// Shared constants: sizes, VIP tiers, wheel, achievements, ledger sources, breaks, chips, save keys.
export const KEY = 'jackpot-todo-v1';
export const DAY = 864e5;
export const COMBO_MS = 10 * 60 * 1000;
export const HAPPY_MS = 15 * 60 * 1000;
export const SIZES = { S: { xp: 10, label: 'Quick' }, M: { xp: 25, label: 'Medium' }, L: { xp: 50, label: 'Big' } };
export const GEM_ORDER = ['diamond', 'ruby', 'emerald', 'sapphire', 'amethyst'];
export const GEMS = {
  diamond: { name: 'Diamond', xname: 'Snow', color: '#BFF3FF', odds: '3%' },
  ruby: { name: 'Ruby', xname: 'Holly', color: '#FF2D55', odds: '8%' },
  emerald: { name: 'Emerald', xname: 'Pine', color: '#19D36B', odds: '7%' },
  sapphire: { name: 'Sapphire', xname: 'Frost', color: '#3D86FF', odds: '7%' },
  amethyst: { name: 'Amethyst', xname: 'Plum', color: '#B15CFF', odds: '20%' },
};
export const VIP: Array<[string, number, string]> = [
  ['Bronze', 0, '#D08A4E'],
  ['Silver', 500, '#C9D6E6'],
  ['Gold', 1500, '#FFD84D'],
  ['Platinum', 4000, '#7FE7E0'],
  ['Diamond', 10000, '#BFF3FF'],
  ['Obsidian', 25000, '#B98CFF'],
];
export const WHEEL = [
  { t: '$25', w: 22, cash: 25 },
  { t: 'Happy hr', xt: 'Jolly hr', w: 10, happy: true },
  { t: '$50', w: 20, cash: 50 },
  { t: 'Shield', w: 10, shield: true },
  { t: '$100', w: 12, cash: 100 },
  { t: '2 gems', xt: '2 baubles', w: 14, gems: 2 },
  { t: '$250', w: 8, cash: 250 },
  { t: 'Diamond', xt: 'Snow orn.', w: 4, diamond: true },
];
export const ACH = [
  { id: 'first', name: 'First blood', desc: 'Finish your first task', test: (n) => n.totalDone >= 1 },
  { id: 'goal', name: 'Daily grinder', desc: 'Hit your daily goal', test: (n) => n.stats.goalHit >= 1 },
  { id: 'combo', name: 'On fire', desc: 'Reach a ×3 combo', test: (n) => n.stats.maxCombo >= 9 },
  { id: 'streak3', name: 'Hat trick', desc: '3-day streak', test: (n) => n.streak >= 3 },
  { id: 'streak7', name: 'Week warrior', desc: '7-day streak', test: (n) => n.streak >= 7 },
  { id: 'bounty', name: 'Bounty hunter', desc: 'Finish a bounty task', test: (n) => n.stats.bounties >= 1 },
  { id: 'happy', name: 'Happy hour hero', desc: 'Finish a task in happy hour', test: (n) => n.stats.happyTasks >= 1 },
  { id: 'diamond', name: 'Ice cold', desc: 'Find a diamond', test: (n) => n.gems.diamond >= 1 },
  { id: 'set', name: 'Full set', desc: 'Complete a gem set', test: (n) => n.setsPaid >= 1 },
  { id: 'jackpot', name: 'Triple seven', desc: 'Hit 7 7 7', test: (n) => n.stats.jackpots >= 1 },
  { id: 'level5', name: 'Rising star', desc: 'Reach level 5', test: (n) => n.level >= 5 },
  { id: 'k1', name: 'High roller', desc: 'Earn $1,000 total', test: (n) => n.totalEarned >= 1000 },
];
export const BOUNTY_PCT = 100;
export const SIZE_W = { S: 0.4, M: 1, L: 2 };
export const CHEST_FULL = 50;
export const SRC = {
  spin: { name: 'Spin win', sum: 'Spin wins', icon: 'M3 6h18v12H3zM9 6v12M15 6v12', col: 'accText' },
  meter: { name: 'Jackpot meter', sum: 'Jackpot meter', icon: 'M4 16a8 8 0 0 1 16 0M12 16l4-5', col: 'cyan' },
  chest: {
    name: 'Loot chest',
    xname: 'Present',
    sum: 'Loot chests',
    xsum: 'Presents',
    icon: 'M3 9h18v10H3zM3 9l2-4h14l2 4M10 13h4',
    col: 'purple',
  },
  set: {
    name: 'Gem set bonus',
    xname: 'Ornament set bonus',
    sum: 'Gem sets',
    xsum: 'Ornament sets',
    icon: 'M6 3h12l4 6-10 12L2 9zM2 9h20',
    col: 'teal',
  },
  wheel: {
    name: 'Daily wheel',
    sum: 'Daily wheel',
    icon: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4',
    col: 'hot',
  },
  ach: {
    name: 'Achievement',
    sum: 'Achievements',
    icon: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3',
    col: 'purple',
  },
  vip: { name: 'VIP bonus', sum: 'VIP bonuses', icon: 'M3 19h18M4 8l4 4 4-7 4 7 4-4-2 11H6z', col: 'xp' },
  reward: {
    name: 'Cashed in',
    sum: 'Rewards',
    icon: 'M3 10h18v4H3zM5 14h14v7H5zM12 10v11M12 10c-2-4-6-4-6-1s6 1 6 1M12 10c2-4 6-4 6-1s-6 1-6 1',
    col: 'hot',
  },
  chips: {
    name: 'Chips bought',
    sum: 'Chips',
    icon: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10zM12 3v4M12 17v4M3 12h4M17 12h4',
    col: 'chip',
  },
  shield: { name: 'Shield used', sum: 'Shields', icon: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z', col: 'xp' },
};
export const SRC_ORDER = ['spin', 'meter', 'chest', 'set', 'wheel', 'ach', 'vip'];
export const BREAKS = {
  real: {
    title: 'Real breaks',
    tag: 'No screens',
    desc: 'Walk, stretch, nap, make tea, step outside, stare out a window. Put the phone face down and walk away. A bell rings when time is up.',
    tiers: [
      [5, 30],
      [15, 100],
      [30, 225],
      [60, 500],
    ],
  },
  screen: {
    title: 'Screen breaks',
    tag: 'Costs double',
    desc: 'Scrolling, videos, games, group chats. Fun, but your brain keeps working, so it costs twice as much as a real break.',
    tiers: [
      [5, 60],
      [15, 200],
      [30, 450],
      [60, 1000],
    ],
  },
};
export const CHIP = { name: 'Neon Chips', one: 'Neon Chip', xname: 'Peppermint Chips', xone: 'Peppermint Chip' };
export const CHIP_PACKS = [
  [1, 25],
  [5, 120],
  [10, 225],
];
export const MODE_NAME = {
  classic: 'Classic',
  video: 'Video slot',
  pachislot: 'Pachislot',
  scratch: 'Scratch card',
  pulltab: 'Pull tab',
  prizewheel: 'Wheel Spin',
  roulette: 'Roulette',
  lootbox: 'Loot box',
  packs: 'Card pack',
  blindbox: 'Blind box',
};
export const SAVE = [
  'tasks',
  'rewards',
  'xp',
  'level',
  'coins',
  'totalEarned',
  'vipPaid',
  'streak',
  'lastDay',
  'today',
  'todayKey',
  'combo',
  'lastDoneAt',
  'jackpot',
  'chestPts',
  'shields',
  'totalDone',
  'gems',
  'setsPaid',
  'stats',
  'achieved',
  'wins',
  'happyUntil',
  'wheelDay',
  'wheelDeg',
  'grid',
  'gridC',
  'gridP',
  'roll',
  'theme',
  'ledger',
  'earnedBy',
  'bountyId',
  'bountyDay',
  'brk',
  'chips',
];
