import {useState} from 'react';
import {
  Award,
  BarChart3,
  Check,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Trash2,
  Trophy,
  X,
} from 'lucide-react';
import {soundEngine, triggerHapticPreset} from '../game/audio';
import {
  MAX_DISPLAY_NAME_LENGTH,
  PLAYER_AVATARS,
  PlayerAvatarId,
  PlayerProfileSummary,
  sanitizeDisplayName,
} from '../game/profile';
import {PlayerAvatarGlyph} from './AchievementIcon';

interface PlayerProfileScreenProps {
  summary: PlayerProfileSummary;
  hapticsEnabled: boolean;
  onBack: () => void;
  onUpdateDisplayName: (name: string) => void;
  onUpdateAvatar: (avatarId: PlayerAvatarId) => void;
  onOpenAchievements: () => void;
  onOpenStatistics: () => void;
  onOpenRecords: () => void;
  onRequestResetAll: () => void;
}

export function PlayerProfileScreen({
  summary,
  hapticsEnabled,
  onBack,
  onUpdateDisplayName,
  onUpdateAvatar,
  onOpenAchievements,
  onOpenStatistics,
  onOpenRecords,
  onRequestResetAll,
}: PlayerProfileScreenProps) {
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(summary.displayName);

  const currentAvatar =
    PLAYER_AVATARS.find((a) => a.id === summary.avatarId) ?? PLAYER_AVATARS[0];

  const handleSaveName = () => {
    soundEngine.unlockFromGesture();
    soundEngine.playButtonPress();
    triggerHapticPreset('button', hapticsEnabled);
    const sanitized = sanitizeDisplayName(draftName);
    onUpdateDisplayName(sanitized);
    setDraftName(sanitized);
    setEditingName(false);
  };

  return (
    <div
      className="relative flex h-dvh w-full flex-col overflow-hidden bg-gradient-to-b from-[#EAF2FF] via-[#F7FAFF] to-[#F8FAFC]"
      data-testid="profile-screen"
    >
      {/* Header */}
      <header
        className="flex shrink-0 items-center justify-between border-b border-[#DDE6F4] bg-white/95 pb-3 sm:px-6"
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
          data-testid="profile-back-button"
          className="flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#E5E9F2] bg-[#F7F9FC] px-3 text-xs font-bold text-[#3B4457] transition-colors hover:bg-[#ECEFF6] hover:text-[#141824]"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Back</span>
        </button>

        <h1 className="text-base font-black tracking-tight text-[#141418]">
          Player Profile
        </h1>

        <div className="w-[72px]" aria-hidden="true" />
      </header>

      {/* Scrollable Body */}
      <main
        className="cw-scroll min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6"
        style={{paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))'}}
      >
        <div className="mx-auto flex w-full max-w-lg flex-col gap-4">
          {/* Identity Card */}
          <section className="rounded-3xl border border-[#DDE6F4] bg-white p-5 shadow-[0_12px_30px_rgba(37,99,235,0.06)]">
            <div className="flex items-start gap-4">
              <div
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#E5E9F2]"
                style={{
                  backgroundColor: currentAvatar.bgColor,
                  color: currentAvatar.accentColor,
                }}
                data-testid="profile-avatar-badge"
              >
                <PlayerAvatarGlyph avatarId={currentAvatar.id} className="h-8 w-8" />
              </div>

              <div className="min-w-0 flex-1">
                {!editingName ? (
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h2
                        className="truncate text-xl font-black tracking-tight text-[#141418]"
                        data-testid="profile-display-name"
                      >
                        {summary.displayName}
                      </h2>
                      <p
                        className="mt-0.5 text-xs font-extrabold text-[#2563EB]"
                        data-testid="profile-player-title"
                      >
                        {summary.title.title}
                        {summary.nextTitle
                          ? ` · Next at ${summary.nextTitle.minAchievements} achievements`
                          : ' · Top Title'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.unlockFromGesture();
                        soundEngine.playButtonPress();
                        setDraftName(summary.displayName);
                        setEditingName(true);
                      }}
                      data-testid="profile-edit-name-button"
                      className="flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-[#E5E9F2] bg-[#F7F9FC] px-3 text-xs font-bold text-[#3B4457] transition-colors hover:bg-[#ECEFF6] hover:text-[#141418]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSaveName();
                    }}
                    className="flex flex-col gap-2"
                  >
                    <label htmlFor="player-display-name-input" className="sr-only">
                      Display Name
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        id="player-display-name-input"
                        type="text"
                        value={draftName}
                        maxLength={MAX_DISPLAY_NAME_LENGTH}
                        autoFocus
                        onChange={(e) => setDraftName(e.target.value)}
                        data-testid="profile-name-input"
                        placeholder="Player"
                        className="h-10 min-w-0 flex-1 rounded-xl border border-[#2563EB] bg-white px-3 text-sm font-bold text-[#141418] outline-none"
                      />
                      <button
                        type="submit"
                        data-testid="profile-save-name-button"
                        aria-label="Save name"
                        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#2563EB] text-white transition-colors hover:bg-[#1D4ED8]"
                      >
                        <Check className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDraftName(summary.displayName);
                          setEditingName(false);
                        }}
                        data-testid="profile-cancel-name-button"
                        aria-label="Cancel editing name"
                        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E5E9F2] bg-[#F7F9FC] text-[#5B6272]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-[11px] font-medium text-[#7A8294]">
                      Up to {MAX_DISPLAY_NAME_LENGTH} characters · stored locally on this device
                    </p>
                  </form>
                )}
              </div>
            </div>

            {/* Avatar Selector Strip */}
            <div className="mt-4 border-t border-[#EEF1F7] pt-3.5">
              <p className="mb-2 text-[11px] font-bold tracking-wider text-[#7A8294] uppercase">
                Profile Icon
              </p>
              <div className="grid grid-cols-6 gap-2" role="radiogroup" aria-label="Profile icon">
                {PLAYER_AVATARS.map((avatar) => {
                  const selected = avatar.id === summary.avatarId;
                  return (
                    <button
                      key={avatar.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      aria-label={avatar.label}
                      data-testid={`profile-avatar-${avatar.id}`}
                      onClick={() => {
                        soundEngine.unlockFromGesture();
                        soundEngine.playButtonPress();
                        triggerHapticPreset('button', hapticsEnabled);
                        onUpdateAvatar(avatar.id);
                      }}
                      className={`flex h-11 cursor-pointer items-center justify-center rounded-xl border transition-all ${
                        selected
                          ? 'border-[#2563EB] ring-2 ring-[#2563EB]/25'
                          : 'border-[#E5E9F2] bg-[#F7F9FC] hover:bg-white'
                      }`}
                      style={
                        selected
                          ? {backgroundColor: avatar.bgColor, color: avatar.accentColor}
                          : {color: '#64748B'}
                      }
                    >
                      <PlayerAvatarGlyph avatarId={avatar.id} className="h-5 w-5" />
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Summary 2x2 Grid */}
          <section
            className="grid grid-cols-2 gap-3"
            aria-label="Player progression highlights"
          >
            <div className="rounded-2xl border border-[#DDE6F4] bg-white px-4 py-3.5">
              <div className="text-[11px] font-bold tracking-wider text-[#7A8294] uppercase">
                Puzzles Solved
              </div>
              <div
                className="mt-1 text-2xl font-black text-[#141418] tabular-nums"
                data-testid="profile-total-puzzles"
              >
                {summary.totalPuzzlesCompleted}
              </div>
            </div>

            <div className="rounded-2xl border border-[#DDE6F4] bg-white px-4 py-3.5">
              <div className="text-[11px] font-bold tracking-wider text-[#7A8294] uppercase">
                Best Combo
              </div>
              <div className="mt-1 text-2xl font-black text-[#10B981] tabular-nums">
                {summary.bestComboAllModes > 0 ? `${summary.bestComboAllModes}×` : '—'}
              </div>
            </div>

            <div className="rounded-2xl border border-[#DDE6F4] bg-white px-4 py-3.5">
              <div className="text-[11px] font-bold tracking-wider text-[#7A8294] uppercase">
                Daily Streak
              </div>
              <div className="mt-1 text-2xl font-black text-[#EA580C] tabular-nums">
                {summary.dailyStreak.currentStreak}d
              </div>
            </div>

            <div className="rounded-2xl border border-[#DDE6F4] bg-white px-4 py-3.5">
              <div className="text-[11px] font-bold tracking-wider text-[#7A8294] uppercase">
                Achievements
              </div>
              <div
                className="mt-1 text-2xl font-black text-[#D97706] tabular-nums"
                data-testid="profile-achievement-count"
              >
                {summary.achievementsUnlocked}/{summary.achievementsTotal}
              </div>
            </div>
          </section>

          {/* Campaign Progress Bar */}
          <section className="rounded-2xl border border-[#DDE6F4] bg-white p-4">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <h3 className="text-sm font-black text-[#141418]">Campaign Progress</h3>
                <p className="text-xs font-semibold text-[#5B6272]">
                  Section {summary.currentSectionId} · {summary.currentSectionTitle}
                </p>
              </div>
              <div className="text-sm font-black text-[#2563EB] tabular-nums">
                {summary.campaignCompleted}/{summary.campaignTotal} ({summary.campaignPercent}%)
              </div>
            </div>
            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#EEF2F9]">
              <div
                className="h-full rounded-full bg-[#2563EB] transition-all"
                style={{width: `${summary.campaignPercent}%`}}
              />
            </div>
          </section>

          {/* Navigation Rows */}
          <section className="overflow-hidden rounded-2xl border border-[#DDE6F4] bg-white divide-y divide-[#EEF1F7]">
            <button
              type="button"
              onClick={() => {
                soundEngine.unlockFromGesture();
                soundEngine.playButtonPress();
                triggerHapticPreset('button', hapticsEnabled);
                onOpenAchievements();
              }}
              data-testid="profile-nav-achievements"
              className="flex min-h-[58px] w-full cursor-pointer items-center justify-between px-4 py-3 text-left transition-colors hover:bg-[#F7FAFF]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFFBEB] text-[#D97706]">
                  <Award className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-extrabold text-[#141418]">
                    Achievements
                  </div>
                  <div className="text-xs font-medium text-[#5B6272] tabular-nums">
                    {summary.achievementsUnlocked} of {summary.achievementsTotal} unlocked
                  </div>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-[#7A8294]" />
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.unlockFromGesture();
                soundEngine.playButtonPress();
                triggerHapticPreset('button', hapticsEnabled);
                onOpenStatistics();
              }}
              data-testid="profile-nav-statistics"
              className="flex min-h-[58px] w-full cursor-pointer items-center justify-between px-4 py-3 text-left transition-colors hover:bg-[#F7FAFF]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                  <BarChart3 className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-extrabold text-[#141418]">
                    Detailed Statistics
                  </div>
                  <div className="text-xs font-medium text-[#5B6272]">
                    Campaign, Zen, Daily &amp; Free Play breakdowns
                  </div>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-[#7A8294]" />
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.unlockFromGesture();
                soundEngine.playButtonPress();
                triggerHapticPreset('button', hapticsEnabled);
                onOpenRecords();
              }}
              data-testid="profile-nav-records"
              className="flex min-h-[58px] w-full cursor-pointer items-center justify-between px-4 py-3 text-left transition-colors hover:bg-[#F7FAFF]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#059669]">
                  <Trophy className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-extrabold text-[#141418]">
                    Personal Records
                  </div>
                  <div className="text-xs font-medium text-[#5B6272]">
                    Best times, combos, streaks &amp; clean sweeps
                  </div>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-[#7A8294]" />
            </button>
          </section>

          {/* Isolated Reset All Data Control */}
          <section className="pt-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.unlockFromGesture();
                soundEngine.playButtonPress();
                triggerHapticPreset('button', hapticsEnabled);
                onRequestResetAll();
              }}
              data-testid="profile-reset-data-button"
              className="flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[#FECACA] bg-white px-4 py-2.5 text-xs font-bold text-[#DC2626] transition-colors hover:bg-[#FEF2F2]"
            >
              <Trash2 className="h-4 w-4" />
              <span>Reset All Local Game Data</span>
            </button>
          </section>
        </div>
      </main>
    </div>
  );
}
