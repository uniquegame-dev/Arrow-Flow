import {CAMPAIGN_TOTAL_LEVELS} from './campaign';
import {getUtcDateKey, isValidUtcDateKey} from './daily';
import {DifficultyTier} from './difficulty';
import {
  DailyStorageState,
  ModeStatsState,
} from './modeStorage';
import {GameMode} from './modes';
import {
  ProgressionState,
  sanitizeNonNegativeInt,
} from './progression';
import {SHAPE_BLUEPRINTS, ShapeId} from './shapeLibrary';
import {
  getBrowserStorage,
  PHASE06_STORAGE_KEYS,
  safeGet,
  safeParseJson,
  safeSet,
  StorageLike,
} from './storage';

export const MAX_TRACKED_KEYS = 300;
export const MAX_TRACKED_DAILY_DATES = 1200;
export const MAX_PROCESSED_ATTEMPT_IDS = 120;
export const MAX_BEST_TIME_ENTRIES = 400;

export interface CompletionEvent {
  attemptId: string;
  mode: GameMode;
  puzzleIdentity: string;
  campaignLevel: number | null;
  dailyDateKey: string | null;
  shapeId: ShapeId;
  shapeName: string;
  rows: number;
  cols: number;
  totalSnakes: number;
  requestedDifficulty: DifficultyTier;
  validatedDifficulty: DifficultyTier;
  elapsedSec: number;
  heartsLost: number;
  hintsUsed: number;
  bestCombo: number;
  completedAt: string;
}

export type AttemptEndOutcome = 'won' | 'failed' | 'abandoned';

export interface AttemptEndEvent {
  attemptId: string;
  mode: GameMode;
  outcome: AttemptEndOutcome;
  activeElapsedSec: number;
  endedAt: string;
}

export interface ModeAttemptCounters {
  won: number;
  failedOrAbandoned: number;
}

export interface ComparableBestTime {
  key: string;
  mode: GameMode;
  label: string;
  shapeId: ShapeId;
  difficulty: DifficultyTier;
  bestTimeSec: number;
  updatedAt: string;
}

export interface RecordsState {
  version: 1;
  /** Processed completion attemptIds for idempotent event ingestion. */
  processedCompletionIds: string[];
  /** Processed end attemptIds so finalized outcomes cannot double-count. */
  processedAttemptEndIds: string[];
  /** Mode attempt counters used for consistent completion rate (excludes active unfinished attempts). */
  attemptsByMode: Record<GameMode, ModeAttemptCounters>;
  /** Total active play seconds tracked from v0.6.0 onward (null when not yet recorded). */
  totalActivePlaySeconds: number | null;
  /** Highest combo achieved across Campaign, Daily, and Free Play. */
  crossModeBestCombo: number;
  /** Unique solved Zen puzzle identities tracked in v0.6.0+. */
  zenSolvedKeys: string[];
  /** Baseline Zen completions migrated from v0.5.0 before unique identity keys existed. */
  zenLegacyBaseline: number;
  /** Total hints requested in Zen Mode (tracked transparently for Zen stats). */
  zenHintsUsed: number;
  /** Unique solved Free Play puzzle identities tracked in v0.6.0+. */
  freeplaySolvedKeys: string[];
  /** Baseline Free Play completions migrated from v0.5.0. */
  freeplayLegacyBaseline: number;
  /** Free Play completions strictly counted by validated difficulty tier. */
  freeplayValidatedByDifficulty: Record<DifficultyTier, number>;
  /** Distinct shapes cleared in Free Play (used for Shape Collector achievement). */
  freeplayShapesCompleted: ShapeId[];
  /** Unique puzzle identities cleared with 0 hearts lost (Campaign, Daily, Free Play only). */
  perfectClearKeys: string[];
  /** Unique puzzle identities cleared with 0 hints consumed on finite-hint modes. */
  hintFreeKeys: string[];
  /** Lifetime unique UTC dates solved for Daily Puzzle (unbounded by 90-day record pruning). */
  dailyCompletedDates: string[];
  /** True once player clears a Campaign puzzle with >= 10 arrows in <= 15s. */
  campaignQuickClearEarned: boolean;
  /** True once player clears a validated Master-difficulty Free Play puzzle. */
  freeplayValidatedMasterEarned: boolean;
  /** Best recorded completion time strictly keyed by comparable puzzle identity/family. */
  bestTimeByIdentity: Record<string, ComparableBestTime>;
}

