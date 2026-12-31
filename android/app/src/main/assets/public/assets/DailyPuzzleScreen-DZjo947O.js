import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-P5EPoZ_V.js";
import { D as ChevronLeft, O as Check, a as triggerHapticPreset, b as RotateCcw, i as soundEngine, k as Calendar, w as Flame, x as Play } from "./index-DGXCBzPo.js";
import { t as CircleCheck } from "./circle-check-DaR_Sn5x.js";
import { m as createLucideIcon } from "./shapes-eGlvJrOP.js";
import { a as getDailyPuzzleSpec, n as computeDailyStreaks, o as getLocalResetTimeDisplay, r as formatUtcDateLabel, s as getUtcDateKey, t as buildSevenDayStreakStrip } from "./daily-Bmwzo5Eu.js";
import { t as ShapeThumbnail } from "./ShapeThumbnail-B6TpTYUh.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Clock = createLucideIcon("clock", [["path", {
	d: "M12 6v6l4 2",
	key: "mmk7yg"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]);
// src/components/DailyPuzzleScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function formatSeconds(seconds) {
	if (seconds === null || !Number.isFinite(seconds)) return "—";
	const safe = Math.max(0, Math.floor(seconds));
	const m = Math.floor(safe / 60);
	const s = safe % 60;
	return m > 0 ? `${m}:${String(s).padStart(2, "0")}` : `${s}s`;
}
function DailyPuzzleScreen({ dateKey, dailyState, completedDates, hapticsEnabled, onBack, onPlayDaily }) {
	const [resetDisplay, setResetDisplay] = import_react.useState(() => getLocalResetTimeDisplay());
	import_react.useEffect(() => {
		setResetDisplay(getLocalResetTimeDisplay());
		const id = window.setInterval(() => {
			setResetDisplay(getLocalResetTimeDisplay());
		}, 6e4);
		return () => window.clearInterval(id);
	}, [dateKey]);
	const effectiveKey = dateKey || getUtcDateKey();
	const spec = getDailyPuzzleSpec(effectiveKey);
	const record = dailyState.records[effectiveKey];
	const isCompleted = Boolean(record?.completed);
	const dateLabel = formatUtcDateLabel(effectiveKey);
	const streak = computeDailyStreaks(completedDates, effectiveKey);
	const sevenDayStrip = buildSevenDayStreakStrip(completedDates, effectiveKey);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "relative flex h-dvh w-full flex-col overflow-hidden bg-gradient-to-b from-[#FFF7ED] via-[#FFFDF9] to-[#F8FAFC]",
		"data-testid": "daily-puzzle-screen",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
			className: "flex shrink-0 items-center justify-between border-b border-[#F3E6D8] bg-white/90 pb-3 sm:px-6",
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
					"data-testid": "daily-back-button",
					className: "flex h-10 items-center gap-1.5 rounded-xl border border-[#E5E9F2] bg-[#F7F9FC] px-3 text-xs font-bold text-[#3B4457] transition-colors hover:bg-[#ECEFF6] hover:text-[#141824] cursor-pointer",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Back" })]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Calendar, { className: "h-4 w-4 text-[#EA580C]" }), /* @__PURE__ */ import_jsx_runtime.jsx("h1", {
						className: "text-base font-black tracking-tight text-[#141824]",
						children: "Daily Puzzle"
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "w-[72px]",
					"aria-hidden": "true"
				})
			]
		}), /* @__PURE__ */ import_jsx_runtime.jsx("main", {
			className: "cw-scroll flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto px-5 py-4",
			style: { paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" },
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "w-full max-w-[392px] rounded-[28px] border border-[#F1E2D1] bg-white p-5 text-center shadow-[0_18px_46px_rgba(234,88,12,0.09)] sm:p-6",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center justify-between border-b border-[#F4ECE3] pb-3 text-left",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-extrabold tracking-wide text-[#EA580C] uppercase",
							"data-testid": "daily-date-label",
							children: dateLabel
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-[11px] font-semibold text-[#7A8294] tabular-nums",
							children: ["UTC · ", effectiveKey]
						})] }), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: `flex items-center gap-1.5 text-xs font-extrabold ${isCompleted ? "text-[#059669]" : "text-[#5B6272]"}`,
							"data-testid": "daily-completion-status",
							children: isCompleted ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "h-4 w-4 text-[#10B981]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Solved" })] }) : /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Unsolved" })
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "my-4 flex flex-col items-center",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex h-24 w-24 items-center justify-center rounded-3xl border border-[#F5E7D9] bg-[#FFF9F3] sm:h-28 sm:w-28",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(ShapeThumbnail, {
									shapeId: spec.shapeId,
									color: "#EA580C",
									sizeClassName: "h-18 w-18 sm:h-20 sm:w-20",
									active: true
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "mt-3 text-xl font-black tracking-tight text-[#141824]",
								"data-testid": "daily-shape-name",
								children: spec.shapeName
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "mt-0.5 text-xs font-bold text-[#EA580C]",
								"data-testid": "daily-difficulty-label",
								children: [spec.difficulty, " Difficulty"]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mb-4 border-t border-[#EEF1F7] pt-3.5",
						"data-testid": "daily-streak-section",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mb-3 flex items-center justify-between px-1",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-1.5 text-left",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Flame, { className: `h-4 w-4 ${streak.currentStreak > 0 ? "text-[#EA580C]" : "text-[#94A3B8]"}` }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "text-xs font-extrabold text-[#141418] tabular-nums",
									"data-testid": "daily-current-streak",
									children: [
										streak.currentStreak,
										" day",
										streak.currentStreak === 1 ? "" : "s",
										" streak"
									]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "text-[11px] font-bold text-[#7A8294] tabular-nums",
								"data-testid": "daily-longest-streak",
								children: [
									"Best ",
									streak.longestStreak,
									"d · ",
									dailyState.totalCompletedDays,
									" solved"
								]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-7 gap-1.5",
							"aria-label": "Past 7 UTC days completion status",
							"data-testid": "daily-seven-day-strip",
							children: sevenDayStrip.map((entry) => {
								const isToday = entry.dateKey === effectiveKey;
								return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									"data-testid": `daily-strip-${entry.status}`,
									className: `flex flex-col items-center justify-center rounded-xl border py-1.5 ${entry.completed ? "border-[#FDBA74] bg-[#FFF7ED] text-[#C2410C]" : isToday ? "border-[#EA580C] bg-white text-[#141418]" : "border-[#EEF1F7] bg-[#F8FAFC] text-[#94A3B8]"}`,
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-[9px] font-bold uppercase",
										children: isToday ? "Today" : entry.weekdayShort
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "mt-0.5 flex h-5 w-5 items-center justify-center text-[11px] font-black tabular-nums",
										children: entry.completed ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "h-3.5 w-3.5 stroke-[2.8] text-[#EA580C]" }) : entry.dayOfMonth
									})]
								}, entry.dateKey);
							})
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mb-4 grid grid-cols-2 divide-x divide-[#EEF1F7] border-y border-[#EEF1F7] py-2.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "px-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-center gap-1 text-[10px] font-bold tracking-wider text-[#7A8294] uppercase",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Clock, { className: "h-3 w-3" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Today's Best" })]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "mt-0.5 text-base font-black text-[#141418] tabular-nums",
								"data-testid": "daily-best-time",
								children: formatSeconds(record?.bestTimeSec ?? null)
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "px-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-center gap-1 text-[10px] font-bold tracking-wider text-[#7A8294] uppercase",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Flame, { className: "h-3 w-3" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Today's Combo" })]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "mt-0.5 text-base font-black text-[#10B981] tabular-nums",
								children: record && record.bestCombo > 0 ? `${record.bestCombo}×` : "—"
							})]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => {
							soundEngine.unlockFromGesture();
							soundEngine.playButtonPress();
							triggerHapticPreset("button", hapticsEnabled);
							onPlayDaily(effectiveKey);
						},
						"data-testid": "daily-play-button",
						className: "flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#EA580C] px-6 py-3 text-sm font-extrabold text-white shadow-[0_4px_0_#C2410C,0_10px_20px_rgba(234,88,12,0.22)] transition-all hover:bg-[#DC4E08] active:translate-y-[2px]",
						children: isCompleted ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Replay Today's Puzzle" })] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "h-4 w-4 fill-current" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Play Daily Puzzle" })] })
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "mt-3 text-[11px] font-semibold text-[#7A8294]",
						"data-testid": "daily-reset-time",
						children: ["Next puzzle unlocks at ", resetDisplay]
					})
				]
			})
		})]
	});
}
export { DailyPuzzleScreen };
