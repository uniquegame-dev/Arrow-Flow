import {
  AchievementsState,
  collectAllDailyDates,
  createDefaultAchievementsState,
  evaluateAndUnlockAchievements,
  getEarnedPlayerTitle,
  loadAchievementsState,
  PlayerTitleMilestone,
  saveAchievementsState,
  TOTAL_ACHIEVEMENTS,
} from './achievements';
import {CAMPAIGN_TOTAL_LEVELS, CHAPTERS} from './campaign';
import {computeDailyStreaks, DailyStreakSummary, getUtcDateKey} from './daily';
import {DailyStorageState, ModeStatsState} from './modeStorage';
import {
  getCampaignProgress,
  getSectionForLevel,
  ProgressionState,
} from './progression';
import {
  buildInitialRecordsFromV05,
  countUniquePuzzlesCompletedAllModes,
  loadRecordsState,
  RecordsState,
  saveRecordsState,
} from './records';
import {
  getBrowserStorage,
  PHASE06_STORAGE_KEYS,
  safeGet,
  safeParseJson,
  safeSet,
  StorageLike,
} from './storage';

export type PlayerAvatarId =
  | 'compass'
  | 'star'
  | 'flame'
  | 'leaf'
  | 'crown'
  | 'rocket';

export const PLAYER_AVATARS: ReadonlyArray<{
  id: PlayerAvatarId;
  label: string;
  accentColor: string;
  bgColor: string;
}> = [
  {id: 'compass', label: 'Compass', accentColor: '#2563EB', bgColor: '#EFF6FF'},
  {id: 'star', label: 'Star', accentColor: '#D97706', bgColor: '#FFFBEB'},
  {id: 'flame', label: 'Flame', accentColor: '#EA580C', bgColor: '#FFF7ED'},
  {id: 'leaf', label: 'Leaf', accentColor: '#10B981', bgColor: '#ECFDF5'},
  {id: 'crown', label: 'Crown', accentColor: '#7C3AED', bgColor: '#F5F3FF'},
  {id: 'rocket', label: 'Rocket', accentColor: '#0891B2', bgColor: '#ECFEFF'},
];

export const DEFAULT_DISPLAY_NAME = 'Player';
export const MAX_DISPLAY_NAME_LENGTH = 20;

export interface ProfileState {
  version: 1;
  displayName: string;
  avatarId: PlayerAvatarId;
  createdAt: string;
}

const VALID_AVATAR_IDS = new Set<string>(PLAYER_AVATARS.map((a) => a.id));

/**
 * Validates and sanitizes the local display name cleanly:
 * - Strips control/unsafe angle brackets.
 * - Collapses repeated whitespace and trims.
 * - Bounds length to 1..20 chars, falling back to `"Player"` when empty.
 */
