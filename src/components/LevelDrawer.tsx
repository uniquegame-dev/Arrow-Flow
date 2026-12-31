import {memo, useMemo} from 'react';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Lock,
  Play,
} from 'lucide-react';
import {getChapterLevels} from '../game/campaign';
import {
  clampSectionId,
  getLevelState,
  isSectionAccessible,
  LevelCardState,
  ProgressionState,
  TOTAL_SECTIONS,
} from '../game/progression';
import {getShapeDefinition} from '../game/shapes';
import {VIVID_PALETTE} from '../game/snakeTypes';

interface LevelDrawerProps {
  progression: ProgressionState;
  activeLevel: number | null;
  selectedSection: number;
  onChangeSection: (sectionId: number) => void;
  onSelectLevel: (level: number) => void;
  onClose: () => void;
}

const SilhouetteMini = memo(function SilhouetteMini({
  level,
  cardState,
}: {
  level: number;
  cardState: LevelCardState;
}) {
  const shape = useMemo(() => getShapeDefinition(level), [level]);
  const {rows, cols, mask} = shape;
  const maxDim = Math.max(rows, cols);
  const cell = 38 / maxDim;
  const offsetX = (44 - cols * cell) / 2;
  const offsetY = (44 - rows * cell) / 2;

  const fill =
    cardState === 'locked'
      ? '#9BA6BC'
      : VIVID_PALETTE[(level - 1) % VIVID_PALETTE.length];

  return (
    <svg
      viewBox="0 0 44 44"
      aria-hidden="true"
      className="h-8 w-8 sm:h-10 sm:w-10"
    >
      {mask.map((row, r) =>
        row.map((on, c) =>
          on ? (
            <rect
              key={`${r}-${c}`}
              x={offsetX + c * cell + 0.12}
              y={offsetY + r * cell + 0.12}
              width={Math.max(1.0, cell - 0.24)}
              height={Math.max(1.0, cell - 0.24)}
              rx={Math.max(0.3, cell * 0.22)}
              fill={fill}
              opacity={cardState === 'locked' ? 0.56 : 0.95}
            />
          ) : null,
        ),
      )}
    </svg>
  );
});