const VALID_MODES: ReadonlyArray<GameMode> = ['campaign', 'zen', 'daily', 'freeplay'];
const VALID_TIERS: ReadonlyArray<DifficultyTier> = [
  'Easy',
  'Medium',
  'Hard',
  'Expert',
  'Master',
];

export function createDefaultRecordsState(): RecordsState {
  return {
    version: 1,
    processedCompletionIds: [],
    processedAttemptEndIds: [],
    attemptsByMode: {
      campaign: {won: 0, failedOrAbandoned: 0},
      zen: {won: 0, failedOrAbandoned: 0},
      daily: {won: 0, failedOrAbandoned: 0},
      freeplay: {won: 0, failedOrAbandoned: 0},
    },
    totalActivePlaySeconds: null,
    crossModeBestCombo: 0,
    zenSolvedKeys: [],
    zenLegacyBaseline: 0,
    zenHintsUsed: 0,
    freeplaySolvedKeys: [],
    freeplayLegacyBaseline: 0,
    freeplayValidatedByDifficulty: {
      Easy: 0,
      Medium: 0,
      Hard: 0,
      Expert: 0,
      Master: 0,
    },
    freeplayShapesCompleted: [],
    perfectClearKeys: [],
    hintFreeKeys: [],
    dailyCompletedDates: [],
    campaignQuickClearEarned: false,
    freeplayValidatedMasterEarned: false,
    bestTimeByIdentity: {},
  };
}

export function buildPuzzleIdentity(params: {
  mode: GameMode;
  campaignLevel?: number | null;
  dailyDateKey?: string | null;
  shapeId: ShapeId;
  validatedDifficulty: DifficultyTier;
  rows: number;
  cols: number;
  seed: number;
}): string {
  if (params.mode === 'campaign' && params.campaignLevel !== null && params.campaignLevel !== undefined) {
    return `campaign:L${Math.max(1, Math.min(CAMPAIGN_TOTAL_LEVELS, Math.floor(params.campaignLevel)))}`;
  }
  if (params.mode === 'daily' && params.dailyDateKey) {
    return `daily:${params.dailyDateKey}`;
  }
  return `${params.mode}:${params.shapeId}:${params.validatedDifficulty}:${params.rows}x${params.cols}:${params.seed >>> 0}`;
}

export function buildComparableTimeKey(params: {
  mode: GameMode;
  campaignLevel?: number | null;
  dailyDateKey?: string | null;
  shapeId: ShapeId;
  validatedDifficulty: DifficultyTier;
  rows: number;
  cols: number;
}): {key: string; label: string} | null {
  if (params.mode === 'zen') {
    return null;
  }
  if (params.mode === 'campaign' && params.campaignLevel !== null && params.campaignLevel !== undefined) {
    const lv = Math.max(1, Math.min(CAMPAIGN_TOTAL_LEVELS, Math.floor(params.campaignLevel)));
    return {
      key: `campaign:L${lv}`,
      label: `Campaign Level ${lv}`,
    };
  }
  if (params.mode === 'daily' && params.dailyDateKey) {
    return {
      key: `daily:${params.dailyDateKey}`,
      label: `Daily · ${params.dailyDateKey}`,
    };
  }
  const shapeName = SHAPE_BLUEPRINTS[params.shapeId]?.name ?? params.shapeId;
  return {
    key: `freeplay:${params.shapeId}:${params.validatedDifficulty}:${params.rows}x${params.cols}`,
    label: `${shapeName} · ${params.validatedDifficulty} (${params.rows}×${params.cols})`,
  };
}

