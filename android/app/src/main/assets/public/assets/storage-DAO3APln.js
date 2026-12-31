import { g as migrateLegacyStorage } from "./progression-jSeQUHZb.js";
// src/game/storage.ts
var APP_VERSION = "0.8.1";
var LEGACY_KEYS = {
	level: "snakemaze_level_v1",
	muted: "snakemaze_muted_v1",
	theme: "snakemaze_theme_v1",
	bestCombo: "snakemaze_best_combo_v1",
	completed: "snakemaze_completed_v1"
};
var STORAGE_KEYS_V2 = {
	progression: "snakemaze_progression_v2",
	settings: "snakemaze_settings_v2"
};
var PHASE06_STORAGE_KEYS = {
	profile: "arrowflow_profile_v1",
	achievements: "arrowflow_achievements_v1",
	records: "arrowflow_records_v1"
};
function getBrowserStorage() {
	if (typeof window === "undefined") return null;
	try {
		return window.localStorage;
	} catch {
		return null;
	}
}
function safeParseJson(raw) {
	if (!raw) return null;
	try {
		return JSON.parse(raw);
	} catch {
		return null;
	}
}
function safeGet(storage, key) {
	if (!storage) return null;
	try {
		return storage.getItem(key);
	} catch {
		return null;
	}
}
function safeSet(storage, key, value) {
	if (!storage) return;
	try {
		storage.setItem(key, value);
	} catch {}
}
function safeRemove(storage, key) {
	if (!storage) return;
	try {
		if (typeof storage.removeItem === "function") storage.removeItem(key);
		else storage.setItem(key, "");
	} catch {}
}
function loadAppState(storage = getBrowserStorage()) {
	const existingProg = safeParseJson(safeGet(storage, STORAGE_KEYS_V2.progression));
	const existingSettings = safeParseJson(safeGet(storage, STORAGE_KEYS_V2.settings));
	const result = migrateLegacyStorage({
		savedLevelRaw: safeGet(storage, LEGACY_KEYS.level),
		mutedRaw: safeGet(storage, LEGACY_KEYS.muted),
		themeRaw: safeGet(storage, LEGACY_KEYS.theme),
		bestComboRaw: safeGet(storage, LEGACY_KEYS.bestCombo),
		completedRaw: safeGet(storage, LEGACY_KEYS.completed)
	}, existingProg, existingSettings);
	if (result.migratedProgression) safeSet(storage, STORAGE_KEYS_V2.progression, JSON.stringify(result.progression));
	if (result.migratedSettings) safeSet(storage, STORAGE_KEYS_V2.settings, JSON.stringify(result.settings));
	return {
		progression: result.progression,
		settings: result.settings
	};
}
function saveProgression(progression, storage = getBrowserStorage()) {
	safeSet(storage, STORAGE_KEYS_V2.progression, JSON.stringify(progression));
}
function saveSettings(settings, storage = getBrowserStorage()) {
	safeSet(storage, STORAGE_KEYS_V2.settings, JSON.stringify(settings));
}
var ALL_APP_STORAGE_KEYS = [
	LEGACY_KEYS.level,
	LEGACY_KEYS.muted,
	LEGACY_KEYS.theme,
	LEGACY_KEYS.bestCombo,
	LEGACY_KEYS.completed,
	STORAGE_KEYS_V2.progression,
	STORAGE_KEYS_V2.settings,
	"arrowflow_modes_v1",
	"arrowflow_daily_v1",
	PHASE06_STORAGE_KEYS.profile,
	PHASE06_STORAGE_KEYS.achievements,
	PHASE06_STORAGE_KEYS.records
];
/**
* Clears all locally persisted ArrowFlow progression, modes, daily records,
* profile, achievements, and statistics. Should only be triggered after explicit confirmation.
*/
function resetAllGameData(storage = getBrowserStorage()) {
	for (const key of ALL_APP_STORAGE_KEYS) safeRemove(storage, key);
}
export { resetAllGameData as a, safeSet as c, loadAppState as i, saveProgression as l, PHASE06_STORAGE_KEYS as n, safeGet as o, getBrowserStorage as r, safeParseJson as s, APP_VERSION as t, saveSettings as u };
