import {
  classifyDifficulty,
  DifficultyScaleMode,
  DifficultyTier,
  evaluateMazeDifficulty,
  validateMazeIntegrity,
} from './difficulty';
import {GameMode, GameplaySessionMeta} from './modes';
import {
  ALL_SHAPE_IDS,
  buildShapeMask,
  isMaskConnected,
  SHAPE_BLUEPRINTS,
  ShapeId,
} from './shapeLibrary';
import {countMaskCells} from './shapes';
import {
  assignVividColors,
  buildFallbackPuzzle,
  buildOccupancyFromSnakes,
  createRng,
  GenerationTuning,
  getClearableSnakes,
  runSingleGenerationAttempt,
  verifyMazeSolvable,
} from './snakeGenerator';
import {MazeSnapshot, SnakeData} from './snakeTypes';

export interface RuntimeDifficultyProfile {
  tier: DifficultyTier;
  label: string;
  description: string;
  scoreMin: number;
  scoreMax: number;
  targetScore: number;
  targetClearableRatio: number;
  minTailExtra: number;
  maxTailExtra: number;
  chainWeightScale: number;
  turnBonusScale: number;
  blockerExponent: number;
  rayCrossScale: number;
  inwardRayWeight: number;
  baseBoardSize: number;
}

export const DIFFICULTY_PROFILES: Readonly<
  Record<DifficultyTier, RuntimeDifficultyProfile>
> = {
  Easy: {
    tier: 'Easy',
    label: 'Easy',
    description: 'Open exits, short paths, gentle visual flow',
    scoreMin: 6,
    scoreMax: 29.9,
    targetScore: 21,
    targetClearableRatio: 0.42,
    minTailExtra: 2,
    maxTailExtra: 5,
    chainWeightScale: 0.4,
    turnBonusScale: 0.62,
    blockerExponent: 0.72,
    rayCrossScale: 1.0,
    inwardRayWeight: 0,
    baseBoardSize: 8,
  },
  Medium: {
    tier: 'Medium',
    label: 'Medium',
    description: 'Balanced turns and moderate blocking chains',
    scoreMin: 30,
    scoreMax: 43.9,
    targetScore: 37,
    targetClearableRatio: 0.27,
    minTailExtra: 2,
    maxTailExtra: 8,
    chainWeightScale: 1.02,
    turnBonusScale: 1.02,
    blockerExponent: 1.22,
    rayCrossScale: 1.0,
    inwardRayWeight: 0,
    baseBoardSize: 11,
  },
  Hard: {
    tier: 'Hard',
    label: 'Hard',
    description: 'Tighter openings with layered exit dependencies',
    scoreMin: 44,
    scoreMax: 56.9,
    targetScore: 51,
    targetClearableRatio: 0.19,
    minTailExtra: 3,
    maxTailExtra: 9,
    chainWeightScale: 1.75,
    turnBonusScale: 1.32,
    blockerExponent: 1.72,
    rayCrossScale: 1.35,
    inwardRayWeight: 0.18,
    baseBoardSize: 14,
  },
  Expert: {
    tier: 'Expert',
    label: 'Expert',
    description: 'Deep dependency chains across richer boards',
    scoreMin: 57,
    scoreMax: 69.9,
    targetScore: 63.5,
    targetClearableRatio: 0.15,
    minTailExtra: 4,
    maxTailExtra: 11,
    chainWeightScale: 2.55,
    turnBonusScale: 1.68,
    blockerExponent: 2.25,
    rayCrossScale: 1.85,
    inwardRayWeight: 0.34,
    baseBoardSize: 17,
  },
  Master: {
    tier: 'Master',
    label: 'Master',
    description: 'Dense interlocking paths for seasoned solvers',
    scoreMin: 70,
    scoreMax: 98,
    targetScore: 76,
    targetClearableRatio: 0.11,
    minTailExtra: 4,
    maxTailExtra: 11,
    chainWeightScale: 3.8,
    turnBonusScale: 2.15,
    blockerExponent: 3.15,
    rayCrossScale: 2.4,
    inwardRayWeight: 0.55,
    baseBoardSize: 20,
  },
};

