import {useCallback, useEffect, useRef, useState} from 'react';
import {
  Calendar,
  Check,
  ChevronRight,
  Flame,
  LayoutGrid,
  Leaf,
  Play,
  RotateCcw,
  Settings,
  Shuffle,
} from 'lucide-react';
import {CAMPAIGN_TOTAL_LEVELS, CHAPTERS} from '../game/campaign';
import {
  clampCampaignLevel,
  getChapterProgress,
  getSectionForLevel,
  isCampaignComplete,
  ProgressionState,
} from '../game/progression';
import {
  DEFAULT_DISPLAY_NAME,
  PLAYER_AVATARS,
  PlayerProfileSummary,
} from '../game/profile';
import {soundEngine, triggerHapticPreset} from '../game/audio';
import {
  buildOccupancyFromSnakes,
  createTitleSnakePreview,
  findSnakeBlockerInfo,
  isSnakePathClear,
} from '../game/snakeGenerator';
import {SnakeData, VIVID_PALETTE} from '../game/snakeTypes';
import {PlayerAvatarGlyph} from './AchievementIcon';
import {ArrowFlowLogo} from './ArrowFlowLogo';
import {SnakeBoard, SnakeBoardHandle} from './SnakeBoard';

interface TitleScreenProps {
  progression: ProgressionState;
  profileSummary?: PlayerProfileSummary;
  todayDailyCompleted: boolean;
  dailyCurrentStreak: number;
  hapticsEnabled: boolean;
  reducedMotion: boolean;
  backgroundPaused?: boolean;
  onStartCampaign: (level: number) => void;
  onOpenLevels: () => void;
  onStartZen: () => void;
  onOpenDaily: () => void;
  onOpenFreePlay: () => void;
  onOpenProfile: () => void;
  onOpenSettings: () => void;
  onPreviewBurst?: (x: number, y: number, color: string) => void;
}

/**
 * Crystal Flow lightweight ambient backdrop using static radial washes and
 * subtle GPU-composited drifting arrow motifs (transform + opacity only).
 * Unmounts automatically during active gameplay so zero cycles compete with play.
 */
function AnimatedCrystalFlowBackground({paused = false}: {paused?: boolean}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      data-testid="home-animated-bg"
      style={paused ? {visibility: 'hidden'} : undefined}
    >
      {/* Crystal Flow pastel sky washes */}
      <div
        className="absolute -top-28 -left-24 h-88 w-88 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(37,99,235,0.16) 0%, rgba(37,99,235,0) 70%)',
        }}
      />
      <div
        className="absolute -right-24 top-1/5 h-80 w-80 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(16,185,129,0.13) 0%, rgba(16,185,129,0) 70%)',
        }}
      />
      <div
        className="absolute -bottom-24 left-1/4 h-88 w-88 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(124,58,237,0.08) 0%, rgba(124,58,237,0) 70%)',
        }}
      />

      {/* Slowly drifting rounded winding arrow silhouettes (transform + opacity only) */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 420 840"
        preserveAspectRatio="xMidYMid slice"
      >
        <g className="af-drift-a" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 140 V92 Q22 72 42 72 H68" stroke="#2563EB" strokeWidth="11" />
          <polygon points="82,72 64,61 64,83" fill="#2563EB" stroke="none" />
        </g>

        <g
          className="af-drift-b"
          style={{animationDelay: '-3s'}}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M396 150 V198 Q396 218 376 218 H350" stroke="#10B981" strokeWidth="11" />
          <polygon points="336,218 354,207 354,229" fill="#10B981" stroke="none" />
        </g>

        <g
          className="af-drift-c"
          style={{animationDelay: '-5s'}}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M-8 370 H28 Q46 370 46 352 V328" stroke="#F59E0B" strokeWidth="10" />
          <polygon points="46,314 35,332 57,332" fill="#F59E0B" stroke="none" />
        </g>

        <g
          className="af-drift-a"
          style={{animationDelay: '-7s'}}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M428 450 H390 Q372 450 372 468 V496" stroke="#0891B2" strokeWidth="10" />
          <polygon points="372,510 361,492 383,492" fill="#0891B2" stroke="none" />
        </g>

        <g
          className="af-drift-b"
          style={{animationDelay: '-2s'}}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M24 620 V660 Q24 678 42 678 H70" stroke="#EC4899" strokeWidth="10" />
          <polygon points="84,678 66,667 66,689" fill="#EC4899" stroke="none" />
        </g>

        <g
          className="af-drift-c"
          style={{animationDelay: '-9s'}}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M394 700 V662 Q394 644 376 644 H348" stroke="#7C3AED" strokeWidth="10" />
          <polygon points="334,644 352,633 352,655" fill="#7C3AED" stroke="none" />
        </g>
      </svg>
    </div>
  );
}

