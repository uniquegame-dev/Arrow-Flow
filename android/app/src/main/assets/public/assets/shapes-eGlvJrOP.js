import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { r as require_react } from "./vendor-react-P5EPoZ_V.js";
// node_modules/lucide-react/dist/esm/shared/src/utils.js
var import_react = /* @__PURE__ */ __toESM(require_react());
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
var toCamelCase = (string) => string.replace(/^([A-Z])|[\s-_]+(\w)/g, (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase());
var toPascalCase = (string) => {
	const camelCase = toCamelCase(string);
	return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
	return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
var hasA11yProp = (props) => {
	for (const prop in props) if (prop.startsWith("aria-") || prop === "role" || prop === "title") return true;
};
// node_modules/lucide-react/dist/esm/defaultAttributes.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var defaultAttributes = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
};
// node_modules/lucide-react/dist/esm/Icon.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Icon = import_react.forwardRef(({ color = "currentColor", size = 24, strokeWidth = 2, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref) => import_react.createElement("svg", {
	ref,
	...defaultAttributes,
	width: size,
	height: size,
	stroke: color,
	strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
	className: mergeClasses("lucide", className),
	...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
	...rest
}, [...iconNode.map(([tag, attrs]) => import_react.createElement(tag, attrs)), ...Array.isArray(children) ? children : [children]]));
// node_modules/lucide-react/dist/esm/createLucideIcon.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var createLucideIcon = (iconName, iconNode) => {
	const Component = import_react.forwardRef(({ className, ...props }, ref) => import_react.createElement(Icon, {
		ref,
		iconNode,
		className: mergeClasses(`lucide-${toKebabCase(toPascalCase(iconName))}`, `lucide-${iconName}`, className),
		...props
	}));
	Component.displayName = toPascalCase(iconName);
	return Component;
};
// src/game/snakeTypes.ts
/** Crisp neutral chrome & semantic feedback colors for Vivid style. */
var BOARD_COLORS = {
	bg: "#FFFFFF",
	surface: "#F7F9FC",
	text: "#141418",
	textMuted: "#5B6272",
	dot: "#DDE3EE",
	hint: "#10B981",
	hintGlow: "rgba(16, 185, 129, 0.34)",
	blocked: "#EF4444",
	blockedGlow: "rgba(239, 68, 68, 0.30)",
	border: "#E5E9F2"
};
/** 8 vibrant, high-contrast colors on crisp white canvas. */
var VIVID_PALETTE = [
	"#16A34A",
	"#EA580C",
	"#0891B2",
	"#2563EB",
	"#7C3AED",
	"#DC2626",
	"#DB2777",
	"#CA8A04"
];
var ORTHO_DIRS = [
	{
		dr: -1,
		dc: 0
	},
	{
		dr: 0,
		dc: 1
	},
	{
		dr: 1,
		dc: 0
	},
	{
		dr: 0,
		dc: -1
	}
];
// src/game/campaignSeeds.ts
/** Deterministic pre-validated seeds for all 100 ArrowFlow campaign levels. */
var CAMPAIGN_SEEDS = {
	1: 0xec9f4058,
	2: 0x8ad6ba09,
	3: 688796602,
	4: 0xc745ad6b,
	5: 0x657d271c,
	6: 62169293,
	7: 0xa1ec1a7e,
	8: 0x4023942f,
	9: 0xdfc720cb,
	10: 0x7dbf4948,
	11: 497166104,
	12: 0xb970490e,
	13: 0x59337e44,
	14: 0xf7e99a5d,
	15: 0x94f45257,
	16: 858508296,
	17: 0xd3bcc927,
	18: 0x7155f7d6,
	19: 0xf7d9d3a,
	20: 0xad06f79c,
	21: 0x49146ac6,
	22: 0xe73c102a,
	23: 0x875e3f2e,
	24: 654429130,
	25: 0xc20225d7,
	26: 0x61a5b273,
	27: 18465320,
	28: 0xa01f03c2,
	29: 0x3cfa3ed5,
	30: 0xdc0f54bc,
	31: 0x791a0cb6,
	32: 409891793,
	33: 0xb6d56a69,
	34: 0x541f7397,
	35: 0xf1795112,
	36: 0x8e646072,
	37: 753598372,
	38: 0xcdbb4df7,
	39: 0x6a76e070,
	40: 0x93cd0d6,
	41: 0xa7057c6c,
	42: 0x45eb156c,
	43: 0xe53f7c87,
	44: 0x810d9e7d,
	45: 545369650,
	46: 0xbd6cbd92,
	47: 0x5e4ce032,
	48: 0xfc64b149,
	49: 0x97650b56,
	50: 927459622,
	51: 0xd47249ba,
	52: 0x756240a7,
	53: 295645368,
	54: 0xb084c9b8,
	55: 0x4fc95c86,
	56: 0xee207ed1,
	57: 0x8b3b0b18,
	58: 691221397,
	59: 0xc6fbdf2b,
	60: 0x64069725,
	61: 53182809,
	62: 0xa0363953,
	63: 0x3edc811f,
	64: 0xdc955868,
	65: 0x7cb7876c,
	66: 450833616,
	67: 0xb73bc57b,
	68: 0x56df5217,
	69: 0xf565f149,
	70: 0x949aafca,
	71: 815287975,
	72: 0xce907724,
	73: 0x6fbfbf45,
	74: 0xdc7bc0f,
	75: 0xaac29fbc,
	76: 0x483c25d1,
	77: 0xe556b218,
	78: 0x8627006b,
	79: 609134031,
	80: 0xc3149635,
	81: 0x613c3b99,
	82: 0xffb3067e,
	83: 0x9b3202f3,
	84: 967364056,
	85: 0xd98baba8,
	86: 0x7724da57,
	87: 357334971,
	88: 0xb4e0380a,
	89: 0x52c88c3a,
	90: 0xef2524e5,
	91: 0x8c5f59c6,
	92: 725938886,
	93: 0xc98c40c4,
	94: 0x699e9b7b,
	95: 96199410,
	96: 0xa413053d,
	97: 0x44c3aaf6,
	98: 0xe26cadf2,
	99: 0x7fc68b6d,
	100: 530158832
};
// src/game/shapeLibrary.ts
function parseArt(art) {
	return art.map((row) => row.split("").map((ch) => ch === "#" || ch === "X" || ch === "1"));
}
function makeRectMask(rows, cols) {
	return Array.from({ length: rows }, () => Array.from({ length: cols }, () => true));
}
function makeSquareMask(size) {
	return makeRectMask(size, size);
}
/** Exact existing L4 Heart mask (12x12) preserved for legacy save continuity. */
var HEART_12 = parseArt([
	"..###..###..",
	".####..####.",
	"#####..#####",
	"############",
	"############",
	"############",
	".##########.",
	"..########..",
	"...######...",
	"....####....",
	".....##.....",
	"............"
]);
/** Exact existing L5 Diamond mask (12x12). */
var DIAMOND_12 = parseArt([
	".....##.....",
	"....####....",
	"...######...",
	"..########..",
	".##########.",
	"############",
	"############",
	".##########.",
	"..########..",
	"...######...",
	"....####....",
	".....##....."
]);
/** Exact existing L6 Chess Knight mask (15x15). */
var KNIGHT_15 = parseArt([
	".....##.##.....",
	"....######.....",
	"...########....",
	"..##########...",
	".###########...",
	".############..",
	"..###..#######.",
	"......########.",
	".....#########.",
	"....##########.",
	"...##########..",
	"...#########...",
	"..###########..",
	".#############.",
	".#############."
]);
/** Exact existing L7 Star mask (14x14). */
var STAR_14 = parseArt([
	"......##......",
	"......##......",
	".....####.....",
	".....####.....",
	".############.",
	"##############",
	"..##########..",
	"...########...",
	"...########...",
	"..####..####..",
	"..###....###..",
	".###......###.",
	".##........##.",
	".............."
]);
/** Exact existing L8 Crown mask (14x14). */
var CROWN_14 = parseArt([
	"##....##....##",
	"##...####...##",
	"###..####..###",
	"###.######.###",
	"##############",
	"##############",
	"##############",
	".############.",
	".############.",
	".############.",
	"..##########..",
	".############.",
	".############.",
	".............."
]);
/** Original recognizable 14x14 / 12x12 base silhouettes for all 31 shapes. */
var SHAPE_BLUEPRINTS = {
	square: {
		id: "square",
		name: "Square",
		category: "geometric",
		baseMask: makeSquareMask(10)
	},
	rectangle: {
		id: "rectangle",
		name: "Rectangle",
		category: "geometric",
		baseMask: makeRectMask(8, 12)
	},
	circle: {
		id: "circle",
		name: "Circle",
		category: "geometric",
		baseMask: parseArt([
			"....####....",
			"..########..",
			".##########.",
			".##########.",
			"############",
			"############",
			"############",
			"############",
			".##########.",
			".##########.",
			"..########..",
			"....####...."
		])
	},
	triangle: {
		id: "triangle",
		name: "Triangle",
		category: "geometric",
		baseMask: parseArt([
			".....##.....",
			".....##.....",
			"....####....",
			"....####....",
			"...######...",
			"...######...",
			"..########..",
			"..########..",
			".##########.",
			".##########.",
			"############",
			"############"
		])
	},
	diamond: {
		id: "diamond",
		name: "Diamond",
		category: "geometric",
		baseMask: DIAMOND_12
	},
	hexagon: {
		id: "hexagon",
		name: "Hexagon",
		category: "geometric",
		baseMask: parseArt([
			"...######...",
			"..########..",
			".##########.",
			".##########.",
			"############",
			"############",
			"############",
			"############",
			".##########.",
			".##########.",
			"..########..",
			"...######..."
		])
	},
	octagon: {
		id: "octagon",
		name: "Octagon",
		category: "geometric",
		baseMask: parseArt([
			"...######...",
			"..########..",
			".##########.",
			"############",
			"############",
			"############",
			"############",
			"############",
			"############",
			".##########.",
			"..########..",
			"...######..."
		])
	},
	cross: {
		id: "cross",
		name: "Cross",
		category: "geometric",
		baseMask: parseArt([
			"....####....",
			"....####....",
			"....####....",
			"....####....",
			"############",
			"############",
			"############",
			"############",
			"....####....",
			"....####....",
			"....####....",
			"....####...."
		])
	},
	pentagon: {
		id: "pentagon",
		name: "Pentagon",
		category: "geometric",
		baseMask: parseArt([
			".....##.....",
			"....####....",
			"..########..",
			".##########.",
			"############",
			"############",
			"############",
			"############",
			".##########.",
			".##########.",
			"..########..",
			"..########.."
		])
	},
	spiral: {
		id: "spiral",
		name: "Spiral",
		category: "geometric",
		baseMask: parseArt([
			"############",
			"############",
			"##........##",
			"##.######.##",
			"##.######.##",
			"##.##..##.##",
			"##.##..##.##",
			"##.####...##",
			"##.####...##",
			"##.#########",
			"############",
			"############"
		])
	},
	heart: {
		id: "heart",
		name: "Heart",
		category: "symbol",
		baseMask: HEART_12
	},
	star: {
		id: "star",
		name: "Star",
		category: "symbol",
		baseMask: STAR_14
	},
	crown: {
		id: "crown",
		name: "Crown",
		category: "symbol",
		baseMask: CROWN_14
	},
	shield: {
		id: "shield",
		name: "Shield",
		category: "symbol",
		baseMask: parseArt([
			".##########.",
			"############",
			"############",
			"############",
			"############",
			"############",
			"############",
			".##########.",
			"..########..",
			"...######...",
			"....####....",
			".....##....."
		])
	},
	key: {
		id: "key",
		name: "Key",
		category: "symbol",
		baseMask: parseArt([
			"....####....",
			"..########..",
			"..###..###..",
			"..###..###..",
			"..########..",
			"....####....",
			".....##.....",
			".....######.",
			".....######.",
			".....##.....",
			".....#####..",
			".....#####.."
		])
	},
	gift: {
		id: "gift",
		name: "Gift Box",
		category: "symbol",
		baseMask: parseArt([
			"..###..###..",
			"..########..",
			"....####....",
			"############",
			"############",
			"############",
			".##########.",
			".##########.",
			".##########.",
			".##########.",
			".##########.",
			".##########."
		])
	},
	bell: {
		id: "bell",
		name: "Bell",
		category: "symbol",
		baseMask: parseArt([
			".....##.....",
			"....####....",
			"...######...",
			"..########..",
			"..########..",
			"..########..",
			".##########.",
			".##########.",
			"############",
			"############",
			"....####....",
			".....##....."
		])
	},
	trophy: {
		id: "trophy",
		name: "Trophy",
		category: "symbol",
		baseMask: parseArt([
			"############",
			"############",
			"##.######.##",
			"##.######.##",
			"############",
			"..########..",
			"...######...",
			"....####....",
			".....##.....",
			"....####....",
			"..########..",
			"..########.."
		])
	},
	lightning: {
		id: "lightning",
		name: "Lightning",
		category: "symbol",
		baseMask: parseArt([
			"......######",
			".....######.",
			"....######..",
			"...######...",
			"..######....",
			".###########",
			"###########.",
			"....######..",
			"...######...",
			"..######....",
			".######.....",
			"######......"
		])
	},
	hourglass: {
		id: "hourglass",
		name: "Hourglass",
		category: "symbol",
		baseMask: parseArt([
			"############",
			"############",
			".##########.",
			"..########..",
			"...######...",
			"....####....",
			"....####....",
			"...######...",
			"..########..",
			".##########.",
			"############",
			"############"
		])
	},
	knight: {
		id: "knight",
		name: "Chess Knight",
		category: "symbol",
		baseMask: KNIGHT_15
	},
	butterfly: {
		id: "butterfly",
		name: "Butterfly",
		category: "nature",
		baseMask: parseArt([
			".###....###.",
			"#####..#####",
			"#####..#####",
			"############",
			"############",
			"..########..",
			"..########..",
			"############",
			"#####..#####",
			"#####..#####",
			".####..####.",
			"..##....##.."
		])
	},
	flower: {
		id: "flower",
		name: "Flower",
		category: "nature",
		baseMask: parseArt([
			"...##..##...",
			"..########..",
			"..########..",
			".##########.",
			"############",
			"############",
			"############",
			".##########.",
			"..########..",
			"..###..###..",
			"....####....",
			".....##....."
		])
	},
	tree: {
		id: "tree",
		name: "Tree",
		category: "nature",
		baseMask: parseArt([
			".....##.....",
			"....####....",
			"...######...",
			"..########..",
			"...######...",
			"..########..",
			".##########.",
			"############",
			"############",
			"....####....",
			"....####....",
			"....####...."
		])
	},
	fish: {
		id: "fish",
		name: "Fish",
		category: "nature",
		baseMask: parseArt([
			".....###....",
			"....######..",
			"..#########.",
			"##.#########",
			"############",
			"############",
			"############",
			"##.#########",
			"..#########.",
			"....######..",
			".....###....",
			"............"
		])
	},
	bird: {
		id: "bird",
		name: "Bird",
		category: "nature",
		baseMask: parseArt([
			".......####.",
			"......######",
			"......######",
			"##...######.",
			"###.#######.",
			"###########.",
			"###########.",
			".#########..",
			"..#######...",
			"...#####....",
			"....####....",
			"...##..##..."
		])
	},
	rocket: {
		id: "rocket",
		name: "Rocket",
		category: "nature",
		baseMask: parseArt([
			".....##.....",
			"....####....",
			"...######...",
			"...######...",
			"...######...",
			"..########..",
			"..########..",
			".##########.",
			"############",
			"###.####.###",
			"##..####..##",
			".....##....."
		])
	},
	moon: {
		id: "moon",
		name: "Moon",
		category: "nature",
		baseMask: parseArt([
			"....######..",
			"..########..",
			".########...",
			".######.....",
			"######......",
			"######......",
			"######......",
			"######......",
			".######.....",
			".########...",
			"..########..",
			"....######.."
		])
	},
	cloud: {
		id: "cloud",
		name: "Cloud",
		category: "nature",
		baseMask: parseArt([
			"............",
			"....####....",
			"...######...",
			"..########..",
			".###########",
			"############",
			"############",
			"############",
			"############",
			".##########.",
			"............",
			"............"
		])
	},
	leaf: {
		id: "leaf",
		name: "Leaf",
		category: "nature",
		baseMask: parseArt([
			".......#####",
			".....#######",
			"...#########",
			"..##########",
			".###########",
			".##########.",
			"##########..",
			"#########...",
			"########....",
			".######.....",
			"..####......",
			"###........."
		])
	},
	mushroom: {
		id: "mushroom",
		name: "Mushroom",
		category: "nature",
		baseMask: parseArt([
			"....####....",
			"..########..",
			".##########.",
			"############",
			"############",
			"############",
			"############",
			"...######...",
			"...######...",
			"...######...",
			"...######...",
			"..########.."
		])
	}
};
var ALL_SHAPE_IDS = Object.keys(SHAPE_BLUEPRINTS);
/**
* Resizes any boolean mask cleanly via nearest-neighbor sampling while
* keeping crisp edges and ensuring no empty outer border.
*/
function scaleMask(src, targetRows, targetCols) {
	const srcRows = src.length;
	const srcCols = src[0]?.length ?? 1;
	if (srcRows === targetRows && srcCols === targetCols) return src.map((row) => row.slice());
	return Array.from({ length: targetRows }, (_, r) => {
		const sr = Math.min(srcRows - 1, Math.floor((r + .5) / targetRows * srcRows));
		return Array.from({ length: targetCols }, (_, c) => {
			const sc = Math.min(srcCols - 1, Math.floor((c + .5) / targetCols * srcCols));
			return Boolean(src[sr]?.[sc]);
		});
	});
}
/**
* Checks whether all active cells in a mask belong to a single 4-connected region.
*/
function isMaskConnected(mask) {
	const rows = mask.length;
	const cols = mask[0]?.length ?? 0;
	let total = 0;
	let startR = -1;
	let startC = -1;
	for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (mask[r]?.[c]) {
		total++;
		if (startR === -1) {
			startR = r;
			startC = c;
		}
	}
	if (total === 0) return false;
	const visited = new Uint8Array(rows * cols);
	const queue = [[startR, startC]];
	visited[startR * cols + startC] = 1;
	let seen = 0;
	while (queue.length > 0) {
		const [r, c] = queue.pop();
		seen++;
		for (const [dr, dc] of [
			[-1, 0],
			[1, 0],
			[0, -1],
			[0, 1]
		]) {
			const nr = r + dr;
			const nc = c + dc;
			if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
			const idx = nr * cols + nc;
			if (mask[nr]?.[nc] && !visited[idx]) {
				visited[idx] = 1;
				queue.push([nr, nc]);
			}
		}
	}
	return seen === total;
}
/** Builds a scaled mask for a given ShapeId, trimming any outer blank margins on non-exact scales. */
function buildShapeMask(shapeId, rows, cols, exact = false) {
	if (shapeId === "square") return makeSquareMask(rows);
	if (shapeId === "rectangle") return makeRectMask(rows, cols);
	const base = SHAPE_BLUEPRINTS[shapeId].baseMask;
	if (exact) return base.map((r) => r.slice());
	return scaleMask(base, rows, cols);
}
var CHAPTERS = [
	{
		id: 1,
		name: "First Steps",
		difficulty: "Easy",
		startLevel: 1,
		endLevel: 20,
		accentColor: "#10B981",
		accentSoft: "#ECFDF5",
		targetClearableRange: [.28, .52]
	},
	{
		id: 2,
		name: "Twisted Paths",
		difficulty: "Medium",
		startLevel: 21,
		endLevel: 40,
		accentColor: "#2563EB",
		accentSoft: "#EFF6FF",
		targetClearableRange: [.18, .36]
	},
	{
		id: 3,
		name: "Color Labyrinth",
		difficulty: "Hard",
		startLevel: 41,
		endLevel: 60,
		accentColor: "#EA580C",
		accentSoft: "#FFF7ED",
		targetClearableRange: [.12, .27]
	},
	{
		id: 4,
		name: "Maze Master",
		difficulty: "Expert",
		startLevel: 61,
		endLevel: 80,
		accentColor: "#7C3AED",
		accentSoft: "#F5F3FF",
		targetClearableRange: [.08, .2]
	},
	{
		id: 5,
		name: "Ultimate Escape",
		difficulty: "Master",
		startLevel: 81,
		endLevel: 100,
		accentColor: "#DB2777",
		accentSoft: "#FDF2F8",
		targetClearableRange: [.05, .16]
	}
];
/** Curated sequence of 100 shapes preserving L1-L8 original identities with high variety across all 31 silhouettes. */
var SHAPE_SEQUENCE = [
	"square",
	"square",
	"square",
	"heart",
	"diamond",
	"knight",
	"star",
	"crown",
	"rectangle",
	"circle",
	"triangle",
	"cross",
	"cloud",
	"moon",
	"hexagon",
	"leaf",
	"mushroom",
	"pentagon",
	"flower",
	"gift",
	"octagon",
	"fish",
	"bell",
	"shield",
	"butterfly",
	"key",
	"tree",
	"rectangle",
	"lightning",
	"hourglass",
	"heart",
	"diamond",
	"bird",
	"rocket",
	"trophy",
	"spiral",
	"hexagon",
	"circle",
	"triangle",
	"star",
	"cross",
	"flower",
	"shield",
	"mushroom",
	"knight",
	"cloud",
	"pentagon",
	"leaf",
	"gift",
	"crown",
	"moon",
	"octagon",
	"key",
	"fish",
	"butterfly",
	"bell",
	"tree",
	"lightning",
	"bird",
	"spiral",
	"hexagon",
	"hourglass",
	"rocket",
	"diamond",
	"trophy",
	"heart",
	"rectangle",
	"mushroom",
	"shield",
	"knight",
	"flower",
	"pentagon",
	"butterfly",
	"bell",
	"star",
	"cross",
	"leaf",
	"octagon",
	"key",
	"crown",
	"spiral",
	"fish",
	"lightning",
	"cloud",
	"hourglass",
	"tree",
	"rocket",
	"bird",
	"gift",
	"butterfly",
	"moon",
	"diamond",
	"shield",
	"hexagon",
	"knight",
	"flower",
	"star",
	"crown",
	"spiral",
	"trophy"
];
function computeLevelDims(level, chapterId, shapeId, isMilestone, isRecovery) {
	if (level === 1) return {
		rows: 6,
		cols: 6,
		exactMask: true
	};
	if (level === 2) return {
		rows: 8,
		cols: 8,
		exactMask: true
	};
	if (level === 3) return {
		rows: 10,
		cols: 10,
		exactMask: true
	};
	if (level === 4) return {
		rows: 12,
		cols: 12,
		exactMask: true
	};
	if (level === 5) return {
		rows: 12,
		cols: 12,
		exactMask: true
	};
	if (level === 6) return {
		rows: 15,
		cols: 15,
		exactMask: true
	};
	if (level === 7) return {
		rows: 14,
		cols: 14,
		exactMask: true
	};
	if (level === 8) return {
		rows: 14,
		cols: 14,
		exactMask: true
	};
	const localIdx = (level - 1) % 20;
	const progress = localIdx / 19;
	let size;
	if (chapterId === 1) {
		size = isMilestone ? 9 : localIdx < 12 ? 8 : 9;
		if (isRecovery) size = 7;
	} else if (chapterId === 2) {
		size = Math.round(9 + progress * 3);
		if (isRecovery) size = Math.max(9, size - 1);
		if (isMilestone) size = Math.min(12, size + 1);
	} else if (chapterId === 3) {
		size = Math.round(11 + progress * 3);
		if (isRecovery) size = Math.max(11, size - 1);
		if (isMilestone) size = Math.min(14, size + 1);
	} else if (chapterId === 4) {
		size = Math.round(13 + progress * 3);
		if (isRecovery) size = Math.max(12, size - 1);
		if (isMilestone && level === 80) size = 16;
	} else {
		size = Math.round(14 + progress * 3.5);
		if (isRecovery) size = Math.max(14, size - 1);
		if (level === 100) size = 18;
		else size = Math.min(17, size);
	}
	if (shapeId === "rectangle") return {
		rows: Math.max(6, size - 2),
		cols: Math.min(20, size + 1),
		exactMask: false
	};
	if (shapeId === "spiral") {
		const spiralSize = Math.max(12, Math.min(18, size));
		return {
			rows: spiralSize,
			cols: spiralSize,
			exactMask: false
		};
	}
	return {
		rows: size,
		cols: size,
		exactMask: false
	};
}
function buildCampaignSpecs() {
	const specs = [];
	for (let level = 1; level <= 100; level++) {
		const chapterId = Math.floor((level - 1) / 20) + 1;
		const chapter = CHAPTERS[chapterId - 1];
		const localIdx = (level - 1) % 20;
		const localProgress = localIdx / 19;
		const isMilestone = level % 5 === 0 || level === 100;
		const isRecovery = level > 10 && !isMilestone && (localIdx === 10 || localIdx === 15);
		const shapeId = SHAPE_SEQUENCE[level - 1];
		const { rows, cols, exactMask } = computeLevelDims(level, chapterId, shapeId, isMilestone, isRecovery);
		const blueprint = SHAPE_BLUEPRINTS[shapeId];
		let name;
		if (level === 1) name = "Square 6×6";
		else if (level === 2) name = "Square 8×8";
		else if (level === 3) name = "Square 10×10";
		else if (level <= 8) name = blueprint.name;
		else if (level === 100) name = "Grand Trophy";
		else name = blueprint.name;
		let minTailExtra = 2;
		let maxTailExtra = 4;
		let chainWeightScale = .25;
		let turnBonusScale = .55;
		let blockerExponent = .75;
		let targetClearableRatio = .44;
		let targetScore = 18;
		if (chapterId === 1) {
			minTailExtra = 2;
			maxTailExtra = 4 + Math.floor(localProgress * 2.5);
			chainWeightScale = .25 + localProgress * .35;
			turnBonusScale = .5 + localProgress * .35;
			blockerExponent = .6 + localProgress * .35;
			targetClearableRatio = .45 - localProgress * .12;
			targetScore = 14 + localProgress * 12;
		} else if (chapterId === 2) {
			minTailExtra = 2 + (localProgress > .4 ? 1 : 0);
			maxTailExtra = 6 + Math.round(localProgress * 2.5);
			chainWeightScale = .8 + localProgress * .5;
			turnBonusScale = .85 + localProgress * .35;
			blockerExponent = 1.05 + localProgress * .35;
			targetClearableRatio = .31 - localProgress * .09;
			targetScore = 30 + localProgress * 14;
		} else if (chapterId === 3) {
			minTailExtra = 3 + (localProgress > .5 ? 1 : 0);
			maxTailExtra = 8 + Math.round(localProgress * 3);
			chainWeightScale = 1.35 + localProgress * .6;
			turnBonusScale = 1.15 + localProgress * .35;
			blockerExponent = 1.45 + localProgress * .35;
			targetClearableRatio = .22 - localProgress * .07;
			targetScore = 47 + localProgress * 14;
		} else if (chapterId === 4) {
			minTailExtra = 4;
			maxTailExtra = 10 + Math.round(localProgress * 3);
			chainWeightScale = 1.9 + localProgress * .65;
			turnBonusScale = 1.35 + localProgress * .35;
			blockerExponent = 1.85 + localProgress * .35;
			targetClearableRatio = .15 - localProgress * .04;
			targetScore = 64 + localProgress * 13;
		} else {
			minTailExtra = 4 + (localProgress > .5 ? 1 : 0);
			maxTailExtra = 11 + Math.round(localProgress * 4);
			chainWeightScale = 2.4 + localProgress * .7;
			turnBonusScale = 1.5 + localProgress * .35;
			blockerExponent = 2.25 + localProgress * .45;
			targetClearableRatio = .12 - localProgress * .04;
			targetScore = 79 + localProgress * 14;
		}
		if (isRecovery) {
			chainWeightScale *= .78;
			blockerExponent = Math.max(.65, blockerExponent - .25);
			targetClearableRatio = Math.min(.48, targetClearableRatio + .06);
			targetScore = Math.max(10, targetScore - 4.5);
		} else if (isMilestone) {
			chainWeightScale *= 1.18;
			blockerExponent += .15;
			targetClearableRatio = Math.max(.05, targetClearableRatio - .025);
			targetScore = Math.min(96, targetScore + 3);
		}
		if (level === 1) {
			minTailExtra = 2;
			maxTailExtra = 4;
			blockerExponent = 1;
		} else if (level === 2) {
			minTailExtra = 2;
			maxTailExtra = 6;
			blockerExponent = 1;
		} else if (level === 3) {
			minTailExtra = 3;
			maxTailExtra = 8;
			blockerExponent = 1;
		} else if (level === 4) {
			minTailExtra = 3;
			maxTailExtra = 8;
			blockerExponent = 1;
		} else if (level === 5) {
			minTailExtra = 3;
			maxTailExtra = 9;
			blockerExponent = 1;
		} else if (level === 6) {
			minTailExtra = 3;
			maxTailExtra = 10;
			blockerExponent = 1;
		} else if (level === 7) {
			minTailExtra = 3;
			maxTailExtra = 10;
			blockerExponent = 1;
		} else if (level === 8) {
			minTailExtra = 3;
			maxTailExtra = 10;
			blockerExponent = 1;
		}
		specs.push({
			level,
			chapterId,
			difficulty: chapter.difficulty,
			shapeId,
			name,
			rows,
			cols,
			exactMask,
			minTailExtra,
			maxTailExtra,
			chainWeightScale: Number(chainWeightScale.toFixed(3)),
			turnBonusScale: Number(turnBonusScale.toFixed(3)),
			blockerExponent: Number(blockerExponent.toFixed(3)),
			targetClearableRatio: Number(targetClearableRatio.toFixed(3)),
			targetScore: Number(targetScore.toFixed(1)),
			seed: CAMPAIGN_SEEDS[level] ?? Math.imul(level, 0x9e3779b1) + 0x4e67c6a7 >>> 0,
			isMilestone,
			isRecovery,
			hintText: level === 1 ? "Tap arrows whose head has a clear path out" : null
		});
	}
	return specs;
}
var CAMPAIGN_LEVELS = buildCampaignSpecs();
function getCampaignLevelSpec(level) {
	return CAMPAIGN_LEVELS[Math.max(1, Math.min(100, Math.floor(level))) - 1];
}
function getChapterLevels(chapterId) {
	const ch = CHAPTERS[Math.max(1, Math.min(CHAPTERS.length, Math.floor(chapterId))) - 1];
	return CAMPAIGN_LEVELS.slice(ch.startLevel - 1, ch.endLevel);
}
/** Cached masks per level so thumbnails & gameplay never rebuild identical masks repeatedly. */
var maskCache = /* @__PURE__ */ new Map();
function getCampaignMask(level) {
	const spec = getCampaignLevelSpec(level);
	const cached = maskCache.get(spec.level);
	if (cached) return cached;
	const mask = buildShapeMask(spec.shapeId, spec.rows, spec.cols, spec.exactMask);
	maskCache.set(spec.level, mask);
	return mask;
}
// src/game/shapes.ts
function countMaskCells(mask) {
	let total = 0;
	for (let r = 0; r < mask.length; r++) for (let c = 0; c < mask[r].length; c++) if (mask[r][c]) total++;
	return total;
}
function getShapeDefinition(level) {
	const safe = Math.max(1, Math.min(100, Math.floor(level)));
	const spec = getCampaignLevelSpec(safe);
	const mask = getCampaignMask(safe);
	return {
		level: spec.level,
		name: spec.name,
		rows: spec.rows,
		cols: spec.cols,
		mask,
		minTailExtra: spec.minTailExtra,
		maxTailExtra: spec.maxTailExtra,
		hintText: spec.hintText
	};
}
function getLevelList(count = 100) {
	const safeCount = Math.max(1, Math.min(100, Math.floor(count)));
	return CAMPAIGN_LEVELS.slice(0, safeCount).map((spec) => ({
		level: spec.level,
		name: spec.name
	}));
}
getLevelList(100);
export { getCampaignMask as a, SHAPE_BLUEPRINTS as c, BOARD_COLORS as d, ORTHO_DIRS as f, getCampaignLevelSpec as i, buildShapeMask as l, createLucideIcon as m, getShapeDefinition as n, getChapterLevels as o, VIVID_PALETTE as p, CHAPTERS as r, ALL_SHAPE_IDS as s, countMaskCells as t, isMaskConnected as u };