function appendBoundedUnique(list: string[], value: string, maxLen: number): string[] {
  if (!value) return list;
  const filtered = list.filter((item) => item !== value);
  filtered.push(value);
  if (filtered.length > maxLen) {
    return filtered.slice(filtered.length - maxLen);
  }
  return filtered;
}

function sanitizeStringArray(raw: unknown, maxLen: number): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of raw) {
    if (typeof item === 'string' && item.length > 0 && item.length <= 160 && !seen.has(item)) {
      seen.add(item);
      out.push(item);
    }
  }
  return out.length > maxLen ? out.slice(out.length - maxLen) : out;
}

export function normalizeRecordsState(raw: unknown): RecordsState {
  const fallback = createDefaultRecordsState();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return fallback;
  const obj = raw as Record<string, unknown>;
  if (obj.version !== 1) return fallback;

  const rawAttempts =
    obj.attemptsByMode && typeof obj.attemptsByMode === 'object' && !Array.isArray(obj.attemptsByMode)
      ? (obj.attemptsByMode as Record<string, unknown>)
      : {};
  const attemptsByMode: Record<GameMode, ModeAttemptCounters> = {
    campaign: {won: 0, failedOrAbandoned: 0},
    zen: {won: 0, failedOrAbandoned: 0},
    daily: {won: 0, failedOrAbandoned: 0},
    freeplay: {won: 0, failedOrAbandoned: 0},
  };
  for (const mode of VALID_MODES) {
    const entry = rawAttempts[mode];
    if (entry && typeof entry === 'object' && !Array.isArray(entry)) {
      const rec = entry as Record<string, unknown>;
      attemptsByMode[mode] = {
        won: sanitizeNonNegativeInt(rec.won, 0),
        failedOrAbandoned: sanitizeNonNegativeInt(rec.failedOrAbandoned, 0),
      };
    }
  }

  const rawDiff =
    obj.freeplayValidatedByDifficulty &&
    typeof obj.freeplayValidatedByDifficulty === 'object' &&
    !Array.isArray(obj.freeplayValidatedByDifficulty)
      ? (obj.freeplayValidatedByDifficulty as Record<string, unknown>)
      : {};
  const freeplayValidatedByDifficulty: Record<DifficultyTier, number> = {
    Easy: sanitizeNonNegativeInt(rawDiff.Easy, 0),
    Medium: sanitizeNonNegativeInt(rawDiff.Medium, 0),
    Hard: sanitizeNonNegativeInt(rawDiff.Hard, 0),
    Expert: sanitizeNonNegativeInt(rawDiff.Expert, 0),
    Master: sanitizeNonNegativeInt(rawDiff.Master, 0),
  };

  const rawShapes = Array.isArray(obj.freeplayShapesCompleted) ? obj.freeplayShapesCompleted : [];
  const shapeSet = new Set<ShapeId>();
  for (const s of rawShapes) {
    if (typeof s === 'string' && SHAPE_BLUEPRINTS[s as ShapeId]) {
      shapeSet.add(s as ShapeId);
    }
  }

  const rawDailyDates = Array.isArray(obj.dailyCompletedDates) ? obj.dailyCompletedDates : [];
  const dateSet = new Set<string>();
  for (const d of rawDailyDates) {
    if (typeof d === 'string' && isValidUtcDateKey(d)) {
      dateSet.add(d);
    }
  }
  const dailyCompletedDates = Array.from(dateSet)
    .sort()
    .slice(-MAX_TRACKED_DAILY_DATES);

  const rawBestTimes =
    obj.bestTimeByIdentity && typeof obj.bestTimeByIdentity === 'object' && !Array.isArray(obj.bestTimeByIdentity)
      ? (obj.bestTimeByIdentity as Record<string, unknown>)
      : {};
  const bestTimeByIdentity: Record<string, ComparableBestTime> = {};
  for (const [k, item] of Object.entries(rawBestTimes).slice(0, MAX_BEST_TIME_ENTRIES)) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
    const rec = item as Record<string, unknown>;
    const mode = typeof rec.mode === 'string' && VALID_MODES.includes(rec.mode as GameMode)
      ? (rec.mode as GameMode)
      : null;
    const shapeId = typeof rec.shapeId === 'string' && SHAPE_BLUEPRINTS[rec.shapeId as ShapeId]
      ? (rec.shapeId as ShapeId)
      : 'square';
    const diff = typeof rec.difficulty === 'string' && VALID_TIERS.includes(rec.difficulty as DifficultyTier)
      ? (rec.difficulty as DifficultyTier)
      : 'Medium';
    const bestTimeSec =
      typeof rec.bestTimeSec === 'number' && Number.isFinite(rec.bestTimeSec) && rec.bestTimeSec >= 0
        ? rec.bestTimeSec
        : null;
    if (!mode || bestTimeSec === null) continue;
    bestTimeByIdentity[k] = {
      key: typeof rec.key === 'string' && rec.key ? rec.key : k,
      mode,
      label: typeof rec.label === 'string' && rec.label ? rec.label : k,
      shapeId,
      difficulty: diff,
      bestTimeSec,
      updatedAt: typeof rec.updatedAt === 'string' ? rec.updatedAt : '',
    };
  }

  const totalActivePlaySeconds =
    typeof obj.totalActivePlaySeconds === 'number' &&
    Number.isFinite(obj.totalActivePlaySeconds) &&
    obj.totalActivePlaySeconds >= 0
      ? Math.round(obj.totalActivePlaySeconds)
      : null;

  return {
    version: 1,
    processedCompletionIds: sanitizeStringArray(obj.processedCompletionIds, MAX_PROCESSED_ATTEMPT_IDS),
    processedAttemptEndIds: sanitizeStringArray(obj.processedAttemptEndIds, MAX_PROCESSED_ATTEMPT_IDS),
    attemptsByMode,
    totalActivePlaySeconds,
    crossModeBestCombo: sanitizeNonNegativeInt(obj.crossModeBestCombo, 0),
    zenSolvedKeys: sanitizeStringArray(obj.zenSolvedKeys, MAX_TRACKED_KEYS),
    zenLegacyBaseline: sanitizeNonNegativeInt(obj.zenLegacyBaseline, 0),
    zenHintsUsed: sanitizeNonNegativeInt(obj.zenHintsUsed, 0),
    freeplaySolvedKeys: sanitizeStringArray(obj.freeplaySolvedKeys, MAX_TRACKED_KEYS),
    freeplayLegacyBaseline: sanitizeNonNegativeInt(obj.freeplayLegacyBaseline, 0),
    freeplayValidatedByDifficulty,
    freeplayShapesCompleted: Array.from(shapeSet),
    perfectClearKeys: sanitizeStringArray(obj.perfectClearKeys, MAX_TRACKED_KEYS),
    hintFreeKeys: sanitizeStringArray(obj.hintFreeKeys, MAX_TRACKED_KEYS),
    dailyCompletedDates,
    campaignQuickClearEarned: Boolean(obj.campaignQuickClearEarned),
    freeplayValidatedMasterEarned: Boolean(obj.freeplayValidatedMasterEarned),
    bestTimeByIdentity,
  };
}

