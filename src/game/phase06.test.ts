import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ACHIEVEMENT_CATALOG,
  ACHIEVEMENT_CATEGORIES,
  createDefaultAchievementsState,
  evaluateAndUnlockAchievements,
  getAchievementDisplayList,
  getEarnedPlayerTitle,
  loadAchievementsState,
  saveAchievementsState,
  TOTAL_ACHIEVEMENTS,
} from './achievements';
import {CAMPAIGN_TOTAL_LEVELS} from './campaign';
import {
  addUtcDays,
  buildSevenDayStreakStrip,
  computeDailyStreaks,
  utcDateKeyToEpochDays,
} from './daily';
import {
  createDefaultDailyState,
  createDefaultModeStats,
  loadDailyState,
  loadModeStats,
  MAX_DAILY_RECORDS,
  MODE_STORAGE_KEYS,
  recordDailyCompletion,
  saveDailyState,
  saveModeStats,
} from './modeStorage';
import {
  createDefaultProfileState,
  DEFAULT_DISPLAY_NAME,
  derivePlayerProfileSummary,
  initializePhase06State,
  loadProfileState,
  MAX_DISPLAY_NAME_LENGTH,
  PLAYER_AVATARS,
  sanitizeDisplayName,
  saveProfileState,
} from './profile';
import {
  completeCampaignLevel,
  createDefaultProgression,
} from './progression';
import {
  applyAttemptEndToRecords,
  applyCompletionEventToRecords,
  buildComparableTimeKey,
  buildInitialRecordsFromV05,
  buildPuzzleIdentity,
  CompletionEvent,
  computeCompletionRate,
  countUniquePuzzlesCompletedAllModes,
  createDefaultRecordsState,
  incrementZenHintUsed,
  loadRecordsState,
  saveRecordsState,
} from './records';
import {generateRuntimePuzzle} from './runtimeGenerator';
import {
  APP_VERSION,
  loadAppState,
  PHASE06_STORAGE_KEYS,
  resetAllGameData,
  saveProgression,
  STORAGE_KEYS_V2,
  StorageLike,
} from './storage';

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
    removeItem(key: string) {
      store.delete(key);
    },
    dump() {
      return Object.fromEntries(store.entries());
    },
  };
}

function makeCompletionEvent(overrides: Partial<CompletionEvent> = {}): CompletionEvent {
  return {
    attemptId: `attempt-${Math.random().toString(36).slice(2)}`,
    mode: 'campaign',
    puzzleIdentity: 'campaign:L1',
    campaignLevel: 1,
    dailyDateKey: null,
    shapeId: 'square',
    shapeName: 'Classic Grid',
    rows: 6,
    cols: 6,
    totalSnakes: 6,
    requestedDifficulty: 'Easy',
    validatedDifficulty: 'Easy',
    elapsedSec: 12,
    heartsLost: 0,
    hintsUsed: 0,
    bestCombo: 3,
    completedAt: '2026-04-01T12:00:00.000Z',
    ...overrides,
  };
}

test('Phase 06 version and profile display name sanitization & persistence', () => {
  assert.equal(APP_VERSION, '0.8.2');
  assert.equal(sanitizeDisplayName(''), DEFAULT_DISPLAY_NAME);
  assert.equal(sanitizeDisplayName('   \n\t  '), DEFAULT_DISPLAY_NAME);
  assert.equal(sanitizeDisplayName(null), DEFAULT_DISPLAY_NAME);
  assert.equal(sanitizeDisplayName('  <b>Alex</b>   Flow  '), 'bAlex/b Flow');
  assert.equal(sanitizeDisplayName('A'.repeat(35)).length, MAX_DISPLAY_NAME_LENGTH);

  const storage = createMemoryStorage();
  const initial = loadProfileState(storage);
  assert.equal(initial.existed, false);
  assert.equal(initial.state.displayName, 'Player');
  assert.equal(initial.state.avatarId, 'compass');

  const updated = {
    ...createDefaultProfileState('2026-04-01T00:00:00.000Z'),
    displayName: sanitizeDisplayName('  Samurai  Solver  '),
    avatarId: PLAYER_AVATARS[4].id,
  };
  saveProfileState(updated, storage);

  const reloaded = loadProfileState(storage);
  assert.equal(reloaded.existed, true);
  assert.equal(reloaded.state.displayName, 'Samurai Solver');
  assert.equal(reloaded.state.avatarId, 'crown');
});

