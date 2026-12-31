import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CAMPAIGN_LEVELS,
  CAMPAIGN_TOTAL_LEVELS,
  CHAPTERS,
  getCampaignMask,
  getChapterForLevel,
  getChapterLevels,
  LEVELS_PER_CHAPTER,
} from './campaign';
import {
  computeActiveBoardBounds,
  computeFittedCamera,
  computeFitScale,
} from './camera';
import {validateMazeIntegrity} from './difficulty';
import {
  completeCampaignLevel,
  createDefaultProgression,
  getCampaignProgress,
  getChapterProgress,
  isCampaignComplete,
  isChapterUnlocked,
  migrateLegacyStorage,
  normalizeProgression,
} from './progression';
import {buildShapeMask, isMaskConnected, SHAPE_BLUEPRINTS} from './shapeLibrary';
import {generateSnakeLevel} from './snakeGenerator';

function fingerprint(snakes: ReturnType<typeof generateSnakeLevel>['snakes']): string {
  return snakes
    .map(
      (s) =>
        `${s.cells.map((c) => `${c.r},${c.c}`).join('>')}:${s.dr},${s.dc}`,
    )
    .sort()
    .join('|');
}

test('campaign has exactly 100 unique levels across 5 chapters of 20', () => {
  assert.equal(CAMPAIGN_TOTAL_LEVELS, 100);
  assert.equal(LEVELS_PER_CHAPTER, 20);
  assert.equal(CAMPAIGN_LEVELS.length, 100);
  assert.equal(CHAPTERS.length, 5);

  const ids = new Set<number>();
  for (const spec of CAMPAIGN_LEVELS) {
    assert.ok(!ids.has(spec.level), `Duplicate level id ${spec.level}`);
    ids.add(spec.level);
  }
  assert.equal(ids.size, 100);

  CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.id, idx + 1);
    assert.equal(ch.startLevel, idx * 20 + 1);
    assert.equal(ch.endLevel, (idx + 1) * 20);
    const levels = getChapterLevels(ch.id);
    assert.equal(levels.length, 20);
    assert.equal(levels[0].level, ch.startLevel);
    assert.equal(levels[19].level, ch.endLevel);
    assert.equal(getChapterForLevel(ch.startLevel).id, ch.id);
    assert.equal(getChapterForLevel(ch.endLevel).id, ch.id);
  });

  // Legacy L1-L8 identity preservation
  assert.equal(CAMPAIGN_LEVELS[0].name, 'Square 6×6');
  assert.equal(CAMPAIGN_LEVELS[1].name, 'Square 8×8');
  assert.equal(CAMPAIGN_LEVELS[2].name, 'Square 10×10');
  assert.equal(CAMPAIGN_LEVELS[3].shapeId, 'heart');
  assert.equal(CAMPAIGN_LEVELS[4].shapeId, 'diamond');
  assert.equal(CAMPAIGN_LEVELS[5].shapeId, 'knight');
  assert.equal(CAMPAIGN_LEVELS[6].shapeId, 'star');
  assert.equal(CAMPAIGN_LEVELS[7].shapeId, 'crown');
  assert.equal(CAMPAIGN_LEVELS[99].shapeId, 'trophy');
  assert.equal(CAMPAIGN_LEVELS[99].name, 'Grand Trophy');
});

test('shape library has 30+ distinct 4-connected silhouettes and all 100 masks are connected', () => {
  const entries = Object.entries(SHAPE_BLUEPRINTS);
  assert.ok(entries.length >= 30, `Expected >= 30 shapes, got ${entries.length}`);

  for (const [id, bp] of entries) {
    const mask = buildShapeMask(
      id as keyof typeof SHAPE_BLUEPRINTS,
      bp.baseMask.length,
      bp.baseMask[0].length,
      true,
    );
    assert.ok(isMaskConnected(mask), `Base shape "${id}" is disconnected`);
  }

  for (const spec of CAMPAIGN_LEVELS) {
    const mask = getCampaignMask(spec.level);
    assert.equal(mask.length, spec.rows);
    assert.equal(mask[0].length, spec.cols);
    assert.ok(
      isMaskConnected(mask),
      `Level ${spec.level} (${spec.shapeId} ${spec.rows}x${spec.cols}) mask is disconnected`,
    );
  }
});

