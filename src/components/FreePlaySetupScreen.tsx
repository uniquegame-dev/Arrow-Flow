import {useEffect, useMemo, useRef, useState} from 'react';
import {ChevronLeft, Loader2, Sparkles} from 'lucide-react';
import {soundEngine, triggerHapticPreset} from '../game/audio';
import {DifficultyTier} from '../game/difficulty';
import {FreePlayConfig} from '../game/modes';
import {
  FREEPLAY_DIFFICULTY_PROFILES,
  FREEPLAY_GRID_SIZES,
  FREEPLAY_SHAPE_IDS,
  resolveBoardDimensions,
} from '../game/runtimeGenerator';
import {SHAPE_BLUEPRINTS, ShapeId} from '../game/shapeLibrary';
import {ShapeThumbnail} from './ShapeThumbnail';

interface FreePlaySetupScreenProps {
  initialConfig: FreePlayConfig;
  hapticsEnabled: boolean;
  onBack: () => void;
  onStartGenerated: (config: FreePlayConfig, signal: AbortSignal) => Promise<void>;
}

const TIERS: ReadonlyArray<DifficultyTier> = [
  'Easy',
  'Medium',
  'Hard',
  'Expert',
  'Master',
];

export function FreePlaySetupScreen({
  initialConfig,
  hapticsEnabled,
  onBack,
  onStartGenerated,
}: FreePlaySetupScreenProps) {
  const [shapeChoice, setShapeChoice] = useState<ShapeId | 'random'>(
    initialConfig.shapeChoice,
  );
  const [difficulty, setDifficulty] = useState<DifficultyTier>(
    initialConfig.difficulty,
  );
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const generatingRef = useRef<boolean>(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const previewDims = useMemo(() => {
    if (shapeChoice === 'random') {
      const side = FREEPLAY_GRID_SIZES[difficulty];
      return {rows: side, cols: side, exact: false};
    }
    return resolveBoardDimensions(shapeChoice, difficulty, 'freeplay');
  }, [difficulty, shapeChoice]);

  const shapeLabel =
    shapeChoice === 'random' ? 'Random Shape' : SHAPE_BLUEPRINTS[shapeChoice].name;

  const handleGenerate = async () => {
    if (generatingRef.current) return;
    generatingRef.current = true;
    setIsGenerating(true);

    soundEngine.unlockFromGesture();
    soundEngine.playButtonPress();
    triggerHapticPreset('button', hapticsEnabled);

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      await onStartGenerated({shapeChoice, difficulty}, controller.signal);
    } finally {
      if (!controller.signal.aborted) {
        generatingRef.current = false;
        setIsGenerating(false);
      }
    }
  };

  const handleBack = () => {
    abortControllerRef.current?.abort();
    generatingRef.current = false;
    setIsGenerating(false);
    soundEngine.unlockFromGesture();
    soundEngine.playButtonPress();
    triggerHapticPreset('button', hapticsEnabled);
    onBack();
  };

  return (
    <div
      className="relative flex h-dvh w-full flex-col overflow-hidden bg-gradient-to-b from-[#F5F3FF] via-[#FAF9FF] to-[#F8FAFC]"
      data-testid="freeplay-setup-screen"
    >
      {/* Header */}
      <header
        className="flex shrink-0 items-center justify-between border-b border-[#E7E0F6] bg-white/95 pb-3 sm:px-6"
        style={{
          paddingTop: 'max(0.75rem, env(safe-area-inset-top))',
          paddingLeft: 'max(1rem, env(safe-area-inset-left))',
          paddingRight: 'max(1rem, env(safe-area-inset-right))',
        }}
      >
        <button
          type="button"
          onClick={handleBack}
          data-testid="freeplay-back-button"
          className="flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#E5E9F2] bg-[#F7F9FC] px-3 text-xs font-bold text-[#3B4457] transition-colors hover:bg-[#ECEFF6] hover:text-[#141824]"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Back</span>
        </button>

        <h1 className="text-base font-black tracking-tight text-[#141824]">
          Free Play
        </h1>

        <div className="w-[72px]" aria-hidden="true" />
      </header>

      {/* Scrollable Setup Content */}
      <main className="cw-scroll min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6">
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-5 pb-4">
          {/* Shape Selector */}
          <section aria-label="Shape silhouette selector">
            <div className="mb-2.5 flex items-baseline justify-between">
              <h2 className="text-sm font-black tracking-tight text-[#141824]">
                1. Choose Shape
              </h2>
              <span className="text-xs font-bold text-[#7C3AED]">
                {shapeLabel}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 sm:grid-cols-4 sm:gap-2.5">
              {/* Random Shape Card */}
              <button
                type="button"
                disabled={isGenerating}
                onClick={() => {
                  soundEngine.unlockFromGesture();
                  soundEngine.playButtonPress();
                  setShapeChoice('random');
                }}
                data-testid="freeplay-shape-random"
                aria-pressed={shapeChoice === 'random'}
                className={`flex min-h-[76px] cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border p-2 transition-all ${
                  shapeChoice === 'random'
                    ? 'border-[#7C3AED] bg-white ring-2 ring-[#7C3AED]/25 shadow-[0_6px_16px_rgba(124,58,237,0.12)]'
                    : 'border-[#E5E9F2] bg-white/90 hover:border-[#C4B5FD] hover:bg-white'
                }`}
              >
                <ShapeThumbnail
                  shapeId="random"
                  sizeClassName="h-8 w-8"
                  active={shapeChoice === 'random'}
                />
                <span className="w-full truncate text-center text-[11px] font-bold text-[#141824]">
                  Random
                </span>
              </button>

              {/* 15 Verified Silhouettes */}
              {FREEPLAY_SHAPE_IDS.map((id) => {
                const selected = shapeChoice === id;
                return (
                  <button
                    key={id}
                    type="button"
                    disabled={isGenerating}
                    onClick={() => {
                      soundEngine.unlockFromGesture();
                      soundEngine.playButtonPress();
                      setShapeChoice(id);
                    }}
                    data-testid={`freeplay-shape-${id}`}
                    aria-pressed={selected}
                    className={`flex min-h-[76px] cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border p-2 transition-all ${
                      selected
                        ? 'border-[#7C3AED] bg-white ring-2 ring-[#7C3AED]/25 shadow-[0_6px_16px_rgba(124,58,237,0.12)]'
                        : 'border-[#E5E9F2] bg-white/90 hover:border-[#C4B5FD] hover:bg-white'
                    }`}
                  >
                    <ShapeThumbnail
                      shapeId={id}
                      color={selected ? '#7C3AED' : '#475569'}
                      sizeClassName="h-8 w-8"
                      active={selected}
                    />
                    <span className="w-full truncate text-center text-[11px] font-bold text-[#141824]">
                      {id === 'knight' ? 'Knight' : SHAPE_BLUEPRINTS[id].name}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Difficulty Selector */}
          <section aria-label="Difficulty selector">
            <div className="mb-2.5 flex items-baseline justify-between">
              <h2 className="text-sm font-black tracking-tight text-[#141824]">
                2. Choose Difficulty
              </h2>
              <span className="text-xs font-bold text-[#5B6272] tabular-nums" data-testid="freeplay-grid-preview">
                {shapeChoice === 'random'
                  ? `Up to ${previewDims.rows}×${previewDims.cols} grid`
                  : `${previewDims.rows}×${previewDims.cols} grid`}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {TIERS.map((tier) => {
                const prof = FREEPLAY_DIFFICULTY_PROFILES[tier];
                const dimsForTier =
                  shapeChoice === 'random'
                    ? {rows: FREEPLAY_GRID_SIZES[tier], cols: FREEPLAY_GRID_SIZES[tier]}
                    : resolveBoardDimensions(shapeChoice, tier, 'freeplay');
                const selected = difficulty === tier;
                return (
                  <button
                    key={tier}
                    type="button"
                    disabled={isGenerating}
                    onClick={() => {
                      soundEngine.unlockFromGesture();
                      soundEngine.playButtonPress();
                      setDifficulty(tier);
                    }}
                    data-testid={`freeplay-difficulty-${tier.toLowerCase()}`}
                    aria-pressed={selected}
                    className={`flex min-h-[56px] cursor-pointer items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition-all ${
                      selected
                        ? 'border-[#7C3AED] bg-white ring-2 ring-[#7C3AED]/25 shadow-[0_6px_16px_rgba(124,58,237,0.1)]'
                        : 'border-[#E5E9F2] bg-white/90 hover:border-[#C4B5FD] hover:bg-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-extrabold text-[#141824]">
                          {prof.label}
                        </span>
                        <span className="rounded-md bg-[#F3E8FF] px-1.5 py-0.5 text-[10px] font-extrabold text-[#6D28D9] tabular-nums">
                          {dimsForTier.rows}×{dimsForTier.cols}
                        </span>
                      </div>
                      <div className="truncate text-[11px] font-medium text-[#5B6272]">
                        {prof.description.replace(/^[^·]*·\s*/, '')}
                      </div>
                    </div>
                    <span
                      className={`h-4 w-4 shrink-0 rounded-full border-2 ${
                        selected
                          ? 'border-[#7C3AED] bg-[#7C3AED]'
                          : 'border-[#CBD5E1] bg-white'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      {/* Bottom Sticky CTA */}
      <footer
        className="shrink-0 border-t border-[#E7E0F6] bg-white/95 px-4 pt-3 sm:px-6"
        style={{paddingBottom: 'max(0.85rem, env(safe-area-inset-bottom))'}}
      >
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-1.5">
          <button
            type="button"
            disabled={isGenerating}
            onClick={handleGenerate}
            data-testid="freeplay-generate-button"
            className="flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#7C3AED] px-6 py-3 text-sm font-extrabold text-white shadow-[0_4px_0_#5B21B6,0_10px_22px_rgba(124,58,237,0.24)] transition-all hover:bg-[#6D28D9] active:translate-y-[2px] disabled:cursor-wait disabled:opacity-80"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Generating Puzzle…</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>Generate Puzzle</span>
              </>
            )}
          </button>
        </div>
      </footer>
    </div>
  );
}