export const FREEPLAY_GRID_SIZES: Readonly<Record<DifficultyTier, number>> = {
  Easy: 10,
  Medium: 15,
  Hard: 20,
  Expert: 25,
  Master: 30,
};

export const FREEPLAY_DIFFICULTY_PROFILES: Readonly<
  Record<DifficultyTier, RuntimeDifficultyProfile>
> = {
  Easy: {
    tier: 'Easy',
    label: 'Easy',
    description: '10×10 grid · Open exits, short paths, gentle flow',
    scoreMin: 6,
    scoreMax: 29.9,
    targetScore: 22,
    targetClearableRatio: 0.42,
    minTailExtra: 2,
    maxTailExtra: 5,
    chainWeightScale: 0.42,
    turnBonusScale: 0.68,
    blockerExponent: 0.72,
    rayCrossScale: 1.0,
    inwardRayWeight: 0,
    baseBoardSize: 10,
  },
  Medium: {
    tier: 'Medium',
    label: 'Medium',
    description: '15×15 grid · Balanced turns and moderate chains',
    scoreMin: 30,
    scoreMax: 43.9,
    targetScore: 37,
    targetClearableRatio: 0.27,
    minTailExtra: 3,
    maxTailExtra: 7,
    chainWeightScale: 1.12,
    turnBonusScale: 1.08,
    blockerExponent: 1.25,
    rayCrossScale: 1.1,
    inwardRayWeight: 0.08,
    baseBoardSize: 15,
  },
  Hard: {
    tier: 'Hard',
    label: 'Hard',
    description: '20×20 grid · Tighter exits and layered chains',
    scoreMin: 44,
    scoreMax: 56.9,
    targetScore: 50.5,
    targetClearableRatio: 0.20,
    minTailExtra: 3,
    maxTailExtra: 9,
    chainWeightScale: 1.85,
    turnBonusScale: 1.38,
    blockerExponent: 1.75,
    rayCrossScale: 1.35,
    inwardRayWeight: 0.2,
    baseBoardSize: 20,
  },
  Expert: {
    tier: 'Expert',
    label: 'Expert',
    description: '25×25 grid · Deep chains across spacious boards',
    scoreMin: 57,
    scoreMax: 69.9,
    targetScore: 63.5,
    targetClearableRatio: 0.14,
    minTailExtra: 4,
    maxTailExtra: 11,
    chainWeightScale: 2.85,
    turnBonusScale: 1.75,
    blockerExponent: 2.35,
    rayCrossScale: 1.85,
    inwardRayWeight: 0.36,
    baseBoardSize: 25,
  },
  Master: {
    tier: 'Master',
    label: 'Master',
    description: '30×30 grid · Dense interlocking masterwork mazes',
    scoreMin: 70,
    scoreMax: 98,
    targetScore: 78,
    targetClearableRatio: 0.10,
    minTailExtra: 5,
    maxTailExtra: 13,
    chainWeightScale: 4.1,
    turnBonusScale: 2.25,
    blockerExponent: 3.25,
    rayCrossScale: 2.45,
    inwardRayWeight: 0.56,
    baseBoardSize: 30,
  },
};

const TARGET_ACTIVE_CELLS_BY_TIER: Readonly<Record<DifficultyTier, number>> = {
  Easy: 60,
  Medium: 102,
  Hard: 168,
  Expert: 248,
  Master: 340,
};

/** 15 verified iconic silhouettes exposed in Free Play (forming a balanced 16-card grid with Random). */
export const FREEPLAY_SHAPE_IDS: ReadonlyArray<ShapeId> = [
  'square',
  'rectangle',
  'circle',
  'triangle',
  'diamond',
  'heart',
  'star',
  'crown',
  'shield',
  'butterfly',
  'flower',
  'rocket',
  'moon',
  'fish',
  'knight',
];

/** Readable, comfortable silhouettes preferred by Zen Mode (excludes high-congestion cutouts). */
export const ZEN_SHAPE_IDS: ReadonlyArray<ShapeId> = [
  'square',
  'rectangle',
  'circle',
  'triangle',
  'diamond',
  'heart',
  'hexagon',
  'octagon',
  'leaf',
  'cloud',
  'moon',
  'flower',
];