export function TitleScreen({
  progression,
  profileSummary,
  todayDailyCompleted,
  dailyCurrentStreak,
  hapticsEnabled,
  reducedMotion,
  backgroundPaused = false,
  onStartCampaign,
  onOpenLevels,
  onStartZen,
  onOpenDaily,
  onOpenFreePlay,
  onOpenProfile,
  onOpenSettings,
  onPreviewBurst,
}: TitleScreenProps) {
  const boardRef = useRef<SnakeBoardHandle | null>(null);
  const resetTimerRef = useRef<number | null>(null);
  const [preview, setPreview] = useState(() => createTitleSnakePreview());

  useEffect(() => {
    const board = boardRef.current;
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
      board?.clearAnimations();
    };
  }, []);

  const handleResetPreview = useCallback(() => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
    soundEngine.unlockFromGesture();
    soundEngine.playButtonPress();
    triggerHapticPreset('button', hapticsEnabled);
    boardRef.current?.clearAnimations();
    setPreview(createTitleSnakePreview());
  }, [hapticsEnabled]);

  const handlePreviewTap = useCallback(
    (snake: SnakeData, clientX: number, clientY: number) => {
      soundEngine.unlockFromGesture();
      setPreview((prev) => {
        const occ = buildOccupancyFromSnakes(prev.rows, prev.cols, prev.snakes);
        if (!isSnakePathClear(occ, snake)) {
          const blockerInfo = findSnakeBlockerInfo(occ, snake);
          const dist = blockerInfo?.distance ?? 1;
          boardRef.current?.animateBlockedBump(
            snake,
            dist,
            blockerInfo?.blockerId ?? null,
          );
          soundEngine.playBlockedThud();
          triggerHapticPreset('blocked', hapticsEnabled);
          return prev;
        }
        const color = VIVID_PALETTE[snake.colorIndex % VIVID_PALETTE.length];
        boardRef.current?.animateSlitherOut(snake, color);
        if (!reducedMotion) {
          onPreviewBurst?.(clientX, clientY, color);
        }
        soundEngine.playClearSlither(1);
        triggerHapticPreset('clear', hapticsEnabled);

        const remaining = prev.snakes.filter((s) => s.id !== snake.id);
        if (remaining.length === 0) {
          if (resetTimerRef.current !== null) {
            window.clearTimeout(resetTimerRef.current);
          }
          resetTimerRef.current = window.setTimeout(() => {
            boardRef.current?.clearAnimations();
            setPreview(createTitleSnakePreview());
          }, reducedMotion ? 220 : 420);
        }
        return {...prev, snakes: remaining};
      });
    },
    [hapticsEnabled, onPreviewBurst, reducedMotion],
  );

  const completedCount = progression.completedLevels.length;
  const allCleared = isCampaignComplete(progression);
  const targetLevel = clampCampaignLevel(progression.currentCampaignLevel);
  const activeSection = getSectionForLevel(targetLevel);
  const sectionChapter = CHAPTERS[activeSection - 1] ?? CHAPTERS[0];
  const sectionProg = getChapterProgress(activeSection, progression);
  const bestComboAll = Math.max(
    progression.bestComboAll,
    profileSummary?.bestComboAllModes ?? 0,
  );

  const displayName = profileSummary?.displayName ?? DEFAULT_DISPLAY_NAME;
  const earnedTitle = profileSummary?.title.title ?? 'Beginner';
  const avatarSpec =
    PLAYER_AVATARS.find((a) => a.id === (profileSummary?.avatarId ?? 'compass')) ??
    PLAYER_AVATARS[0];

  const statsPanel = (
    <div
      className="grid w-full grid-cols-3 divide-x divide-[#E1EAF6] rounded-2xl border border-[#DCE6F5] bg-white/92 py-2 shadow-[0_6px_18px_rgba(37,99,235,0.06)]"
      data-testid="title-progress-info"
    >
      <div className="flex flex-col items-center justify-center px-1.5 text-center">
        <span className="text-[10px] font-bold tracking-[0.03em] text-[#5B6980]">
          Completed
        </span>
        <span
          className="mt-0.5 text-sm leading-tight font-black text-[#059669] tabular-nums sm:text-base"
          data-testid="home-stat-completed"
        >
          {completedCount}/{CAMPAIGN_TOTAL_LEVELS}
        </span>
      </div>

      <div className="flex flex-col items-center justify-center px-1.5 text-center">
        <span className="text-[10px] font-bold tracking-[0.03em] text-[#5B6980]">
          Best Combo
        </span>
        <span
          className="mt-0.5 text-sm leading-tight font-black text-[#121826] tabular-nums sm:text-base"
          data-testid="home-stat-combo"
        >
          {bestComboAll > 0 ? `${bestComboAll}×` : '—'}
        </span>
      </div>

      <div className="flex flex-col items-center justify-center px-1.5 text-center">
        <span className="text-[10px] font-bold tracking-[0.03em] text-[#5B6980]">
          Daily Streak
        </span>
        <span
          className="mt-0.5 flex items-center gap-0.5 text-sm leading-tight font-black text-[#C2410C] tabular-nums sm:text-base"
          data-testid="home-stat-streak"
        >
          <Flame className="h-3.5 w-3.5 shrink-0 text-[#EA580C]" />
          <span>{dailyCurrentStreak}d</span>
        </span>
      </div>
    </div>
  );

  const modeBar = (isDesktop: boolean) => (
    <div
      className="grid w-full grid-cols-3 gap-2"
      role="navigation"
      aria-label="Additional Game Modes"
      data-testid={isDesktop ? 'mode-bar-desktop' : 'mode-bar-mobile'}
    >
      <button
        type="button"
        onClick={() => {
          soundEngine.unlockFromGesture();
          soundEngine.playButtonPress();
          triggerHapticPreset('button', hapticsEnabled);
          onStartZen();
        }}
        data-testid={isDesktop ? 'mode-zen-button' : 'mode-zen-button-mobile'}
        className="flex min-h-[62px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-2xl border border-[#A7E6CE] bg-[#ECFDF5]/95 px-1.5 py-2 text-center text-[#065F46] shadow-[0_3px_10px_rgba(16,185,129,0.09)] transition-all hover:border-[#10B981] hover:bg-[#D1FAE5]/85 active:scale-[0.97]"
      >
        <Leaf className="h-4 w-4 shrink-0 text-[#059669]" />
        <span className="text-[11px] leading-tight font-extrabold tracking-tight">
          Zen
        </span>
        <span className="text-[9.5px] leading-tight font-semibold text-[#047857]">
          Relax &amp; solve
        </span>
      </button>

      <button
        type="button"
        onClick={() => {
          soundEngine.unlockFromGesture();
          soundEngine.playButtonPress();
          triggerHapticPreset('button', hapticsEnabled);
          onOpenDaily();
        }}
        data-testid={isDesktop ? 'mode-daily-button' : 'mode-daily-button-mobile'}
        className="relative flex min-h-[62px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-2xl border border-[#F7CCA7] bg-[#FFF7ED]/95 px-1.5 py-2 text-center text-[#7C2D12] shadow-[0_3px_10px_rgba(234,88,12,0.09)] transition-all hover:border-[#EA580C] hover:bg-[#FFEDD5]/85 active:scale-[0.97]"
      >
        {todayDailyCompleted && (
          <span
            aria-label="Daily puzzle solved today"
            data-testid={
              isDesktop ? 'daily-solved-badge' : 'daily-solved-badge-mobile'
            }
            className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#10B981] text-white"
          >
            <Check className="h-2.5 w-2.5 stroke-[3]" />
          </span>
        )}
        <Calendar className="h-4 w-4 shrink-0 text-[#EA580C]" />
        <span className="text-[11px] leading-tight font-extrabold tracking-tight">
          Daily Puzzle
        </span>
        <span className="text-[9.5px] leading-tight font-semibold text-[#C2410C]">
          Daily challenge
        </span>
      </button>

      <button
        type="button"
        onClick={() => {
          soundEngine.unlockFromGesture();
          soundEngine.playButtonPress();
          triggerHapticPreset('button', hapticsEnabled);
          onOpenFreePlay();
        }}
        data-testid={
          isDesktop ? 'mode-freeplay-button' : 'mode-freeplay-button-mobile'
        }
        className="flex min-h-[62px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-2xl border border-[#D4C8FA] bg-[#F5F3FF]/95 px-1.5 py-2 text-center text-[#4C1D95] shadow-[0_3px_10px_rgba(124,58,237,0.09)] transition-all hover:border-[#7C3AED] hover:bg-[#EDE9FE]/85 active:scale-[0.97]"
      >
        <Shuffle className="h-4 w-4 shrink-0 text-[#7C3AED]" />
        <span className="text-[11px] leading-tight font-extrabold tracking-tight">
          Free Play
        </span>
        <span className="text-[9.5px] leading-tight font-semibold text-[#6D28D9]">
          Your challenge
        </span>
      </button>
    </div>
  );

  const campaignSectionCard = (isDesktop: boolean) => (
    <button
      type="button"
      data-start="true"
      data-testid={isDesktop ? 'start-button' : 'start-button-mobile'}
      onClick={() => {
        soundEngine.unlockFromGesture();
        soundEngine.playButtonPress();
        triggerHapticPreset('button', hapticsEnabled);
        onStartCampaign(targetLevel);
      }}
      className="af-btn-primary flex w-full cursor-pointer flex-col gap-2 rounded-[22px] bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] px-4 py-3 text-left text-white hover:from-[#1D4ED8] hover:to-[#1E40AF]"
    >
      <div className="flex w-full items-center justify-between gap-2 text-[11px] font-bold text-blue-100">
        <span className="truncate">
          Section {activeSection} · {sectionChapter.name}
        </span>
        <span className="shrink-0 font-extrabold text-white tabular-nums">
          {sectionProg.completed}/{sectionProg.total}
        </span>
      </div>

      {/* Section completion progress bar */}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/25" aria-hidden="true">
        <div
          className="h-full rounded-full bg-white transition-all duration-300"
          style={{width: `${Math.max(4, sectionProg.percent)}%`}}
        />
      </div>

      <div className="flex w-full items-center justify-between gap-2 pt-0.5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/20">
            <Play className="h-4 w-4 fill-current text-white" />
          </span>
          <div className="leading-tight">
            <div className="text-[15px] font-black tracking-tight text-white sm:text-base">
              {allCleared ? 'Replay Finale' : 'Continue Campaign'}
            </div>
            <div className="text-[11px] font-bold text-blue-100 tabular-nums">
              {allCleared ? 'All 100 Levels Cleared' : `Level ${targetLevel}`}
            </div>
          </div>
        </div>
        <ChevronRight className="h-5 w-5 shrink-0 text-blue-100" />
      </div>
    </button>
  );

  const actionButtons = (isDesktop: boolean) => (
    <div className="flex w-full flex-col gap-2 sm:gap-2.5">
      {campaignSectionCard(isDesktop)}

      <button
        type="button"
        onClick={() => {
          soundEngine.unlockFromGesture();
          soundEngine.playButtonPress();
          triggerHapticPreset('button', hapticsEnabled);
          onOpenLevels();
        }}
        data-testid={isDesktop ? 'title-levels-button' : 'title-levels-button-mobile'}
        className="af-btn-secondary flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-2xl border border-[#D8E2F2] bg-white px-4 py-2 text-sm font-extrabold text-[#1E2536] hover:bg-[#F3F7FD]"
      >
        <span className="flex items-center gap-2">
          <LayoutGrid className="h-4 w-4 shrink-0 text-[#2563EB]" />
          <span>Select Level</span>
        </span>
        <span className="text-xs font-bold text-[#53627A] tabular-nums">
          {completedCount}/{CAMPAIGN_TOTAL_LEVELS}
        </span>
      </button>

      {modeBar(isDesktop)}
    </div>
  );

  return (
    <div
      className="relative flex h-dvh w-full flex-col overflow-hidden bg-gradient-to-b from-[#E8F1FF] via-[#F5F9FF] to-[#EBF3FE] sm:px-8"
      style={{
        paddingTop: 'max(0.65rem, env(safe-area-inset-top))',
        paddingBottom: 'max(0.65rem, env(safe-area-inset-bottom))',
        paddingLeft: 'max(0.95rem, env(safe-area-inset-left))',
        paddingRight: 'max(0.95rem, env(safe-area-inset-right))',
      }}
      data-testid="crystal-flow-home"
    >
      <AnimatedCrystalFlowBackground paused={backgroundPaused} />

      {/* Header: Player avatar, display name & earned title (top-left) + Settings (top-right) */}
      <header className="relative z-10 flex shrink-0 items-center justify-between gap-2 pb-1">
        <button
          type="button"
          onClick={() => {
            soundEngine.unlockFromGesture();
            soundEngine.playButtonPress();
            triggerHapticPreset('button', hapticsEnabled);
            onOpenProfile();
          }}
          data-testid="title-profile-button"
          aria-label={`Open player profile for ${displayName}`}
          className="flex min-h-[44px] max-w-[74%] cursor-pointer items-center gap-2.5 rounded-2xl border border-[#DCE6F5] bg-white/94 py-1.5 pr-3.5 pl-1.5 text-left shadow-[0_4px_12px_rgba(37,99,235,0.08)] transition-all hover:bg-white active:scale-[0.98]"
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
            style={{
              backgroundColor: avatarSpec.bgColor,
              color: avatarSpec.accentColor,
            }}
          >
            <PlayerAvatarGlyph avatarId={avatarSpec.id} className="h-4.5 w-4.5" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-[13px] font-black tracking-tight text-[#121826]">
              {displayName}
            </span>
            <span className="block truncate text-[10px] font-bold text-[#2563EB]">
              {earnedTitle}
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.unlockFromGesture();
            soundEngine.playButtonPress();
            triggerHapticPreset('button', hapticsEnabled);
            onOpenSettings();
          }}
          data-testid="title-settings-button"
          aria-label="Open settings"
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-2xl border border-[#DCE6F5] bg-white/95 text-[#3B4457] shadow-[0_4px_12px_rgba(37,99,235,0.08)] transition-all hover:bg-white hover:text-[#121826] active:scale-[0.95]"
        >
          <Settings className="h-5 w-5" />
        </button>
      </header>

      {/* Main Crystal Flow Layout with controlled scroll fallback for very short viewports */}
      <main className="cw-scroll relative z-10 min-h-0 flex-1 overflow-y-auto md:overflow-visible">
        <div className="mx-auto flex min-h-full w-full max-w-5xl flex-col items-center justify-evenly gap-2.5 py-1 sm:gap-3.5 md:flex-row md:items-center md:justify-center md:gap-10 md:py-4 lg:gap-14">
          {/* Brand + Desktop Actions */}
          <section className="flex w-full max-w-[330px] shrink-0 flex-col items-center md:max-w-[370px] md:items-start lg:max-w-[410px]">
            <ArrowFlowLogo size="lg" layout="stacked" showSubtitle />

            <div className="mt-4 hidden w-full flex-col gap-3 md:flex lg:mt-5">
              {actionButtons(true)}
              {statsPanel}
            </div>
          </section>

          {/* Isolated Interactive Preview Card */}
          <section
            className="flex shrink-0 flex-col items-center justify-center"
            aria-label="Interactive ArrowFlow preview"
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[36px]"
                style={{
                  background:
                    'radial-gradient(circle, rgba(37,99,235,0.14) 0%, rgba(16,185,129,0.08) 52%, rgba(255,255,255,0) 74%)',
                }}
              />

              <div
                className="af-float af-preview-surface relative flex flex-col items-center rounded-[26px] border border-[#DCE6F5] bg-white/96 px-2.5 pt-2 pb-2 sm:rounded-[28px] sm:px-4 sm:pt-3 sm:pb-3"
                data-testid="home-preview-panel"
              >
                <button
                  type="button"
                  onClick={handleResetPreview}
                  data-testid="home-preview-reset"
                  aria-label="Reset interactive preview"
                  className="absolute top-2 right-2 z-10 flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#E5E9F2] bg-[#F8FAFC] text-[#53627A] transition-colors hover:bg-[#EFF6FF] hover:text-[#2563EB] active:scale-95"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>

                <div className="relative h-[min(40vw,20dvh,168px)] w-[min(40vw,20dvh,168px)] shrink-0 overflow-hidden sm:h-[min(42vw,28dvh,236px)] sm:w-[min(42vw,28dvh,236px)] md:h-[min(34vw,46dvh,296px)] md:w-[min(34vw,46dvh,296px)]">
                  <SnakeBoard
                    ref={boardRef}
                    rows={preview.rows}
                    cols={preview.cols}
                    mask={preview.mask}
                    snakes={preview.snakes}
                    hintSnakeId={null}
                    interactive={false}
                    reducedMotion={reducedMotion}
                    boardKey="title-preview"
                    onTapSnake={handlePreviewTap}
                    testId="title-preview-board"
                  />
                </div>

                <p className="mt-0.5 flex items-center gap-1.5 text-[10px] font-bold tracking-wide text-[#53627A] sm:text-xs">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 rounded-full bg-[#10B981]"
                  />
                  <span>Tap an arrow to try</span>
                </p>
              </div>
            </div>
          </section>

          {/* Mobile Actions & 3-Column Stats */}
          <section className="flex w-full max-w-[330px] shrink-0 flex-col items-center gap-2 pb-0.5 md:hidden">
            {actionButtons(false)}
            {statsPanel}
          </section>
        </div>
      </main>
    </div>
  );
}