test('Player Title milestones scale deterministically from 0 to 30 achievements', () => {
  assert.equal(getEarnedPlayerTitle(0).current.title, 'Beginner');
  assert.equal(getEarnedPlayerTitle(4).current.title, 'Beginner');
  assert.equal(getEarnedPlayerTitle(5).current.title, 'Puzzle Explorer');
  assert.equal(getEarnedPlayerTitle(10).current.title, 'Path Finder');
  assert.equal(getEarnedPlayerTitle(15).current.title, 'Arrow Expert');
  assert.equal(getEarnedPlayerTitle(20).current.title, 'Maze Master');
  assert.equal(getEarnedPlayerTitle(30).current.title, 'ArrowFlow Legend');
  assert.equal(getEarnedPlayerTitle(30).next, null);
});

test('Achievement catalog has exactly 30 unique achievements across 6 categories', () => {
  assert.equal(ACHIEVEMENT_CATALOG.length, TOTAL_ACHIEVEMENTS);
  assert.equal(TOTAL_ACHIEVEMENTS, 30);
  assert.equal(ACHIEVEMENT_CATEGORIES.length, 6);

  const ids = new Set(ACHIEVEMENT_CATALOG.map((a) => a.id));
  assert.equal(ids.size, 30);

  const countsByCategory: Record<string, number> = {};
  for (const def of ACHIEVEMENT_CATALOG) {
    countsByCategory[def.category] = (countsByCategory[def.category] ?? 0) + 1;
    assert.ok(def.name.length > 0);
    assert.ok(def.description.length > 0);
    assert.ok(def.target >= 1);
  }
  assert.equal(countsByCategory.campaign, 7);
  assert.equal(countsByCategory.gameplay, 7);
  assert.equal(countsByCategory.combo, 4);
  assert.equal(countsByCategory.daily, 6);
  assert.equal(countsByCategory.zen, 3);
  assert.equal(countsByCategory.freeplay, 3);
});

