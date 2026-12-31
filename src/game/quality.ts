export type AdaptiveQualityTier = 'high' | 'balanced' | 'low';

export interface VisualQualityProfile {
  tier: AdaptiveQualityTier;
  particleDprCap: number;
  tileBurstDots: number;
  confettiCount: number;
  allowBackdropBlur: boolean;
  allowAmbientDrift: boolean;
}

export const VISUAL_QUALITY_PROFILES: Readonly<
  Record<AdaptiveQualityTier, VisualQualityProfile>
> = {
  high: {
    tier: 'high',
    particleDprCap: 2,
    tileBurstDots: 8,
    confettiCount: 54,
    allowBackdropBlur: true,
    allowAmbientDrift: true,
  },
  balanced: {
    tier: 'balanced',
    particleDprCap: 1.5,
    tileBurstDots: 5,
    confettiCount: 32,
    allowBackdropBlur: true,
    allowAmbientDrift: true,
  },
  low: {
    tier: 'low',
    particleDprCap: 1,
    tileBurstDots: 3,
    confettiCount: 18,
    allowBackdropBlur: false,
    allowAmbientDrift: false,
  },
};

const SLOW_FRAME_THRESHOLD_MS = 28;
const FAST_FRAME_THRESHOLD_MS = 18.5;
const SPIKE_IGNORE_MS = 120;
const DOWNGRADE_CONSECUTIVE_FRAMES = 6;
const UPGRADE_CONSECUTIVE_FRAMES = 90;
const DOWNGRADE_COOLDOWN_MS = 2500;
const UPGRADE_COOLDOWN_MS = 8000;

let currentTier: AdaptiveQualityTier = 'high';
let consecutiveSlow = 0;
let consecutiveFast = 0;
let lastTransitionMs = -10000;

const listeners = new Set<(tier: AdaptiveQualityTier) => void>();

function syncDocumentQualityAttr(tier: AdaptiveQualityTier): void {
  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.dataset.visualQuality = tier;
  }
}

function setTierInternal(next: AdaptiveQualityTier, nowMs: number): boolean {
  if (next === currentTier) return false;
  currentTier = next;
  consecutiveSlow = 0;
  consecutiveFast = 0;
  lastTransitionMs = nowMs;
  syncDocumentQualityAttr(next);
  listeners.forEach((cb) => {
    try {
      cb(next);
    } catch {
      // Ignore subscriber errors
    }
  });
  return true;
}

export function getVisualQualityTier(): AdaptiveQualityTier {
  return currentTier;
}

export function getVisualQualityProfile(
  tier: AdaptiveQualityTier = currentTier,
): VisualQualityProfile {
  return VISUAL_QUALITY_PROFILES[tier];
}

export function subscribeVisualQuality(
  listener: (tier: AdaptiveQualityTier) => void,
): () => void {
  listeners.add(listener);
  syncDocumentQualityAttr(currentTier);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Feeds measured animation-frame deltas from active canvas/board loops.
 * Uses hysteresis and cooldowns to step quality cleanly without oscillation
 * and ignores background-resume pauses (>120ms).
 */
export function reportAnimationFrameDelta(
  frameMs: number,
  nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now(),
): AdaptiveQualityTier {
  if (!Number.isFinite(frameMs) || frameMs <= 0 || frameMs > SPIKE_IGNORE_MS) {
    return currentTier;
  }
  if (typeof document !== 'undefined' && document.hidden) {
    return currentTier;
  }

  if (frameMs >= SLOW_FRAME_THRESHOLD_MS) {
    consecutiveSlow += 1;
    consecutiveFast = 0;
    if (
      consecutiveSlow >= DOWNGRADE_CONSECUTIVE_FRAMES &&
      nowMs - lastTransitionMs >= DOWNGRADE_COOLDOWN_MS
    ) {
      if (currentTier === 'high') {
        setTierInternal('balanced', nowMs);
      } else if (currentTier === 'balanced') {
        setTierInternal('low', nowMs);
      }
    }
  } else if (frameMs <= FAST_FRAME_THRESHOLD_MS) {
    consecutiveFast += 1;
    consecutiveSlow = Math.max(0, consecutiveSlow - 1);
    if (
      currentTier !== 'high' &&
      consecutiveFast >= UPGRADE_CONSECUTIVE_FRAMES &&
      nowMs - lastTransitionMs >= UPGRADE_COOLDOWN_MS
    ) {
      if (currentTier === 'low') {
        setTierInternal('balanced', nowMs);
      } else if (currentTier === 'balanced') {
        setTierInternal('high', nowMs);
      }
    }
  } else {
    consecutiveSlow = Math.max(0, consecutiveSlow - 1);
  }

  return currentTier;
}

export function resetVisualQualityForTests(): void {
  currentTier = 'high';
  consecutiveSlow = 0;
  consecutiveFast = 0;
  lastTransitionMs = -10000;
  syncDocumentQualityAttr('high');
}

export function setVisualQualityTierForTests(tier: AdaptiveQualityTier): void {
  setTierInternal(tier, 0);
}
