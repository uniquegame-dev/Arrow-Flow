import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  DEFAULT_ZOOM,
  MAX_ZOOM,
  MIN_ZOOM,
  clampCameraPan,
  computeCursorZoom,
  computeFitScale,
} from './camera';
import {CAMPAIGN_TOTAL_LEVELS, getCampaignLevelSpec} from './campaign';
import {generateDailyPuzzle} from './daily';
import {DifficultyTier, validateMazeIntegrity} from './difficulty';
import {
  FREEPLAY_GRID_SIZES,
  FREEPLAY_SHAPE_IDS,
  generateRuntimePuzzle,
  getCachedShapeMask,
  resolveBoardDimensions,
} from './runtimeGenerator';
import {isMaskConnected} from './shapeLibrary';
import {countMaskCells} from './shapes';
import {generateSnakeLevel} from './snakeGenerator';
import {APP_VERSION} from './storage';

const ROOT = path.resolve(process.cwd());

test('Phase 08.1 version parity across app, package.json, Android Gradle, and build guide', () => {
  assert.equal(APP_VERSION, '0.8.2');

  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  assert.equal(pkg.version, '0.8.2');

  const appGradle = fs.readFileSync(path.join(ROOT, 'android/app/build.gradle'), 'utf8');
  assert.match(appGradle, /versionCode\s+10/);
  assert.match(appGradle, /versionName\s+"0\.8\.2"/);

  const guide = fs.readFileSync(
    path.join(ROOT, 'docs/ANDROID_BUILD_AND_TESTING_GUIDE.md'),
    'utf8',
  );
  assert.ok(guide.includes('0.8.2'));
  assert.ok(guide.includes('`10`'));
});

test('Phase 08.1 Free Play difficulty grids expand cleanly to 10x10..30x30 across all 15 shapes', () => {
  assert.deepEqual(FREEPLAY_GRID_SIZES, {
    Easy: 10,
    Medium: 15,
    Hard: 20,
    Expert: 25,
    Master: 30,
  });

  const tiers: DifficultyTier[] = ['Easy', 'Medium', 'Hard', 'Expert', 'Master'];
  for (const tier of tiers) {
    const expectedSide: number = FREEPLAY_GRID_SIZES[tier];
    for (const shape of FREEPLAY_SHAPE_IDS) {
      const dims = resolveBoardDimensions(shape, tier, 'freeplay');
      assert.equal(dims.cols, expectedSide, `${shape}/${tier} cols mismatch`);
      if (shape === 'rectangle') {
        assert.ok(dims.rows >= 7 && dims.rows < dims.cols, `${shape}/${tier} should stay rectangular`);
      } else {
        assert.equal(dims.rows, expectedSide, `${shape}/${tier} rows mismatch`);
      }
      const mask = getCachedShapeMask(shape, dims.rows, dims.cols, dims.exact);
      assert.equal(isMaskConnected(mask), true, `${shape}/${tier} mask disconnected`);
      assert.ok(countMaskCells(mask) >= 24, `${shape}/${tier} has too few active cells`);
    }
  }
});

test('Phase 08.1 expanded Free Play generator hits 100% solvability, >= 95% difficulty match, and p95 < 200ms', () => {
  const tiers: DifficultyTier[] = ['Easy', 'Medium', 'Hard', 'Expert', 'Master'];
  let total = 0;
  let valid = 0;
  let solvable = 0;
  let exactTier = 0;
  let fallbacks = 0;
  const times: number[] = [];

  for (const tier of tiers) {
    for (const shape of FREEPLAY_SHAPE_IDS) {
      for (let s = 1; s <= 3; s++) {
        total++;
        const res = generateRuntimePuzzle({
          mode: 'freeplay',
          shapeChoice: shape,
          difficulty: tier,
          seed: s * 104729,
        });
        if (res.validGeometry) valid++;
        if (res.solvable) solvable++;
        if (res.snapshot.difficultyTier === tier) exactTier++;
        if (res.fallbackUsed) fallbacks++;
        times.push(res.durationMs);
      }
    }
  }

  times.sort((a, b) => a - b);
  const p95 = times[Math.floor(times.length * 0.95)];
  const accuracy = exactTier / total;

  assert.equal(total, 225);
  assert.equal(valid, 225);
  assert.equal(solvable, 225);
  assert.equal(fallbacks, 0);
  assert.ok(
    accuracy >= 0.95,
    `Expected >= 95% difficulty accuracy across 10x10..30x30, got ${(accuracy * 100).toFixed(1)}% (${exactTier}/${total})`,
  );
  assert.ok(p95 < 200, `Expected p95 < 200ms, got ${p95.toFixed(1)}ms`);
});

test('Phase 08.1 preserves Campaign L1-100, Daily Puzzle <= 20x20 determinism, and Zen bounds', () => {
  for (let lv = 1; lv <= CAMPAIGN_TOTAL_LEVELS; lv++) {
    const spec = getCampaignLevelSpec(lv);
    const snap = generateSnakeLevel(lv);
    const val = validateMazeIntegrity(snap.rows, snap.cols, snap.mask, snap.snakes);
    assert.equal(val.valid, true, `Campaign L${lv} invalid: ${val.errors.join('; ')}`);
    assert.equal(snap.snakes.length >= 3, true);
    assert.equal(spec.level, lv);
  }

  const daily = generateDailyPuzzle('2026-09-15');
  assert.ok(daily.snapshot.rows <= 20 && daily.snapshot.cols <= 20);
  assert.equal(daily.validGeometry, true);
  assert.equal(daily.solvable, true);

  const zen = generateRuntimePuzzle({mode: 'zen', seed: 424242});
  assert.ok(zen.snapshot.rows <= 20 && zen.snapshot.cols <= 20);
  assert.equal(zen.validGeometry, true);
  assert.equal(zen.solvable, true);
});

test('Phase 08.1 large 30x30 camera panning & cursor zoom remain bounded inside viewport', () => {
  const boardSpan = 30 * 40 + 48;
  const fitScale = computeFitScale(360, 540, boardSpan, boardSpan, 10, 10, 1.6);
  assert.ok(fitScale > 0.2 && fitScale < 0.4);

  // Zoom in at off-center cursor coordinate to MAX_ZOOM 3.0
  let cam = {zoom: DEFAULT_ZOOM, x: 0, y: 0};
  for (let i = 0; i < 20; i++) {
    cam = computeCursorZoom(cam, 0, 0, -120, MIN_ZOOM, MAX_ZOOM, 85, -110);
    cam = clampCameraPan(cam.zoom, cam.x, cam.y, 360, 540, fitScale, boardSpan, boardSpan, 0, 0);
  }
  assert.equal(cam.zoom, MAX_ZOOM);

  const maxAllowedX = (boardSpan * fitScale * MAX_ZOOM - 360) / 2 + 24;
  const maxAllowedY = (boardSpan * fitScale * MAX_ZOOM - 540) / 2 + 24;
  assert.ok(Math.abs(cam.x) <= maxAllowedX + 0.01);
  assert.ok(Math.abs(cam.y) <= maxAllowedY + 0.01);
});
