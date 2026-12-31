/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  Calendar,
  ChevronLeft,
  LayoutGrid,
  Lightbulb,
  Maximize2,
  RotateCcw,
  Settings,
  Sparkles,
} from 'lucide-react';
import {AchievementToast} from './components/AchievementToast';
import {HeartRow} from './components/HeartIcons';
import {ParticleHandle, ParticleLayer} from './components/ParticleLayer';
import {SnakeBoard, SnakeBoardHandle} from './components/SnakeBoard';
import type {StatisticsTab} from './components/StatisticsScreen';
import {TitleScreen} from './components/TitleScreen';
import {TutorialBanner, TutorialReadyModal} from './components/TutorialOverlay';
import {
  AchievementDefinition,
  AchievementsState,
  collectAllDailyDates,
  createDefaultAchievementsState,
  evaluateAndUnlockAchievements,
  saveAchievementsState,
} from './game/achievements';
import {cancelHaptics, soundEngine, triggerHapticPreset} from './game/audio';
import {
  dismissNativeSplashScreen,
  initNativeHaptics,
  initNativeSystemUi,
  minimizeNativeAndroidApp,
  registerNativeAppListeners,
  resolveAndroidBackAction,
} from './game/native';
import {subscribeVisualQuality} from './game/quality';
import {CAMPAIGN_TOTAL_LEVELS} from './game/campaign';

const loadAchievementsScreen = () =>
  import('./components/AchievementsScreen').then((m) => ({default: m.AchievementsScreen}));
const loadDailyPuzzleScreen = () =>
  import('./components/DailyPuzzleScreen').then((m) => ({default: m.DailyPuzzleScreen}));
const loadFreePlaySetupScreen = () =>
  import('./components/FreePlaySetupScreen').then((m) => ({default: m.FreePlaySetupScreen}));
const loadLevelDrawer = () =>
  import('./components/LevelDrawer').then((m) => ({default: m.LevelDrawer}));
const loadPlayerProfileScreen = () =>
  import('./components/PlayerProfileScreen').then((m) => ({default: m.PlayerProfileScreen}));
const loadSettingsModal = () =>
  import('./components/SettingsModal').then((m) => ({default: m.SettingsModal}));
const loadStatisticsScreen = () =>
  import('./components/StatisticsScreen').then((m) => ({default: m.StatisticsScreen}));
const loadStatusModal = () => import('./components/StatusModal');

const AchievementsScreen = lazy(loadAchievementsScreen);
const DailyPuzzleScreen = lazy(loadDailyPuzzleScreen);
const FreePlaySetupScreen = lazy(loadFreePlaySetupScreen);
const LevelDrawer = lazy(loadLevelDrawer);
const PlayerProfileScreen = lazy(loadPlayerProfileScreen);
const SettingsModal = lazy(loadSettingsModal);
const StatisticsScreen = lazy(loadStatisticsScreen);
const CampaignCompleteModal = lazy(() =>
  loadStatusModal().then((m) => ({default: m.CampaignCompleteModal})),
);
const DailyCompleteModal = lazy(() =>
  loadStatusModal().then((m) => ({default: m.DailyCompleteModal})),
);
const FreePlayCompleteModal = lazy(() =>
  loadStatusModal().then((m) => ({default: m.FreePlayCompleteModal})),
);
const GameOverModal = lazy(() =>
  loadStatusModal().then((m) => ({default: m.GameOverModal})),
);
const ResetDataConfirmModal = lazy(() =>
  loadStatusModal().then((m) => ({default: m.ResetDataConfirmModal})),
);
const RestartConfirmModal = lazy(() =>
  loadStatusModal().then((m) => ({default: m.RestartConfirmModal})),
);
const VictoryModal = lazy(() =>
  loadStatusModal().then((m) => ({default: m.VictoryModal})),
);
const ZenCompleteModal = lazy(() =>
  loadStatusModal().then((m) => ({default: m.ZenCompleteModal})),
);
import {
  ComboChainState,
  createComboChainState,
  evaluateComboStep,
  resetComboChain,
} from './game/combo';
import {
  computeDailyStreaks,
  DAILY_GENERATOR_VERSION,
  generateDailyPuzzle,
  getUtcDateKey,
} from './game/daily';
import {
  createHintAttemptState,
  HintAttemptState,
  requestHint,
} from './game/hints';
import {
  createDefaultDailyState,
  createDefaultModeStats,
  DailyStorageState,
  loadDailyState,
  loadModeStats,
  ModeStatsState,
  recordDailyAttemptStart,
  recordDailyCompletion,
  recordFreePlayAttemptStart,
  recordFreePlayCompletion,
  recordZenAttemptStart,
  recordZenCompletion,
  saveDailyState,
  saveModeStats,
} from './game/modeStorage';
import {
  FreePlayConfig,
  GameMode,
  GameplaySessionMeta,
  getGameModeConfig,
} from './game/modes';
import {
  createDefaultProfileState,
  derivePlayerProfileSummary,
  initializePhase06State,
  PlayerAvatarId,
  ProfileState,
  sanitizeDisplayName,
  saveProfileState,
} from './game/profile';
import {
  clampCampaignLevel,
  completeCampaignLevel,
  createDefaultProgression,
  createDefaultSettings,
  detectSectionUnlock,
  getSectionForLevel,
  getSectionRange,
  ProgressionState,
  SettingsState,
} from './game/progression';
import {
  applyAttemptEndToRecords,
  applyCompletionEventToRecords,
  AttemptEndOutcome,
  buildPuzzleIdentity,
  CompletionEvent,
  createDefaultRecordsState,
  incrementZenHintUsed,
  RecordsState,
  saveRecordsState,
} from './game/records';
import {
  createFreshRuntimeSeed,
  generateRuntimePuzzle,
  generateRuntimePuzzleAsync,
} from './game/runtimeGenerator';
import {
  buildOccupancyFromSnakes,
  findSnakeBlockerInfo,
  generateSnakeLevel,
  isSnakePathClear,
} from './game/snakeGenerator';
import {
  COMBO_RESET_MS,
  GamePhase,
  MAX_HEARTS,
  MazeSnapshot,
  SnakeData,
  VIVID_PALETTE,
} from './game/snakeTypes';
import {
  loadAppState,
  resetAllGameData,
  saveProgression,
  saveSettings,
} from './game/storage';
import {
  AttemptTimerState,
  createAttemptTimer,
  getAttemptElapsedSeconds,
  pauseAttemptTimer,
  resumeAttemptTimer,
} from './game/timer';
import {
  computeTutorialTargets,
  findCurrentTutorialBlockedTarget,
  shouldAutoStartTutorial,
  TutorialStepNumber,
} from './game/tutorial';

type ActiveScreen =
  | 'title'
  | 'daily-setup'
  | 'freeplay-setup'
  | 'profile'
  | 'achievements'
  | 'statistics'
  | 'gameplay';

type PendingConfirmAction =
  | {type: 'restart'}
  | {type: 'go-home'}
  | {type: 'open-daily-setup'}
  | {type: 'open-freeplay-setup'}
  | {type: 'new-zen'}
  | {type: 'new-freeplay'};

function cloneSnakes(snakes: SnakeData[]): SnakeData[] {
  return snakes.map((s) => ({
    ...s,
    cells: s.cells.map((c) => ({...c})),
  }));
}

interface ComboCallout {
  combo: number;
  label: string | null;
  threshold: number | null;
  key: number;
}

