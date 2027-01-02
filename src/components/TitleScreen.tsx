import {useCallback, useEffect, useRef, useState} from 'react';
import {
  Calendar,
  Check,
  LayoutGrid,
  Play,
  RotateCcw,
  Settings,
} from 'lucide-react';
import {CAMPAIGN_TOTAL_LEVELS} from '../game/campaign';
import {
  clampCampaignLevel,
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
  hapticsEnabled: boolean;
  reducedMotion: boolean;
  backgroundPaused?: boolean;
  onStartCampaign: (level: number) => void;
  onOpenLevels: () => void;
  onOpenDaily: () => void;
  onOpenProfile: () => void;
  onOpenSettings: () => void;
  onPreviewBurst?: (x: number, y: number, color: string) => void;
}

/**
 * Crystal Flow lightweight ambient backdrop using static radial washes and
 * subtle GPU-composited drifting arrow motifs (transform + opacity only).
 */
function AnimatedCrystalFlowBackground({paused = false}: {paused?: boolean}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      data-testid="home-animated-bg"
      style={paused ? {visibility: 'hidden'} : undefined}
    >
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
      </svg>
    </div>
  );
}

export function TitleScreen({
  progression,
  profileSummary,
  todayDailyCompleted,
  hapticsEnabled,
  reducedMotion,
  backgroundPaused = false,
  onStartCampaign,
  onOpenLevels,
  onOpenDaily,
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

  const allCleared = isCampaignComplete(progression);
  const targetLevel = clampCampaignLevel(progression.currentCampaignLevel);
  const displayName = profileSummary?.displayName ?? DEFAULT_DISPLAY_NAME;
  const avatarSpec =
    PLAYER_AVATARS.find((a) => a.id === (profileSummary?.avatarId ?? 'compass')) ??
    PLAYER_AVATARS[0];

  return (
    <div
      className="relative flex h-dvh w-full flex-col overflow-x-hidden overflow-y-auto bg-gradient-to-b from-[#E7EFFF] via-[#F3F7FF] to-[#E2EEFF]"
      style={{
        paddingTop: 'max(0.75rem, env(safe-area-inset-top))',
        paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))',
        paddingLeft: 'max(1rem, env(safe-area-inset-left))',
        paddingRight: 'max(1rem, env(safe-area-inset-right))',
      }}
      data-testid="crystal-flow-home"
    >
      <AnimatedCrystalFlowBackground paused={backgroundPaused} />

      <div className="mx-auto flex w-full max-w-md flex-col items-center justify-between gap-3.5 py-1 md:max-w-xl lg:max-w-2xl">
        {/* 1. Profile icon (top-left) & 2. Settings icon (top-right) */}
        <header className="relative z-10 flex w-full items-center justify-between gap-3">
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
            className="flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-2xl border border-blue-200/80 bg-white/95 py-2 px-3 text-left shadow-[0_4px_16px_rgba(37,99,235,0.08)] transition-all hover:bg-white active:scale-[0.98]"
          >
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl shadow-inner"
              style={{
                backgroundColor: avatarSpec.bgColor,
                color: avatarSpec.accentColor,
              }}
            >
              <PlayerAvatarGlyph avatarId={avatarSpec.id} className="h-4.5 w-4.5" />
            </span>
            <span className="truncate text-xs font-black tracking-tight text-[#0F172A] sm:text-sm">
              {displayName}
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
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-2xl border border-blue-200/80 bg-white/95 text-[#334155] shadow-[0_4px_16px_rgba(37,99,235,0.08)] transition-all hover:bg-white hover:text-[#0F172A] active:scale-[0.95]"
          >
            <Settings className="h-5 w-5" />
          </button>
        </header>

        {/* 3. Final ArrowFlow Logo & Subtitle */}
        <section className="relative z-10 flex w-full flex-col items-center py-0.5">
          <ArrowFlowLogo size="lg" layout="stacked" showSubtitle />
        </section>

        {/* 4. Small Interactive Puzzle Preview */}
        <section
          className="relative z-10 flex w-full flex-col items-center justify-center"
          aria-label="Interactive ArrowFlow preview"
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 rounded-[32px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(37,99,235,0.16) 0%, rgba(16,185,129,0.08) 52%, rgba(255,255,255,0) 76%)',
              }}
            />

            <div
              className="af-float af-preview-surface relative flex flex-col items-center rounded-[26px] border border-blue-200/90 bg-white/96 px-3 pt-2 pb-2 shadow-[0_8px_24px_rgba(37,99,235,0.1)]"
              data-testid="home-preview-panel"
            >
              <button
                type="button"
                onClick={handleResetPreview}
                data-testid="home-preview-reset"
                aria-label="Reset interactive preview"
                className="absolute top-2 right-2 z-10 flex h-6 w-6 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:bg-blue-50 hover:text-[#2563EB] active:scale-95"
              >
                <RotateCcw className="h-3 w-3" />
              </button>

              <div className="relative h-[min(38vw,20dvh,160px)] w-[min(38vw,20dvh,160px)] shrink-0 overflow-hidden sm:h-[min(34vw,24dvh,190px)] sm:w-[min(34vw,24dvh,190px)]">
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

              <p className="mt-1 flex items-center gap-1.5 text-[10.5px] font-extrabold tracking-wide text-[#475569]">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[#10B981]"
                />
                <span>Tap an arrow to try!</span>
              </p>
            </div>
          </div>
        </section>

        {/* 5. Large PLAY Button */}
        <section className="relative z-10 w-full">
          <button
            type="button"
            data-testid="start-button"
            onClick={() => {
              soundEngine.unlockFromGesture();
              soundEngine.playButtonPress();
              triggerHapticPreset('button', hapticsEnabled);
              onStartCampaign(targetLevel);
            }}
            className="flex w-full cursor-pointer items-center justify-between rounded-[22px] bg-gradient-to-r from-[#2563EB] to-[#1646BB] px-5 py-3.5 text-left text-white shadow-[0_8px_24px_rgba(37,99,235,0.3)] transition-all hover:brightness-105 active:scale-[0.98]"
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20 shadow-inner">
                <Play className="h-5 w-5 fill-current text-white" />
              </span>
              <div>
                <div className="text-[22px] leading-none font-black tracking-tight text-white sm:text-[26px]">
                  PLAY
                </div>
                <div className="mt-1 text-xs font-bold text-blue-100 tabular-nums">
                  {allCleared ? 'All 100 Levels Cleared' : `Level ${targetLevel}`}
                </div>
              </div>
            </div>
            <Play className="h-5 w-5 fill-current text-blue-200" />
          </button>
        </section>

        {/* 6. Daily Puzzle Button (placed directly below PLAY button) */}
        <section className="relative z-10 w-full">
          <button
            type="button"
            disabled={todayDailyCompleted}
            onClick={() => {
              if (todayDailyCompleted) return;
              soundEngine.unlockFromGesture();
              soundEngine.playButtonPress();
              triggerHapticPreset('button', hapticsEnabled);
              onOpenDaily();
            }}
            data-testid="mode-daily-button"
            className={`flex w-full items-center justify-between rounded-2xl border px-5 py-3.5 text-left transition-all ${
              todayDailyCompleted
                ? 'cursor-not-allowed border-amber-200/55 bg-amber-50/50 opacity-70 blur-[0.2px]'
                : 'cursor-pointer border-[#F7CCA7] bg-[#FFF7ED]/95 shadow-[0_4px_16px_rgba(234,88,12,0.1)] hover:border-[#EA580C] hover:bg-[#FFEDD5] active:scale-[0.98]'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-inner ${
                  todayDailyCompleted
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-amber-100 text-amber-700'
                }`}
              >
                {todayDailyCompleted ? (
                  <Check className="h-5 w-5 stroke-[3]" />
                ) : (
                  <Calendar className="h-5 w-5" />
                )}
              </span>
              <div>
                <div className="text-[17px] leading-tight font-black tracking-tight text-[#7C2D12]">
                  Daily Puzzle
                </div>
                <div className="mt-0.5 text-xs font-bold text-[#C2410C]">
                  {todayDailyCompleted ? 'Completed Today' : "Today's Challenge"}
                </div>
              </div>
            </div>
            {!todayDailyCompleted && (
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-200/60 text-[#7C2D12]">
                <Calendar className="h-4 w-4" />
              </span>
            )}
          </button>
        </section>

        {/* 7. Select Level Button (placed directly below Daily Puzzle) */}
        <section className="relative z-10 w-full pb-1">
          <button
            type="button"
            onClick={() => {
              soundEngine.unlockFromGesture();
              soundEngine.playButtonPress();
              triggerHapticPreset('button', hapticsEnabled);
              onOpenLevels();
            }}
            data-testid="title-levels-button"
            className="flex w-full cursor-pointer items-center justify-between rounded-2xl border border-blue-200/80 bg-white/95 px-5 py-3.5 text-left shadow-[0_4px_16px_rgba(37,99,235,0.06)] transition-all hover:bg-white active:scale-[0.98]"
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[#2563EB] shadow-inner">
                <LayoutGrid className="h-5 w-5" />
              </span>
              <div>
                <div className="text-[17px] leading-tight font-black tracking-tight text-[#0F172A]">
                  Select Level
                </div>
                <div className="mt-0.5 text-xs font-bold text-[#53627A] tabular-nums">
                  {progression.completedLevels.length}/{CAMPAIGN_TOTAL_LEVELS} Completed
                </div>
              </div>
            </div>
            <LayoutGrid className="h-5 w-5 text-blue-300" />
          </button>
        </section>
      </div>
    </div>
  );
}
