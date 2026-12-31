import test from 'node:test';
import assert from 'node:assert/strict';
import {
  resetHapticThrottleForTests,
  triggerHapticPreset,
} from './audio';
import {
  COMBO_MILESTONES,
  createComboChainState,
  evaluateComboStep,
  getComboMilestoneLabel,
  resetComboChain,
} from './combo';
import {
  createHintAttemptState,
  DIFFICULTY_HINT_ALLOWANCE,
  getHintAllowanceForDifficulty,
  requestHint,
} from './hints';
import {
  completeCampaignLevel,
  createDefaultProgression,
  migrateLegacyStorage,
} from './progression';
import {
  buildOccupancyFromSnakes,
  findSnakeBlockerInfo,
  generateSnakeLevel,
  getAdaptiveSlitherDurationMs,
  getSlitherPitch,
  isSnakePathClear,
} from './snakeGenerator';
import {SnakeData} from './snakeTypes';
import {
  createAttemptTimer,
  getAttemptElapsedSeconds,
  pauseAttemptTimer,
  resumeAttemptTimer,
} from './timer';
import {
  computeTutorialTargets,
  findCurrentTutorialBlockedTarget,
  shouldAutoStartTutorial,
  TUTORIAL_PROMPTS,
} from './tutorial';

test('Phase 04: tutorial prompts, targets, and auto-start rules', () => {
  assert.equal(Object.keys(TUTORIAL_PROMPTS).length, 5);
  assert.equal(TUTORIAL_PROMPTS[1].instruction, 'Tap an arrow to clear it.');
  assert.equal(
    TUTORIAL_PROMPTS[2].instruction,
    'This arrow is blocked. Clear its path first.',
  );
  assert.equal(TUTORIAL_PROMPTS[3].instruction, 'Blocked moves cost a heart.');
  assert.equal(TUTORIAL_PROMPTS[5].title, "You're Ready!");

  const snap = generateSnakeLevel(1);
  const targets = computeTutorialTargets(snap.rows, snap.cols, snap.snakes);
  assert.ok(targets.step1ClearSnakeId !== null);
  assert.ok(targets.step2BlockedSnakeId !== null);
  assert.ok(targets.step2BlockerId !== null);

  // Clearing step 1 arrow still leaves a blocked target for step 2
  const remaining = snap.snakes.filter((s) => s.id !== targets.step1ClearSnakeId);
  const step2Target = findCurrentTutorialBlockedTarget(
    snap.rows,
    snap.cols,
    remaining,
  );
  assert.ok(step2Target !== null);
  assert.ok(step2Target.blockerId !== step2Target.snake.id);

  assert.equal(
    shouldAutoStartTutorial({tutorialCompleted: false, autostartLevelParam: null}),
    true,
  );
  assert.equal(
    shouldAutoStartTutorial({tutorialCompleted: false, autostartLevelParam: 1}),
    true,
  );
  assert.equal(
    shouldAutoStartTutorial({tutorialCompleted: false, autostartLevelParam: 5}),
    false,
  );
  assert.equal(
    shouldAutoStartTutorial({tutorialCompleted: true, autostartLevelParam: 1}),
    false,
  );
});

test('Phase 04: existing players migrate with tutorialCompleted=true while new players get false', () => {
  const newPlayer = migrateLegacyStorage(
    {
      savedLevelRaw: null,
      mutedRaw: null,
      themeRaw: null,
      bestComboRaw: null,
      completedRaw: null,
    },
    null,
    null,
  );
  assert.equal(newPlayer.settings.tutorialCompleted, false);

  const existingLegacy = migrateLegacyStorage(
    {
      savedLevelRaw: '4',
      mutedRaw: '0',
      themeRaw: null,
      bestComboRaw: '3',
      completedRaw: JSON.stringify([1, 2, 3]),
    },
    null,
    null,
  );
  assert.equal(existingLegacy.settings.tutorialCompleted, true);

  const existingV2WithoutField = migrateLegacyStorage(
    {
      savedLevelRaw: null,
      mutedRaw: null,
      themeRaw: null,
      bestComboRaw: null,
      completedRaw: null,
    },
    completeCampaignLevel(createDefaultProgression(), 1, 15, 2, 3),
    {
      version: 2,
      muted: false,
      hapticsEnabled: true,
      reducedMotion: false,
    },
  );
  assert.equal(existingV2WithoutField.settings.tutorialCompleted, true);
});

