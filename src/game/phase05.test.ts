import assert from 'node:assert/strict';
import test from 'node:test';
import {CAMPAIGN_TOTAL_LEVELS} from './campaign';
import {
  DAILY_GENERATOR_VERSION,
  generateDailyPuzzle,
  getDailyPuzzleSpec,
  getLocalResetTimeDisplay,
  getUtcDateKey,
  isValidUtcDateKey,
} from './daily';
import {DifficultyTier, validateMazeIntegrity} from './difficulty';
import {createHintAttemptState, requestHint} from './hints';
import {
  buildFreePlayBestKey,
  createDefaultDailyState,
  createDefaultModeStats,
  loadDailyState,
  loadModeStats,
  MAX_DAILY_RECORDS,
  MODE_STORAGE_KEYS,
  normalizeDailyState,
  normalizeModeStats,
  recordDailyAttemptStart,
  recordDailyCompletion,
  recordFreePlayCompletion,
  recordZenCompletion,
  saveDailyState,
  saveModeStats,
} from './modeStorage';
import {GAME_MODE_CONFIGS, getGameModeConfig} from './modes';
import {completeCampaignLevel, createDefaultProgression} from './progression';
import {
  FREEPLAY_SHAPE_IDS,
  generateRuntimePuzzle,
  generateRuntimePuzzleAsync,
  resolveBoardDimensions,
} from './runtimeGenerator';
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

test('Phase 05 mode configuration centralizes distinct rules across all 4 modes', () => {
  assert.equal(APP_VERSION, '0.8.2');
  const campaign = getGameModeConfig('campaign');
  const zen = getGameModeConfig('zen');
  const daily = getGameModeConfig('daily');
  const freeplay = getGameModeConfig('freeplay');

  assert.equal(Object.keys(GAME_MODE_CONFIGS).length, 4);
  assert.equal(campaign.heartAllowance, 3);
  assert.equal(campaign.unlimitedHints, false);
  assert.equal(campaign.showTimer, true);
  assert.equal(campaign.comboEnabled, true);

  assert.equal(zen.heartAllowance, null);
  assert.equal(zen.unlimitedHints, true);
  assert.equal(zen.showTimer, false);
  assert.equal(zen.comboEnabled, false);

  assert.equal(daily.heartAllowance, 3);
  assert.equal(daily.unlimitedHints, false);
  assert.equal(daily.showTimer, true);
  assert.equal(daily.comboEnabled, true);

  assert.equal(freeplay.heartAllowance, 3);
  assert.equal(freeplay.unlimitedHints, false);
  assert.equal(freeplay.showTimer, true);
  assert.equal(freeplay.comboEnabled, true);
});

test('Zen Mode unlimited hints never consume finite hint counts while keeping target validation', () => {
  const zen = generateRuntimePuzzle({mode: 'zen', seed: 123456});
  const snap = zen.snapshot;
  const occ = Array.from({length: snap.rows}, () =>
    Array.from({length: snap.cols}, () => 0),
  );
  for (const s of snap.snakes) {
    for (const c of s.cells) occ[c.r][c.c] = s.id;
  }

  let state = createHintAttemptState('Easy');
  state = {...state, remaining: 0};

  const r1 = requestHint({
    isPlaying: true,
    occ,
    snakes: snap.snakes,
    currentHintId: null,
    hintState: state,
    isUnlimited: true,
  });
  assert.equal(r1.status, 'revealed');
  assert.equal(r1.consumed, false);
  assert.ok(r1.target !== null);
  assert.equal(r1.state.remaining, 0);

  const emptyRes = requestHint({
    isPlaying: true,
    occ,
    snakes: [],
    currentHintId: null,
    hintState: state,
    isUnlimited: true,
  });
  assert.equal(emptyRes.status, 'no_valid_target');
  assert.equal(emptyRes.consumed, false);
});

