import {
  CAMPAIGN_TOTAL_LEVELS,
  CHAPTERS,
  LEVELS_PER_CHAPTER,
} from './campaign';

import {GameMode} from './modes';
export type {GameMode};

export type LevelCardState = 'locked' | 'unlocked' | 'current' | 'completed';

export interface LevelStats {
  bestTimeSec: number | null;
  bestCombo: number;
  completions: number;
  bestHearts: number;
}

export interface ProgressionState {
  version: 2;
  /** Next unfinished campaign level clamped to 1..100 (powers "Play / Level N"). */
  currentCampaignLevel: number;
  /** Highest campaign level unlocked for play (1..100). */
  highestUnlockedLevel: number;
  /** Sorted, unique, validated completed level numbers (1..100). */
  completedLevels: number[];
  /** All-time highest combo achieved across any level/session. */
  bestComboAll: number;
  /** Per-level completion statistics keyed by level number. */
  levelStats: Record<number, LevelStats>;
}

/**
 * Vivid is the sole visual style; legacy theme preferences migrate cleanly away.
 */
export interface SettingsState {
  version: 2;
  muted: boolean;
  hapticsEnabled: boolean;
  reducedMotion: boolean;
  tutorialCompleted: boolean;
}

export interface LegacyStorageInput {
  savedLevelRaw: string | null;
  mutedRaw: string | null;
  themeRaw: string | null;
  bestComboRaw: string | null;
  completedRaw: string | null;
}

export const TOTAL_SECTIONS = CHAPTERS.length; // 5
export const LEVELS_PER_SECTION = LEVELS_PER_CHAPTER; // 20
export const INITIAL_VISIBLE_LEVELS = LEVELS_PER_SECTION;
export const LEVEL_BATCH_SIZE = LEVELS_PER_SECTION;

export function clampCampaignLevel(level: number): number {
  if (!Number.isFinite(level)) return 1;
  return Math.max(1, Math.min(CAMPAIGN_TOTAL_LEVELS, Math.floor(level)));
}

export function clampSectionId(sectionId: number): number {
  if (!Number.isFinite(sectionId)) return 1;
  return Math.max(1, Math.min(TOTAL_SECTIONS, Math.floor(sectionId)));
}

export function getSectionForLevel(level: number): number {
  const safe = clampCampaignLevel(level);
  return Math.floor((safe - 1) / LEVELS_PER_SECTION) + 1;
}

export function getSectionRange(sectionId: number): {
  startLevel: number;
  endLevel: number;
} {
  const safe = clampSectionId(sectionId);
  const startLevel = (safe - 1) * LEVELS_PER_SECTION + 1;
  const endLevel = Math.min(CAMPAIGN_TOTAL_LEVELS, safe * LEVELS_PER_SECTION);
  return {startLevel, endLevel};
}

/**
 * Returns true only if EVERY level inside the given 20-level section is completed.
 */
export function isSectionComplete(
  sectionId: number,
  completedLevels: ReadonlyArray<number>,
): boolean {
  const {startLevel, endLevel} = getSectionRange(sectionId);
  const done = new Set(completedLevels);
  for (let lv = startLevel; lv <= endLevel; lv++) {
    if (!done.has(lv)) return false;
  }
  return true;
}

/**
 * Strict automatic section unlocking:
 * - Section 1 is always unlocked.
 * - Section N (2..5) unlocks strictly when ALL levels in Sections 1..N-1 are completed.
 */
export function isSectionStrictlyUnlocked(
  sectionId: number,
  completedLevels: ReadonlyArray<number>,
): boolean {
  const safe = clampSectionId(sectionId);
  if (safe === 1) return true;
  for (let prev = 1; prev < safe; prev++) {
    if (!isSectionComplete(prev, completedLevels)) return false;
  }
  return true;
}

/**
 * Returns true if the section is strictly unlocked OR was already playable in a
 * preserved legacy save (compatibility exception without unlocking future sections).
 */
export function isSectionAccessible(
  sectionId: number,
  progression: ProgressionState,
): boolean {
  const safe = clampSectionId(sectionId);
  if (safe === 1) return true;
  if (isSectionStrictlyUnlocked(safe, progression.completedLevels)) return true;
  const {startLevel} = getSectionRange(safe);
  return progression.highestUnlockedLevel >= startLevel;
}

export function getHighestAccessibleSection(
  progression: ProgressionState,
): number {
  let highest = 1;
  for (let s = 2; s <= TOTAL_SECTIONS; s++) {
    if (isSectionAccessible(s, progression)) {
      highest = s;
    } else {
      break;
    }
  }
  return highest;
}

/**
 * Detects whether transitioning from prev -> next strictly unlocked a new section (2..5).
 */