test('All 30 achievements unlock reliably when conditions are met and remain idempotent', () => {
  let progression = createDefaultProgression();
  for (let lv = 1; lv <= CAMPAIGN_TOTAL_LEVELS; lv++) {
    progression = completeCampaignLevel(progression, lv, 14, 20);
  }

  let modeStats = createDefaultModeStats();
  modeStats = {
    ...modeStats,
    zen: {
      puzzlesStarted: 10,
      puzzlesCompleted: 10,
      totalArrowsCleared: 120,
    },
    freeplay: {
      ...modeStats.freeplay,
      puzzlesStarted: 6,
      puzzlesCompleted: 6,
      completedByDifficulty: {
        Easy: 1,
        Medium: 1,
        Hard: 2,
        Expert: 1,
        Master: 1,
      },
    },
  };

  let dailyState = createDefaultDailyState();
  const baseDate = '2026-03-01';
  let records = createDefaultRecordsState();
  const shapes = ['square', 'diamond', 'heart', 'circle', 'cross'] as const;

  // 30-day UTC daily streak + daily perfect clears
  for (let i = 0; i < 30; i++) {
    const dk = addUtcDays(baseDate, i);
    dailyState = recordDailyCompletion(dailyState, {
      dateKey: dk,
      generatorVersion: 1,
      shapeId: 'square',
      difficulty: 'Medium',
      elapsedSec: 18,
      bestCombo: 6,
      remainingHearts: 3,
      nowIso: `${dk}T10:00:00.000Z`,
    }).nextState;
    const ev = makeCompletionEvent({
      attemptId: `daily-${dk}`,
      mode: 'daily',
      puzzleIdentity: buildPuzzleIdentity({
        mode: 'daily',
        dailyDateKey: dk,
        shapeId: 'square',
        validatedDifficulty: 'Medium',
        rows: 10,
        cols: 10,
        seed: i + 1,
      }),
      campaignLevel: null,
      dailyDateKey: dk,
      heartsLost: 0,
      hintsUsed: 0,
      bestCombo: 20,
      completedAt: `${dk}T10:00:00.000Z`,
    });
    records = applyCompletionEventToRecords(records, ev).nextState;
  }

  // Quick thinker campaign clear (>= 10 arrows in <= 15s)
  records = applyCompletionEventToRecords(
    records,
    makeCompletionEvent({
      attemptId: 'campaign-quick',
      mode: 'campaign',
      puzzleIdentity: 'campaign:L25',
      campaignLevel: 25,
      totalSnakes: 12,
      elapsedSec: 15,
      heartsLost: 0,
      hintsUsed: 0,
    }),
  ).nextState;

  // Free play: 5 shapes + validated Master
  for (let i = 0; i < shapes.length; i++) {
    records = applyCompletionEventToRecords(
      records,
      makeCompletionEvent({
        attemptId: `fp-${i}`,
        mode: 'freeplay',
        puzzleIdentity: buildPuzzleIdentity({
          mode: 'freeplay',
          shapeId: shapes[i],
          validatedDifficulty: i === 4 ? 'Master' : 'Hard',
          rows: 10,
          cols: 10,
          seed: 900 + i,
        }),
        campaignLevel: null,
        shapeId: shapes[i],
        requestedDifficulty: 'Master',
        validatedDifficulty: i === 4 ? 'Master' : 'Hard',
      }),
    ).nextState;
  }

  const eval1 = evaluateAndUnlockAchievements(
    createDefaultAchievementsState(),
    {
      progression,
      modeStats,
      dailyState,
      records,
      todayUtcKey: addUtcDays(baseDate, 29),
    },
    {nowIso: '2026-03-30T12:00:00.000Z'},
  );
  assert.equal(eval1.newlyUnlocked.length, 30);
  assert.equal(Object.keys(eval1.nextState.unlocked).length, 30);

  // Re-evaluating same context must never double-unlock or emit duplicates
  const eval2 = evaluateAndUnlockAchievements(
    eval1.nextState,
    {
      progression,
      modeStats,
      dailyState,
      records,
      todayUtcKey: addUtcDays(baseDate, 29),
    },
    {nowIso: '2026-03-30T12:05:00.000Z'},
  );
  assert.equal(eval2.newlyUnlocked.length, 0);
  assert.equal(eval2.retroactiveIds.length, 0);

  const list = getAchievementDisplayList(eval2.nextState, {
    progression,
    modeStats,
    dailyState,
    records,
    todayUtcKey: addUtcDays(baseDate, 29),
  });
  assert.equal(list.length, 30);
  assert.ok(list.every((item) => item.unlocked && item.progress === item.target));
});