test('Phase 04: configurable hint allowance, guards, tutorial free hint, and exhaustion', () => {
  assert.equal(DIFFICULTY_HINT_ALLOWANCE.Easy, 3);
  assert.equal(DIFFICULTY_HINT_ALLOWANCE.Expert, 4);
  assert.equal(getHintAllowanceForDifficulty('Master'), 4);

  const snakes: SnakeData[] = [
    {id: 10, cells: [{r: 0, c: 1}, {r: 0, c: 0}], dr: 0, dc: -1, colorIndex: 0}, // single clearable
    {id: 11, cells: [{r: 0, c: 2}, {r: 0, c: 3}], dr: 0, dc: -1, colorIndex: 1}, // blocked by 10
  ];
  const occ = buildOccupancyFromSnakes(2, 4, snakes);

  let hintState = createHintAttemptState('Easy');
  assert.equal(hintState.remaining, 3);

  // Blocked phase consumes 0 hints
  const notPlaying = requestHint({
    isPlaying: false,
    occ,
    snakes,
    currentHintId: null,
    hintState,
  });
  assert.equal(notPlaying.status, 'blocked_phase');
  assert.equal(notPlaying.consumed, false);
  assert.equal(notPlaying.state.remaining, 3);

  // Tutorial step 4 free hint consumes 0 hints
  const tutFree = requestHint({
    isPlaying: true,
    occ,
    snakes,
    currentHintId: null,
    hintState,
    isTutorialFree: true,
  });
  assert.equal(tutFree.status, 'revealed');
  assert.equal(tutFree.consumed, false);
  assert.equal(tutFree.target?.id, 10);
  assert.equal(tutFree.state.remaining, 3);

  // Real reveal consumes 1 hint
  const firstReveal = requestHint({
    isPlaying: true,
    occ,
    snakes,
    currentHintId: null,
    hintState,
  });
  assert.equal(firstReveal.status, 'revealed');
  assert.equal(firstReveal.consumed, true);
  assert.equal(firstReveal.state.remaining, 2);
  hintState = firstReveal.state;

  // Requesting again while the sole clearable hint is ALREADY highlighted consumes 0 hints
  const dup = requestHint({
    isPlaying: true,
    occ,
    snakes,
    currentHintId: 10,
    hintState,
  });
  assert.equal(dup.status, 'already_active');
  assert.equal(dup.consumed, false);
  assert.equal(dup.state.remaining, 2);

  // Empty board consumes 0 hints
  const emptyRes = requestHint({
    isPlaying: true,
    occ,
    snakes: [],
    currentHintId: null,
    hintState,
  });
  assert.equal(emptyRes.status, 'no_valid_target');
  assert.equal(emptyRes.consumed, false);
  assert.equal(emptyRes.state.remaining, 2);

  // Exhaustion guard when remaining === 0
  const zeroRes = requestHint({
    isPlaying: true,
    occ,
    snakes,
    currentHintId: null,
    hintState: {...hintState, remaining: 0, used: 3},
  });
  assert.equal(zeroRes.status, 'exhausted');
  assert.equal(zeroRes.consumed, false);
  assert.equal(zeroRes.target, null);
});

test('Phase 04: findSnakeBlockerInfo returns exact distance and obstructing blockerId', () => {
  const snakes: SnakeData[] = [
    {id: 1, cells: [{r: 0, c: 3}, {r: 0, c: 2}], dr: 0, dc: -1, colorIndex: 0}, // head at (0,2), blocked by id 2 at (0,0)
    {id: 2, cells: [{r: 1, c: 0}, {r: 0, c: 0}], dr: -1, dc: 0, colorIndex: 1}, // clear up
  ];
  const occ = buildOccupancyFromSnakes(2, 4, snakes);
  const info = findSnakeBlockerInfo(occ, snakes[0]);
  assert.deepEqual(info, {distance: 2, blockerId: 2});
  assert.equal(findSnakeBlockerInfo(occ, snakes[1]), null);
});

