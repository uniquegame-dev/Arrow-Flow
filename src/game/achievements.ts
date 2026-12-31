import {CAMPAIGN_TOTAL_LEVELS} from './campaign';
import {computeDailyStreaks, getUtcDateKey} from './daily';
import {DailyStorageState, ModeStatsState} from './modeStorage';
import {GameMode} from './modes';
import {isSectionComplete, ProgressionState} from './progression';
import {
  countUniquePuzzlesCompletedAllModes,
  RecordsState,
} from './records';
import {
  getBrowserStorage,
  PHASE06_STORAGE_KEYS,
  safeGet,
  safeParseJson,
  safeSet,
  StorageLike,
} from './storage';

export type AchievementCategory =
  | 'campaign'
  | 'gameplay'
  | 'combo'
  | 'daily'
  | 'zen'
  | 'freeplay';

export const ACHIEVEMENT_CATEGORIES: ReadonlyArray<{
  id: AchievementCategory;
  label: string;
}> = [
  {id: 'campaign', label: 'Campaign Progress'},
  {id: 'gameplay', label: 'Gameplay Mastery'},
  {id: 'combo', label: 'Combo Flow'},
  {id: 'daily', label: 'Daily Puzzle'},
  {id: 'zen', label: 'Zen Mode'},
  {id: 'freeplay', label: 'Free Play'},
];

export type AchievementIconKey =
  | 'flag'
  | 'award'
  | 'compass'
  | 'layers'
  | 'crown'
  | 'heart'
  | 'shield'
  | 'lightbulb'
  | 'zap'
  | 'puzzle'
  | 'flame'
  | 'calendar'
  | 'leaf'
  | 'wind'
  | 'sparkles'
  | 'shapes'
  | 'trophy';

export interface AchievementEvalContext {
  progression: ProgressionState;
  modeStats: ModeStatsState;
  dailyState: DailyStorageState;
  records: RecordsState;
  todayUtcKey: string;
}

export interface AchievementEvaluation {
  unlocked: boolean;
  progress: number;
  target: number;
}

export interface AchievementDefinition {
  id: string;
  name: string;
  description: string;
  category: AchievementCategory;
  icon: AchievementIconKey;
  modes: ReadonlyArray<GameMode>;
  target: number;
  evaluate: (ctx: AchievementEvalContext) => AchievementEvaluation;
}

export interface UnlockedAchievementRecord {
  id: string;
  unlockedAt: string;
  notified: boolean;
  retroactive?: boolean;
}

export interface AchievementsState {
  version: 1;
  unlocked: Record<string, UnlockedAchievementRecord>;
}

export const TOTAL_ACHIEVEMENTS = 30;

function sectionCompletedCount(
  sectionId: number,
  completedLevels: ReadonlyArray<number>,
): number {
  const start = (sectionId - 1) * 20 + 1;
  const end = sectionId * 20;
  let count = 0;
  const done = new Set(completedLevels);
  for (let lv = start; lv <= end; lv++) {
    if (done.has(lv)) count++;
  }
  return count;
}

