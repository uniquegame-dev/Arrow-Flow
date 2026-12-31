import {
  AlertTriangle,
  ArrowRight,
  Award,
  Calendar,
  Crown,
  Home,
  LayoutGrid,
  Leaf,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {CAMPAIGN_TOTAL_LEVELS, LEVELS_PER_CHAPTER} from '../game/campaign';
import {formatUtcDateLabel} from '../game/daily';
import {DifficultyTier} from '../game/difficulty';
import {HeartRow} from './HeartIcons';

function UnlockedAchievementSummary({names}: {names?: string[]}) {
  if (!names || names.length === 0) return null;
  const label =
    names.length === 1
      ? `Unlocked: ${names[0]}`
      : `Unlocked ${names.length} achievements · ${names[0]}`;
  return (
    <div
      className="af-banner-pop mt-2.5 inline-flex items-center gap-1.5 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-3 py-1 text-xs font-extrabold text-[#B45309]"
      data-testid="modal-achievement-summary"
    >
      <Award className="h-3.5 w-3.5 shrink-0 text-[#D97706]" />
      <span>{label}</span>
    </div>
  );
}

function formatElapsed(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return m > 0 ? `${m}:${String(s).padStart(2, '0')}` : `${s}s`;
}

interface VictoryModalProps {
  level: number;
  hearts: number;
  maxHearts: number;
  elapsedSeconds: number;
  bestCombo: number;
  isNewBestCombo: boolean;
  unlockedSection?: number | null;
  campaignMilestone?: number | null;
  unlockedAchievementNames?: string[];
  onNext: () => void;
  onReplay: () => void;
  onOpenLevels: () => void;
}

export function VictoryModal({
  level,
  hearts,
  maxHearts,
  elapsedSeconds,
  bestCombo,
  isNewBestCombo,
  unlockedSection = null,
  campaignMilestone = null,
  unlockedAchievementNames,
  onNext,
  onReplay,
  onOpenLevels,
}: VictoryModalProps) {
  const unlockRangeStart = unlockedSection ? (unlockedSection - 1) * LEVELS_PER_CHAPTER + 1 : null;
  const unlockRangeEnd = unlockedSection
    ? Math.min(CAMPAIGN_TOTAL_LEVELS, unlockedSection * LEVELS_PER_CHAPTER)
    : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141418]/26 p-4 backdrop-blur-[2px]"
      style={{
        paddingTop: 'max(1rem, env(safe-area-inset-top))',
        paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`Level ${level} Complete`}
      data-testid="victory-modal"
    >
      <div className="cw-modal-in w-full max-w-[360px] rounded-[28px] border border-[#E5E9F2] bg-white p-6 text-center shadow-[0_20px_52px_rgba(20,20,24,0.16)] sm:p-7">
        {/* Celebration area */}
        <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#10B981]/12"
          />
          <span className="cw-trophy-pop relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10B981] text-white shadow-[0_8px_22px_rgba(16,185,129,0.28)]">
            <Trophy className="h-7 w-7 stroke-[2.2]" />
          </span>
        </div>

        <p className="mb-1 text-[11px] font-bold tracking-[0.08em] text-[#2563EB] uppercase">
          ArrowFlow
        </p>
        <h2 className="text-[26px] leading-tight font-black tracking-tight text-[#141418]">
          {campaignMilestone
            ? `${campaignMilestone} Levels Milestone!`
            : unlockedSection
              ? 'Section Unlocked!'
              : 'Level Complete!'}
        </h2>
        <p className="mt-1 text-sm font-bold text-[#10B981]">
          Level {level}
        </p>

        {campaignMilestone && (
          <div
            className="af-banner-pop mt-2.5 inline-flex items-center gap-1.5 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-1 text-xs font-extrabold text-[#047857] tabular-nums"
            data-testid="campaign-milestone-banner"
          >
            <span>{campaignMilestone} / {CAMPAIGN_TOTAL_LEVELS} Campaign Levels Cleared</span>
          </div>
        )}

        {unlockedSection && unlockRangeStart !== null && unlockRangeEnd !== null && (
          <div
            className="af-banner-pop mt-2.5 inline-flex items-center gap-1.5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1 text-xs font-extrabold text-[#1D4ED8] tabular-nums"
            data-testid="section-unlocked-banner"
          >
            <span>Levels {unlockRangeStart}–{unlockRangeEnd} Unlocked</span>
          </div>
        )}

        <UnlockedAchievementSummary names={unlockedAchievementNames} />

        {/* Clean single-surface performance strip */}
        <div className="my-5 flex flex-col items-center gap-3.5 border-y border-[#EEF1F7] py-4">
          <HeartRow hearts={hearts} maxHearts={maxHearts} justLostIndex={null} />

          <div className="grid w-full grid-cols-2 divide-x divide-[#EEF1F7]">
            <div className="px-3">
              <div className="text-[11px] font-bold tracking-wider text-[#7A8294] uppercase">
                Time
              </div>
              <div className="mt-0.5 text-xl font-black text-[#141418] tabular-nums">
                {formatElapsed(elapsedSeconds)}
              </div>
            </div>
            <div className="px-3">
              <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold tracking-wider text-[#7A8294] uppercase">
                <span>Best Combo</span>
              </div>
              <div
                className="mt-0.5 flex items-center justify-center gap-1.5 text-xl font-black text-[#10B981] tabular-nums"
                data-testid="victory-best-combo"
              >
                <span>{bestCombo}×</span>
                {isNewBestCombo && (
                  <span
                    className="rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[9px] font-extrabold tracking-wide text-[#059669] uppercase"
                    data-testid="victory-new-best"
                  >
                    New Best!
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            data-start="true"
            data-testid="next-level-button"
            onClick={onNext}
            className="flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#10B981] py-3 text-sm font-extrabold text-white shadow-[0_6px_18px_rgba(16,185,129,0.28)] transition-all hover:bg-[#059669] active:scale-[0.98]"
          >
            <span>{unlockedSection ? `Play Level ${unlockRangeStart}` : 'Next Level'}</span>
            <ArrowRight className="h-4 w-4 stroke-[2.5]" />
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onReplay}
              data-testid="victory-replay-button"
              className="flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] py-2.5 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#5B6272]" />
              <span>Replay</span>
            </button>
            <button
              type="button"
              onClick={onOpenLevels}
              data-testid="victory-levels-button"
              className="flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] py-2.5 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]"
            >
              <LayoutGrid className="h-3.5 w-3.5 text-[#5B6272]" />
              <span>Levels</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CampaignCompleteModalProps {
  completedTotal: number;
  hearts: number;
  maxHearts: number;
  elapsedSeconds: number;
  bestCombo: number;
  unlockedAchievementNames?: string[];
  onReplay: () => void;
  onOpenLevels: () => void;
  onHome: () => void;
}

export function CampaignCompleteModal({
  completedTotal,
  hearts,
  maxHearts,
  elapsedSeconds,
  bestCombo,
  unlockedAchievementNames,
  onReplay,
  onOpenLevels,
  onHome,
}: CampaignCompleteModalProps) {
  const allCleared = completedTotal >= CAMPAIGN_TOTAL_LEVELS;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141418]/30 p-4 backdrop-blur-[3px]"
      style={{
        paddingTop: 'max(1rem, env(safe-area-inset-top))',
        paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Campaign Complete"
      data-testid="campaign-complete-modal"
    >
      <div className="cw-modal-in w-full max-w-[372px] rounded-[28px] border border-[#E5E9F2] bg-white p-6 text-center shadow-[0_22px_56px_rgba(20,20,24,0.18)] sm:p-7">
        {/* Grand trophy emblem */}
        <div className="relative mx-auto mb-4 flex h-18 w-18 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#2563EB]/15 via-[#10B981]/15 to-[#F59E0B]/20"
          />
          <span className="cw-trophy-pop relative flex h-15 w-15 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F59E0B] to-[#EA580C] text-white shadow-[0_10px_24px_rgba(234,88,12,0.3)]">
            <Crown className="h-8 w-8 stroke-[2.2]" />
          </span>
        </div>

        <p className="mb-1 text-[11px] font-bold tracking-[0.08em] text-[#2563EB] uppercase">
          ArrowFlow
        </p>
        <h2 className="text-[26px] leading-tight font-black tracking-tight text-[#141418]">
          {allCleared ? 'Campaign Complete!' : 'Finale Cleared!'}
        </h2>
        <p className="mt-1 text-sm font-bold text-[#D97706] tabular-nums">
          Level 100 · {completedTotal} / {CAMPAIGN_TOTAL_LEVELS} Cleared
        </p>

        <UnlockedAchievementSummary names={unlockedAchievementNames} />

        {/* Clean single-surface finale stats */}
        <div className="my-5 flex flex-col items-center gap-3.5 border-y border-[#EEF1F7] py-4">
          <HeartRow hearts={hearts} maxHearts={maxHearts} justLostIndex={null} />

          <div className="grid w-full grid-cols-2 divide-x divide-[#EEF1F7]">
            <div className="px-3">
              <div className="text-[11px] font-bold tracking-wider text-[#7A8294] uppercase">
                Time
              </div>
              <div className="mt-0.5 text-xl font-black text-[#141418] tabular-nums">
                {formatElapsed(elapsedSeconds)}
              </div>
            </div>
            <div className="px-3">
              <div className="text-[11px] font-bold tracking-wider text-[#7A8294] uppercase">
                Best Combo
              </div>
              <div className="mt-0.5 text-xl font-black text-[#10B981] tabular-nums">
                {bestCombo}×
              </div>
            </div>
          </div>
        </div>

        {/* Actions (never offers nonexistent Level 101) */}
        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            data-start="true"
            data-testid="campaign-complete-levels-button"
            onClick={onOpenLevels}
            className="af-btn-primary flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#2563EB] py-3 text-sm font-extrabold text-white transition-all hover:bg-[#1D4ED8]"
          >
            <LayoutGrid className="h-4 w-4" />
            <span>Select Level</span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onReplay}
              data-testid="campaign-complete-replay-button"
              className="flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] py-2.5 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#5B6272]" />
              <span>Replay L100</span>
            </button>
            <button
              type="button"
              onClick={onHome}
              data-testid="campaign-complete-home-button"
              className="flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] py-2.5 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]"
            >
              <Home className="h-3.5 w-3.5 text-[#5B6272]" />
              <span>Home</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ZenCompleteModalProps {
  shapeName: string;
  puzzlesCompleted: number;
  unlockedAchievementNames?: string[];
  onNextPuzzle: () => void;
  onReplay: () => void;
  onHome: () => void;
}

export function ZenCompleteModal({
  shapeName,
  puzzlesCompleted,
  unlockedAchievementNames,
  onNextPuzzle,
  onReplay,
  onHome,
}: ZenCompleteModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141418]/24 p-4 backdrop-blur-[2px]"
      style={{
        paddingTop: 'max(1rem, env(safe-area-inset-top))',
        paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Zen Puzzle Complete"
      data-testid="zen-complete-modal"
    >
      <div className="cw-modal-in w-full max-w-[356px] rounded-[28px] border border-[#D1FAE5] bg-white p-6 text-center shadow-[0_20px_52px_rgba(16,185,129,0.16)] sm:p-7">
        <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#10B981]/12"
          />
          <span className="cw-trophy-pop relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10B981] text-white shadow-[0_8px_22px_rgba(16,185,129,0.28)]">
            <Leaf className="h-7 w-7 stroke-[2.2]" />
          </span>
        </div>

        <p className="mb-1 text-[11px] font-bold tracking-[0.08em] text-[#059669] uppercase">
          Zen Mode
        </p>
        <h2 className="text-[26px] leading-tight font-black tracking-tight text-[#141418]">
          Puzzle Complete!
        </h2>
        <p className="mt-1 text-sm font-semibold text-[#5B6272]">
          {shapeName} · {puzzlesCompleted} cleared in Zen
        </p>

        <UnlockedAchievementSummary names={unlockedAchievementNames} />

        <div className="mt-6 flex flex-col gap-2.5">
          <button
            type="button"
            data-start="true"
            data-testid="zen-next-button"
            onClick={onNextPuzzle}
            className="flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#10B981] py-3 text-sm font-extrabold text-white shadow-[0_6px_18px_rgba(16,185,129,0.28)] transition-all hover:bg-[#059669] active:scale-[0.98]"
          >
            <span>Next Puzzle</span>
            <ArrowRight className="h-4 w-4 stroke-[2.5]" />
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onReplay}
              data-testid="zen-replay-button"
              className="flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] py-2.5 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#5B6272]" />
              <span>Replay</span>
            </button>
            <button
              type="button"
              onClick={onHome}
              data-testid="zen-home-button"
              className="flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] py-2.5 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]"
            >
              <Home className="h-3.5 w-3.5 text-[#5B6272]" />
              <span>Home</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface DailyCompleteModalProps {
  dateKey: string;
  shapeName: string;
  difficulty: DifficultyTier;
  hearts: number;
  maxHearts: number;
  elapsedSeconds: number;
  bestCombo: number;
  isNewPersonalBest: boolean;
  unlockedAchievementNames?: string[];
  onReplay: () => void;
  onHome: () => void;
}

export function DailyCompleteModal({
  dateKey,
  shapeName,
  difficulty,
  hearts,
  maxHearts,
  elapsedSeconds,
  bestCombo,
  isNewPersonalBest,
  unlockedAchievementNames,
  onReplay,
  onHome,
}: DailyCompleteModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141418]/26 p-4 backdrop-blur-[2px]"
      style={{
        paddingTop: 'max(1rem, env(safe-area-inset-top))',
        paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Daily Puzzle Complete"
      data-testid="daily-complete-modal"
    >
      <div className="cw-modal-in w-full max-w-[364px] rounded-[28px] border border-[#F5E0CC] bg-white p-6 text-center shadow-[0_20px_52px_rgba(234,88,12,0.18)] sm:p-7">
        <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#EA580C]/12"
          />
          <span className="cw-trophy-pop relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EA580C] text-white shadow-[0_8px_22px_rgba(234,88,12,0.28)]">
            <Calendar className="h-7 w-7 stroke-[2.2]" />
          </span>
        </div>

        <p className="mb-1 text-[11px] font-bold tracking-[0.08em] text-[#EA580C] uppercase">
          Daily Puzzle · {formatUtcDateLabel(dateKey)}
        </p>
        <h2 className="text-[24px] leading-tight font-black tracking-tight text-[#141418]">
          Daily Puzzle Complete!
        </h2>
        <p className="mt-1 text-sm font-semibold text-[#5B6272]">
          {shapeName} · {difficulty}
        </p>

        {isNewPersonalBest && (
          <div
            className="af-banner-pop mt-2.5 inline-flex items-center gap-1.5 rounded-xl bg-[#FFF7ED] px-3.5 py-1 text-xs font-extrabold text-[#C2410C]"
            data-testid="daily-personal-best"
          >
            <span>Personal Best!</span>
          </div>
        )}

        <UnlockedAchievementSummary names={unlockedAchievementNames} />

        <div className="my-5 flex flex-col items-center gap-3.5 border-y border-[#EEF1F7] py-4">
          <HeartRow hearts={hearts} maxHearts={maxHearts} justLostIndex={null} />

          <div className="grid w-full grid-cols-2 divide-x divide-[#EEF1F7]">
            <div className="px-3">
              <div className="text-[11px] font-bold tracking-wider text-[#7A8294] uppercase">
                Time
              </div>
              <div className="mt-0.5 text-xl font-black text-[#141418] tabular-nums">
                {formatElapsed(elapsedSeconds)}
              </div>
            </div>
            <div className="px-3">
              <div className="text-[11px] font-bold tracking-wider text-[#7A8294] uppercase">
                Best Combo
              </div>
              <div className="mt-0.5 text-xl font-black text-[#10B981] tabular-nums">
                {bestCombo}×
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onReplay}
            data-testid="daily-complete-replay-button"
            className="flex min-h-[48px] cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] py-2.5 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#5B6272]" />
            <span>Replay</span>
          </button>
          <button
            type="button"
            data-start="true"
            onClick={onHome}
            data-testid="daily-complete-home-button"
            className="flex min-h-[48px] cursor-pointer items-center justify-center gap-1.5 rounded-2xl bg-[#EA580C] py-2.5 text-xs font-extrabold text-white shadow-[0_6px_16px_rgba(234,88,12,0.24)] transition-colors hover:bg-[#DC4E08] active:scale-[0.98]"
          >
            <Home className="h-3.5 w-3.5" />
            <span>Home</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface FreePlayCompleteModalProps {
  shapeName: string;
  difficulty: DifficultyTier;
  requestedDifficulty?: DifficultyTier;
  hearts: number;
  maxHearts: number;
  elapsedSeconds: number;
  bestCombo: number;
  isNewPersonalBest: boolean;
  unlockedAchievementNames?: string[];
  onNewPuzzle: () => void;
  onReplay: () => void;
  onChangeSettings: () => void;
  onHome: () => void;
}

export function FreePlayCompleteModal({
  shapeName,
  difficulty,
  requestedDifficulty,
  hearts,
  maxHearts,
  elapsedSeconds,
  bestCombo,
  isNewPersonalBest,
  unlockedAchievementNames,
  onNewPuzzle,
  onReplay,
  onChangeSettings,
  onHome,
}: FreePlayCompleteModalProps) {
  const showRequestedNote =
    requestedDifficulty && requestedDifficulty !== difficulty;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141418]/26 p-4 backdrop-blur-[2px]"
      style={{
        paddingTop: 'max(1rem, env(safe-area-inset-top))',
        paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Free Play Puzzle Complete"
      data-testid="freeplay-complete-modal"
    >
      <div className="cw-modal-in w-full max-w-[368px] rounded-[28px] border border-[#E5DDFB] bg-white p-6 text-center shadow-[0_20px_52px_rgba(124,58,237,0.18)] sm:p-7">
        <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#7C3AED]/12"
          />
          <span className="cw-trophy-pop relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#7C3AED] text-white shadow-[0_8px_22px_rgba(124,58,237,0.28)]">
            <Sparkles className="h-7 w-7 stroke-[2.2]" />
          </span>
        </div>

        <p className="mb-1 text-[11px] font-bold tracking-[0.08em] text-[#7C3AED] uppercase">
          Free Play
        </p>
        <h2 className="text-[26px] leading-tight font-black tracking-tight text-[#141418]">
          Puzzle Complete!
        </h2>
        <p className="mt-1 text-sm font-semibold text-[#5B6272]">
          {shapeName} · {difficulty}
        </p>
        {showRequestedNote && (
          <p className="mt-0.5 text-[11px] font-medium text-[#7A8294]">
            Requested {requestedDifficulty} · Verified at {difficulty}
          </p>
        )}

        {isNewPersonalBest && (
          <div
            className="af-banner-pop mt-2.5 inline-flex items-center gap-1.5 rounded-xl bg-[#F5F3FF] px-3.5 py-1 text-xs font-extrabold text-[#6D28D9]"
            data-testid="freeplay-personal-best"
          >
            <span>Personal Best!</span>
          </div>
        )}

        <UnlockedAchievementSummary names={unlockedAchievementNames} />

        <div className="my-5 flex flex-col items-center gap-3.5 border-y border-[#EEF1F7] py-4">
          <HeartRow hearts={hearts} maxHearts={maxHearts} justLostIndex={null} />

          <div className="grid w-full grid-cols-2 divide-x divide-[#EEF1F7]">
            <div className="px-3">
              <div className="text-[11px] font-bold tracking-wider text-[#7A8294] uppercase">
                Time
              </div>
              <div className="mt-0.5 text-xl font-black text-[#141418] tabular-nums">
                {formatElapsed(elapsedSeconds)}
              </div>
            </div>
            <div className="px-3">
              <div className="text-[11px] font-bold tracking-wider text-[#7A8294] uppercase">
                Best Combo
              </div>
              <div className="mt-0.5 text-xl font-black text-[#10B981] tabular-nums">
                {bestCombo}×
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            data-start="true"
            onClick={onNewPuzzle}
            data-testid="freeplay-new-button"
            className="flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#7C3AED] py-3 text-sm font-extrabold text-white shadow-[0_6px_18px_rgba(124,58,237,0.28)] transition-all hover:bg-[#6D28D9] active:scale-[0.98]"
          >
            <Sparkles className="h-4 w-4" />
            <span>New Puzzle</span>
          </button>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={onReplay}
              data-testid="freeplay-replay-button"
              className="flex min-h-[42px] cursor-pointer items-center justify-center gap-1 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] px-2 py-2 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#5B6272]" />
              <span>Replay</span>
            </button>
            <button
              type="button"
              onClick={onChangeSettings}
              data-testid="freeplay-settings-button"
              className="flex min-h-[42px] cursor-pointer items-center justify-center gap-1 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] px-2 py-2 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#5B6272]" />
              <span>Setup</span>
            </button>
            <button
              type="button"
              onClick={onHome}
              data-testid="freeplay-home-button"
              className="flex min-h-[42px] cursor-pointer items-center justify-center gap-1 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] px-2 py-2 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]"
            >
              <Home className="h-3.5 w-3.5 text-[#5B6272]" />
              <span>Home</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface GameOverModalProps {
  subtitle: string;
  remaining: number;
  secondaryLabel: string;
  onRetry: () => void;
  onSecondary: () => void;
}

export function GameOverModal({
  subtitle,
  remaining,
  secondaryLabel,
  onRetry,
  onSecondary,
}: GameOverModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141418]/26 p-4 backdrop-blur-[2px]"
      style={{
        paddingTop: 'max(1rem, env(safe-area-inset-top))',
        paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Out of Hearts"
      data-testid="gameover-modal"
    >
      <div className="cw-modal-in w-full max-w-[360px] rounded-[28px] border border-[#E5E9F2] bg-white p-6 text-center shadow-[0_20px_52px_rgba(20,20,24,0.16)] sm:p-7">
        <div className="mb-3 flex justify-center">
          <HeartRow hearts={0} maxHearts={3} justLostIndex={null} />
        </div>

        <p className="mb-1 text-[11px] font-bold tracking-[0.08em] text-[#2563EB] uppercase">
          ArrowFlow
        </p>
        <h2 className="text-[26px] leading-tight font-black tracking-tight text-[#141418]">
          Out of Hearts!
        </h2>
        <p className="mt-1 text-sm font-medium text-[#5B6272]">
          {subtitle}
        </p>

        <div className="my-5 border-y border-[#EEF1F7] py-4">
          <div className="text-[11px] font-bold tracking-wider text-[#7A8294] uppercase">
            Arrows Left
          </div>
          <div className="mt-0.5 text-3xl font-black text-[#141418] tabular-nums">
            {remaining}
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            data-start="true"
            data-testid="retry-level-button"
            onClick={onRetry}
            className="af-btn-primary flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#2563EB] py-3 text-sm font-extrabold text-white transition-all hover:bg-[#1D4ED8]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Try Again</span>
          </button>

          <button
            type="button"
            onClick={onSecondary}
            data-testid="gameover-secondary-button"
            className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] py-2.5 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]"
          >
            <LayoutGrid className="h-3.5 w-3.5 text-[#5B6272]" />
            <span>{secondaryLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface ConfirmActionModalProps {
  title?: string;
  description?: string;
  confirmLabel?: string;
  testId?: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export function RestartConfirmModal({
  title = 'Restart this puzzle?',
  description = 'Your current progress and combo on this board will be reset.',
  confirmLabel = 'Restart',
  testId = 'restart-confirm-modal',
  onCancel,
  onConfirm,
}: ConfirmActionModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141418]/28 p-4 backdrop-blur-[2px]"
      style={{
        paddingTop: 'max(1rem, env(safe-area-inset-top))',
        paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
      }}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      data-testid={testId}
      onClick={onCancel}
    >
      <div
        className="cw-modal-in w-full max-w-[336px] rounded-[26px] border border-[#E5E9F2] bg-white p-6 text-center shadow-[0_20px_50px_rgba(20,20,24,0.16)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3.5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]">
          <RotateCcw className="h-5 w-5" />
        </div>
        <h2 className="text-xl font-black tracking-tight text-[#141418]">
          {title}
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed font-medium text-[#5B6272]">
          {description}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            data-testid="restart-cancel-button"
            className="flex min-h-[44px] cursor-pointer items-center justify-center rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] py-2.5 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            data-testid="restart-confirm-button"
            className="flex min-h-[44px] cursor-pointer items-center justify-center rounded-2xl bg-[#2563EB] py-2.5 text-xs font-extrabold text-white shadow-[0_4px_14px_rgba(37,99,235,0.24)] transition-colors hover:bg-[#1D4ED8] active:scale-[0.98]"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

interface ResetDataConfirmModalProps {
  onCancel: () => void;
  onConfirm: () => void;
}

export function ResetDataConfirmModal({
  onCancel,
  onConfirm,
}: ResetDataConfirmModalProps) {
  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#141418]/36 p-4 backdrop-blur-[2px]"
      style={{
        paddingTop: 'max(1rem, env(safe-area-inset-top))',
        paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Reset all local game data"
      data-testid="reset-data-confirm-modal"
      onClick={onCancel}
    >
      <div
        className="cw-modal-in w-full max-w-[348px] rounded-[26px] border border-[#FECACA] bg-white p-6 text-center shadow-[0_20px_50px_rgba(220,38,38,0.18)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3.5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FEF2F2] text-[#DC2626]">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <h2 className="text-xl font-black tracking-tight text-[#141418]">
          Reset all game data?
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed font-medium text-[#5B6272]">
          This permanently clears campaign progress, daily streaks, achievements, personal records, and your profile on this device.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            data-testid="reset-data-cancel-button"
            className="flex min-h-[44px] cursor-pointer items-center justify-center rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] py-2.5 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            data-testid="reset-data-confirm-button"
            className="flex min-h-[44px] cursor-pointer items-center justify-center rounded-2xl bg-[#DC2626] py-2.5 text-xs font-extrabold text-white shadow-[0_4px_14px_rgba(220,38,38,0.25)] transition-colors hover:bg-[#B91C1C] active:scale-[0.98]"
          >
            Reset All Data
          </button>
        </div>
      </div>
    </div>
  );
}
