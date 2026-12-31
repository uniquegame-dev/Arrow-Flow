import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildOccupancyFromSnakes,
  createTitleSnakePreview,
  findSnakeBlockerDistance,
  generateSnakeLevel,
  getClearableSnakes,
  isSnakePathClear,
  verifyMazeSolvable,
} from './snakeGenerator';
import {
  buildExtendedTrackPath,
  buildSnakeBodyPath,
  easeInOutCubic,
} from './snakeGeometry';
import {countMaskCells, getShapeDefinition} from './shapes';
import {ORTHO_DIRS} from './snakeTypes';

test('silhouette definitions match requested level progression', () => {
  const l1 = getShapeDefinition(1);
  assert.equal(l1.rows, 6);
  assert.equal(l1.cols, 6);
  assert.equal(countMaskCells(l1.mask), 36);

  assert.equal(getShapeDefinition(2).rows, 8);
  assert.equal(getShapeDefinition(3).rows, 10);

  const heart = getShapeDefinition(4);
  assert.equal(heart.name, 'Heart');
  assert.equal(heart.rows, 12);
  assert.equal(heart.cols, 12);
  assert.equal(heart.mask[0][0], false);
  assert.equal(heart.mask[4][6], true);

  const diamond = getShapeDefinition(5);
  assert.equal(diamond.name, 'Diamond');
  assert.equal(diamond.rows, 12);
  assert.equal(diamond.mask[0][0], false);
  assert.equal(diamond.mask[5][5], true);

  const knight = getShapeDefinition(6);
  assert.equal(knight.name, 'Chess Knight');
  assert.equal(knight.rows, 15);
  assert.equal(knight.cols, 15);
  assert.equal(knight.mask[0][0], false);
  assert.equal(knight.mask[14][7], true);

  const star = getShapeDefinition(7);
  assert.equal(star.name, 'Star');
  assert.equal(star.rows, 14);

  const crown = getShapeDefinition(8);
  assert.equal(crown.name, 'Crown');
  assert.equal(crown.rows, 14);
});

test('reverse snake generator produces 100% solvable, dense, valid mazes for Levels 1-12', () => {
  for (let lv = 1; lv <= 12; lv++) {
    const snap = generateSnakeLevel(lv, lv * 4219);
    assert.ok(snap.snakes.length >= 4, `Level ${lv} should have multiple snakes`);
    assert.equal(
      verifyMazeSolvable(snap.rows, snap.cols, snap.snakes),
      true,
      `Level ${lv} (${snap.name}) must be 100% forward-peel solvable`,
    );

    const occ = buildOccupancyFromSnakes(snap.rows, snap.cols, snap.snakes);
    const clearable = getClearableSnakes(occ, snap.snakes);
    assert.ok(
      clearable.length >= 1,
      `Level ${lv} (${snap.name}) must have at least 1 immediately clearable snake`,
    );

    const seenCells = new Set<string>();
    for (const s of snap.snakes) {
      assert.ok(s.cells.length >= 2, `Snake ${s.id} must have length >= 2`);

      const neck = s.cells[s.cells.length - 2];
      const head = s.cells[s.cells.length - 1];
      assert.equal(head.r - neck.r, s.dr);
      assert.equal(head.c - neck.c, s.dc);

      for (let i = 0; i < s.cells.length; i++) {
        const cell = s.cells[i];
        assert.equal(snap.mask[cell.r][cell.c], true);
        const key = `${cell.r},${cell.c}`;
        assert.equal(seenCells.has(key), false, `Duplicate cell ${key}`);
        seenCells.add(key);

        if (i > 0) {
          const prev = s.cells[i - 1];
          const manhattan = Math.abs(cell.r - prev.r) + Math.abs(cell.c - prev.c);
          assert.equal(manhattan, 1, 'Consecutive snake cells must be orthogonal');
        }
      }

      const ownCells = new Set(s.cells.map((c) => `${c.r},${c.c}`));
      let rr = head.r + s.dr;
      let rc = head.c + s.dc;
      while (rr >= 0 && rr < snap.rows && rc >= 0 && rc < snap.cols) {
        assert.equal(
          ownCells.has(`${rr},${rc}`),
          false,
          `Snake ${s.id} self-blocks its own forward exit ray`,
        );
        rr += s.dr;
        rc += s.dc;
      }
    }

    assert.ok(
      snap.fillRatio >= 0.65,
      `Level ${lv} (${snap.name}) fill ratio too low: ${(snap.fillRatio * 100).toFixed(1)}%`,
    );
  }
});

test('title preview snake board is guaranteed solvable', () => {
  const preview = createTitleSnakePreview();
  assert.ok(preview.snakes.length >= 3);
  assert.equal(verifyMazeSolvable(preview.rows, preview.cols, preview.snakes), true);
});

test('raycasting detects clear paths and exact blocker distances', () => {
  const snakes = [
    {
      id: 1,
      cells: [{r: 1, c: 0}, {r: 1, c: 1}],
      dr: 0,
      dc: 1,
      colorIndex: 0,
    },
    {
      id: 2,
      cells: [{r: 0, c: 3}, {r: 1, c: 3}],
      dr: 1,
      dc: 0,
      colorIndex: 1,
    },
  ];
  const occ = buildOccupancyFromSnakes(4, 4, snakes);
  assert.equal(isSnakePathClear(occ, snakes[0]), false);
  assert.equal(findSnakeBlockerDistance(occ, snakes[0]), 2);
  assert.equal(isSnakePathClear(occ, snakes[1]), true);
  assert.equal(findSnakeBlockerDistance(occ, snakes[1]), null);
});

test('SVG rounded polyline path and extended track path produce valid commands', () => {
  const snake = {
    id: 1,
    cells: [
      {r: 0, c: 0},
      {r: 0, c: 1},
      {r: 1, c: 1},
      {r: 1, c: 2},
    ],
    dr: 0,
    dc: 1,
    colorIndex: 2,
  };
  const body = buildSnakeBodyPath(snake, 40, 12);
  assert.ok(body.startsWith('M '));
  assert.ok(body.includes(' Q '));
  assert.ok(body.includes(' L '));

  const ext = buildExtendedTrackPath(snake, 40, 12, 400);
  assert.ok(ext.startsWith('M '));
  assert.ok(ext.includes(' Q '));
});

test('vivid graph coloring minimizes adjacent duplicate colors', () => {
  const snap = generateSnakeLevel(6, 777);
  const occ = buildOccupancyFromSnakes(snap.rows, snap.cols, snap.snakes);
  const byId = new Map(snap.snakes.map((s) => [s.id, s]));
  let collisions = 0;

  for (const s of snap.snakes) {
    for (const c of s.cells) {
      for (const d of ORTHO_DIRS) {
        const nr = c.r + d.dr;
        const nc = c.c + d.dc;
        if (nr < 0 || nr >= snap.rows || nc < 0 || nc >= snap.cols) continue;
        const oid = occ[nr][nc];
        if (oid > s.id) {
          const other = byId.get(oid);
          if (other && other.colorIndex === s.colorIndex) collisions++;
        }
      }
    }
  }
  assert.equal(collisions, 0);
});

test('easeInOutCubic clamps and eases smoothly', () => {
  assert.equal(easeInOutCubic(-1), 0);
  assert.equal(easeInOutCubic(0), 0);
  assert.equal(easeInOutCubic(0.5), 0.5);
  assert.equal(easeInOutCubic(1), 1);
  assert.equal(easeInOutCubic(2), 1);
});