export default function App() {
  const initialStateRef = useRef<ReturnType<typeof loadAppState> | null>(null);
  if (initialStateRef.current === null) {
    initialStateRef.current = loadAppState();
  }
  const initialModesRef = useRef<{
    modes: ModeStatsState;
    daily: DailyStorageState;
  } | null>(null);
  if (initialModesRef.current === null) {
    initialModesRef.current = {
      modes: loadModeStats(),
      daily: loadDailyState(),
    };
  }
  const initialDateKeyRef = useRef<string | null>(null);
  if (initialDateKeyRef.current === null) {
    initialDateKeyRef.current = getUtcDateKey();
  }
  const initialPhase06Ref = useRef<ReturnType<typeof initializePhase06State> | null>(
    null,
  );
  if (initialPhase06Ref.current === null) {
    initialPhase06Ref.current = initializePhase06State({
      progression: initialStateRef.current.progression,
      modeStats: initialModesRef.current.modes,
      dailyState: initialModesRef.current.daily,
      todayUtcKey: initialDateKeyRef.current,
    });
  }

  const [progression, setProgression] = useState<ProgressionState>(
    initialStateRef.current.progression,
  );
  const [settings, setSettings] = useState<SettingsState>(
    initialStateRef.current.settings,
  );
  const [modeStats, setModeStats] = useState<ModeStatsState>(
    initialModesRef.current.modes,
  );
  const [dailyState, setDailyState] = useState<DailyStorageState>(
    initialModesRef.current.daily,
  );
  const [profile, setProfile] = useState<ProfileState>(
    initialPhase06Ref.current.profile,
  );
  const [records, setRecords] = useState<RecordsState>(
    initialPhase06Ref.current.records,
  );
  const [achievements, setAchievements] = useState<AchievementsState>(
    initialPhase06Ref.current.achievements,
  );
  const [currentDailyDateKey, setCurrentDailyDateKey] = useState<string>(
    initialDateKeyRef.current,
  );

  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('title');
  const [statisticsTab, setStatisticsTab] = useState<StatisticsTab>('overview');
  const [phase, setPhase] = useState<GamePhase>('title');
  const [sessionMeta, setSessionMeta] = useState<GameplaySessionMeta | null>(null);
  const [freePlayConfig, setFreePlayConfig] = useState<FreePlayConfig>({
    shapeChoice: 'random',
    difficulty: 'Medium',
  });
  const [selectedLevel, setSelectedLevel] = useState<number>(
    initialStateRef.current.progression.currentCampaignLevel,
  );
  const [boardInstanceKey, setBoardInstanceKey] = useState<string>('init');

  const [snapshot, setSnapshot] = useState<MazeSnapshot | null>(null);
  const [snakes, setSnakes] = useState<SnakeData[]>([]);
  const [hearts, setHearts] = useState<number>(MAX_HEARTS);
  const [justLostIndex, setJustLostIndex] = useState<number | null>(null);
  const [hintSnakeId, setHintSnakeId] = useState<number | null>(null);
  const [hintState, setHintState] = useState<HintAttemptState>(() =>
    createHintAttemptState('Easy'),
  );
  const [hintFeedback, setHintFeedback] = useState<string | null>(null);
  const [comboCallout, setComboCallout] = useState<ComboCallout | null>(null);
  const [levelBestCombo, setLevelBestCombo] = useState<number>(0);
  const [isNewBestRecord, setIsNewBestRecord] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [selectedSection, setSelectedSection] = useState<number>(() =>
    getSectionForLevel(initialStateRef.current!.progression.currentCampaignLevel),
  );
  const [unlockedSection, setUnlockedSection] = useState<number | null>(null);
  const [campaignMilestone, setCampaignMilestone] = useState<number | null>(null);
  const [lastUnlockedAchievementNames, setLastUnlockedAchievementNames] = useState<
    string[]
  >([]);
  const [achievementToastQueue, setAchievementToastQueue] = useState<
    AchievementDefinition[]
  >([]);
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState<boolean>(false);
  const [pendingConfirm, setPendingConfirm] =
    useState<PendingConfirmAction | null>(null);
  const [isTransformed, setIsTransformed] = useState<boolean>(false);
  const [isGeneratingRuntime, setIsGeneratingRuntime] = useState<boolean>(false);

  // Interactive 5-step onboarding tutorial state (Campaign first-time only)
  const [tutorialActive, setTutorialActive] = useState<boolean>(false);
  const [tutorialStep, setTutorialStep] = useState<TutorialStepNumber>(1);
  const [tutorialHighlight, setTutorialHighlight] = useState<{
    id: number | null;
    kind: 'clear' | 'blocked' | null;
  }>({id: null, kind: null});
  const [tutorialReadyOpen, setTutorialReadyOpen] = useState<boolean>(false);

  const boardRef = useRef<SnakeBoardHandle | null>(null);
  const particlesRef = useRef<ParticleHandle | null>(null);

  // Authoritative mutable refs for non-blocking rapid taps & lifecycle synchronization
  const occRef = useRef<number[][]>([]);
  const snakesRef = useRef<SnakeData[]>([]);
  const activeSnakeIdsRef = useRef<Set<number>>(new Set());
  const snapshotRef = useRef<MazeSnapshot | null>(null);
  const heartsRef = useRef<number>(MAX_HEARTS);
  const phaseRef = useRef<GamePhase>('title');
  const activeScreenRef = useRef<ActiveScreen>('title');
  const sessionMetaRef = useRef<GameplaySessionMeta | null>(null);
  const progressionRef = useRef<ProgressionState>(progression);
  const settingsRef = useRef<SettingsState>(settings);
  const modeStatsRef = useRef<ModeStatsState>(modeStats);
  const dailyStateRef = useRef<DailyStorageState>(dailyState);
  const profileRef = useRef<ProfileState>(profile);
  const recordsRef = useRef<RecordsState>(records);
  const achievementsRef = useRef<AchievementsState>(achievements);
  const currentDailyDateKeyRef = useRef<string>(currentDailyDateKey);
  const freePlayConfigRef = useRef<FreePlayConfig>(freePlayConfig);
  const hintSnakeIdRef = useRef<number | null>(null);
  const hintStateRef = useRef<HintAttemptState>(hintState);
  const comboChainRef = useRef<ComboChainState>(createComboChainState());
  const attemptTimerRef = useRef<AttemptTimerState>(createAttemptTimer(Date.now(), true));
  const activeBoardTimerRef = useRef<AttemptTimerState>(
    createAttemptTimer(Date.now(), true),
  );
  const startBestComboRef = useRef<number>(progression.bestComboAll);
  const levelBestComboRef = useRef<number>(0);
  const comboCalloutKeyRef = useRef<number>(0);
  const sessionTokenRef = useRef<number>(0);
  const attemptCompletedRef = useRef<boolean>(false);
  const attemptEndedRef = useRef<boolean>(false);
  const attemptSeqRef = useRef<number>(0);
  const attemptIdRef = useRef<string | null>(null);
  const hintsUsedInAttemptRef = useRef<number>(0);
  const heartsLostInAttemptRef = useRef<number>(0);
  const boardSeqRef = useRef<number>(0);
  const runtimeSeedSeqRef = useRef<number>(0);
  const runtimeGenAbortRef = useRef<AbortController | null>(null);
  const freePlayGenLockRef = useRef<boolean>(false);

  const tutorialActiveRef = useRef<boolean>(false);
  const tutorialStepRef = useRef<TutorialStepNumber>(1);
  const drawerOpenRef = useRef<boolean>(false);
  const settingsOpenRef = useRef<boolean>(false);
  const resetConfirmOpenRef = useRef<boolean>(false);
  const pendingConfirmRef = useRef<PendingConfirmAction | null>(null);
  const tutorialReadyOpenRef = useRef<boolean>(false);
  const isGeneratingRuntimeRef = useRef<boolean>(false);
  const hasActiveMidProgressRef = useRef<() => boolean>(() => false);
  const appHiddenRef = useRef<boolean>(false);
  const navLockUntilRef = useRef<number>(0);

  const victoryTimerRef = useRef<number | null>(null);
  const gameOverTimerRef = useRef<number | null>(null);
  const heartTimerRef = useRef<number | null>(null);
  const comboTimerRef = useRef<number | null>(null);
  const tutorialDemoTimerRef = useRef<number | null>(null);

  snapshotRef.current = snapshot;
  phaseRef.current = phase;
  activeScreenRef.current = activeScreen;
  sessionMetaRef.current = sessionMeta;
  progressionRef.current = progression;
  settingsRef.current = settings;
  modeStatsRef.current = modeStats;
  dailyStateRef.current = dailyState;
  profileRef.current = profile;
  recordsRef.current = records;
  achievementsRef.current = achievements;
  currentDailyDateKeyRef.current = currentDailyDateKey;
  freePlayConfigRef.current = freePlayConfig;
  hintSnakeIdRef.current = hintSnakeId;
  hintStateRef.current = hintState;
  tutorialActiveRef.current = tutorialActive;
  tutorialStepRef.current = tutorialStep;
  drawerOpenRef.current = drawerOpen;
  settingsOpenRef.current = settingsOpen;
  resetConfirmOpenRef.current = resetConfirmOpen;
  pendingConfirmRef.current = pendingConfirm;
  tutorialReadyOpenRef.current = tutorialReadyOpen;
  isGeneratingRuntimeRef.current = isGeneratingRuntime;

  const activeMode: GameMode = sessionMeta?.mode ?? 'campaign';
  const modeConfig = getGameModeConfig(activeMode);

  const clearPendingTimers = useCallback(() => {
    sessionTokenRef.current += 1;
    if (victoryTimerRef.current !== null) {
      window.clearTimeout(victoryTimerRef.current);
      victoryTimerRef.current = null;
    }
    if (gameOverTimerRef.current !== null) {
      window.clearTimeout(gameOverTimerRef.current);
      gameOverTimerRef.current = null;
    }
    if (heartTimerRef.current !== null) {
      window.clearTimeout(heartTimerRef.current);
      heartTimerRef.current = null;
    }
    if (comboTimerRef.current !== null) {
      window.clearTimeout(comboTimerRef.current);
      comboTimerRef.current = null;
    }
    if (tutorialDemoTimerRef.current !== null) {
      window.clearTimeout(tutorialDemoTimerRef.current);
      tutorialDemoTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearPendingTimers();
      runtimeGenAbortRef.current?.abort();
    };
  }, [clearPendingTimers]);

  // Global gesture-only audio unlock (never triggered automatically inside page-load effects)
  useEffect(() => {
    const unlockOnce = () => {
      soundEngine.unlockFromGesture();
    };
    window.addEventListener('pointerdown', unlockOnce, {passive: true});
    window.addEventListener('keydown', unlockOnce, {passive: true});
    return () => {
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
    };
  }, []);

  // Synchronize Web Audio mute state
  useEffect(() => {
    soundEngine.setMuted(settings.muted);
  }, [settings.muted]);

  // Synchronize reduced motion attribute
  useEffect(() => {
    document.documentElement.dataset.reducedMotion = settings.reducedMotion
      ? '1'
      : '0';
  }, [settings.reducedMotion]);

  // Synchronize body state attribute cleanly
  useEffect(() => {
    document.body.dataset.state =
      activeScreen !== 'gameplay'
        ? 'title'
        : phase === 'victory' || phase === 'gameover'
          ? 'gameover'
          : phase;
  }, [activeScreen, phase]);

  // Refresh UTC daily date key when viewing Home or Daily setup (never disrupts active gameplay)
  const refreshDailyDateKeyIfSafe = useCallback(() => {
    const latest = getUtcDateKey();
    setCurrentDailyDateKey((prev) => (prev === latest ? prev : latest));
  }, []);

  // Pause active-play timers cleanly on tab switch, window blur, or overlay open
  const syncTimerLifecycle = useCallback(() => {
    const meta = sessionMetaRef.current;
    const cfg = getGameModeConfig(meta?.mode ?? 'campaign');
    const hidden = typeof document !== 'undefined' && document.hidden;
    const isModalOpen =
      drawerOpenRef.current ||
      settingsOpenRef.current ||
      pendingConfirmRef.current !== null ||
      tutorialReadyOpenRef.current;
    const shouldPause =
      hidden ||
      activeScreenRef.current !== 'gameplay' ||
      phaseRef.current !== 'playing' ||
      isModalOpen;
    const now = Date.now();

    activeBoardTimerRef.current =
      shouldPause || tutorialActiveRef.current
        ? pauseAttemptTimer(activeBoardTimerRef.current, now)
        : resumeAttemptTimer(activeBoardTimerRef.current, now);

    if (!cfg.showTimer) {
      attemptTimerRef.current = pauseAttemptTimer(attemptTimerRef.current, now);
      return;
    }
    attemptTimerRef.current = shouldPause
      ? pauseAttemptTimer(attemptTimerRef.current, now)
      : resumeAttemptTimer(attemptTimerRef.current, now);
  }, []);

  useEffect(() => {
    syncTimerLifecycle();
  }, [
    activeScreen,
    drawerOpen,
    pendingConfirm,
    phase,
    settingsOpen,
    syncTimerLifecycle,
    tutorialReadyOpen,
  ]);

  // Initialize document quality attribute + idle-prefetch secondary chunks so offline navigation works seamlessly
  useEffect(() => {
    const unsub = subscribeVisualQuality(() => {});
    const prefetchAll = () => {
      void loadLevelDrawer().catch(() => {});
      void loadSettingsModal().catch(() => {});
      void loadDailyPuzzleScreen().catch(() => {});
      void loadFreePlaySetupScreen().catch(() => {});
      void loadPlayerProfileScreen().catch(() => {});
      void loadAchievementsScreen().catch(() => {});
      void loadStatisticsScreen().catch(() => {});
      void loadStatusModal().catch(() => {});
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: {timeout: number}) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId: number | null = null;
    let timeoutId: number | null = null;
    if (typeof win.requestIdleCallback === 'function') {
      idleId = win.requestIdleCallback(prefetchAll, {timeout: 1500});
    } else {
      timeoutId = window.setTimeout(prefetchAll, 700);
    }

    return () => {
      unsub();
      if (idleId !== null && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  // Native Android initialization: SystemBars contrast, Haptics adapter, and clean first-paint Splash dismissal
  useEffect(() => {
    void initNativeSystemUi();
    const cleanupHaptics = initNativeHaptics();

    let raf1 = 0;
    let raf2 = 0;
    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        void dismissNativeSplashScreen();
      });
    });
    const safetyTimer = window.setTimeout(() => {
      void dismissNativeSplashScreen();
    }, 1600);

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(safetyTimer);
      cleanupHaptics();
    };
  }, []);

  // Unified, deduplicated lifecycle handling across browser visibility + Capacitor App pause/resume
  useEffect(() => {
    const syncHiddenUi = (isHidden: boolean) => {
      if (appHiddenRef.current === isHidden) {
        return;
      }
      appHiddenRef.current = isHidden;
      document.documentElement.dataset.appHidden = isHidden ? '1' : '0';
      soundEngine.setAppHidden(isHidden);
      if (isHidden) {
        cancelHaptics();
        particlesRef.current?.clear();
        if (runtimeGenAbortRef.current) {
          runtimeGenAbortRef.current.abort();
          runtimeGenAbortRef.current = null;
          setIsGeneratingRuntime(false);
        }
        const now = Date.now();
        attemptTimerRef.current = pauseAttemptTimer(attemptTimerRef.current, now);
        activeBoardTimerRef.current = pauseAttemptTimer(
          activeBoardTimerRef.current,
          now,
        );
      } else {
        if (activeScreenRef.current !== 'gameplay') {
          refreshDailyDateKeyIfSafe();
        }
        syncTimerLifecycle();
      }
    };

    const handleVisibility = () => {
      syncHiddenUi(document.hidden);
    };
    const handlePageHide = () => {
      syncHiddenUi(true);
    };
    const handlePageShow = () => {
      syncHiddenUi(document.hidden);
    };
    const handleBlur = () => {
      cancelHaptics();
      const now = Date.now();
      attemptTimerRef.current = pauseAttemptTimer(attemptTimerRef.current, now);
      activeBoardTimerRef.current = pauseAttemptTimer(
        activeBoardTimerRef.current,
        now,
      );
    };
    const handleFocus = () => {
      if (!document.hidden) {
        syncHiddenUi(false);
      }
      if (activeScreenRef.current !== 'gameplay') {
        refreshDailyDateKeyIfSafe();
      }
      syncTimerLifecycle();
    };
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('pageshow', handlePageShow);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('focus', handleFocus);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('pageshow', handlePageShow);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('focus', handleFocus);
    };
  }, [refreshDailyDateKeyIfSafe, syncTimerLifecycle]);

  const updateSettings = useCallback((patch: Partial<SettingsState>) => {
    const next: SettingsState = {...settingsRef.current, ...patch, version: 2};
    settingsRef.current = next;
    saveSettings(next);
    setSettings(next);
  }, []);

  const updateProfileDisplayName = useCallback((rawName: string) => {
    const next: ProfileState = {
      ...profileRef.current,
      displayName: sanitizeDisplayName(rawName),
    };
    profileRef.current = next;
    saveProfileState(next);
    setProfile(next);
  }, []);

  const updateProfileAvatar = useCallback((avatarId: PlayerAvatarId) => {
    const next: ProfileState = {
      ...profileRef.current,
      avatarId,
    };
    profileRef.current = next;
    saveProfileState(next);
    setProfile(next);
  }, []);

  const enqueueAchievementToasts = useCallback((unlocked: AchievementDefinition[]) => {
    if (unlocked.length === 0) return;
    setAchievementToastQueue((prev) => [...prev, ...unlocked]);
    soundEngine.playAchievementUnlock();
    triggerHapticPreset('achievement', settingsRef.current.hapticsEnabled);
  }, []);

  const finalizeAttemptOutcome = useCallback((outcome: AttemptEndOutcome) => {
    const meta = sessionMetaRef.current;
    const attemptId = attemptIdRef.current;
    if (!meta || tutorialActiveRef.current || !attemptId || attemptEndedRef.current) {
      return;
    }
    const now = Date.now();
    activeBoardTimerRef.current = pauseAttemptTimer(activeBoardTimerRef.current, now);
    const activeElapsedSec = getAttemptElapsedSeconds(activeBoardTimerRef.current, now);

    // Untouched boards never count as abandoned attempts unless at least one move/heart/hint happened
    if (outcome === 'abandoned') {
      const snap = snapshotRef.current;
      const cfg = getGameModeConfig(meta.mode);
      const lostHeart =
        cfg.heartAllowance !== null && heartsRef.current < cfg.heartAllowance;
      const moved = snap ? snakesRef.current.length < snap.totalSnakes : false;
      const usedHint = hintStateRef.current.used > 0 || hintsUsedInAttemptRef.current > 0;
      if (!moved && !lostHeart && !usedHint) {
        return;
      }
    }

    attemptEndedRef.current = true;
    const res = applyAttemptEndToRecords(recordsRef.current, {
      attemptId,
      mode: meta.mode,
      outcome,
      activeElapsedSec,
      endedAt: new Date().toISOString(),
    });
    let nextRecs = res.nextState;
    if (
      meta.mode !== 'zen' &&
      levelBestComboRef.current > nextRecs.crossModeBestCombo
    ) {
      nextRecs = {
        ...nextRecs,
        crossModeBestCombo: levelBestComboRef.current,
      };
    }
    recordsRef.current = nextRecs;
    saveRecordsState(nextRecs);
    setRecords(nextRecs);
  }, []);

  const handleCompletionPipeline = useCallback(
    (params: {
      event: CompletionEvent;
      nextProg: ProgressionState;
      nextModes: ModeStatsState;
      nextDaily: DailyStorageState;
      extraNewBest?: boolean;
    }) => {
      const recRes = applyCompletionEventToRecords(recordsRef.current, params.event);
      recordsRef.current = recRes.nextState;
      saveRecordsState(recRes.nextState);
      setRecords(recRes.nextState);
      if (params.extraNewBest || recRes.isNewComparableBest) {
        setIsNewBestRecord(true);
      }

      const achRes = evaluateAndUnlockAchievements(
        achievementsRef.current,
        {
          progression: params.nextProg,
          modeStats: params.nextModes,
          dailyState: params.nextDaily,
          records: recRes.nextState,
          todayUtcKey: params.event.dailyDateKey ?? currentDailyDateKeyRef.current,
        },
      );
      if (achRes.newlyUnlocked.length > 0) {
        achievementsRef.current = achRes.nextState;
        saveAchievementsState(achRes.nextState);
        setAchievements(achRes.nextState);
        setLastUnlockedAchievementNames(achRes.newlyUnlocked.map((a) => a.name));
        enqueueAchievementToasts(achRes.newlyUnlocked);
      } else {
        setLastUnlockedAchievementNames([]);
      }
    },
    [enqueueAchievementToasts],
  );

  const showComboCallout = useCallback(
    (combo: number, label: string | null, threshold: number | null) => {
      if (settingsRef.current.reducedMotion && !label) return;
      if (comboTimerRef.current !== null) {
        window.clearTimeout(comboTimerRef.current);
      }
      comboCalloutKeyRef.current += 1;
      setComboCallout({
        combo,
        label,
        threshold,
        key: comboCalloutKeyRef.current,
      });
      const token = sessionTokenRef.current;
      comboTimerRef.current = window.setTimeout(() => {
        if (sessionTokenRef.current !== token) return;
        setComboCallout(null);
      }, label ? 1120 : 880);
    },
    [],
  );

  const applySessionSnapshot = useCallback(
    (
      snap: MazeSnapshot,
      meta: GameplaySessionMeta,
      options?: {tutorial?: boolean},
    ) => {
      const isTutorial = Boolean(options?.tutorial);
      const cfg = getGameModeConfig(meta.mode);
      clearPendingTimers();
      boardRef.current?.clearAnimations();
      boardSeqRef.current += 1;
      attemptCompletedRef.current = false;
      attemptEndedRef.current = false;
      hintsUsedInAttemptRef.current = 0;
      heartsLostInAttemptRef.current = 0;
      if (isTutorial) {
        attemptIdRef.current = null;
      } else {
        attemptSeqRef.current += 1;
        attemptIdRef.current = `${meta.mode}-${Date.now()}-${attemptSeqRef.current}`;
      }

      const fresh = cloneSnakes(snap.snakes);
      occRef.current = buildOccupancyFromSnakes(snap.rows, snap.cols, fresh);
      snakesRef.current = fresh;
      activeSnakeIdsRef.current = new Set(fresh.map((s) => s.id));

      const initialHearts = cfg.heartAllowance ?? MAX_HEARTS;
      heartsRef.current = initialHearts;

      const initialHints = createHintAttemptState(
        snap.difficultyTier ?? meta.difficulty ?? 'Easy',
      );
      hintStateRef.current = initialHints;
      hintSnakeIdRef.current = null;
      comboChainRef.current = createComboChainState();
      levelBestComboRef.current = 0;
      const now = Date.now();
      const hidden = typeof document !== 'undefined' && document.hidden;
      attemptTimerRef.current = createAttemptTimer(
        now,
        !cfg.showTimer || hidden,
      );
      activeBoardTimerRef.current = createAttemptTimer(
        now,
        isTutorial || hidden,
      );
      startBestComboRef.current = progressionRef.current.bestComboAll;

      sessionMetaRef.current = meta;
      setSessionMeta(meta);
      setSnapshot(snap);
      setSnakes(fresh);
      setSelectedLevel(meta.campaignLevel ?? 0);
      setBoardInstanceKey(
        `${meta.mode}-${isTutorial ? 'tut-' : ''}${meta.campaignLevel ?? meta.seed}-${boardSeqRef.current}`,
      );
      setHearts(initialHearts);
      setJustLostIndex(null);
      setHintSnakeId(null);
      setHintState(initialHints);
      setHintFeedback(null);
      setComboCallout(null);
      setLevelBestCombo(0);
      setIsNewBestRecord(false);
      setElapsedSeconds(0);
      setIsTransformed(false);
      setUnlockedSection(null);
      setCampaignMilestone(null);
      setLastUnlockedAchievementNames([]);
      setDrawerOpen(false);
      setSettingsOpen(false);
      setPendingConfirm(null);
      setTutorialReadyOpen(false);

      if (isTutorial && meta.mode === 'campaign') {
        const targets = computeTutorialTargets(snap.rows, snap.cols, fresh);
        tutorialActiveRef.current = true;
        tutorialStepRef.current = 1;
        setTutorialActive(true);
        setTutorialStep(1);
        setTutorialHighlight({
          id: targets.step1ClearSnakeId,
          kind: 'clear',
        });
      } else {
        tutorialActiveRef.current = false;
        tutorialStepRef.current = 1;
        setTutorialActive(false);
        setTutorialStep(1);
        setTutorialHighlight({id: null, kind: null});
      }

      activeScreenRef.current = 'gameplay';
      phaseRef.current = 'playing';
      setActiveScreen('gameplay');
      setPhase('playing');
    },
    [clearPendingTimers],
  );

  const startTutorial = useCallback(() => {
    const snap = generateSnakeLevel(1);
    const meta: GameplaySessionMeta = {
      mode: 'campaign',
      campaignLevel: 1,
      seed: snap.seed ?? 1,
      shapeId: 'square',
      shapeName: snap.name,
      difficulty: snap.difficultyTier ?? 'Easy',
      requestedDifficulty: 'Easy',
      dailyDateKey: null,
      dailyGeneratorVersion: null,
      fallbackUsed: false,
      fallbackNotice: null,
    };
    applySessionSnapshot(snap, meta, {tutorial: true});
  }, [applySessionSnapshot]);

  const startCampaignLevel = useCallback(
    (targetLevel: number, options?: {bypassTutorial?: boolean}) => {
      const now = performance.now();
      if (now < navLockUntilRef.current) return;
      navLockUntilRef.current = now + 90;

      const safeLevel = clampCampaignLevel(targetLevel);
      if (
        !options?.bypassTutorial &&
        safeLevel === 1 &&
        progressionRef.current.completedLevels.length === 0 &&
        shouldAutoStartTutorial({
          tutorialCompleted: settingsRef.current.tutorialCompleted,
          autostartLevelParam: safeLevel,
        })
      ) {
        startTutorial();
        return;
      }

      const snap = generateSnakeLevel(safeLevel);
      const meta: GameplaySessionMeta = {
        mode: 'campaign',
        campaignLevel: safeLevel,
        seed: snap.seed ?? safeLevel,
        shapeId: 'square',
        shapeName: snap.name,
        difficulty: snap.difficultyTier ?? 'Easy',
        requestedDifficulty: snap.difficultyTier ?? 'Easy',
        dailyDateKey: null,
        dailyGeneratorVersion: null,
        fallbackUsed: false,
        fallbackNotice: null,
      };
      applySessionSnapshot(snap, meta, {tutorial: false});
    },
    [applySessionSnapshot, startTutorial],
  );

  const startZenPuzzle = useCallback(() => {
    runtimeSeedSeqRef.current += 1;
    const seed = createFreshRuntimeSeed(runtimeSeedSeqRef.current);
    const generated = generateRuntimePuzzle({
      mode: 'zen',
      seed,
      shapeChoice: 'random',
    });
    const nextModes = recordZenAttemptStart(modeStatsRef.current);
    modeStatsRef.current = nextModes;
    saveModeStats(nextModes);
    setModeStats(nextModes);

    applySessionSnapshot(generated.snapshot, generated.sessionMeta, {
      tutorial: false,
    });
  }, [applySessionSnapshot]);

  const startDailyPuzzle = useCallback(
    (dateKey: string) => {
      const generated = generateDailyPuzzle(dateKey, {
        version: DAILY_GENERATOR_VERSION,
      });
      const nextDaily = recordDailyAttemptStart(dailyStateRef.current, {
        dateKey,
        generatorVersion: DAILY_GENERATOR_VERSION,
        shapeId: generated.sessionMeta.shapeId,
        difficulty: generated.sessionMeta.difficulty,
      });
      dailyStateRef.current = nextDaily;
      saveDailyState(nextDaily);
      setDailyState(nextDaily);

      applySessionSnapshot(generated.snapshot, generated.sessionMeta, {
        tutorial: false,
      });
    },
    [applySessionSnapshot],
  );

  const startFreePlayPuzzle = useCallback(
    async (config: FreePlayConfig, signal?: AbortSignal) => {
      if (freePlayGenLockRef.current) return;
      freePlayGenLockRef.current = true;
      setIsGeneratingRuntime(true);
      freePlayConfigRef.current = config;
      setFreePlayConfig(config);

      runtimeSeedSeqRef.current += 1;
      const seed = createFreshRuntimeSeed(runtimeSeedSeqRef.current);

      try {
        const generated = await generateRuntimePuzzleAsync(
          {
            mode: 'freeplay',
            seed,
            shapeChoice: config.shapeChoice,
            difficulty: config.difficulty,
          },
          signal,
        );
        if (!generated || signal?.aborted) return;

        const nextModes = recordFreePlayAttemptStart(modeStatsRef.current);
        modeStatsRef.current = nextModes;
        saveModeStats(nextModes);
        setModeStats(nextModes);

        applySessionSnapshot(generated.snapshot, generated.sessionMeta, {
          tutorial: false,
        });
      } finally {
        freePlayGenLockRef.current = false;
        setIsGeneratingRuntime(false);
      }
    },
    [applySessionSnapshot],
  );

  const restartCurrentPuzzle = useCallback(() => {
    const meta = sessionMetaRef.current;
    if (!snapshot || !meta) return;
    if (tutorialActiveRef.current && meta.mode === 'campaign') {
      startTutorial();
      return;
    }
    if (meta.mode === 'daily' && meta.dailyDateKey) {
      startDailyPuzzle(meta.dailyDateKey);
      return;
    }
    applySessionSnapshot(snapshot, meta, {tutorial: false});
  }, [applySessionSnapshot, snapshot, startDailyPuzzle, startTutorial]);

  const openLevelSelector = useCallback(() => {
    setSelectedSection(getSectionForLevel(progressionRef.current.currentCampaignLevel));
    setDrawerOpen(true);
  }, []);

  const performGoHome = useCallback(() => {
    runtimeGenAbortRef.current?.abort();
    clearPendingTimers();
    cancelHaptics();
    particlesRef.current?.clear();
    boardRef.current?.clearAnimations();
    tutorialActiveRef.current = false;
    setTutorialActive(false);
    setTutorialReadyOpen(false);
    setTutorialHighlight({id: null, kind: null});
    setDrawerOpen(false);
    setSettingsOpen(false);
    setPendingConfirm(null);
    setHintSnakeId(null);
    hintSnakeIdRef.current = null;
    setHintFeedback(null);
    setComboCallout(null);
    setIsTransformed(false);
    refreshDailyDateKeyIfSafe();
    activeScreenRef.current = 'title';
    phaseRef.current = 'title';
    setActiveScreen('title');
    setPhase('title');
  }, [clearPendingTimers, refreshDailyDateKeyIfSafe]);

  const performOpenDailySetup = useCallback(() => {
    runtimeGenAbortRef.current?.abort();
    clearPendingTimers();
    boardRef.current?.clearAnimations();
    tutorialActiveRef.current = false;
    setTutorialActive(false);
    setDrawerOpen(false);
    setSettingsOpen(false);
    setPendingConfirm(null);
    refreshDailyDateKeyIfSafe();
    activeScreenRef.current = 'daily-setup';
    phaseRef.current = 'title';
    setActiveScreen('daily-setup');
    setPhase('title');
  }, [clearPendingTimers, refreshDailyDateKeyIfSafe]);

  const performOpenFreePlaySetup = useCallback(() => {
    runtimeGenAbortRef.current?.abort();
    clearPendingTimers();
    boardRef.current?.clearAnimations();
    tutorialActiveRef.current = false;
    setTutorialActive(false);
    setDrawerOpen(false);
    setSettingsOpen(false);
    setPendingConfirm(null);
    activeScreenRef.current = 'freeplay-setup';
    phaseRef.current = 'title';
    setActiveScreen('freeplay-setup');
    setPhase('title');
  }, [clearPendingTimers]);

  const openProfileScreen = useCallback(() => {
    runtimeGenAbortRef.current?.abort();
    clearPendingTimers();
    refreshDailyDateKeyIfSafe();
    activeScreenRef.current = 'profile';
    phaseRef.current = 'title';
    setActiveScreen('profile');
    setPhase('title');
  }, [clearPendingTimers, refreshDailyDateKeyIfSafe]);

  const openAchievementsScreen = useCallback(() => {
    refreshDailyDateKeyIfSafe();
    activeScreenRef.current = 'achievements';
    phaseRef.current = 'title';
    setActiveScreen('achievements');
    setPhase('title');
  }, [refreshDailyDateKeyIfSafe]);

  const openStatisticsScreen = useCallback(
    (tab: StatisticsTab = 'overview') => {
      refreshDailyDateKeyIfSafe();
      setStatisticsTab(tab);
      activeScreenRef.current = 'statistics';
      phaseRef.current = 'title';
      setActiveScreen('statistics');
      setPhase('title');
    },
    [refreshDailyDateKeyIfSafe],
  );

  const handleConfirmResetAllData = useCallback(() => {
    resetAllGameData();
    const freshProg = createDefaultProgression();
    const freshSettings = createDefaultSettings();
    const freshModes = createDefaultModeStats();
    const freshDaily = createDefaultDailyState();
    const freshProfile = createDefaultProfileState();
    const freshRecords = createDefaultRecordsState();
    const freshAchievements = createDefaultAchievementsState();

    progressionRef.current = freshProg;
    settingsRef.current = freshSettings;
    modeStatsRef.current = freshModes;
    dailyStateRef.current = freshDaily;
    profileRef.current = freshProfile;
    recordsRef.current = freshRecords;
    achievementsRef.current = freshAchievements;

    setProgression(freshProg);
    setSettings(freshSettings);
    setModeStats(freshModes);
    setDailyState(freshDaily);
    setProfile(freshProfile);
    setRecords(freshRecords);
    setAchievements(freshAchievements);
    setAchievementToastQueue([]);
    setLastUnlockedAchievementNames([]);
    setCampaignMilestone(null);
    setResetConfirmOpen(false);
    performGoHome();
  }, [performGoHome]);

  const hasActiveMidProgress = useCallback(() => {
    if (
      activeScreenRef.current !== 'gameplay' ||
      phaseRef.current !== 'playing' ||
      tutorialActiveRef.current ||
      !snapshot
    ) {
      return false;
    }
    const meta = sessionMetaRef.current;
    const cfg = getGameModeConfig(meta?.mode ?? 'campaign');
    const lostHeart =
      cfg.heartAllowance !== null && heartsRef.current < cfg.heartAllowance;
    return (
      snakesRef.current.length < snapshot.totalSnakes ||
      lostHeart ||
      hintStateRef.current.used > 0
    );
  }, [snapshot]);
  hasActiveMidProgressRef.current = hasActiveMidProgress;

  const requestConfirmOrRun = useCallback(
    (action: PendingConfirmAction, runner: () => void) => {
      if (hasActiveMidProgress()) {
        setPendingConfirm(action);
        return;
      }
      runner();
    },
    [hasActiveMidProgress],
  );

  // Support ?tutorial=1, ?autostart=1, ?level=N, and ?mode=zen|daily|freeplay
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('tutorial') === '1') {
      startTutorial();
      return;
    }
    const modeParam = params.get('mode');
    if (modeParam === 'zen') {
      startZenPuzzle();
      return;
    }
    if (modeParam === 'daily') {
      performOpenDailySetup();
      return;
    }
    if (modeParam === 'freeplay') {
      performOpenFreePlaySetup();
      return;
    }
    if (params.get('autostart') === '1') {
      const requested = Number.parseInt(params.get('level') || '', 10);
      const bypass = params.get('skipTutorial') === '1';
      startCampaignLevel(
        Number.isFinite(requested) && requested >= 1
          ? requested
          : progressionRef.current.currentCampaignLevel,
        {bypassTutorial: bypass},
      );
    }
  }, [
    performOpenDailySetup,
    performOpenFreePlaySetup,
    startCampaignLevel,
    startTutorial,
    startZenPuzzle,
  ]);

  const handleToggleMute = useCallback(() => {
    updateSettings({muted: !settingsRef.current.muted});
  }, [updateSettings]);

  const advanceTutorialStep = useCallback(
    (nextStep: TutorialStepNumber) => {
      tutorialStepRef.current = nextStep;
      setTutorialStep(nextStep);
      if (nextStep !== 2) {
        setTutorialHighlight({id: null, kind: null});
      }
    },
    [],
  );

  const handleTutorialNext = useCallback(() => {
    soundEngine.unlockFromGesture();
    soundEngine.playButtonPress();
    triggerHapticPreset('button', settingsRef.current.hapticsEnabled);
    if (tutorialStepRef.current === 2) {
      advanceTutorialStep(3);
    } else if (tutorialStepRef.current === 3) {
      advanceTutorialStep(4);
    }
  }, [advanceTutorialStep]);

  const handleTutorialSkip = useCallback(() => {
    soundEngine.unlockFromGesture();
    soundEngine.playButtonPress();
    triggerHapticPreset('button', settingsRef.current.hapticsEnabled);
    updateSettings({tutorialCompleted: true});
    startCampaignLevel(1, {bypassTutorial: true});
  }, [startCampaignLevel, updateSettings]);

  const handleTutorialReadyStart = useCallback(() => {
    soundEngine.unlockFromGesture();
    soundEngine.playButtonPress();
    triggerHapticPreset('button', settingsRef.current.hapticsEnabled);
    setTutorialReadyOpen(false);
    updateSettings({tutorialCompleted: true});
    startCampaignLevel(1, {bypassTutorial: true});
  }, [startCampaignLevel, updateSettings]);

  // Capacitor Android lifecycle (pause/resume/appStateChange) + single hardware back-button handler
  useEffect(() => {
    const applyNativeBackground = (isHidden: boolean) => {
      if (appHiddenRef.current === isHidden) {
        return;
      }
      appHiddenRef.current = isHidden;
      document.documentElement.dataset.appHidden = isHidden ? '1' : '0';
      soundEngine.setAppHidden(isHidden);
      if (isHidden) {
        cancelHaptics();
        particlesRef.current?.clear();
        if (runtimeGenAbortRef.current) {
          runtimeGenAbortRef.current.abort();
          runtimeGenAbortRef.current = null;
          setIsGeneratingRuntime(false);
        }
        const now = Date.now();
        attemptTimerRef.current = pauseAttemptTimer(attemptTimerRef.current, now);
        activeBoardTimerRef.current = pauseAttemptTimer(
          activeBoardTimerRef.current,
          now,
        );
      } else {
        if (activeScreenRef.current !== 'gameplay') {
          refreshDailyDateKeyIfSafe();
        }
        syncTimerLifecycle();
      }
    };

    const handleNativeBack = () => {
      const nowPerf =
        typeof performance !== 'undefined' ? performance.now() : Date.now();
      if (nowPerf < navLockUntilRef.current) {
        return;
      }
      navLockUntilRef.current = nowPerf + 180;

      const action = resolveAndroidBackAction({
        activeScreen: activeScreenRef.current,
        phase: phaseRef.current,
        resetConfirmOpen: resetConfirmOpenRef.current,
        pendingConfirmOpen: pendingConfirmRef.current !== null,
        tutorialReadyOpen: tutorialReadyOpenRef.current,
        settingsOpen: settingsOpenRef.current,
        drawerOpen: drawerOpenRef.current,
        isGeneratingRuntime: isGeneratingRuntimeRef.current,
        tutorialActive: tutorialActiveRef.current,
        hasActiveMidProgress: hasActiveMidProgressRef.current(),
      });

      switch (action) {
        case 'close-reset-confirm':
          setResetConfirmOpen(false);
          return;
        case 'close-pending-confirm':
          setPendingConfirm(null);
          return;
        case 'close-tutorial-ready':
          handleTutorialReadyStart();
          return;
        case 'close-settings':
          setSettingsOpen(false);
          return;
        case 'close-drawer':
          setDrawerOpen(false);
          return;
        case 'cancel-generation':
          runtimeGenAbortRef.current?.abort();
          runtimeGenAbortRef.current = null;
          setIsGeneratingRuntime(false);
          return;
        case 'leave-terminal-modal':
        case 'leave-tutorial':
        case 'go-home':
          performGoHome();
          return;
        case 'prompt-leave-gameplay':
          setPendingConfirm({type: 'go-home'});
          return;
        case 'go-profile':
          openProfileScreen();
          return;
        case 'minimize-app':
          minimizeNativeAndroidApp();
          return;
      }
    };

    return registerNativeAppListeners({
      onBackground: () => applyNativeBackground(true),
      onForeground: () => applyNativeBackground(false),
      onBackButton: handleNativeBack,
    });
  }, [
    handleTutorialReadyStart,
    openProfileScreen,
    performGoHome,
    refreshDailyDateKeyIfSafe,
    syncTimerLifecycle,
  ]);

  const handleHint = useCallback(() => {
    if (phaseRef.current !== 'playing') return;
    soundEngine.unlockFromGesture();

    const isTutorial = tutorialActiveRef.current;
    const currentCfg = getGameModeConfig(sessionMetaRef.current?.mode ?? 'campaign');
    const result = requestHint({
      isPlaying: phaseRef.current === 'playing',
      occ: occRef.current,
      snakes: snakesRef.current,
      currentHintId: hintSnakeIdRef.current,
      hintState: hintStateRef.current,
      isTutorialFree: isTutorial,
      isUnlimited: currentCfg.unlimitedHints,
    });

    if (result.status === 'exhausted') {
      setHintFeedback('No hints left.');
      soundEngine.playBlockedThud();
      return;
    }

    if (result.status === 'no_valid_target') {
      setHintSnakeId(null);
      hintSnakeIdRef.current = null;
      return;
    }

    if (result.status === 'already_active' && result.target) {
      boardRef.current?.panToSnake(result.target);
      return;
    }

    if (result.status === 'revealed' && result.target) {
      hintStateRef.current = result.state;
      setHintState(result.state);
      hintSnakeIdRef.current = result.target.id;
      setHintSnakeId(result.target.id);
      if (!isTutorial) {
        if (currentCfg.unlimitedHints && sessionMetaRef.current?.mode === 'zen') {
          const nextRec = incrementZenHintUsed(recordsRef.current);
          recordsRef.current = nextRec;
          saveRecordsState(nextRec);
          setRecords(nextRec);
        } else if (result.consumed) {
          hintsUsedInAttemptRef.current += 1;
        }
      }
      setHintFeedback(
        !isTutorial && !currentCfg.unlimitedHints && result.state.remaining === 0
          ? 'No hints left.'
          : null,
      );
      boardRef.current?.panToSnake(result.target);
      soundEngine.playHintPing();
      triggerHapticPreset('button', settingsRef.current.hapticsEnabled);

      if (isTutorial && tutorialStepRef.current === 4) {
        advanceTutorialStep(5);
      }
    }
  }, [advanceTutorialStep]);

  const handlePreviewBurst = useCallback(
    (x: number, y: number, color: string) => {
      particlesRef.current?.burstTile(x, y, color);
    },
    [],
  );

  const handleTapSnake = useCallback(
    (snake: SnakeData, clientX: number, clientY: number) => {
      const meta = sessionMetaRef.current;
      const cfg = getGameModeConfig(meta?.mode ?? 'campaign');
      if (phaseRef.current !== 'playing') return;
      if (cfg.heartAllowance !== null && heartsRef.current <= 0) return;
      if (!activeSnakeIdsRef.current.has(snake.id)) return;
      soundEngine.unlockFromGesture();

      const occ = occRef.current;
      const currentSettings = settingsRef.current;
      const token = sessionTokenRef.current;
      const isTutorial = tutorialActiveRef.current && meta?.mode === 'campaign';

      if (isSnakePathClear(occ, snake)) {
        activeSnakeIdsRef.current.delete(snake.id);
        for (const cell of snake.cells) {
          occ[cell.r][cell.c] = 0;
        }
        const nextSnakes = snakesRef.current.filter((s) => s.id !== snake.id);
        snakesRef.current = nextSnakes;
        setSnakes(nextSnakes);

        // Auto-clear stale hints if cleared or no longer valid
        const currentHintId = hintSnakeIdRef.current;
        if (currentHintId !== null) {
          const hinted = nextSnakes.find((s) => s.id === currentHintId);
          if (!hinted || nextSnakes.length === 0 || !isSnakePathClear(occ, hinted)) {
            hintSnakeIdRef.current = null;
            setHintSnakeId(null);
          }
        }

        const color = VIVID_PALETTE[snake.colorIndex % VIVID_PALETTE.length];
        boardRef.current?.animateSlitherOut(snake, color);
        if (!currentSettings.reducedMotion) {
          particlesRef.current?.burstTile(clientX, clientY, color);
        }

        let bestComboAttempt = 1;
        if (cfg.comboEnabled) {
          const stepRes = evaluateComboStep(
            comboChainRef.current,
            performance.now(),
            COMBO_RESET_MS,
          );
          comboChainRef.current = stepRes.nextState;
          bestComboAttempt = Math.max(1, stepRes.nextState.bestCombo);

          if (stepRes.nextState.bestCombo > levelBestComboRef.current) {
            levelBestComboRef.current = stepRes.nextState.bestCombo;
            setLevelBestCombo(stepRes.nextState.bestCombo);
          }

          if (
            meta?.mode === 'campaign' &&
            !isTutorial &&
            nextSnakes.length > 0 &&
            stepRes.combo > progressionRef.current.bestComboAll
          ) {
            const nextBest: ProgressionState = {
              ...progressionRef.current,
              bestComboAll: stepRes.combo,
            };
            progressionRef.current = nextBest;
            saveProgression(nextBest);
            setProgression(nextBest);
          }

          soundEngine.playClearSlither(stepRes.combo);
          triggerHapticPreset('clear', currentSettings.hapticsEnabled);

          if (stepRes.milestone) {
            showComboCallout(
              stepRes.combo,
              stepRes.milestone.label,
              stepRes.milestone.threshold,
            );
            soundEngine.playComboMilestone(stepRes.milestone.threshold);
            triggerHapticPreset('comboMilestone', currentSettings.hapticsEnabled);
          } else if (stepRes.combo >= 2 && nextSnakes.length > 0) {
            showComboCallout(stepRes.combo, null, null);
          }
        } else {
          soundEngine.playClearSlither(1);
          triggerHapticPreset('clear', currentSettings.hapticsEnabled);
        }

        // Advance tutorial on Step 1 clear (Campaign first-time only)
        if (isTutorial && tutorialStepRef.current === 1 && snapshot && nextSnakes.length > 0) {
          const blockedDemo = findCurrentTutorialBlockedTarget(
            snapshot.rows,
            snapshot.cols,
            nextSnakes,
          );
          if (blockedDemo) {
            tutorialStepRef.current = 2;
            setTutorialStep(2);
            setTutorialHighlight({
              id: blockedDemo.snake.id,
              kind: 'blocked',
            });
            tutorialDemoTimerRef.current = window.setTimeout(() => {
              if (sessionTokenRef.current !== token) return;
              boardRef.current?.animateBlockedBump(
                blockedDemo.snake,
                blockedDemo.distance,
                blockedDemo.blockerId,
              );
              soundEngine.playBlockedThud();
            }, currentSettings.reducedMotion ? 80 : 210);
          } else {
            advanceTutorialStep(4);
          }
        } else if (isTutorial && tutorialStepRef.current === 4 && nextSnakes.length > 0) {
          advanceTutorialStep(5);
        }

        if (nextSnakes.length === 0 && snapshot && meta) {
          if (attemptCompletedRef.current) return;
          attemptCompletedRef.current = true;

          // Tutorial completion is isolated from all modes' statistics
          if (isTutorial) {
            updateSettings({tutorialCompleted: true});
            const delay = currentSettings.reducedMotion ? 140 : 320;
            victoryTimerRef.current = window.setTimeout(() => {
              if (sessionTokenRef.current !== token) return;
              setTutorialHighlight({id: null, kind: null});
              setTutorialReadyOpen(true);
              soundEngine.playLevelComplete();
              triggerHapticPreset('victory', settingsRef.current.hapticsEnabled);
              if (!settingsRef.current.reducedMotion) {
                particlesRef.current?.burstConfetti();
              }
            }, delay);
            return;
          }

          let secs = 0;
          if (cfg.showTimer) {
            attemptTimerRef.current = pauseAttemptTimer(
              attemptTimerRef.current,
              Date.now(),
            );
            secs = getAttemptElapsedSeconds(attemptTimerRef.current, Date.now());
            setElapsedSeconds(secs);
          }

          finalizeAttemptOutcome('won');

          const validatedDifficulty = snapshot.difficultyTier ?? meta.difficulty;
          const puzzleIdentity = buildPuzzleIdentity({
            mode: meta.mode,
            campaignLevel: meta.campaignLevel,
            dailyDateKey: meta.dailyDateKey,
            shapeId: meta.shapeId,
            validatedDifficulty,
            rows: snapshot.rows,
            cols: snapshot.cols,
            seed: meta.seed,
          });
          const completionEvent: CompletionEvent = {
            attemptId: attemptIdRef.current ?? `win-${Date.now()}`,
            mode: meta.mode,
            puzzleIdentity,
            campaignLevel: meta.campaignLevel,
            dailyDateKey: meta.dailyDateKey,
            shapeId: meta.shapeId,
            shapeName: meta.shapeName,
            rows: snapshot.rows,
            cols: snapshot.cols,
            totalSnakes: snapshot.totalSnakes,
            requestedDifficulty: meta.requestedDifficulty,
            validatedDifficulty,
            elapsedSec: secs,
            heartsLost: heartsLostInAttemptRef.current,
            hintsUsed: hintsUsedInAttemptRef.current,
            bestCombo: bestComboAttempt,
            completedAt: new Date().toISOString(),
          };

          if (meta.mode === 'campaign' && meta.campaignLevel !== null) {
            const prevProg = progressionRef.current;
            const prevStat = prevProg.levelStats[meta.campaignLevel];
            const beatTime =
              prevStat?.bestTimeSec != null && secs < prevStat.bestTimeSec;
            const beatCombo =
              bestComboAttempt > startBestComboRef.current && bestComboAttempt > 1;
            setIsNewBestRecord(beatCombo || beatTime);

            const nextProg = completeCampaignLevel(
              prevProg,
              meta.campaignLevel,
              secs,
              bestComboAttempt,
              heartsRef.current,
            );
            const newlyUnlocked = detectSectionUnlock(prevProg, nextProg);
            const prevTotal = prevProg.completedLevels.length;
            const nextTotal = nextProg.completedLevels.length;
            const crossedMilestone =
              [20, 40, 60, 80, 100].find((m) => prevTotal < m && nextTotal >= m) ??
              null;
            setCampaignMilestone(crossedMilestone);

            saveProgression(nextProg);
            progressionRef.current = nextProg;
            setProgression(nextProg);

            if (newlyUnlocked !== null) {
              setUnlockedSection(newlyUnlocked);
              setSelectedSection(newlyUnlocked);
            } else {
              setUnlockedSection(null);
            }

            handleCompletionPipeline({
              event: completionEvent,
              nextProg,
              nextModes: modeStatsRef.current,
              nextDaily: dailyStateRef.current,
              extraNewBest: beatCombo || beatTime,
            });

            const delay = currentSettings.reducedMotion ? 120 : 300;
            victoryTimerRef.current = window.setTimeout(() => {
              if (sessionTokenRef.current !== token) return;
              phaseRef.current = 'victory';
              setPhase('victory');
              if (meta.campaignLevel! >= CAMPAIGN_TOTAL_LEVELS) {
                soundEngine.playCampaignComplete();
              } else if (newlyUnlocked !== null) {
                soundEngine.playSectionUnlock();
              } else {
                soundEngine.playLevelComplete();
              }
              triggerHapticPreset('victory', settingsRef.current.hapticsEnabled);
              if (!settingsRef.current.reducedMotion) {
                particlesRef.current?.burstConfetti();
              }
            }, delay);
          } else if (meta.mode === 'zen') {
            const nextModes = recordZenCompletion(
              modeStatsRef.current,
              snapshot.totalSnakes,
            );
            modeStatsRef.current = nextModes;
            saveModeStats(nextModes);
            setModeStats(nextModes);

            handleCompletionPipeline({
              event: completionEvent,
              nextProg: progressionRef.current,
              nextModes,
              nextDaily: dailyStateRef.current,
            });

            const delay = currentSettings.reducedMotion ? 120 : 280;
            victoryTimerRef.current = window.setTimeout(() => {
              if (sessionTokenRef.current !== token) return;
              phaseRef.current = 'victory';
              setPhase('victory');
              soundEngine.playLevelComplete();
              triggerHapticPreset('victory', settingsRef.current.hapticsEnabled);
              if (!settingsRef.current.reducedMotion) {
                particlesRef.current?.burstConfetti();
              }
            }, delay);
          } else if (meta.mode === 'daily' && meta.dailyDateKey) {
            // Always pin completion against the session's original UTC dateKey
            const res = recordDailyCompletion(dailyStateRef.current, {
              dateKey: meta.dailyDateKey,
              generatorVersion:
                meta.dailyGeneratorVersion ?? DAILY_GENERATOR_VERSION,
              shapeId: meta.shapeId,
              difficulty: validatedDifficulty,
              elapsedSec: secs,
              bestCombo: bestComboAttempt,
              remainingHearts: heartsRef.current,
            });
            dailyStateRef.current = res.nextState;
            saveDailyState(res.nextState);
            setDailyState(res.nextState);
            setIsNewBestRecord(res.isNewPersonalBest);

            handleCompletionPipeline({
              event: completionEvent,
              nextProg: progressionRef.current,
              nextModes: modeStatsRef.current,
              nextDaily: res.nextState,
              extraNewBest: res.isNewPersonalBest,
            });

            const delay = currentSettings.reducedMotion ? 120 : 300;
            victoryTimerRef.current = window.setTimeout(() => {
              if (sessionTokenRef.current !== token) return;
              phaseRef.current = 'victory';
              setPhase('victory');
              soundEngine.playLevelComplete();
              triggerHapticPreset('victory', settingsRef.current.hapticsEnabled);
              if (!settingsRef.current.reducedMotion) {
                particlesRef.current?.burstConfetti();
              }
            }, delay);
          } else if (meta.mode === 'freeplay') {
            const res = recordFreePlayCompletion(modeStatsRef.current, {
              shapeId: meta.shapeId,
              difficulty: validatedDifficulty,
              rows: snapshot.rows,
              cols: snapshot.cols,
              elapsedSec: secs,
            });
            modeStatsRef.current = res.nextStats;
            saveModeStats(res.nextStats);
            setModeStats(res.nextStats);
            setIsNewBestRecord(res.isNewBestTime);

            handleCompletionPipeline({
              event: completionEvent,
              nextProg: progressionRef.current,
              nextModes: res.nextStats,
              nextDaily: dailyStateRef.current,
              extraNewBest: res.isNewBestTime,
            });

            const delay = currentSettings.reducedMotion ? 120 : 300;
            victoryTimerRef.current = window.setTimeout(() => {
              if (sessionTokenRef.current !== token) return;
              phaseRef.current = 'victory';
              setPhase('victory');
              soundEngine.playLevelComplete();
              triggerHapticPreset('victory', settingsRef.current.hapticsEnabled);
              if (!settingsRef.current.reducedMotion) {
                particlesRef.current?.burstConfetti();
              }
            }, delay);
          }
        }
      } else {
        // Blocked tap: bump animation + highlight blockerId
        if (boardRef.current?.isBlockedAnimating(snake.id)) return;

        const blockerInfo = findSnakeBlockerInfo(occ, snake);
        const blockerDist = blockerInfo?.distance ?? 1;
        const blockerId = blockerInfo?.blockerId ?? null;

        if (cfg.comboEnabled) {
          comboChainRef.current = resetComboChain(comboChainRef.current);
          setComboCallout(null);
        }

        boardRef.current?.animateBlockedBump(snake, blockerDist, blockerId);
        soundEngine.playBlockedThud();
        triggerHapticPreset('blocked', currentSettings.hapticsEnabled);

        // Zen Mode never penalizes hearts or triggers Game Over
        if (cfg.heartAllowance === null) {
          return;
        }

        // Steps 1–4 of tutorial never penalize player hearts
        if (isTutorial && tutorialStepRef.current <= 4) {
          return;
        }

        const minHearts = isTutorial ? 1 : 0;
        const nextHearts = Math.max(minHearts, heartsRef.current - 1);
        if (nextHearts === heartsRef.current) {
          return;
        }

        heartsLostInAttemptRef.current += 1;
        heartsRef.current = nextHearts;
        setHearts(nextHearts);
        setJustLostIndex(nextHearts);
        soundEngine.playHeartLoss();

        if (heartTimerRef.current !== null) {
          window.clearTimeout(heartTimerRef.current);
        }
        heartTimerRef.current = window.setTimeout(() => {
          if (sessionTokenRef.current !== token) return;
          setJustLostIndex(null);
        }, 420);

        if (nextHearts === 0) {
          attemptTimerRef.current = pauseAttemptTimer(
            attemptTimerRef.current,
            Date.now(),
          );
          finalizeAttemptOutcome('failed');
          const delay = currentSettings.reducedMotion ? 140 : 260;
          if (gameOverTimerRef.current !== null) {
            window.clearTimeout(gameOverTimerRef.current);
          }
          gameOverTimerRef.current = window.setTimeout(() => {
            if (
              sessionTokenRef.current !== token ||
              heartsRef.current !== 0
            ) {
              return;
            }
            phaseRef.current = 'gameover';
            setPhase('gameover');
            soundEngine.playGameOver();
            triggerHapticPreset('gameOver', currentSettings.hapticsEnabled);
          }, delay);
        }
      }
    },
    [
      advanceTutorialStep,
      finalizeAttemptOutcome,
      handleCompletionPipeline,
      showComboCallout,
      snapshot,
      updateSettings,
    ],
  );

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      const key = e.key.toLowerCase();

      if (key === 'escape') {
        if (resetConfirmOpen) setResetConfirmOpen(false);
        else if (pendingConfirmRef.current !== null) setPendingConfirm(null);
        else if (settingsOpen) setSettingsOpen(false);
        else if (drawerOpen) setDrawerOpen(false);
        return;
      }
      if (resetConfirmOpen) {
        return;
      }
      if (key === 'm') {
        handleToggleMute();
        return;
      }
      if (
        key === 'l' &&
        activeMode === 'campaign' &&
        !settingsOpen &&
        pendingConfirmRef.current === null
      ) {
        setDrawerOpen((o) => {
          if (!o) {
            setSelectedSection(
              getSectionForLevel(progressionRef.current.currentCampaignLevel),
            );
          }
          return !o;
        });
        return;
      }

      if (
        drawerOpen ||
        settingsOpen ||
        pendingConfirmRef.current !== null ||
        tutorialReadyOpen
      ) {
        return;
      }

      if (activeScreen === 'title') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          startCampaignLevel(progressionRef.current.currentCampaignLevel);
        }
        return;
      }

      if (activeScreen === 'gameplay' && phase === 'playing') {
        if (key === 'h') handleHint();
        else if (key === 'r') {
          requestConfirmOrRun({type: 'restart'}, restartCurrentPuzzle);
        } else if (key === 'f' || key === '0') boardRef.current?.fitView();
        else if (key === '+' || key === '=') boardRef.current?.zoomBy(1.1);
        else if (key === '-' || key === '_') boardRef.current?.zoomBy(1 / 1.1);
        return;
      }

      if (
        activeScreen === 'gameplay' &&
        phase === 'victory' &&
        (e.key === 'Enter' || e.key === ' ')
      ) {
        e.preventDefault();
        if (activeMode === 'zen') {
          startZenPuzzle();
        } else if (activeMode === 'freeplay') {
          runtimeGenAbortRef.current?.abort();
          const ctrl = new AbortController();
          runtimeGenAbortRef.current = ctrl;
          void startFreePlayPuzzle(freePlayConfigRef.current, ctrl.signal);
        } else if (activeMode === 'daily') {
          performOpenDailySetup();
        } else if (selectedLevel < CAMPAIGN_TOTAL_LEVELS) {
          startCampaignLevel(
            unlockedSection
              ? getSectionRange(unlockedSection).startLevel
              : selectedLevel % 20 === 0
                ? progressionRef.current.currentCampaignLevel
                : selectedLevel + 1,
            {bypassTutorial: true},
          );
        } else {
          openLevelSelector();
        }
      } else if (
        activeScreen === 'gameplay' &&
        phase === 'gameover' &&
        (e.key === 'Enter' || e.key === ' ')
      ) {
        e.preventDefault();
        restartCurrentPuzzle();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeMode,
    activeScreen,
    drawerOpen,
    handleHint,
    handleToggleMute,
    openLevelSelector,
    performOpenDailySetup,
    phase,
    requestConfirmOrRun,
    resetConfirmOpen,
    restartCurrentPuzzle,
    selectedLevel,
    settingsOpen,
    startCampaignLevel,
    startFreePlayPuzzle,
    startZenPuzzle,
    tutorialReadyOpen,
    unlockedSection,
  ]);

  const showFitView = isTransformed && phase === 'playing';
  const hintsExhausted =
    !tutorialActive && !modeConfig.unlimitedHints && hintState.remaining === 0;
  const fallbackNotice = sessionMeta?.fallbackNotice ?? null;
  const showUtilityStrip =
    phase === 'playing' &&
    (tutorialActive ||
      showFitView ||
      hintsExhausted ||
      Boolean(hintFeedback) ||
      Boolean(fallbackNotice));

  const allDailyDates = useMemo(
    () => collectAllDailyDates(records, dailyState),
    [records, dailyState],
  );
  const dailyStreakSummary = useMemo(
    () => computeDailyStreaks(allDailyDates, currentDailyDateKey),
    [allDailyDates, currentDailyDateKey],
  );
  const todayDailyCompleted = dailyStreakSummary.todayCompleted;
  const profileSummary = useMemo(
    () =>
      derivePlayerProfileSummary({
        profile,
        progression,
        modeStats,
        dailyState,
        records,
        achievements,
        todayUtcKey: currentDailyDateKey,
      }),
    [
      achievements,
      currentDailyDateKey,
      dailyState,
      modeStats,
      profile,
      progression,
      records,
    ],
  );

  // Determine top HUD title and subtitle cleanly per mode
  const hudTitle = tutorialActive
    ? 'Tutorial'
    : activeMode === 'campaign'
      ? `L${selectedLevel}`
      : activeMode === 'zen'
        ? 'Zen Mode'
        : activeMode === 'daily'
          ? 'Daily Puzzle'
          : 'Free Play';

  const hudSubtitle = tutorialActive
    ? 'Interactive Guide'
    : activeMode === 'daily' && sessionMeta?.dailyDateKey
      ? `${sessionMeta.dailyDateKey} · ${sessionMeta.shapeName}`
      : activeMode === 'freeplay' && sessionMeta
        ? `${sessionMeta.shapeName} · ${sessionMeta.difficulty}`
        : snapshot?.name ?? '';

  const confirmCopy = (() => {
    if (!pendingConfirm) return null;
    if (pendingConfirm.type === 'restart') {
      return {
        title: 'Restart this puzzle?',
        description:
          'Your current progress on this board will be reset.',
        confirmLabel: 'Restart',
        testId: 'restart-confirm-modal',
      };
    }
    if (pendingConfirm.type === 'new-zen' || pendingConfirm.type === 'new-freeplay') {
      return {
        title: 'Generate new puzzle?',
        description:
          'Replace your current in-progress board with a fresh puzzle?',
        confirmLabel: 'New Puzzle',
        testId: 'new-puzzle-confirm-modal',
      };
    }
    return {
      title: 'Leave current puzzle?',
      description:
        'Your current board progress will not be saved.',
      confirmLabel: 'Leave',
      testId: 'leave-confirm-modal',
    };
  })();

  const executePendingConfirm = () => {
    const action = pendingConfirm;
    setPendingConfirm(null);
    if (!action) return;
    finalizeAttemptOutcome('abandoned');
    if (action.type === 'restart') {
      restartCurrentPuzzle();
    } else if (action.type === 'go-home') {
      performGoHome();
    } else if (action.type === 'open-daily-setup') {
      performOpenDailySetup();
    } else if (action.type === 'open-freeplay-setup') {
      performOpenFreePlaySetup();
    } else if (action.type === 'new-zen') {
      startZenPuzzle();
    } else if (action.type === 'new-freeplay') {
      runtimeGenAbortRef.current?.abort();
      const ctrl = new AbortController();
      runtimeGenAbortRef.current = ctrl;
      void startFreePlayPuzzle(freePlayConfigRef.current, ctrl.signal);
    }
  };

  return (
    <div
      className="relative flex h-dvh w-full flex-col overflow-hidden bg-white"
      data-game-mode={activeMode}
      data-tutorial-active={tutorialActive ? '1' : '0'}
    >
      {activeScreen === 'title' && (
        <div key="title-screen" className="af-screen-enter h-full w-full">
          <TitleScreen
            progression={progression}
            profileSummary={profileSummary}
            todayDailyCompleted={todayDailyCompleted}
            dailyCurrentStreak={dailyStreakSummary.currentStreak}
            hapticsEnabled={settings.hapticsEnabled}
            reducedMotion={settings.reducedMotion}
            backgroundPaused={settingsOpen || drawerOpen}
            onStartCampaign={(lv) => startCampaignLevel(lv)}
            onOpenLevels={openLevelSelector}
            onStartZen={startZenPuzzle}
            onOpenDaily={performOpenDailySetup}
            onOpenFreePlay={performOpenFreePlaySetup}
            onOpenProfile={openProfileScreen}
            onOpenSettings={() => setSettingsOpen(true)}
            onPreviewBurst={handlePreviewBurst}
          />
        </div>
      )}

      {activeScreen === 'profile' && (
        <div key="profile-screen" className="af-screen-enter h-full w-full">
          <Suspense fallback={<div className="h-dvh w-full bg-[#F7FAFF]" aria-hidden="true" />}>
            <PlayerProfileScreen
              summary={profileSummary}
              hapticsEnabled={settings.hapticsEnabled}
              onBack={performGoHome}
              onUpdateDisplayName={updateProfileDisplayName}
              onUpdateAvatar={updateProfileAvatar}
              onOpenAchievements={openAchievementsScreen}
              onOpenStatistics={() => openStatisticsScreen('overview')}
              onOpenRecords={() => openStatisticsScreen('records')}
              onRequestResetAll={() => setResetConfirmOpen(true)}
            />
          </Suspense>
        </div>
      )}

      {activeScreen === 'achievements' && (
        <div key="achievements-screen" className="af-screen-enter h-full w-full">
          <Suspense fallback={<div className="h-dvh w-full bg-[#F8FAFC]" aria-hidden="true" />}>
            <AchievementsScreen
              achievements={achievements}
              progression={progression}
              modeStats={modeStats}
              dailyState={dailyState}
              records={records}
              todayUtcKey={currentDailyDateKey}
              hapticsEnabled={settings.hapticsEnabled}
              onBack={openProfileScreen}
            />
          </Suspense>
        </div>
      )}

      {activeScreen === 'statistics' && (
        <div key="statistics-screen" className="af-screen-enter h-full w-full">
          <Suspense fallback={<div className="h-dvh w-full bg-[#F7FAFF]" aria-hidden="true" />}>
            <StatisticsScreen
              activeTab={statisticsTab}
              onChangeTab={setStatisticsTab}
              progression={progression}
              modeStats={modeStats}
              dailyState={dailyState}
              records={records}
              achievements={achievements}
              todayUtcKey={currentDailyDateKey}
              hapticsEnabled={settings.hapticsEnabled}
              onBack={openProfileScreen}
            />
          </Suspense>
        </div>
      )}

      {activeScreen === 'daily-setup' && (
        <div key="daily-setup-screen" className="af-screen-enter h-full w-full">
          <Suspense fallback={<div className="h-dvh w-full bg-[#FFFDF9]" aria-hidden="true" />}>
            <DailyPuzzleScreen
              dateKey={currentDailyDateKey}
              dailyState={dailyState}
              completedDates={allDailyDates}
              hapticsEnabled={settings.hapticsEnabled}
              onBack={performGoHome}
              onPlayDaily={(dk) => startDailyPuzzle(dk)}
            />
          </Suspense>
        </div>
      )}

      {activeScreen === 'freeplay-setup' && (
        <div key="freeplay-setup-screen" className="af-screen-enter h-full w-full">
          <Suspense fallback={<div className="h-dvh w-full bg-[#FAF9FF]" aria-hidden="true" />}>
            <FreePlaySetupScreen
              initialConfig={freePlayConfig}
              hapticsEnabled={settings.hapticsEnabled}
              onBack={performGoHome}
              onStartGenerated={(cfg, sig) => startFreePlayPuzzle(cfg, sig)}
            />
          </Suspense>
        </div>
      )}

      {activeScreen === 'gameplay' && (
        <div
          key="gameplay-screen"
          className="af-screen-enter flex h-full w-full flex-col overflow-hidden bg-white"
        >
          {/* REGION 1: Dedicated Top HUD (adapted cleanly per mode) */}
          <header
            className="flex shrink-0 items-center justify-between gap-2 border-b border-[#EEF1F7] bg-white pb-2.5 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:px-5"
            style={{
              paddingTop: 'max(0.6rem, env(safe-area-inset-top))',
              paddingLeft: 'max(0.75rem, env(safe-area-inset-left))',
              paddingRight: 'max(0.75rem, env(safe-area-inset-right))',
            }}
          >
            <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.unlockFromGesture();
                  soundEngine.playButtonPress();
                  triggerHapticPreset('button', settings.hapticsEnabled);
                  requestConfirmOrRun({type: 'go-home'}, performGoHome);
                }}
                aria-label="Back to home"
                data-testid="home-button"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E5E9F2] bg-[#F7F9FC] text-[#4B5263] transition-colors hover:bg-[#ECEFF6] hover:text-[#141418]"
              >
                <ChevronLeft className="h-4.5 w-4.5" />
              </button>
              <div className="min-w-0 leading-tight">
                <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                  <span
                    className="text-sm font-black tracking-tight text-[#141418] sm:text-base"
                    data-testid="hud-mode-title"
                  >
                    {hudTitle}
                  </span>
                  <span
                    className="text-[11px] font-bold text-[#5B6272] tabular-nums"
                    data-testid="arrows-left"
                  >
                    {snakes.length} left
                  </span>
                </div>
                {hudSubtitle && (
                  <div className="truncate text-[10px] font-semibold text-[#7A8294] sm:text-[11px]">
                    {hudSubtitle}
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-center px-0.5">
              {modeConfig.heartAllowance !== null ? (
                <HeartRow
                  hearts={hearts}
                  maxHearts={modeConfig.heartAllowance}
                  justLostIndex={justLostIndex}
                  highlightTutorial={tutorialActive && tutorialStep === 3}
                />
              ) : (
                <span
                  className="text-xs font-extrabold tracking-wide text-[#10B981]"
                  data-testid="zen-relaxed-indicator"
                >
                  Relaxed Flow
                </span>
              )}
            </div>

            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => {
                  soundEngine.unlockFromGesture();
                  soundEngine.playButtonPress();
                  triggerHapticPreset('button', settings.hapticsEnabled);
                  setSettingsOpen(true);
                }}
                data-testid="settings-button"
                aria-label="Open settings"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#E5E9F2] bg-[#F7F9FC] text-[#4B5263] transition-colors hover:bg-[#ECEFF6] hover:text-[#141418] sm:w-auto sm:gap-1.5 sm:px-3"
              >
                <Settings className="h-4 w-4 shrink-0" />
                <span className="hidden text-xs font-bold sm:inline">
                  Settings
                </span>
              </button>
            </div>
          </header>

          {/* REGION 2: Unobstructed Responsive Puzzle Viewport */}
          <main
            className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-white"
            data-testid="board-viewport"
          >
            {snapshot && (
              <SnakeBoard
                ref={boardRef}
                rows={snapshot.rows}
                cols={snapshot.cols}
                mask={snapshot.mask}
                snakes={snakes}
                hintSnakeId={hintSnakeId}
                tutorialHighlightId={tutorialActive ? tutorialHighlight.id : null}
                tutorialHighlightKind={tutorialActive ? tutorialHighlight.kind : null}
                interactive={phase === 'playing'}
                reducedMotion={settings.reducedMotion}
                boardKey={boardInstanceKey}
                onTapSnake={handleTapSnake}
                onTransformChange={setIsTransformed}
              />
            )}

            {/* Single non-overlapping HUD combo & milestone callout (disabled in Zen Mode) */}
            {modeConfig.comboEnabled && comboCallout && phase === 'playing' && (
              <div
                key={comboCallout.key}
                data-testid={comboCallout.label ? 'combo-milestone' : 'combo-pop'}
                className={`af-combo-milestone pointer-events-none absolute top-3 left-1/2 z-20 flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-black tracking-tight text-white shadow-[0_6px_18px_rgba(16,185,129,0.28)] sm:text-sm ${
                  comboCallout.label ? 'bg-[#2563EB]' : 'bg-[#10B981]'
                }`}
              >
                <span className="tabular-nums">{comboCallout.combo}×</span>
                <span>{comboCallout.label ?? 'Combo'}</span>
              </div>
            )}
          </main>

          {/* REGION 3: Dedicated Bottom Controls, Fit View & Tutorial Area (zero board overlap) */}
          <footer
            className="flex shrink-0 flex-col gap-2 border-t border-[#EEF1F7] bg-white pt-2.5 sm:px-5"
            style={{
              paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))',
              paddingLeft: 'max(0.75rem, env(safe-area-inset-left))',
              paddingRight: 'max(0.75rem, env(safe-area-inset-right))',
            }}
          >
            {showUtilityStrip && (
              <div
                className="mx-auto flex min-h-[34px] w-full max-w-md flex-col items-center justify-center gap-1.5"
                data-testid="utility-strip"
              >
                {tutorialActive && (
                  <TutorialBanner
                    step={tutorialStep}
                    onAdvanceStep={handleTutorialNext}
                    onSkip={handleTutorialSkip}
                  />
                )}

                {(showFitView || hintsExhausted || hintFeedback || fallbackNotice) && (
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {fallbackNotice && (
                      <span
                        className="rounded-xl border border-[#DDD6FE] bg-[#F5F3FF] px-3 py-1 text-[11px] font-bold text-[#5B21B6]"
                        data-testid="fallback-notice"
                      >
                        {fallbackNotice}
                      </span>
                    )}

                    {(hintsExhausted || hintFeedback) && (
                      <span
                        className="rounded-xl border border-[#E5E9F2] bg-[#F7F9FC] px-3 py-1 text-[11px] font-bold text-[#5B6272]"
                        data-testid="no-hints-message"
                      >
                        No hints left.
                      </span>
                    )}

                    {showFitView && (
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.unlockFromGesture();
                          soundEngine.playButtonPress();
                          boardRef.current?.fitView();
                        }}
                        data-testid="fit-view-button"
                        className="flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#D8E2F0] bg-[#EFF6FF] px-3 py-1.5 text-xs font-bold text-[#1D4ED8] transition-colors hover:bg-[#DBEAFE] active:scale-[0.98]"
                      >
                        <Maximize2 className="h-3.5 w-3.5 shrink-0" />
                        <span>Fit View</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            <div className="mx-auto flex w-full max-w-md items-center justify-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={handleHint}
                disabled={hintsExhausted}
                data-testid="hint-button"
                aria-label={
                  tutorialActive || modeConfig.unlimitedHints
                    ? 'Hint'
                    : `Hint (${hintState.remaining} left)`
                }
                className={`flex min-h-[46px] flex-1 items-center justify-center gap-1.5 rounded-2xl border px-3 py-2.5 text-xs font-bold transition-all ${
                  tutorialActive && tutorialStep === 4
                    ? 'cursor-pointer border-[#10B981] bg-[#ECFDF5] text-[#065F46] ring-2 ring-[#10B981]/50 active:scale-[0.98]'
                    : hintsExhausted
                      ? 'cursor-not-allowed border-[#E5E9F2] bg-[#F7F9FC] text-[#94A3B8] opacity-70'
                      : 'cursor-pointer border-[#E5E9F2] bg-[#F7F9FC] text-[#141418] hover:bg-[#EDF1F7] active:scale-[0.98]'
                }`}
              >
                <Lightbulb
                  className={`h-4 w-4 shrink-0 ${
                    hintsExhausted ? 'text-[#94A3B8]' : 'text-[#10B981]'
                  }`}
                />
                <span>Hint</span>
                {!tutorialActive && !modeConfig.unlimitedHints && (
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[10px] font-black tabular-nums ${
                      hintsExhausted
                        ? 'bg-[#E2E8F0] text-[#64748B]'
                        : 'bg-[#D1FAE5] text-[#047857]'
                    }`}
                    data-testid="hint-count"
                  >
                    {hintState.remaining}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.unlockFromGesture();
                  soundEngine.playButtonPress();
                  triggerHapticPreset('button', settings.hapticsEnabled);
                  requestConfirmOrRun({type: 'restart'}, restartCurrentPuzzle);
                }}
                data-testid="restart-button"
                className="flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] px-3.5 py-2.5 text-xs font-bold text-[#141418] transition-all hover:bg-[#EDF1F7] active:scale-[0.98]"
              >
                <RotateCcw className="h-4 w-4 shrink-0 text-[#5B6272]" />
                <span>Restart</span>
              </button>

              {activeMode === 'campaign' && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.unlockFromGesture();
                    soundEngine.playButtonPress();
                    triggerHapticPreset('button', settings.hapticsEnabled);
                    openLevelSelector();
                  }}
                  data-testid="levels-button"
                  className="flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] px-3.5 py-2.5 text-xs font-bold text-[#141418] transition-all hover:bg-[#EDF1F7] active:scale-[0.98]"
                >
                  <LayoutGrid className="h-4 w-4 shrink-0 text-[#5B6272]" />
                  <span>Levels</span>
                </button>
              )}

              {activeMode === 'zen' && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.unlockFromGesture();
                    soundEngine.playButtonPress();
                    triggerHapticPreset('button', settings.hapticsEnabled);
                    requestConfirmOrRun({type: 'new-zen'}, startZenPuzzle);
                  }}
                  data-testid="zen-bottom-new-button"
                  className="flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-2xl border border-[#C6F0DF] bg-[#ECFDF5] px-2.5 py-2.5 text-xs font-bold text-[#065F46] transition-all hover:bg-[#D1FAE5] active:scale-[0.98]"
                >
                  <Sparkles className="h-4 w-4 shrink-0 text-[#10B981]" />
                  <span>New Puzzle</span>
                </button>
              )}

              {activeMode === 'daily' && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.unlockFromGesture();
                    soundEngine.playButtonPress();
                    triggerHapticPreset('button', settings.hapticsEnabled);
                    requestConfirmOrRun(
                      {type: 'open-daily-setup'},
                      performOpenDailySetup,
                    );
                  }}
                  data-testid="daily-bottom-info-button"
                  className="flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-2xl border border-[#F5E0CC] bg-[#FFF7ED] px-2.5 py-2.5 text-xs font-bold text-[#9A3412] transition-colors hover:bg-[#FFEDD5] active:scale-[0.98]"
                >
                  <Calendar className="h-4 w-4 shrink-0 text-[#EA580C]" />
                  <span>Daily Info</span>
                </button>
              )}

              {activeMode === 'freeplay' && (
                <button
                  type="button"
                  disabled={isGeneratingRuntime}
                  onClick={() => {
                    soundEngine.unlockFromGesture();
                    soundEngine.playButtonPress();
                    triggerHapticPreset('button', settings.hapticsEnabled);
                    requestConfirmOrRun({type: 'new-freeplay'}, () => {
                      runtimeGenAbortRef.current?.abort();
                      const ctrl = new AbortController();
                      runtimeGenAbortRef.current = ctrl;
                      void startFreePlayPuzzle(freePlayConfigRef.current, ctrl.signal);
                    });
                  }}
                  data-testid="freeplay-bottom-new-button"
                  className="flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-2xl border border-[#DDD6FE] bg-[#F5F3FF] px-2.5 py-2.5 text-xs font-bold text-[#5B21B6] transition-all hover:bg-[#EDE9FE] active:scale-[0.98] disabled:opacity-60"
                >
                  <Sparkles className="h-4 w-4 shrink-0 text-[#7C3AED]" />
                  <span>New Puzzle</span>
                </button>
              )}
            </div>
          </footer>
        </div>
      )}

      {/* Drawers & Modals */}
      {drawerOpen && (
        <Suspense fallback={null}>
          <LevelDrawer
            progression={progression}
            activeLevel={
              activeScreen === 'gameplay' &&
              activeMode === 'campaign' &&
              phase === 'playing' &&
              !tutorialActive
                ? selectedLevel
                : null
            }
            selectedSection={selectedSection}
            onChangeSection={setSelectedSection}
            onSelectLevel={(chosen) => {
              if (activeScreenRef.current === 'gameplay' && hasActiveMidProgress()) {
                finalizeAttemptOutcome('abandoned');
              }
              startCampaignLevel(chosen, {bypassTutorial: true});
            }}
            onClose={() => setDrawerOpen(false)}
          />
        </Suspense>
      )}

      {settingsOpen && (
        <Suspense fallback={null}>
          <SettingsModal
            settings={settings}
            onUpdateSettings={updateSettings}
            onReplayTutorial={() => {
              setSettingsOpen(false);
              startTutorial();
            }}
            onClose={() => setSettingsOpen(false)}
          />
        </Suspense>
      )}

      {resetConfirmOpen && (
        <Suspense fallback={null}>
          <ResetDataConfirmModal
            onCancel={() => setResetConfirmOpen(false)}
            onConfirm={handleConfirmResetAllData}
          />
        </Suspense>
      )}

      {confirmCopy && (
        <Suspense fallback={null}>
          <RestartConfirmModal
            title={confirmCopy.title}
            description={confirmCopy.description}
            confirmLabel={confirmCopy.confirmLabel}
            testId={confirmCopy.testId}
            onCancel={() => setPendingConfirm(null)}
            onConfirm={executePendingConfirm}
          />
        </Suspense>
      )}

      {tutorialReadyOpen && (
        <TutorialReadyModal onStartGame={handleTutorialReadyStart} />
      )}

      {activeScreen === 'gameplay' &&
        phase === 'victory' &&
        snapshot &&
        sessionMeta?.mode === 'campaign' && (
          <Suspense fallback={null}>
            {snapshot.level >= CAMPAIGN_TOTAL_LEVELS ? (
              <CampaignCompleteModal
                completedTotal={progression.completedLevels.length}
                hearts={hearts}
                maxHearts={MAX_HEARTS}
                elapsedSeconds={elapsedSeconds}
                bestCombo={Math.max(1, levelBestCombo)}
                unlockedAchievementNames={lastUnlockedAchievementNames}
                onReplay={restartCurrentPuzzle}
                onOpenLevels={openLevelSelector}
                onHome={performGoHome}
              />
            ) : (
              <VictoryModal
                level={snapshot.level}
                hearts={hearts}
                maxHearts={MAX_HEARTS}
                elapsedSeconds={elapsedSeconds}
                bestCombo={Math.max(1, levelBestCombo)}
                isNewBestCombo={isNewBestRecord}
                unlockedSection={unlockedSection}
                campaignMilestone={campaignMilestone}
                unlockedAchievementNames={lastUnlockedAchievementNames}
                onNext={() =>
                  startCampaignLevel(
                    unlockedSection
                      ? getSectionRange(unlockedSection).startLevel
                      : snapshot.level % 20 === 0
                        ? progressionRef.current.currentCampaignLevel
                        : Math.min(CAMPAIGN_TOTAL_LEVELS, snapshot.level + 1),
                    {bypassTutorial: true},
                  )
                }
                onReplay={restartCurrentPuzzle}
                onOpenLevels={openLevelSelector}
              />
            )}
          </Suspense>
        )}

      {activeScreen === 'gameplay' &&
        phase === 'victory' &&
        snapshot &&
        sessionMeta?.mode === 'zen' && (
          <Suspense fallback={null}>
            <ZenCompleteModal
              shapeName={sessionMeta.shapeName}
              puzzlesCompleted={modeStats.zen.puzzlesCompleted}
              unlockedAchievementNames={lastUnlockedAchievementNames}
              onNextPuzzle={startZenPuzzle}
              onReplay={restartCurrentPuzzle}
              onHome={performGoHome}
            />
          </Suspense>
        )}

      {activeScreen === 'gameplay' &&
        phase === 'victory' &&
        snapshot &&
        sessionMeta?.mode === 'daily' && (
          <Suspense fallback={null}>
            <DailyCompleteModal
              dateKey={sessionMeta.dailyDateKey ?? currentDailyDateKey}
              shapeName={sessionMeta.shapeName}
              difficulty={sessionMeta.difficulty}
              hearts={hearts}
              maxHearts={MAX_HEARTS}
              elapsedSeconds={elapsedSeconds}
              bestCombo={Math.max(1, levelBestCombo)}
              isNewPersonalBest={isNewBestRecord}
              unlockedAchievementNames={lastUnlockedAchievementNames}
              onReplay={restartCurrentPuzzle}
              onHome={performGoHome}
            />
          </Suspense>
        )}

      {activeScreen === 'gameplay' &&
        phase === 'victory' &&
        snapshot &&
        sessionMeta?.mode === 'freeplay' && (
          <Suspense fallback={null}>
            <FreePlayCompleteModal
              shapeName={sessionMeta.shapeName}
              difficulty={sessionMeta.difficulty}
              requestedDifficulty={sessionMeta.requestedDifficulty}
              hearts={hearts}
              maxHearts={MAX_HEARTS}
              elapsedSeconds={elapsedSeconds}
              bestCombo={Math.max(1, levelBestCombo)}
              isNewPersonalBest={isNewBestRecord}
              unlockedAchievementNames={lastUnlockedAchievementNames}
              onNewPuzzle={() => {
                runtimeGenAbortRef.current?.abort();
                const ctrl = new AbortController();
                runtimeGenAbortRef.current = ctrl;
                void startFreePlayPuzzle(freePlayConfigRef.current, ctrl.signal);
              }}
              onReplay={restartCurrentPuzzle}
              onChangeSettings={performOpenFreePlaySetup}
              onHome={performGoHome}
            />
          </Suspense>
        )}

      {activeScreen === 'gameplay' && phase === 'gameover' && snapshot && sessionMeta && (
        <Suspense fallback={null}>
          <GameOverModal
            subtitle={
              sessionMeta.mode === 'campaign'
                ? `Level ${snapshot.level} · ${snapshot.name}`
                : sessionMeta.mode === 'daily'
                  ? `${sessionMeta.dailyDateKey ?? ''} · ${sessionMeta.shapeName}`
                  : `${sessionMeta.shapeName} · ${sessionMeta.difficulty}`
            }
            remaining={snakes.length}
            secondaryLabel={
              sessionMeta.mode === 'campaign'
                ? 'Select Level'
                : sessionMeta.mode === 'daily'
                  ? 'Daily Puzzle'
                  : 'Change Settings'
            }
            onRetry={restartCurrentPuzzle}
            onSecondary={() => {
              if (sessionMeta.mode === 'campaign') openLevelSelector();
              else if (sessionMeta.mode === 'daily') performOpenDailySetup();
              else performOpenFreePlaySetup();
            }}
          />
        </Suspense>
      )}

      <AchievementToast
        achievement={achievementToastQueue[0] ?? null}
        remainingQueueCount={Math.max(0, achievementToastQueue.length - 1)}
        reducedMotion={settings.reducedMotion}
        onDismiss={() => setAchievementToastQueue((prev) => prev.slice(1))}
      />

      <ParticleLayer ref={particlesRef} />
    </div>
  );
}
