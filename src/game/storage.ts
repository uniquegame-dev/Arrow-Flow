import {
  migrateLegacyStorage,
  ProgressionState,
  SettingsState,
} from './progression';

export const APP_VERSION = '0.8.1';

export interface StorageLike {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  removeItem?: (key: string) => void;
}

// Legacy v1 keys (read-only for idempotent migration)
export const LEGACY_KEYS = {
  level: 'snakemaze_level_v1',
  muted: 'snakemaze_muted_v1',
  theme: 'snakemaze_theme_v1',
  bestCombo: 'snakemaze_best_combo_v1',
  completed: 'snakemaze_completed_v1',
} as const;

// Versioned v2 schema keys
export const STORAGE_KEYS_V2 = {
  progression: 'snakemaze_progression_v2',
  settings: 'snakemaze_settings_v2',
} as const;

export const PHASE06_STORAGE_KEYS = {
  profile: 'arrowflow_profile_v1',
  achievements: 'arrowflow_achievements_v1',
  records: 'arrowflow_records_v1',
} as const;

export function getBrowserStorage(): StorageLike | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function safeParseJson(raw: string | null): unknown {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function safeGet(storage: StorageLike | null, key: string): string | null {
  if (!storage) return null;
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

export function safeSet(storage: StorageLike | null, key: string, value: string): void {
  if (!storage) return;
  try {
    storage.setItem(key, value);
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

export function safeRemove(storage: StorageLike | null, key: string): void {
  if (!storage) return;
  try {
    if (typeof storage.removeItem === 'function') {
      storage.removeItem(key);
    } else {
      storage.setItem(key, '');
    }
  } catch {
    // Ignore storage errors
  }
}

export function loadAppState(
  storage: StorageLike | null = getBrowserStorage(),
): {progression: ProgressionState; settings: SettingsState} {
  const existingProg = safeParseJson(safeGet(storage, STORAGE_KEYS_V2.progression));
  const existingSettings = safeParseJson(safeGet(storage, STORAGE_KEYS_V2.settings));

  const result = migrateLegacyStorage(
    {
      savedLevelRaw: safeGet(storage, LEGACY_KEYS.level),
      mutedRaw: safeGet(storage, LEGACY_KEYS.muted),
      themeRaw: safeGet(storage, LEGACY_KEYS.theme),
      bestComboRaw: safeGet(storage, LEGACY_KEYS.bestCombo),
      completedRaw: safeGet(storage, LEGACY_KEYS.completed),
    },
    existingProg,
    existingSettings,
  );

  // Persist v2 schemas once on migration without deleting legacy keys
  if (result.migratedProgression) {
    safeSet(storage, STORAGE_KEYS_V2.progression, JSON.stringify(result.progression));
  }
  if (result.migratedSettings) {
    safeSet(storage, STORAGE_KEYS_V2.settings, JSON.stringify(result.settings));
  }

  return {
    progression: result.progression,
    settings: result.settings,
  };
}

export function saveProgression(
  progression: ProgressionState,
  storage: StorageLike | null = getBrowserStorage(),
): void {
  safeSet(storage, STORAGE_KEYS_V2.progression, JSON.stringify(progression));
}

export function saveSettings(
  settings: SettingsState,
  storage: StorageLike | null = getBrowserStorage(),
): void {
  safeSet(storage, STORAGE_KEYS_V2.settings, JSON.stringify(settings));
}

const ALL_APP_STORAGE_KEYS: ReadonlyArray<string> = [
  LEGACY_KEYS.level,
  LEGACY_KEYS.muted,
  LEGACY_KEYS.theme,
  LEGACY_KEYS.bestCombo,
  LEGACY_KEYS.completed,
  STORAGE_KEYS_V2.progression,
  STORAGE_KEYS_V2.settings,
  'arrowflow_modes_v1',
  'arrowflow_daily_v1',
  PHASE06_STORAGE_KEYS.profile,
  PHASE06_STORAGE_KEYS.achievements,
  PHASE06_STORAGE_KEYS.records,
];

/**
 * Clears all locally persisted ArrowFlow progression, modes, daily records,
 * profile, achievements, and statistics. Should only be triggered after explicit confirmation.
 */
export function resetAllGameData(
  storage: StorageLike | null = getBrowserStorage(),
): void {
  for (const key of ALL_APP_STORAGE_KEYS) {
    safeRemove(storage, key);
  }
}
