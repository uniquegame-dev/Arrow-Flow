import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-P5EPoZ_V.js";
import { A as Award, D as ChevronLeft, E as ChevronRight, O as Check, _ as Trophy, a as triggerHapticPreset, g as X, h as PlayerAvatarGlyph, i as soundEngine, o as PLAYER_AVATARS, s as sanitizeDisplayName } from "./index-DGXCBzPo.js";
import { m as createLucideIcon } from "./shapes-eGlvJrOP.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChartColumn = createLucideIcon("chart-column", [
	["path", {
		d: "M3 3v16a2 2 0 0 0 2 2h16",
		key: "c24i48"
	}],
	["path", {
		d: "M18 17V9",
		key: "2bz60n"
	}],
	["path", {
		d: "M13 17V5",
		key: "1frdt8"
	}],
	["path", {
		d: "M8 17v-3",
		key: "17ska0"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Pencil = createLucideIcon("pencil", [["path", {
	d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
	key: "1a8usu"
}], ["path", {
	d: "m15 5 4 4",
	key: "1mk7zo"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Trash2 = createLucideIcon("trash-2", [
	["path", {
		d: "M10 11v6",
		key: "nco0om"
	}],
	["path", {
		d: "M14 11v6",
		key: "outv1u"
	}],
	["path", {
		d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
		key: "miytrc"
	}],
	["path", {
		d: "M3 6h18",
		key: "d0wm0j"
	}],
	["path", {
		d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
		key: "e791ji"
	}]
]);
// src/components/PlayerProfileScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function PlayerProfileScreen({ summary, hapticsEnabled, onBack, onUpdateDisplayName, onUpdateAvatar, onOpenAchievements, onOpenStatistics, onOpenRecords, onRequestResetAll }) {
	const [editingName, setEditingName] = import_react.useState(false);
	const [draftName, setDraftName] = import_react.useState(summary.displayName);
	const currentAvatar = PLAYER_AVATARS.find((a) => a.id === summary.avatarId) ?? PLAYER_AVATARS[0];
	const handleSaveName = () => {
		soundEngine.unlockFromGesture();
		soundEngine.playButtonPress();
		triggerHapticPreset("button", hapticsEnabled);
		const sanitized = sanitizeDisplayName(draftName);
		onUpdateDisplayName(sanitized);
		setDraftName(sanitized);
		setEditingName(false);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "relative flex h-dvh w-full flex-col overflow-hidden bg-gradient-to-b from-[#EAF2FF] via-[#F7FAFF] to-[#F8FAFC]",
		"data-testid": "profile-screen",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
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
					"data-testid": "profile-back-button",
					className: "flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#E5E9F2] bg-[#F7F9FC] px-3 text-xs font-bold text-[#3B4457] transition-colors hover:bg-[#ECEFF6] hover:text-[#141824]",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Back" })]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
					className: "text-base font-black tracking-tight text-[#141418]",
					children: "Player Profile"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "w-[72px]",
					"aria-hidden": "true"
				})
			]
		}), /* @__PURE__ */ import_jsx_runtime.jsx("main", {
			className: "cw-scroll min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6",
			style: { paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))" },
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mx-auto flex w-full max-w-lg flex-col gap-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "rounded-3xl border border-[#DDE6F4] bg-white p-5 shadow-[0_12px_30px_rgba(37,99,235,0.06)]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-start gap-4",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#E5E9F2]",
								style: {
									backgroundColor: currentAvatar.bgColor,
									color: currentAvatar.accentColor
								},
								"data-testid": "profile-avatar-badge",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(PlayerAvatarGlyph, {
									avatarId: currentAvatar.id,
									className: "h-8 w-8"
								})
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "min-w-0 flex-1",
								children: !editingName ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
											className: "truncate text-xl font-black tracking-tight text-[#141418]",
											"data-testid": "profile-display-name",
											children: summary.displayName
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
											className: "mt-0.5 text-xs font-extrabold text-[#2563EB]",
											"data-testid": "profile-player-title",
											children: [summary.title.title, summary.nextTitle ? ` · Next at ${summary.nextTitle.minAchievements} achievements` : " · Top Title"]
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => {
											soundEngine.unlockFromGesture();
											soundEngine.playButtonPress();
											setDraftName(summary.displayName);
											setEditingName(true);
										},
										"data-testid": "profile-edit-name-button",
										className: "flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-[#E5E9F2] bg-[#F7F9FC] px-3 text-xs font-bold text-[#3B4457] transition-colors hover:bg-[#ECEFF6] hover:text-[#141418]",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Pencil, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Edit" })]
									})]
								}) : /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
									onSubmit: (e) => {
										e.preventDefault();
										handleSaveName();
									},
									className: "flex flex-col gap-2",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("label", {
											htmlFor: "player-display-name-input",
											className: "sr-only",
											children: "Display Name"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-center gap-2",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("input", {
													id: "player-display-name-input",
													type: "text",
													value: draftName,
													maxLength: 20,
													autoFocus: true,
													onChange: (e) => setDraftName(e.target.value),
													"data-testid": "profile-name-input",
													placeholder: "Player",
													className: "h-10 min-w-0 flex-1 rounded-xl border border-[#2563EB] bg-white px-3 text-sm font-bold text-[#141418] outline-none"
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("button", {
													type: "submit",
													"data-testid": "profile-save-name-button",
													"aria-label": "Save name",
													className: "flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#2563EB] text-white transition-colors hover:bg-[#1D4ED8]",
													children: /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "h-4 w-4" })
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("button", {
													type: "button",
													onClick: () => {
														setDraftName(summary.displayName);
														setEditingName(false);
													},
													"data-testid": "profile-cancel-name-button",
													"aria-label": "Cancel editing name",
													className: "flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E5E9F2] bg-[#F7F9FC] text-[#5B6272]",
													children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-4 w-4" })
												})
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
											className: "text-[11px] font-medium text-[#7A8294]",
											children: [
												"Up to ",
												20,
												" characters · stored locally on this device"
											]
										})
									]
								})
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mt-4 border-t border-[#EEF1F7] pt-3.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mb-2 text-[11px] font-bold tracking-wider text-[#7A8294] uppercase",
								children: "Profile Icon"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "grid grid-cols-6 gap-2",
								role: "radiogroup",
								"aria-label": "Profile icon",
								children: PLAYER_AVATARS.map((avatar) => {
									const selected = avatar.id === summary.avatarId;
									return /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										role: "radio",
										"aria-checked": selected,
										"aria-label": avatar.label,
										"data-testid": `profile-avatar-${avatar.id}`,
										onClick: () => {
											soundEngine.unlockFromGesture();
											soundEngine.playButtonPress();
											triggerHapticPreset("button", hapticsEnabled);
											onUpdateAvatar(avatar.id);
										},
										className: `flex h-11 cursor-pointer items-center justify-center rounded-xl border transition-all ${selected ? "border-[#2563EB] ring-2 ring-[#2563EB]/25" : "border-[#E5E9F2] bg-[#F7F9FC] hover:bg-white"}`,
										style: selected ? {
											backgroundColor: avatar.bgColor,
											color: avatar.accentColor
										} : { color: "#64748B" },
										children: /* @__PURE__ */ import_jsx_runtime.jsx(PlayerAvatarGlyph, {
											avatarId: avatar.id,
											className: "h-5 w-5"
										})
									}, avatar.id);
								})
							})]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "grid grid-cols-2 gap-3",
						"aria-label": "Player progression highlights",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-2xl border border-[#DDE6F4] bg-white px-4 py-3.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-[11px] font-bold tracking-wider text-[#7A8294] uppercase",
									children: "Puzzles Solved"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "mt-1 text-2xl font-black text-[#141418] tabular-nums",
									"data-testid": "profile-total-puzzles",
									children: summary.totalPuzzlesCompleted
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-2xl border border-[#DDE6F4] bg-white px-4 py-3.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-[11px] font-bold tracking-wider text-[#7A8294] uppercase",
									children: "Best Combo"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "mt-1 text-2xl font-black text-[#10B981] tabular-nums",
									children: summary.bestComboAllModes > 0 ? `${summary.bestComboAllModes}×` : "—"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-2xl border border-[#DDE6F4] bg-white px-4 py-3.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-[11px] font-bold tracking-wider text-[#7A8294] uppercase",
									children: "Daily Streak"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "mt-1 text-2xl font-black text-[#EA580C] tabular-nums",
									children: [summary.dailyStreak.currentStreak, "d"]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-2xl border border-[#DDE6F4] bg-white px-4 py-3.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-[11px] font-bold tracking-wider text-[#7A8294] uppercase",
									children: "Achievements"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "mt-1 text-2xl font-black text-[#D97706] tabular-nums",
									"data-testid": "profile-achievement-count",
									children: [
										summary.achievementsUnlocked,
										"/",
										summary.achievementsTotal
									]
								})]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "rounded-2xl border border-[#DDE6F4] bg-white p-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-baseline justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "text-sm font-black text-[#141418]",
								children: "Campaign Progress"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs font-semibold text-[#5B6272]",
								children: [
									"Section ",
									summary.currentSectionId,
									" · ",
									summary.currentSectionTitle
								]
							})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "text-sm font-black text-[#2563EB] tabular-nums",
								children: [
									summary.campaignCompleted,
									"/",
									summary.campaignTotal,
									" (",
									summary.campaignPercent,
									"%)"
								]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#EEF2F9]",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "h-full rounded-full bg-[#2563EB] transition-all",
								style: { width: `${summary.campaignPercent}%` }
							})
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "overflow-hidden rounded-2xl border border-[#DDE6F4] bg-white divide-y divide-[#EEF1F7]",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => {
									soundEngine.unlockFromGesture();
									soundEngine.playButtonPress();
									triggerHapticPreset("button", hapticsEnabled);
									onOpenAchievements();
								},
								"data-testid": "profile-nav-achievements",
								className: "flex min-h-[58px] w-full cursor-pointer items-center justify-between px-4 py-3 text-left transition-colors hover:bg-[#F7FAFF]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFFBEB] text-[#D97706]",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Award, { className: "h-5 w-5" })
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "text-sm font-extrabold text-[#141418]",
										children: "Achievements"
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "text-xs font-medium text-[#5B6272] tabular-nums",
										children: [
											summary.achievementsUnlocked,
											" of ",
											summary.achievementsTotal,
											" unlocked"
										]
									})] })]
								}), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, { className: "h-4 w-4 text-[#7A8294]" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => {
									soundEngine.unlockFromGesture();
									soundEngine.playButtonPress();
									triggerHapticPreset("button", hapticsEnabled);
									onOpenStatistics();
								},
								"data-testid": "profile-nav-statistics",
								className: "flex min-h-[58px] w-full cursor-pointer items-center justify-between px-4 py-3 text-left transition-colors hover:bg-[#F7FAFF]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(ChartColumn, { className: "h-5 w-5" })
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "text-sm font-extrabold text-[#141418]",
										children: "Detailed Statistics"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "text-xs font-medium text-[#5B6272]",
										children: "Campaign, Zen, Daily & Free Play breakdowns"
									})] })]
								}), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, { className: "h-4 w-4 text-[#7A8294]" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => {
									soundEngine.unlockFromGesture();
									soundEngine.playButtonPress();
									triggerHapticPreset("button", hapticsEnabled);
									onOpenRecords();
								},
								"data-testid": "profile-nav-records",
								className: "flex min-h-[58px] w-full cursor-pointer items-center justify-between px-4 py-3 text-left transition-colors hover:bg-[#F7FAFF]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#059669]",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Trophy, { className: "h-5 w-5" })
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "text-sm font-extrabold text-[#141418]",
										children: "Personal Records"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "text-xs font-medium text-[#5B6272]",
										children: "Best times, combos, streaks & clean sweeps"
									})] })]
								}), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, { className: "h-4 w-4 text-[#7A8294]" })]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("section", {
						className: "pt-2",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => {
								soundEngine.unlockFromGesture();
								soundEngine.playButtonPress();
								triggerHapticPreset("button", hapticsEnabled);
								onRequestResetAll();
							},
							"data-testid": "profile-reset-data-button",
							className: "flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[#FECACA] bg-white px-4 py-2.5 text-xs font-bold text-[#DC2626] transition-colors hover:bg-[#FEF2F2]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Reset All Local Game Data" })]
						})
					})
				]
			})
		})]
	});
}
export { PlayerProfileScreen };