/** Clean, distinct silhouettes suited for balanced Medium/Hard Daily Puzzles. */
export const DAILY_SHAPE_IDS: ReadonlyArray<ShapeId> = [
  'heart',
  'diamond',
  'star',
  'crown',
  'shield',
  'butterfly',
  'flower',
  'rocket',
  'moon',
  'fish',
  'knight',
  'hexagon',
  'octagon',
  'trophy',
  'tree',
  'bell',
];

export function hashStringSeed(input: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h === 0 ? 1 : h;
}

export function createFreshRuntimeSeed(counterHint = 0): number {
  const now = Date.now() >>> 0;
  const mix = (now ^ Math.imul(counterHint + 1, 2654435761)) >>> 0;
  return mix === 0 ? 1 : mix;
}

const MAX_DIMS_CACHE_ENTRIES = 160;
const MAX_MASK_CACHE_ENTRIES = 128;

const dimsMemoCache = new Map<string, {rows: number; cols: number; exact: boolean}>();
const runtimeMaskCache = new Map<string, boolean[][]>();

function setBoundedMap<K, V>(map: Map<K, V>, key: K, value: V, maxEntries: number): void {
  if (map.has(key)) {
    map.delete(key);
  } else if (map.size >= maxEntries) {
    const oldestKey = map.keys().next().value;
    if (oldestKey !== undefined) {
      map.delete(oldestKey);
    }
  }
  map.set(key, value);
}

export function getRuntimeCacheSizes(): {dims: number; masks: number} {
  return {dims: dimsMemoCache.size, masks: runtimeMaskCache.size};
}

/**
 * Automatically selects compatible, mobile-readable dimensions based on
 * silhouette geometry and requested difficulty (never arbitrary user sliders).
 * Scales board dimensions so sparser silhouettes (like Star, Diamond, Rocket)
 * still achieve the intended cell budget without exceeding mobile readability bounds.
 */
export function resolveBoardDimensions(
  shapeId: ShapeId,
  difficulty: DifficultyTier,
  mode: Exclude<GameMode, 'campaign'> = 'freeplay',
): {rows: number; cols: number; exact: boolean} {
  const cacheKey = `${mode}:${shapeId}:${difficulty}`;
  const cached = dimsMemoCache.get(cacheKey);
  if (cached) return cached;

  if (mode === 'freeplay') {
    const targetSide = FREEPLAY_GRID_SIZES[difficulty];

    if (shapeId === 'square') {
      const res = {rows: targetSide, cols: targetSide, exact: false};
      setBoundedMap(dimsMemoCache, cacheKey, res, MAX_DIMS_CACHE_ENTRIES);
      return res;
    }

    if (shapeId === 'rectangle') {
      const rows = Math.max(7, Math.round(targetSide * 0.72));
      const res = {rows, cols: targetSide, exact: false};
      setBoundedMap(dimsMemoCache, cacheKey, res, MAX_DIMS_CACHE_ENTRIES);
      return res;
    }

    const candidateMask = getCachedShapeMask(shapeId, targetSide, targetSide, false);
    if (isMaskConnected(candidateMask) && countMaskCells(candidateMask) >= 24) {
      const res = {rows: targetSide, cols: targetSide, exact: false};
      setBoundedMap(dimsMemoCache, cacheKey, res, MAX_DIMS_CACHE_ENTRIES);
      return res;
    }

    // Fallback scan around targetSide for exotic custom shapes outside the 15 Free Play silhouettes
    let chosenSize = targetSide;
    for (let offset = 1; offset <= 6; offset++) {
      for (const s of [targetSide + offset, targetSide - offset]) {
        if (s < 8 || s > 30) continue;
        const m = getCachedShapeMask(shapeId, s, s, false);
        if (isMaskConnected(m) && countMaskCells(m) >= 24) {
          chosenSize = s;
          offset = 99;
          break;
        }
      }
    }
    const res = {rows: chosenSize, cols: chosenSize, exact: false};
    setBoundedMap(dimsMemoCache, cacheKey, res, MAX_DIMS_CACHE_ENTRIES);
    return res;
  }

  // Daily & Zen Modes preserve exact <= 20x20 silhouette scaling
  const profile = DIFFICULTY_PROFILES[difficulty];
  const base = profile.baseBoardSize;
  const targetCells = TARGET_ACTIVE_CELLS_BY_TIER[difficulty];

  if (shapeId === 'square') {
    const side = Math.min(20, Math.max(6, base));
    const res = {rows: side, cols: side, exact: false};
    setBoundedMap(dimsMemoCache, cacheKey, res, MAX_DIMS_CACHE_ENTRIES);
    return res;
  }
  if (shapeId === 'rectangle') {
    const rows = Math.max(6, Math.min(16, base - 3));
    const cols = Math.min(20, base + 1);
    const res = {rows, cols, exact: false};
    setBoundedMap(dimsMemoCache, cacheKey, res, MAX_DIMS_CACHE_ENTRIES);
    return res;
  }

  const minSize = shapeId === 'knight' ? 12 : shapeId === 'star' || shapeId === 'crown' ? 11 : 8;
  const maxSize = 20;

  let chosenSize = Math.max(minSize, Math.min(maxSize, base));
  let bestDiff = Infinity;

  for (let s = Math.max(minSize, base - 2); s <= maxSize; s++) {
    const exact =
      (shapeId === 'knight' && s === 15) ||
      ((shapeId === 'star' || shapeId === 'crown') && s === 14) ||
      ((shapeId === 'heart' || shapeId === 'diamond') && s === 12);
    const mask = getCachedShapeMask(shapeId, s, s, exact);
    if (!isMaskConnected(mask)) continue;
    const cells = countMaskCells(mask);
    if (cells < 24) continue;
    const diff = Math.abs(cells - targetCells);
    if (diff < bestDiff) {
      bestDiff = diff;
      chosenSize = s;
    }
    if (cells >= targetCells && s >= Math.min(base, maxSize)) {
      chosenSize = s;
      break;
    }
  }

  const exact =
    (shapeId === 'knight' && chosenSize === 15) ||
    ((shapeId === 'star' || shapeId === 'crown') && chosenSize === 14) ||
    ((shapeId === 'heart' || shapeId === 'diamond') && chosenSize === 12);

  const res = {rows: chosenSize, cols: chosenSize, exact};
  setBoundedMap(dimsMemoCache, cacheKey, res, MAX_DIMS_CACHE_ENTRIES);
  return res;
}