export function sanitizeDisplayName(raw: unknown): string {
  if (typeof raw !== 'string') return DEFAULT_DISPLAY_NAME;
  const cleaned = raw
    .replace(/[\u0000-\u001F\u007F<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_DISPLAY_NAME_LENGTH);
  return cleaned.length > 0 ? cleaned : DEFAULT_DISPLAY_NAME;
}

export function createDefaultProfileState(nowIso?: string): ProfileState {
  return {
    version: 1,
    displayName: DEFAULT_DISPLAY_NAME,
    avatarId: 'compass',
    createdAt: nowIso ?? new Date().toISOString(),
  };
}

export function normalizeProfileState(raw: unknown): ProfileState {
  const fallback = createDefaultProfileState();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return fallback;
  const obj = raw as Record<string, unknown>;
  if (obj.version !== 1) return fallback;

  const avatarCandidate = typeof obj.avatarId === 'string' ? obj.avatarId : 'compass';
  const avatarId: PlayerAvatarId = VALID_AVATAR_IDS.has(avatarCandidate)
    ? (avatarCandidate as PlayerAvatarId)
    : 'compass';

  return {
    version: 1,
    displayName: sanitizeDisplayName(obj.displayName),
    avatarId,
    createdAt:
      typeof obj.createdAt === 'string' && obj.createdAt.length > 0
        ? obj.createdAt
        : fallback.createdAt,
  };
}

export function loadProfileState(
  storage: StorageLike | null = getBrowserStorage(),
): {state: ProfileState; existed: boolean} {
  const raw = safeGet(storage, PHASE06_STORAGE_KEYS.profile);
  if (!raw) {
    return {state: createDefaultProfileState(), existed: false};
  }
  return {
    state: normalizeProfileState(safeParseJson(raw)),
    existed: true,
  };
}

export function saveProfileState(
  profile: ProfileState,
  storage: StorageLike | null = getBrowserStorage(),
): void {
  safeSet(storage, PHASE06_STORAGE_KEYS.profile, JSON.stringify(profile));
}

export interface PlayerProfileSummary {
  displayName: string;
  avatarId: PlayerAvatarId;
  title: PlayerTitleMilestone;
  nextTitle: PlayerTitleMilestone | null;
  achievementsUnlocked: number;
  achievementsTotal: number;
  totalPuzzlesCompleted: number;
  campaignCompleted: number;
  campaignTotal: number;
  campaignPercent: number;
  currentSectionId: number;
  currentSectionTitle: string;
  bestComboAllModes: number;
  dailyStreak: DailyStreakSummary;
  zenCompleted: number;
  freeplayCompleted: number;
}

export function derivePlayerProfileSummary(params: {
  profile: ProfileState;
  progression: ProgressionState;
  modeStats: ModeStatsState;
  dailyState: DailyStorageState;
  records: RecordsState;
  achievements: AchievementsState;
  todayUtcKey?: string;
}): PlayerProfileSummary {
  const todayUtcKey = params.todayUtcKey ?? getUtcDateKey();
  const unlockedCount = Object.keys(params.achievements.unlocked).length;
  const {current: title, next: nextTitle} = getEarnedPlayerTitle(unlockedCount);
  const campaign = getCampaignProgress(params.progression);
  const currentSectionId = getSectionForLevel(params.progression.currentCampaignLevel);
  const currentSectionTitle =
    CHAPTERS[currentSectionId - 1]?.name ?? `Section ${currentSectionId}`;

  const allDailyDates = collectAllDailyDates(params.records, params.dailyState);
  const dailyStreak = computeDailyStreaks(allDailyDates, todayUtcKey);

  const totalPuzzlesCompleted = countUniquePuzzlesCompletedAllModes(
    params.progression,
    params.records,
    params.modeStats,
    params.dailyState,
  );

  return {
    displayName: params.profile.displayName,
    avatarId: params.profile.avatarId,
    title,
    nextTitle,
    achievementsUnlocked: unlockedCount,
    achievementsTotal: TOTAL_ACHIEVEMENTS,
    totalPuzzlesCompleted,
    campaignCompleted: campaign.completed,
    campaignTotal: CAMPAIGN_TOTAL_LEVELS,
    campaignPercent: campaign.percent,
    currentSectionId,
    currentSectionTitle,
    bestComboAllModes: Math.max(
      params.progression.bestComboAll,
      params.records.crossModeBestCombo,
    ),
    dailyStreak,
    zenCompleted: Math.max(
      params.modeStats.zen.puzzlesCompleted,
      params.records.zenLegacyBaseline + params.records.zenSolvedKeys.length,
    ),
    freeplayCompleted: Math.max(
      params.modeStats.freeplay.puzzlesCompleted,
      params.records.freeplayLegacyBaseline + params.records.freeplaySolvedKeys.length,
    ),
  };
}

/**
 * Loads Profile, Records, and Achievements safely and performs a one-time
 * quiet, idempotent retroactive migration of provable v0.5.0 history without
 * fabricating unrecorded stats or flooding the player with unlock banners.
 */
export function initializePhase06State(params: {
  progression: ProgressionState;
  modeStats: ModeStatsState;
  dailyState: DailyStorageState;
  todayUtcKey?: string;
  storage?: StorageLike | null;
}): {
  profile: ProfileState;
  records: RecordsState;
  achievements: AchievementsState;
  retroactiveCount: number;
} {
  const storage = params.storage === undefined ? getBrowserStorage() : params.storage;
  const todayUtcKey = params.todayUtcKey ?? getUtcDateKey();

  const loadedProfile = loadProfileState(storage);
  const profile = loadedProfile.state;
  if (!loadedProfile.existed) {
    saveProfileState(profile, storage);
  }

  const loadedRecords = loadRecordsState(storage);
  let records = loadedRecords.state;
  if (!loadedRecords.existed) {
    records = buildInitialRecordsFromV05(
      params.progression,
      params.modeStats,
      params.dailyState,
    );
    saveRecordsState(records, storage);
  }

  const loadedAchievements = loadAchievementsState(storage);
  let achievements: AchievementsState = loadedAchievements.state;
  let retroactiveCount = 0;

  const evalRes = evaluateAndUnlockAchievements(
    achievements,
    {
      progression: params.progression,
      modeStats: params.modeStats,
      dailyState: params.dailyState,
      records,
      todayUtcKey,
    },
    {silent: true},
  );
  if (evalRes.retroactiveIds.length > 0) {
    achievements = evalRes.nextState;
    retroactiveCount = evalRes.retroactiveIds.length;
    saveAchievementsState(achievements, storage);
  } else if (!loadedAchievements.existed) {
    achievements = createDefaultAchievementsState();
    saveAchievementsState(achievements, storage);
  }

  return {
    profile,
    records,
    achievements,
    retroactiveCount,
  };
}
