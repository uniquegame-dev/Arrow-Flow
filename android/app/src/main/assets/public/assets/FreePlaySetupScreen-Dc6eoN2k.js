import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-P5EPoZ_V.js";
import { D as ChevronLeft, a as triggerHapticPreset, i as soundEngine, v as Sparkles } from "./index-DGXCBzPo.js";
import { c as SHAPE_BLUEPRINTS, m as createLucideIcon } from "./shapes-eGlvJrOP.js";
import { i as FREEPLAY_SHAPE_IDS, n as FREEPLAY_DIFFICULTY_PROFILES, r as FREEPLAY_GRID_SIZES, u as resolveBoardDimensions } from "./runtimeGenerator-CRgGxBcr.js";
import { t as ShapeThumbnail } from "./ShapeThumbnail-B6TpTYUh.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LoaderCircle = createLucideIcon("loader-circle", [["path", {
	d: "M21 12a9 9 0 1 1-6.219-8.56",
	key: "13zald"
}]]);
// src/components/FreePlaySetupScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var TIERS = [
	"Easy",
	"Medium",
	"Hard",
	"Expert",
	"Master"
];
function FreePlaySetupScreen({ initialConfig, hapticsEnabled, onBack, onStartGenerated }) {
	const [shapeChoice, setShapeChoice] = import_react.useState(initialConfig.shapeChoice);
	const [difficulty, setDifficulty] = import_react.useState(initialConfig.difficulty);
	const [isGenerating, setIsGenerating] = import_react.useState(false);
	const generatingRef = import_react.useRef(false);
	const abortControllerRef = import_react.useRef(null);
	import_react.useEffect(() => {
		return () => {
			abortControllerRef.current?.abort();
		};
	}, []);
	const previewDims = import_react.useMemo(() => {
		if (shapeChoice === "random") {
			const side = FREEPLAY_GRID_SIZES[difficulty];
			return {
				rows: side,
				cols: side,
				exact: false
			};
		}
		return resolveBoardDimensions(shapeChoice, difficulty, "freeplay");
	}, [difficulty, shapeChoice]);
	const shapeLabel = shapeChoice === "random" ? "Random Shape" : SHAPE_BLUEPRINTS[shapeChoice].name;
	const handleGenerate = async () => {
		if (generatingRef.current) return;
		generatingRef.current = true;
		setIsGenerating(true);
		soundEngine.unlockFromGesture();
		soundEngine.playButtonPress();
		triggerHapticPreset("button", hapticsEnabled);
		abortControllerRef.current?.abort();
		const controller = new AbortController();
		abortControllerRef.current = controller;
		try {
			await onStartGenerated({
				shapeChoice,
				difficulty
			}, controller.signal);
		} finally {
			if (!controller.signal.aborted) {
				generatingRef.current = false;
				setIsGenerating(false);
			}
		}
	};
	const handleBack = () => {
		abortControllerRef.current?.abort();
		generatingRef.current = false;
		setIsGenerating(false);
		soundEngine.unlockFromGesture();
		soundEngine.playButtonPress();
		triggerHapticPreset("button", hapticsEnabled);
		onBack();
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "relative flex h-dvh w-full flex-col overflow-hidden bg-gradient-to-b from-[#F5F3FF] via-[#FAF9FF] to-[#F8FAFC]",
		"data-testid": "freeplay-setup-screen",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
				className: "flex shrink-0 items-center justify-between border-b border-[#E7E0F6] bg-white/95 pb-3 sm:px-6",
				style: {
					paddingTop: "max(0.75rem, env(safe-area-inset-top))",
					paddingLeft: "max(1rem, env(safe-area-inset-left))",
					paddingRight: "max(1rem, env(safe-area-inset-right))"
				},
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: handleBack,
						"data-testid": "freeplay-back-button",
						className: "flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#E5E9F2] bg-[#F7F9FC] px-3 text-xs font-bold text-[#3B4457] transition-colors hover:bg-[#ECEFF6] hover:text-[#141824]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Back" })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
						className: "text-base font-black tracking-tight text-[#141824]",
						children: "Free Play"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "w-[72px]",
						"aria-hidden": "true"
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("main", {
				className: "cw-scroll min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mx-auto flex w-full max-w-2xl flex-col gap-5 pb-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						"aria-label": "Shape silhouette selector",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mb-2.5 flex items-baseline justify-between",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "text-sm font-black tracking-tight text-[#141824]",
								children: "1. Choose Shape"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-xs font-bold text-[#7C3AED]",
								children: shapeLabel
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-4 gap-2 sm:grid-cols-4 sm:gap-2.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								disabled: isGenerating,
								onClick: () => {
									soundEngine.unlockFromGesture();
									soundEngine.playButtonPress();
									setShapeChoice("random");
								},
								"data-testid": "freeplay-shape-random",
								"aria-pressed": shapeChoice === "random",
								className: `flex min-h-[76px] cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border p-2 transition-all ${shapeChoice === "random" ? "border-[#7C3AED] bg-white ring-2 ring-[#7C3AED]/25 shadow-[0_6px_16px_rgba(124,58,237,0.12)]" : "border-[#E5E9F2] bg-white/90 hover:border-[#C4B5FD] hover:bg-white"}`,
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShapeThumbnail, {
									shapeId: "random",
									sizeClassName: "h-8 w-8",
									active: shapeChoice === "random"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "w-full truncate text-center text-[11px] font-bold text-[#141824]",
									children: "Random"
								})]
							}), FREEPLAY_SHAPE_IDS.map((id) => {
								const selected = shapeChoice === id;
								return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									disabled: isGenerating,
									onClick: () => {
										soundEngine.unlockFromGesture();
										soundEngine.playButtonPress();
										setShapeChoice(id);
									},
									"data-testid": `freeplay-shape-${id}`,
									"aria-pressed": selected,
									className: `flex min-h-[76px] cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border p-2 transition-all ${selected ? "border-[#7C3AED] bg-white ring-2 ring-[#7C3AED]/25 shadow-[0_6px_16px_rgba(124,58,237,0.12)]" : "border-[#E5E9F2] bg-white/90 hover:border-[#C4B5FD] hover:bg-white"}`,
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShapeThumbnail, {
										shapeId: id,
										color: selected ? "#7C3AED" : "#475569",
										sizeClassName: "h-8 w-8",
										active: selected
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "w-full truncate text-center text-[11px] font-bold text-[#141824]",
										children: id === "knight" ? "Knight" : SHAPE_BLUEPRINTS[id].name
									})]
								}, id);
							})]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						"aria-label": "Difficulty selector",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mb-2.5 flex items-baseline justify-between",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "text-sm font-black tracking-tight text-[#141824]",
								children: "2. Choose Difficulty"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-xs font-bold text-[#5B6272] tabular-nums",
								"data-testid": "freeplay-grid-preview",
								children: shapeChoice === "random" ? `Up to ${previewDims.rows}×${previewDims.cols} grid` : `${previewDims.rows}×${previewDims.cols} grid`
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-1 gap-2 sm:grid-cols-2",
							children: TIERS.map((tier) => {
								const prof = FREEPLAY_DIFFICULTY_PROFILES[tier];
								const dimsForTier = shapeChoice === "random" ? {
									rows: FREEPLAY_GRID_SIZES[tier],
									cols: FREEPLAY_GRID_SIZES[tier]
								} : resolveBoardDimensions(shapeChoice, tier, "freeplay");
								const selected = difficulty === tier;
								return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									disabled: isGenerating,
									onClick: () => {
										soundEngine.unlockFromGesture();
										soundEngine.playButtonPress();
										setDifficulty(tier);
									},
									"data-testid": `freeplay-difficulty-${tier.toLowerCase()}`,
									"aria-pressed": selected,
									className: `flex min-h-[56px] cursor-pointer items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition-all ${selected ? "border-[#7C3AED] bg-white ring-2 ring-[#7C3AED]/25 shadow-[0_6px_16px_rgba(124,58,237,0.1)]" : "border-[#E5E9F2] bg-white/90 hover:border-[#C4B5FD] hover:bg-white"}`,
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-sm font-extrabold text-[#141824]",
												children: prof.label
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "rounded-md bg-[#F3E8FF] px-1.5 py-0.5 text-[10px] font-extrabold text-[#6D28D9] tabular-nums",
												children: [
													dimsForTier.rows,
													"×",
													dimsForTier.cols
												]
											})]
										}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "truncate text-[11px] font-medium text-[#5B6272]",
											children: prof.description.replace(/^[^·]*·\s*/, "")
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { className: `h-4 w-4 shrink-0 rounded-full border-2 ${selected ? "border-[#7C3AED] bg-[#7C3AED]" : "border-[#CBD5E1] bg-white"}` })]
								}, tier);
							})
						})]
					})]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("footer", {
				className: "shrink-0 border-t border-[#E7E0F6] bg-white/95 px-4 pt-3 sm:px-6",
				style: { paddingBottom: "max(0.85rem, env(safe-area-inset-bottom))" },
				children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mx-auto flex w-full max-w-2xl flex-col gap-1.5",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						disabled: isGenerating,
						onClick: handleGenerate,
						"data-testid": "freeplay-generate-button",
						className: "flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#7C3AED] px-6 py-3 text-sm font-extrabold text-white shadow-[0_4px_0_#5B21B6,0_10px_22px_rgba(124,58,237,0.24)] transition-all hover:bg-[#6D28D9] active:translate-y-[2px] disabled:cursor-wait disabled:opacity-80",
						children: isGenerating ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Generating Puzzle…" })] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Generate Puzzle" })] })
					})
				})
			})
		]
	});
}
export { FreePlaySetupScreen };
