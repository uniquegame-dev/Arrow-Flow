import {useMemo, useState} from 'react';
import {CheckCircle2, ChevronLeft, Lock} from 'lucide-react';
import {
  ACHIEVEMENT_CATEGORIES,
  AchievementsState,
  getAchievementDisplayList,
  TOTAL_ACHIEVEMENTS,
} from '../game/achievements';
import {soundEngine, triggerHapticPreset} from '../game/audio';
import {DailyStorageState, ModeStatsState} from '../game/modeStorage';
import {ProgressionState} from '../game/progression';
import {RecordsState} from '../game/records';
import {AchievementGlyph} from './AchievementIcon';

interface AchievementsScreenProps {
  achievements: AchievementsState;
  progression: ProgressionState;
  modeStats: ModeStatsState;
  dailyState: DailyStorageState;
  records: RecordsState;
  todayUtcKey: string;
  hapticsEnabled: boolean;
  onBack: () => void;
}

type AchievementFilter = 'all' | 'unlocked' | 'locked';

function formatUnlockDate(iso: string | null): string {
  if (!iso) return 'Unlocked';
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return 'Unlocked';
  try {
    return dt.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return 'Unlocked';
  }
}

export function AchievementsScreen({
  achievements,
  progression,
  modeStats,
  dailyState,
  records,
  todayUtcKey,
  hapticsEnabled,
  onBack,
}: AchievementsScreenProps) {
  const [filter, setFilter] = useState<AchievementFilter>('all');

  const items = useMemo(
    () =>
      getAchievementDisplayList(achievements, {
        progression,
        modeStats,
        dailyState,
        records,
        todayUtcKey,
      }),
    [achievements, dailyState, modeStats, progression, records, todayUtcKey],
  );

  const unlockedCount = items.filter((i) => i.unlocked).length;
  const percent = Math.round((unlockedCount / TOTAL_ACHIEVEMENTS) * 100);

  const filteredItems = items.filter((item) => {
    if (filter === 'unlocked') return item.unlocked;
    if (filter === 'locked') return !item.unlocked;
    return true;
  });

  return (
    <div
      className="relative flex h-dvh w-full flex-col overflow-hidden bg-gradient-to-b from-[#FFFDF7] via-[#F8FAFC] to-[#F1F5F9]"
      data-testid="achievements-screen"
    >
      {/* Header */}
      <header
        className="flex shrink-0 items-center justify-between border-b border-[#E5E9F2] bg-white/95 pb-3 sm:px-6"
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
          data-testid="achievements-back-button"
          className="flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#E5E9F2] bg-[#F7F9FC] px-3 text-xs font-bold text-[#3B4457] transition-colors hover:bg-[#ECEFF6] hover:text-[#141824]"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Back</span>
        </button>

        <h1 className="text-base font-black tracking-tight text-[#141418]">
          Achievements
        </h1>

        <div
          className="min-w-[68px] text-right text-sm font-black text-[#D97706] tabular-nums"
          data-testid="achievements-header-count"
        >
          {unlockedCount}/{TOTAL_ACHIEVEMENTS}
        </div>
      </header>

      {/* Progress & Filter Bar */}
      <div className="shrink-0 border-b border-[#EEF1F7] bg-white px-4 py-3 sm:px-6">
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#EEF2F9]">
              <div
                className="h-full rounded-full bg-[#F59E0B] transition-all"
                style={{width: `${percent}%`}}
              />
            </div>
            <span className="text-xs font-extrabold text-[#5B6272] tabular-nums">
              {percent}%
            </span>
          </div>

          <div
            className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#F3F6FA] p-1"
            role="tablist"
            aria-label="Filter achievements"
          >
            {(
              [
                {id: 'all', label: `All (${TOTAL_ACHIEVEMENTS})`},
                {id: 'unlocked', label: `Unlocked (${unlockedCount})`},
                {id: 'locked', label: `Locked (${TOTAL_ACHIEVEMENTS - unlockedCount})`},
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`achievements-filter-${tab.id}`}
                  onClick={() => {
                    soundEngine.unlockFromGesture();
                    soundEngine.playButtonPress();
                    setFilter(tab.id);
                  }}
                  className={`min-h-[36px] cursor-pointer whitespace-nowrap rounded-lg px-2 text-xs font-extrabold transition-colors ${
                    active
                      ? 'bg-white text-[#141418] shadow-xs'
                      : 'text-[#5B6272] hover:text-[#141418]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scrollable Category List */}
      <main
        className="cw-scroll min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6"
        style={{paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))'}}
      >
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
          {filteredItems.length === 0 ? (
            <div className="rounded-2xl border border-[#E5E9F2] bg-white px-6 py-10 text-center">
              <p className="text-sm font-bold text-[#5B6272]">
                {filter === 'unlocked'
                  ? 'No achievements unlocked yet. Complete puzzles to earn your first!'
                  : 'Every achievement unlocked — ArrowFlow Legend!'}
              </p>
            </div>
          ) : (
            ACHIEVEMENT_CATEGORIES.map((category) => {
              const catItems = filteredItems.filter(
                (i) => i.definition.category === category.id,
              );
              if (catItems.length === 0) return null;

              const catAll = items.filter(
                (i) => i.definition.category === category.id,
              );
              const catDone = catAll.filter((i) => i.unlocked).length;

              return (
                <section key={category.id} aria-label={category.label}>
                  <div className="mb-2.5 flex items-baseline justify-between px-1">
                    <h2 className="text-sm font-black tracking-tight text-[#141418]">
                      {category.label}
                    </h2>
                    <span className="text-xs font-bold text-[#7A8294] tabular-nums">
                      {catDone} / {catAll.length}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {catItems.map((entry) => {
                      const pct = Math.round((entry.progress / entry.target) * 100);
                      return (
                        <article
                          key={entry.definition.id}
                          data-testid={`achievement-card-${entry.definition.id}`}
                          data-unlocked={entry.unlocked ? '1' : '0'}
                          className={`flex items-start gap-3 rounded-2xl border p-3.5 transition-colors ${
                            entry.unlocked
                              ? 'border-[#FDE68A] bg-white shadow-[0_6px_16px_rgba(217,119,6,0.06)]'
                              : 'border-[#E5E9F2] bg-white/80'
                          }`}
                        >
                          <div
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                              entry.unlocked
                                ? 'bg-[#FFFBEB] text-[#D97706]'
                                : 'bg-[#F1F5F9] text-[#94A3B8]'
                            }`}
                          >
                            <AchievementGlyph
                              icon={entry.definition.icon}
                              className="h-5 w-5"
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <h3
                                className={`text-sm leading-snug font-black ${
                                  entry.unlocked ? 'text-[#141418]' : 'text-[#475569]'
                                }`}
                              >
                                {entry.definition.name}
                              </h3>
                              {entry.unlocked ? (
                                <CheckCircle2
                                  className="h-4 w-4 shrink-0 text-[#10B981]"
                                  aria-label="Unlocked"
                                />
                              ) : (
                                <Lock
                                  className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]"
                                  aria-label="Locked"
                                />
                              )}
                            </div>

                            <p className="mt-0.5 text-xs leading-snug font-medium text-[#5B6272]">
                              {entry.definition.description}
                            </p>

                            {entry.unlocked ? (
                              <p className="mt-2 text-[11px] font-bold text-[#059669]">
                                {formatUnlockDate(entry.unlockedAt)}
                              </p>
                            ) : (
                              <div className="mt-2 flex items-center gap-2">
                                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#E2E8F0]">
                                  <div
                                    className="h-full rounded-full bg-[#94A3B8]"
                                    style={{width: `${pct}%`}}
                                  />
                                </div>
                                <span className="text-[10px] font-extrabold text-[#64748B] tabular-nums">
                                  {entry.progress}/{entry.target}
                                </span>
                              </div>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              );
            })
          )}
        </div>
      </main>
    </div>
  );
}
