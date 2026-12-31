import { m as createLucideIcon } from "./shapes-eGlvJrOP.js";
import { A as Award, C as LayoutGrid, S as Leaf, T as Crown, _ as Trophy, b as RotateCcw, j as ArrowRight, k as Calendar, p as HeartRow, v as Sparkles } from "./index-DGXCBzPo.js";
import { r as formatUtcDateLabel } from "./daily-Bmwzo5Eu.js";
import { t as require_jsx_runtime } from "./vendor-react-P5EPoZ_V.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var House = createLucideIcon("house", [["path", {
	d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",
	key: "5wwlr5"
}], ["path", {
	d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
	key: "r6nss1"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var SlidersHorizontal = createLucideIcon("sliders-horizontal", [
	["path", {
		d: "M10 5H3",
		key: "1qgfaw"
	}],
	["path", {
		d: "M12 19H3",
		key: "yhmn1j"
	}],
	["path", {
		d: "M14 3v4",
		key: "1sua03"
	}],
	["path", {
		d: "M16 17v4",
		key: "1q0r14"
	}],
	["path", {
		d: "M21 12h-9",
		key: "1o4lsq"
	}],
	["path", {
		d: "M21 19h-5",
		key: "1rlt1p"
	}],
	["path", {
		d: "M21 5h-7",
		key: "1oszz2"
	}],
	["path", {
		d: "M8 10v4",
		key: "tgpxqk"
	}],
	["path", {
		d: "M8 12H3",
		key: "a7s4jb"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var TriangleAlert = createLucideIcon("triangle-alert", [
	["path", {
		d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
		key: "wmoenq"
	}],
	["path", {
		d: "M12 9v4",
		key: "juzpu7"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]);
// src/components/StatusModal.tsx
var import_jsx_runtime = require_jsx_runtime();
function UnlockedAchievementSummary({ names }) {
	if (!names || names.length === 0) return null;
	const label = names.length === 1 ? `Unlocked: ${names[0]}` : `Unlocked ${names.length} achievements · ${names[0]}`;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "af-banner-pop mt-2.5 inline-flex items-center gap-1.5 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-3 py-1 text-xs font-extrabold text-[#B45309]",
		"data-testid": "modal-achievement-summary",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(Award, { className: "h-3.5 w-3.5 shrink-0 text-[#D97706]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: label })]
	});
}
function formatElapsed(seconds) {
	const safe = Math.max(0, Math.floor(seconds));
	const m = Math.floor(safe / 60);
	const s = safe % 60;
	return m > 0 ? `${m}:${String(s).padStart(2, "0")}` : `${s}s`;
}
function VictoryModal({ level, hearts, maxHearts, elapsedSeconds, bestCombo, isNewBestCombo, unlockedSection = null, campaignMilestone = null, unlockedAchievementNames, onNext, onReplay, onOpenLevels }) {
	const unlockRangeStart = unlockedSection ? (unlockedSection - 1) * 20 + 1 : null;
	const unlockRangeEnd = unlockedSection ? Math.min(100, unlockedSection * 20) : null;
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-[#141418]/26 p-4 backdrop-blur-[2px]",
		style: {
			paddingTop: "max(1rem, env(safe-area-inset-top))",
			paddingBottom: "max(1rem, env(safe-area-inset-bottom))"
		},
		role: "dialog",
		"aria-modal": "true",
		"aria-label": `Level ${level} Complete`,
		"data-testid": "victory-modal",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "cw-modal-in w-full max-w-[360px] rounded-[28px] border border-[#E5E9F2] bg-white p-6 text-center shadow-[0_20px_52px_rgba(20,20,24,0.16)] sm:p-7",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "relative mx-auto mb-4 flex h-16 w-16 items-center justify-center",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						"aria-hidden": "true",
						className: "absolute inset-0 rounded-full bg-[#10B981]/12"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "cw-trophy-pop relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10B981] text-white shadow-[0_8px_22px_rgba(16,185,129,0.28)]",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Trophy, { className: "h-7 w-7 stroke-[2.2]" })
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mb-1 text-[11px] font-bold tracking-[0.08em] text-[#2563EB] uppercase",
					children: "ArrowFlow"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "text-[26px] leading-tight font-black tracking-tight text-[#141418]",
					children: campaignMilestone ? `${campaignMilestone} Levels Milestone!` : unlockedSection ? "Section Unlocked!" : "Level Complete!"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: "mt-1 text-sm font-bold text-[#10B981]",
					children: ["Level ", level]
				}),
				campaignMilestone && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "af-banner-pop mt-2.5 inline-flex items-center gap-1.5 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-1 text-xs font-extrabold text-[#047857] tabular-nums",
					"data-testid": "campaign-milestone-banner",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
						campaignMilestone,
						" / ",
						100,
						" Campaign Levels Cleared"
					] })
				}),
				unlockedSection && unlockRangeStart !== null && unlockRangeEnd !== null && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "af-banner-pop mt-2.5 inline-flex items-center gap-1.5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1 text-xs font-extrabold text-[#1D4ED8] tabular-nums",
					"data-testid": "section-unlocked-banner",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
						"Levels ",
						unlockRangeStart,
						"–",
						unlockRangeEnd,
						" Unlocked"
					] })
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(UnlockedAchievementSummary, { names: unlockedAchievementNames }),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "my-5 flex flex-col items-center gap-3.5 border-y border-[#EEF1F7] py-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(HeartRow, {
						hearts,
						maxHearts,
						justLostIndex: null
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid w-full grid-cols-2 divide-x divide-[#EEF1F7]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "px-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-[11px] font-bold tracking-wider text-[#7A8294] uppercase",
								children: "Time"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "mt-0.5 text-xl font-black text-[#141418] tabular-nums",
								children: formatElapsed(elapsedSeconds)
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "px-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex items-center justify-center gap-1.5 text-[11px] font-bold tracking-wider text-[#7A8294] uppercase",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Best Combo" })
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "mt-0.5 flex items-center justify-center gap-1.5 text-xl font-black text-[#10B981] tabular-nums",
								"data-testid": "victory-best-combo",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [bestCombo, "×"] }), isNewBestCombo && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[9px] font-extrabold tracking-wide text-[#059669] uppercase",
									"data-testid": "victory-new-best",
									children: "New Best!"
								})]
							})]
						})]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col gap-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						"data-start": "true",
						"data-testid": "next-level-button",
						onClick: onNext,
						className: "flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#10B981] py-3 text-sm font-extrabold text-white shadow-[0_6px_18px_rgba(16,185,129,0.28)] transition-all hover:bg-[#059669] active:scale-[0.98]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: unlockedSection ? `Play Level ${unlockRangeStart}` : "Next Level" }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "h-4 w-4 stroke-[2.5]" })]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: onReplay,
							"data-testid": "victory-replay-button",
							className: "flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] py-2.5 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "h-3.5 w-3.5 text-[#5B6272]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Replay" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: onOpenLevels,
							"data-testid": "victory-levels-button",
							className: "flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] py-2.5 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(LayoutGrid, { className: "h-3.5 w-3.5 text-[#5B6272]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Levels" })]
						})]
					})]
				})
			]
		})
	});
}
function CampaignCompleteModal({ completedTotal, hearts, maxHearts, elapsedSeconds, bestCombo, unlockedAchievementNames, onReplay, onOpenLevels, onHome }) {
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-[#141418]/30 p-4 backdrop-blur-[3px]",
		style: {
			paddingTop: "max(1rem, env(safe-area-inset-top))",
			paddingBottom: "max(1rem, env(safe-area-inset-bottom))"
		},
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Campaign Complete",
		"data-testid": "campaign-complete-modal",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "cw-modal-in w-full max-w-[372px] rounded-[28px] border border-[#E5E9F2] bg-white p-6 text-center shadow-[0_22px_56px_rgba(20,20,24,0.18)] sm:p-7",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "relative mx-auto mb-4 flex h-18 w-18 items-center justify-center",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						"aria-hidden": "true",
						className: "absolute inset-0 rounded-full bg-gradient-to-tr from-[#2563EB]/15 via-[#10B981]/15 to-[#F59E0B]/20"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "cw-trophy-pop relative flex h-15 w-15 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F59E0B] to-[#EA580C] text-white shadow-[0_10px_24px_rgba(234,88,12,0.3)]",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Crown, { className: "h-8 w-8 stroke-[2.2]" })
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mb-1 text-[11px] font-bold tracking-[0.08em] text-[#2563EB] uppercase",
					children: "ArrowFlow"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "text-[26px] leading-tight font-black tracking-tight text-[#141418]",
					children: completedTotal >= 100 ? "Campaign Complete!" : "Finale Cleared!"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: "mt-1 text-sm font-bold text-[#D97706] tabular-nums",
					children: [
						"Level 100 · ",
						completedTotal,
						" / ",
						100,
						" Cleared"
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(UnlockedAchievementSummary, { names: unlockedAchievementNames }),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "my-5 flex flex-col items-center gap-3.5 border-y border-[#EEF1F7] py-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(HeartRow, {
						hearts,
						maxHearts,
						justLostIndex: null
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid w-full grid-cols-2 divide-x divide-[#EEF1F7]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "px-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-[11px] font-bold tracking-wider text-[#7A8294] uppercase",
								children: "Time"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "mt-0.5 text-xl font-black text-[#141418] tabular-nums",
								children: formatElapsed(elapsedSeconds)
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "px-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-[11px] font-bold tracking-wider text-[#7A8294] uppercase",
								children: "Best Combo"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "mt-0.5 text-xl font-black text-[#10B981] tabular-nums",
								children: [bestCombo, "×"]
							})]
						})]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col gap-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						"data-start": "true",
						"data-testid": "campaign-complete-levels-button",
						onClick: onOpenLevels,
						className: "af-btn-primary flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#2563EB] py-3 text-sm font-extrabold text-white transition-all hover:bg-[#1D4ED8]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(LayoutGrid, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Select Level" })]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: onReplay,
							"data-testid": "campaign-complete-replay-button",
							className: "flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] py-2.5 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "h-3.5 w-3.5 text-[#5B6272]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Replay L100" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: onHome,
							"data-testid": "campaign-complete-home-button",
							className: "flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] py-2.5 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(House, { className: "h-3.5 w-3.5 text-[#5B6272]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Home" })]
						})]
					})]
				})
			]
		})
	});
}
function ZenCompleteModal({ shapeName, puzzlesCompleted, unlockedAchievementNames, onNextPuzzle, onReplay, onHome }) {
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-[#141418]/24 p-4 backdrop-blur-[2px]",
		style: {
			paddingTop: "max(1rem, env(safe-area-inset-top))",
			paddingBottom: "max(1rem, env(safe-area-inset-bottom))"
		},
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Zen Puzzle Complete",
		"data-testid": "zen-complete-modal",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "cw-modal-in w-full max-w-[356px] rounded-[28px] border border-[#D1FAE5] bg-white p-6 text-center shadow-[0_20px_52px_rgba(16,185,129,0.16)] sm:p-7",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "relative mx-auto mb-4 flex h-16 w-16 items-center justify-center",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						"aria-hidden": "true",
						className: "absolute inset-0 rounded-full bg-[#10B981]/12"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "cw-trophy-pop relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10B981] text-white shadow-[0_8px_22px_rgba(16,185,129,0.28)]",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Leaf, { className: "h-7 w-7 stroke-[2.2]" })
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mb-1 text-[11px] font-bold tracking-[0.08em] text-[#059669] uppercase",
					children: "Zen Mode"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "text-[26px] leading-tight font-black tracking-tight text-[#141418]",
					children: "Puzzle Complete!"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: "mt-1 text-sm font-semibold text-[#5B6272]",
					children: [
						shapeName,
						" · ",
						puzzlesCompleted,
						" cleared in Zen"
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(UnlockedAchievementSummary, { names: unlockedAchievementNames }),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mt-6 flex flex-col gap-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						"data-start": "true",
						"data-testid": "zen-next-button",
						onClick: onNextPuzzle,
						className: "flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#10B981] py-3 text-sm font-extrabold text-white shadow-[0_6px_18px_rgba(16,185,129,0.28)] transition-all hover:bg-[#059669] active:scale-[0.98]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Next Puzzle" }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "h-4 w-4 stroke-[2.5]" })]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: onReplay,
							"data-testid": "zen-replay-button",
							className: "flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] py-2.5 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "h-3.5 w-3.5 text-[#5B6272]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Replay" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: onHome,
							"data-testid": "zen-home-button",
							className: "flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] py-2.5 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(House, { className: "h-3.5 w-3.5 text-[#5B6272]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Home" })]
						})]
					})]
				})
			]
		})
	});
}
function DailyCompleteModal({ dateKey, shapeName, difficulty, hearts, maxHearts, elapsedSeconds, bestCombo, isNewPersonalBest, unlockedAchievementNames, onReplay, onHome }) {
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-[#141418]/26 p-4 backdrop-blur-[2px]",
		style: {
			paddingTop: "max(1rem, env(safe-area-inset-top))",
			paddingBottom: "max(1rem, env(safe-area-inset-bottom))"
		},
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Daily Puzzle Complete",
		"data-testid": "daily-complete-modal",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "cw-modal-in w-full max-w-[364px] rounded-[28px] border border-[#F5E0CC] bg-white p-6 text-center shadow-[0_20px_52px_rgba(234,88,12,0.18)] sm:p-7",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "relative mx-auto mb-4 flex h-16 w-16 items-center justify-center",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						"aria-hidden": "true",
						className: "absolute inset-0 rounded-full bg-[#EA580C]/12"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "cw-trophy-pop relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EA580C] text-white shadow-[0_8px_22px_rgba(234,88,12,0.28)]",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Calendar, { className: "h-7 w-7 stroke-[2.2]" })
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: "mb-1 text-[11px] font-bold tracking-[0.08em] text-[#EA580C] uppercase",
					children: ["Daily Puzzle · ", formatUtcDateLabel(dateKey)]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "text-[24px] leading-tight font-black tracking-tight text-[#141418]",
					children: "Daily Puzzle Complete!"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: "mt-1 text-sm font-semibold text-[#5B6272]",
					children: [
						shapeName,
						" · ",
						difficulty
					]
				}),
				isNewPersonalBest && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "af-banner-pop mt-2.5 inline-flex items-center gap-1.5 rounded-xl bg-[#FFF7ED] px-3.5 py-1 text-xs font-extrabold text-[#C2410C]",
					"data-testid": "daily-personal-best",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Personal Best!" })
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(UnlockedAchievementSummary, { names: unlockedAchievementNames }),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "my-5 flex flex-col items-center gap-3.5 border-y border-[#EEF1F7] py-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(HeartRow, {
						hearts,
						maxHearts,
						justLostIndex: null
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid w-full grid-cols-2 divide-x divide-[#EEF1F7]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "px-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-[11px] font-bold tracking-wider text-[#7A8294] uppercase",
								children: "Time"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "mt-0.5 text-xl font-black text-[#141418] tabular-nums",
								children: formatElapsed(elapsedSeconds)
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "px-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-[11px] font-bold tracking-wider text-[#7A8294] uppercase",
								children: "Best Combo"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "mt-0.5 text-xl font-black text-[#10B981] tabular-nums",
								children: [bestCombo, "×"]
							})]
						})]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-2 gap-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: onReplay,
						"data-testid": "daily-complete-replay-button",
						className: "flex min-h-[48px] cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] py-2.5 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "h-3.5 w-3.5 text-[#5B6272]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Replay" })]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						"data-start": "true",
						onClick: onHome,
						"data-testid": "daily-complete-home-button",
						className: "flex min-h-[48px] cursor-pointer items-center justify-center gap-1.5 rounded-2xl bg-[#EA580C] py-2.5 text-xs font-extrabold text-white shadow-[0_6px_16px_rgba(234,88,12,0.24)] transition-colors hover:bg-[#DC4E08] active:scale-[0.98]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(House, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Home" })]
					})]
				})
			]
		})
	});
}
function FreePlayCompleteModal({ shapeName, difficulty, requestedDifficulty, hearts, maxHearts, elapsedSeconds, bestCombo, isNewPersonalBest, unlockedAchievementNames, onNewPuzzle, onReplay, onChangeSettings, onHome }) {
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-[#141418]/26 p-4 backdrop-blur-[2px]",
		style: {
			paddingTop: "max(1rem, env(safe-area-inset-top))",
			paddingBottom: "max(1rem, env(safe-area-inset-bottom))"
		},
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Free Play Puzzle Complete",
		"data-testid": "freeplay-complete-modal",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "cw-modal-in w-full max-w-[368px] rounded-[28px] border border-[#E5DDFB] bg-white p-6 text-center shadow-[0_20px_52px_rgba(124,58,237,0.18)] sm:p-7",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "relative mx-auto mb-4 flex h-16 w-16 items-center justify-center",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						"aria-hidden": "true",
						className: "absolute inset-0 rounded-full bg-[#7C3AED]/12"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "cw-trophy-pop relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#7C3AED] text-white shadow-[0_8px_22px_rgba(124,58,237,0.28)]",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "h-7 w-7 stroke-[2.2]" })
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mb-1 text-[11px] font-bold tracking-[0.08em] text-[#7C3AED] uppercase",
					children: "Free Play"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "text-[26px] leading-tight font-black tracking-tight text-[#141418]",
					children: "Puzzle Complete!"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: "mt-1 text-sm font-semibold text-[#5B6272]",
					children: [
						shapeName,
						" · ",
						difficulty
					]
				}),
				requestedDifficulty && requestedDifficulty !== difficulty && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: "mt-0.5 text-[11px] font-medium text-[#7A8294]",
					children: [
						"Requested ",
						requestedDifficulty,
						" · Verified at ",
						difficulty
					]
				}),
				isNewPersonalBest && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "af-banner-pop mt-2.5 inline-flex items-center gap-1.5 rounded-xl bg-[#F5F3FF] px-3.5 py-1 text-xs font-extrabold text-[#6D28D9]",
					"data-testid": "freeplay-personal-best",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Personal Best!" })
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(UnlockedAchievementSummary, { names: unlockedAchievementNames }),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "my-5 flex flex-col items-center gap-3.5 border-y border-[#EEF1F7] py-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(HeartRow, {
						hearts,
						maxHearts,
						justLostIndex: null
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid w-full grid-cols-2 divide-x divide-[#EEF1F7]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "px-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-[11px] font-bold tracking-wider text-[#7A8294] uppercase",
								children: "Time"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "mt-0.5 text-xl font-black text-[#141418] tabular-nums",
								children: formatElapsed(elapsedSeconds)
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "px-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-[11px] font-bold tracking-wider text-[#7A8294] uppercase",
								children: "Best Combo"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "mt-0.5 text-xl font-black text-[#10B981] tabular-nums",
								children: [bestCombo, "×"]
							})]
						})]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col gap-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						"data-start": "true",
						onClick: onNewPuzzle,
						"data-testid": "freeplay-new-button",
						className: "flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#7C3AED] py-3 text-sm font-extrabold text-white shadow-[0_6px_18px_rgba(124,58,237,0.28)] transition-all hover:bg-[#6D28D9] active:scale-[0.98]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "New Puzzle" })]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-3 gap-2",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: onReplay,
								"data-testid": "freeplay-replay-button",
								className: "flex min-h-[42px] cursor-pointer items-center justify-center gap-1 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] px-2 py-2 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "h-3.5 w-3.5 text-[#5B6272]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Replay" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: onChangeSettings,
								"data-testid": "freeplay-settings-button",
								className: "flex min-h-[42px] cursor-pointer items-center justify-center gap-1 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] px-2 py-2 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(SlidersHorizontal, { className: "h-3.5 w-3.5 text-[#5B6272]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Setup" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: onHome,
								"data-testid": "freeplay-home-button",
								className: "flex min-h-[42px] cursor-pointer items-center justify-center gap-1 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] px-2 py-2 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(House, { className: "h-3.5 w-3.5 text-[#5B6272]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Home" })]
							})
						]
					})]
				})
			]
		})
	});
}
function GameOverModal({ subtitle, remaining, secondaryLabel, onRetry, onSecondary }) {
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-[#141418]/26 p-4 backdrop-blur-[2px]",
		style: {
			paddingTop: "max(1rem, env(safe-area-inset-top))",
			paddingBottom: "max(1rem, env(safe-area-inset-bottom))"
		},
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Out of Hearts",
		"data-testid": "gameover-modal",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "cw-modal-in w-full max-w-[360px] rounded-[28px] border border-[#E5E9F2] bg-white p-6 text-center shadow-[0_20px_52px_rgba(20,20,24,0.16)] sm:p-7",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mb-3 flex justify-center",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(HeartRow, {
						hearts: 0,
						maxHearts: 3,
						justLostIndex: null
					})
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mb-1 text-[11px] font-bold tracking-[0.08em] text-[#2563EB] uppercase",
					children: "ArrowFlow"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "text-[26px] leading-tight font-black tracking-tight text-[#141418]",
					children: "Out of Hearts!"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-1 text-sm font-medium text-[#5B6272]",
					children: subtitle
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "my-5 border-y border-[#EEF1F7] py-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "text-[11px] font-bold tracking-wider text-[#7A8294] uppercase",
						children: "Arrows Left"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "mt-0.5 text-3xl font-black text-[#141418] tabular-nums",
						children: remaining
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col gap-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						"data-start": "true",
						"data-testid": "retry-level-button",
						onClick: onRetry,
						className: "af-btn-primary flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#2563EB] py-3 text-sm font-extrabold text-white transition-all hover:bg-[#1D4ED8]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Try Again" })]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: onSecondary,
						"data-testid": "gameover-secondary-button",
						className: "flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] py-2.5 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(LayoutGrid, { className: "h-3.5 w-3.5 text-[#5B6272]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: secondaryLabel })]
					})]
				})
			]
		})
	});
}
function RestartConfirmModal({ title = "Restart this puzzle?", description = "Your current progress and combo on this board will be reset.", confirmLabel = "Restart", testId = "restart-confirm-modal", onCancel, onConfirm }) {
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-[#141418]/28 p-4 backdrop-blur-[2px]",
		style: {
			paddingTop: "max(1rem, env(safe-area-inset-top))",
			paddingBottom: "max(1rem, env(safe-area-inset-bottom))"
		},
		role: "dialog",
		"aria-modal": "true",
		"aria-label": title,
		"data-testid": testId,
		onClick: onCancel,
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "cw-modal-in w-full max-w-[336px] rounded-[26px] border border-[#E5E9F2] bg-white p-6 text-center shadow-[0_20px_50px_rgba(20,20,24,0.16)]",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mx-auto mb-3.5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "h-5 w-5" })
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "text-xl font-black tracking-tight text-[#141418]",
					children: title
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-1.5 text-xs leading-relaxed font-medium text-[#5B6272]",
					children: description
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mt-5 grid grid-cols-2 gap-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: onCancel,
						"data-testid": "restart-cancel-button",
						className: "flex min-h-[44px] cursor-pointer items-center justify-center rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] py-2.5 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]",
						children: "Cancel"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: onConfirm,
						"data-testid": "restart-confirm-button",
						className: "flex min-h-[44px] cursor-pointer items-center justify-center rounded-2xl bg-[#2563EB] py-2.5 text-xs font-extrabold text-white shadow-[0_4px_14px_rgba(37,99,235,0.24)] transition-colors hover:bg-[#1D4ED8] active:scale-[0.98]",
						children: confirmLabel
					})]
				})
			]
		})
	});
}
function ResetDataConfirmModal({ onCancel, onConfirm }) {
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-[80] flex items-center justify-center bg-[#141418]/36 p-4 backdrop-blur-[2px]",
		style: {
			paddingTop: "max(1rem, env(safe-area-inset-top))",
			paddingBottom: "max(1rem, env(safe-area-inset-bottom))"
		},
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Reset all local game data",
		"data-testid": "reset-data-confirm-modal",
		onClick: onCancel,
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "cw-modal-in w-full max-w-[348px] rounded-[26px] border border-[#FECACA] bg-white p-6 text-center shadow-[0_20px_50px_rgba(220,38,38,0.18)]",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mx-auto mb-3.5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FEF2F2] text-[#DC2626]",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(TriangleAlert, { className: "h-5 w-5" })
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "text-xl font-black tracking-tight text-[#141418]",
					children: "Reset all game data?"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-1.5 text-xs leading-relaxed font-medium text-[#5B6272]",
					children: "This permanently clears campaign progress, daily streaks, achievements, personal records, and your profile on this device."
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mt-5 grid grid-cols-2 gap-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: onCancel,
						"data-testid": "reset-data-cancel-button",
						className: "flex min-h-[44px] cursor-pointer items-center justify-center rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] py-2.5 text-xs font-bold text-[#141418] transition-colors hover:bg-[#EDF1F7] active:scale-[0.98]",
						children: "Cancel"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: onConfirm,
						"data-testid": "reset-data-confirm-button",
						className: "flex min-h-[44px] cursor-pointer items-center justify-center rounded-2xl bg-[#DC2626] py-2.5 text-xs font-extrabold text-white shadow-[0_4px_14px_rgba(220,38,38,0.25)] transition-colors hover:bg-[#B91C1C] active:scale-[0.98]",
						children: "Reset All Data"
					})]
				})
			]
		})
	});
}
export { CampaignCompleteModal, DailyCompleteModal, FreePlayCompleteModal, GameOverModal, ResetDataConfirmModal, RestartConfirmModal, VictoryModal, ZenCompleteModal };
