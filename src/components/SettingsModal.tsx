import {useState} from 'react';
import {
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Smartphone,
  Sparkles,
  Volume2,
  VolumeX,
  X,
  Play,
} from 'lucide-react';
import {soundEngine} from '../game/audio';
import {SettingsState} from '../game/progression';
import {APP_VERSION} from '../game/storage';

interface SettingsModalProps {
  settings: SettingsState;
  onUpdateSettings: (patch: Partial<SettingsState>) => void;
  onReplayTutorial?: () => void;
  onClose: () => void;
}

function ToggleRow({
  icon,
  title,
  description,
  checked,
  onToggle,
  testId,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  checked: boolean;
  onToggle: () => void;
  testId: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      data-testid={testId}
      onClick={onToggle}
      className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] px-3.5 py-2.5 text-left transition-colors hover:bg-[#EFF3F9] active:scale-[0.995]"
    >
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E5E9F2] bg-white text-[#141418]">
          {icon}
        </span>
        <div className="min-w-0">
          <div className="text-sm font-bold text-[#141418]">{title}</div>
          <div className="truncate text-[11px] font-medium text-[#5B6272]">
            {description}
          </div>
        </div>
      </div>

      <span
        aria-hidden="true"
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
          checked ? 'bg-[#10B981]' : 'bg-[#CBD2DF]'
        }`}
      >
        <span
          className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow-xs transition-transform ${
            checked ? 'translate-x-5.5' : 'translate-x-1'
          }`}
        />
      </span>
    </button>
  );
}

export function SettingsModal({
  settings,
  onUpdateSettings,
  onReplayTutorial,
  onClose,
}: SettingsModalProps) {
  const [showHelp, setShowHelp] = useState(false);

  return (
      <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-[#141418]/28 backdrop-blur-[2px] sm:items-center sm:p-4"
      style={{
        paddingTop: 'env(safe-area-inset-top)',
        paddingLeft: 'env(safe-area-inset-left)',
        paddingRight: 'env(safe-area-inset-right)',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Settings"
      data-testid="settings-modal"
      onClick={onClose}
    >
      <div
        className="sm-drawer-up flex max-h-[86dvh] w-full max-w-md flex-col rounded-t-3xl border border-[#E5E9F2] bg-white shadow-[0_16px_44px_rgba(20,20,24,0.14)] sm:rounded-3xl"
        style={{paddingBottom: 'max(1rem, env(safe-area-inset-bottom))'}}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#EEF1F7] px-5 py-4">
          <div>
            <h2 className="text-lg font-black tracking-tight text-[#141418]">
              Settings
            </h2>
            <p className="text-xs font-medium text-[#5B6272]">
              Preferences save automatically
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            data-testid="settings-close"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#E5E9F2] bg-[#F7F9FC] text-[#5B6272] transition-colors hover:bg-[#ECEFF6] hover:text-[#141418]"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Body — 5 items only: Sound, Haptics, Reduced Motion, How to Play, Version */}
        <div className="cw-scroll flex flex-col gap-2.5 overflow-y-auto px-5 py-4">
          <ToggleRow
            icon={
              settings.muted ? (
                <VolumeX className="h-4.5 w-4.5 text-[#5B6272]" />
              ) : (
                <Volume2 className="h-4.5 w-4.5 text-[#141418]" />
              )
            }
            title="Sound Effects"
            description={settings.muted ? 'Muted' : 'Whoosh, chimes & feedback'}
            checked={!settings.muted}
            onToggle={() => onUpdateSettings({muted: !settings.muted})}
            testId="settings-sound-toggle"
          />

          <ToggleRow
            icon={<Smartphone className="h-4.5 w-4.5 text-[#141418]" />}
            title="Haptics"
            description={
              settings.hapticsEnabled
                ? 'Subtle tap vibrations enabled'
                : 'Vibrations turned off'
            }
            checked={settings.hapticsEnabled}
            onToggle={() =>
              onUpdateSettings({hapticsEnabled: !settings.hapticsEnabled})
            }
            testId="settings-haptics-toggle"
          />

          <ToggleRow
            icon={<Sparkles className="h-4.5 w-4.5 text-[#141418]" />}
            title="Reduced Motion"
            description={
              settings.reducedMotion
                ? 'Minimal transitions & effects'
                : 'Full slither & particle effects'
            }
            checked={settings.reducedMotion}
            onToggle={() =>
              onUpdateSettings({reducedMotion: !settings.reducedMotion})
            }
            testId="settings-reduced-motion-toggle"
          />

          {/* Expandable How to Play */}
          <div className="overflow-hidden rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC]">
            <button
              type="button"
              onClick={() => setShowHelp((v) => !v)}
              aria-expanded={showHelp}
              data-testid="settings-how-to-play"
              className="flex min-h-[56px] w-full cursor-pointer items-center justify-between px-3.5 py-2.5 text-left transition-colors hover:bg-[#EFF3F9]"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5E9F2] bg-white text-[#141418]">
                  <HelpCircle className="h-4.5 w-4.5" />
                </span>
                <span className="text-sm font-bold text-[#141418]">
                  How to Play
                </span>
              </span>
              {showHelp ? (
                <ChevronUp className="h-4 w-4 text-[#5B6272]" />
              ) : (
                <ChevronDown className="h-4 w-4 text-[#5B6272]" />
              )}
            </button>
            {showHelp && (
              <div className="border-t border-[#E5E9F2] bg-white px-4 py-3 text-xs leading-relaxed text-[#5B6272]">
                <ol className="list-decimal space-y-1.5 pl-4">
                  <li>
                    <strong className="text-[#141418]">Trace the arrow head:</strong>{' '}
                    Check if the straight line ahead is clear to the board edge.
                  </li>
                  <li>
                    <strong className="text-[#141418]">Tap to clear:</strong>{' '}
                    Unblocked arrows slither out immediately—chain taps fast to build combos.
                  </li>
                  <li>
                    <strong className="text-[#141418]">Guard your hearts:</strong>{' '}
                    Blocked arrows bounce back and cost 1 heart. Pinch or scroll to zoom out slightly and press Fit View anytime.
                  </li>
                </ol>
                <div className="mt-2.5 border-t border-[#EEF1F7] pt-2 text-[11px] font-medium text-[#7A8294]">
                  Keys: H Hint · R Restart · F Fit View · L Levels · M Mute
                </div>
                {onReplayTutorial && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.unlockFromGesture();
                      soundEngine.playButtonPress();
                      onReplayTutorial();
                    }}
                    data-testid="replay-tutorial-button"
                    className="mt-3 flex min-h-[38px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-2 text-xs font-extrabold text-[#1D4ED8] transition-colors hover:bg-[#DBEAFE] active:scale-[0.98]"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Replay Tutorial</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Version info */}
          <div className="flex items-center justify-between border-t border-[#EEF1F7] px-1 pt-3 text-[11px] font-semibold text-[#7A8294]">
            <span>ArrowFlow</span>
            <span className="tabular-nums" data-testid="app-version">
              v{APP_VERSION}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
