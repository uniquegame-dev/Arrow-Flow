import { l as hashStringSeed, o as generateRuntimePuzzle, t as DAILY_SHAPE_IDS } from "./runtimeGenerator-CRgGxBcr.js";
import { c as SHAPE_BLUEPRINTS } from "./shapes-eGlvJrOP.js";
// src/game/daily.ts
var DAILY_NAMESPACE = "arrowflow_daily";
/**
* Formats a Date object as a strict UTC calendar date key (`YYYY-MM-DD`).
*/
function getUtcDateKey(date = /* @__PURE__ */ new Date()) {
	return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
}
function isValidUtcDateKey(dateKey) {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) return false;
	const [yStr, mStr, dStr] = dateKey.split("-");
	const y = Number.parseInt(yStr, 10);
	const m = Number.parseInt(mStr, 10);
	const d = Number.parseInt(dStr, 10);
	const parsed = new Date(Date.UTC(y, m - 1, d));
	return parsed.getUTCFullYear() === y && parsed.getUTCMonth() === m - 1 && parsed.getUTCDate() === d;
}
/**
* Computes the next UTC midnight reset timestamp and formats it cleanly
* in the player's local time zone.
*/
function getNextUtcResetDate(now = /* @__PURE__ */ new Date()) {
	return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1, 0, 0, 0, 0));
}
function getLocalResetTimeDisplay(now = /* @__PURE__ */ new Date()) {
	const nextUtc = getNextUtcResetDate(now);
	try {
		return nextUtc.toLocaleTimeString([], {
			hour: "numeric",
			minute: "2-digit"
		});
	} catch {
		return "00:00 UTC";
	}
}
function formatUtcDateLabel(dateKey) {
	if (!isValidUtcDateKey(dateKey)) return dateKey;
	const [yStr, mStr, dStr] = dateKey.split("-");
	const dt = new Date(Date.UTC(Number.parseInt(yStr, 10), Number.parseInt(mStr, 10) - 1, Number.parseInt(dStr, 10)));
	try {
		return dt.toLocaleDateString("en-US", {
			month: "short",
			day: "numeric",
			year: "numeric",
			timeZone: "UTC"
		});
	} catch {
		return dateKey;
	}
}
/**
* Deterministic daily puzzle specification for a given UTC date key and generator version.
*/
function getDailyPuzzleSpec(dateKey, version = 1) {
	const seedInput = `${DAILY_NAMESPACE}:v${version}:${dateKey}`;
	const seed = hashStringSeed(seedInput);
	const tierHash = hashStringSeed(`${seedInput}:tier`);
	const shapeIdx = (seed >>> 0) % DAILY_SHAPE_IDS.length;
	const shapeId = DAILY_SHAPE_IDS[shapeIdx];
	const difficulty = (tierHash & 1) === 0 ? "Medium" : "Hard";
	return {
		dateKey,
		version,
		seed,
		shapeId,
		shapeName: SHAPE_BLUEPRINTS[shapeId].name,
		difficulty
	};
}
function generateDailyPuzzle(dateKey, options) {
	const version = options?.version ?? 1;
	const spec = getDailyPuzzleSpec(dateKey, version);
	return generateRuntimePuzzle({
		mode: "daily",
		seed: spec.seed,
		shapeChoice: spec.shapeId,
		difficulty: spec.difficulty,
		dailyDateKey: spec.dateKey,
		dailyGeneratorVersion: version,
		forceFallback: options?.forceFallback
	});
}
var MS_PER_UTC_DAY = 864e5;
/**
* Converts a validated `YYYY-MM-DD` UTC key into integer epoch days
* (unaffected by local DST, leap years, or browser timezone offsets).
*/
function utcDateKeyToEpochDays(dateKey) {
	if (!isValidUtcDateKey(dateKey)) return null;
	const [yStr, mStr, dStr] = dateKey.split("-");
	const utcMs = Date.UTC(Number.parseInt(yStr, 10), Number.parseInt(mStr, 10) - 1, Number.parseInt(dStr, 10));
	return Math.floor(utcMs / MS_PER_UTC_DAY);
}
function addUtcDays(dateKey, deltaDays) {
	const epochDays = utcDateKeyToEpochDays(dateKey);
	if (epochDays === null) return dateKey;
	return getUtcDateKey(/* @__PURE__ */ new Date((epochDays + deltaDays) * MS_PER_UTC_DAY));
}
/**
* Computes Daily Puzzle streaks strictly on UTC calendar days (`YYYY-MM-DD`):
* - Deduplicates repeated solves on the same date.
* - Handles out-of-order date lists cleanly.
* - Current streak counts consecutive UTC days ending today, OR ending yesterday
*   (so today's unsolved puzzle keeps yesterday's live streak intact until missed).
* - Never awards streak freezes or artificially preserves missed days.
*/
function computeDailyStreaks(completedDateKeys, todayUtcKey = getUtcDateKey()) {
	const dayToKey = /* @__PURE__ */ new Map();
	for (const raw of completedDateKeys) {
		const epochDay = utcDateKeyToEpochDays(raw);
		if (epochDay !== null) dayToKey.set(epochDay, raw);
	}
	const sortedDays = Array.from(dayToKey.keys()).sort((a, b) => a - b);
	const uniqueCompletedDates = sortedDays.map((d) => dayToKey.get(d));
	const lastCompletedDate = uniqueCompletedDates.length > 0 ? uniqueCompletedDates[uniqueCompletedDates.length - 1] : null;
	if (sortedDays.length === 0) return {
		currentStreak: 0,
		longestStreak: 0,
		lastCompletedDate: null,
		uniqueCompletedDates: [],
		todayCompleted: false
	};
	let longestStreak = 1;
	let run = 1;
	for (let i = 1; i < sortedDays.length; i++) if (sortedDays[i] === sortedDays[i - 1] + 1) {
		run += 1;
		if (run > longestStreak) longestStreak = run;
	} else run = 1;
	const todayEpoch = utcDateKeyToEpochDays(todayUtcKey);
	const daySet = new Set(sortedDays);
	const todayCompleted = todayEpoch !== null && daySet.has(todayEpoch);
	let currentStreak = 0;
	if (todayEpoch !== null) {
		const anchor = todayCompleted ? todayEpoch : daySet.has(todayEpoch - 1) ? todayEpoch - 1 : null;
		if (anchor !== null) {
			let cursor = anchor;
			while (daySet.has(cursor)) {
				currentStreak += 1;
				cursor -= 1;
			}
		}
	}
	return {
		currentStreak,
		longestStreak: Math.max(longestStreak, currentStreak),
		lastCompletedDate,
		uniqueCompletedDates,
		todayCompleted
	};
}
var UTC_WEEKDAYS = [
	"Sun",
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat"
];
/**
* Builds the trailing 7-day UTC strip ending at `todayUtcKey` (last 6 days + Today)
* with explicit per-day status (`completed` | `missed` | `today` | `future`).
*/
function buildSevenDayStreakStrip(completedDateKeys, todayUtcKey = getUtcDateKey()) {
	const safeToday = isValidUtcDateKey(todayUtcKey) ? todayUtcKey : getUtcDateKey();
	const completedSet = new Set(completedDateKeys.filter(isValidUtcDateKey));
	const todayEpoch = utcDateKeyToEpochDays(safeToday) ?? 0;
	const entries = [];
	for (let offset = -6; offset <= 0; offset++) {
		const dateKey = addUtcDays(safeToday, offset);
		const epoch = utcDateKeyToEpochDays(dateKey) ?? todayEpoch;
		const dt = /* @__PURE__ */ new Date(epoch * MS_PER_UTC_DAY);
		const completed = completedSet.has(dateKey);
		const status = completed ? "completed" : offset === 0 ? "today" : offset > 0 ? "future" : "missed";
		entries.push({
			dateKey,
			weekdayShort: UTC_WEEKDAYS[dt.getUTCDay()] ?? "UTC",
			dayOfMonth: dt.getUTCDate(),
			status,
			completed
		});
	}
	return entries;
}
export { getDailyPuzzleSpec as a, isValidUtcDateKey as c, generateDailyPuzzle as i, computeDailyStreaks as n, getLocalResetTimeDisplay as o, formatUtcDateLabel as r, getUtcDateKey as s, buildSevenDayStreakStrip as t };
