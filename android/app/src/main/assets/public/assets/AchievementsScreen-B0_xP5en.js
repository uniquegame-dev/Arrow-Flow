import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-P5EPoZ_V.js";
import { t as CircleCheck } from "./circle-check-DaR_Sn5x.js";
import { D as ChevronLeft, a as triggerHapticPreset, c as ACHIEVEMENT_CATEGORIES, i as soundEngine, m as AchievementGlyph, u as getAchievementDisplayList } from "./index-DGXCBzPo.js";
import { t as Lock } from "./lock-CB3hrpe3.js";
// src/components/AchievementsScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function formatUnlockDate(iso) {
	if (!iso) return "Unlocked";
	const dt = new Date(iso);
	if (Number.isNaN(dt.getTime())) return "Unlocked";
	try {
		return dt.toLocaleDateString("en-US", {
			month: "short",
			day: "numeric",
			year: "numeric"
		});
	} catch {
		return "Unlocked";
	}
}
function AchievementsScreen({ achievements, progression, modeStats, dailyState, records, todayUtcKey, hapticsEnabled, onBack }) {
	const [filter, setFilter] = import_react.useState("all");
	const items = import_react.useMemo(() => getAchievementDisplayList(achievements, {
		progression,
		modeStats,
		dailyState,
		records,
		todayUtcKey
	}), [
		achievements,
		dailyState,
		modeStats,
		progression,
		records,
		todayUtcKey
	]);
	const unlockedCount = items.filter((i) => i.unlocked).length;
	const percent = Math.round(unlockedCount / 30 * 100);
	const filteredItems = items.filter((item) => {
		if (filter === "unlocked") return item.unlocked;
		if (filter === "locked") return !item.unlocked;
		return true;
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "relative flex h-dvh w-full flex-col overflow-hidden bg-gradient-to-b from-[#FFFDF7] via-[#F8FAFC] to-[#F1F5F9]",
		"data-testid": "achievements-screen",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
				className: "flex shrink-0 items-center justify-between border-b border-[#E5E9F2] bg-white/95 pb-3 sm:px-6",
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
						"data-testid": "achievements-back-button",
						className: "flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#E5E9F2] bg-[#F7F9FC] px-3 text-xs font-bold text-[#3B4457] transition-colors hover:bg-[#ECEFF6] hover:text-[#141824]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Back" })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
						className: "text-base font-black tracking-tight text-[#141418]",
						children: "Achievements"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "min-w-[68px] text-right text-sm font-black text-[#D97706] tabular-nums",
						"data-testid": "achievements-header-count",
						children: [
							unlockedCount,
							"/",
							30
						]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "shrink-0 border-b border-[#EEF1F7] bg-white px-4 py-3 sm:px-6",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mx-auto flex w-full max-w-2xl flex-col gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "h-2.5 flex-1 overflow-hidden rounded-full bg-[#EEF2F9]",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "h-full rounded-full bg-[#F59E0B] transition-all",
								style: { width: `${percent}%` }
							})
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "text-xs font-extrabold text-[#5B6272] tabular-nums",
							children: [percent, "%"]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "grid grid-cols-3 gap-1.5 rounded-xl bg-[#F3F6FA] p-1",
						role: "tablist",
						"aria-label": "Filter achievements",
						children: [
							{
								id: "all",
								label: `All (30)`
							},
							{
								id: "unlocked",
								label: `Unlocked (${unlockedCount})`
							},
							{
								id: "locked",
								label: `Locked (${30 - unlockedCount})`
							}
						].map((tab) => {
							const active = filter === tab.id;
							return /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								role: "tab",
								"aria-selected": active,
								"data-testid": `achievements-filter-${tab.id}`,
								onClick: () => {
									soundEngine.unlockFromGesture();
									soundEngine.playButtonPress();
									setFilter(tab.id);
								},
								className: `min-h-[36px] cursor-pointer whitespace-nowrap rounded-lg px-2 text-xs font-extrabold transition-colors ${active ? "bg-white text-[#141418] shadow-xs" : "text-[#5B6272] hover:text-[#141418]"}`,
								children: tab.label
							}, tab.id);
						})
					})]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("main", {
				className: "cw-scroll min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6",
				style: { paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))" },
				children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mx-auto flex w-full max-w-2xl flex-col gap-6",
					children: filteredItems.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "rounded-2xl border border-[#E5E9F2] bg-white px-6 py-10 text-center",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm font-bold text-[#5B6272]",
							children: filter === "unlocked" ? "No achievements unlocked yet. Complete puzzles to earn your first!" : "Every achievement unlocked — ArrowFlow Legend!"
						})
					}) : ACHIEVEMENT_CATEGORIES.map((category) => {
						const catItems = filteredItems.filter((i) => i.definition.category === category.id);
						if (catItems.length === 0) return null;
						const catAll = items.filter((i) => i.definition.category === category.id);
						const catDone = catAll.filter((i) => i.unlocked).length;
						return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
							"aria-label": category.label,
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "mb-2.5 flex items-baseline justify-between px-1",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									className: "text-sm font-black tracking-tight text-[#141418]",
									children: category.label
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "text-xs font-bold text-[#7A8294] tabular-nums",
									children: [
										catDone,
										" / ",
										catAll.length
									]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "grid grid-cols-1 gap-2.5 sm:grid-cols-2",
								children: catItems.map((entry) => {
									const pct = Math.round(entry.progress / entry.target * 100);
									return /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
										"data-testid": `achievement-card-${entry.definition.id}`,
										"data-unlocked": entry.unlocked ? "1" : "0",
										className: `flex items-start gap-3 rounded-2xl border p-3.5 transition-colors ${entry.unlocked ? "border-[#FDE68A] bg-white shadow-[0_6px_16px_rgba(217,119,6,0.06)]" : "border-[#E5E9F2] bg-white/80"}`,
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: `flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${entry.unlocked ? "bg-[#FFFBEB] text-[#D97706]" : "bg-[#F1F5F9] text-[#94A3B8]"}`,
											children: /* @__PURE__ */ import_jsx_runtime.jsx(AchievementGlyph, {
												icon: entry.definition.icon,
												className: "h-5 w-5"
											})
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "min-w-0 flex-1",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "flex items-start justify-between gap-2",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
														className: `text-sm leading-snug font-black ${entry.unlocked ? "text-[#141418]" : "text-[#475569]"}`,
														children: entry.definition.name
													}), entry.unlocked ? /* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, {
														className: "h-4 w-4 shrink-0 text-[#10B981]",
														"aria-label": "Unlocked"
													}) : /* @__PURE__ */ import_jsx_runtime.jsx(Lock, {
														className: "h-3.5 w-3.5 shrink-0 text-[#94A3B8]",
														"aria-label": "Locked"
													})]
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("p", {
													className: "mt-0.5 text-xs leading-snug font-medium text-[#5B6272]",
													children: entry.definition.description
												}),
												entry.unlocked ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
													className: "mt-2 text-[11px] font-bold text-[#059669]",
													children: formatUnlockDate(entry.unlockedAt)
												}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "mt-2 flex items-center gap-2",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
														className: "h-1.5 flex-1 overflow-hidden rounded-full bg-[#E2E8F0]",
														children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
															className: "h-full rounded-full bg-[#94A3B8]",
															style: { width: `${pct}%` }
														})
													}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
														className: "text-[10px] font-extrabold text-[#64748B] tabular-nums",
														children: [
															entry.progress,
															"/",
															entry.target
														]
													})]
												})
											]
										})]
									}, entry.definition.id);
								})
							})]
						}, category.id);
					})
				})
			})
		]
	});
}
export { AchievementsScreen };