export function detectSectionUnlock(
  prev: ProgressionState,
  next: ProgressionState,
): number | null {
  for (let s = 2; s <= TOTAL_SECTIONS; s++) {
    const wasUnlocked = isSectionStrictlyUnlocked(s, prev.completedLevels);
    const nowUnlocked = isSectionStrictlyUnlocked(s, next.completedLevels);
    if (!wasUnlocked && nowUnlocked) {
      return s;
    }
  }
  return null;
}

export function createDefaultProgression(): ProgressionState {
  return {
    version: 2,
    currentCampaignLevel: 1,
    highestUnlockedLevel: 1,
    completedLevels: [],
    bestComboAll: 0,
    levelStats: {},
  };
}

export function createDefaultSettings(): SettingsState {
  return {
    version: 2,
    muted: false,
    hapticsEnabled: true,
    reducedMotion: false,
    tutorialCompleted: false,
  };
}

export function sanitizePositiveInt(value: unknown, fallback = 1): number {
  if (typeof value === 'number' && Number.isFinite(value)) {
    const floored = Math.floor(value);
    return floored >= 1 ? floored : fallback;
  }
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number.parseInt(value, 10);
    if (Number.isFinite(parsed) && parsed >= 1) {
      return parsed;
    }
  }
  return fallback;
}

export function sanitizeNonNegativeInt(value: unknown, fallback = 0): number {
  if (typeof value === 'number' && Number.isFinite(value)) {
    const floored = Math.floor(value);
    return floored >= 0 ? floored : fallback;
  }
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number.parseInt(value, 10);
    if (Number.isFinite(parsed) && parsed >= 0) {
      return parsed;
    }
  }
  return fallback;
}

export function sanitizeCompletedLevels(value: unknown): number[] {
  if (!Array.isArray(value)) return [];
  const unique = new Set<number>();
  for (const item of value) {
    if (typeof item === 'number' && Number.isFinite(item)) {
      const n = Math.floor(item);
      if (n >= 1 && n <= CAMPAIGN_TOTAL_LEVELS) unique.add(n);
    }
  }
  return Array.from(unique).sort((a, b) => a - b);
}

/**
 * Counts how many consecutive levels starting from 1 are completed.
 * Prevents out-of-order legacy records (e.g., [1, 2, 95]) from unlocking the whole campaign.
 */
export function computeContiguousUnlockedLevel(completedLevels: number[]): number {
  const done = new Set(completedLevels);
  let frontier = 1;
  while (frontier < CAMPAIGN_TOTAL_LEVELS && done.has(frontier)) {
    frontier++;
  }
  return frontier;
}

/**
 * Computes the next unfinished campaign level clamped to 1..100.
 * Never skips past an incomplete locked section; returns 100 when all 100 are complete.
 */
export function computeNextCampaignLevel(
  completedLevels: number[],
  highestUnlocked: number,
): number {
  const done = new Set(completedLevels);
  const safeHigh = clampCampaignLevel(highestUnlocked);
  for (let lv = 1; lv <= safeHigh; lv++) {
    if (!done.has(lv)) return lv;
  }
  // Only advance past safeHigh if the next section boundary is strictly satisfied
  const nextLv = Math.min(CAMPAIGN_TOTAL_LEVELS, safeHigh + 1);
  if (nextLv > safeHigh) {
    const nextSec = getSectionForLevel(nextLv);
    if (isSectionStrictlyUnlocked(nextSec, completedLevels) && !done.has(nextLv)) {
      return nextLv;
    }
  }
  for (let lv = 1; lv <= CAMPAIGN_TOTAL_LEVELS; lv++) {
    const sec = getSectionForLevel(lv);
    if (isSectionStrictlyUnlocked(sec, completedLevels) && !done.has(lv)) {
      return lv;
    }
  }
  return CAMPAIGN_TOTAL_LEVELS;
}

export function sanitizeLevelStats(value: unknown): Record<number, LevelStats> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const result: Record<number, LevelStats> = {};
  for (const [k, raw] of Object.entries(value as Record<string, unknown>)) {
    const level = Number.parseInt(k, 10);
    if (
      !Number.isFinite(level) ||
      level < 1 ||
      level > CAMPAIGN_TOTAL_LEVELS ||
      !raw ||
      typeof raw !== 'object'
    ) {
      continue;
    }
    const obj = raw as Record<string, unknown>;
    const bestTimeSec =
      typeof obj.bestTimeSec === 'number' &&
      Number.isFinite(obj.bestTimeSec) &&
      obj.bestTimeSec >= 0
        ? obj.bestTimeSec
        : null;
    const rawBestHearts = sanitizeNonNegativeInt(obj.bestHearts, 0);
    result[level] = {
      bestTimeSec,
      bestCombo: sanitizeNonNegativeInt(obj.bestCombo, 0),
      completions: sanitizeNonNegativeInt(obj.completions, 0),
      bestHearts: Math.min(3, rawBestHearts),
    };
  }
  return result;
}