test('Generator verification matrix: 100 campaign, 50 Zen, 365 UTC Daily, all 15x5 Free Play combos', () => {
  // 1. All 100 campaign levels
  let campaignValid = 0;
  let campaignSolvable = 0;
  for (let lv = 1; lv <= CAMPAIGN_TOTAL_LEVELS; lv++) {
    const snap = generateSnakeLevel(lv);
    const val = validateMazeIntegrity(snap.rows, snap.cols, snap.mask, snap.snakes);
    if (val.valid) campaignValid++;
    if (val.metrics.solvable) campaignSolvable++;
  }
  assert.equal(campaignValid, CAMPAIGN_TOTAL_LEVELS);
  assert.equal(campaignSolvable, CAMPAIGN_TOTAL_LEVELS);

  // 2. >= 50 Zen Mode puzzles
  let zenValid = 0;
  let zenSolvable = 0;
  let zenBalanced = 0;
  let zenFallbacks = 0;
  for (let i = 0; i < 50; i++) {
    const res = generateRuntimePuzzle({mode: 'zen', seed: (i + 1) * 7919});
    if (res.validGeometry) zenValid++;
    if (res.solvable) zenSolvable++;
    if (
      res.snapshot.difficultyTier === 'Easy' ||
      res.snapshot.difficultyTier === 'Medium'
    ) {
      zenBalanced++;
    }
    if (res.fallbackUsed) zenFallbacks++;
    assert.equal(res.sessionMeta.mode, 'zen');
    assert.equal(res.sessionMeta.campaignLevel, null);
  }
  assert.equal(zenValid, 50);
  assert.equal(zenSolvable, 50);
  assert.equal(zenBalanced, 50);
  assert.equal(zenFallbacks, 0);

  // 3. 365 consecutive UTC Daily dates
  let dailyValid = 0;
  let dailySolvable = 0;
  let dailyMatched = 0;
  let dailyFallbacks = 0;
  const startUtc = Date.UTC(2026, 0, 1);
  const specsSeen = new Set<string>();
  for (let day = 0; day < 365; day++) {
    const key = getUtcDateKey(new Date(startUtc + day * 86_400_000));
    assert.equal(isValidUtcDateKey(key), true);
    const res = generateDailyPuzzle(key);
    specsSeen.add(`${res.sessionMeta.seed}`);
    if (res.validGeometry) dailyValid++;
    if (res.solvable) dailySolvable++;
    if (res.matchedTargetDifficulty) dailyMatched++;
    if (res.fallbackUsed) dailyFallbacks++;
    assert.equal(res.sessionMeta.mode, 'daily');
    assert.equal(res.sessionMeta.dailyDateKey, key);
    assert.ok(
      res.sessionMeta.requestedDifficulty === 'Medium' ||
        res.sessionMeta.requestedDifficulty === 'Hard',
    );
  }
  assert.equal(dailyValid, 365);
  assert.equal(dailySolvable, 365);
  assert.equal(specsSeen.size, 365);
  assert.equal(dailyFallbacks, 0);
  assert.ok(dailyMatched >= 320, `Expected >= 320 matched daily, got ${dailyMatched}`);

  // 4. All Free Play shape x difficulty combinations (multiple seeds each)
  const tiers: DifficultyTier[] = ['Easy', 'Medium', 'Hard', 'Expert', 'Master'];
  let fpTotal = 0;
  let fpValid = 0;
  let fpSolvable = 0;
  let fpMatched = 0;
  for (const shapeId of FREEPLAY_SHAPE_IDS) {
    for (const tier of tiers) {
      const dims = resolveBoardDimensions(shapeId, tier, 'freeplay');
      assert.ok(dims.rows >= 6 && dims.rows <= 30);
      assert.ok(dims.cols >= 6 && dims.cols <= 30);
      const dailyDims = resolveBoardDimensions(shapeId, tier, 'daily');
      assert.ok(dailyDims.rows >= 6 && dailyDims.rows <= 20);
      assert.ok(dailyDims.cols >= 6 && dailyDims.cols <= 20);
      for (let s = 1; s <= 3; s++) {
        fpTotal++;
        const res = generateRuntimePuzzle({
          mode: 'freeplay',
          shapeChoice: shapeId,
          difficulty: tier,
          seed: s * 104729,
        });
        if (res.validGeometry) fpValid++;
        if (res.solvable) fpSolvable++;
        if (res.matchedTargetDifficulty) fpMatched++;
        assert.equal(res.sessionMeta.mode, 'freeplay');
        assert.equal(res.sessionMeta.shapeId, shapeId);
      }
    }
  }
  assert.equal(fpTotal, 225);
  assert.equal(fpValid, 225);
  assert.equal(fpSolvable, 225);
  assert.ok(fpMatched >= 180, `Expected >= 180 matched Free Play puzzles, got ${fpMatched}`);
});

