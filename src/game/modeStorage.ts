import {isValidUtcDateKey} from './daily';
import {DifficultyTier} from './difficulty';
import {sanitizeNonNegativeInt} from './progression';
import {SHAPE_BLUEPRINTS, ShapeId} from './shapeLibrary';
import {StorageLike} from './storage';

export const MODE_STORAGE_KEYS = {
  modes: 'arrowflow_modes_v1',
  daily: 'arrowflow_daily_v1',
} as const;

export const MAX_DAILY_RECORDS = 90;

export interface ZenStatsState {
  puzzlesStarted: number;
  puzzlesCompleted: number;
  totalArrowsCleared: number;
}

export interface FreePlayStatsState {
  puzzlesStarted: number;
  puzzlesCompleted: number;
  completedByDifficulty: Record<DifficultyTier, number>;
  bestTimeByKey: Record<string, number>;
}

export interface ModeStatsState {
  version: 1;
  zen: ZenStatsState;
  freeplay: FreePlayStatsState;
}

export interface DailyRecord {
  dateKey: string;
  generatorVersion: number;
  shapeId: ShapeId;
  difficulty: DifficultyTier;
  attempts: number;
  completions: number;
  completed: boolean;
  bestTimeSec: number | null;
  bestCombo: number;
  bestHearts: number;
  firstCompletedAt: string | null;
  lastPlayedAt: string | null;
}

export interface DailyStorageState {
  version: 1;
  totalCompletedDays: number;
  records: Record<string, DailyRecord>;
}

const VALID_TIERS: ReadonlyArray<DifficultyTier> = [
  'Easy',
  'Medium',
  'Hard',
  'Expert',
  'Master',
];