export function normalizeProgression(raw: unknown): ProgressionState | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;
  if (obj.version !== 2) return null;

  const completedLevels = sanitizeCompletedLevels(obj.completedLevels);
  const contiguousFrontier = computeContiguousUnlockedLevel(completedLevels);
  const rawHighest = clampCampaignLevel(
    sanitizePositiveInt(obj.highestUnlockedLevel, 1),
  );
  const highestUnlockedLevel = clampCampaignLevel(
    Math.max(1, rawHighest, contiguousFrontier),
  );
  const currentCampaignLevel = computeNextCampaignLevel(
    completedLevels,
    highestUnlockedLevel,
  );

  return {
    version: 2,
    currentCampaignLevel,
    highestUnlockedLevel,
    completedLevels,
    bestComboAll: sanitizeNonNegativeInt(obj.bestComboAll, 0),
    levelStats: sanitizeLevelStats(obj.levelStats),
  };
}

/**
 * Normalizes v2 settings safely. Automatically strips obsolete legacy `theme`
 * properties while preserving sound, haptics, and reduced-motion preferences.
 */
export function normalizeSettings(
  raw: unknown,
  defaultTutorialCompleted = false,
): {
  settings: SettingsState;
  hadLegacyThemeField: boolean;
} | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;
  if (obj.version !== 2) return null;

  return {
    settings: {
      version: 2,
      muted: Boolean(obj.muted),
      hapticsEnabled:
        typeof obj.hapticsEnabled === 'boolean' ? obj.hapticsEnabled : true,
      reducedMotion: Boolean(obj.reducedMotion),
      tutorialCompleted:
        typeof obj.tutorialCompleted === 'boolean'
          ? obj.tutorialCompleted
          : defaultTutorialCompleted,
    },
    hadLegacyThemeField: 'theme' in obj,
  };
}

/**
 * Safe, idempotent migration from legacy snakemaze_*_v1 and earlier v2 schemas.
 * Preserves previously unlocked access without unlocking additional future sections.
 */
export function migrateLegacyStorage(
  legacy: LegacyStorageInput,
  existingProgressionV2: unknown,
  existingSettingsV2: unknown,
): {
  progression: ProgressionState;
  settings: SettingsState;
  migratedProgression: boolean;
  migratedSettings: boolean;
} {
  const validProg = normalizeProgression(existingProgressionV2);
  let progression: ProgressionState;
  let migratedProgression = false;

  if (validProg) {
    progression = validProg;
  } else {
    let parsedCompleted: number[] = [];
    if (legacy.completedRaw) {
      try {
        parsedCompleted = sanitizeCompletedLevels(JSON.parse(legacy.completedRaw));
      } catch {
        parsedCompleted = [];
      }
    }

    const legacyLevel = clampCampaignLevel(
      sanitizePositiveInt(legacy.savedLevelRaw, 1),
    );
    const contiguousFrontier = computeContiguousUnlockedLevel(parsedCompleted);

    // Preserve legacy playable level without allowing out-of-order completions to unlock future sections
    const highestUnlockedLevel = clampCampaignLevel(
      Math.max(1, legacyLevel, contiguousFrontier),
    );
    const currentCampaignLevel = computeNextCampaignLevel(
      parsedCompleted,
      highestUnlockedLevel,
    );
    const bestComboAll = sanitizeNonNegativeInt(legacy.bestComboRaw, 0);

    const levelStats: Record<number, LevelStats> = {};
    for (const lv of parsedCompleted) {
      levelStats[lv] = {
        bestTimeSec: null,
        bestCombo: 0,
        completions: 1,
        bestHearts: 0,
      };
    }

    progression = {
      version: 2,
      currentCampaignLevel,
      highestUnlockedLevel,
      completedLevels: parsedCompleted,
      bestComboAll,
      levelStats,
    };
    migratedProgression = true;
  }

  const hasExistingPlayerProgress =
    progression.completedLevels.length > 0 ||
    progression.highestUnlockedLevel > 1 ||
    progression.bestComboAll > 0;

  const normalized = normalizeSettings(
    existingSettingsV2,
    hasExistingPlayerProgress,
  );
  let settings: SettingsState;
  let migratedSettings = false;

  if (normalized) {
    settings = normalized.settings;
    migratedSettings = normalized.hadLegacyThemeField;
  } else {
    settings = {
      version: 2,
      muted: legacy.mutedRaw === '1',
      hapticsEnabled: true,
      reducedMotion: false,
      tutorialCompleted: hasExistingPlayerProgress,
    };
    migratedSettings = true;
  }

  return {progression, settings, migratedProgression, migratedSettings};
}

