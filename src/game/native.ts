import {App as CapacitorApp} from '@capacitor/app';
import {Capacitor, PluginListenerHandle, SystemBars, SystemBarsStyle} from '@capacitor/core';
import {Haptics, ImpactStyle, NotificationType} from '@capacitor/haptics';
import {SplashScreen} from '@capacitor/splash-screen';
import {HapticAdapter, HapticPreset, setHapticAdapter} from './audio';
import {GamePhase} from './snakeTypes';

export type NativeScreen =
  | 'title'
  | 'daily-setup'
  | 'freeplay-setup'
  | 'profile'
  | 'achievements'
  | 'statistics'
  | 'gameplay';

export interface AndroidBackContext {
  activeScreen: NativeScreen;
  phase: GamePhase;
  resetConfirmOpen: boolean;
  pendingConfirmOpen: boolean;
  tutorialReadyOpen: boolean;
  settingsOpen: boolean;
  drawerOpen: boolean;
  isGeneratingRuntime: boolean;
  tutorialActive: boolean;
  hasActiveMidProgress: boolean;
}

export type AndroidBackAction =
  | 'close-reset-confirm'
  | 'close-pending-confirm'
  | 'close-tutorial-ready'
  | 'close-settings'
  | 'close-drawer'
  | 'leave-terminal-modal'
  | 'cancel-generation'
  | 'leave-tutorial'
  | 'prompt-leave-gameplay'
  | 'go-home'
  | 'go-profile'
  | 'minimize-app';

/**
 * Pure state-machine resolver for Android hardware back button presses.
 * Ensures exactly one deterministic action per press with zero duplicate navigation.
 */
export function resolveAndroidBackAction(ctx: AndroidBackContext): AndroidBackAction {
  if (ctx.resetConfirmOpen) return 'close-reset-confirm';
  if (ctx.pendingConfirmOpen) return 'close-pending-confirm';
  if (ctx.tutorialReadyOpen) return 'close-tutorial-ready';
  if (ctx.settingsOpen) return 'close-settings';
  if (ctx.drawerOpen) return 'close-drawer';

  if (ctx.isGeneratingRuntime) {
    return 'cancel-generation';
  }

  if (ctx.activeScreen === 'gameplay') {
    if (ctx.phase === 'victory' || ctx.phase === 'gameover') {
      return 'leave-terminal-modal';
    }
    if (ctx.tutorialActive) {
      return 'leave-tutorial';
    }
    if (ctx.hasActiveMidProgress) {
      return 'prompt-leave-gameplay';
    }
    return 'go-home';
  }

  if (ctx.activeScreen === 'achievements' || ctx.activeScreen === 'statistics') {
    return 'go-profile';
  }

  if (
    ctx.activeScreen === 'profile' ||
    ctx.activeScreen === 'daily-setup' ||
    ctx.activeScreen === 'freeplay-setup'
  ) {
    return 'go-home';
  }

  return 'minimize-app';
}