test('all 100 campaign levels are deterministic, unique, solvable, collision-free, and progress in difficulty', () => {
  const fingerprints = new Set<string>();
  const chapterScores: Record<number, number[]> = {1: [], 2: [], 3: [], 4: [], 5: []};

  for (const spec of CAMPAIGN_LEVELS) {
    const snap = generateSnakeLevel(spec.level);
    const val = validateMazeIntegrity(snap.rows, snap.cols, snap.mask, snap.snakes);

    assert.equal(
      val.valid,
      true,
      `Level ${spec.level} invalid: ${val.errors.join('; ')}`,
    );
    assert.equal(
      val.colorCollisions,
      0,
      `Level ${spec.level} has ${val.colorCollisions} adjacent color collisions`,
    );

    const fp = fingerprint(snap.snakes);
    assert.ok(!fingerprints.has(fp), `Duplicate layout detected at Level ${spec.level}`);
    fingerprints.add(fp);

    chapterScores[spec.chapterId].push(val.metrics.difficultyScore);
  }

  // Deterministic reproducibility check on representative levels
  for (const lv of [1, 8, 20, 41, 60, 80, 100]) {
    const a = generateSnakeLevel(lv);
    const b = generateSnakeLevel(lv);
    assert.equal(fingerprint(a.snakes), fingerprint(b.snakes), `Level ${lv} is not deterministic`);
  }

  // Average difficulty climbs strictly across all 5 chapters
  const avgs = [1, 2, 3, 4, 5].map((ch) => {
    const list = chapterScores[ch];
    return list.reduce((s, v) => s + v, 0) / list.length;
  });
  for (let i = 1; i < avgs.length; i++) {
    assert.ok(
      avgs[i] > avgs[i - 1],
      `Expected Chapter ${i + 1} avg (${avgs[i].toFixed(1)}) > Chapter ${i} avg (${avgs[i - 1].toFixed(1)})`,
    );
  }
});

test('progression tracks bestHearts, chapter locks, and caps cleanly at Level 100 without Level 101', () => {
  let prog = createDefaultProgression();
  assert.equal(isChapterUnlocked(1, prog), true);
  assert.equal(isChapterUnlocked(2, prog), false);

  prog = completeCampaignLevel(prog, 1, 22.5, 4, 2);
  assert.equal(prog.levelStats[1].bestHearts, 2);
  assert.equal(prog.levelStats[1].completions, 1);

  // Worse hearts replay keeps bestHearts = 2; faster time & higher hearts updates
  prog = completeCampaignLevel(prog, 1, 28, 2, 1);
  assert.equal(prog.levelStats[1].bestHearts, 2);
  assert.equal(prog.levelStats[1].bestTimeSec, 22.5);
  assert.equal(prog.levelStats[1].completions, 2);
  assert.equal(prog.completedLevels.length, 1);

  prog = completeCampaignLevel(prog, 1, 16, 6, 3);
  assert.equal(prog.levelStats[1].bestHearts, 3);
  assert.equal(prog.levelStats[1].bestTimeSec, 16);
  assert.equal(prog.currentCampaignLevel, 2);

  // Complete through Level 20 -> unlocks Chapter 2
  for (let lv = 2; lv <= 20; lv++) {
    prog = completeCampaignLevel(prog, lv, 15 + lv, 3, 2);
  }
  assert.equal(getChapterProgress(1, prog).completed, 20);
  assert.equal(getChapterProgress(1, prog).percent, 100);
  assert.equal(isChapterUnlocked(2, prog), true);
  assert.equal(isChapterUnlocked(3, prog), false);

  // Complete through Level 100 -> never produces 101
  for (let lv = 21; lv <= 100; lv++) {
    prog = completeCampaignLevel(prog, lv, 20, 4, 3);
  }
  assert.equal(isCampaignComplete(prog), true);
  assert.equal(prog.highestUnlockedLevel, 100);
  assert.equal(prog.currentCampaignLevel, 100);
  assert.equal(getCampaignProgress(prog).completed, 100);
  assert.equal(getCampaignProgress(prog).percent, 100);

  // Replaying Level 100 keeps bounds strictly at 100
  prog = completeCampaignLevel(prog, 100, 12, 5, 3);
  assert.equal(prog.highestUnlockedLevel, 100);
  assert.equal(prog.currentCampaignLevel, 100);
  assert.equal(prog.completedLevels.length, 100);
  assert.equal(prog.levelStats[100].completions, 2);
});