export function getLevelState(
  level: number,
  progression: ProgressionState,
): LevelCardState {
  if (progression.completedLevels.includes(level)) {
    return 'completed';
  }
  const sec = getSectionForLevel(level);
  if (!isSectionAccessible(sec, progression)) {
    return 'locked';
  }
  if (level > progression.highestUnlockedLevel) {
    return 'locked';
  }
  if (level === progression.currentCampaignLevel) {
    return 'current';
  }
  return 'unlocked';
}

export function isCampaignComplete(progression: ProgressionState): boolean {
  return progression.completedLevels.length >= CAMPAIGN_TOTAL_LEVELS;
}

export function getCampaignProgress(progression: ProgressionState): {
  completed: number;
  total: number;
  percent: number;
} {
  const completed = progression.completedLevels.length;
  return {
    completed,
    total: CAMPAIGN_TOTAL_LEVELS,
    percent: Math.round((completed / CAMPAIGN_TOTAL_LEVELS) * 100),
  };
}

export function getChapterProgress(
  chapterId: number,
  progression: ProgressionState,
): {completed: number; total: number; percent: number} {
  const safeId = Math.max(1, Math.min(CHAPTERS.length, Math.floor(chapterId)));
  const chapter = CHAPTERS[safeId - 1];
  const done = progression.completedLevels.filter(
    (lv) => lv >= chapter.startLevel && lv <= chapter.endLevel,
  ).length;
  const total = chapter.endLevel - chapter.startLevel + 1;
  return {
    completed: done,
    total,
    percent: Math.round((done / total) * 100),
  };
}

/**
 * Chapter unlock helper aligned with strict Phase 03.1 section progression
 * (preserves legacy access via highestUnlockedLevel without unlocking future sections).
 */
export function isChapterUnlocked(
  chapterId: number,
  progression: ProgressionState,
): boolean {
  return isSectionAccessible(chapterId, progression);
}

export function completeCampaignLevel(
  prev: ProgressionState,
  level: number,
  elapsedSec: number,
  levelBestCombo: number,
  remainingHearts = 0,
): ProgressionState {
  const safeLevel = clampCampaignLevel(level);
  const safeElapsed = Math.max(0, Number.isFinite(elapsedSec) ? elapsedSec : 0);
  const safeCombo = Math.max(0, Math.floor(levelBestCombo));
  const safeHearts = Math.max(0, Math.min(3, Math.floor(remainingHearts)));

  const completedSet = new Set(prev.completedLevels);
  completedSet.add(safeLevel);
  const completedLevels = Array.from(completedSet).sort((a, b) => a - b);

  // Strict section gating: never cross a section boundary unless EVERY level in
  // the current and all preceding sections is completed.
  const sec = getSectionForLevel(safeLevel);
  const {endLevel: secEnd} = getSectionRange(sec);
  let nextUnlockCandidate = Math.min(secEnd, safeLevel + 1);

  if (sec < TOTAL_SECTIONS && isSectionStrictlyUnlocked(sec + 1, completedLevels)) {
    const nextSecStart = getSectionRange(sec + 1).startLevel;
    nextUnlockCandidate = Math.max(nextUnlockCandidate, nextSecStart);
  }

  // Also check if finishing a gap in an earlier section unlocks the frontier
  const contiguousFrontier = computeContiguousUnlockedLevel(completedLevels);
  const highestUnlockedLevel = clampCampaignLevel(
    Math.max(prev.highestUnlockedLevel, nextUnlockCandidate, contiguousFrontier),
  );
  const currentCampaignLevel = computeNextCampaignLevel(
    completedLevels,
    highestUnlockedLevel,
  );

  const prevStat = prev.levelStats[safeLevel];
  const nextBestTime =
    prevStat?.bestTimeSec === null || prevStat?.bestTimeSec === undefined
      ? safeElapsed
      : Math.min(prevStat.bestTimeSec, safeElapsed);

  const levelStats: Record<number, LevelStats> = {
    ...prev.levelStats,
    [safeLevel]: {
      bestTimeSec: nextBestTime,
      bestCombo: Math.max(prevStat?.bestCombo ?? 0, safeCombo),
      completions: (prevStat?.completions ?? 0) + 1,
      bestHearts: Math.max(prevStat?.bestHearts ?? 0, safeHearts),
    },
  };

  return {
    version: 2,
    currentCampaignLevel,
    highestUnlockedLevel,
    completedLevels,
    bestComboAll: Math.max(prev.bestComboAll, safeCombo),
    levelStats,
  };
}

export function getInitialVisibleLevelCount(progression: ProgressionState): number {
  const maxNeeded = Math.max(progression.highestUnlockedLevel, INITIAL_VISIBLE_LEVELS);
  return Math.min(
    CAMPAIGN_TOTAL_LEVELS,
    Math.ceil(maxNeeded / LEVEL_BATCH_SIZE) * LEVEL_BATCH_SIZE,
  );
}
