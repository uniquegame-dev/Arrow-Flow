import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-P5EPoZ_V.js";
import { y as Shuffle } from "./index-DGXCBzPo.js";
import { c as getCachedShapeMask } from "./runtimeGenerator-CRgGxBcr.js";
// src/components/ShapeThumbnail.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
/**
* Lightweight silhouette SVG rendered purely from cached boolean masks.
* Never triggers puzzle generation for thumbnails.
*/
function ShapeThumbnail({ shapeId, color = "#2563EB", sizeClassName = "h-9 w-9", active = false }) {
	const cells = import_react.useMemo(() => {
		if (shapeId === "random") return null;
		const size = shapeId === "knight" ? 12 : 11;
		const mask = getCachedShapeMask(shapeId, size, size, false);
		const rects = [];
		for (let r = 0; r < mask.length; r++) for (let c = 0; c < (mask[r]?.length ?? 0); c++) if (mask[r][c]) rects.push({
			r,
			c
		});
		return {
			size,
			rects
		};
	}, [shapeId]);
	if (shapeId === "random" || !cells) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: `flex items-center justify-center rounded-xl ${active ? "bg-[#7C3AED]/15 text-[#6D28D9]" : "bg-[#F5F3FF] text-[#7C3AED]"} ${sizeClassName}`,
		"aria-hidden": "true",
		children: /* @__PURE__ */ import_jsx_runtime.jsx(Shuffle, { className: "h-5 w-5" })
	});
	return /* @__PURE__ */ import_jsx_runtime.jsx("svg", {
		viewBox: `-0.6 -0.6 ${cells.size + 1.2} ${cells.size + 1.2}`,
		className: sizeClassName,
		"aria-hidden": "true",
		children: cells.rects.map(({ r, c }) => /* @__PURE__ */ import_jsx_runtime.jsx("rect", {
			x: c + .08,
			y: r + .08,
			width: .84,
			height: .84,
			rx: .22,
			fill: color,
			opacity: active ? 1 : .88
		}, `${r}-${c}`))
	});
}
export { ShapeThumbnail as t };
