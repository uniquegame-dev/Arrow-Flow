import {useEffect, useState} from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Flame,
  Play,
  RotateCcw,
} from 'lucide-react';
import {soundEngine, triggerHapticPreset} from '../game/audio';
import {
  buildSevenDayStreakStrip,
  computeDailyStreaks,
  formatUtcDateLabel,
  getDailyPuzzleSpec,
  getLocalResetTimeDisplay,
  getUtcDateKey,
} from '../game/daily';
import {DailyStorageState} from '../game/modeStorage';
import {ShapeThumbnail} from './ShapeThumbnail';

interface DailyPuzzleScreenProps {
  dateKey: string;
  dailyState: DailyStorageState;
  completedDates: ReadonlyArray<string>;
  hapticsEnabled: boolean;
  onBack: () => void;
  onPlayDaily: (dateKey: string) => void;
}

function formatSeconds(seconds: number | null): string {
  if (seconds === null || !Number.isFinite(seconds)) return '—';
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return m > 0 ? `${m}:${String(s).padStart(2, '0')}` : `${s}s`;
}

export function DailyPuzzleScreen({
  dateKey,
  dailyState,
  completedDates,
  hapticsEnabled,
  onBack,
  onPlayDaily,
}: DailyPuzzleScreenProps) {
  const [resetDisplay, setResetDisplay] = useState<string>(() =>
    getLocalResetTimeDisplay(),
  );

  // Refresh displayed local reset time once per minute cleanly without polluting active gameplay
  useEffect(() => {
    setResetDisplay(getLocalResetTimeDisplay());
    const id = window.setInterval(() => {
      setResetDisplay(getLocalResetTimeDisplay());
    }, 60_000);
    return () => window.clearInterval(id);
  }, [dateKey]);

  const effectiveKey = dateKey || getUtcDateKey();
  const spec = getDailyPuzzleSpec(effectiveKey);
  const record = dailyState.records[effectiveKey];
  const isCompleted = Boolean(record?.completed);
  const dateLabel = formatUtcDateLabel(effectiveKey);
  const streak = computeDailyStreaks(completedDates, effectiveKey);
  const sevenDayStrip = buildSevenDayStreakStrip(completedDates, effectiveKey);

  return (
    <div
      className="relative flex h-dvh w-full flex-col overflow-hidden bg-gradient-to-b from-[#FFF7ED] via-[#FFFDF9] to-[#F8FAFC]"
      data-testid="daily-puzzle-screen"
    >
      {/* Header */}
      <header
        className="flex shrink-0 items-center justify-between border-b border-[#F3E6D8] bg-white/90 pb-3 sm:px-6"
        style={{
          paddingTop: 'max(0.75rem, env(safe-area-inset-top))',
          paddingLeft: 'max(1rem, env(safe-area-inset-left))',
          paddingRight: 'max(1rem, env(safe-area-inset-right))',
        }}
      >
        <button
          type="button"
          onClick={() => {
            soundEngine.unlockFromGesture();
            soundEngine.playButtonPress();
            triggerHapticPreset('button', hapticsEnabled);
            onBack();
          }}
          data-testid="daily-back-button"
          className="flex h-10 items-center gap-1.5 rounded-xl border border-[#E5E9F2] bg-[#F7F9FC] px-3 text-xs font-bold text-[#3B4457] transition-colors hover:bg-[#ECEFF6] hover:text-[#141824] cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Back</span>
        </button>

        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-[#EA580C]" />
          <h1 className="text-base font-black tracking-tight text-[#141824]">
            Daily Puzzle
          </h1>
        </div>

        <div className="w-[72px]" aria-hidden="true" />
      </header>

      {/* Main Content */}
      <main
        className="cw-scroll flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto px-5 py-4"
        style={{paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))'}}
      >
        <div className="w-full max-w-[392px] rounded-[28px] border border-[#F1E2D1] bg-white p-5 text-center shadow-[0_18px_46px_rgba(234,88,12,0.09)] sm:p-6">
          {/* Date & Status */}
          <div className="flex items-center justify-between border-b border-[#F4ECE3] pb-3 text-left">
            <div>
              <p
                className="text-xs font-extrabold tracking-wide text-[#EA580C] uppercase"
                data-testid="daily-date-label"
              >
                {dateLabel}
              </p>
              <p className="text-[11px] font-semibold text-[#7A8294] tabular-nums">
                UTC · {effectiveKey}
              </p>
            </div>
            <div
              className={`flex items-center gap-1.5 text-xs font-extrabold ${
                isCompleted ? 'text-[#059669]' : 'text-[#5B6272]'
              }`}
              data-testid="daily-completion-status"
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                  <span>Solved</span>
                </>
              ) : (
                <span>Unsolved</span>
              )}
            </div>
          </div>

          {/* Silhouette Preview */}
          <div className="my-4 flex flex-col items-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-[#F5E7D9] bg-[#FFF9F3] sm:h-28 sm:w-28">
              <ShapeThumbnail
                shapeId={spec.shapeId}
                color="#EA580C"
                sizeClassName="h-18 w-18 sm:h-20 sm:w-20"
                active
              />
            </div>

            <h2
              className="mt-3 text-xl font-black tracking-tight text-[#141824]"
              data-testid="daily-shape-name"
            >
              {spec.shapeName}
            </h2>
            <p
              className="mt-0.5 text-xs font-bold text-[#EA580C]"
              data-testid="daily-difficulty-label"
            >
              {spec.difficulty} Difficulty
            </p>
          </div>

          {/* Daily Streak Summary & 7-Day UTC Strip */}
          <div
            className="mb-4 border-t border-[#EEF1F7] pt-3.5"
            data-testid="daily-streak-section"
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <div className="flex items-center gap-1.5 text-left">
                <Flame
                  className={`h-4 w-4 ${
                    streak.currentStreak > 0 ? 'text-[#EA580C]' : 'text-[#94A3B8]'
                  }`}
                />
                <span className="text-xs font-extrabold text-[#141418] tabular-nums" data-testid="daily-current-streak">
                  {streak.currentStreak} day{streak.currentStreak === 1 ? '' : 's'} streak
                </span>
              </div>
              <span className="text-[11px] font-bold text-[#7A8294] tabular-nums" data-testid="daily-longest-streak">
                Best {streak.longestStreak}d · {dailyState.totalCompletedDays} solved
              </span>
            </div>

            <div
              className="grid grid-cols-7 gap-1.5"
              aria-label="Past 7 UTC days completion status"
              data-testid="daily-seven-day-strip"
            >
              {sevenDayStrip.map((entry) => {
                const isToday = entry.dateKey === effectiveKey;
                return (
                  <div
                    key={entry.dateKey}
                    data-testid={`daily-strip-${entry.status}`}
                    className={`flex flex-col items-center justify-center rounded-xl border py-1.5 ${
                      entry.completed
                        ? 'border-[#FDBA74] bg-[#FFF7ED] text-[#C2410C]'
                        : isToday
                          ? 'border-[#EA580C] bg-white text-[#141418]'
                          : 'border-[#EEF1F7] bg-[#F8FAFC] text-[#94A3B8]'
                    }`}
                  >
                    <span className="text-[9px] font-bold uppercase">
                      {isToday ? 'Today' : entry.weekdayShort}
                    </span>
                    <span className="mt-0.5 flex h-5 w-5 items-center justify-center text-[11px] font-black tabular-nums">
                      {entry.completed ? (
                        <Check className="h-3.5 w-3.5 stroke-[2.8] text-[#EA580C]" />
                      ) : (
                        entry.dayOfMonth
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Personal Best Strip (clean single surface) */}
          <div className="mb-4 grid grid-cols-2 divide-x divide-[#EEF1F7] border-y border-[#EEF1F7] py-2.5">
            <div className="px-2">
              <div className="flex items-center justify-center gap-1 text-[10px] font-bold tracking-wider text-[#7A8294] uppercase">
                <Clock className="h-3 w-3" />
                <span>Today&apos;s Best</span>
              </div>
              <div
                className="mt-0.5 text-base font-black text-[#141418] tabular-nums"
                data-testid="daily-best-time"
              >
                {formatSeconds(record?.bestTimeSec ?? null)}
              </div>
            </div>
            <div className="px-2">
              <div className="flex items-center justify-center gap-1 text-[10px] font-bold tracking-wider text-[#7A8294] uppercase">
                <Flame className="h-3 w-3" />
                <span>Today&apos;s Combo</span>
              </div>
              <div className="mt-0.5 text-base font-black text-[#10B981] tabular-nums">
                {record && record.bestCombo > 0 ? `${record.bestCombo}×` : '—'}
              </div>
            </div>
          </div>

          {/* Primary Play / Replay Action */}
          <button
            type="button"
            onClick={() => {
              soundEngine.unlockFromGesture();
              soundEngine.playButtonPress();
              triggerHapticPreset('button', hapticsEnabled);
              onPlayDaily(effectiveKey);
            }}
            data-testid="daily-play-button"
            className="flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#EA580C] px-6 py-3 text-sm font-extrabold text-white shadow-[0_4px_0_#C2410C,0_10px_20px_rgba(234,88,12,0.22)] transition-all hover:bg-[#DC4E08] active:translate-y-[2px]"
          >
            {isCompleted ? (
              <>
                <RotateCcw className="h-4 w-4" />
                <span>Replay Today&apos;s Puzzle</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" />
                <span>Play Daily Puzzle</span>
              </>
            )}
          </button>

          <p
            className="mt-3 text-[11px] font-semibold text-[#7A8294]"
            data-testid="daily-reset-time"
          >
            Next puzzle unlocks at {resetDisplay}
          </p>
        </div>
      </main>
    </div>
  );
}