test('Anti-farming & mode isolation: replay dedupe, Zen exclusions, Quick Thinker, and validated Master guard', () => {
  let records = createDefaultRecordsState();

  // 1) Replaying Campaign Level 1 ten times does NOT inflate perfectClearKeys or hintFreeKeys
  for (let i = 0; i < 10; i++) {
    const res = applyCompletionEventToRecords(
      records,
      makeCompletionEvent({
        attemptId: `replay-l1-${i}`,
        mode: 'campaign',
        puzzleIdentity: 'campaign:L1',
        campaignLevel: 1,
        totalSnakes: 5,
        elapsedSec: 5,
        heartsLost: 0,
        hintsUsed: 0,
      }),
    );
    records = res.nextState;
  }
  assert.equal(records.perfectClearKeys.length, 1);
  assert.equal(records.hintFreeKeys.length, 1);
  // 5 snakes <= 15s must NOT trigger Quick Thinker (requires >= 10 arrows)
  assert.equal(records.campaignQuickClearEarned, false);

  // Duplicate attemptId is completely ignored
  const dup = applyCompletionEventToRecords(
    records,
    makeCompletionEvent({
      attemptId: 'replay-l1-0',
      mode: 'campaign',
      puzzleIdentity: 'campaign:L99',
      campaignLevel: 99,
      totalSnakes: 20,
      elapsedSec: 8,
    }),
  );
  assert.equal(dup.duplicate, true);
  assert.equal(dup.nextState.campaignQuickClearEarned, false);

  // 2) Zen Mode must NEVER award 3-heart perfect clears, finite-hint clears, combo records, or comparable best times
  const zenRes = applyCompletionEventToRecords(
    records,
    makeCompletionEvent({
      attemptId: 'zen-clear-1',
      mode: 'zen',
      puzzleIdentity: 'zen:square:Easy:8x8:77',
      campaignLevel: null,
      heartsLost: 0,
      hintsUsed: 0,
      bestCombo: 25,
      elapsedSec: 3,
    }),
  );
  records = zenRes.nextState;
  assert.equal(records.perfectClearKeys.length, 1); // unchanged
  assert.equal(records.hintFreeKeys.length, 1); // unchanged
  assert.equal(records.crossModeBestCombo, 3); // unchanged by Zen
  assert.equal(
    Object.keys(records.bestTimeByIdentity).filter((k) => k.startsWith('zen:')).length,
    0,
  );

  // Zen hints increment transparent Zen counter
  records = incrementZenHintUsed(records);
  assert.equal(records.zenHintsUsed, 1);

  // 3) Free Play Master Challenge requires validatedDifficulty === 'Master', NOT requestedDifficulty === 'Master'
  records = applyCompletionEventToRecords(
    records,
    makeCompletionEvent({
      attemptId: 'fp-downgraded',
      mode: 'freeplay',
      puzzleIdentity: 'freeplay:diamond:Hard:10x10:123',
      campaignLevel: null,
      shapeId: 'diamond',
      requestedDifficulty: 'Master',
      validatedDifficulty: 'Hard',
    }),
  ).nextState;
  assert.equal(records.freeplayValidatedMasterEarned, false);
  assert.equal(records.freeplayValidatedByDifficulty.Master, 0);
  assert.equal(records.freeplayValidatedByDifficulty.Hard, 1);

  records = applyCompletionEventToRecords(
    records,
    makeCompletionEvent({
      attemptId: 'fp-real-master',
      mode: 'freeplay',
      puzzleIdentity: 'freeplay:diamond:Master:12x12:456',
      campaignLevel: null,
      shapeId: 'diamond',
      requestedDifficulty: 'Master',
      validatedDifficulty: 'Master',
    }),
  ).nextState;
  assert.equal(records.freeplayValidatedMasterEarned, true);
  assert.equal(records.freeplayValidatedByDifficulty.Master, 1);

  // 4) runtimeGenerator exposes validated difficultyTier as sessionMeta.difficulty
  const fpRes = generateRuntimePuzzle({
    mode: 'freeplay',
    seed: 12345,
    shapeChoice: 'square',
    difficulty: 'Master',
  });
  assert.equal(fpRes.sessionMeta.requestedDifficulty, 'Master');
  assert.equal(fpRes.sessionMeta.difficulty, fpRes.snapshot.difficultyTier);
});