export function getCachedShapeMask(
  shapeId: ShapeId,
  rows: number,
  cols: number,
  exact = false,
): boolean[][] {
  const key = `${shapeId}:${rows}x${cols}:${exact ? 1 : 0}`;
  const existing = runtimeMaskCache.get(key);
  if (existing) return existing;
  const built = buildShapeMask(shapeId, rows, cols, exact);
  setBoundedMap(runtimeMaskCache, key, built, MAX_MASK_CACHE_ENTRIES);
  return built;
}

export function resolveSupportedShapeId(
  choice: ShapeId | 'random',
  seed: number,
  pool: ReadonlyArray<ShapeId> = FREEPLAY_SHAPE_IDS,
): ShapeId {
  if (choice !== 'random' && SHAPE_BLUEPRINTS[choice]) {
    return choice;
  }
  const safePool = pool.length > 0 ? pool : ALL_SHAPE_IDS;
  const idx = Math.abs(seed >>> 0) % safePool.length;
  return safePool[idx];
}

export interface RuntimeGenerationRequest {
  mode: Exclude<GameMode, 'campaign'>;
  seed: number;
  shapeChoice?: ShapeId | 'random';
  difficulty?: DifficultyTier;
  dailyDateKey?: string | null;
  dailyGeneratorVersion?: number | null;
  maxAttempts?: number;
  /** Test/fault-injection hook for verifying fallback recovery paths deterministically. */
  forceFallback?: boolean;
}

export interface RuntimePuzzleResult {
  snapshot: MazeSnapshot;
  sessionMeta: GameplaySessionMeta;
  validGeometry: boolean;
  solvable: boolean;
  matchedTargetDifficulty: boolean;
  fallbackUsed: boolean;
  fallbackNotice: string | null;
  attemptsRun: number;
  durationMs: number;
}

function resolveModeDifficulty(request: RuntimeGenerationRequest): DifficultyTier {
  if (request.difficulty) return request.difficulty;
  if (request.mode === 'zen') {
    return (request.seed >>> 0) % 2 === 0 ? 'Easy' : 'Medium';
  }
  if (request.mode === 'daily') {
    return (request.seed >>> 0) % 2 === 0 ? 'Medium' : 'Hard';
  }
  return 'Medium';
}

