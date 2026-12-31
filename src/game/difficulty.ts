import {ORTHO_DIRS, SnakeData} from './snakeTypes';

export type DifficultyTier = 'Easy' | 'Medium' | 'Hard' | 'Expert' | 'Master';

export type DifficultyScaleMode = 'standard' | 'freeplay_expanded';

export interface EvaluateDifficultyOptions {
  scaleMode?: DifficultyScaleMode;
}

export interface DifficultyMetrics {
  activeCells: number;
  filledCells: number;
  snakeCount: number;
  avgSnakeLength: number;
  maxSnakeLength: number;
  directionChanges: number;
  avgDirectionChanges: number;
  fillDensity: number;
  initiallyClearable: number;
  initiallyClearableRatio: number;
  dependencyDepth: number;
  avgBranchingFactor: number;
  blockedExitCount: number;
  visualComplexity: number;
  estimatedMistakeChoices: number;
  difficultyScore: number;
  difficultyTier: DifficultyTier;
  solvable: boolean;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  colorCollisions: number;
  metrics: DifficultyMetrics;
}

/**
 * Normalizes difficulty score thresholds (0..100).
 *   Easy   : < 30
 *   Medium : 30 .. 43.9
 *   Hard   : 44 .. 56.9
 *   Expert : 57 .. 69.9
 *   Master : >= 70
 */
export function classifyDifficulty(score: number): DifficultyTier {
  if (score < 30) return 'Easy';
  if (score < 44) return 'Medium';
  if (score < 57) return 'Hard';
  if (score < 70) return 'Expert';
  return 'Master';
}

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

function countSnakeTurns(snake: SnakeData): number {
  let turns = 0;
  for (let i = 2; i < snake.cells.length; i++) {
    const dr1 = snake.cells[i - 1].r - snake.cells[i - 2].r;
    const dc1 = snake.cells[i - 1].c - snake.cells[i - 2].c;
    const dr2 = snake.cells[i].r - snake.cells[i - 1].r;
    const dc2 = snake.cells[i].c - snake.cells[i - 1].c;
    if (dr1 !== dr2 || dc1 !== dc2) turns++;
  }
  return turns;
}

function isFlatRayClear(
  occ: Int32Array,
  rows: number,
  cols: number,
  snake: SnakeData,
): boolean {
  const head = snake.cells[snake.cells.length - 1];
  let r = head.r + snake.dr;
  let c = head.c + snake.dc;
  while (r >= 0 && r < rows && c >= 0 && c < cols) {
    const val = occ[r * cols + c];
    if (val !== 0 && val !== snake.id) return false;
    r += snake.dr;
    c += snake.dc;
  }
  return true;
}

function makeFlatOcc(rows: number, cols: number, snakes: SnakeData[]): Int32Array {
  const occ = new Int32Array(rows * cols);
  for (let i = 0; i < snakes.length; i++) {
    const s = snakes[i];
    const cells = s.cells;
    for (let j = 0; j < cells.length; j++) {
      const c = cells[j];
      if (c.r >= 0 && c.r < rows && c.c >= 0 && c.c < cols) {
        occ[c.r * cols + c.c] = s.id;
      }
    }
  }
  return occ;
}

function makeOcc(rows: number, cols: number, snakes: SnakeData[]): number[][] {
  const occ = Array.from({length: rows}, () =>
    Array.from({length: cols}, () => 0),
  );
  for (const s of snakes) {
    for (const c of s.cells) {
      if (c.r >= 0 && c.r < rows && c.c >= 0 && c.c < cols) {
        occ[c.r][c.c] = s.id;
      }
    }
  }
  return occ;
}

/**
 * Evaluates all 12 Phase 03 difficulty metrics using wave-peel forward solving
 * so dependency depth and branching factor reflect true structural complexity.
 */