export function loadRecordsState(
  storage: StorageLike | null = getBrowserStorage(),
): {state: RecordsState; existed: boolean} {
  const raw = safeGet(storage, PHASE06_STORAGE_KEYS.records);
  if (!raw) {
    return {state: createDefaultRecordsState(), existed: false};
  }
  const parsed = safeParseJson(raw);
  return {state: normalizeRecordsState(parsed), existed: true};
}

export function saveRecordsState(
  state: RecordsState,
  storage: StorageLike | null = getBrowserStorage(),
): void {
  safeSet(storage, PHASE06_STORAGE_KEYS.records, JSON.stringify(state));
}

/**
 * Seeds RecordsState from provable v0.5.0 state only when arrowflow_records_v1 is absent.
 * Never fabricates historical heart-loss, hint-usage, or unrecorded playtime.
 */
export function buildInitialRecordsFromV05(
  progression: ProgressionState,
  modeStats: ModeStatsState,
  dailyState: DailyStorageState,
): RecordsState {
  const base = createDefaultRecordsState();

  const dailyCombos = Object.values(dailyState.records).map((r) => r.bestCombo);
  const crossModeBestCombo = Math.max(progression.bestComboAll, 0, ...dailyCombos);

  const dailyDates = Object.values(dailyState.records)
    .filter((r) => r.completed && isValidUtcDateKey(r.dateKey))
    .map((r) => r.dateKey)
    .sort();

  const fpShapes = new Set<ShapeId>();
  const bestTimeByIdentity: Record<string, ComparableBestTime> = {};

  // Provable Campaign per-level best times
  for (const [lvStr, stat] of Object.entries(progression.levelStats)) {
    const lv = Number.parseInt(lvStr, 10);
    if (stat.bestTimeSec !== null && Number.isFinite(stat.bestTimeSec)) {
      const comp = buildComparableTimeKey({
        mode: 'campaign',
        campaignLevel: lv,
        shapeId: 'square',
        validatedDifficulty: lv <= 15 ? 'Easy' : lv <= 45 ? 'Medium' : lv <= 75 ? 'Hard' : lv <= 90 ? 'Expert' : 'Master',
        rows: 0,
        cols: 0,
      });
      if (comp) {
        bestTimeByIdentity[comp.key] = {
          key: comp.key,
          mode: 'campaign',
          label: comp.label,
          shapeId: 'square',
          difficulty: 'Medium',
          bestTimeSec: stat.bestTimeSec,
          updatedAt: '',
        };
      }
    }
  }

  // Provable Daily best times
  for (const rec of Object.values(dailyState.records)) {
    if (rec.completed && rec.bestTimeSec !== null) {
      const comp = buildComparableTimeKey({
        mode: 'daily',
        dailyDateKey: rec.dateKey,
        shapeId: rec.shapeId,
        validatedDifficulty: rec.difficulty,
        rows: 0,
        cols: 0,
      });
      if (comp) {
        bestTimeByIdentity[comp.key] = {
          key: comp.key,
          mode: 'daily',
          label: comp.label,
          shapeId: rec.shapeId,
          difficulty: rec.difficulty,
          bestTimeSec: rec.bestTimeSec,
          updatedAt: rec.firstCompletedAt ?? '',
        };
      }
    }
  }

  // Provable Free Play shapes & best times from bestTimeByKey (`shapeId:diff:rowsxcols`)
  for (const [key, bestSec] of Object.entries(modeStats.freeplay.bestTimeByKey)) {
    const parts = key.split(':');
    const shapeCandidate = parts[0] as ShapeId;
    const diffCandidate = parts[1] as DifficultyTier;
    const dimPart = parts[2] ?? '';
    const [rStr, cStr] = dimPart.split('x');
    const rows = sanitizeNonNegativeInt(rStr, 10);
    const cols = sanitizeNonNegativeInt(cStr, 10);
    if (SHAPE_BLUEPRINTS[shapeCandidate]) {
      fpShapes.add(shapeCandidate);
      if (VALID_TIERS.includes(diffCandidate)) {
        const comp = buildComparableTimeKey({
          mode: 'freeplay',
          shapeId: shapeCandidate,
          validatedDifficulty: diffCandidate,
          rows,
          cols,
        });
        if (comp) {
          bestTimeByIdentity[comp.key] = {
            key: comp.key,
            mode: 'freeplay',
            label: comp.label,
            shapeId: shapeCandidate,
            difficulty: diffCandidate,
            bestTimeSec: bestSec,
            updatedAt: '',
          };
        }
      }
    }
  }

  return {
    ...base,
    crossModeBestCombo,
    zenLegacyBaseline: modeStats.zen.puzzlesCompleted,
    freeplayLegacyBaseline: modeStats.freeplay.puzzlesCompleted,
    freeplayValidatedByDifficulty: {...modeStats.freeplay.completedByDifficulty},
    freeplayShapesCompleted: Array.from(fpShapes),
    dailyCompletedDates: dailyDates,
    bestTimeByIdentity,
  };
}

