import {ArrowRight, Sparkles} from 'lucide-react';
import {TUTORIAL_PROMPTS, TutorialStepNumber} from '../game/tutorial';

interface TutorialBannerProps {
  step: TutorialStepNumber;
  onAdvanceStep: () => void;
  onSkip: () => void;
}

export function TutorialBanner({
  step,
  onAdvanceStep,
  onSkip,
}: TutorialBannerProps) {
  const prompt = TUTORIAL_PROMPTS[step];
  const needsNextButton = step === 2 || step === 3;

  return (
    <div
      className="mx-auto flex w-full max-w-md items-center justify-between gap-2.5 rounded-2xl border border-[#D8E2F4] bg-[#F4F8FF] px-3.5 py-2 shadow-[0_4px_14px_rgba(37,99,235,0.08)]"
      data-testid="tutorial-banner"
      data-tutorial-step={step}
      role="region"
      aria-label={`Tutorial Step ${step} of 5`}
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-extrabold tracking-wider text-[#2563EB] uppercase tabular-nums">
            Tutorial {step}/5
          </span>
          <span className="text-[10px] font-bold text-[#647084]">· {prompt.title}</span>
        </div>
        <p
          className="mt-0.5 text-xs leading-snug font-bold text-[#141824] sm:text-[13px]"
          data-testid="tutorial-instruction"
        >
          {prompt.instruction}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        {needsNextButton && (
          <button
            type="button"
            onClick={onAdvanceStep}
            data-testid="tutorial-next-button"
            className="flex min-h-[34px] cursor-pointer items-center gap-1 rounded-xl bg-[#2563EB] px-3 py-1.5 text-xs font-extrabold text-white transition-colors hover:bg-[#1D4ED8] active:scale-[0.97]"
          >
            <span>{step === 3 ? 'Got it' : 'Next'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}

        <button
          type="button"
          onClick={onSkip}
          data-testid="tutorial-skip-button"
          className="flex min-h-[34px] cursor-pointer items-center rounded-xl border border-[#DCE4F2] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#5B6272] transition-colors hover:bg-[#EDF1F7] hover:text-[#141418]"
        >
          Skip
        </button>
      </div>
    </div>
  );
}

interface TutorialReadyModalProps {
  onStartGame: () => void;
}

export function TutorialReadyModal({onStartGame}: TutorialReadyModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141418]/26 p-4 backdrop-blur-[2px]"
      style={{
        paddingTop: 'max(1rem, env(safe-area-inset-top))',
        paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="You're Ready"
      data-testid="tutorial-ready-modal"
    >
      <div className="cw-modal-in w-full max-w-[350px] rounded-[28px] border border-[#E5E9F2] bg-white p-6 text-center shadow-[0_20px_52px_rgba(20,20,24,0.16)] sm:p-7">
        <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#2563EB]/12"
          />
          <span className="cw-trophy-pop relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2563EB] text-white shadow-[0_8px_22px_rgba(37,99,235,0.28)]">
            <Sparkles className="h-7 w-7 stroke-[2.2]" />
          </span>
        </div>

        <p className="mb-1 text-[11px] font-bold tracking-[0.08em] text-[#2563EB] uppercase">
          ArrowFlow
        </p>
        <h2 className="text-[26px] leading-tight font-black tracking-tight text-[#141418]">
          You&apos;re Ready!
        </h2>
        <p className="mt-2 text-sm leading-relaxed font-medium text-[#5B6272]">
          Clear every arrow path, protect your hearts, and build fast combos across 100 levels.
        </p>

        <button
          type="button"
          data-start="true"
          data-testid="tutorial-ready-button"
          onClick={onStartGame}
          className="af-btn-primary mt-6 flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#2563EB] py-3 text-sm font-extrabold text-white transition-all hover:bg-[#1D4ED8]"
        >
          <span>Start Level 1</span>
          <ArrowRight className="h-4 w-4 stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
}