export const ACHIEVEMENT_CATALOG: ReadonlyArray<AchievementDefinition> = [
  // A. Campaign Progress (7)
  {
    id: 'first_step',
    name: 'First Step',
    description: 'Complete Campaign Level 1.',
    category: 'campaign',
    icon: 'flag',
    modes: ['campaign'],
    target: 1,
    evaluate: ({progression}) => {
      const done = progression.completedLevels.includes(1);
      return {unlocked: done, progress: done ? 1 : 0, target: 1};
    },
  },
  {
    id: 'section_1_master',
    name: 'Warmup Complete',
    description: 'Complete all 20 levels in Section 1.',
    category: 'campaign',
    icon: 'layers',
    modes: ['campaign'],
    target: 20,
    evaluate: ({progression}) => {
      const count = sectionCompletedCount(1, progression.completedLevels);
      return {
        unlocked: isSectionComplete(1, progression.completedLevels),
        progress: count,
        target: 20,
      };
    },
  },
  {
    id: 'section_2_master',
    name: 'Turning Point',
    description: 'Complete all 20 levels in Section 2.',
    category: 'campaign',
    icon: 'compass',
    modes: ['campaign'],
    target: 20,
    evaluate: ({progression}) => {
      const count = sectionCompletedCount(2, progression.completedLevels);
      return {
        unlocked: isSectionComplete(2, progression.completedLevels),
        progress: count,
        target: 20,
      };
    },
  },
  {
    id: 'halfway_there',
    name: 'Halfway Flow',
    description: 'Complete 50 Campaign levels.',
    category: 'campaign',
    icon: 'award',
    modes: ['campaign'],
    target: 50,
    evaluate: ({progression}) => {
      const count = progression.completedLevels.length;
      return {
        unlocked: count >= 50,
        progress: Math.min(50, count),
        target: 50,
      };
    },
  },
  {
    id: 'section_3_master',
    name: 'Pattern Seeker',
    description: 'Complete all 20 levels in Section 3.',
    category: 'campaign',
    icon: 'layers',
    modes: ['campaign'],
    target: 20,
    evaluate: ({progression}) => {
      const count = sectionCompletedCount(3, progression.completedLevels);
      return {
        unlocked: isSectionComplete(3, progression.completedLevels),
        progress: count,
        target: 20,
      };
    },
  },
  {
    id: 'section_4_master',
    name: 'Labyrinth Weaver',
    description: 'Complete all 20 levels in Section 4.',
    category: 'campaign',
    icon: 'compass',
    modes: ['campaign'],
    target: 20,
    evaluate: ({progression}) => {
      const count = sectionCompletedCount(4, progression.completedLevels);
      return {
        unlocked: isSectionComplete(4, progression.completedLevels),
        progress: count,
        target: 20,
      };
    },
  },
  {
    id: 'campaign_champion',
    name: 'Campaign Champion',
    description: 'Complete all 100 Campaign levels.',
    category: 'campaign',
    icon: 'crown',
    modes: ['campaign'],
    target: CAMPAIGN_TOTAL_LEVELS,
    evaluate: ({progression}) => {
      const count = progression.completedLevels.length;
      return {
        unlocked: count >= CAMPAIGN_TOTAL_LEVELS,
        progress: Math.min(CAMPAIGN_TOTAL_LEVELS, count),
        target: CAMPAIGN_TOTAL_LEVELS,
      };
    },
  },

  // B. Gameplay Mastery (7)
  {
    id: 'first_perfect',
    name: 'Clean Sweep',
    description: 'Finish a Campaign, Daily, or Free Play puzzle with all 3 hearts.',
    category: 'gameplay',
    icon: 'heart',
    modes: ['campaign', 'daily', 'freeplay'],
    target: 1,
    evaluate: ({records}) => {
      const count = records.perfectClearKeys.length;
      return {unlocked: count >= 1, progress: Math.min(1, count), target: 1};
    },
  },
  {
    id: 'five_perfects',
    name: 'Steady Hand',
    description: 'Finish 5 unique puzzles without losing a heart.',
    category: 'gameplay',
    icon: 'shield',
    modes: ['campaign', 'daily', 'freeplay'],
    target: 5,
    evaluate: ({records}) => {
      const count = records.perfectClearKeys.length;
      return {unlocked: count >= 5, progress: Math.min(5, count), target: 5};
    },
  },
  {
    id: 'ten_perfects',
    name: 'Unbreakable',
    description: 'Finish 10 unique puzzles without losing a heart.',
    category: 'gameplay',
    icon: 'shield',
    modes: ['campaign', 'daily', 'freeplay'],
    target: 10,
    evaluate: ({records}) => {
      const count = records.perfectClearKeys.length;
      return {unlocked: count >= 10, progress: Math.min(10, count), target: 10};
    },
  },
  {
    id: 'no_help_needed',
    name: 'No Help Needed',
    description: 'Solve a finite-hint puzzle without using a hint.',
    category: 'gameplay',
    icon: 'lightbulb',
    modes: ['campaign', 'daily', 'freeplay'],
    target: 1,
    evaluate: ({records}) => {
      const count = records.hintFreeKeys.length;
      return {unlocked: count >= 1, progress: Math.min(1, count), target: 1};
    },
  },
  {
    id: 'independent_solver',
    name: 'Independent Solver',
    description: 'Solve 10 unique finite-hint puzzles without using hints.',
    category: 'gameplay',
    icon: 'lightbulb',
    modes: ['campaign', 'daily', 'freeplay'],
    target: 10,
    evaluate: ({records}) => {
      const count = records.hintFreeKeys.length;
      return {unlocked: count >= 10, progress: Math.min(10, count), target: 10};
    },
  },
  {
    id: 'quick_thinker',
    name: 'Quick Thinker',
    description: 'Clear a Campaign puzzle of 10+ arrows in 15 seconds or under.',
    category: 'gameplay',
    icon: 'zap',
    modes: ['campaign'],
    target: 1,
    evaluate: ({records}) => ({
      unlocked: records.campaignQuickClearEarned,
      progress: records.campaignQuickClearEarned ? 1 : 0,
      target: 1,
    }),
  },
  {
    id: 'puzzle_enthusiast',
    name: 'Dedicated Solver',
    description: 'Complete 25 unique puzzles across any game mode.',
    category: 'gameplay',
    icon: 'puzzle',
    modes: ['campaign', 'zen', 'daily', 'freeplay'],
    target: 25,
    evaluate: ({progression, records, modeStats, dailyState}) => {
      const count = countUniquePuzzlesCompletedAllModes(
        progression,
        records,
        modeStats,
        dailyState,
      );
      return {unlocked: count >= 25, progress: Math.min(25, count), target: 25};
    },
  },

  // C. Combo Achievements (4)
  {
    id: 'combo_starter',
    name: 'Smooth Rhythm',
    description: 'Reach a 5× combo chain in one puzzle.',
    category: 'combo',
    icon: 'flame',
    modes: ['campaign', 'daily', 'freeplay'],
    target: 5,
    evaluate: ({progression, records}) => {
      const best = Math.max(progression.bestComboAll, records.crossModeBestCombo);
      return {unlocked: best >= 5, progress: Math.min(5, best), target: 5};
    },
  },
  {
    id: 'combo_flow',
    name: 'In the Flow',
    description: 'Reach an 8× combo chain in one puzzle.',
    category: 'combo',
    icon: 'flame',
    modes: ['campaign', 'daily', 'freeplay'],
    target: 8,
    evaluate: ({progression, records}) => {
      const best = Math.max(progression.bestComboAll, records.crossModeBestCombo);
      return {unlocked: best >= 8, progress: Math.min(8, best), target: 8};
    },
  },
  {
    id: 'combo_cascade',
    name: 'Cascade',
    description: 'Reach a 12× combo chain in one puzzle.',
    category: 'combo',
    icon: 'zap',
    modes: ['campaign', 'daily', 'freeplay'],
    target: 12,
    evaluate: ({progression, records}) => {
      const best = Math.max(progression.bestComboAll, records.crossModeBestCombo);
      return {unlocked: best >= 12, progress: Math.min(12, best), target: 12};
    },
  },
  {
    id: 'combo_unstoppable',
    name: 'Unstoppable',
    description: 'Reach a 20× combo chain in one puzzle.',
    category: 'combo',
    icon: 'trophy',
    modes: ['campaign', 'daily', 'freeplay'],
    target: 20,
    evaluate: ({progression, records}) => {
      const best = Math.max(progression.bestComboAll, records.crossModeBestCombo);
      return {unlocked: best >= 20, progress: Math.min(20, best), target: 20};
    },
  },

  // D. Daily Puzzle (6)
  {
    id: 'daily_first',
    name: 'Daily Challenger',
    description: 'Complete your first Daily Puzzle.',
    category: 'daily',
    icon: 'calendar',
    modes: ['daily'],
    target: 1,
    evaluate: ({dailyState, records}) => {
      const count = Math.max(
        dailyState.totalCompletedDays,
        records.dailyCompletedDates.length,
      );
      return {unlocked: count >= 1, progress: Math.min(1, count), target: 1};
    },
  },
  {
    id: 'daily_streak_3',
    name: 'Three-Day Spark',
    description: 'Reach a 3-day UTC Daily Puzzle streak.',
    category: 'daily',
    icon: 'flame',
    modes: ['daily'],
    target: 3,
    evaluate: ({records, dailyState, todayUtcKey}) => {
      const dates = collectAllDailyDates(records, dailyState);
      const longest = computeDailyStreaks(dates, todayUtcKey).longestStreak;
      return {unlocked: longest >= 3, progress: Math.min(3, longest), target: 3};
    },
  },
  {
    id: 'daily_streak_7',
    name: 'Weekly Rhythm',
    description: 'Reach a 7-day UTC Daily Puzzle streak.',
    category: 'daily',
    icon: 'flame',
    modes: ['daily'],
    target: 7,
    evaluate: ({records, dailyState, todayUtcKey}) => {
      const dates = collectAllDailyDates(records, dailyState);
      const longest = computeDailyStreaks(dates, todayUtcKey).longestStreak;
      return {unlocked: longest >= 7, progress: Math.min(7, longest), target: 7};
    },
  },
  {
    id: 'daily_streak_14',
    name: 'Fortnight Focus',
    description: 'Reach a 14-day UTC Daily Puzzle streak.',
    category: 'daily',
    icon: 'flame',
    modes: ['daily'],
    target: 14,
    evaluate: ({records, dailyState, todayUtcKey}) => {
      const dates = collectAllDailyDates(records, dailyState);
      const longest = computeDailyStreaks(dates, todayUtcKey).longestStreak;
      return {unlocked: longest >= 14, progress: Math.min(14, longest), target: 14};
    },
  },
  {
    id: 'daily_streak_30',
    name: 'Monthly Habit',
    description: 'Reach a 30-day UTC Daily Puzzle streak.',
    category: 'daily',
    icon: 'crown',
    modes: ['daily'],
    target: 30,
    evaluate: ({records, dailyState, todayUtcKey}) => {
      const dates = collectAllDailyDates(records, dailyState);
      const longest = computeDailyStreaks(dates, todayUtcKey).longestStreak;
      return {unlocked: longest >= 30, progress: Math.min(30, longest), target: 30};
    },
  },
  {
    id: 'daily_total_10',
    name: 'Daily Regular',
    description: 'Complete 10 unique Daily Puzzles total.',
    category: 'daily',
    icon: 'calendar',
    modes: ['daily'],
    target: 10,
    evaluate: ({dailyState, records}) => {
      const count = Math.max(
        dailyState.totalCompletedDays,
        records.dailyCompletedDates.length,
      );
      return {unlocked: count >= 10, progress: Math.min(10, count), target: 10};
    },
  },

  // E. Zen Mode (3)
  {
    id: 'zen_first',
    name: 'Mindful Start',
    description: 'Complete your first Zen Mode puzzle.',
    category: 'zen',
    icon: 'leaf',
    modes: ['zen'],
    target: 1,
    evaluate: ({modeStats, records}) => {
      const count = Math.max(
        modeStats.zen.puzzlesCompleted,
        records.zenLegacyBaseline + records.zenSolvedKeys.length,
      );
      return {unlocked: count >= 1, progress: Math.min(1, count), target: 1};
    },
  },
  {
    id: 'zen_ten',
    name: 'Calm Mind',
    description: 'Complete 10 Zen Mode puzzles.',
    category: 'zen',
    icon: 'wind',
    modes: ['zen'],
    target: 10,
    evaluate: ({modeStats, records}) => {
      const count = Math.max(
        modeStats.zen.puzzlesCompleted,
        records.zenLegacyBaseline + records.zenSolvedKeys.length,
      );
      return {unlocked: count >= 10, progress: Math.min(10, count), target: 10};
    },
  },
  {
    id: 'zen_hundred_arrows',
    name: 'Flow State',
    description: 'Clear 100 arrows in Zen Mode.',
    category: 'zen',
    icon: 'leaf',
    modes: ['zen'],
    target: 100,
    evaluate: ({modeStats}) => {
      const arrows = modeStats.zen.totalArrowsCleared;
      return {unlocked: arrows >= 100, progress: Math.min(100, arrows), target: 100};
    },
  },

  // F. Free Play (3)
  {
    id: 'freeplay_first',
    name: 'Custom Explorer',
    description: 'Complete your first Free Play puzzle.',
    category: 'freeplay',
    icon: 'sparkles',
    modes: ['freeplay'],
    target: 1,
    evaluate: ({modeStats, records}) => {
      const count = Math.max(
        modeStats.freeplay.puzzlesCompleted,
        records.freeplayLegacyBaseline + records.freeplaySolvedKeys.length,
      );
      return {unlocked: count >= 1, progress: Math.min(1, count), target: 1};
    },
  },
  {
    id: 'shape_explorer',
    name: 'Shape Collector',
    description: 'Complete Free Play puzzles across 5 distinct shapes.',
    category: 'freeplay',
    icon: 'shapes',
    modes: ['freeplay'],
    target: 5,
    evaluate: ({records}) => {
      const count = records.freeplayShapesCompleted.length;
      return {unlocked: count >= 5, progress: Math.min(5, count), target: 5};
    },
  },
  {
    id: 'master_challenge',
    name: 'Master Challenge',
    description: 'Complete a validated Master-difficulty Free Play puzzle.',
    category: 'freeplay',
    icon: 'trophy',
    modes: ['freeplay'],
    target: 1,
    evaluate: ({records}) => ({
      unlocked: records.freeplayValidatedMasterEarned,
      progress: records.freeplayValidatedMasterEarned ? 1 : 0,
      target: 1,
    }),
  },
];

