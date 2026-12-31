import {DifficultyTier} from './difficulty';
import {getClearableSnakes} from './snakeGenerator';
import {SnakeData} from './snakeTypes';

/**
 * Configurable starting hint allowance per difficulty tier.
 * Kept isolated here so campaign/attempt balancing can be tuned cleanly.
 */
export const DIFFICULTY_HINT_ALLOWANCE: Record<DifficultyTier, number> = {
  Easy: 3,
  Medium: 3,
  Hard: 3,
  Expert: 4,
  Master: 4,
};

export function getHintAllowanceForDifficulty(
  tier: DifficultyTier = 'Easy',
): number {
  return DIFFICULTY_HINT_ALLOWANCE[tier] ?? 3;
}

export interface HintAttemptState {
  remaining: number;
  max: number;
  used: number;
}

export function createHintAttemptState(
  tier: DifficultyTier = 'Easy',
): HintAttemptState {
  const max = Math.max(0, getHintAllowanceForDifficulty(tier));
  return {
    remaining: max,
    max,
    used: 0,
  };
}

export type HintRequestStatus =
  | 'revealed'
  | 'already_active'
  | 'exhausted'
  | 'no_valid_target'
  | 'blocked_phase';

export interface HintRequestResult {
  status: HintRequestStatus;
  consumed: boolean;
  target: SnakeData | null;
  state: HintAttemptState;
}

/**
 * Selects the next clearable arrow for the Hint button.
 * - Cycles stably through all currently valid clearable arrows on repeated presses.
 * - Safely returns null when no clearable arrows remain.
 * - Resets to the first valid arrow when the previous hint is gone or no longer clearable.
 */
export function pickNextHintSnake(
  occ: number[][],
  snakes: SnakeData[],
  prevHintId: number | null,
): SnakeData | null {
  if (snakes.length === 0 || occ.length === 0) return null;
  const clearable = getClearableSnakes(occ, snakes).sort((a, b) => a.id - b.id);
  if (clearable.length === 0) return null;
  if (clearable.length === 1 || prevHintId === null) return clearable[0];

  const currentIdx = clearable.findIndex((s) => s.id === prevHintId);
  if (currentIdx === -1) return clearable[0];
  return clearable[(currentIdx + 1) % clearable.length];
}

/**
 * Evaluates a player's hint request with full allowance, deduplication, and
 * tutorial isolation guarantees.
 *
 * Rules:
 * - Does not consume a hint if the game is not active, the board is empty,
 *   no valid target exists, hints are exhausted, or the only valid target is
 *   already highlighted (same hint active).
 * - Tutorial mode demonstrates a valid hint without consuming any hint.
 * - Revealing a valid NEW target deducts 1 hint.
 */
export function requestHint(params: {
  isPlaying: boolean;
  occ: number[][];
  snakes: SnakeData[];
  currentHintId: number | null;
  hintState: HintAttemptState;
  isTutorialFree?: boolean;
  isUnlimited?: boolean;
}): HintRequestResult {
  const {
    isPlaying,
    occ,
    snakes,
    currentHintId,
    hintState,
    isTutorialFree = false,
    isUnlimited = false,
  } = params;
  const bypassAllowance = isTutorialFree || isUnlimited;

  if (!isPlaying || snakes.length === 0 || occ.length === 0) {
    return {
      status: !isPlaying ? 'blocked_phase' : 'no_valid_target',
      consumed: false,
      target: null,
      state: hintState,
    };
  }

  if (!bypassAllowance && hintState.remaining <= 0) {
    return {
      status: 'exhausted',
      consumed: false,
      target: null,
      state: hintState,
    };
  }

  const nextTarget = pickNextHintSnake(occ, snakes, currentHintId);
  if (!nextTarget) {
    return {
      status: 'no_valid_target',
      consumed: false,
      target: null,
      state: hintState,
    };
  }

  if (currentHintId !== null && nextTarget.id === currentHintId) {
    return {
      status: 'already_active',
      consumed: false,
      target: nextTarget,
      state: hintState,
    };
  }

  if (bypassAllowance) {
    return {
      status: 'revealed',
      consumed: false,
      target: nextTarget,
      state: hintState,
    };
  }

  return {
    status: 'revealed',
    consumed: true,
    target: nextTarget,
    state: {
      remaining: Math.max(0, hintState.remaining - 1),
      max: hintState.max,
      used: hintState.used + 1,
    },
  };
}
