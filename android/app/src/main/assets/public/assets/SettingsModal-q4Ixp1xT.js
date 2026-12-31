import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-P5EPoZ_V.js";
import { m as createLucideIcon } from "./shapes-eGlvJrOP.js";
import { g as X, i as soundEngine, v as Sparkles, x as Play } from "./index-DGXCBzPo.js";
import { t as APP_VERSION } from "./storage-DAO3APln.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronDown = createLucideIcon("chevron-down", [["path", {
	d: "m6 9 6 6 6-6",
	key: "qrunsl"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronUp = createLucideIcon("chevron-up", [["path", {
	d: "m18 15-6-6-6 6",
	key: "153udz"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleQuestionMark = createLucideIcon("circle-question-mark", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",
		key: "1u773s"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Smartphone = createLucideIcon("smartphone", [["rect", {
	width: "14",
	height: "20",
	x: "5",
	y: "2",
	rx: "2",
	ry: "2",
	key: "1yt0o3"
}], ["path", {
	d: "M12 18h.01",
	key: "mhygvu"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Volume2 = createLucideIcon("volume-2", [
	["path", {
		d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
		key: "uqj9uw"
	}],
	["path", {
		d: "M16 9a5 5 0 0 1 0 6",
		key: "1q6k2b"
	}],
	["path", {
		d: "M19.364 18.364a9 9 0 0 0 0-12.728",
		key: "ijwkga"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var VolumeX = createLucideIcon("volume-x", [
	["path", {
		d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
		key: "uqj9uw"
	}],
	["line", {
		x1: "22",
		x2: "16",
		y1: "9",
		y2: "15",
		key: "1ewh16"
	}],
	["line", {
		x1: "16",
		x2: "22",
		y1: "9",
		y2: "15",
		key: "5ykzw1"
	}]
]);
// src/components/SettingsModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function ToggleRow({ icon, title, description, checked, onToggle, testId }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
		type: "button",
		role: "switch",
		"aria-checked": checked,
		"data-testid": testId,
		onClick: onToggle,
		className: "flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] px-3.5 py-2.5 text-left transition-colors hover:bg-[#EFF3F9] active:scale-[0.995]",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex min-w-0 items-center gap-3",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
				className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E5E9F2] bg-white text-[#141418]",
				children: icon
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "text-sm font-bold text-[#141418]",
					children: title
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "truncate text-[11px] font-medium text-[#5B6272]",
					children: description
				})]
			})]
		}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
			"aria-hidden": "true",
			className: `relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${checked ? "bg-[#10B981]" : "bg-[#CBD2DF]"}`,
			children: /* @__PURE__ */ import_jsx_runtime.jsx("span", { className: `inline-block h-4.5 w-4.5 rounded-full bg-white shadow-xs transition-transform ${checked ? "translate-x-5.5" : "translate-x-1"}` })
		})]
	});
}
function SettingsModal({ settings, onUpdateSettings, onReplayTutorial, onClose }) {
	const [showHelp, setShowHelp] = import_react.useState(false);
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-[70] flex items-end justify-center bg-[#141418]/28 backdrop-blur-[2px] sm:items-center sm:p-4",
		style: {
			paddingTop: "env(safe-area-inset-top)",
			paddingLeft: "env(safe-area-inset-left)",
			paddingRight: "env(safe-area-inset-right)"
		},
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Settings",
		"data-testid": "settings-modal",
		onClick: onClose,
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "sm-drawer-up flex max-h-[86dvh] w-full max-w-md flex-col rounded-t-3xl border border-[#E5E9F2] bg-white shadow-[0_16px_44px_rgba(20,20,24,0.14)] sm:rounded-3xl",
			style: { paddingBottom: "max(1rem, env(safe-area-inset-bottom))" },
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex shrink-0 items-center justify-between border-b border-[#EEF1F7] px-5 py-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "text-lg font-black tracking-tight text-[#141418]",
					children: "Settings"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-xs font-medium text-[#5B6272]",
					children: "Preferences save automatically"
				})] }), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "Close settings",
					"data-testid": "settings-close",
					className: "flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#E5E9F2] bg-[#F7F9FC] text-[#5B6272] transition-colors hover:bg-[#ECEFF6] hover:text-[#141418]",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-4.5 w-4.5" })
				})]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "cw-scroll flex flex-col gap-2.5 overflow-y-auto px-5 py-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(ToggleRow, {
						icon: settings.muted ? /* @__PURE__ */ import_jsx_runtime.jsx(VolumeX, { className: "h-4.5 w-4.5 text-[#5B6272]" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Volume2, { className: "h-4.5 w-4.5 text-[#141418]" }),
						title: "Sound Effects",
						description: settings.muted ? "Muted" : "Whoosh, chimes & feedback",
						checked: !settings.muted,
						onToggle: () => onUpdateSettings({ muted: !settings.muted }),
						testId: "settings-sound-toggle"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(ToggleRow, {
						icon: /* @__PURE__ */ import_jsx_runtime.jsx(Smartphone, { className: "h-4.5 w-4.5 text-[#141418]" }),
						title: "Haptics",
						description: settings.hapticsEnabled ? "Subtle tap vibrations enabled" : "Vibrations turned off",
						checked: settings.hapticsEnabled,
						onToggle: () => onUpdateSettings({ hapticsEnabled: !settings.hapticsEnabled }),
						testId: "settings-haptics-toggle"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(ToggleRow, {
						icon: /* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "h-4.5 w-4.5 text-[#141418]" }),
						title: "Reduced Motion",
						description: settings.reducedMotion ? "Minimal transitions & effects" : "Full slither & particle effects",
						checked: settings.reducedMotion,
						onToggle: () => onUpdateSettings({ reducedMotion: !settings.reducedMotion }),
						testId: "settings-reduced-motion-toggle"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "overflow-hidden rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setShowHelp((v) => !v),
							"aria-expanded": showHelp,
							"data-testid": "settings-how-to-play",
							className: "flex min-h-[56px] w-full cursor-pointer items-center justify-between px-3.5 py-2.5 text-left transition-colors hover:bg-[#EFF3F9]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5E9F2] bg-white text-[#141418]",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(CircleQuestionMark, { className: "h-4.5 w-4.5" })
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-sm font-bold text-[#141418]",
									children: "How to Play"
								})]
							}), showHelp ? /* @__PURE__ */ import_jsx_runtime.jsx(ChevronUp, { className: "h-4 w-4 text-[#5B6272]" }) : /* @__PURE__ */ import_jsx_runtime.jsx(ChevronDown, { className: "h-4 w-4 text-[#5B6272]" })]
						}), showHelp && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "border-t border-[#E5E9F2] bg-white px-4 py-3 text-xs leading-relaxed text-[#5B6272]",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("ol", {
									className: "list-decimal space-y-1.5 pl-4",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
												className: "text-[#141418]",
												children: "Trace the arrow head:"
											}),
											" ",
											"Check if the straight line ahead is clear to the board edge."
										] }),
										/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
												className: "text-[#141418]",
												children: "Tap to clear:"
											}),
											" ",
											"Unblocked arrows slither out immediately—chain taps fast to build combos."
										] }),
										/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
												className: "text-[#141418]",
												children: "Guard your hearts:"
											}),
											" ",
											"Blocked arrows bounce back and cost 1 heart. Pinch or scroll to zoom out slightly and press Fit View anytime."
										] })
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "mt-2.5 border-t border-[#EEF1F7] pt-2 text-[11px] font-medium text-[#7A8294]",
									children: "Keys: H Hint · R Restart · F Fit View · L Levels · M Mute"
								}),
								onReplayTutorial && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => {
										soundEngine.unlockFromGesture();
										soundEngine.playButtonPress();
										onReplayTutorial();
									},
									"data-testid": "replay-tutorial-button",
									className: "mt-3 flex min-h-[38px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-2 text-xs font-extrabold text-[#1D4ED8] transition-colors hover:bg-[#DBEAFE] active:scale-[0.98]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "h-3.5 w-3.5 fill-current" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Replay Tutorial" })]
								})
							]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center justify-between border-t border-[#EEF1F7] px-1 pt-3 text-[11px] font-semibold text-[#7A8294]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "ArrowFlow" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "tabular-nums",
							"data-testid": "app-version",
							children: ["v", APP_VERSION]
						})]
					})
				]
			})]
		})
	});
}
export { SettingsModal };