function getBrowserStorage(): StorageLike | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function safeParseJson(raw: string | null): unknown {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function safeGet(storage: StorageLike | null, key: string): string | null {
  if (!storage) return null;
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(storage: StorageLike | null, key: string, value: string): void {
  if (!storage) return;
  try {
    storage.setItem(key, value);
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

export function createDefaultModeStats(): ModeStatsState {
  return {
    version: 1,
    zen: {
      puzzlesStarted: 0,
      puzzlesCompleted: 0,
      totalArrowsCleared: 0,
    },
    freeplay: {
      puzzlesStarted: 0,
      puzzlesCompleted: 0,
      completedByDifficulty: {
        Easy: 0,
        Medium: 0,
        Hard: 0,
        Expert: 0,
        Master: 0,
      },
      bestTimeByKey: {},
    },
  };
}

export function createDefaultDailyState(): DailyStorageState {
  return {
    version: 1,
    totalCompletedDays: 0,
    records: {},
  };
}

export function buildFreePlayBestKey(
  shapeId: ShapeId,
  difficulty: DifficultyTier,
  rows: number,
  cols: number,
): string {
  return `${shapeId}:${difficulty}:${rows}x${cols}`;
}

function sanitizeBestTimeByKey(raw: unknown): Record<string, number> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<string, number> = {};
  const entries = Object.entries(raw as Record<string, unknown>).slice(0, 200);
  for (const [k, v] of entries) {
    if (
      typeof k === 'string' &&
      k.length > 0 &&
      typeof v === 'number' &&
      Number.isFinite(v) &&
      v >= 0
    ) {
      result[k] = v;
    }
  }
  return result;
}

export function normalizeModeStats(raw: unknown): ModeStatsState {
  const fallback = createDefaultModeStats();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return fallback;
  const obj = raw as Record<string, unknown>;
  if (obj.version !== 1) return fallback;

  const rawZen =
    obj.zen && typeof obj.zen === 'object' && !Array.isArray(obj.zen)
      ? (obj.zen as Record<string, unknown>)
      : {};
  const rawFree =
    obj.freeplay && typeof obj.freeplay === 'object' && !Array.isArray(obj.freeplay)
      ? (obj.freeplay as Record<string, unknown>)
      : {};
  const rawByDiff =
    rawFree.completedByDifficulty &&
    typeof rawFree.completedByDifficulty === 'object' &&
    !Array.isArray(rawFree.completedByDifficulty)
      ? (rawFree.completedByDifficulty as Record<string, unknown>)
      : {};

  const completedByDifficulty: Record<DifficultyTier, number> = {
    Easy: sanitizeNonNegativeInt(rawByDiff.Easy, 0),
    Medium: sanitizeNonNegativeInt(rawByDiff.Medium, 0),
    Hard: sanitizeNonNegativeInt(rawByDiff.Hard, 0),
    Expert: sanitizeNonNegativeInt(rawByDiff.Expert, 0),
    Master: sanitizeNonNegativeInt(rawByDiff.Master, 0),
  };

  return {
    version: 1,
    zen: {
      puzzlesStarted: sanitizeNonNegativeInt(rawZen.puzzlesStarted, 0),
      puzzlesCompleted: sanitizeNonNegativeInt(rawZen.puzzlesCompleted, 0),
      totalArrowsCleared: sanitizeNonNegativeInt(rawZen.totalArrowsCleared, 0),
    },
    freeplay: {
      puzzlesStarted: sanitizeNonNegativeInt(rawFree.puzzlesStarted, 0),
      puzzlesCompleted: sanitizeNonNegativeInt(rawFree.puzzlesCompleted, 0),
      completedByDifficulty,
      bestTimeByKey: sanitizeBestTimeByKey(rawFree.bestTimeByKey),
    },
  };
}

export function pruneDailyRecords(
  records: Record<string, DailyRecord>,
  maxRecords: number = MAX_DAILY_RECORDS,
): Record<string, DailyRecord> {
  const keys = Object.keys(records)
    .filter((k) => isValidUtcDateKey(k))
    .sort((a, b) => b.localeCompare(a));

  const pruned: Record<string, DailyRecord> = {};
  for (let i = 0; i < Math.min(keys.length, maxRecords); i++) {
    const k = keys[i];
    pruned[k] = records[k];
  }
  return pruned;
}

export function normalizeDailyState(raw: unknown): DailyStorageState {
  const fallback = createDefaultDailyState();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return fallback;
  const obj = raw as Record<string, unknown>;
  if (obj.version !== 1) return fallback;

  const rawRecords =
    obj.records && typeof obj.records === 'object' && !Array.isArray(obj.records)
      ? (obj.records as Record<string, unknown>)
      : {};

  const sanitized: Record<string, DailyRecord> = {};
  for (const [key, item] of Object.entries(rawRecords)) {
    if (!isValidUtcDateKey(key) || !item || typeof item !== 'object' || Array.isArray(item)) {
      continue;
    }
    const rec = item as Record<string, unknown>;
    const shapeCandidate = typeof rec.shapeId === 'string' ? (rec.shapeId as ShapeId) : 'diamond';
    const shapeId: ShapeId = SHAPE_BLUEPRINTS[shapeCandidate] ? shapeCandidate : 'diamond';
    const diffCandidate =
      typeof rec.difficulty === 'string' ? (rec.difficulty as DifficultyTier) : 'Medium';
    const difficulty: DifficultyTier = VALID_TIERS.includes(diffCandidate)
      ? diffCandidate
      : 'Medium';

    const completions = sanitizeNonNegativeInt(rec.completions, 0);
    const completed = Boolean(rec.completed) || completions > 0;
    const bestTimeSec =
      typeof rec.bestTimeSec === 'number' &&
      Number.isFinite(rec.bestTimeSec) &&
      rec.bestTimeSec >= 0
        ? rec.bestTimeSec
        : null;

    sanitized[key] = {
      dateKey: key,
      generatorVersion: Math.max(1, sanitizeNonNegativeInt(rec.generatorVersion, 1)),
      shapeId,
      difficulty,
      attempts: sanitizeNonNegativeInt(rec.attempts, completed ? 1 : 0),
      completions: completed ? Math.max(1, completions) : 0,
      completed,
      bestTimeSec,
      bestCombo: sanitizeNonNegativeInt(rec.bestCombo, 0),
      bestHearts: Math.min(3, sanitizeNonNegativeInt(rec.bestHearts, 0)),
      firstCompletedAt: typeof rec.firstCompletedAt === 'string' ? rec.firstCompletedAt : null,
      lastPlayedAt: typeof rec.lastPlayedAt === 'string' ? rec.lastPlayedAt : null,
    };
  }

  const pruned = pruneDailyRecords(sanitized, MAX_DAILY_RECORDS);
  const completedCountInRecords = Object.values(pruned).filter((r) => r.completed).length;
  const totalCompletedDays = Math.max(
    completedCountInRecords,
    sanitizeNonNegativeInt(obj.totalCompletedDays, 0),
  );

  return {
    version: 1,
    totalCompletedDays,
    records: pruned,
  };
}

export function loadModeStats(
  storage: StorageLike | null = getBrowserStorage(),
): ModeStatsState {
  const parsed = safeParseJson(safeGet(storage, MODE_STORAGE_KEYS.modes));
  return normalizeModeStats(parsed);
}

export function saveModeStats(
  stats: ModeStatsState,
  storage: StorageLike | null = getBrowserStorage(),
): void {
  safeSet(storage, MODE_STORAGE_KEYS.modes, JSON.stringify(stats));
}

export function loadDailyState(
  storage: StorageLike | null = getBrowserStorage(),
): DailyStorageState {
  const parsed = safeParseJson(safeGet(storage, MODE_STORAGE_KEYS.daily));
  return normalizeDailyState(parsed);
}

export function saveDailyState(
  daily: DailyStorageState,
  storage: StorageLike | null = getBrowserStorage(),
): void {
  safeSet(storage, MODE_STORAGE_KEYS.daily, JSON.stringify(daily));
}

export function recordZenAttemptStart(prev: ModeStatsState): ModeStatsState {
  return {
    ...prev,
    zen: {
      ...prev.zen,
      puzzlesStarted: prev.zen.puzzlesStarted + 1,
    },
  };
}

export function recordZenCompletion(
  prev: ModeStatsState,
  arrowsCleared: number,
): ModeStatsState {
  const safeArrows = Math.max(0, Math.floor(arrowsCleared));
  return {
    ...prev,
    zen: {
      puzzlesStarted: Math.max(prev.zen.puzzlesStarted, prev.zen.puzzlesCompleted + 1),
      puzzlesCompleted: prev.zen.puzzlesCompleted + 1,
      totalArrowsCleared: prev.zen.totalArrowsCleared + safeArrows,
    },
  };
}

export function recordFreePlayAttemptStart(prev: ModeStatsState): ModeStatsState {
  return {
    ...prev,
    freeplay: {
      ...prev.freeplay,
      puzzlesStarted: prev.freeplay.puzzlesStarted + 1,
    },
  };
}

export function recordFreePlayCompletion(
  prev: ModeStatsState,
  params: {
    shapeId: ShapeId;
    difficulty: DifficultyTier;
    rows: number;
    cols: number;
    elapsedSec: number;
  },
): {nextStats: ModeStatsState; isNewBestTime: boolean} {
  const safeElapsed = Math.max(0, Number.isFinite(params.elapsedSec) ? params.elapsedSec : 0);
  const key = buildFreePlayBestKey(
    params.shapeId,
    params.difficulty,
    params.rows,
    params.cols,
  );
  const prevBest = prev.freeplay.bestTimeByKey[key];
  const isNewBestTime = prevBest === undefined || safeElapsed < prevBest;
  const nextBest = prevBest === undefined ? safeElapsed : Math.min(prevBest, safeElapsed);

  return {
    isNewBestTime,
    nextStats: {
      ...prev,
      freeplay: {
        puzzlesStarted: Math.max(
          prev.freeplay.puzzlesStarted,
          prev.freeplay.puzzlesCompleted + 1,
        ),
        puzzlesCompleted: prev.freeplay.puzzlesCompleted + 1,
        completedByDifficulty: {
          ...prev.freeplay.completedByDifficulty,
          [params.difficulty]:
            (prev.freeplay.completedByDifficulty[params.difficulty] ?? 0) + 1,
        },
        bestTimeByKey: {
          ...prev.freeplay.bestTimeByKey,
          [key]: nextBest,
        },
      },
    },
  };
}

export function recordDailyAttemptStart(
  prev: DailyStorageState,
  params: {
    dateKey: string;
    generatorVersion: number;
    shapeId: ShapeId;
    difficulty: DifficultyTier;
    nowIso?: string;
  },
): DailyStorageState {
  if (!isValidUtcDateKey(params.dateKey)) return prev;
  const existing = prev.records[params.dateKey];
  const nowIso = params.nowIso ?? new Date().toISOString();

  const updated: DailyRecord = existing
    ? {
        ...existing,
        attempts: existing.attempts + 1,
        lastPlayedAt: nowIso,
      }
    : {
        dateKey: params.dateKey,
        generatorVersion: params.generatorVersion,
        shapeId: params.shapeId,
        difficulty: params.difficulty,
        attempts: 1,
        completions: 0,
        completed: false,
        bestTimeSec: null,
        bestCombo: 0,
        bestHearts: 0,
        firstCompletedAt: null,
        lastPlayedAt: nowIso,
      };

  return {
    ...prev,
    records: pruneDailyRecords(
      {
        ...prev.records,
        [params.dateKey]: updated,
      },
      MAX_DAILY_RECORDS,
    ),
  };
}

export function recordDailyCompletion(
  prev: DailyStorageState,
  params: {
    dateKey: string;
    generatorVersion: number;
    shapeId: ShapeId;
    difficulty: DifficultyTier;
    elapsedSec: number;
    bestCombo: number;
    remainingHearts: number;
    nowIso?: string;
  },
): {nextState: DailyStorageState; isNewPersonalBest: boolean; isFirstClearToday: boolean} {
  if (!isValidUtcDateKey(params.dateKey)) {
    return {nextState: prev, isNewPersonalBest: false, isFirstClearToday: false};
  }
  const existing = prev.records[params.dateKey];
  const nowIso = params.nowIso ?? new Date().toISOString();
  const safeElapsed = Math.max(0, Number.isFinite(params.elapsedSec) ? params.elapsedSec : 0);
  const safeCombo = Math.max(0, Math.floor(params.bestCombo));
  const safeHearts = Math.max(0, Math.min(3, Math.floor(params.remainingHearts)));

  const wasCompleted = Boolean(existing?.completed);
  const prevBest = existing?.bestTimeSec ?? null;
  const isNewPersonalBest =
    wasCompleted && prevBest !== null ? safeElapsed < prevBest : !wasCompleted;
  const nextBestTime = prevBest === null ? safeElapsed : Math.min(prevBest, safeElapsed);

  const updated: DailyRecord = {
    dateKey: params.dateKey,
    generatorVersion: params.generatorVersion,
    shapeId: params.shapeId,
    difficulty: params.difficulty,
    attempts: Math.max(existing?.attempts ?? 0, (existing?.completions ?? 0) + 1),
    completions: (existing?.completions ?? 0) + 1,
    completed: true,
    bestTimeSec: nextBestTime,
    bestCombo: Math.max(existing?.bestCombo ?? 0, safeCombo),
    bestHearts: Math.max(existing?.bestHearts ?? 0, safeHearts),
    firstCompletedAt: existing?.firstCompletedAt ?? nowIso,
    lastPlayedAt: nowIso,
  };

  return {
    isFirstClearToday: !wasCompleted,
    isNewPersonalBest,
    nextState: {
      version: 1,
      totalCompletedDays: wasCompleted
        ? prev.totalCompletedDays
        : prev.totalCompletedDays + 1,
      records: pruneDailyRecords(
        {
          ...prev.records,
          [params.dateKey]: updated,
        },
        MAX_DAILY_RECORDS,
      ),
    },
  };
}