/**
 * Applies a single CompletionEvent idempotently to RecordsState.
 */
export function applyCompletionEventToRecords(
  prev: RecordsState,
  event: CompletionEvent,
): {nextState: RecordsState; duplicate: boolean; isNewComparableBest: boolean} {
  if (prev.processedCompletionIds.includes(event.attemptId)) {
    return {nextState: prev, duplicate: true, isNewComparableBest: false};
  }

  const next: RecordsState = {
    ...prev,
    processedCompletionIds: appendBoundedUnique(
      prev.processedCompletionIds,
      event.attemptId,
      MAX_PROCESSED_ATTEMPT_IDS,
    ),
    attemptsByMode: {
      ...prev.attemptsByMode,
      [event.mode]: {...prev.attemptsByMode[event.mode]},
    },
    freeplayValidatedByDifficulty: {...prev.freeplayValidatedByDifficulty},
    freeplayShapesCompleted: [...prev.freeplayShapesCompleted],
    bestTimeByIdentity: {...prev.bestTimeByIdentity},
  };

  if (event.mode !== 'zen') {
    next.crossModeBestCombo = Math.max(next.crossModeBestCombo, Math.max(1, event.bestCombo));
  }

  // Record finite-mode perfect clears (0 hearts lost) & finite-hint-free clears (0 hints used)
  // Zen Mode is strictly excluded from both (no hearts + unlimited hints).
  if (event.mode !== 'zen') {
    if (event.heartsLost === 0) {
      next.perfectClearKeys = appendBoundedUnique(
        next.perfectClearKeys,
        event.puzzleIdentity,
        MAX_TRACKED_KEYS,
      );
    }
    if (event.hintsUsed === 0) {
      next.hintFreeKeys = appendBoundedUnique(
        next.hintFreeKeys,
        event.puzzleIdentity,
        MAX_TRACKED_KEYS,
      );
    }
  }

  if (event.mode === 'campaign') {
    if (event.totalSnakes >= 10 && event.elapsedSec <= 15) {
      next.campaignQuickClearEarned = true;
    }
  } else if (event.mode === 'zen') {
    next.zenSolvedKeys = appendBoundedUnique(
      next.zenSolvedKeys,
      event.puzzleIdentity,
      MAX_TRACKED_KEYS,
    );
  } else if (event.mode === 'daily') {
    const dk = event.dailyDateKey && isValidUtcDateKey(event.dailyDateKey)
      ? event.dailyDateKey
      : getUtcDateKey();
    if (!next.dailyCompletedDates.includes(dk)) {
      next.dailyCompletedDates = [...next.dailyCompletedDates, dk]
        .sort()
        .slice(-MAX_TRACKED_DAILY_DATES);
    }
  } else if (event.mode === 'freeplay') {
    next.freeplaySolvedKeys = appendBoundedUnique(
      next.freeplaySolvedKeys,
      event.puzzleIdentity,
      MAX_TRACKED_KEYS,
    );
    next.freeplayValidatedByDifficulty[event.validatedDifficulty] =
      (next.freeplayValidatedByDifficulty[event.validatedDifficulty] ?? 0) + 1;
    if (!next.freeplayShapesCompleted.includes(event.shapeId)) {
      next.freeplayShapesCompleted.push(event.shapeId);
    }
    if (event.validatedDifficulty === 'Master') {
      next.freeplayValidatedMasterEarned = true;
    }
  }

  // Comparable best time
  let isNewComparableBest = false;
  const comparable = buildComparableTimeKey({
    mode: event.mode,
    campaignLevel: event.campaignLevel,
    dailyDateKey: event.dailyDateKey,
    shapeId: event.shapeId,
    validatedDifficulty: event.validatedDifficulty,
    rows: event.rows,
    cols: event.cols,
  });
  if (comparable) {
    const existing = next.bestTimeByIdentity[comparable.key];
    const safeElapsed = Math.max(0, Math.round(event.elapsedSec));
    if (!existing || safeElapsed < existing.bestTimeSec) {
      isNewComparableBest = Boolean(existing);
      next.bestTimeByIdentity[comparable.key] = {
        key: comparable.key,
        mode: event.mode,
        label: comparable.label,
        shapeId: event.shapeId,
        difficulty: event.validatedDifficulty,
        bestTimeSec: safeElapsed,
        updatedAt: event.completedAt,
      };
    }
  }

  return {nextState: next, duplicate: false, isNewComparableBest};
}

