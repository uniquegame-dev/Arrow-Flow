import {DifficultyTier} from './difficulty';
import {ShapeId} from './shapeLibrary';

export type GameMode = 'campaign' | 'zen' | 'daily' | 'freeplay';

export type PuzzleSourceType =
  | 'campaign_catalog'
  | 'runtime_zen'
  | 'runtime_daily_utc'
  | 'runtime_freeplay';

export type NextPuzzleBehavior =
  | 'next_campaign_level'
  | 'generate_fresh_zen'
  | 'none_daily_single'
  | 'generate_fresh_freeplay';

export interface GameModeConfig {
  id: GameMode;
  displayName: string;
  accentColor: string;
  accentSoft: string;
  puzzleSource: PuzzleSourceType;
  difficultyRules: string;
  heartAllowance: number | null;
  unlimitedHints: boolean;
  showTimer: boolean;
  comboEnabled: boolean;
  completionDestination: GameMode;
  restartBehavior: 'confirm_when_progressed' | 'restore_current_seed';
  nextPuzzleBehavior: NextPuzzleBehavior;
  persistenceKey: string;
}

export const GAME_MODE_CONFIGS: Readonly<Record<GameMode, GameModeConfig>> = {
  campaign: {
    id: 'campaign',
    displayName: 'Campaign',
    accentColor: '#2563EB',
    accentSoft: '#EFF6FF',
    puzzleSource: 'campaign_catalog',
    difficultyRules: '100 curated campaign levels across 5 progressive chapters',
    heartAllowance: 3,
    unlimitedHints: false,
    showTimer: true,
    comboEnabled: true,
    completionDestination: 'campaign',
    restartBehavior: 'confirm_when_progressed',
    nextPuzzleBehavior: 'next_campaign_level',
    persistenceKey: 'snakemaze_progression_v2',
  },
  zen: {
    id: 'zen',
    displayName: 'Zen Mode',
    accentColor: '#10B981',
    accentSoft: '#ECFDF5',
    puzzleSource: 'runtime_zen',
    difficultyRules: 'Easy to Medium relaxing endless puzzles with open paths',
    heartAllowance: null,
    unlimitedHints: true,
    showTimer: false,
    comboEnabled: false,
    completionDestination: 'zen',
    restartBehavior: 'restore_current_seed',
    nextPuzzleBehavior: 'generate_fresh_zen',
    persistenceKey: 'arrowflow_modes_v1',
  },
  daily: {
    id: 'daily',
    displayName: 'Daily Puzzle',
    accentColor: '#EA580C',
    accentSoft: '#FFF7ED',
    puzzleSource: 'runtime_daily_utc',
    difficultyRules: 'One deterministic Medium or Hard puzzle per UTC date',
    heartAllowance: 3,
    unlimitedHints: false,
    showTimer: true,
    comboEnabled: true,
    completionDestination: 'daily',
    restartBehavior: 'restore_current_seed',
    nextPuzzleBehavior: 'none_daily_single',
    persistenceKey: 'arrowflow_daily_v1',
  },
  freeplay: {
    id: 'freeplay',
    displayName: 'Free Play',
    accentColor: '#7C3AED',
    accentSoft: '#F5F3FF',
    puzzleSource: 'runtime_freeplay',
    difficultyRules: 'Player-chosen silhouette and Easy through Master difficulty',
    heartAllowance: 3,
    unlimitedHints: false,
    showTimer: true,
    comboEnabled: true,
    completionDestination: 'freeplay',
    restartBehavior: 'restore_current_seed',
    nextPuzzleBehavior: 'generate_fresh_freeplay',
    persistenceKey: 'arrowflow_modes_v1',
  },
};

export function getGameModeConfig(mode: GameMode): GameModeConfig {
  return GAME_MODE_CONFIGS[mode];
}

/**
 * Explicit active session identity kept strictly separate from saved progression.
 * Gameplay never infers the mode from snapshot.level.
 */
export interface GameplaySessionMeta {
  mode: GameMode;
  campaignLevel: number | null;
  seed: number;
  shapeId: ShapeId;
  shapeName: string;
  difficulty: DifficultyTier;
  requestedDifficulty: DifficultyTier;
  dailyDateKey: string | null;
  dailyGeneratorVersion: number | null;
  fallbackUsed: boolean;
  fallbackNotice: string | null;
}

export interface FreePlayConfig {
  shapeChoice: ShapeId | 'random';
  difficulty: DifficultyTier;
}