function resolveModeShapePool(mode: Exclude<GameMode, 'campaign'>): ReadonlyArray<ShapeId> {
  if (mode === 'zen') return ZEN_SHAPE_IDS;
  if (mode === 'daily') return DAILY_SHAPE_IDS;
  return FREEPLAY_SHAPE_IDS;
}

function buildVerifiedFallbackResult(params: {
  mode: Exclude<GameMode, 'campaign'>;
  seed: number;
  requestedShapeId: ShapeId;
  requestedDifficulty: DifficultyTier;
  dailyDateKey: string | null;
  dailyGeneratorVersion: number | null;
  startPerf: number;
  attemptsRun: number;
  reason: string;
}): RuntimePuzzleResult {
  const scaleMode: DifficultyScaleMode =
    params.mode === 'freeplay' ? 'freeplay_expanded' : 'standard';
  let chosenShape = params.requestedShapeId;
  let dims = resolveBoardDimensions(chosenShape, params.requestedDifficulty, params.mode);
  let mask = getCachedShapeMask(chosenShape, dims.rows, dims.cols, dims.exact);

  if (!isMaskConnected(mask) || countMaskCells(mask) < 16) {
    chosenShape = 'square';
    dims = resolveBoardDimensions('square', params.requestedDifficulty, params.mode);
    mask = getCachedShapeMask('square', dims.rows, dims.cols, dims.exact);
  }

  let fallbackSnakes = buildFallbackPuzzle(mask, dims.rows, dims.cols);
  if (fallbackSnakes.length === 0 || !verifyMazeSolvable(dims.rows, dims.cols, fallbackSnakes)) {
    chosenShape = 'square';
    dims = {rows: 8, cols: 8, exact: false};
    mask = getCachedShapeMask('square', dims.rows, dims.cols, false);
    fallbackSnakes = buildFallbackPuzzle(mask, dims.rows, dims.cols);
  }

  const colored = assignVividColors(dims.rows, dims.cols, fallbackSnakes);
  const validation = validateMazeIntegrity(dims.rows, dims.cols, mask, colored, {
    scaleMode,
  });
  const metrics = validation.metrics;
  const occ = buildOccupancyFromSnakes(dims.rows, dims.cols, colored);
  const initiallyClearable = getClearableSnakes(occ, colored).length;
  const shapeName = SHAPE_BLUEPRINTS[chosenShape].name;
  const actualDifficulty = classifyDifficulty(metrics.difficultyScore);

  const fallbackNotice =
    chosenShape !== params.requestedShapeId
      ? `Adjusted shape to ${shapeName} for reliable play.`
      : params.reason;

  const snapshot: MazeSnapshot = {
    level: 0,
    name: shapeName,
    rows: dims.rows,
    cols: dims.cols,
    mask,
    snakes: colored,
    totalSnakes: colored.length,
    fillRatio: metrics.fillDensity,
    activeCells: metrics.activeCells,
    initiallyClearable,
    hintText: null,
    seed: params.seed,
    difficultyScore: metrics.difficultyScore,
    difficultyTier: actualDifficulty,
    dependencyDepth: metrics.dependencyDepth,
  };

  const sessionMeta: GameplaySessionMeta = {
    mode: params.mode,
    campaignLevel: null,
    seed: params.seed,
    shapeId: chosenShape,
    shapeName,
    difficulty: actualDifficulty,
    requestedDifficulty: params.requestedDifficulty,
    dailyDateKey: params.dailyDateKey,
    dailyGeneratorVersion: params.dailyGeneratorVersion,
    fallbackUsed: true,
    fallbackNotice,
  };

  return {
    snapshot,
    sessionMeta,
    validGeometry: validation.valid,
    solvable: metrics.solvable,
    matchedTargetDifficulty: actualDifficulty === params.requestedDifficulty,
    fallbackUsed: true,
    fallbackNotice,
    attemptsRun: params.attemptsRun,
    durationMs: performance.now() - params.startPerf,
  };
}