export function isNativePlatform(): boolean {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

export function isNativeAndroid(): boolean {
  try {
    return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
  } catch {
    return false;
  }
}

export interface HapticsPluginLike {
  impact: (opts: {style: ImpactStyle}) => Promise<void>;
  notification: (opts: {type: NotificationType}) => Promise<void>;
  vibrate: (opts?: {duration: number}) => Promise<void>;
}

/**
 * Wraps Capacitor Haptics so Android native devices use OS haptic actuators
 * exclusively (without double-triggering navigator.vibrate).
 */
export function createCapacitorHapticAdapter(
  plugin: HapticsPluginLike = Haptics,
): HapticAdapter {
  return {
    trigger(pattern: number | number[]) {
      const duration = Array.isArray(pattern) ? pattern[0] ?? 18 : pattern;
      void plugin
        .vibrate({duration: Math.max(8, Math.min(120, duration))})
        .catch(() => {});
      return true;
    },
    triggerPreset(preset: HapticPreset) {
      switch (preset) {
        case 'clear':
        case 'button':
          void plugin.impact({style: ImpactStyle.Light}).catch(() => {});
          return true;
        case 'blocked':
          void plugin.impact({style: ImpactStyle.Medium}).catch(() => {});
          return true;
        case 'heartLoss':
          void plugin.notification({type: NotificationType.Warning}).catch(() => {});
          return true;
        case 'comboMilestone':
          void plugin.impact({style: ImpactStyle.Light}).catch(() => {});
          return true;
        case 'victory':
          void plugin.notification({type: NotificationType.Success}).catch(() => {});
          return true;
        case 'gameOver':
          void plugin.notification({type: NotificationType.Error}).catch(() => {});
          return true;
        case 'achievement':
          void plugin.notification({type: NotificationType.Success}).catch(() => {});
          return true;
      }
    },
    cancel() {
      // Capacitor Haptics triggers discrete one-shot impacts/notifications; nothing continuous to cancel.
    },
  };
}

let splashHiddenOnce = false;

export async function initNativeSystemUi(): Promise<void> {
  if (!isNativeAndroid()) return;
  try {
    await SystemBars.setStyle({style: SystemBarsStyle.Light});
  } catch {
    // Fallback to native styles.xml values if WebView bridge rejects
  }
}

export async function dismissNativeSplashScreen(): Promise<void> {
  if (splashHiddenOnce || !isNativePlatform()) return;
  splashHiddenOnce = true;
  try {
    await SplashScreen.hide({fadeOutDuration: 180});
  } catch {
    // Ignore splash hide errors on unsupported/web environments
  }
}

export function initNativeHaptics(): () => void {
  if (!isNativePlatform()) {
    return () => {};
  }
  setHapticAdapter(createCapacitorHapticAdapter(Haptics));
  return () => {
    setHapticAdapter(null);
  };
}

export interface NativeLifecycleHandlers {
  onBackground: () => void;
  onForeground: () => void;
  onBackButton: () => void;
}

/**
 * Registers Capacitor App lifecycle + hardware back-button listeners once.
 * Returns a cleanup callback that cleanly detaches all native listeners.
 */
export function registerNativeAppListeners(
  handlers: NativeLifecycleHandlers,
): () => void {
  if (!isNativePlatform()) {
    return () => {};
  }

  let disposed = false;
  const handles: PluginListenerHandle[] = [];

  const attach = async () => {
    try {
      const stateHandle = await CapacitorApp.addListener('appStateChange', ({isActive}) => {
        if (isActive) handlers.onForeground();
        else handlers.onBackground();
      });
      if (disposed) {
        await stateHandle.remove();
        return;
      }
      handles.push(stateHandle);

      const pauseHandle = await CapacitorApp.addListener('pause', () => {
        handlers.onBackground();
      });
      if (disposed) {
        await pauseHandle.remove();
        return;
      }
      handles.push(pauseHandle);

      const resumeHandle = await CapacitorApp.addListener('resume', () => {
        handlers.onForeground();
      });
      if (disposed) {
        await resumeHandle.remove();
        return;
      }
      handles.push(resumeHandle);

      const backHandle = await CapacitorApp.addListener('backButton', () => {
        handlers.onBackButton();
      });
      if (disposed) {
        await backHandle.remove();
        return;
      }
      handles.push(backHandle);
    } catch {
      // Ignore listener setup errors outside native bridge
    }
  };

  void attach();

  return () => {
    disposed = true;
    const copy = handles.splice(0, handles.length);
    for (const handle of copy) {
      void handle.remove().catch(() => {});
    }
  };
}

export function minimizeNativeAndroidApp(): void {
  if (!isNativeAndroid()) return;
  void CapacitorApp.minimizeApp().catch(() => {
    void CapacitorApp.exitApp().catch(() => {});
  });
}