test('Daily UTC streak computation handles empty, month/year/leap-year boundaries, gaps, out-of-order, and pruning independence', () => {
  // Empty
  const empty = computeDailyStreaks([], '2026-04-01');
  assert.equal(empty.currentStreak, 0);
  assert.equal(empty.longestStreak, 0);
  assert.equal(empty.todayCompleted, false);

  // Leap year Feb 28 -> Feb 29 -> Mar 01 (2024)
  const leap = computeDailyStreaks(['2024-02-28', '2024-02-29', '2024-03-01'], '2024-03-01');
  assert.equal(leap.currentStreak, 3);
  assert.equal(leap.longestStreak, 3);
  assert.equal(leap.todayCompleted, true);

  // Non-leap year Feb 28 -> Mar 01 (2026) is consecutive UTC days
  assert.equal(utcDateKeyToEpochDays('2026-03-01')! - utcDateKeyToEpochDays('2026-02-28')!, 1);
  const nonLeap = computeDailyStreaks(['2026-02-28', '2026-03-01'], '2026-03-01');
  assert.equal(nonLeap.currentStreak, 2);

  // Year boundary Dec 30 -> Dec 31 -> Jan 01, plus yesterday live streak when today unsolved
  const yearCross = computeDailyStreaks(
    ['2027-01-01', '2026-12-30', '2026-12-31', '2026-12-31'],
    '2027-01-02',
  );
  assert.equal(yearCross.currentStreak, 3);
  assert.equal(yearCross.longestStreak, 3);
  assert.equal(yearCross.todayCompleted, false);
  assert.equal(yearCross.uniqueCompletedDates.length, 3);

  // Gap resets current streak while preserving historical longest streak
  const withGap = computeDailyStreaks(
    ['2026-01-01', '2026-01-02', '2026-01-03', '2026-01-04', '2026-01-10'],
    '2026-01-10',
  );
  assert.equal(withGap.currentStreak, 1);
  assert.equal(withGap.longestStreak, 4);

  // Missed today and yesterday -> currentStreak is 0
  const broken = computeDailyStreaks(['2026-01-01', '2026-01-02'], '2026-01-05');
  assert.equal(broken.currentStreak, 0);
  assert.equal(broken.longestStreak, 2);

  // 7-day strip marks completed, missed, and unsolved today accurately
  const strip = buildSevenDayStreakStrip(['2026-04-04', '2026-04-06'], '2026-04-07');
  assert.equal(strip.length, 7);
  assert.equal(strip[0].dateKey, '2026-04-01');
  assert.equal(strip[0].status, 'missed');
  assert.equal(strip[3].dateKey, '2026-04-04');
  assert.equal(strip[3].status, 'completed');
  assert.equal(strip[5].dateKey, '2026-04-06');
  assert.equal(strip[5].status, 'completed');
  assert.equal(strip[6].dateKey, '2026-04-07');
  assert.equal(strip[6].status, 'today');

  // 90-day DailyStorageState pruning never erases RecordsState dailyCompletedDates
  let records = createDefaultRecordsState();
  let dailyState = createDefaultDailyState();
  for (let i = 0; i < MAX_DAILY_RECORDS + 15; i++) {
    const dk = addUtcDays('2026-01-01', i);
    dailyState = recordDailyCompletion(dailyState, {
      dateKey: dk,
      generatorVersion: 1,
      shapeId: 'square',
      difficulty: 'Medium',
      elapsedSec: 15,
      bestCombo: 4,
      remainingHearts: 3,
      nowIso: `${dk}T10:00:00.000Z`,
    }).nextState;
    records = applyCompletionEventToRecords(
      records,
      makeCompletionEvent({
        attemptId: `prune-d-${i}`,
        mode: 'daily',
        puzzleIdentity: `daily:${dk}`,
        campaignLevel: null,
        dailyDateKey: dk,
      }),
    ).nextState;
  }
  assert.equal(Object.keys(dailyState.records).length, MAX_DAILY_RECORDS);
  assert.equal(records.dailyCompletedDates.length, MAX_DAILY_RECORDS + 15);
  const streakAfterPrune = computeDailyStreaks(
    records.dailyCompletedDates,
    addUtcDays('2026-01-01', MAX_DAILY_RECORDS + 14),
  );
  assert.equal(streakAfterPrune.currentStreak, MAX_DAILY_RECORDS + 15);
});

