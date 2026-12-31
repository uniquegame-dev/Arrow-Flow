import {useMemo} from 'react';
import {ChevronLeft} from 'lucide-react';
import {AchievementsState, collectAllDailyDates, TOTAL_ACHIEVEMENTS} from '../game/achievements';
import {soundEngine, triggerHapticPreset} from '../game/audio';
import {CAMPAIGN_TOTAL_LEVELS, CHAPTERS} from '../game/campaign';
import {computeDailyStreaks, formatUtcDateLabel} from '../game/daily';
import {DifficultyTier} from '../game/difficulty';
import {DailyStorageState, ModeStatsState} from '../game/modeStorage';
import {getChapterProgress, ProgressionState} from '../game/progression';
import {
  ComparableBestTime,
  computeCompletionRate,
  countUniquePuzzlesCompletedAllModes,
  RecordsState,
} from '../game/records';
import {FREEPLAY_SHAPE_IDS} from '../game/runtimeGenerator';

export type StatisticsTab =
  | 'overview'
  | 'campaign'
  | 'zen'
  | 'daily'
  | 'freeplay'
  | 'records';

interface StatisticsScreenProps {
  activeTab: StatisticsTab;
  onChangeTab: (tab: StatisticsTab) => void;
  progression: ProgressionState;
  modeStats: ModeStatsState;
  dailyState: DailyStorageState;
  records: RecordsState;
  achievements: AchievementsState;
  todayUtcKey: string;
  hapticsEnabled: boolean;
  onBack: () => void;
}

const TABS: ReadonlyArray<{id: StatisticsTab; label: string}> = [
  {id: 'overview', label: 'Overview'},
  {id: 'campaign', label: 'Campaign'},
  {id: 'zen', label: 'Zen'},
  {id: 'daily', label: 'Daily'},
  {id: 'freeplay', label: 'Free Play'},
  {id: 'records', label: 'Records'},
];

const DIFFICULTIES: ReadonlyArray<DifficultyTier> = [
  'Easy',
  'Medium',
  'Hard',
  'Expert',
  'Master',
];