export function evaluateMazeDifficulty(
  rows: number,
  cols: number,
  mask: boolean[][],
  snakes: SnakeData[],
  options?: EvaluateDifficultyOptions,
): DifficultyMetrics {
  let activeCells = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (mask[r]?.[c]) activeCells++;
    }
  }

  const snakeCount = snakes.length;
  if (snakeCount === 0) {
    return {
      activeCells,
      filledCells: 0,
      snakeCount: 0,
      avgSnakeLength: 0,
      maxSnakeLength: 0,
      directionChanges: 0,
      avgDirectionChanges: 0,
      fillDensity: 0,
      initiallyClearable: 0,
      initiallyClearableRatio: 0,
      dependencyDepth: 0,
      avgBranchingFactor: 0,
      blockedExitCount: 0,
      visualComplexity: 0,
      estimatedMistakeChoices: 0,
      difficultyScore: 0,
      difficultyTier: 'Easy',
      solvable: false,
    };
  }

  let filledCells = 0;
  let maxSnakeLength = 0;
  let directionChanges = 0;
  for (let i = 0; i < snakeCount; i++) {
    const s = snakes[i];
    filledCells += s.cells.length;
    if (s.cells.length > maxSnakeLength) maxSnakeLength = s.cells.length;
    directionChanges += countSnakeTurns(s);
  }

  const avgSnakeLength = filledCells / snakeCount;
  const avgDirectionChanges = directionChanges / snakeCount;
  const fillDensity = activeCells > 0 ? filledCells / activeCells : 0;

  // Wave-peel forward solve to compute opening ratio, dependency depth, and branching factor
  const occ = makeFlatOcc(rows, cols, snakes);
  const remaining = snakes.slice();
  let remainingCount = snakeCount;

  let wave = 0;
  let initiallyClearable = 0;
  let branchingSum = 0;
  let mistakeProxySum = 0;

  // Estimate plausible wrong taps on opening board (blocked snakes pointing toward nearby obstacles)
  for (let i = 0; i < snakeCount; i++) {
    const s = snakes[i];
    const head = s.cells[s.cells.length - 1];
    let dist = 1;
    let r = head.r + s.dr;
    let c = head.c + s.dc;
    let blocked = false;
    while (r >= 0 && r < rows && c >= 0 && c < cols) {
      const val = occ[r * cols + c];
      if (val !== 0 && val !== s.id) {
        blocked = true;
        break;
      }
      r += s.dr;
      c += s.dc;
      dist++;
    }
    if (blocked) {
      // Closer blockers look slightly more deceptively open from quick scanning
      mistakeProxySum += dist >= 2 ? 1.0 : 0.65;
    }
  }

  const clearNow: SnakeData[] = [];
  while (remainingCount > 0) {
    clearNow.length = 0;
    for (let i = 0; i < remainingCount; i++) {
      const s = remaining[i];
      if (isFlatRayClear(occ, rows, cols, s)) {
        clearNow.push(s);
      }
    }
    if (clearNow.length === 0) break;

    if (wave === 0) initiallyClearable = clearNow.length;
    branchingSum += clearNow.length;
    wave++;

    for (let i = 0; i < clearNow.length; i++) {
      const cells = clearNow[i].cells;
      for (let j = 0; j < cells.length; j++) {
        const c = cells[j];
        occ[c.r * cols + c.c] = 0;
      }
    }
    // Compact remaining by swapping out cleared entries
    let write = 0;
    for (let i = 0; i < remainingCount; i++) {
      const s = remaining[i];
      const head = s.cells[s.cells.length - 1];
      if (occ[head.r * cols + head.c] !== 0) {
        remaining[write++] = s;
      }
    }
    remainingCount = write;
  }

  const solvable = remainingCount === 0;
  const initiallyClearableRatio = initiallyClearable / snakeCount;
  const blockedExitCount = snakeCount - initiallyClearable;
  const avgBranchingFactor = wave > 0 ? branchingSum / wave : 0;
  const dependencyDepth = wave;

  const scaleMode = options?.scaleMode ?? 'standard';
  const gridArea = rows * cols;

  // Visual complexity blends active grid scale, snake count, and turn density (0..1)
  const visualComplexity =
    scaleMode === 'freeplay_expanded'
      ? clamp01(
          0.35 * clamp01((snakeCount - 6) / 68) +
            0.35 * clamp01((avgDirectionChanges - 0.5) / 5.2) +
            0.3 * clamp01((gridArea - 80) / 760),
        )
      : clamp01(
          0.35 * clamp01((snakeCount - 4) / 38) +
            0.35 * clamp01((avgDirectionChanges - 0.5) / 5.5) +
            0.3 * clamp01((activeCells - 25) / 280),
        );

  /**
   * Weighted normalized difficulty formula (0..100):
   * - Opening tightness (1 - clearRatio) : 22 pts
   * - Dependency chain depth             : 21 pts
   * - Board scale & snake volume         : 18 pts
   * - Turn & length winding complexity   : 19 pts
   * - Fill density pressure              : 8 pts
   * - Visual & mistake complexity        : 12 pts
   */
  const openingScore = clamp01((0.52 - initiallyClearableRatio) / 0.42);
  const depthScore =
    scaleMode === 'freeplay_expanded'
      ? clamp01((dependencyDepth - 2.6) / 10.5)
      : clamp01((dependencyDepth - 2.5) / 8.5);
  const sizeScore =
    scaleMode === 'freeplay_expanded'
      ? clamp01(
          0.42 * clamp01((snakeCount - 6) / 62) +
            0.58 * clamp01((gridArea - 95) / 720),
        )
      : clamp01(
          0.55 * clamp01((snakeCount - 6) / 22) +
            0.45 * clamp01((activeCells - 36) / 220),
        );
  const windingScore =
    scaleMode === 'freeplay_expanded'
      ? clamp01(
          0.5 * clamp01((avgSnakeLength - 3.1) / 5.6) +
            0.5 * clamp01((avgDirectionChanges - 0.85) / 4.4),
        )
      : clamp01(
          0.5 * clamp01((avgSnakeLength - 3.2) / 5.5) +
            0.5 * clamp01((avgDirectionChanges - 0.9) / 4.2),
        );
  const densityScore =
    scaleMode === 'freeplay_expanded'
      ? clamp01((fillDensity - 0.58) / 0.34)
      : clamp01((fillDensity - 0.68) / 0.28);
  const mistakeScore =
    scaleMode === 'freeplay_expanded'
      ? clamp01(mistakeProxySum / 44)
      : clamp01(mistakeProxySum / 24);

  const rawScore =
    100 *
    (0.22 * openingScore +
      0.21 * depthScore +
      0.18 * sizeScore +
      0.19 * windingScore +
      0.08 * densityScore +
      0.12 * (0.6 * visualComplexity + 0.4 * mistakeScore));

  const difficultyScore = Math.round(rawScore * 10) / 10;

  return {
    activeCells,
    filledCells,
    snakeCount,
    avgSnakeLength: Math.round(avgSnakeLength * 100) / 100,
    maxSnakeLength,
    directionChanges,
    avgDirectionChanges: Math.round(avgDirectionChanges * 100) / 100,
    fillDensity: Math.round(fillDensity * 1000) / 1000,
    initiallyClearable,
    initiallyClearableRatio: Math.round(initiallyClearableRatio * 1000) / 1000,
    dependencyDepth,
    avgBranchingFactor: Math.round(avgBranchingFactor * 100) / 100,
    blockedExitCount,
    visualComplexity: Math.round(visualComplexity * 1000) / 1000,
    estimatedMistakeChoices: Math.round(mistakeProxySum * 10) / 10,
    difficultyScore,
    difficultyTier: classifyDifficulty(difficultyScore),
    solvable,
  };
}