test('Attempt outcomes, completion rate, and comparable best times behave consistently', () => {
  let records = createDefaultRecordsState();
  assert.equal(computeCompletionRate(records.attemptsByMode.campaign), null);

  records = applyAttemptEndToRecords(records, {
    attemptId: 'a1',
    mode: 'campaign',
    outcome: 'won',
    activeElapsedSec: 25,
    endedAt: '2026-04-01T10:00:00.000Z',
  }).nextState;
  records = applyAttemptEndToRecords(records, {
    attemptId: 'a2',
    mode: 'campaign',
    outcome: 'failed',
    activeElapsedSec: 15,
    endedAt: '2026-04-01T10:01:00.000Z',
  }).nextState;
  // Duplicate end event for a1 is ignored
  records = applyAttemptEndToRecords(records, {
    attemptId: 'a1',
    mode: 'campaign',
    outcome: 'failed',
    activeElapsedSec: 100,
    endedAt: '2026-04-01T10:02:00.000Z',
  }).nextState;

  assert.equal(records.totalActivePlaySeconds, 40);
  assert.equal(computeCompletionRate(records.attemptsByMode.campaign), 50);

  // Comparable best time tracks faster solves and preserves key uniqueness
  const t1 = applyCompletionEventToRecords(
    records,
    makeCompletionEvent({
      attemptId: 'c1',
      mode: 'campaign',
      campaignLevel: 3,
      puzzleIdentity: 'campaign:L3',
      elapsedSec: 30,
    }),
  );
  assert.equal(t1.isNewComparableBest, false);
  const t2 = applyCompletionEventToRecords(
    t1.nextState,
    makeCompletionEvent({
      attemptId: 'c2',
      mode: 'campaign',
      campaignLevel: 3,
      puzzleIdentity: 'campaign:L3',
      elapsedSec: 18,
    }),
  );
  assert.equal(t2.isNewComparableBest, true);
  const compKey = buildComparableTimeKey({
    mode: 'campaign',
    campaignLevel: 3,
    shapeId: 'square',
    validatedDifficulty: 'Easy',
    rows: 6,
    cols: 6,
  })!;
  assert.equal(t2.nextState.bestTimeByIdentity[compKey.key].bestTimeSec, 18);
});