export function collectAllDailyDates(
  records: RecordsState,
  dailyState: DailyStorageState,
): string[] {
  const set = new Set<string>(records.dailyCompletedDates);
  for (const rec of Object.values(dailyState.records)) {
    if (rec.completed) {
      set.add(rec.dateKey);
    }
  }
  return Array.from(set).sort();
}

export interface PlayerTitleMilestone {
  minAchievements: number;
  title: string;
}

export const PLAYER_TITLES: ReadonlyArray<PlayerTitleMilestone> = [
  {minAchievements: 0, title: 'Beginner'},
  {minAchievements: 5, title: 'Puzzle Explorer'},
  {minAchievements: 10, title: 'Path Finder'},
  {minAchievements: 15, title: 'Arrow Expert'},
  {minAchievements: 20, title: 'Maze Master'},
  {minAchievements: 30, title: 'ArrowFlow Legend'},
];

export function getEarnedPlayerTitle(unlockedCount: number): {
  current: PlayerTitleMilestone;
  next: PlayerTitleMilestone | null;
} {
  let current = PLAYER_TITLES[0];
  let next: PlayerTitleMilestone | null = null;
  for (let i = 0; i < PLAYER_TITLES.length; i++) {
    if (unlockedCount >= PLAYER_TITLES[i].minAchievements) {
      current = PLAYER_TITLES[i];
      next = PLAYER_TITLES[i + 1] ?? null;
    }
  }
  return {current, next};
}