/**
 * Records a finalized attempt outcome (`won` | `failed` | `abandoned`) + active playtime
 * exactly once per attemptId. Untouched exits and Tutorial should never dispatch this.
 */
export function applyAttemptEndToRecords(
  prev: RecordsState,
  event: AttemptEndEvent,
): {nextState: RecordsState; duplicate: boolean} {
  if (prev.processedAttemptEndIds.includes(event.attemptId)) {
    return {nextState: prev, duplicate: true};
  }

  const prevCounter = prev.attemptsByMode[event.mode] ?? {won: 0, failedOrAbandoned: 0};
  const safeSecs = Math.max(0, Math.round(event.activeElapsedSec));

  return {
    duplicate: false,
    nextState: {
      ...prev,
      processedAttemptEndIds: appendBoundedUnique(
        prev.processedAttemptEndIds,
        event.attemptId,
        MAX_PROCESSED_ATTEMPT_IDS,
      ),
      attemptsByMode: {
        ...prev.attemptsByMode,
        [event.mode]: {
          won: prevCounter.won + (event.outcome === 'won' ? 1 : 0),
          failedOrAbandoned:
            prevCounter.failedOrAbandoned + (event.outcome === 'won' ? 0 : 1),
        },
      },
      totalActivePlaySeconds:
        safeSecs > 0
          ? (prev.totalActivePlaySeconds ?? 0) + safeSecs
          : prev.totalActivePlaySeconds,
    },
  };
}