test('Phase 04: adaptive slither duration & capped pitch stay within comfortable bounds', () => {
  const shortMs = getAdaptiveSlitherDurationMs(2);
  const medMs = getAdaptiveSlitherDurationMs(6);
  const longMs = getAdaptiveSlitherDurationMs(18);
  assert.ok(shortMs >= 260 && shortMs <= 390);
  assert.ok(longMs >= 260 && longMs <= 390);
  assert.ok(shortMs <= medMs && medMs <= longMs);

  const pitch1 = getSlitherPitch(1);
  const pitch10 = getSlitherPitch(10);
  const pitch50 = getSlitherPitch(50);
  assert.ok(pitch10 >= pitch1);
  assert.ok(pitch50 <= 1500);
  assert.equal(pitch50, getSlitherPitch(25));
});

test('Phase 04: combo milestones trigger once per chain and reset after blocked move', () => {
  assert.equal(COMBO_MILESTONES.length, 5);
  assert.equal(getComboMilestoneLabel(2), null);
  assert.equal(getComboMilestoneLabel(3), 'Nice!');
  assert.equal(getComboMilestoneLabel(5), 'Great!');
  assert.equal(getComboMilestoneLabel(8), 'Amazing!');
  assert.equal(getComboMilestoneLabel(12), 'Incredible!');
  assert.equal(getComboMilestoneLabel(20), 'Unstoppable!');

  let chain = createComboChainState();
  const hitThresholds: number[] = [];
  let t = 1000;
  for (let i = 0; i < 21; i++) {
    t += 400;
    const step = evaluateComboStep(chain, t);
    chain = step.nextState;
    if (step.milestone) {
      hitThresholds.push(step.milestone.threshold);
    }
  }
  assert.deepEqual(hitThresholds, [3, 5, 8, 12, 20]);

  // Resetting on blocked move clears triggered milestone history for next chain
  chain = resetComboChain(chain);
  assert.equal(chain.combo, 0);
  assert.equal(chain.bestCombo, 21);

  const hitAgain: number[] = [];
  for (let i = 0; i < 3; i++) {
    t += 400;
    const step = evaluateComboStep(chain, t);
    chain = step.nextState;
    if (step.milestone) hitAgain.push(step.milestone.threshold);
  }
  assert.deepEqual(hitAgain, [3]);
});

test('Phase 04: active-play timer pauses across blur/hidden/modals and resumes cleanly', () => {
  let timer = createAttemptTimer(10_000, false);
  assert.equal(getAttemptElapsedSeconds(timer, 15_000), 5);

  timer = pauseAttemptTimer(timer, 15_000);
  assert.equal(getAttemptElapsedSeconds(timer, 45_000), 5);

  timer = resumeAttemptTimer(timer, 45_000);
  assert.equal(getAttemptElapsedSeconds(timer, 48_500), 8.5);
});

test('Phase 04: haptic throttle safely guards non-browser environment', () => {
  resetHapticThrottleForTests();
  assert.equal(triggerHapticPreset('clear', false), false);
  assert.equal(triggerHapticPreset('blocked', true, 1000), false);
});

test('Phase 04: representative campaign levels (1..100) remain 100% solvable', () => {
  const levels = [1, 5, 10, 20, 21, 40, 41, 60, 61, 80, 81, 99, 100];
  for (const lv of levels) {
    const snap = generateSnakeLevel(lv);
    const occ = buildOccupancyFromSnakes(snap.rows, snap.cols, snap.snakes);
    let rem = [...snap.snakes];
    let guard = 0;
    while (rem.length > 0 && guard < 400) {
      guard++;
      const clear = rem.find((s) => isSnakePathClear(occ, s));
      assert.ok(clear, `Level ${lv} stalled with ${rem.length} snakes left`);
      for (const cell of clear.cells) occ[cell.r][cell.c] = 0;
      rem = rem.filter((s) => s.id !== clear.id);
    }
    assert.equal(rem.length, 0, `Level ${lv} failed to solve`);
  }
});