export function createDefaultAchievementsState(): AchievementsState {
  return {
    version: 1,
    unlocked: {},
  };
}

const VALID_ACHIEVEMENT_IDS = new Set(ACHIEVEMENT_CATALOG.map((a) => a.id));

export function normalizeAchievementsState(raw: unknown): AchievementsState {
  const fallback = createDefaultAchievementsState();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return fallback;
  const obj = raw as Record<string, unknown>;
  if (obj.version !== 1) return fallback;

  const rawUnlocked =
    obj.unlocked && typeof obj.unlocked === 'object' && !Array.isArray(obj.unlocked)
      ? (obj.unlocked as Record<string, unknown>)
      : {};
  const unlocked: Record<string, UnlockedAchievementRecord> = {};
  for (const [id, item] of Object.entries(rawUnlocked)) {
    if (!VALID_ACHIEVEMENT_IDS.has(id) || !item || typeof item !== 'object' || Array.isArray(item)) {
      continue;
    }
    const rec = item as Record<string, unknown>;
    unlocked[id] = {
      id,
      unlockedAt: typeof rec.unlockedAt === 'string' ? rec.unlockedAt : '',
      notified: typeof rec.notified === 'boolean' ? rec.notified : true,
      retroactive: typeof rec.retroactive === 'boolean' ? rec.retroactive : undefined,
    };
  }
  return {
    version: 1,
    unlocked,
  };
}