test('Quiet v0.5.0 migration unlocks provable achievements without fabricating history or triggering toast storms', () => {
  const storage = createMemoryStorage();
  let prog = createDefaultProgression();
  for (let lv = 1; lv <= 20; lv++) {
    prog = completeCampaignLevel(prog, lv, 12, 8);
  }
  saveProgression(prog, storage);

  let modeStats = createDefaultModeStats();
  modeStats = {
    ...modeStats,
    zen: {puzzlesStarted: 2, puzzlesCompleted: 2, totalArrowsCleared: 28},
    freeplay: {
      puzzlesStarted: 1,
      puzzlesCompleted: 1,
      completedByDifficulty: {Easy: 0, Medium: 1, Hard: 0, Expert: 0, Master: 0},
      bestTimeByKey: {'heart:Medium:10x10': 24},
    },
  };
  saveModeStats(modeStats, storage);

  let dailyState = createDefaultDailyState();
  dailyState = recordDailyCompletion(dailyState, {
    dateKey: '2026-03-29',
    generatorVersion: 1,
    shapeId: 'diamond',
    difficulty: 'Hard',
    elapsedSec: 22,
    bestCombo: 6,
    remainingHearts: 3,
  }).nextState;
  dailyState = recordDailyCompletion(dailyState, {
    dateKey: '2026-03-30',
    generatorVersion: 1,
    shapeId: 'circle',
    difficulty: 'Medium',
    elapsedSec: 19,
    bestCombo: 5,
    remainingHearts: 3,
  }).nextState;
  dailyState = recordDailyCompletion(dailyState, {
    dateKey: '2026-03-31',
    generatorVersion: 1,
    shapeId: 'square',
    difficulty: 'Medium',
    elapsedSec: 17,
    bestCombo: 7,
    remainingHearts: 3,
  }).nextState;
  saveDailyState(dailyState, storage);

  const appState = loadAppState(storage);
  const loadedModes = loadModeStats(storage);
  const loadedDaily = loadDailyState(storage);

  const init = initializePhase06State({
    progression: appState.progression,
    modeStats: loadedModes,
    dailyState: loadedDaily,
    todayUtcKey: '2026-04-01',
    storage,
  });

  // Provable achievements are quietly unlocked (`notified: true, retroactive: true`)
  assert.ok(init.retroactiveCount >= 5);
  assert.ok(init.achievements.unlocked.first_step?.notified);
  assert.ok(init.achievements.unlocked.first_step?.retroactive);
  assert.ok(init.achievements.unlocked.section_1_master);
  assert.ok(init.achievements.unlocked.combo_starter);
  assert.ok(init.achievements.unlocked.combo_flow);
  assert.ok(init.achievements.unlocked.daily_first);
  assert.ok(init.achievements.unlocked.daily_streak_3);
  assert.ok(init.achievements.unlocked.zen_first);
  assert.ok(init.achievements.unlocked.freeplay_first);

  // Unprovable pre-v0.6 metrics must NOT be fabricated
  assert.equal(init.records.totalActivePlaySeconds, null);
  assert.equal(init.records.perfectClearKeys.length, 0);
  assert.equal(init.records.hintFreeKeys.length, 0);
  assert.equal(init.achievements.unlocked.first_perfect, undefined);
  assert.equal(init.achievements.unlocked.no_help_needed, undefined);

  // Re-running initialization is idempotent with zero retroactive re-unlocks
  const secondInit = initializePhase06State({
    progression: appState.progression,
    modeStats: loadedModes,
    dailyState: loadedDaily,
    todayUtcKey: '2026-04-01',
    storage,
  });
  assert.equal(secondInit.retroactiveCount, 0);

  const summary = derivePlayerProfileSummary({
    profile: init.profile,
    progression: appState.progression,
    modeStats: loadedModes,
    dailyState: loadedDaily,
    records: init.records,
    achievements: init.achievements,
    todayUtcKey: '2026-04-01',
  });
  assert.equal(summary.campaignCompleted, 20);
  assert.equal(summary.dailyStreak.currentStreak, 3);
  assert.equal(summary.totalPuzzlesCompleted, 26);
  assert.equal(
    countUniquePuzzlesCompletedAllModes(
      appState.progression,
      init.records,
      loadedModes,
      loadedDaily,
    ),
    26,
  );
});

test('Corrupted localStorage recovery and full Reset All Local Data cleanup', () => {
  const storage = createMemoryStorage({
    [STORAGE_KEYS_V2.progression]: '{not-json',
    [STORAGE_KEYS_V2.settings]: '{"version":99}',
    [MODE_STORAGE_KEYS.modes]: 'corrupt',
    [MODE_STORAGE_KEYS.daily]: '[]',
    [PHASE06_STORAGE_KEYS.profile]: '{"version":1,"displayName":"   <script> ","avatarId":"invalid"}',
    [PHASE06_STORAGE_KEYS.achievements]: '{bad',
    [PHASE06_STORAGE_KEYS.records]:
      '{"version":1,"totalActivePlaySeconds":-5,"dailyCompletedDates":["bad-date","2026-04-01"]}',
  });

  const p = loadProfileState(storage);
  assert.equal(p.state.displayName, 'script');
  assert.equal(p.state.avatarId, 'compass');

  const a = loadAchievementsState(storage);
  assert.deepEqual(a.state, createDefaultAchievementsState());

  const r = loadRecordsState(storage);
  assert.equal(r.state.totalActivePlaySeconds, null);
  assert.deepEqual(r.state.dailyCompletedDates, ['2026-04-01']);

  // Save valid records then trigger resetAllGameData
  saveAchievementsState(
    {version: 1, unlocked: {first_step: {id: 'first_step', unlockedAt: 'x', notified: true}}},
    storage,
  );
  saveRecordsState(
    buildInitialRecordsFromV05(
      createDefaultProgression(),
      createDefaultModeStats(),
      createDefaultDailyState(),
    ),
    storage,
  );
  resetAllGameData(storage);

  assert.equal(Object.keys(storage.dump()).length, 0);
});