export function incrementZenHintUsed(prev: RecordsState): RecordsState {
  return {
    ...prev,
    zenHintsUsed: prev.zenHintsUsed + 1,
  };
}

export function computeCompletionRate(counters: ModeAttemptCounters): number | null {
  const finalized = counters.won + counters.failedOrAbandoned;
  if (finalized <= 0) return null;
  return Math.round((counters.won / finalized) * 100);
}

/**
 * Counts unique puzzles cleared across all 4 modes without inflating from replays.
 */
export function countUniquePuzzlesCompletedAllModes(
  progression: ProgressionState,
  records: RecordsState,
  modeStats: ModeStatsState,
  dailyState: DailyStorageState,
): number {
  const campaignUnique = progression.completedLevels.length;
  const dailyUnique = Math.max(
    dailyState.totalCompletedDays,
    records.dailyCompletedDates.length,
  );
  const zenUnique = Math.max(
    records.zenLegacyBaseline + records.zenSolvedKeys.length,
    modeStats.zen.puzzlesCompleted,
  );
  const fpUnique = Math.max(
    records.freeplayLegacyBaseline + records.freeplaySolvedKeys.length,
    modeStats.freeplay.puzzlesCompleted,
  );
  return campaignUnique + dailyUnique + zenUnique + fpUnique;
}