export function loadAchievementsState(
  storage: StorageLike | null = getBrowserStorage(),
): {state: AchievementsState; existed: boolean} {
  const raw = safeGet(storage, PHASE06_STORAGE_KEYS.achievements);
  if (!raw) {
    return {state: createDefaultAchievementsState(), existed: false};
  }
  return {
    state: normalizeAchievementsState(safeParseJson(raw)),
    existed: true,
  };
}

export function saveAchievementsState(
  state: AchievementsState,
  storage: StorageLike | null = getBrowserStorage(),
): void {
  safeSet(storage, PHASE06_STORAGE_KEYS.achievements, JSON.stringify(state));
}

/**
 * Evaluates all 30 achievements deterministically and idempotently.
 * - Permanent unlocks: once unlocked, an entry is never revoked unless data is reset.
 * - When `silent` is true (e.g. historical v0.5.0 migration), unlocks are marked
 *   `notified: true, retroactive: true` and `newlyUnlocked` returns empty for notifications
 *   unless caller explicitly checks `unlockedIds`.
 */
export function evaluateAndUnlockAchievements(
  prev: AchievementsState,
  ctx: AchievementEvalContext,
  options?: {nowIso?: string; silent?: boolean},
): {
  nextState: AchievementsState;
  newlyUnlocked: AchievementDefinition[];
  retroactiveIds: string[];
} {
  const nowIso = options?.nowIso ?? new Date().toISOString();
  const silent = Boolean(options?.silent);
  const nextUnlocked: Record<string, UnlockedAchievementRecord> = {...prev.unlocked};
  const newlyUnlocked: AchievementDefinition[] = [];
  const retroactiveIds: string[] = [];

  for (const def of ACHIEVEMENT_CATALOG) {
    if (nextUnlocked[def.id]) {
      continue;
    }
    const res = def.evaluate(ctx);
    if (res.unlocked) {
      nextUnlocked[def.id] = {
        id: def.id,
        unlockedAt: nowIso,
        notified: silent,
        ...(silent ? {retroactive: true} : {}),
      };
      if (silent) {
        retroactiveIds.push(def.id);
      } else {
        newlyUnlocked.push(def);
      }
    }
  }

  if (newlyUnlocked.length === 0 && retroactiveIds.length === 0) {
    return {nextState: prev, newlyUnlocked: [], retroactiveIds: []};
  }

  return {
    nextState: {
      version: 1,
      unlocked: nextUnlocked,
    },
    newlyUnlocked,
    retroactiveIds,
  };
}

export function getAchievementDisplayList(
  state: AchievementsState,
  ctx: Omit<AchievementEvalContext, 'todayUtcKey'> & {todayUtcKey?: string},
): Array<{
  definition: AchievementDefinition;
  unlocked: boolean;
  unlockedAt: string | null;
  progress: number;
  target: number;
}> {
  const todayUtcKey = ctx.todayUtcKey ?? getUtcDateKey();
  const fullCtx: AchievementEvalContext = {...ctx, todayUtcKey};
  return ACHIEVEMENT_CATALOG.map((definition) => {
    const record = state.unlocked[definition.id];
    const evalRes = definition.evaluate(fullCtx);
    const unlocked = Boolean(record) || evalRes.unlocked;
    return {
      definition,
      unlocked,
      unlockedAt: record?.unlockedAt ?? null,
      progress: unlocked ? definition.target : Math.min(definition.target, evalRes.progress),
      target: definition.target,
    };
  });
}