/**
 * Full structural integrity & solvability check for campaign validation and tests.
 */
export function validateMazeIntegrity(
  rows: number,
  cols: number,
  mask: boolean[][],
  snakes: SnakeData[],
  options?: EvaluateDifficultyOptions,
): ValidationResult {
  const errors: string[] = [];
  const seen = new Set<string>();
  const metrics = evaluateMazeDifficulty(rows, cols, mask, snakes, options);

  if (rows < 4 || cols < 4) errors.push(`Grid too small: ${rows}x${cols}`);
  if (snakes.length === 0) errors.push('Zero snakes generated');
  if (metrics.activeCells < 16) errors.push(`Too few active cells: ${metrics.activeCells}`);

  const snakeIds = new Set<number>();
  for (const s of snakes) {
    if (snakeIds.has(s.id)) errors.push(`Duplicate snake id ${s.id}`);
    snakeIds.add(s.id);

    if (s.cells.length < 2) {
      errors.push(`Snake ${s.id} shorter than 2 cells`);
      continue;
    }

    const ownSet = new Set<string>();
    for (let i = 0; i < s.cells.length; i++) {
      const cell = s.cells[i];
      if (cell.r < 0 || cell.r >= rows || cell.c < 0 || cell.c >= cols) {
        errors.push(`Snake ${s.id} cell out of bounds (${cell.r},${cell.c})`);
        continue;
      }
      if (!mask[cell.r]?.[cell.c]) {
        errors.push(`Snake ${s.id} cell outside silhouette mask (${cell.r},${cell.c})`);
      }
      const key = `${cell.r},${cell.c}`;
      if (seen.has(key)) {
        errors.push(`Overlapping cell at (${key}) on snake ${s.id}`);
      }
      seen.add(key);
      ownSet.add(key);

      if (i > 0) {
        const prev = s.cells[i - 1];
        const manhattan = Math.abs(cell.r - prev.r) + Math.abs(cell.c - prev.c);
        if (manhattan !== 1) {
          errors.push(`Snake ${s.id} non-orthogonal step from (${prev.r},${prev.c}) to (${cell.r},${cell.c})`);
        }
      }
    }

    const neck = s.cells[s.cells.length - 2];
    const head = s.cells[s.cells.length - 1];
    if (head.r - neck.r !== s.dr || head.c - neck.c !== s.dc) {
      errors.push(`Snake ${s.id} exit direction mismatch`);
    }
    if (Math.abs(s.dr) + Math.abs(s.dc) !== 1) {
      errors.push(`Snake ${s.id} non-unit exit vector (${s.dr},${s.dc})`);
    }

    let r = head.r + s.dr;
    let c = head.c + s.dc;
    while (r >= 0 && r < rows && c >= 0 && c < cols) {
      if (ownSet.has(`${r},${c}`)) {
        errors.push(`Snake ${s.id} self-blocks its forward exit ray`);
        break;
      }
      r += s.dr;
      c += s.dc;
    }

    if (!Number.isInteger(s.colorIndex) || s.colorIndex < 0 || s.colorIndex > 7) {
      errors.push(`Snake ${s.id} invalid colorIndex ${s.colorIndex}`);
    }
  }

  if (metrics.initiallyClearable < 1) {
    errors.push('No legal opening move available');
  }
  if (!metrics.solvable) {
    errors.push('Forward-peel solver found a deadlock');
  }

  // Count adjacent color collisions (informational; graph coloring minimizes these)
  const occ = makeOcc(rows, cols, snakes);
  const byId = new Map(snakes.map((s) => [s.id, s]));
  let colorCollisions = 0;
  for (const s of snakes) {
    for (const c of s.cells) {
      for (const d of ORTHO_DIRS) {
        const nr = c.r + d.dr;
        const nc = c.c + d.dc;
        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
        const oid = occ[nr][nc];
        if (oid > s.id) {
          const other = byId.get(oid);
          if (other && other.colorIndex === s.colorIndex) colorCollisions++;
        }
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    colorCollisions,
    metrics,
  };
}
