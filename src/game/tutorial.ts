import {
  buildOccupancyFromSnakes,
  findSnakeBlockerInfo,
  getClearableSnakes,
  isSnakePathClear,
} from './snakeGenerator';
import {SnakeData} from './snakeTypes';

export type TutorialStepNumber = 1 | 2 | 3 | 4 | 5;

export interface TutorialPrompt {
  step: TutorialStepNumber;
  title: string;
  instruction: string;
}

export const TUTORIAL_PROMPTS: Record<TutorialStepNumber, TutorialPrompt> = {
  1: {
    step: 1,
    title: 'Clear an Arrow',
    instruction: 'Tap an arrow to clear it.',
  },
  2: {
    step: 2,
    title: 'Blocked Arrows',
    instruction: 'This arrow is blocked. Clear its path first.',
  },
  3: {
    step: 3,
    title: 'Watch Your Hearts',
    instruction: 'Blocked moves cost a heart.',
  },
  4: {
    step: 4,
    title: 'Use a Hint',
    instruction: 'Tap Hint to highlight a clear arrow without guessing.',
  },
  5: {
    step: 5,
    title: "You're Ready!",
    instruction: 'Finish clearing the remaining arrows to begin.',
  },
};

export interface TutorialTargets {
  step1ClearSnakeId: number | null;
  step2BlockedSnakeId: number | null;
  step2BlockerId: number | null;
  step2BlockerDist: number;
}

export function computeTutorialTargets(
  rows: number,
  cols: number,
  snakes: SnakeData[],
): TutorialTargets {
  const occ = buildOccupancyFromSnakes(rows, cols, snakes);
  const clearable = getClearableSnakes(occ, snakes).sort((a, b) => a.id - b.id);
  const step1Snake = clearable[0] ?? null;

  // Prefer a blocked snake whose path clears cleanly on remaining snakes
  const blocked = snakes
    .filter((s) => !isSnakePathClear(occ, s))
    .sort((a, b) => a.id - b.id);

  let step2Snake: SnakeData | null = blocked[0] ?? null;
  let step2BlockerId: number | null = null;
  let step2BlockerDist = 1;

  if (step2Snake) {
    const info = findSnakeBlockerInfo(occ, step2Snake);
    if (info) {
      step2BlockerId = info.blockerId;
      step2BlockerDist = info.distance;
    }
  }

  return {
    step1ClearSnakeId: step1Snake?.id ?? null,
    step2BlockedSnakeId: step2Snake?.id ?? null,
    step2BlockerId,
    step2BlockerDist,
  };
}

/**
 * Finds the best currently blocked snake for Step 2 after Step 1 cleared a snake.
 */
export function findCurrentTutorialBlockedTarget(
  rows: number,
  cols: number,
  snakes: SnakeData[],
): {snake: SnakeData; blockerId: number; distance: number} | null {
  const occ = buildOccupancyFromSnakes(rows, cols, snakes);
  const blocked = snakes
    .filter((s) => !isSnakePathClear(occ, s))
    .sort((a, b) => a.id - b.id);
  for (const snake of blocked) {
    const info = findSnakeBlockerInfo(occ, snake);
    if (info) {
      return {snake, blockerId: info.blockerId, distance: info.distance};
    }
  }
  return null;
}

export function shouldAutoStartTutorial(params: {
  tutorialCompleted: boolean;
  autostartLevelParam: number | null;
}): boolean {
  if (params.tutorialCompleted) return false;
  if (params.autostartLevelParam !== null && params.autostartLevelParam > 1) {
    return false;
  }
  return true;
}
