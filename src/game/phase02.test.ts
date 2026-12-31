import test from 'node:test';
import assert from 'node:assert/strict';
import {
  completeCampaignLevel,
  computeNextCampaignLevel,
  createDefaultProgression,
  getInitialVisibleLevelCount,
  getLevelState,
  migrateLegacyStorage,
} from './progression';
import {pickNextHintSnake} from './hints';
import {getLevelList} from './shapes';
import {
  buildOccupancyFromSnakes,
  generateSnakeLevel,
  isSnakePathClear,
} from './snakeGenerator';
import {
  LEGACY_KEYS,
  loadAppState,
  saveProgression,
  saveSettings,
  STORAGE_KEYS_V2,
  StorageLike,
} from './storage';
import {SnakeData} from './snakeTypes';

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike & {
  dump: () => Record<string, string>;
} {
  const map = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (k) => (map.has(k) ? map.get(k)! : null),
    setItem: (k, v) => {
      map.set(k, v);
    },
    dump: () => Object.fromEntries(map.entries()),
  };
}

test('campaign Continue level advances past completed levels accurately', () => {
  let prog = createDefaultProgression();
  assert.equal(prog.currentCampaignLevel, 1);
  assert.equal(prog.highestUnlockedLevel, 1);

  prog = completeCampaignLevel(prog, 1, 18.4, 3);
  assert.equal(prog.currentCampaignLevel, 2);
  assert.equal(prog.highestUnlockedLevel, 2);
  assert.deepEqual(prog.completedLevels, [1]);
  assert.equal(prog.bestComboAll, 3);
  assert.equal(prog.levelStats[1].bestTimeSec, 18.4);

  prog = completeCampaignLevel(prog, 2, 24.1, 5);
  assert.equal(prog.currentCampaignLevel, 3);
  assert.equal(prog.highestUnlockedLevel, 3);
  assert.deepEqual(prog.completedLevels, [1, 2]);
  assert.equal(prog.bestComboAll, 5);
});

test('replaying an earlier completed level preserves campaign progression and updates stats', () => {
  let prog = createDefaultProgression();
  prog = completeCampaignLevel(prog, 1, 30, 2);
  prog = completeCampaignLevel(prog, 2, 42, 4);
  prog = completeCampaignLevel(prog, 3, 55, 3);

  // Replay Level 1 with faster time & higher combo
  prog = completeCampaignLevel(prog, 1, 14.5, 7);

  assert.equal(prog.currentCampaignLevel, 4);
  assert.equal(prog.highestUnlockedLevel, 4);
  assert.deepEqual(prog.completedLevels, [1, 2, 3]);
  assert.equal(prog.bestComboAll, 7);
  assert.equal(prog.levelStats[1].bestTimeSec, 14.5);
  assert.equal(prog.levelStats[1].bestCombo, 7);
  assert.equal(prog.levelStats[1].completions, 2);
});

test('computeNextCampaignLevel selects lowest unfinished level when gaps exist', () => {
  assert.equal(computeNextCampaignLevel([1, 2], 3), 3);
  assert.equal(computeNextCampaignLevel([1, 2, 4], 5), 3);
  assert.equal(computeNextCampaignLevel([1, 2, 3], 3), 4);
  assert.equal(computeNextCampaignLevel([], 1), 1);
});

test('getLevelState distinguishes locked, unlocked, current, and completed states', () => {
  const prog = {
    version: 2 as const,
    currentCampaignLevel: 3,
    highestUnlockedLevel: 5,
    completedLevels: [1, 2, 4],
    bestComboAll: 4,
    levelStats: {},
  };

  assert.equal(getLevelState(1, prog), 'completed');
  assert.equal(getLevelState(2, prog), 'completed');
  assert.equal(getLevelState(3, prog), 'current');
  assert.equal(getLevelState(4, prog), 'completed');
  assert.equal(getLevelState(5, prog), 'unlocked');
  assert.equal(getLevelState(6, prog), 'locked');
});

test('level catalog grows dynamically beyond 12 levels', () => {
  const prog = {
    ...createDefaultProgression(),
    highestUnlockedLevel: 26,
    completedLevels: Array.from({length: 25}, (_, i) => i + 1),
  };
  const initialCount = getInitialVisibleLevelCount(prog);
  assert.ok(initialCount >= 32, `Expected >= 32 visible levels, got ${initialCount}`);

  const list = getLevelList(initialCount);
  assert.equal(list.length, initialCount);
  assert.equal(list[0].name, 'Square 6×6');
  assert.equal(list[5].name, 'Chess Knight');
  assert.ok(list[25].name.length > 0);
});