export function LevelDrawer({
  progression,
  activeLevel,
  selectedSection,
  onChangeSection,
  onSelectLevel,
  onClose,
}: LevelDrawerProps) {
  const safeSection = clampSectionId(selectedSection);
  const sectionLevels = useMemo(
    () => getChapterLevels(safeSection),
    [safeSection],
  );

  const canGoPrev = safeSection > 1;
  const canGoNext =
    safeSection < TOTAL_SECTIONS &&
    isSectionAccessible(safeSection + 1, progression);

  return (
    <div
      className="fixed inset-0 z-[60] flex flex-col bg-gradient-to-b from-[#EEF4FF] via-[#F7FAFF] to-[#EEF4FC]"
      role="dialog"
      aria-modal="true"
      aria-label="Select Level"
      data-testid="level-drawer"
      data-section={safeSection}
    >
      {/* Minimal top header: ONLY Back button + Select Level heading */}
      <header
        className="shrink-0 pb-2 sm:px-6 sm:pb-3"
        style={{
          paddingTop: 'max(0.75rem, env(safe-area-inset-top))',
          paddingLeft: 'max(1rem, env(safe-area-inset-left))',
          paddingRight: 'max(1rem, env(safe-area-inset-right))',
        }}
      >
        <div className="mx-auto flex w-full max-w-2xl items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            aria-label="Back"
            data-testid="levels-back-button"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-2xl border border-[#DCE6F5] bg-white text-[#141824] shadow-[0_2px_8px_rgba(37,99,235,0.06)] transition-colors hover:bg-[#F3F7FD] active:scale-[0.95]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <h1 className="text-xl leading-none font-black tracking-tight text-[#141824] sm:text-2xl">
            Select Level
          </h1>
        </div>
      </header>

      {/* Fixed 4-column x 5-row grid (mounts ONLY 20 cards of active section) */}
      <main
        className="cw-scroll flex min-h-0 flex-1 overflow-y-auto px-3.5 py-1.5 sm:px-6 sm:py-2"
        data-testid="levels-grid-scroller"
      >
        <div
          className="m-auto grid w-full max-w-[min(92vw,400px,56dvh)] grid-cols-4 gap-2 sm:max-w-[min(86vw,440px,54dvh)] sm:gap-2.5"
          data-testid="levels-grid"
        >
          {sectionLevels.map((item) => {
            const cardState = getLevelState(item.level, progression);
            const isLocked = cardState === 'locked';
            const isCurrent = cardState === 'current';
            const isCompleted = cardState === 'completed';
            const isPlayingNow = activeLevel === item.level;

            return (
              <button
                key={item.level}
                type="button"
                disabled={isLocked}
                aria-disabled={isLocked}
                aria-current={isCurrent ? 'step' : undefined}
                aria-label={`Level ${item.level}, ${item.name}, ${
                  isLocked
                    ? 'locked'
                    : isCurrent
                      ? 'current'
                      : isCompleted
                        ? 'completed'
                        : 'available'
                }`}
                data-testid={`select-level-${item.level}`}
                data-level-state={cardState}
                onClick={() => {
                  if (!isLocked) onSelectLevel(item.level);
                }}
                className={`relative flex aspect-square flex-col items-center justify-between rounded-2xl border p-1.5 transition-all sm:p-2 ${
                  isLocked
                    ? 'cursor-not-allowed border-[#DFE6F2] bg-[#F1F4FA]/90'
                    : isCurrent
                      ? 'cursor-pointer border-2 border-[#2563EB] bg-[#EFF6FF] shadow-[0_6px_16px_-4px_rgba(37,99,235,0.28)] active:scale-[0.96]'
                      : isCompleted
                        ? 'cursor-pointer border-[#CDE9DB] bg-white shadow-[0_3px_10px_-4px_rgba(16,185,129,0.18)] hover:border-[#10B981] active:scale-[0.96]'
                        : 'cursor-pointer border-[#DCE5F2] bg-white shadow-[0_3px_10px_-4px_rgba(20,30,60,0.08)] hover:border-[#A8BBE0] active:scale-[0.96]'
                } ${isPlayingNow && !isCurrent ? 'ring-2 ring-[#2563EB]/25' : ''}`}
              >
                {/* Top corner tiny state icon */}
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full"
                >
                  {isCompleted && (
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#10B981] text-white">
                      <Check className="h-2.5 w-2.5 stroke-[3.2]" />
                    </span>
                  )}
                  {isCurrent && (
                    <Play className="h-3.5 w-3.5 fill-[#2563EB] text-[#2563EB]" />
                  )}
                  {isLocked && (
                    <Lock className="h-3 w-3 stroke-[2.4] text-[#8390A6]" />
                  )}
                </span>

                {/* Thumbnail */}
                <div className="flex flex-1 items-center justify-center pt-1">
                  <SilhouetteMini level={item.level} cardState={cardState} />
                </div>

                {/* Level number ONLY */}
                <span
                  className={`text-xs leading-none font-black tabular-nums sm:text-[13px] ${
                    isCurrent
                      ? 'text-[#2563EB]'
                      : isLocked
                        ? 'text-[#738096]'
                        : 'text-[#141824]'
                  }`}
                >
                  {item.level}
                </span>
              </button>
            );
          })}
        </div>
      </main>

      {/* Minimal bottom section navigation: Previous arrow + 5 dots + Next arrow */}
      <footer
        className="shrink-0 px-4 pt-2 sm:px-6"
        style={{paddingBottom: 'max(1rem, env(safe-area-inset-bottom))'}}
      >
        <nav
          aria-label="Level sections"
          className="mx-auto flex w-full max-w-xs items-center justify-center gap-4"
        >
          <button
            type="button"
            disabled={!canGoPrev}
            aria-disabled={!canGoPrev}
            aria-label="Previous section"
            data-testid="section-prev-button"
            onClick={() => {
              if (canGoPrev) onChangeSection(safeSection - 1);
            }}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all ${
              canGoPrev
                ? 'cursor-pointer border-[#D4DFEF] bg-white text-[#1E2536] shadow-[0_2px_8px_rgba(37,99,235,0.08)] hover:bg-[#F3F7FD] active:scale-[0.94]'
                : 'cursor-not-allowed border-[#E4EAF3] bg-[#F2F5FA] text-[#B0BACC]'
            }`}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="flex items-center gap-2"
            data-testid="section-pagination-dots"
          >
            {Array.from({length: TOTAL_SECTIONS}, (_, idx) => {
              const secId = idx + 1;
              const accessible = isSectionAccessible(secId, progression);
              const isActive = secId === safeSection;
              return (
                <button
                  key={secId}
                  type="button"
                  disabled={!accessible}
                  aria-disabled={!accessible}
                  aria-label={`Section ${secId}${accessible ? '' : ' locked'}`}
                  aria-current={isActive ? 'page' : undefined}
                  data-testid={`section-dot-${secId}`}
                  data-dot-unlocked={accessible ? '1' : '0'}
                  onClick={() => {
                    if (accessible) onChangeSection(secId);
                  }}
                  className={`h-2.5 rounded-full transition-all ${
                    isActive
                      ? 'w-6 cursor-default bg-[#2563EB]'
                      : accessible
                        ? 'w-2.5 cursor-pointer bg-[#9BB7E8] hover:bg-[#2563EB]/70'
                        : 'w-2.5 cursor-not-allowed bg-[#D1D9E6]'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            disabled={!canGoNext}
            aria-disabled={!canGoNext}
            aria-label="Next section"
            data-testid="section-next-button"
            onClick={() => {
              if (canGoNext) onChangeSection(safeSection + 1);
            }}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all ${
              canGoNext
                ? 'cursor-pointer border-[#D4DFEF] bg-white text-[#1E2536] shadow-[0_2px_8px_rgba(37,99,235,0.08)] hover:bg-[#F3F7FD] active:scale-[0.94]'
                : 'cursor-not-allowed border-[#E4EAF3] bg-[#F2F5FA] text-[#B0BACC]'
            }`}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </nav>
      </footer>
    </div>
  );
}
