import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createDefaultAchievementsState,
  evaluateAndUnlockAchievements,
  saveAchievementsState,
} from './achievements';
import {
  cancelHaptics,
  HapticAdapter,
  resetHapticThrottleForTests,
  setHapticAdapter,
  triggerHaptic,
  triggerHapticPreset,
} from './audio';
import {CAMPAIGN_TOTAL_LEVELS} from './campaign';
import {DAILY_GENERATOR_VERSION, generateDailyPuzzle, getUtcDateKey} from './daily';
import {DifficultyTier, validateMazeIntegrity} from './difficulty';
import {
  createDefaultDailyState,
  createDefaultModeStats,
  MAX_DAILY_RECORDS,
  recordDailyCompletion,
  saveDailyState,
  saveModeStats,
} from './modeStorage';
import {completeCampaignLevel, createDefaultProgression} from './progression';
import {
  getVisualQualityProfile,
  getVisualQualityTier,
  reportAnimationFrameDelta,
  resetVisualQualityForTests,
  setVisualQualityTierForTests,
} from './quality';
import {
  applyCompletionEventToRecords,
  createDefaultRecordsState,
  saveRecordsState,
} from './records';
import {
  FREEPLAY_SHAPE_IDS,
  generateRuntimePuzzle,
  getCachedShapeMask,
  getRuntimeCacheSizes,
  resolveBoardDimensions,
} from './runtimeGenerator';
import {ALL_SHAPE_IDS} from './shapeLibrary';
import {buildSampledSnakeTrack, evaluateTrackAtDistance} from './snakeGeometry';
import {generateSnakeLevel} from './snakeGenerator';
import {APP_VERSION, loadAppState, saveProgression, StorageLike} from './storage';

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike & {
  dump: () => Record<string, string>;
} {
  const store = new Map<string, string>(Object.entries(initial));
  return {
    getItem(key: string) {
      return store.get(key) ?? null;
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
    dump() {
      return Object.fromEntries(store.entries());
    },
  };
}

test('Phase 07 version and pure-JS SampledTrack arc-length & tangent evaluator', () => {
  assert.equal(APP_VERSION, '0.8.2');

  const multiTurnSnake = {
    id: 1,
    cells: [
      {r: 2, c: 0},
      {r: 2, c: 1},
      {r: 2, c: 2},
      {r: 1, c: 2},
      {r: 0, c: 2},
    ],
    dr: -1,
    dc: 0,
    colorIndex: 0,
  };

  const cellSize = 40;
  const pad = 24;
  const exitDist = 320;
  const track = buildSampledSnakeTrack(multiTurnSnake, cellSize, pad, exitDist, 0.08);

  assert.ok(track.bodyLength > cellSize * 3 && track.bodyLength < cellSize * 4.5);
  assert.ok(track.totalLength >= track.bodyLength + exitDist * 0.5);
  assert.equal(Math.round(track.headAngleDeg), -90);

  const startPt = evaluateTrackAtDistance(track, 0);
  assert.ok(Math.abs(startPt.x - (pad + 0.5 * cellSize)) < 0.1);
  assert.ok(Math.abs(startPt.y - (pad + 2.5 * cellSize)) < 0.1);

  const farPt = evaluateTrackAtDistance(track, track.totalLength);
  assert.ok(Math.abs(farPt.x - (pad + 2.5 * cellSize)) < 0.5);
  assert.ok(farPt.y < pad + 0.5 * cellSize - 200);
  assert.equal(Math.round(farPt.angleDeg), -90);
});

test('Phase 07 Adaptive Visual Quality uses hysteresis and cooldowns without oscillation', () => {
  resetVisualQualityForTests();
  assert.equal(getVisualQualityTier(), 'high');
  assert.equal(getVisualQualityProfile().tileBurstDots, 8);

  // Single resume spike (>120ms) or brief hiccup never downgrades
  assert.equal(reportAnimationFrameDelta(250, 1000), 'high');
  assert.equal(reportAnimationFrameDelta(35, 1035), 'high');
  assert.equal(reportAnimationFrameDelta(35, 1070), 'high');

  // Sustained slow frames trigger clean step down high -> balanced
  let now = 2000;
  for (let i = 0; i < 6; i++) {
    now += 34;
    reportAnimationFrameDelta(34, now);
  }
  assert.equal(getVisualQualityTier(), 'balanced');
  assert.equal(getVisualQualityProfile().particleDprCap, 1.5);
  assert.equal(getVisualQualityProfile().confettiCount, 32);

  // Cooldown prevents instant downgrade from balanced -> low
  for (let i = 0; i < 6; i++) {
    reportAnimationFrameDelta(36, now + 100 + i * 36);
  }
  assert.equal(getVisualQualityTier(), 'balanced');

  // After cooldown, sustained slow frames step down balanced -> low
  now += 3000;
  for (let i = 0; i < 6; i++) {
    now += 36;
    reportAnimationFrameDelta(36, now);
  }
  assert.equal(getVisualQualityTier(), 'low');
  assert.equal(getVisualQualityProfile().allowBackdropBlur, false);
  assert.equal(getVisualQualityProfile().allowAmbientDrift, false);

  // Sustained 60fps recovery after upgrade cooldown steps back low -> balanced
  now += 9000;
  for (let i = 0; i < 95; i++) {
    now += 16;
    reportAnimationFrameDelta(16, now);
  }
  assert.equal(getVisualQualityTier(), 'balanced');

  setVisualQualityTierForTests('high');
  assert.equal(getVisualQualityTier(), 'high');
  resetVisualQualityForTests();
});

test('Phase 07 HapticAdapter hook, hidden guard, and cancelHaptics()', () => {
  resetHapticThrottleForTests();
  let triggerCount = 0;
  let cancelCount = 0;
  const mockAdapter: HapticAdapter = {
    trigger() {
      triggerCount++;
      return true;
    },
    cancel() {
      cancelCount++;
    },
  };

  setHapticAdapter(mockAdapter);

  const prevDoc = (globalThis as {document?: unknown}).document;
  try {
    (globalThis as {document?: {hidden: boolean}}).document = {hidden: false};
    assert.equal(triggerHaptic(10, true), true);
    assert.equal(triggerHapticPreset('clear', true, 5000), true);
    assert.equal(triggerCount, 2);

    // Hidden state suppresses haptic triggers cleanly
    (globalThis as {document?: {hidden: boolean}}).document = {hidden: true};
    assert.equal(triggerHaptic(10, true), false);
    assert.equal(triggerHapticPreset('victory', true, 9000), false);
    assert.equal(triggerCount, 2);

    cancelHaptics();
    assert.equal(cancelCount, 1);
  } finally {
    setHapticAdapter(null);
    if (prevDoc === undefined) {
      delete (globalThis as {document?: unknown}).document;
    } else {
      (globalThis as {document?: unknown}).document = prevDoc;
    }
  }
});

test('Phase 07 runtime caches stay bounded and difficulty accuracy meets >= 95% Free Play & >= 98% Daily', () => {
  const tiers: DifficultyTier[] = ['Easy', 'Medium', 'Hard', 'Expert', 'Master'];

  // Populate across all shapes and dimensions
  for (const shape of ALL_SHAPE_IDS) {
    for (const tier of tiers) {
      const dims = resolveBoardDimensions(shape, tier);
      getCachedShapeMask(shape, dims.rows, dims.cols, dims.exact);
    }
  }
  const cacheSizes = getRuntimeCacheSizes();
  assert.ok(cacheSizes.dims <= 160);
  assert.ok(cacheSizes.masks <= 128);

  // Full Free Play matrix: 15 shapes x 5 tiers x 3 seeds = 225 puzzles
  let fpTotal = 0;
  let fpExact = 0;
  const fpTimes: number[] = [];
  for (const shape of FREEPLAY_SHAPE_IDS) {
    for (const tier of tiers) {
      for (let s = 1; s <= 3; s++) {
        fpTotal++;
        const res = generateRuntimePuzzle({
          mode: 'freeplay',
          shapeChoice: shape,
          difficulty: tier,
          seed: s * 104729,
        });
        assert.equal(res.validGeometry, true);
        assert.equal(res.solvable, true);
        if (res.snapshot.difficultyTier === tier) fpExact++;
        fpTimes.push(res.durationMs);
      }
    }
  }
  fpTimes.sort((a, b) => a - b);
  const fpP95 = fpTimes[Math.floor(fpTimes.length * 0.95)];
  const fpAccuracy = fpExact / fpTotal;
  assert.ok(
    fpAccuracy >= 0.95,
    `Expected Free Play exact accuracy >= 95%, got ${(fpAccuracy * 100).toFixed(1)}% (${fpExact}/${fpTotal})`,
  );
  assert.ok(fpP95 < 200, `Expected Free Play p95 < 200ms, got ${fpP95.toFixed(2)}ms`);

  // Daily 365 days range accuracy >= 98% & p95 < 200ms
  let dailyInRange = 0;
  const dailyTimes: number[] = [];
  const startUtc = Date.UTC(2026, 0, 1);
  for (let d = 0; d < 365; d++) {
    const key = getUtcDateKey(new Date(startUtc + d * 86_400_000));
    const res = generateDailyPuzzle(key, {version: DAILY_GENERATOR_VERSION});
    assert.equal(res.validGeometry, true);
    assert.equal(res.solvable, true);
    if (
      res.snapshot.difficultyTier === 'Medium' ||
      res.snapshot.difficultyTier === 'Hard'
    ) {
      dailyInRange++;
    }
    dailyTimes.push(res.durationMs);
  }
  dailyTimes.sort((a, b) => a - b);
  const dailyP95 = dailyTimes[Math.floor(dailyTimes.length * 0.95)];
  assert.ok(
    dailyInRange / 365 >= 0.98,
    `Expected Daily range accuracy >= 98%, got ${dailyInRange}/365`,
  );
  assert.ok(dailyP95 < 200, `Expected Daily p95 < 200ms, got ${dailyP95.toFixed(2)}ms`);

  // Campaign 100 levels fast generation & full validity
  const t0 = performance.now();
  for (let lv = 1; lv <= CAMPAIGN_TOTAL_LEVELS; lv++) {
    const snap = generateSnakeLevel(lv);
    const val = validateMazeIntegrity(snap.rows, snap.cols, snap.mask, snap.snakes);
    assert.equal(val.valid, true);
  }
  const campaignElapsed = performance.now() - t0;
  assert.ok(
    campaignElapsed < 500,
    `Expected all 100 campaign generations < 500ms, got ${campaignElapsed.toFixed(1)}ms`,
  );
});

test('Phase 07 storage footprint & serialization remain fast under populated 100-level & 90-day state', () => {
  const storage = createMemoryStorage();
  let prog = createDefaultProgression();
  for (let lv = 1; lv <= 100; lv++) {
    prog = completeCampaignLevel(prog, lv, 18 + (lv % 20), 4 + (lv % 6), 3);
  }

  let daily = createDefaultDailyState();
  const startUtc = Date.UTC(2026, 0, 1);
  for (let i = 0; i < MAX_DAILY_RECORDS; i++) {
    const k = getUtcDateKey(new Date(startUtc + i * 86_400_000));
    daily = recordDailyCompletion(daily, {
      dateKey: k,
      generatorVersion: DAILY_GENERATOR_VERSION,
      shapeId: 'diamond',
      difficulty: 'Medium',
      elapsedSec: 32,
      bestCombo: 5,
      remainingHearts: 3,
    }).nextState;
  }

  const modes = createDefaultModeStats();
  let records = createDefaultRecordsState();
  for (let i = 0; i < 40; i++) {
    records = applyCompletionEventToRecords(records, {
      attemptId: `a-${i}`,
      mode: 'freeplay',
      puzzleIdentity: `freeplay:heart:Hard:14x14:seed-${i}`,
      campaignLevel: null,
      dailyDateKey: null,
      shapeId: 'heart',
      shapeName: 'Heart',
      rows: 14,
      cols: 14,
      totalSnakes: 20,
      requestedDifficulty: 'Hard',
      validatedDifficulty: 'Hard',
      elapsedSec: 25 + i,
      heartsLost: 0,
      hintsUsed: 0,
      bestCombo: 4,
      completedAt: '2026-06-01T12:00:00.000Z',
    }).nextState;
  }
  const ach = evaluateAndUnlockAchievements(createDefaultAchievementsState(), {
    progression: prog,
    modeStats: modes,
    dailyState: daily,
    records,
    todayUtcKey: '2026-06-01',
  }).nextState;

  const t0 = performance.now();
  saveProgression(prog, storage);
  saveDailyState(daily, storage);
  saveModeStats(modes, storage);
  saveRecordsState(records, storage);
  saveAchievementsState(ach, storage);
  const reloaded = loadAppState(storage);
  const serMs = performance.now() - t0;

  assert.equal(reloaded.progression.completedLevels.length, 100);
  const totalBytes = Object.values(storage.dump()).reduce(
    (sum, v) => sum + v.length,
    0,
  );
  assert.ok(serMs < 50, `Expected serialization cycle < 50ms, got ${serMs.toFixed(2)}ms`);
  assert.ok(totalBytes < 100_000, `Expected compact storage < 100KB, got ${totalBytes} bytes`);
});