test('idempotent v1 and old v2 theme migration preserves player data and removes Ink preference', () => {
  const legacy = {
    savedLevelRaw: '5',
    mutedRaw: '1',
    themeRaw: 'ink',
    bestComboRaw: '6',
    completedRaw: JSON.stringify([2, 1, 4, 2, -3, 1.5, 'bad']),
  };

  const first = migrateLegacyStorage(legacy, null, null);
  assert.equal(first.migratedProgression, true);
  assert.equal(first.migratedSettings, true);
  assert.deepEqual(first.progression.completedLevels, [1, 2, 4]);
  assert.equal(first.progression.highestUnlockedLevel, 5);
  assert.equal(first.progression.currentCampaignLevel, 3);
  assert.equal(first.progression.bestComboAll, 6);
  assert.equal(first.settings.muted, true);
  assert.equal(first.settings.hapticsEnabled, true);
  assert.equal(first.settings.reducedMotion, false);
  assert.equal('theme' in first.settings, false);

  // Old v2 settings containing theme: 'ink' migrate cleanly and strip obsolete field
  const oldV2Settings = {
    version: 2,
    theme: 'ink',
    muted: true,
    hapticsEnabled: false,
    reducedMotion: true,
  };
  const stripped = migrateLegacyStorage(legacy, first.progression, oldV2Settings);
  assert.equal(stripped.migratedSettings, true);
  assert.equal(stripped.settings.muted, true);
  assert.equal(stripped.settings.hapticsEnabled, false);
  assert.equal(stripped.settings.reducedMotion, true);
  assert.equal('theme' in stripped.settings, false);

  // Clean v2 data must NOT re-migrate or lose newer progress
  const newerProg = completeCampaignLevel(first.progression, 3, 20, 9);
  const second = migrateLegacyStorage(legacy, newerProg, stripped.settings);
  assert.equal(second.migratedProgression, false);
  assert.equal(second.migratedSettings, false);
  assert.equal(second.progression.currentCampaignLevel, 5);
  assert.equal(second.progression.bestComboAll, 9);
});

test('storage recovers gracefully from corrupted JSON and persists settings', () => {
  const store = createMemoryStorage({
    [LEGACY_KEYS.completed]: '{not valid json',
    [LEGACY_KEYS.level]: '-99',
    [LEGACY_KEYS.bestCombo]: 'abc',
    [LEGACY_KEYS.theme]: 'ink',
    [STORAGE_KEYS_V2.progression]: 'corrupt',
    [STORAGE_KEYS_V2.settings]: '[]',
  });

  const loaded = loadAppState(store);
  assert.equal(loaded.progression.currentCampaignLevel, 1);
  assert.equal(loaded.progression.highestUnlockedLevel, 1);
  assert.deepEqual(loaded.progression.completedLevels, []);
  assert.equal(loaded.progression.bestComboAll, 0);
  assert.equal(loaded.settings.muted, false);
  assert.equal(loaded.settings.hapticsEnabled, true);
  assert.equal(loaded.settings.reducedMotion, false);

  const updatedSettings = {
    ...loaded.settings,
    muted: true,
    hapticsEnabled: false,
    reducedMotion: true,
  };
  saveSettings(updatedSettings, store);
  saveProgression(completeCampaignLevel(loaded.progression, 1, 12.3, 4), store);

  const reloaded = loadAppState(store);
  assert.equal(reloaded.settings.muted, true);
  assert.equal(reloaded.settings.hapticsEnabled, false);
  assert.equal(reloaded.settings.reducedMotion, true);
  assert.equal(reloaded.progression.currentCampaignLevel, 2);
  assert.equal(reloaded.progression.bestComboAll, 4);
});

test('pickNextHintSnake cycles across all valid clearable arrows and handles empty/cleared hints', () => {
  const snakes: SnakeData[] = [
    {id: 1, cells: [{r: 0, c: 1}, {r: 0, c: 0}], dr: 0, dc: -1, colorIndex: 0}, // clear left
    {id: 2, cells: [{r: 1, c: 1}, {r: 1, c: 2}], dr: 0, dc: 1, colorIndex: 1},  // clear right
    {id: 3, cells: [{r: 2, c: 1}, {r: 2, c: 2}], dr: 0, dc: 1, colorIndex: 2},  // clear right
  ];
  const occ = buildOccupancyFromSnakes(3, 3, snakes);

  const h1 = pickNextHintSnake(occ, snakes, null);
  assert.equal(h1?.id, 1);
  const h2 = pickNextHintSnake(occ, snakes, h1!.id);
  assert.equal(h2?.id, 2);
  const h3 = pickNextHintSnake(occ, snakes, h2!.id);
  assert.equal(h3?.id, 3);
  const h4 = pickNextHintSnake(occ, snakes, h3!.id);
  assert.equal(h4?.id, 1); // wraps around

  // Outdated hint id falls back cleanly to first available arrow
  const afterClear = snakes.filter((s) => s.id !== 2);
  const occ2 = buildOccupancyFromSnakes(3, 3, afterClear);
  const hFallback = pickNextHintSnake(occ2, afterClear, 2);
  assert.equal(hFallback?.id, 1);

  // Empty board returns null safely
  assert.equal(pickNextHintSnake(occ2, [], 1), null);
});

test('rapid non-blocking clearing removes occupancy immediately and restart stays clean', () => {
  const snap = generateSnakeLevel(1, 101);
  const occ = buildOccupancyFromSnakes(snap.rows, snap.cols, snap.snakes);
  let remaining = [...snap.snakes];

  // Peel clearable snakes one by one immediately without waiting
  let guard = 0;
  while (remaining.length > 0 && guard < 100) {
    guard++;
    const clear = remaining.find((s) => isSnakePathClear(occ, s));
    assert.ok(clear, 'Expected at least one clearable snake while solving');
    for (const c of clear.cells) occ[c.r][c.c] = 0;
    remaining = remaining.filter((s) => s.id !== clear.id);
  }
  assert.equal(remaining.length, 0);

  // Original snapshot remains unmutated for clean restart
  assert.equal(snap.snakes.length, snap.totalSnakes);
});