test('Daily Puzzle determinism, reset display, replay deduplication, midnight pinning, and 90-day pruning', () => {
  const dateA = '2026-07-04';
  const dateB = '2026-07-05';
  const first = generateDailyPuzzle(dateA);
  const repeat = generateDailyPuzzle(dateA);
  const nextDay = generateDailyPuzzle(dateB);

  assert.equal(first.sessionMeta.seed, repeat.sessionMeta.seed);
  assert.deepEqual(first.snapshot.snakes, repeat.snapshot.snakes);
  assert.notEqual(first.sessionMeta.seed, nextDay.sessionMeta.seed);
  assert.ok(getLocalResetTimeDisplay(new Date(Date.UTC(2026, 6, 4, 23, 59))).length > 0);

  // Midnight rollover pinning: session started for dateA records against dateA even after dateB arrives
  let daily = createDefaultDailyState();
  const specA = getDailyPuzzleSpec(dateA);
  daily = recordDailyAttemptStart(daily, {
    dateKey: dateA,
    generatorVersion: DAILY_GENERATOR_VERSION,
    shapeId: specA.shapeId,
    difficulty: specA.difficulty,
  });

  const firstClear = recordDailyCompletion(daily, {
    dateKey: dateA,
    generatorVersion: DAILY_GENERATOR_VERSION,
    shapeId: specA.shapeId,
    difficulty: specA.difficulty,
    elapsedSec: 42,
    bestCombo: 5,
    remainingHearts: 3,
  });
  assert.equal(firstClear.isFirstClearToday, true);
  assert.equal(firstClear.isNewPersonalBest, true);
  assert.equal(firstClear.nextState.totalCompletedDays, 1);
  assert.equal(firstClear.nextState.records[dateA]?.completed, true);

  // Replaying same UTC date updates bests without duplicating totalCompletedDays
  const replayBetter = recordDailyCompletion(firstClear.nextState, {
    dateKey: dateA,
    generatorVersion: DAILY_GENERATOR_VERSION,
    shapeId: specA.shapeId,
    difficulty: specA.difficulty,
    elapsedSec: 29,
    bestCombo: 7,
    remainingHearts: 3,
  });
  assert.equal(replayBetter.isFirstClearToday, false);
  assert.equal(replayBetter.isNewPersonalBest, true);
  assert.equal(replayBetter.nextState.totalCompletedDays, 1);
  assert.equal(replayBetter.nextState.records[dateA]?.completions, 2);
  assert.equal(replayBetter.nextState.records[dateA]?.bestTimeSec, 29);

  // Verify bounded 90-day record pruning preserves the most recent 90 dates
  let many = createDefaultDailyState();
  const startUtc = Date.UTC(2026, 0, 1);
  for (let i = 0; i < 110; i++) {
    const k = getUtcDateKey(new Date(startUtc + i * 86_400_000));
    const sp = getDailyPuzzleSpec(k);
    many = recordDailyCompletion(many, {
      dateKey: k,
      generatorVersion: 1,
      shapeId: sp.shapeId,
      difficulty: sp.difficulty,
      elapsedSec: 30,
      bestCombo: 3,
      remainingHearts: 3,
    }).nextState;
  }
  assert.equal(Object.keys(many.records).length, MAX_DAILY_RECORDS);
  assert.equal(many.totalCompletedDays, 110);
  assert.equal(many.records['2026-01-01'], undefined);
  assert.ok(many.records['2026-04-20']?.completed);
});

