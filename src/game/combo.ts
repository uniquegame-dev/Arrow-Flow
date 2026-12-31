import {COMBO_RESET_MS} from './snakeTypes';

export interface ComboMilestone {
  threshold: number;
  label: string;
}

export const COMBO_MILESTONES: ReadonlyArray<ComboMilestone> = [
  {threshold: 3, label: 'Nice!'},
  {threshold: 5, label: 'Great!'},
  {threshold: 8, label: 'Amazing!'},
  {threshold: 12, label: 'Incredible!'},
  {threshold: 20, label: 'Unstoppable!'},
];

export interface ComboChainState {
  combo: number;
  lastClearMs: number;
  bestCombo: number;
  /** Thresholds already triggered during the current active chain so none repeat. */
  triggeredMilestones: number[];
}

export function createComboChainState(): ComboChainState {
  return {
    combo: 0,
    lastClearMs: 0,
    bestCombo: 0,
    triggeredMilestones: [],
  };
}

export function resetComboChain(state: ComboChainState): ComboChainState {
  if (state.combo === 0 && state.triggeredMilestones.length === 0) {
    return state;
  }
  return {
    combo: 0,
    lastClearMs: 0,
    bestCombo: state.bestCombo,
    triggeredMilestones: [],
  };
}

export function getComboMilestoneLabel(combo: number): string | null {
  let matched: string | null = null;
  for (const m of COMBO_MILESTONES) {
    if (combo >= m.threshold) {
      matched = m.label;
    }
  }
  return matched;
}

export interface ComboStepResult {
  nextState: ComboChainState;
  combo: number;
  milestone: ComboMilestone | null;
}

/**
 * Computes next combo step, preserving COMBO_RESET_MS chain timing while
 * triggering each combo milestone at most once per chain.
 */
export function evaluateComboStep(
  prev: ComboChainState,
  nowMs: number,
  resetMs = COMBO_RESET_MS,
): ComboStepResult {
  const withinWindow = prev.lastClearMs > 0 && nowMs - prev.lastClearMs <= resetMs;
  const nextCombo = withinWindow ? prev.combo + 1 : 1;
  const baseTriggered = withinWindow ? prev.triggeredMilestones : [];

  let hitMilestone: ComboMilestone | null = null;
  let nextTriggered = baseTriggered;

  for (const m of COMBO_MILESTONES) {
    if (nextCombo >= m.threshold && !baseTriggered.includes(m.threshold)) {
      hitMilestone = m;
      nextTriggered = [...nextTriggered, m.threshold];
    }
  }

  const nextState: ComboChainState = {
    combo: nextCombo,
    lastClearMs: nowMs,
    bestCombo: Math.max(prev.bestCombo, nextCombo),
    triggeredMilestones: nextTriggered,
  };

  return {
    nextState,
    combo: nextCombo,
    milestone: hitMilestone,
  };
}
