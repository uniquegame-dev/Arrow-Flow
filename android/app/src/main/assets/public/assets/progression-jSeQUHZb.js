import { r as CHAPTERS } from "./shapes-eGlvJrOP.js";
// src/game/progression.ts
var TOTAL_SECTIONS = CHAPTERS.length;
var LEVELS_PER_SECTION = 20;
function clampCampaignLevel(level) {
	if (!Number.isFinite(level)) return 1;
	return Math.max(1, Math.min(100, Math.floor(level)));
}
function clampSectionId(sectionId) {
	if (!Number.isFinite(sectionId)) return 1;
	return Math.max(1, Math.min(TOTAL_SECTIONS, Math.floor(sectionId)));
}
function getSectionForLevel(level) {
	const safe = clampCampaignLevel(level);
	return Math.floor((safe - 1) / LEVELS_PER_SECTION) + 1;
}
function getSectionRange(sectionId) {
	const safe = clampSectionId(sectionId);
	return {
		startLevel: (safe - 1) * LEVELS_PER_SECTION + 1,
		endLevel: Math.min(100, safe * LEVELS_PER_SECTION)
	};
}
/**
* Returns true only if EVERY level inside the given 20-level section is completed.
*/
function isSectionComplete(sectionId, completedLevels) {
	const { startLevel, endLevel } = getSectionRange(sectionId);
	const done = new Set(completedLevels);
	for (let lv = startLevel; lv <= endLevel; lv++) if (!done.has(lv)) return false;
	return true;
}
/**
* Strict automatic section unlocking:
* - Section 1 is always unlocked.
* - Section N (2..5) unlocks strictly when ALL levels in Sections 1..N-1 are completed.
*/
function isSectionStrictlyUnlocked(sectionId, completedLevels) {
	const safe = clampSectionId(sectionId);
	if (safe === 1) return true;
	for (let prev = 1; prev < safe; prev++) if (!isSectionComplete(prev, completedLevels)) return false;
	return true;
}
/**
* Returns true if the section is strictly unlocked OR was already playable in a
* preserved legacy save (compatibility exception without unlocking future sections).
*/
function isSectionAccessible(sectionId, progression) {
	const safe = clampSectionId(sectionId);
	if (safe === 1) return true;
	if (isSectionStrictlyUnlocked(safe, progression.completedLevels)) return true;
	const { startLevel } = getSectionRange(safe);
	return progression.highestUnlockedLevel >= startLevel;
}
/**
* Detects whether transitioning from prev -> next strictly unlocked a new section (2..5).
*/
function detectSectionUnlock(prev, next) {
	for (let s = 2; s <= TOTAL_SECTIONS; s++) {
		const wasUnlocked = isSectionStrictlyUnlocked(s, prev.completedLevels);
		const nowUnlocked = isSectionStrictlyUnlocked(s, next.completedLevels);
		if (!wasUnlocked && nowUnlocked) return s;
	}
	return null;
}
function createDefaultProgression() {
	return {
		version: 2,
		currentCampaignLevel: 1,
		highestUnlockedLevel: 1,
		completedLevels: [],
		bestComboAll: 0,
		levelStats: {}
	};
}
function createDefaultSettings() {
	return {
		version: 2,
		muted: false,
		hapticsEnabled: true,
		reducedMotion: false,
		tutorialCompleted: false
	};
}
function sanitizePositiveInt(value, fallback = 1) {
	if (typeof value === "number" && Number.isFinite(value)) {
		const floored = Math.floor(value);
		return floored >= 1 ? floored : fallback;
	}
	if (typeof value === "string" && value.trim() !== "") {
		const parsed = Number.parseInt(value, 10);
		if (Number.isFinite(parsed) && parsed >= 1) return parsed;
	}
	return fallback;
}
function sanitizeNonNegativeInt(value, fallback = 0) {
	if (typeof value === "number" && Number.isFinite(value)) {
		const floored = Math.floor(value);
		return floored >= 0 ? floored : fallback;
	}
	if (typeof value === "string" && value.trim() !== "") {
		const parsed = Number.parseInt(value, 10);
		if (Number.isFinite(parsed) && parsed >= 0) return parsed;
	}
	return fallback;
}
function sanitizeCompletedLevels(value) {
	if (!Array.isArray(value)) return [];
	const unique = /* @__PURE__ */ new Set();
	for (const item of value) if (typeof item === "number" && Number.isFinite(item)) {
		const n = Math.floor(item);
		if (n >= 1 && n <= 100) unique.add(n);
	}
	return Array.from(unique).sort((a, b) => a - b);
}
/**
* Counts how many consecutive levels starting from 1 are completed.
* Prevents out-of-order legacy records (e.g., [1, 2, 95]) from unlocking the whole campaign.
*/
function computeContiguousUnlockedLevel(completedLevels) {
	const done = new Set(completedLevels);
	let frontier = 1;
	while (frontier < 100 && done.has(frontier)) frontier++;
	return frontier;
}
/**
* Computes the next unfinished campaign level clamped to 1..100.
* Never skips past an incomplete locked section; returns 100 when all 100 are complete.
*/
function computeNextCampaignLevel(completedLevels, highestUnlocked) {
	const done = new Set(completedLevels);
	const safeHigh = clampCampaignLevel(highestUnlocked);
	for (let lv = 1; lv <= safeHigh; lv++) if (!done.has(lv)) return lv;
	const nextLv = Math.min(100, safeHigh + 1);
	if (nextLv > safeHigh) {
		if (isSectionStrictlyUnlocked(getSectionForLevel(nextLv), completedLevels) && !done.has(nextLv)) return nextLv;
	}
	for (let lv = 1; lv <= 100; lv++) if (isSectionStrictlyUnlocked(getSectionForLevel(lv), completedLevels) && !done.has(lv)) return lv;
	return 100;
}
function sanitizeLevelStats(value) {
	if (!value || typeof value !== "object" || Array.isArray(value)) return {};
	const result = {};
	for (const [k, raw] of Object.entries(value)) {
		const level = Number.parseInt(k, 10);
		if (!Number.isFinite(level) || level < 1 || level > 100 || !raw || typeof raw !== "object") continue;
		const obj = raw;
		const bestTimeSec = typeof obj.bestTimeSec === "number" && Number.isFinite(obj.bestTimeSec) && obj.bestTimeSec >= 0 ? obj.bestTimeSec : null;
		const rawBestHearts = sanitizeNonNegativeInt(obj.bestHearts, 0);
		result[level] = {
			bestTimeSec,
			bestCombo: sanitizeNonNegativeInt(obj.bestCombo, 0),
			completions: sanitizeNonNegativeInt(obj.completions, 0),
			bestHearts: Math.min(3, rawBestHearts)
		};
	}
	return result;
}
function normalizeProgression(raw) {
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
	const obj = raw;
	if (obj.version !== 2) return null;
	const completedLevels = sanitizeCompletedLevels(obj.completedLevels);
	const contiguousFrontier = computeContiguousUnlockedLevel(completedLevels);
	const rawHighest = clampCampaignLevel(sanitizePositiveInt(obj.highestUnlockedLevel, 1));
	const highestUnlockedLevel = clampCampaignLevel(Math.max(1, rawHighest, contiguousFrontier));
	return {
		version: 2,
		currentCampaignLevel: computeNextCampaignLevel(completedLevels, highestUnlockedLevel),
		highestUnlockedLevel,
		completedLevels,
		bestComboAll: sanitizeNonNegativeInt(obj.bestComboAll, 0),
		levelStats: sanitizeLevelStats(obj.levelStats)
	};
}
/**
* Normalizes v2 settings safely. Automatically strips obsolete legacy `theme`
* properties while preserving sound, haptics, and reduced-motion preferences.
*/
function normalizeSettings(raw, defaultTutorialCompleted = false) {
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
	const obj = raw;
	if (obj.version !== 2) return null;
	return {
		settings: {
			version: 2,
			muted: Boolean(obj.muted),
			hapticsEnabled: typeof obj.hapticsEnabled === "boolean" ? obj.hapticsEnabled : true,
			reducedMotion: Boolean(obj.reducedMotion),
			tutorialCompleted: typeof obj.tutorialCompleted === "boolean" ? obj.tutorialCompleted : defaultTutorialCompleted
		},
		hadLegacyThemeField: "theme" in obj
	};
}
/**
* Safe, idempotent migration from legacy snakemaze_*_v1 and earlier v2 schemas.
* Preserves previously unlocked access without unlocking additional future sections.
*/
function migrateLegacyStorage(legacy, existingProgressionV2, existingSettingsV2) {
	const validProg = normalizeProgression(existingProgressionV2);
	let progression;
	let migratedProgression = false;
	if (validProg) progression = validProg;
	else {
		let parsedCompleted = [];
		if (legacy.completedRaw) try {
			parsedCompleted = sanitizeCompletedLevels(JSON.parse(legacy.completedRaw));
		} catch {
			parsedCompleted = [];
		}
		const legacyLevel = clampCampaignLevel(sanitizePositiveInt(legacy.savedLevelRaw, 1));
		const contiguousFrontier = computeContiguousUnlockedLevel(parsedCompleted);
		const highestUnlockedLevel = clampCampaignLevel(Math.max(1, legacyLevel, contiguousFrontier));
		const currentCampaignLevel = computeNextCampaignLevel(parsedCompleted, highestUnlockedLevel);
		const bestComboAll = sanitizeNonNegativeInt(legacy.bestComboRaw, 0);
		const levelStats = {};
		for (const lv of parsedCompleted) levelStats[lv] = {
			bestTimeSec: null,
			bestCombo: 0,
			completions: 1,
			bestHearts: 0
		};
		progression = {
			version: 2,
			currentCampaignLevel,
			highestUnlockedLevel,
			completedLevels: parsedCompleted,
			bestComboAll,
			levelStats
		};
		migratedProgression = true;
	}
	const hasExistingPlayerProgress = progression.completedLevels.length > 0 || progression.highestUnlockedLevel > 1 || progression.bestComboAll > 0;
	const normalized = normalizeSettings(existingSettingsV2, hasExistingPlayerProgress);
	let settings;
	let migratedSettings = false;
	if (normalized) {
		settings = normalized.settings;
		migratedSettings = normalized.hadLegacyThemeField;
	} else {
		settings = {
			version: 2,
			muted: legacy.mutedRaw === "1",
			hapticsEnabled: true,
			reducedMotion: false,
			tutorialCompleted: hasExistingPlayerProgress
		};
		migratedSettings = true;
	}
	return {
		progression,
		settings,
		migratedProgression,
		migratedSettings
	};
}
function getLevelState(level, progression) {
	if (progression.completedLevels.includes(level)) return "completed";
	if (!isSectionAccessible(getSectionForLevel(level), progression)) return "locked";
	if (level > progression.highestUnlockedLevel) return "locked";
	if (level === progression.currentCampaignLevel) return "current";
	return "unlocked";
}
function isCampaignComplete(progression) {
	return progression.completedLevels.length >= 100;
}
function getCampaignProgress(progression) {
	const completed = progression.completedLevels.length;
	return {
		completed,
		total: 100,
		percent: Math.round(completed / 100 * 100)
	};
}
function getChapterProgress(chapterId, progression) {
	const safeId = Math.max(1, Math.min(CHAPTERS.length, Math.floor(chapterId)));
	const chapter = CHAPTERS[safeId - 1];
	const done = progression.completedLevels.filter((lv) => lv >= chapter.startLevel && lv <= chapter.endLevel).length;
	const total = chapter.endLevel - chapter.startLevel + 1;
	return {
		completed: done,
		total,
		percent: Math.round(done / total * 100)
	};
}
function completeCampaignLevel(prev, level, elapsedSec, levelBestCombo, remainingHearts = 0) {
	const safeLevel = clampCampaignLevel(level);
	const safeElapsed = Math.max(0, Number.isFinite(elapsedSec) ? elapsedSec : 0);
	const safeCombo = Math.max(0, Math.floor(levelBestCombo));
	const safeHearts = Math.max(0, Math.min(3, Math.floor(remainingHearts)));
	const completedSet = new Set(prev.completedLevels);
	completedSet.add(safeLevel);
	const completedLevels = Array.from(completedSet).sort((a, b) => a - b);
	const sec = getSectionForLevel(safeLevel);
	const { endLevel: secEnd } = getSectionRange(sec);
	let nextUnlockCandidate = Math.min(secEnd, safeLevel + 1);
	if (sec < TOTAL_SECTIONS && isSectionStrictlyUnlocked(sec + 1, completedLevels)) {
		const nextSecStart = getSectionRange(sec + 1).startLevel;
		nextUnlockCandidate = Math.max(nextUnlockCandidate, nextSecStart);
	}
	const contiguousFrontier = computeContiguousUnlockedLevel(completedLevels);
	const highestUnlockedLevel = clampCampaignLevel(Math.max(prev.highestUnlockedLevel, nextUnlockCandidate, contiguousFrontier));
	const currentCampaignLevel = computeNextCampaignLevel(completedLevels, highestUnlockedLevel);
	const prevStat = prev.levelStats[safeLevel];
	const nextBestTime = prevStat?.bestTimeSec === null || prevStat?.bestTimeSec === void 0 ? safeElapsed : Math.min(prevStat.bestTimeSec, safeElapsed);
	const levelStats = {
		...prev.levelStats,
		[safeLevel]: {
			bestTimeSec: nextBestTime,
			bestCombo: Math.max(prevStat?.bestCombo ?? 0, safeCombo),
			completions: (prevStat?.completions ?? 0) + 1,
			bestHearts: Math.max(prevStat?.bestHearts ?? 0, safeHearts)
		}
	};
	return {
		version: 2,
		currentCampaignLevel,
		highestUnlockedLevel,
		completedLevels,
		bestComboAll: Math.max(prev.bestComboAll, safeCombo),
		levelStats
	};
}
export { sanitizeNonNegativeInt as _, createDefaultProgression as a, getCampaignProgress as c, getSectionForLevel as d, getSectionRange as f, migrateLegacyStorage as g, isSectionComplete as h, completeCampaignLevel as i, getChapterProgress as l, isSectionAccessible as m, clampCampaignLevel as n, createDefaultSettings as o, isCampaignComplete as p, clampSectionId as r, detectSectionUnlock as s, TOTAL_SECTIONS as t, getLevelState as u };