function formatDuration(totalSeconds: number | null): string {
  if (totalSeconds === null || !Number.isFinite(totalSeconds)) return 'Not yet recorded';
  const safe = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

function formatBestTime(seconds: number | null | undefined): string {
  if (seconds === null || seconds === undefined || !Number.isFinite(seconds)) {
    return '—';
  }
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return m > 0 ? `${m}:${String(s).padStart(2, '0')}` : `${s}s`;
}

function StatTile({
  label,
  value,
  accent = '#141418',
  note,
  testId,
}: {
  label: string;
  value: string | number;
  accent?: string;
  note?: string;
  testId?: string;
}) {
  return (
    <div className="rounded-2xl border border-[#DDE6F4] bg-white px-4 py-3.5">
      <div className="text-[11px] font-bold tracking-wider text-[#7A8294] uppercase">
        {label}
      </div>
      <div
        className="mt-1 text-xl font-black tabular-nums sm:text-2xl"
        style={{color: accent}}
        data-testid={testId}
      >
        {value}
      </div>
      {note && (
        <p className="mt-0.5 text-[11px] font-medium text-[#7A8294]">{note}</p>
      )}
    </div>
  );
}

export function StatisticsScreen({
  activeTab,
  onChangeTab,
  progression,
  modeStats,
  dailyState,
  records,
  achievements,
  todayUtcKey,
  hapticsEnabled,
  onBack,
}: StatisticsScreenProps) {
  const dailyDates = useMemo(
    () => collectAllDailyDates(records, dailyState),
    [dailyState, records],
  );
  const streak = useMemo(
    () => computeDailyStreaks(dailyDates, todayUtcKey),
    [dailyDates, todayUtcKey],
  );

  const totalUnique = countUniquePuzzlesCompletedAllModes(
    progression,
    records,
    modeStats,
    dailyState,
  );
  const unlockedAchievements = Object.keys(achievements.unlocked).length;
  const bestComboAll = Math.max(progression.bestComboAll, records.crossModeBestCombo);

  // Consistent completion rate across finalized challenge attempts (Campaign + Daily + Free Play)
  const challengeCounters = {
    won:
      records.attemptsByMode.campaign.won +
      records.attemptsByMode.daily.won +
      records.attemptsByMode.freeplay.won,
    failedOrAbandoned:
      records.attemptsByMode.campaign.failedOrAbandoned +
      records.attemptsByMode.daily.failedOrAbandoned +
      records.attemptsByMode.freeplay.failedOrAbandoned,
  };
  const overallRate = computeCompletionRate(challengeCounters);
  const campaignRate = computeCompletionRate(records.attemptsByMode.campaign);
  const dailyRate = computeCompletionRate(records.attemptsByMode.daily);
  const freePlayRate = computeCompletionRate(records.attemptsByMode.freeplay);

  const campaignCount = progression.completedLevels.length;
  const zenCount = Math.max(
    modeStats.zen.puzzlesCompleted,
    records.zenLegacyBaseline + records.zenSolvedKeys.length,
  );
  const dailyCount = Math.max(dailyState.totalCompletedDays, dailyDates.length);
  const fpCount = Math.max(
    modeStats.freeplay.puzzlesCompleted,
    records.freeplayLegacyBaseline + records.freeplaySolvedKeys.length,
  );

  const maxModeCount = Math.max(1, campaignCount, zenCount, dailyCount, fpCount);

  const comparableTimes: ComparableBestTime[] = useMemo(() => {
    const all = Object.values(records.bestTimeByIdentity);
    return all.sort((a, b) => a.bestTimeSec - b.bestTimeSec);
  }, [records.bestTimeByIdentity]);

  const recentDailyHistory = useMemo(() => {
    return Object.values(dailyState.records)
      .filter((r) => r.completed)
      .sort((a, b) => b.dateKey.localeCompare(a.dateKey))
      .slice(0, 14);
  }, [dailyState.records]);

  const campaignByTier = useMemo(() => {
    const counts: Record<DifficultyTier, number> = {
      Easy: 0,
      Medium: 0,
      Hard: 0,
      Expert: 0,
      Master: 0,
    };
    const totals: Record<DifficultyTier, number> = {
      Easy: 15,
      Medium: 30,
      Hard: 30,
      Expert: 15,
      Master: 10,
    };
    for (const lv of progression.completedLevels) {
      if (lv <= 15) counts.Easy++;
      else if (lv <= 45) counts.Medium++;
      else if (lv <= 75) counts.Hard++;
      else if (lv <= 90) counts.Expert++;
      else counts.Master++;
    }
    return DIFFICULTIES.map((tier) => ({
      tier,
      done: counts[tier],
      total: totals[tier],
    }));
  }, [progression.completedLevels]);

  const fpByTier = useMemo(() => {
    const hasValidated = Object.values(records.freeplayValidatedByDifficulty).some(
      (n) => n > 0,
    );
    const source = hasValidated
      ? records.freeplayValidatedByDifficulty
      : modeStats.freeplay.completedByDifficulty;
    const maxVal = Math.max(1, ...DIFFICULTIES.map((t) => source[t] ?? 0));
    return DIFFICULTIES.map((tier) => ({
      tier,
      count: source[tier] ?? 0,
      pct: Math.round(((source[tier] ?? 0) / maxVal) * 100),
    }));
  }, [modeStats.freeplay.completedByDifficulty, records.freeplayValidatedByDifficulty]);

  return (
    <div
      className="relative flex h-dvh w-full flex-col overflow-hidden bg-gradient-to-b from-[#EAF2FF] via-[#F7FAFF] to-[#F8FAFC]"
      data-testid="statistics-screen"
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
          data-testid="statistics-back-button"
          className="flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#E5E9F2] bg-[#F7F9FC] px-3 text-xs font-bold text-[#3B4457] transition-colors hover:bg-[#ECEFF6] hover:text-[#141824]"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Back</span>
        </button>

        <h1 className="text-base font-black tracking-tight text-[#141418]">
          Statistics &amp; Records
        </h1>

        <div className="w-[72px]" aria-hidden="true" />
      </header>

      {/* Scrollable Mode Tabs */}
      <nav
        aria-label="Statistics sections"
        className="cw-scroll shrink-0 overflow-x-auto border-b border-[#EEF1F7] bg-white px-4 py-2.5 sm:px-6"
      >
        <div className="mx-auto flex w-full max-w-2xl items-center gap-1.5">
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`stats-tab-${tab.id}`}
                onClick={() => {
                  soundEngine.unlockFromGesture();
                  soundEngine.playButtonPress();
                  onChangeTab(tab.id);
                }}
                className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-xl px-3.5 text-xs font-extrabold transition-colors ${
                  active
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-[#F3F6FA] text-[#5B6272] hover:text-[#141418]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Content */}
      <main
        className="cw-scroll min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6"
        style={{paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))'}}
      >
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
          {activeTab === 'overview' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <StatTile
                  label="Unique Puzzles Solved"
                  value={totalUnique}
                  accent="#2563EB"
                  testId="stats-overview-total"
                />
                <StatTile
                  label="Challenge Completion"
                  value={overallRate !== null ? `${overallRate}%` : '—'}
                  accent="#10B981"
                  note={
                    overallRate !== null
                      ? `${challengeCounters.won} won · ${challengeCounters.failedOrAbandoned} ended`
                      : 'Tracks finalized attempts'
                  }
                />
                <StatTile
                  label="Tracked Playtime"
                  value={formatDuration(records.totalActivePlaySeconds)}
                  note="Recorded active board time"
                />
                <StatTile
                  label="Achievements"
                  value={`${unlockedAchievements}/${TOTAL_ACHIEVEMENTS}`}
                  accent="#D97706"
                />
              </div>

              <section className="rounded-2xl border border-[#DDE6F4] bg-white p-4">
                <h2 className="mb-3 text-sm font-black text-[#141418]">
                  Clears by Game Mode
                </h2>
                <div className="flex flex-col gap-3">
                  {[
                    {label: 'Campaign', count: campaignCount, color: '#2563EB'},
                    {label: 'Zen Mode', count: zenCount, color: '#10B981'},
                    {label: 'Daily Puzzle', count: dailyCount, color: '#EA580C'},
                    {label: 'Free Play', count: fpCount, color: '#7C3AED'},
                  ].map((row) => (
                    <div key={row.label} className="flex flex-col gap-1">
                      <div className="flex items-baseline justify-between text-xs font-bold">
                        <span className="text-[#141418]">{row.label}</span>
                        <span className="text-[#5B6272] tabular-nums">
                          {row.count}
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[#EEF2F9]">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${Math.round((row.count / maxModeCount) * 100)}%`,
                            backgroundColor: row.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {activeTab === 'campaign' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <StatTile
                  label="Levels Completed"
                  value={`${campaignCount}/${CAMPAIGN_TOTAL_LEVELS}`}
                  accent="#2563EB"
                />
                <StatTile
                  label="Campaign Rate"
                  value={campaignRate !== null ? `${campaignRate}%` : '—'}
                  accent="#10B981"
                />
                <StatTile
                  label="Best Combo"
                  value={progression.bestComboAll > 0 ? `${progression.bestComboAll}×` : '—'}
                />
                <StatTile
                  label="Current Target"
                  value={`Level ${progression.currentCampaignLevel}`}
                />
              </div>

              <section className="rounded-2xl border border-[#DDE6F4] bg-white p-4">
                <h2 className="mb-3 text-sm font-black text-[#141418]">
                  Chapters (20 Levels Each)
                </h2>
                <div className="flex flex-col gap-2.5">
                  {CHAPTERS.map((ch) => {
                    const prog = getChapterProgress(ch.id, progression);
                    return (
                      <div key={ch.id} className="flex flex-col gap-1">
                        <div className="flex items-baseline justify-between text-xs font-bold">
                          <span className="text-[#141418]">
                            Section {ch.id} · {ch.name}
                          </span>
                          <span className="text-[#2563EB] tabular-nums">
                            {prog.completed}/{prog.total}
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-[#EEF2F9]">
                          <div
                            className="h-full rounded-full bg-[#2563EB]"
                            style={{width: `${prog.percent}%`}}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="rounded-2xl border border-[#DDE6F4] bg-white p-4">
                <h2 className="mb-3 text-sm font-black text-[#141418]">
                  Difficulty Tier Breakdown
                </h2>
                <div className="flex flex-col gap-2.5">
                  {campaignByTier.map((row) => (
                    <div key={row.tier} className="flex flex-col gap-1">
                      <div className="flex items-baseline justify-between text-xs font-bold">
                        <span className="text-[#141418]">{row.tier}</span>
                        <span className="text-[#5B6272] tabular-nums">
                          {row.done}/{row.total}
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[#EEF2F9]">
                        <div
                          className="h-full rounded-full bg-[#10B981]"
                          style={{
                            width: `${Math.round((row.done / row.total) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {activeTab === 'zen' && (
            <div className="flex flex-col gap-3" data-testid="stats-zen-panel">
              <div className="grid grid-cols-2 gap-3">
                <StatTile
                  label="Puzzles Completed"
                  value={zenCount}
                  accent="#10B981"
                />
                <StatTile
                  label="Puzzles Started"
                  value={modeStats.zen.puzzlesStarted}
                />
                <StatTile
                  label="Arrows Cleared"
                  value={modeStats.zen.totalArrowsCleared}
                  accent="#059669"
                />
                <StatTile
                  label="Hints Used"
                  value={records.zenHintsUsed}
                  note="Unlimited calm guidance"
                />
              </div>
              <div className="rounded-2xl border border-[#D1FAE5] bg-[#ECFDF5] px-4 py-3 text-xs font-semibold text-[#065F46]">
                Zen Mode is pressure-free: no hearts, no timers, and no failure rates are tracked.
              </div>
            </div>
          )}

          {activeTab === 'daily' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <StatTile
                  label="Current Streak"
                  value={`${streak.currentStreak}d`}
                  accent="#EA580C"
                />
                <StatTile
                  label="Longest Streak"
                  value={`${streak.longestStreak}d`}
                  accent="#C2410C"
                />
                <StatTile
                  label="Total Days Solved"
                  value={dailyCount}
                />
                <StatTile
                  label="Daily Rate"
                  value={dailyRate !== null ? `${dailyRate}%` : '—'}
                />
              </div>

              <section className="rounded-2xl border border-[#DDE6F4] bg-white p-4">
                <h2 className="mb-3 text-sm font-black text-[#141418]">
                  Recent Solved UTC Dates
                </h2>
                {recentDailyHistory.length === 0 ? (
                  <p className="text-xs font-medium text-[#7A8294]">
                    No Daily Puzzles completed yet.
                  </p>
                ) : (
                  <div className="divide-y divide-[#EEF1F7]">
                    {recentDailyHistory.map((item) => (
                      <div
                        key={item.dateKey}
                        className="flex items-center justify-between py-2.5 text-xs"
                      >
                        <div>
                          <div className="font-extrabold text-[#141418]">
                            {formatUtcDateLabel(item.dateKey)}
                          </div>
                          <div className="text-[11px] font-medium text-[#7A8294]">
                            {item.shapeId} · {item.difficulty}
                          </div>
                        </div>
                        <div className="text-right font-black text-[#EA580C] tabular-nums">
                          {formatBestTime(item.bestTimeSec)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </>
          )}

          {activeTab === 'freeplay' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <StatTile
                  label="Puzzles Completed"
                  value={fpCount}
                  accent="#7C3AED"
                />
                <StatTile
                  label="Free Play Rate"
                  value={freePlayRate !== null ? `${freePlayRate}%` : '—'}
                />
                <StatTile
                  label="Shapes Explored"
                  value={`${records.freeplayShapesCompleted.length}/${FREEPLAY_SHAPE_IDS.length}`}
                  accent="#6D28D9"
                />
                <StatTile
                  label="Master Cleared"
                  value={records.freeplayValidatedMasterEarned ? 'Yes' : 'Not yet'}
                  note="Validated Master tier"
                />
              </div>

              <section className="rounded-2xl border border-[#DDE6F4] bg-white p-4">
                <h2 className="mb-3 text-sm font-black text-[#141418]">
                  Completions by Verified Difficulty
                </h2>
                <div className="flex flex-col gap-2.5">
                  {fpByTier.map((row) => (
                    <div key={row.tier} className="flex flex-col gap-1">
                      <div className="flex items-baseline justify-between text-xs font-bold">
                        <span className="text-[#141418]">{row.tier}</span>
                        <span className="text-[#7C3AED] tabular-nums">
                          {row.count}
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[#EEF2F9]">
                        <div
                          className="h-full rounded-full bg-[#7C3AED]"
                          style={{width: `${row.pct}%`}}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {activeTab === 'records' && (
            <div className="flex flex-col gap-4" data-testid="stats-records-panel">
              <div className="grid grid-cols-2 gap-3">
                <StatTile
                  label="Best Combo"
                  value={bestComboAll > 0 ? `${bestComboAll}×` : '—'}
                  accent="#10B981"
                />
                <StatTile
                  label="Longest Daily Streak"
                  value={`${streak.longestStreak}d`}
                  accent="#EA580C"
                />
                <StatTile
                  label="3-Heart Clean Sweeps"
                  value={records.perfectClearKeys.length}
                  accent="#2563EB"
                  note="Unique puzzles with 0 hearts lost"
                />
                <StatTile
                  label="Hint-Free Solves"
                  value={records.hintFreeKeys.length}
                  note="Finite-hint modes without hints"
                />
              </div>

              <section className="rounded-2xl border border-[#DDE6F4] bg-white p-4">
                <h2 className="mb-1 text-sm font-black text-[#141418]">
                  Fastest Comparable Clear Times
                </h2>
                <p className="mb-3 text-[11px] font-medium text-[#7A8294]">
                  Grouped by matching Campaign level, Daily date, or Free Play layout
                </p>

                {comparableTimes.length === 0 ? (
                  <p className="text-xs font-medium text-[#7A8294]">
                    Complete timed puzzles in Campaign, Daily, or Free Play to set personal records.
                  </p>
                ) : (
                  <div className="divide-y divide-[#EEF1F7]">
                    {comparableTimes.slice(0, 20).map((entry) => (
                      <div
                        key={entry.key}
                        className="flex items-center justify-between gap-3 py-2.5 text-xs"
                      >
                        <span className="truncate font-bold text-[#141418]">
                          {entry.label}
                        </span>
                        <span className="shrink-0 font-black text-[#2563EB] tabular-nums">
                          {formatBestTime(entry.bestTimeSec)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
