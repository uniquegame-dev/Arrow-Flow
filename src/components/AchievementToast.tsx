import {useEffect} from 'react';
import {X} from 'lucide-react';
import {AchievementDefinition} from '../game/achievements';
import {AchievementGlyph} from './AchievementIcon';

interface AchievementToastProps {
  achievement: AchievementDefinition | null;
  remainingQueueCount: number;
  reducedMotion: boolean;
  onDismiss: () => void;
}

const TOAST_AUTO_DISMISS_MS = 3200;

export function AchievementToast({
  achievement,
  remainingQueueCount,
  reducedMotion,
  onDismiss,
}: AchievementToastProps) {
  useEffect(() => {
    if (!achievement) return;
    const timer = window.setTimeout(onDismiss, TOAST_AUTO_DISMISS_MS);
    return () => window.clearTimeout(timer);
  }, [achievement, onDismiss]);

  if (!achievement) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[85] flex justify-center px-3"
      style={{paddingTop: 'max(0.75rem, env(safe-area-inset-top))'}}
      aria-live="polite"
      data-testid="achievement-toast-container"
    >
      <div
        role="status"
        data-testid="achievement-toast"
        className={`pointer-events-auto flex w-full max-w-[368px] items-center gap-3 rounded-2xl border border-[#FDE68A] bg-white/98 px-3.5 py-2.5 shadow-[0_14px_34px_rgba(180,83,9,0.16)] ${
          reducedMotion ? '' : 'af-banner-pop'
        }`}
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFFBEB] text-[#D97706]">
          <AchievementGlyph icon={achievement.icon} className="h-5 w-5" />
        </div>

        <div className="min-w-0 flex-1 text-left">
          <div className="flex items-center gap-1.5 text-[10px] font-extrabold tracking-wide text-[#B45309] uppercase">
            <span>Achievement Unlocked!</span>
            {remainingQueueCount > 0 && (
              <span className="text-[#7A8294] tabular-nums">
                +{remainingQueueCount} more
              </span>
            )}
          </div>
          <div
            className="truncate text-sm font-black text-[#141418]"
            data-testid="achievement-toast-title"
          >
            {achievement.name}
          </div>
          <div className="truncate text-[11px] font-medium text-[#5B6272]">
            {achievement.description}
          </div>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss achievement notification"
          data-testid="achievement-toast-dismiss"
          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#7A8294] transition-colors hover:bg-[#F7F9FC] hover:text-[#141418]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
