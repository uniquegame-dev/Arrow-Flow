import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-P5EPoZ_V.js";
import { D as ChevronLeft, a as triggerHapticPreset, d as computeCompletionRate, f as countUniquePuzzlesCompletedAllModes, i as soundEngine, l as collectAllDailyDates } from "./index-DGXCBzPo.js";
import { r as CHAPTERS } from "./shapes-eGlvJrOP.js";
import { n as computeDailyStreaks, r as formatUtcDateLabel } from "./daily-Bmwzo5Eu.js";
import { l as getChapterProgress } from "./progression-jSeQUHZb.js";
import { i as FREEPLAY_SHAPE_IDS } from "./runtimeGenerator-CRgGxBcr.js";
// src/components/StatisticsScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var TABS = [
	{
		id: "overview",
		label: "Overview"
	},
	{
		id: "campaign",
		label: "Campaign"
	},
	{
		id: "zen",
		label: "Zen"
	},
	{
		id: "daily",
		label: "Daily"
	},
	{
		id: "freeplay",
		label: "Free Play"
	},
	{
		id: "records",
		label: "Records"
	}
];
var DIFFICULTIES = [
	"Easy",
	"Medium",
	"Hard",
	"Expert",
	"Master"
];
function formatDuration(totalSeconds) {
	if (totalSeconds === null || !Number.isFinite(totalSeconds)) return "Not yet recorded";
	const safe = Math.max(0, Math.floor(totalSeconds));
	const h = Math.floor(safe / 3600);
	const m = Math.floor(safe % 3600 / 60);
	const s = safe % 60;
	if (h > 0) return `${h}h ${m}m`;
	if (m > 0) return `${m}m ${s}s`;
	return `${s}s`;
}
function formatBestTime(seconds) {
	if (seconds === null || seconds === void 0 || !Number.isFinite(seconds)) return "—";
	const safe = Math.max(0, Math.floor(seconds));
	const m = Math.floor(safe / 60);
	const s = safe % 60;
	return m > 0 ? `${m}:${String(s).padStart(2, "0")}` : `${s}s`;
}
function StatTile({ label, value, accent = "#141418", note, testId }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "rounded-2xl border border-[#DDE6F4] bg-white px-4 py-3.5",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "text-[11px] font-bold tracking-wider text-[#7A8294] uppercase",
				children: label
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "mt-1 text-xl font-black tabular-nums sm:text-2xl",
				style: { color: accent },
				"data-testid": testId,
				children: value
			}),
			note && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "mt-0.5 text-[11px] font-medium text-[#7A8294]",
				children: note
			})
		]
	});
}
function StatisticsScreen({ activeTab, onChangeTab, progression, modeStats, dailyState, records, achievements, todayUtcKey, hapticsEnabled, onBack }) {
	const dailyDates = import_react.useMemo(() => collectAllDailyDates(records, dailyState), [dailyState, records]);
	const streak = import_react.useMemo(() => computeDailyStreaks(dailyDates, todayUtcKey), [dailyDates, todayUtcKey]);
	const totalUnique = countUniquePuzzlesCompletedAllModes(progression, records, modeStats, dailyState);
	const unlockedAchievements = Object.keys(achievements.unlocked).length;
	const bestComboAll = Math.max(progression.bestComboAll, records.crossModeBestCombo);
	const challengeCounters = {
		won: records.attemptsByMode.campaign.won + records.attemptsByMode.daily.won + records.attemptsByMode.freeplay.won,
		failedOrAbandoned: records.attemptsByMode.campaign.failedOrAbandoned + records.attemptsByMode.daily.failedOrAbandoned + records.attemptsByMode.freeplay.failedOrAbandoned
	};
	const overallRate = computeCompletionRate(challengeCounters);
	const campaignRate = computeCompletionRate(records.attemptsByMode.campaign);
	const dailyRate = computeCompletionRate(records.attemptsByMode.daily);
	const freePlayRate = computeCompletionRate(records.attemptsByMode.freeplay);
	const campaignCount = progression.completedLevels.length;
	const zenCount = Math.max(modeStats.zen.puzzlesCompleted, records.zenLegacyBaseline + records.zenSolvedKeys.length);
	const dailyCount = Math.max(dailyState.totalCompletedDays, dailyDates.length);
	const fpCount = Math.max(modeStats.freeplay.puzzlesCompleted, records.freeplayLegacyBaseline + records.freeplaySolvedKeys.length);
	const maxModeCount = Math.max(1, campaignCount, zenCount, dailyCount, fpCount);
	const comparableTimes = import_react.useMemo(() => {
		return Object.values(records.bestTimeByIdentity).sort((a, b) => a.bestTimeSec - b.bestTimeSec);
	}, [records.bestTimeByIdentity]);
	const recentDailyHistory = import_react.useMemo(() => {
		return Object.values(dailyState.records).filter((r) => r.completed).sort((a, b) => b.dateKey.localeCompare(a.dateKey)).slice(0, 14);
	}, [dailyState.records]);
	const campaignByTier = import_react.useMemo(() => {
		const counts = {
			Easy: 0,
			Medium: 0,
			Hard: 0,
			Expert: 0,
			Master: 0
		};
		const totals = {
			Easy: 15,
			Medium: 30,
			Hard: 30,
			Expert: 15,
			Master: 10
		};
		for (const lv of progression.completedLevels) if (lv <= 15) counts.Easy++;
		else if (lv <= 45) counts.Medium++;
		else if (lv <= 75) counts.Hard++;
		else if (lv <= 90) counts.Expert++;
		else counts.Master++;
		return DIFFICULTIES.map((tier) => ({
			tier,
			done: counts[tier],
			total: totals[tier]
		}));
	}, [progression.completedLevels]);
	const fpByTier = import_react.useMemo(() => {
		const source = Object.values(records.freeplayValidatedByDifficulty).some((n) => n > 0) ? records.freeplayValidatedByDifficulty : modeStats.freeplay.completedByDifficulty;
		const maxVal = Math.max(1, ...DIFFICULTIES.map((t) => source[t] ?? 0));
		return DIFFICULTIES.map((tier) => ({
			tier,
			count: source[tier] ?? 0,
			pct: Math.round((source[tier] ?? 0) / maxVal * 100)
		}));
	}, [modeStats.freeplay.completedByDifficulty, records.freeplayValidatedByDifficulty]);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "relative flex h-dvh w-full flex-col overflow-hidden bg-gradient-to-b from-[#EAF2FF] via-[#F7FAFF] to-[#F8FAFC]",
		"data-testid": "statistics-screen",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
				className: "flex shrink-0 items-center justify-between border-b border-[#DDE6F4] bg-white/95 pb-3 sm:px-6",
				style: {
					paddingTop: "max(0.75rem, env(safe-area-inset-top))",
					paddingLeft: "max(1rem, env(safe-area-inset-left))",
					paddingRight: "max(1rem, env(safe-area-inset-right))"
				},
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => {
							soundEngine.unlockFromGesture();
							soundEngine.playButtonPress();
							triggerHapticPreset("button", hapticsEnabled);
							onBack();
						},
						"data-testid": "statistics-back-button",
						className: "flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#E5E9F2] bg-[#F7F9FC] px-3 text-xs font-bold text-[#3B4457] transition-colors hover:bg-[#ECEFF6] hover:text-[#141824]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Back" })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
						className: "text-base font-black tracking-tight text-[#141418]",
						children: "Statistics & Records"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "w-[72px]",
						"aria-hidden": "true"
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("nav", {
				"aria-label": "Statistics sections",
				className: "cw-scroll shrink-0 overflow-x-auto border-b border-[#EEF1F7] bg-white px-4 py-2.5 sm:px-6",
				children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mx-auto flex w-full max-w-2xl items-center gap-1.5",
					children: TABS.map((tab) => {
						const active = activeTab === tab.id;
						return /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							role: "tab",
							"aria-selected": active,
							"data-testid": `stats-tab-${tab.id}`,
							onClick: () => {
								soundEngine.unlockFromGesture();
								soundEngine.playButtonPress();
								onChangeTab(tab.id);
							},
							className: `min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-xl px-3.5 text-xs font-extrabold transition-colors ${active ? "bg-[#2563EB] text-white" : "bg-[#F3F6FA] text-[#5B6272] hover:text-[#141418]"}`,
							children: tab.label
						}, tab.id);
					})
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("main", {
				className: "cw-scroll min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6",
				style: { paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))" },
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mx-auto flex w-full max-w-2xl flex-col gap-4",
					children: [
						activeTab === "overview" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
									label: "Unique Puzzles Solved",
									value: totalUnique,
									accent: "#2563EB",
									testId: "stats-overview-total"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
									label: "Challenge Completion",
									value: overallRate !== null ? `${overallRate}%` : "—",
									accent: "#10B981",
									note: overallRate !== null ? `${challengeCounters.won} won · ${challengeCounters.failedOrAbandoned} ended` : "Tracks finalized attempts"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
									label: "Tracked Playtime",
									value: formatDuration(records.totalActivePlaySeconds),
									note: "Recorded active board time"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
									label: "Achievements",
									value: `${unlockedAchievements}/30`,
									accent: "#D97706"
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
							className: "rounded-2xl border border-[#DDE6F4] bg-white p-4",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "mb-3 text-sm font-black text-[#141418]",
								children: "Clears by Game Mode"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex flex-col gap-3",
								children: [
									{
										label: "Campaign",
										count: campaignCount,
										color: "#2563EB"
									},
									{
										label: "Zen Mode",
										count: zenCount,
										color: "#10B981"
									},
									{
										label: "Daily Puzzle",
										count: dailyCount,
										color: "#EA580C"
									},
									{
										label: "Free Play",
										count: fpCount,
										color: "#7C3AED"
									}
								].map((row) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-col gap-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-baseline justify-between text-xs font-bold",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-[#141418]",
											children: row.label
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-[#5B6272] tabular-nums",
											children: row.count
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "h-2 w-full overflow-hidden rounded-full bg-[#EEF2F9]",
										children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "h-full rounded-full",
											style: {
												width: `${Math.round(row.count / maxModeCount * 100)}%`,
												backgroundColor: row.color
											}
										})
									})]
								}, row.label))
							})]
						})] }),
						activeTab === "campaign" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-2 gap-3",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
										label: "Levels Completed",
										value: `${campaignCount}/100`,
										accent: "#2563EB"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
										label: "Campaign Rate",
										value: campaignRate !== null ? `${campaignRate}%` : "—",
										accent: "#10B981"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
										label: "Best Combo",
										value: progression.bestComboAll > 0 ? `${progression.bestComboAll}×` : "—"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
										label: "Current Target",
										value: `Level ${progression.currentCampaignLevel}`
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
								className: "rounded-2xl border border-[#DDE6F4] bg-white p-4",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									className: "mb-3 text-sm font-black text-[#141418]",
									children: "Chapters (20 Levels Each)"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "flex flex-col gap-2.5",
									children: CHAPTERS.map((ch) => {
										const prog = getChapterProgress(ch.id, progression);
										return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex flex-col gap-1",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex items-baseline justify-between text-xs font-bold",
												children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
													className: "text-[#141418]",
													children: [
														"Section ",
														ch.id,
														" · ",
														ch.name
													]
												}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
													className: "text-[#2563EB] tabular-nums",
													children: [
														prog.completed,
														"/",
														prog.total
													]
												})]
											}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: "h-2 w-full overflow-hidden rounded-full bg-[#EEF2F9]",
												children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
													className: "h-full rounded-full bg-[#2563EB]",
													style: { width: `${prog.percent}%` }
												})
											})]
										}, ch.id);
									})
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
								className: "rounded-2xl border border-[#DDE6F4] bg-white p-4",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									className: "mb-3 text-sm font-black text-[#141418]",
									children: "Difficulty Tier Breakdown"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "flex flex-col gap-2.5",
									children: campaignByTier.map((row) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex flex-col gap-1",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-baseline justify-between text-xs font-bold",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-[#141418]",
												children: row.tier
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "text-[#5B6272] tabular-nums",
												children: [
													row.done,
													"/",
													row.total
												]
											})]
										}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "h-2 w-full overflow-hidden rounded-full bg-[#EEF2F9]",
											children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: "h-full rounded-full bg-[#10B981]",
												style: { width: `${Math.round(row.done / row.total * 100)}%` }
											})
										})]
									}, row.tier))
								})]
							})
						] }),
						activeTab === "zen" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-col gap-3",
							"data-testid": "stats-zen-panel",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-2 gap-3",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
										label: "Puzzles Completed",
										value: zenCount,
										accent: "#10B981"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
										label: "Puzzles Started",
										value: modeStats.zen.puzzlesStarted
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
										label: "Arrows Cleared",
										value: modeStats.zen.totalArrowsCleared,
										accent: "#059669"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
										label: "Hints Used",
										value: records.zenHintsUsed,
										note: "Unlimited calm guidance"
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "rounded-2xl border border-[#D1FAE5] bg-[#ECFDF5] px-4 py-3 text-xs font-semibold text-[#065F46]",
								children: "Zen Mode is pressure-free: no hearts, no timers, and no failure rates are tracked."
							})]
						}),
						activeTab === "daily" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
									label: "Current Streak",
									value: `${streak.currentStreak}d`,
									accent: "#EA580C"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
									label: "Longest Streak",
									value: `${streak.longestStreak}d`,
									accent: "#C2410C"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
									label: "Total Days Solved",
									value: dailyCount
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
									label: "Daily Rate",
									value: dailyRate !== null ? `${dailyRate}%` : "—"
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
							className: "rounded-2xl border border-[#DDE6F4] bg-white p-4",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "mb-3 text-sm font-black text-[#141418]",
								children: "Recent Solved UTC Dates"
							}), recentDailyHistory.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs font-medium text-[#7A8294]",
								children: "No Daily Puzzles completed yet."
							}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "divide-y divide-[#EEF1F7]",
								children: recentDailyHistory.map((item) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between py-2.5 text-xs",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "font-extrabold text-[#141418]",
										children: formatUtcDateLabel(item.dateKey)
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "text-[11px] font-medium text-[#7A8294]",
										children: [
											item.shapeId,
											" · ",
											item.difficulty
										]
									})] }), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "text-right font-black text-[#EA580C] tabular-nums",
										children: formatBestTime(item.bestTimeSec)
									})]
								}, item.dateKey))
							})]
						})] }),
						activeTab === "freeplay" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
									label: "Puzzles Completed",
									value: fpCount,
									accent: "#7C3AED"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
									label: "Free Play Rate",
									value: freePlayRate !== null ? `${freePlayRate}%` : "—"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
									label: "Shapes Explored",
									value: `${records.freeplayShapesCompleted.length}/${FREEPLAY_SHAPE_IDS.length}`,
									accent: "#6D28D9"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
									label: "Master Cleared",
									value: records.freeplayValidatedMasterEarned ? "Yes" : "Not yet",
									note: "Validated Master tier"
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
							className: "rounded-2xl border border-[#DDE6F4] bg-white p-4",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "mb-3 text-sm font-black text-[#141418]",
								children: "Completions by Verified Difficulty"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex flex-col gap-2.5",
								children: fpByTier.map((row) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-col gap-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-baseline justify-between text-xs font-bold",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-[#141418]",
											children: row.tier
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-[#7C3AED] tabular-nums",
											children: row.count
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "h-2 w-full overflow-hidden rounded-full bg-[#EEF2F9]",
										children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "h-full rounded-full bg-[#7C3AED]",
											style: { width: `${row.pct}%` }
										})
									})]
								}, row.tier))
							})]
						})] }),
						activeTab === "records" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-col gap-4",
							"data-testid": "stats-records-panel",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-2 gap-3",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
										label: "Best Combo",
										value: bestComboAll > 0 ? `${bestComboAll}×` : "—",
										accent: "#10B981"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
										label: "Longest Daily Streak",
										value: `${streak.longestStreak}d`,
										accent: "#EA580C"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
										label: "3-Heart Clean Sweeps",
										value: records.perfectClearKeys.length,
										accent: "#2563EB",
										note: "Unique puzzles with 0 hearts lost"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(StatTile, {
										label: "Hint-Free Solves",
										value: records.hintFreeKeys.length,
										note: "Finite-hint modes without hints"
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
								className: "rounded-2xl border border-[#DDE6F4] bg-white p-4",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
										className: "mb-1 text-sm font-black text-[#141418]",
										children: "Fastest Comparable Clear Times"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "mb-3 text-[11px] font-medium text-[#7A8294]",
										children: "Grouped by matching Campaign level, Daily date, or Free Play layout"
									}),
									comparableTimes.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs font-medium text-[#7A8294]",
										children: "Complete timed puzzles in Campaign, Daily, or Free Play to set personal records."
									}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "divide-y divide-[#EEF1F7]",
										children: comparableTimes.slice(0, 20).map((entry) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-center justify-between gap-3 py-2.5 text-xs",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "truncate font-bold text-[#141418]",
												children: entry.label
											}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "shrink-0 font-black text-[#2563EB] tabular-nums",
												children: formatBestTime(entry.bestTimeSec)
											})]
										}, entry.key))
									})
								]
							})]
						})
					]
				})
			})
		]
	});
}
export { StatisticsScreen };