test('Fallback verification and async Free Play cancellation work deterministically', async () => {
  const forced = generateRuntimePuzzle({
    mode: 'freeplay',
    shapeChoice: 'crown',
    difficulty: 'Hard',
    seed: 999,
    forceFallback: true,
  });
  assert.equal(forced.fallbackUsed, true);
  assert.ok(forced.fallbackNotice);
  assert.equal(forced.validGeometry, true);
  assert.equal(forced.solvable, true);

  const controller = new AbortController();
  const pending = generateRuntimePuzzleAsync(
    {
      mode: 'freeplay',
      shapeChoice: 'rocket',
      difficulty: 'Expert',
      seed: 4242,
    },
    controller.signal,
  );
  controller.abort();
  const canceled = await pending;
  assert.equal(canceled, null);

  const completed = await generateRuntimePuzzleAsync({
    mode: 'freeplay',
    shapeChoice: 'heart',
    difficulty: 'Medium',
    seed: 4242,
  });
  assert.ok(completed !== null && completed.validGeometry && completed.solvable);
});

test('Storage isolation and corrupted storage recovery preserve campaign and separate mode stats', () => {
  const storage = createMemoryStorage({
    [MODE_STORAGE_KEYS.modes]: '{corrupted-json',
    [MODE_STORAGE_KEYS.daily]: 'not-valid-json',
  });

  // Corrupted new keys fall back safely without throwing
  const recoveredModes = loadModeStats(storage);
  const recoveredDaily = loadDailyState(storage);
  assert.equal(recoveredModes.zen.puzzlesCompleted, 0);
  assert.equal(recoveredDaily.totalCompletedDays, 0);

  // Start campaign with Level 1-3 completed
  let prog = createDefaultProgression();
  prog = completeCampaignLevel(prog, 1, 20, 4, 3);
  prog = completeCampaignLevel(prog, 2, 24, 5, 3);
  saveProgression(prog, storage);

  // Record Zen, Daily, Free Play completions
  let modes = createDefaultModeStats();
  modes = recordZenCompletion(modes, 12);
  const fpRes = recordFreePlayCompletion(modes, {
    shapeId: 'star',
    difficulty: 'Hard',
    rows: 16,
    cols: 16,
    elapsedSec: 55,
  });
  modes = fpRes.nextStats;
  saveModeStats(modes, storage);

  const dailyRes = recordDailyCompletion(createDefaultDailyState(), {
    dateKey: '2026-08-12',
    generatorVersion: 1,
    shapeId: 'diamond',
    difficulty: 'Medium',
    elapsedSec: 40,
    bestCombo: 4,
    remainingHearts: 3,
  });
  saveDailyState(dailyRes.nextState, storage);

  // Reload and verify complete isolation between keys
  const reloadedApp = loadAppState(storage);
  const reloadedModes = loadModeStats(storage);
  const reloadedDaily = loadDailyState(storage);

  assert.deepEqual(reloadedApp.progression.completedLevels, [1, 2]);
  assert.equal(reloadedApp.progression.currentCampaignLevel, 3);
  assert.equal(reloadedModes.zen.puzzlesCompleted, 1);
  assert.equal(reloadedModes.zen.totalArrowsCleared, 12);
  assert.equal(reloadedModes.freeplay.puzzlesCompleted, 1);
  assert.equal(reloadedModes.freeplay.completedByDifficulty.Hard, 1);
  assert.equal(
    reloadedModes.freeplay.bestTimeByKey[buildFreePlayBestKey('star', 'Hard', 16, 16)],
    55,
  );
  assert.equal(reloadedDaily.totalCompletedDays, 1);
  assert.equal(normalizeModeStats({version: 999}).version, 1);
  assert.equal(normalizeDailyState({version: 999}).version, 1);
});
