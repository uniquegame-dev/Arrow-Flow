export interface AttemptTimerState {
  accumulatedMs: number;
  runningSinceMs: number | null;
  paused: boolean;
}

export function createAttemptTimer(
  nowMs: number,
  startPaused = false,
): AttemptTimerState {
  return {
    accumulatedMs: 0,
    runningSinceMs: startPaused ? null : nowMs,
    paused: startPaused,
  };
}

export function pauseAttemptTimer(
  timer: AttemptTimerState,
  nowMs: number,
): AttemptTimerState {
  if (timer.paused || timer.runningSinceMs === null) {
    return timer.paused ? timer : {...timer, paused: true, runningSinceMs: null};
  }
  const delta = Math.max(0, nowMs - timer.runningSinceMs);
  return {
    accumulatedMs: timer.accumulatedMs + delta,
    runningSinceMs: null,
    paused: true,
  };
}

export function resumeAttemptTimer(
  timer: AttemptTimerState,
  nowMs: number,
): AttemptTimerState {
  if (!timer.paused && timer.runningSinceMs !== null) {
    return timer;
  }
  return {
    accumulatedMs: timer.accumulatedMs,
    runningSinceMs: nowMs,
    paused: false,
  };
}

export function getAttemptElapsedSeconds(
  timer: AttemptTimerState,
  nowMs: number,
): number {
  const activeDelta =
    !timer.paused && timer.runningSinceMs !== null
      ? Math.max(0, nowMs - timer.runningSinceMs)
      : 0;
  return Math.max(0, (timer.accumulatedMs + activeDelta) / 1000);
}