export function generateRuntimePuzzle(
  request: RuntimeGenerationRequest,
): RuntimePuzzleResult {
  const startPerf = performance.now();
  const safeSeed = (request.seed >>> 0) || 1;
  const requestedDifficulty = resolveModeDifficulty(request);
  const pool = resolveModeShapePool(request.mode);
  const shapeId = resolveSupportedShapeId(
    request.shapeChoice ?? 'random',
    safeSeed,
    pool,
  );
  const dailyDateKey = request.dailyDateKey ?? null;
  const dailyGeneratorVersion = request.dailyGeneratorVersion ?? null;

  if (request.forceFallback) {
    return buildVerifiedFallbackResult({
      mode: request.mode,
      seed: safeSeed,
      requestedShapeId: shapeId,
      requestedDifficulty,
      dailyDateKey,
      dailyGeneratorVersion,
      startPerf,
      attemptsRun: 0,
      reason: 'Using verified fallback puzzle layout.',
    });
  }

  const scaleMode: DifficultyScaleMode =
    request.mode === 'freeplay' ? 'freeplay_expanded' : 'standard';
  let dims = resolveBoardDimensions(shapeId, requestedDifficulty, request.mode);
  let mask = getCachedShapeMask(shapeId, dims.rows, dims.cols, dims.exact);
  let activeCells = countMaskCells(mask);

  if (!isMaskConnected(mask) || activeCells < 16) {
    dims = resolveBoardDimensions(shapeId, 'Medium', request.mode);
    mask = getCachedShapeMask(shapeId, dims.rows, dims.cols, dims.exact);
    activeCells = countMaskCells(mask);
  }

  if (!isMaskConnected(mask) || activeCells < 16) {
    return buildVerifiedFallbackResult({
      mode: request.mode,
      seed: safeSeed,
      requestedShapeId: shapeId,
      requestedDifficulty,
      dailyDateKey,
      dailyGeneratorVersion,
      startPerf,
      attemptsRun: 0,
      reason: 'Adjusted layout for clean mobile play.',
    });
  }

  const profile =
    request.mode === 'freeplay'
      ? FREEPLAY_DIFFICULTY_PROFILES[requestedDifficulty]
      : DIFFICULTY_PROFILES[requestedDifficulty];
  const tuning: GenerationTuning = {
    chainWeightScale: profile.chainWeightScale,
    turnBonusScale: profile.turnBonusScale,
    blockerExponent: profile.blockerExponent,
    rayCrossScale: profile.rayCrossScale,
    inwardRayWeight: profile.inwardRayWeight,
  };

  const defaultMaxAttempts =
    request.mode === 'zen'
      ? 5
      : request.mode === 'freeplay' && dims.cols >= 25
        ? 6
        : requestedDifficulty === 'Master' || requestedDifficulty === 'Expert'
          ? 12
          : 10;
  const maxAttempts = Math.max(
    1,
    Math.min(14, request.maxAttempts ?? defaultMaxAttempts),
  );

  let bestCandidate: {
    snakes: SnakeData[];
    fillRatio: number;
    initiallyClearable: number;
    score: number;
    tier: DifficultyTier;
    depDepth: number;
    fitError: number;
    inBand: boolean;
  } | null = null;

  let attemptsRun = 0;

  for (let a = 0; a < maxAttempts; a++) {
    attemptsRun++;
    const rng = createRng((safeSeed + Math.imul(a + 1, 104729)) >>> 0);
    const res = runSingleGenerationAttempt(
      mask,
      dims.rows,
      dims.cols,
      activeCells,
      profile.minTailExtra,
      profile.maxTailExtra,
      rng,
      tuning,
    );

    if (res.snakes.length < 3) continue;
    if (!verifyMazeSolvable(dims.rows, dims.cols, res.snakes)) continue;

    const metrics = evaluateMazeDifficulty(dims.rows, dims.cols, mask, res.snakes, {
      scaleMode,
    });
    if (metrics.initiallyClearable < 1 || !metrics.solvable) continue;

    const inBand =
      metrics.difficultyScore >= profile.scoreMin &&
      metrics.difficultyScore <= profile.scoreMax;
    const bandPenalty = inBand
      ? 0
      : metrics.difficultyScore < profile.scoreMin
        ? (profile.scoreMin - metrics.difficultyScore) * 1.4
        : (metrics.difficultyScore - profile.scoreMax) * 1.4;

    const clearErr =
      Math.abs(metrics.initiallyClearableRatio - profile.targetClearableRatio) * 85;
    const scoreErr = Math.abs(metrics.difficultyScore - profile.targetScore);
    const densityPenalty =
      metrics.fillDensity < 0.68 ? (0.68 - metrics.fillDensity) * 110 : 0;

    // Zen mode strictly favors calmer, readable paths without extreme length or deadlock density
    const zenCongestionPenalty =
      request.mode === 'zen' && metrics.difficultyTier !== 'Easy' && metrics.difficultyTier !== 'Medium'
        ? 40
        : 0;

    const fitError =
      bandPenalty + scoreErr + clearErr * 0.75 + densityPenalty + zenCongestionPenalty;

    if (!bestCandidate || fitError < bestCandidate.fitError) {
      bestCandidate = {
        snakes: res.snakes,
        fillRatio: res.fillRatio,
        initiallyClearable: res.initiallyClearable,
        score: metrics.difficultyScore,
        tier: metrics.difficultyTier,
        depDepth: metrics.dependencyDepth,
        fitError,
        inBand,
      };
    }

    if (inBand && fitError < 8.5 && (a >= 1 || dims.cols >= 25)) {
      break;
    }
  }

  if (!bestCandidate) {
    return buildVerifiedFallbackResult({
      mode: request.mode,
      seed: safeSeed,
      requestedShapeId: shapeId,
      requestedDifficulty,
      dailyDateKey,
      dailyGeneratorVersion,
      startPerf,
      attemptsRun,
      reason: 'Used verified fallback layout within generation budget.',
    });
  }

  const colored = assignVividColors(dims.rows, dims.cols, bestCandidate.snakes);
  const validation = validateMazeIntegrity(dims.rows, dims.cols, mask, colored, {
    scaleMode,
  });

  if (!validation.valid) {
    return buildVerifiedFallbackResult({
      mode: request.mode,
      seed: safeSeed,
      requestedShapeId: shapeId,
      requestedDifficulty,
      dailyDateKey,
      dailyGeneratorVersion,
      startPerf,
      attemptsRun,
      reason: 'Replaced invalid candidate with verified fallback layout.',
    });
  }

  const shapeName = SHAPE_BLUEPRINTS[shapeId].name;
  const actualDifficulty = validation.metrics.difficultyTier;
  const matched =
    actualDifficulty === requestedDifficulty || bestCandidate.inBand;

  const snapshot: MazeSnapshot = {
    level: 0,
    name: shapeName,
    rows: dims.rows,
    cols: dims.cols,
    mask,
    snakes: colored,
    totalSnakes: colored.length,
    fillRatio: bestCandidate.fillRatio,
    activeCells,
    initiallyClearable: validation.metrics.initiallyClearable,
    hintText: null,
    seed: safeSeed,
    difficultyScore: validation.metrics.difficultyScore,
    difficultyTier: actualDifficulty,
    dependencyDepth: validation.metrics.dependencyDepth,
  };

  const sessionMeta: GameplaySessionMeta = {
    mode: request.mode,
    campaignLevel: null,
    seed: safeSeed,
    shapeId,
    shapeName,
    difficulty: actualDifficulty,
    requestedDifficulty,
    dailyDateKey,
    dailyGeneratorVersion,
    fallbackUsed: false,
    fallbackNotice: null,
  };

  return {
    snapshot,
    sessionMeta,
    validGeometry: true,
    solvable: true,
    matchedTargetDifficulty: matched,
    fallbackUsed: false,
    fallbackNotice: null,
    attemptsRun,
    durationMs: performance.now() - startPerf,
  };
}

/**
 * Responsive async wrapper yielding once to the browser event loop so loading
 * indicators can paint smoothly and abandoned requests cancel cleanly.
 */
export async function generateRuntimePuzzleAsync(
  request: RuntimeGenerationRequest,
  signal?: AbortSignal,
): Promise<RuntimePuzzleResult | null> {
  if (signal?.aborted) return null;
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 0);
  });
  if (signal?.aborted) return null;
  return generateRuntimePuzzle(request);
}