test('out-of-order legacy completions do not unlock all 100 levels', () => {
  const v1 = migrateLegacyStorage(
    {
      savedLevelRaw: '4',
      mutedRaw: '0',
      themeRaw: 'vivid',
      bestComboRaw: '5',
      completedRaw: JSON.stringify([1, 2, 3, 95, 101, -2]),
    },
    null,
    null,
  );
  assert.deepEqual(v1.progression.completedLevels, [1, 2, 3, 95]);
  assert.equal(v1.progression.highestUnlockedLevel, 4);
  assert.equal(v1.progression.currentCampaignLevel, 4);
  assert.equal(isChapterUnlocked(5, v1.progression), false);
  assert.equal(v1.progression.levelStats[1].bestHearts, 0);

  // Old v2 12-level save without bestHearts migrates cleanly
  const oldV2 = normalizeProgression({
    version: 2,
    currentCampaignLevel: 6,
    highestUnlockedLevel: 6,
    completedLevels: [1, 2, 3, 4, 5],
    bestComboAll: 7,
    levelStats: {
      1: {bestTimeSec: 11, bestCombo: 3, completions: 2},
    },
  });
  assert.ok(oldV2);
  assert.equal(oldV2.highestUnlockedLevel, 6);
  assert.equal(oldV2.levelStats[1].bestHearts, 0);
  assert.equal(oldV2.levelStats[1].bestTimeSec, 11);
});

test('camera fit keeps largest Chapter 4 & 5 boards fully inside mobile and desktop viewports', () => {
  const viewports = [
    {w: 320, h: 420},
    {w: 360, h: 500},
    {w: 390, h: 660},
    {w: 412, h: 720},
    {w: 768, h: 860},
    {w: 1440, h: 760},
    {w: 1920, h: 920},
  ];
  const cellSize = 44;
  const pad = 24;
  for (const lv of [80, 99, 100]) {
    const spec = CAMPAIGN_LEVELS[lv - 1];
    const mask = getCampaignMask(lv);
    const bounds = computeActiveBoardBounds(spec.rows, spec.cols, mask, cellSize, pad);
    const boardW = spec.cols * cellSize + pad * 2;
    const boardH = spec.rows * cellSize + pad * 2;
    for (const vp of viewports) {
      const fitScale = computeFitScale(vp.w, vp.h, bounds.width, bounds.height);
      const cam = computeFittedCamera(boardW, boardH, bounds, fitScale);
      const visW = bounds.width * fitScale;
      const visH = bounds.height * fitScale;
      assert.ok(
        fitScale > 0 && Number.isFinite(fitScale) && cam.zoom === 1,
        `Invalid camera fit for L${lv} on ${vp.w}x${vp.h}`,
      );
      assert.ok(
        visW <= vp.w + 0.5 && visH <= vp.h + 0.5,
        `L${lv} overflows viewport ${vp.w}x${vp.h}: ${visW.toFixed(1)}x${visH.toFixed(1)}`,
      );
    }
  }
});
