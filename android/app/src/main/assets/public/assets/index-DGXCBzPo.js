const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AchievementsScreen-B0_xP5en.js","assets/rolldown-runtime-C78Zp_UF.js","assets/vendor-react-P5EPoZ_V.js","assets/circle-check-DaR_Sn5x.js","assets/shapes-eGlvJrOP.js","assets/lock-CB3hrpe3.js","assets/DailyPuzzleScreen-DZjo947O.js","assets/daily-Bmwzo5Eu.js","assets/runtimeGenerator-CRgGxBcr.js","assets/snakeGenerator-DWDd_sEt.js","assets/ShapeThumbnail-B6TpTYUh.js","assets/FreePlaySetupScreen-Dc6eoN2k.js","assets/LevelDrawer--KDPORyw.js","assets/progression-jSeQUHZb.js","assets/PlayerProfileScreen-xMnGIpmb.js","assets/SettingsModal-q4Ixp1xT.js","assets/storage-DAO3APln.js","assets/StatisticsScreen-CFKCEmB6.js","assets/StatusModal-BNegAejd.js"])))=>i.map(i=>d[i]);
import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { n as require_client, r as require_react, t as require_jsx_runtime } from "./vendor-react-P5EPoZ_V.js";
import { c as SHAPE_BLUEPRINTS, d as BOARD_COLORS, m as createLucideIcon, p as VIVID_PALETTE, r as CHAPTERS } from "./shapes-eGlvJrOP.js";
import { a as createTitleSnakePreview, c as getAdaptiveSlitherDurationMs, d as isSnakePathClear, l as getClearableSnakes, o as findSnakeBlockerInfo, r as buildOccupancyFromSnakes, s as generateSnakeLevel, u as getSlitherPitch } from "./snakeGenerator-DWDd_sEt.js";
import { _ as sanitizeNonNegativeInt, a as createDefaultProgression, c as getCampaignProgress, d as getSectionForLevel, f as getSectionRange, h as isSectionComplete, i as completeCampaignLevel, l as getChapterProgress, n as clampCampaignLevel, o as createDefaultSettings, p as isCampaignComplete, s as detectSectionUnlock } from "./progression-jSeQUHZb.js";
import { c as isValidUtcDateKey, i as generateDailyPuzzle, n as computeDailyStreaks, s as getUtcDateKey } from "./daily-Bmwzo5Eu.js";
import { a as resetAllGameData, c as safeSet$1, i as loadAppState, l as saveProgression, n as PHASE06_STORAGE_KEYS, o as safeGet$1, r as getBrowserStorage$1, s as safeParseJson$1, u as saveSettings } from "./storage-DAO3APln.js";
import { a as createFreshRuntimeSeed, o as generateRuntimePuzzle, s as generateRuntimePuzzleAsync } from "./runtimeGenerator-CRgGxBcr.js";
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts).catch(() => {});
	}
})();
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowRight = createLucideIcon("arrow-right", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "m12 5 7 7-7 7",
	key: "xquz4c"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Award = createLucideIcon("award", [["path", {
	d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
	key: "1yiouv"
}], ["circle", {
	cx: "12",
	cy: "8",
	r: "6",
	key: "1vp47v"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Calendar = createLucideIcon("calendar", [
	["path", {
		d: "M8 2v4",
		key: "1cmpym"
	}],
	["path", {
		d: "M16 2v4",
		key: "4m81vk"
	}],
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "4",
		rx: "2",
		key: "1hopcy"
	}],
	["path", {
		d: "M3 10h18",
		key: "8toen8"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Check = createLucideIcon("check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronLeft = createLucideIcon("chevron-left", [["path", {
	d: "m15 18-6-6 6-6",
	key: "1wnfg3"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronRight = createLucideIcon("chevron-right", [["path", {
	d: "m9 18 6-6-6-6",
	key: "mthhwq"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Compass = createLucideIcon("compass", [["path", {
	d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
	key: "9ktpf1"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Crown = createLucideIcon("crown", [["path", {
	d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
	key: "1vdc57"
}], ["path", {
	d: "M5 21h14",
	key: "11awu3"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Flag = createLucideIcon("flag", [["path", {
	d: "M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528",
	key: "1jaruq"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Flame = createLucideIcon("flame", [["path", {
	d: "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",
	key: "1slcih"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Heart = createLucideIcon("heart", [["path", {
	d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
	key: "mvr1a0"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Layers = createLucideIcon("layers", [
	["path", {
		d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
		key: "zw3jo"
	}],
	["path", {
		d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
		key: "1wduqc"
	}],
	["path", {
		d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
		key: "kqbvx6"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LayoutGrid = createLucideIcon("layout-grid", [
	["rect", {
		width: "7",
		height: "7",
		x: "3",
		y: "3",
		rx: "1",
		key: "1g98yp"
	}],
	["rect", {
		width: "7",
		height: "7",
		x: "14",
		y: "3",
		rx: "1",
		key: "6d4xhi"
	}],
	["rect", {
		width: "7",
		height: "7",
		x: "14",
		y: "14",
		rx: "1",
		key: "nxv5o0"
	}],
	["rect", {
		width: "7",
		height: "7",
		x: "3",
		y: "14",
		rx: "1",
		key: "1bb6yr"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Leaf = createLucideIcon("leaf", [["path", {
	d: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",
	key: "nnexq3"
}], ["path", {
	d: "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",
	key: "mt58a7"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Lightbulb = createLucideIcon("lightbulb", [
	["path", {
		d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
		key: "1gvzjb"
	}],
	["path", {
		d: "M9 18h6",
		key: "x1upvd"
	}],
	["path", {
		d: "M10 22h4",
		key: "ceow96"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Maximize2 = createLucideIcon("maximize-2", [
	["path", {
		d: "M15 3h6v6",
		key: "1q9fwt"
	}],
	["path", {
		d: "m21 3-7 7",
		key: "1l2asr"
	}],
	["path", {
		d: "m3 21 7-7",
		key: "tjx5ai"
	}],
	["path", {
		d: "M9 21H3v-6",
		key: "wtvkvv"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Play = createLucideIcon("play", [["path", {
	d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
	key: "10ikf1"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Puzzle = createLucideIcon("puzzle", [["path", {
	d: "M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z",
	key: "w46dr5"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Rocket = createLucideIcon("rocket", [
	["path", {
		d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",
		key: "m3kijz"
	}],
	["path", {
		d: "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",
		key: "1fmvmk"
	}],
	["path", {
		d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",
		key: "1f8sc4"
	}],
	["path", {
		d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",
		key: "qeys4"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var RotateCcw = createLucideIcon("rotate-ccw", [["path", {
	d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
	key: "1357e3"
}], ["path", {
	d: "M3 3v5h5",
	key: "1xhq8a"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Settings = createLucideIcon("settings", [["path", {
	d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
	key: "1i5ecw"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "3",
	key: "1v7zrd"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Shapes = createLucideIcon("shapes", [
	["path", {
		d: "M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z",
		key: "1bo67w"
	}],
	["rect", {
		x: "3",
		y: "14",
		width: "7",
		height: "7",
		rx: "1",
		key: "1bkyp8"
	}],
	["circle", {
		cx: "17.5",
		cy: "17.5",
		r: "3.5",
		key: "w3z12y"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Shield = createLucideIcon("shield", [["path", {
	d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
	key: "oel41y"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Shuffle = createLucideIcon("shuffle", [
	["path", {
		d: "m18 14 4 4-4 4",
		key: "10pe0f"
	}],
	["path", {
		d: "m18 2 4 4-4 4",
		key: "pucp1d"
	}],
	["path", {
		d: "M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",
		key: "1ailkh"
	}],
	["path", {
		d: "M2 6h1.972a4 4 0 0 1 3.6 2.2",
		key: "km57vx"
	}],
	["path", {
		d: "M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",
		key: "os18l9"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Sparkles = createLucideIcon("sparkles", [
	["path", {
		d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
		key: "1s2grr"
	}],
	["path", {
		d: "M20 2v4",
		key: "1rf3ol"
	}],
	["path", {
		d: "M22 4h-4",
		key: "gwowj6"
	}],
	["circle", {
		cx: "4",
		cy: "20",
		r: "2",
		key: "6kqj1y"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Star = createLucideIcon("star", [["path", {
	d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
	key: "r04s7s"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Trophy = createLucideIcon("trophy", [
	["path", {
		d: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978",
		key: "1n3hpd"
	}],
	["path", {
		d: "M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978",
		key: "rfe1zi"
	}],
	["path", {
		d: "M18 9h1.5a1 1 0 0 0 0-5H18",
		key: "7xy6bh"
	}],
	["path", {
		d: "M4 22h16",
		key: "57wxv0"
	}],
	["path", {
		d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z",
		key: "1mhfuq"
	}],
	["path", {
		d: "M6 9H4.5a1 1 0 0 1 0-5H6",
		key: "tex48p"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Wind = createLucideIcon("wind", [
	["path", {
		d: "M12.8 19.6A2 2 0 1 0 14 16H2",
		key: "148xed"
	}],
	["path", {
		d: "M17.5 8a2.5 2.5 0 1 1 2 4H2",
		key: "1u4tom"
	}],
	["path", {
		d: "M9.8 4.4A2 2 0 1 1 11 8H2",
		key: "75valh"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var X = createLucideIcon("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Zap = createLucideIcon("zap", [["path", {
	d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
	key: "1xq2db"
}]]);
// src/components/AchievementIcon.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_client = require_client();
var import_jsx_runtime = require_jsx_runtime();
function AchievementGlyph({ icon, className = "h-5 w-5" }) {
	switch (icon) {
		case "flag": return /* @__PURE__ */ import_jsx_runtime.jsx(Flag, { className });
		case "award": return /* @__PURE__ */ import_jsx_runtime.jsx(Award, { className });
		case "compass": return /* @__PURE__ */ import_jsx_runtime.jsx(Compass, { className });
		case "layers": return /* @__PURE__ */ import_jsx_runtime.jsx(Layers, { className });
		case "crown": return /* @__PURE__ */ import_jsx_runtime.jsx(Crown, { className });
		case "heart": return /* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className });
		case "shield": return /* @__PURE__ */ import_jsx_runtime.jsx(Shield, { className });
		case "lightbulb": return /* @__PURE__ */ import_jsx_runtime.jsx(Lightbulb, { className });
		case "zap": return /* @__PURE__ */ import_jsx_runtime.jsx(Zap, { className });
		case "puzzle": return /* @__PURE__ */ import_jsx_runtime.jsx(Puzzle, { className });
		case "flame": return /* @__PURE__ */ import_jsx_runtime.jsx(Flame, { className });
		case "calendar": return /* @__PURE__ */ import_jsx_runtime.jsx(Calendar, { className });
		case "leaf": return /* @__PURE__ */ import_jsx_runtime.jsx(Leaf, { className });
		case "wind": return /* @__PURE__ */ import_jsx_runtime.jsx(Wind, { className });
		case "sparkles": return /* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className });
		case "shapes": return /* @__PURE__ */ import_jsx_runtime.jsx(Shapes, { className });
		default: return /* @__PURE__ */ import_jsx_runtime.jsx(Trophy, { className });
	}
}
function PlayerAvatarGlyph({ avatarId, className = "h-6 w-6" }) {
	switch (avatarId) {
		case "star": return /* @__PURE__ */ import_jsx_runtime.jsx(Star, { className });
		case "flame": return /* @__PURE__ */ import_jsx_runtime.jsx(Flame, { className });
		case "leaf": return /* @__PURE__ */ import_jsx_runtime.jsx(Leaf, { className });
		case "crown": return /* @__PURE__ */ import_jsx_runtime.jsx(Crown, { className });
		case "rocket": return /* @__PURE__ */ import_jsx_runtime.jsx(Rocket, { className });
		default: return /* @__PURE__ */ import_jsx_runtime.jsx(Compass, { className });
	}
}
// src/components/AchievementToast.tsx
var TOAST_AUTO_DISMISS_MS = 3200;
function AchievementToast({ achievement, remainingQueueCount, reducedMotion, onDismiss }) {
	import_react.useEffect(() => {
		if (!achievement) return;
		const timer = window.setTimeout(onDismiss, TOAST_AUTO_DISMISS_MS);
		return () => window.clearTimeout(timer);
	}, [achievement, onDismiss]);
	if (!achievement) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "pointer-events-none fixed inset-x-0 top-0 z-[85] flex justify-center px-3",
		style: { paddingTop: "max(0.75rem, env(safe-area-inset-top))" },
		"aria-live": "polite",
		"data-testid": "achievement-toast-container",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			role: "status",
			"data-testid": "achievement-toast",
			className: `pointer-events-auto flex w-full max-w-[368px] items-center gap-3 rounded-2xl border border-[#FDE68A] bg-white/98 px-3.5 py-2.5 shadow-[0_14px_34px_rgba(180,83,9,0.16)] ${reducedMotion ? "" : "af-banner-pop"}`,
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFFBEB] text-[#D97706]",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(AchievementGlyph, {
						icon: achievement.icon,
						className: "h-5 w-5"
					})
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "min-w-0 flex-1 text-left",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-1.5 text-[10px] font-extrabold tracking-wide text-[#B45309] uppercase",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Achievement Unlocked!" }), remainingQueueCount > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "text-[#7A8294] tabular-nums",
								children: [
									"+",
									remainingQueueCount,
									" more"
								]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "truncate text-sm font-black text-[#141418]",
							"data-testid": "achievement-toast-title",
							children: achievement.name
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "truncate text-[11px] font-medium text-[#5B6272]",
							children: achievement.description
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: onDismiss,
					"aria-label": "Dismiss achievement notification",
					"data-testid": "achievement-toast-dismiss",
					className: "flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#7A8294] transition-colors hover:bg-[#F7F9FC] hover:text-[#141418]",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-4 w-4" })
				})
			]
		})
	});
}
// src/components/HeartIcons.tsx
var HeartRow = import_react.memo(function HeartRow({ hearts, maxHearts, justLostIndex, highlightTutorial = false }) {
	const lowHealth = hearts === 1;
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: `flex items-center justify-center gap-1.5 rounded-full px-2 py-1 transition-colors duration-200 ${highlightTutorial ? "bg-[#FFF1F2] ring-2 ring-[#F43F5E]/55" : lowHealth ? "border border-[#FECDD3] bg-[#FFF1F2]/90" : "border border-transparent"}`,
		role: "status",
		"aria-label": `${hearts} of ${maxHearts} hearts remaining`,
		"data-testid": "hearts-row",
		"data-low-health": lowHealth ? "1" : "0",
		children: Array.from({ length: maxHearts }, (_, idx) => {
			const alive = idx < hearts;
			return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
				viewBox: "0 0 24 24",
				width: "22",
				height: "22",
				className: `shrink-0 transition-transform duration-200 ${justLostIndex === idx ? "cw-heart-lost" : alive ? "scale-100" : "scale-95"}`,
				"aria-hidden": "true",
				"data-alive": alive ? "1" : "0",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M12 20.6l-1.35-1.22C5.4 14.62 2 11.54 2 7.75 2 4.72 4.42 2.4 7.4 2.4c1.72 0 3.36.8 4.6 2.08C13.24 3.2 14.88 2.4 16.6 2.4 19.58 2.4 22 4.72 22 7.75c0 3.79-3.4 6.87-8.65 11.63L12 20.6z",
					fill: alive ? "#E11D48" : "#E2E6F0",
					stroke: alive ? "#9F1239" : "#C5CCD9",
					strokeWidth: "1.4",
					strokeLinejoin: "round",
					style: { transition: "fill 180ms ease, stroke 180ms ease" }
				}), alive && /* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M6.2 8.2c0-1.65 1.25-2.95 2.8-3.05",
					fill: "none",
					stroke: "rgba(255,255,255,0.68)",
					strokeWidth: "1.6",
					strokeLinecap: "round"
				})]
			}, idx);
		})
	});
});
// src/game/quality.ts
var VISUAL_QUALITY_PROFILES = {
	high: {
		tier: "high",
		particleDprCap: 2,
		tileBurstDots: 8,
		confettiCount: 54,
		allowBackdropBlur: true,
		allowAmbientDrift: true
	},
	balanced: {
		tier: "balanced",
		particleDprCap: 1.5,
		tileBurstDots: 5,
		confettiCount: 32,
		allowBackdropBlur: true,
		allowAmbientDrift: true
	},
	low: {
		tier: "low",
		particleDprCap: 1,
		tileBurstDots: 3,
		confettiCount: 18,
		allowBackdropBlur: false,
		allowAmbientDrift: false
	}
};
var SLOW_FRAME_THRESHOLD_MS = 28;
var FAST_FRAME_THRESHOLD_MS = 18.5;
var SPIKE_IGNORE_MS = 120;
var DOWNGRADE_CONSECUTIVE_FRAMES = 6;
var UPGRADE_CONSECUTIVE_FRAMES = 90;
var DOWNGRADE_COOLDOWN_MS = 2500;
var UPGRADE_COOLDOWN_MS = 8e3;
var currentTier = "high";
var consecutiveSlow = 0;
var consecutiveFast = 0;
var lastTransitionMs = -1e4;
var listeners = /* @__PURE__ */ new Set();
function syncDocumentQualityAttr(tier) {
	if (typeof document !== "undefined" && document.documentElement) document.documentElement.dataset.visualQuality = tier;
}
function setTierInternal(next, nowMs) {
	if (next === currentTier) return false;
	currentTier = next;
	consecutiveSlow = 0;
	consecutiveFast = 0;
	lastTransitionMs = nowMs;
	syncDocumentQualityAttr(next);
	listeners.forEach((cb) => {
		try {
			cb(next);
		} catch {}
	});
	return true;
}
function getVisualQualityProfile(tier = currentTier) {
	return VISUAL_QUALITY_PROFILES[tier];
}
function subscribeVisualQuality(listener) {
	listeners.add(listener);
	syncDocumentQualityAttr(currentTier);
	return () => {
		listeners.delete(listener);
	};
}
/**
* Feeds measured animation-frame deltas from active canvas/board loops.
* Uses hysteresis and cooldowns to step quality cleanly without oscillation
* and ignores background-resume pauses (>120ms).
*/
function reportAnimationFrameDelta(frameMs, nowMs = typeof performance !== "undefined" ? performance.now() : Date.now()) {
	if (!Number.isFinite(frameMs) || frameMs <= 0 || frameMs > SPIKE_IGNORE_MS) return currentTier;
	if (typeof document !== "undefined" && document.hidden) return currentTier;
	if (frameMs >= SLOW_FRAME_THRESHOLD_MS) {
		consecutiveSlow += 1;
		consecutiveFast = 0;
		if (consecutiveSlow >= DOWNGRADE_CONSECUTIVE_FRAMES && nowMs - lastTransitionMs >= DOWNGRADE_COOLDOWN_MS) {
			if (currentTier === "high") setTierInternal("balanced", nowMs);
			else if (currentTier === "balanced") setTierInternal("low", nowMs);
		}
	} else if (frameMs <= FAST_FRAME_THRESHOLD_MS) {
		consecutiveFast += 1;
		consecutiveSlow = Math.max(0, consecutiveSlow - 1);
		if (currentTier !== "high" && consecutiveFast >= UPGRADE_CONSECUTIVE_FRAMES && nowMs - lastTransitionMs >= UPGRADE_COOLDOWN_MS) {
			if (currentTier === "low") setTierInternal("balanced", nowMs);
			else if (currentTier === "balanced") setTierInternal("high", nowMs);
		}
	} else consecutiveSlow = Math.max(0, consecutiveSlow - 1);
	return currentTier;
}
// src/components/ParticleLayer.tsx
var POOL_SIZE = 160;
var MAX_ACTIVE_PARTICLES = 140;
var ParticleLayer = import_react.forwardRef(function ParticleLayer(_, ref) {
	const canvasRef = import_react.useRef(null);
	const ctxRef = import_react.useRef(null);
	const poolRef = import_react.useRef([]);
	const activeCountRef = import_react.useRef(0);
	const rafRef = import_react.useRef(null);
	const lastTimeRef = import_react.useRef(0);
	const sizeRef = import_react.useRef({
		w: 0,
		h: 0
	});
	const stopLoop = () => {
		if (rafRef.current !== null) {
			cancelAnimationFrame(rafRef.current);
			rafRef.current = null;
		}
		const ctx = ctxRef.current;
		if (ctx) {
			ctx.globalAlpha = 1;
			ctx.clearRect(0, 0, sizeRef.current.w, sizeRef.current.h);
		}
	};
	import_react.useEffect(() => {
		poolRef.current = Array.from({ length: POOL_SIZE }, () => ({
			active: false,
			kind: "dot",
			x: 0,
			y: 0,
			vx: 0,
			vy: 0,
			gravity: 0,
			drag: .96,
			size: 4,
			color: "#10B981",
			alpha: 1,
			life: 0,
			maxLife: .5,
			rot: 0,
			vRot: 0
		}));
		const resize = () => {
			const canvas = canvasRef.current;
			if (!canvas) return;
			const dprCap = getVisualQualityProfile().particleDprCap;
			const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
			const w = window.innerWidth;
			const h = window.innerHeight;
			sizeRef.current = {
				w,
				h
			};
			canvas.width = Math.floor(w * dpr);
			canvas.height = Math.floor(h * dpr);
			canvas.style.width = `${w}px`;
			canvas.style.height = `${h}px`;
			const ctx = canvas.getContext("2d");
			ctxRef.current = ctx;
			if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		};
		const handleVisibility = () => {
			if (document.hidden) {
				for (let i = 0; i < poolRef.current.length; i++) poolRef.current[i].active = false;
				activeCountRef.current = 0;
				stopLoop();
			}
		};
		resize();
		window.addEventListener("resize", resize);
		document.addEventListener("visibilitychange", handleVisibility);
		const unsubQuality = subscribeVisualQuality(() => {
			resize();
		});
		return () => {
			window.removeEventListener("resize", resize);
			document.removeEventListener("visibilitychange", handleVisibility);
			unsubQuality();
			stopLoop();
		};
	}, []);
	const ensureLoop = () => {
		if (rafRef.current !== null || document.hidden) return;
		lastTimeRef.current = performance.now();
		const tick = (now) => {
			const rawDtMs = now - lastTimeRef.current;
			lastTimeRef.current = now;
			if (rawDtMs > 0 && rawDtMs < 120) reportAnimationFrameDelta(rawDtMs, now);
			const dt = Math.min(.05, Math.max(.001, rawDtMs / 1e3));
			const ctx = ctxRef.current;
			if (!ctx || document.hidden) {
				rafRef.current = null;
				return;
			}
			const { w, h } = sizeRef.current;
			ctx.globalAlpha = 1;
			ctx.clearRect(0, 0, w, h);
			let aliveCount = 0;
			const pool = poolRef.current;
			for (let i = 0; i < pool.length; i++) {
				const p = pool[i];
				if (!p.active) continue;
				p.life += dt;
				if (p.life >= p.maxLife) {
					p.active = false;
					continue;
				}
				aliveCount++;
				const t = p.life / p.maxLife;
				if (p.kind === "ring") {
					const radius = p.size + t * 24;
					ctx.globalAlpha = (1 - t) * .44;
					ctx.strokeStyle = p.color;
					ctx.lineWidth = Math.max(1, 2.8 * (1 - t));
					ctx.beginPath();
					ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
					ctx.stroke();
					continue;
				}
				const dragFactor = Math.pow(p.drag, dt * 60);
				p.vx *= dragFactor;
				p.vy = p.vy * dragFactor + p.gravity * dt;
				p.x += p.vx * dt;
				p.y += p.vy * dt;
				p.rot += p.vRot * dt;
				const alpha = Math.max(0, 1 - t * t);
				if (p.kind === "dot") {
					const r = Math.max(.8, p.size * (1 - t * .45));
					ctx.globalAlpha = alpha;
					ctx.fillStyle = p.color;
					ctx.beginPath();
					ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
					ctx.fill();
				} else {
					ctx.save();
					ctx.globalAlpha = alpha;
					ctx.translate(p.x, p.y);
					ctx.rotate(p.rot);
					ctx.fillStyle = p.color;
					ctx.fillRect(-p.size * .62, -p.size * .32, p.size * 1.24, p.size * .64);
					ctx.restore();
				}
			}
			ctx.globalAlpha = 1;
			activeCountRef.current = aliveCount;
			if (aliveCount > 0) rafRef.current = requestAnimationFrame(tick);
			else {
				ctx.clearRect(0, 0, w, h);
				rafRef.current = null;
			}
		};
		rafRef.current = requestAnimationFrame(tick);
	};
	const acquireSlot = () => {
		if (activeCountRef.current >= MAX_ACTIVE_PARTICLES) return null;
		const pool = poolRef.current;
		for (let i = 0; i < pool.length; i++) if (!pool[i].active) {
			pool[i].active = true;
			activeCountRef.current += 1;
			return pool[i];
		}
		return null;
	};
	import_react.useImperativeHandle(ref, () => ({
		burstTile(x, y, color) {
			if (document.hidden) return;
			const ring = acquireSlot();
			if (ring) {
				ring.kind = "ring";
				ring.x = x;
				ring.y = y;
				ring.vx = 0;
				ring.vy = 0;
				ring.gravity = 0;
				ring.drag = .94;
				ring.size = 9;
				ring.color = color;
				ring.alpha = 1;
				ring.life = 0;
				ring.maxLife = .3;
				ring.rot = 0;
				ring.vRot = 0;
			}
			const dotCount = getVisualQualityProfile().tileBurstDots;
			for (let i = 0; i < dotCount; i++) {
				const p = acquireSlot();
				if (!p) break;
				const angle = Math.PI * 2 * i / dotCount + (Math.random() - .5) * .42;
				const speed = 70 + Math.random() * 115;
				p.kind = "dot";
				p.x = x;
				p.y = y;
				p.vx = Math.cos(angle) * speed;
				p.vy = Math.sin(angle) * speed;
				p.gravity = 110;
				p.drag = .9;
				p.size = 2.6 + Math.random() * 2.2;
				p.color = color;
				p.alpha = 1;
				p.life = 0;
				p.maxLife = .3 + Math.random() * .14;
				p.rot = 0;
				p.vRot = 0;
			}
			ensureLoop();
		},
		burstConfetti() {
			if (document.hidden) return;
			const { w, h } = sizeRef.current;
			const cx = (w || window.innerWidth) * .5;
			const sideOffset = Math.min(180, (w || window.innerWidth) * .24);
			const topY = (h || window.innerHeight) * .34;
			const total = getVisualQualityProfile().confettiCount;
			for (let i = 0; i < total; i++) {
				const p = acquireSlot();
				if (!p) break;
				const side = i % 2 === 0 ? -1 : 1;
				const originX = cx + side * (sideOffset + (Math.random() - .5) * 30);
				const originY = topY + (Math.random() - .5) * 36;
				const outward = side * (.52 + Math.random() * .7);
				const speed = 200 + Math.random() * 260;
				p.kind = "confetti";
				p.x = originX;
				p.y = originY;
				p.vx = outward * speed;
				p.vy = -(.62 + Math.random() * .42) * speed;
				p.gravity = 540;
				p.drag = .975;
				p.size = 4.8 + Math.random() * 3.6;
				p.color = VIVID_PALETTE[i % VIVID_PALETTE.length];
				p.alpha = 1;
				p.life = 0;
				p.maxLife = .95 + Math.random() * .55;
				p.rot = Math.random() * Math.PI * 2;
				p.vRot = (Math.random() - .5) * 13;
			}
			ensureLoop();
		},
		clear() {
			for (let i = 0; i < poolRef.current.length; i++) poolRef.current[i].active = false;
			activeCountRef.current = 0;
			stopLoop();
		}
	}));
	return /* @__PURE__ */ import_jsx_runtime.jsx("canvas", {
		ref: canvasRef,
		className: "pointer-events-none fixed inset-0 z-40",
		"aria-hidden": "true"
	});
});
// src/game/camera.ts
/** Normalized zoom factor bounds relative to the auto-fitted board scale. */
var MIN_ZOOM = .85;
/**
* Clamps any zoom candidate strictly into [MIN_ZOOM, MAX_ZOOM] and guards
* against NaN / Infinity / invalid values.
*/
function clampCameraZoom(zoom, minZoom = MIN_ZOOM, maxZoom = 3) {
	const safeMin = Number.isFinite(minZoom) ? minZoom : MIN_ZOOM;
	const safeMax = Number.isFinite(maxZoom) ? Math.max(safeMin, maxZoom) : 3;
	if (!Number.isFinite(zoom)) return 1;
	return Math.max(safeMin, Math.min(safeMax, zoom));
}
/**
* Computes exact pixel bounds around active mask cells including stroke width,
* arrowhead tip protrusion, and hint-halo clearance so zero arrows clip at fit scale.
*/
function computeActiveBoardBounds(rows, cols, mask, cellSize, pad, edgeAllowance = cellSize * .24) {
	let minR = rows;
	let maxR = -1;
	let minC = cols;
	let maxC = -1;
	for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (mask[r]?.[c]) {
		if (r < minR) minR = r;
		if (r > maxR) maxR = r;
		if (c < minC) minC = c;
		if (c > maxC) maxC = c;
	}
	if (maxR < minR || maxC < minC) {
		minR = 0;
		maxR = Math.max(0, rows - 1);
		minC = 0;
		maxC = Math.max(0, cols - 1);
	}
	const minX = pad + minC * cellSize - edgeAllowance;
	const minY = pad + minR * cellSize - edgeAllowance;
	const maxX = pad + (maxC + 1) * cellSize + edgeAllowance;
	const maxY = pad + (maxR + 1) * cellSize + edgeAllowance;
	const width = Math.max(cellSize, maxX - minX);
	const height = Math.max(cellSize, maxY - minY);
	return {
		minX,
		minY,
		maxX,
		maxY,
		width,
		height,
		centerX: minX + width / 2,
		centerY: minY + height / 2
	};
}
/**
* Computes exact aspect-preserving scale so the complete board bounds fit inside
* the unobstructed central viewport: fitScale = min(availableWidth / boundsWidth, availableHeight / boundsHeight).
*/
function computeFitScale(viewportW, viewportH, boundsWidth, boundsHeight, safePadX = 16, safePadY = 16, maxScale = 1.65) {
	if (viewportW <= 0 || viewportH <= 0 || boundsWidth <= 0 || boundsHeight <= 0) return 1;
	const availW = Math.max(48, viewportW - safePadX * 2);
	const availH = Math.max(48, viewportH - safePadY * 2);
	const raw = Math.min(availW / boundsWidth, availH / boundsHeight);
	return Math.max(.18, Math.min(maxScale, raw));
}
/**
* Computes the fitted camera state that centers active silhouette bounds at (0, 0)
* inside the viewport at default zoom (1.0).
*/
function computeFittedCamera(boardW, boardH, bounds, fitScale) {
	const safeScale = Number.isFinite(fitScale) && fitScale > 0 ? fitScale : 1;
	return {
		zoom: 1,
		x: (boardW / 2 - bounds.centerX) * safeScale,
		y: (boardH / 2 - bounds.centerY) * safeScale
	};
}
/**
* Computes the bounded camera pan limits for a given zoom factor so the puzzle
* stays cleanly centered at fit scale (zoom <= 1.005) and remains smoothly
* pannable without drifting off-screen when zoomed in up to MAX_ZOOM (3.0x).
*/
function clampCameraPan(zoom, x, y, viewportW, viewportH, fitScale, boundsWidth, boundsHeight, fittedX, fittedY, minZoom = MIN_ZOOM, maxZoom = 3) {
	const safeZoom = clampCameraZoom(zoom, minZoom, maxZoom);
	const safeFittedX = Number.isFinite(fittedX) ? fittedX : 0;
	const safeFittedY = Number.isFinite(fittedY) ? fittedY : 0;
	const originX = safeFittedX * safeZoom;
	const originY = safeFittedY * safeZoom;
	if (safeZoom <= 1.005 || viewportW <= 0 || viewportH <= 0 || fitScale <= 0) return {
		zoom: safeZoom,
		x: originX,
		y: originY
	};
	const effScale = fitScale * safeZoom;
	const renderedW = boundsWidth * effScale;
	const renderedH = boundsHeight * effScale;
	const edgeComfort = 24;
	const maxPanX = renderedW > viewportW ? (renderedW - viewportW) / 2 + edgeComfort : 0;
	const maxPanY = renderedH > viewportH ? (renderedH - viewportH) / 2 + edgeComfort : 0;
	const safeX = Number.isFinite(x) ? x : originX;
	const safeY = Number.isFinite(y) ? y : originY;
	return {
		zoom: safeZoom,
		x: Math.max(originX - maxPanX, Math.min(originX + maxPanX, safeX)),
		y: Math.max(originY - maxPanY, Math.min(originY + maxPanY, safeY))
	};
}
/**
* Returns true when the camera is zoomed or panned meaningfully away from default Fit View.
*/
function isCameraMovedFromFit(cam, fitted, zoomEpsilon = .015, panEpsilon = 4) {
	return Math.abs(cam.zoom - 1) > zoomEpsilon || Math.abs(cam.x - fitted.x) > panEpsilon || Math.abs(cam.y - fitted.y) > panEpsilon;
}
/**
* Computes wheel zoom step around the pointer's viewport-center offset (anchorX, anchorY),
* clamped cleanly into [MIN_ZOOM, MAX_ZOOM] and returned relative to the focal anchor.
*/
function computeCursorZoom(prev, fittedX, fittedY, deltaY, minZoom = MIN_ZOOM, maxZoom = 3, anchorX = 0, anchorY = 0) {
	const factor = deltaY < 0 ? 1.12 : 1 / 1.12;
	const baseZoom = clampCameraZoom(prev.zoom, minZoom, maxZoom);
	const nextZoom = clampCameraZoom(baseZoom * factor, minZoom, maxZoom);
	const safeFittedX = Number.isFinite(fittedX) ? fittedX : 0;
	const safeFittedY = Number.isFinite(fittedY) ? fittedY : 0;
	if (nextZoom <= 1.005) return {
		zoom: nextZoom,
		x: safeFittedX * nextZoom,
		y: safeFittedY * nextZoom
	};
	const ratio = nextZoom / Math.max(.01, baseZoom);
	const safePrevX = Number.isFinite(prev.x) ? prev.x : safeFittedX * baseZoom;
	const safePrevY = Number.isFinite(prev.y) ? prev.y : safeFittedY * baseZoom;
	const safeAnchorX = Number.isFinite(anchorX) ? anchorX : 0;
	const safeAnchorY = Number.isFinite(anchorY) ? anchorY : 0;
	return {
		zoom: nextZoom,
		x: safeAnchorX - (safeAnchorX - safePrevX) * ratio,
		y: safeAnchorY - (safeAnchorY - safePrevY) * ratio
	};
}
// src/game/snakeGeometry.ts
function cellCenter(r, c, cellSize, pad) {
	return {
		x: pad + (c + .5) * cellSize,
		y: pad + (r + .5) * cellSize
	};
}
function buildRoundedPolylinePath(points, cornerRadius) {
	if (points.length === 0) return "";
	if (points.length === 1) return `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
	const parts = [`M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`];
	for (let i = 1; i < points.length - 1; i++) {
		const prev = points[i - 1];
		const curr = points[i];
		const next = points[i + 1];
		const v1x = curr.x - prev.x;
		const v1y = curr.y - prev.y;
		const len1 = Math.hypot(v1x, v1y);
		const v2x = next.x - curr.x;
		const v2y = next.y - curr.y;
		const len2 = Math.hypot(v2x, v2y);
		if (len1 < .001 || len2 < .001) {
			parts.push(`L ${curr.x.toFixed(2)} ${curr.y.toFixed(2)}`);
			continue;
		}
		const u1x = v1x / len1;
		const u1y = v1y / len1;
		const u2x = v2x / len2;
		const u2y = v2y / len2;
		if (u1x * u2x + u1y * u2y > .999) {
			parts.push(`L ${curr.x.toFixed(2)} ${curr.y.toFixed(2)}`);
			continue;
		}
		const r = Math.min(cornerRadius, len1 * .48, len2 * .48);
		const entryX = curr.x - u1x * r;
		const entryY = curr.y - u1y * r;
		const exitX = curr.x + u2x * r;
		const exitY = curr.y + u2y * r;
		parts.push(`L ${entryX.toFixed(2)} ${entryY.toFixed(2)}`);
		parts.push(`Q ${curr.x.toFixed(2)} ${curr.y.toFixed(2)} ${exitX.toFixed(2)} ${exitY.toFixed(2)}`);
	}
	const last = points[points.length - 1];
	parts.push(`L ${last.x.toFixed(2)} ${last.y.toFixed(2)}`);
	return parts.join(" ");
}
function buildSnakeBodyPath(snake, cellSize, pad, headPullback = .08) {
	const pts = snake.cells.map((cell) => cellCenter(cell.r, cell.c, cellSize, pad));
	if (pts.length >= 2 && headPullback > 0) {
		const last = pts[pts.length - 1];
		pts[pts.length - 1] = {
			x: last.x - snake.dc * cellSize * headPullback,
			y: last.y - snake.dr * cellSize * headPullback
		};
	}
	return buildRoundedPolylinePath(pts, cellSize * .28);
}
function getArrowheadPolygonPoints(cellSize) {
	const tipX = cellSize * .34;
	const backX = -cellSize * .16;
	const halfH = cellSize * .285;
	return `${tipX.toFixed(2)},0 ${backX.toFixed(2)},${(-halfH).toFixed(2)} ${backX.toFixed(2)},${halfH.toFixed(2)}`;
}
function getStaticArrowheadTransform(head, dr, dc, cellSize, pad) {
	const p = cellCenter(head.r, head.c, cellSize, pad);
	const angleDeg = Math.atan2(dr, dc) * 180 / Math.PI;
	return `translate(${p.x.toFixed(2)}, ${p.y.toFixed(2)}) rotate(${angleDeg.toFixed(2)})`;
}
function easeInOutCubic(t) {
	const x = Math.max(0, Math.min(1, t));
	return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}
function appendRoundedPolylineSamples(points, cornerRadius, outX, outY) {
	if (points.length === 0) return;
	outX.push(points[0].x);
	outY.push(points[0].y);
	if (points.length === 1) return;
	const Q_STEPS = 8;
	for (let i = 1; i < points.length - 1; i++) {
		const prev = points[i - 1];
		const curr = points[i];
		const next = points[i + 1];
		const v1x = curr.x - prev.x;
		const v1y = curr.y - prev.y;
		const len1 = Math.hypot(v1x, v1y);
		const v2x = next.x - curr.x;
		const v2y = next.y - curr.y;
		const len2 = Math.hypot(v2x, v2y);
		if (len1 < .001 || len2 < .001) {
			outX.push(curr.x);
			outY.push(curr.y);
			continue;
		}
		const u1x = v1x / len1;
		const u1y = v1y / len1;
		const u2x = v2x / len2;
		const u2y = v2y / len2;
		if (u1x * u2x + u1y * u2y > .999) {
			outX.push(curr.x);
			outY.push(curr.y);
			continue;
		}
		const r = Math.min(cornerRadius, len1 * .48, len2 * .48);
		const p0x = curr.x - u1x * r;
		const p0y = curr.y - u1y * r;
		const p2x = curr.x + u2x * r;
		const p2y = curr.y + u2y * r;
		outX.push(p0x);
		outY.push(p0y);
		for (let s = 1; s <= Q_STEPS; s++) {
			const t = s / Q_STEPS;
			const mt = 1 - t;
			const qx = mt * mt * p0x + 2 * mt * t * curr.x + t * t * p2x;
			const qy = mt * mt * p0y + 2 * mt * t * curr.y + t * t * p2y;
			outX.push(qx);
			outY.push(qy);
		}
	}
	const last = points[points.length - 1];
	outX.push(last.x);
	outY.push(last.y);
}
/**
* Pure mathematical sampler matching buildSnakeBodyPath / buildExtendedTrackPath
* arc-lengths and tangent angles without touching SVG DOM layout inside requestAnimationFrame.
*/
function buildSampledSnakeTrack(snake, cellSize, pad, exitDist, headPullback = .08) {
	const cornerRadius = cellSize * .28;
	const bodyPts = snake.cells.map((cell) => cellCenter(cell.r, cell.c, cellSize, pad));
	if (bodyPts.length >= 2 && headPullback > 0) {
		const last = bodyPts[bodyPts.length - 1];
		bodyPts[bodyPts.length - 1] = {
			x: last.x - snake.dc * cellSize * headPullback,
			y: last.y - snake.dr * cellSize * headPullback
		};
	}
	const bodyX = [];
	const bodyY = [];
	appendRoundedPolylineSamples(bodyPts, cornerRadius, bodyX, bodyY);
	let bodyLength = 0;
	for (let i = 1; i < bodyX.length; i++) bodyLength += Math.hypot(bodyX[i] - bodyX[i - 1], bodyY[i] - bodyY[i - 1]);
	bodyLength = Math.max(cellSize * .8, bodyLength);
	const extPts = snake.cells.map((cell) => cellCenter(cell.r, cell.c, cellSize, pad));
	const head = extPts[extPts.length - 1];
	extPts.push({
		x: head.x + snake.dc * exitDist,
		y: head.y + snake.dr * exitDist
	});
	const extX = [];
	const extY = [];
	appendRoundedPolylineSamples(extPts, cornerRadius, extX, extY);
	const count = extX.length;
	const xs = new Float64Array(count);
	const ys = new Float64Array(count);
	const cumDist = new Float64Array(count);
	let accum = 0;
	for (let i = 0; i < count; i++) {
		xs[i] = extX[i];
		ys[i] = extY[i];
		if (i > 0) accum += Math.hypot(xs[i] - xs[i - 1], ys[i] - ys[i - 1]);
		cumDist[i] = accum;
	}
	const headAngleDeg = Math.atan2(snake.dr, snake.dc) * 180 / Math.PI;
	const tailAngleDeg = count >= 2 ? Math.atan2(ys[1] - ys[0], xs[1] - xs[0]) * 180 / Math.PI : headAngleDeg;
	return {
		xs,
		ys,
		cumDist,
		count,
		bodyLength,
		totalLength: Math.max(bodyLength + exitDist * .5, accum),
		tailAngleDeg,
		headAngleDeg
	};
}
function evaluateTrackAtDistance(track, dist) {
	const { xs, ys, cumDist, count, headAngleDeg } = track;
	if (count === 0) return {
		x: 0,
		y: 0,
		angleDeg: headAngleDeg
	};
	if (count === 1) return {
		x: xs[0],
		y: ys[0],
		angleDeg: headAngleDeg
	};
	const maxD = cumDist[count - 1];
	const clamped = dist <= 0 ? 0 : dist >= maxD ? maxD : dist;
	let lo = 0;
	let hi = count - 1;
	while (lo + 1 < hi) {
		const mid = lo + hi >> 1;
		if (cumDist[mid] <= clamped) lo = mid;
		else hi = mid;
	}
	const d0 = cumDist[lo];
	const span = cumDist[hi] - d0;
	const t = span > 1e-6 ? (clamped - d0) / span : 0;
	const dx = xs[hi] - xs[lo];
	const dy = ys[hi] - ys[lo];
	return {
		x: xs[lo] + dx * t,
		y: ys[lo] + dy * t,
		angleDeg: Math.abs(dx) + Math.abs(dy) > 1e-6 ? Math.atan2(dy, dx) * 180 / Math.PI : headAngleDeg
	};
}
// src/components/SnakeBoard.tsx
var CELL = 40;
var PAD = 24;
var STROKE_WIDTH = CELL * .34;
var HIT_WIDTH = CELL * .86;
var EDGE_ALLOWANCE = CELL * .24;
var SVG_NS = "http://www.w3.org/2000/svg";
var DOT_RADIUS = 1.9;
var TAP_SLOP_PX = 7;
var snakeGeometryCache = /* @__PURE__ */ new WeakMap();
function getSnakeGeometry(snake) {
	const existing = snakeGeometryCache.get(snake);
	if (existing) return existing;
	const bodyD = buildSnakeBodyPath(snake, CELL, PAD, .08);
	const hitD = buildSnakeBodyPath(snake, CELL, PAD, 0);
	const head = snake.cells[snake.cells.length - 1];
	const headPt = cellCenter(head.r, head.c, CELL, PAD);
	const headAngle = Math.atan2(snake.dr, snake.dc) * 180 / Math.PI;
	const headTransform = getStaticArrowheadTransform(head, snake.dr, snake.dc, CELL, PAD);
	const hintArrowTransform = `translate(${(headPt.x + snake.dc * CELL * .54).toFixed(2)}, ${(headPt.y + snake.dr * CELL * .54).toFixed(2)}) rotate(${headAngle.toFixed(2)})`;
	const baseColor = VIVID_PALETTE[snake.colorIndex % VIVID_PALETTE.length];
	const dirLabel = snake.dr === -1 ? "up" : snake.dr === 1 ? "down" : snake.dc === 1 ? "right" : "left";
	const geom = {
		bodyD,
		hitD,
		headX: headPt.x,
		headY: headPt.y,
		headTransform,
		hintArrowTransform,
		baseColor,
		dirLabel
	};
	snakeGeometryCache.set(snake, geom);
	return geom;
}
function buildActiveDotsPath(rows, cols, mask) {
	const d2 = (DOT_RADIUS * 2).toFixed(2);
	const rStr = DOT_RADIUS.toFixed(2);
	const parts = [];
	for (let r = 0; r < rows; r++) {
		const rowMask = mask[r];
		if (!rowMask) continue;
		for (let c = 0; c < cols; c++) {
			if (!rowMask[c]) continue;
			const p = cellCenter(r, c, CELL, PAD);
			parts.push(`M${(p.x - DOT_RADIUS).toFixed(2)},${p.y.toFixed(2)}a${rStr},${rStr} 0 1,0 ${d2},0a${rStr},${rStr} 0 1,0 -${d2},0`);
		}
	}
	return parts.join("");
}
var SnakeArrowItem = import_react.memo(function SnakeArrowItem({ snake, arrowPoints, isHinted, isBumping, isBlocker, isTutorialClear, isTutorialBlocked, reducedMotion, onActivate }) {
	const geom = getSnakeGeometry(snake);
	const strokeColor = isHinted ? BOARD_COLORS.hint : geom.baseColor;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("g", {
		"data-snake-id": snake.id,
		"data-blocker-highlighted": isBlocker ? "1" : "0",
		className: "sm-snake-group",
		style: {
			opacity: isBumping ? 0 : 1,
			transition: "opacity 60ms linear"
		},
		children: [
			isBlocker && /* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: geom.bodyD,
				fill: "none",
				stroke: BOARD_COLORS.blocked,
				strokeWidth: 24.6,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				strokeOpacity: .34,
				className: "af-blocker-halo"
			}),
			isTutorialBlocked && /* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: geom.bodyD,
				fill: "none",
				stroke: "#F59E0B",
				strokeWidth: 25.6,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				className: "sm-hint-halo",
				"data-testid": "tutorial-blocked-halo"
			}),
			(isHinted || isTutorialClear) && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: geom.bodyD,
				fill: "none",
				stroke: BOARD_COLORS.hint,
				strokeWidth: 25.6,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				className: "sm-hint-halo"
			}), /* @__PURE__ */ import_jsx_runtime.jsx("g", {
				transform: geom.hintArrowTransform,
				className: "pointer-events-none",
				"data-testid": "hint-direction-indicator",
				children: /* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M -4 -5 L 3 0 L -4 5",
					fill: "none",
					stroke: BOARD_COLORS.hint,
					strokeWidth: "2.8",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})
			})] }),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: geom.bodyD,
				fill: "none",
				stroke: strokeColor,
				strokeWidth: STROKE_WIDTH,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				className: "sm-snake-body",
				style: { transition: "stroke 150ms ease" }
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
				points: arrowPoints,
				fill: strokeColor,
				transform: geom.headTransform,
				className: "sm-snake-head",
				style: { transition: "fill 150ms ease" }
			}),
			isTutorialClear && !reducedMotion && /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: geom.headX,
				cy: geom.headY,
				r: CELL * .42,
				fill: "none",
				stroke: BOARD_COLORS.hint,
				strokeWidth: "2.5",
				className: "af-tap-ring pointer-events-none",
				"data-testid": "tutorial-arrow-highlight"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: geom.hitD,
				fill: "none",
				stroke: "transparent",
				strokeWidth: HIT_WIDTH,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				role: "button",
				tabIndex: 0,
				"aria-label": `Arrow ${snake.id} pointing ${geom.dirLabel}`,
				style: {
					cursor: "pointer",
					outline: "none"
				},
				onClick: (e) => {
					e.stopPropagation();
					onActivate(snake, e.clientX, e.clientY);
				},
				onKeyDown: (e) => {
					if (e.key === "Enter" || e.key === " ") {
						e.preventDefault();
						const rect = e.target.getBoundingClientRect();
						onActivate(snake, rect.left + rect.width / 2, rect.top + rect.height / 2);
					}
				}
			})
		]
	});
});
var SnakeBoard = import_react.forwardRef(function SnakeBoard({ rows, cols, mask, snakes, hintSnakeId, tutorialHighlightId = null, tutorialHighlightKind = null, interactive = true, reducedMotion = false, boardKey, onTapSnake, onTransformChange, testId = "snake-board" }, ref) {
	const containerRef = import_react.useRef(null);
	const animLayerRef = import_react.useRef(null);
	const activeRafsRef = import_react.useRef(/* @__PURE__ */ new Set());
	const activeBlockedIdsRef = import_react.useRef(/* @__PURE__ */ new Set());
	const camRafRef = import_react.useRef(null);
	const suppressTimerRef = import_react.useRef(null);
	const wheelIdleTimerRef = import_react.useRef(null);
	const [viewport, setViewport] = import_react.useState({
		w: 0,
		h: 0,
		ready: false
	});
	const [cam, setCam] = import_react.useState({
		zoom: 1,
		x: 0,
		y: 0
	});
	const [isCameraAnimating, setIsCameraAnimating] = import_react.useState(false);
	const [isGestureActive, setIsGestureActive] = import_react.useState(false);
	const [bumpingIds, setBumpingIds] = import_react.useState([]);
	const [blockerHighlightIds, setBlockerHighlightIds] = import_react.useState([]);
	const camRef = import_react.useRef(cam);
	camRef.current = cam;
	const viewportRef = import_react.useRef(viewport);
	viewportRef.current = viewport;
	const boardW = cols * CELL + 48;
	const boardH = rows * CELL + 48;
	const activeBounds = import_react.useMemo(() => computeActiveBoardBounds(rows, cols, mask, CELL, PAD, EDGE_ALLOWANCE), [
		rows,
		cols,
		mask
	]);
	const activeBoundsRef = import_react.useRef(activeBounds);
	activeBoundsRef.current = activeBounds;
	const safePad = viewport.w < 380 ? 10 : 16;
	const fitScale = import_react.useMemo(() => computeFitScale(viewport.w, viewport.h, activeBounds.width, activeBounds.height, safePad, safePad, interactive ? 1.6 : 1.8), [
		viewport.w,
		viewport.h,
		activeBounds.width,
		activeBounds.height,
		safePad,
		interactive
	]);
	const fitScaleRef = import_react.useRef(fitScale);
	fitScaleRef.current = fitScale;
	const fittedCam = import_react.useMemo(() => computeFittedCamera(boardW, boardH, activeBounds, fitScale), [
		boardW,
		boardH,
		activeBounds,
		fitScale
	]);
	const fittedCamRef = import_react.useRef(fittedCam);
	fittedCamRef.current = fittedCam;
	const cancelCameraTransition = import_react.useCallback(() => {
		if (camRafRef.current !== null) {
			cancelAnimationFrame(camRafRef.current);
			camRafRef.current = null;
		}
		setIsCameraAnimating(false);
	}, []);
	const clampAgainstCurrentViewport = import_react.useCallback((next) => {
		const fitted = fittedCamRef.current;
		const vp = viewportRef.current;
		const bounds = activeBoundsRef.current;
		return clampCameraPan(next.zoom, next.x, next.y, vp.w, vp.h, fitScaleRef.current, bounds.width, bounds.height, fitted.x, fitted.y, MIN_ZOOM, 3);
	}, []);
	const applyCam = import_react.useCallback((next) => {
		const fitted = fittedCamRef.current;
		const clamped = clampAgainstCurrentViewport(next);
		camRef.current = clamped;
		setCam(clamped);
		onTransformChange?.(isCameraMovedFromFit(clamped, fitted));
	}, [clampAgainstCurrentViewport, onTransformChange]);
	const animateCameraTo = import_react.useCallback((target, durationMs = 180) => {
		cancelCameraTransition();
		const clampedTarget = clampAgainstCurrentViewport(target);
		if (reducedMotion || durationMs <= 0) {
			applyCam(clampedTarget);
			return;
		}
		const start = camRef.current;
		const t0 = performance.now();
		setIsCameraAnimating(true);
		const step = (now) => {
			const t = Math.min(1, (now - t0) / durationMs);
			const e = easeInOutCubic(t);
			const next = {
				zoom: start.zoom + (clampedTarget.zoom - start.zoom) * e,
				x: start.x + (clampedTarget.x - start.x) * e,
				y: start.y + (clampedTarget.y - start.y) * e
			};
			applyCam(next);
			if (t < 1) camRafRef.current = requestAnimationFrame(step);
			else {
				camRafRef.current = null;
				setIsCameraAnimating(false);
			}
		};
		camRafRef.current = requestAnimationFrame(step);
	}, [
		applyCam,
		cancelCameraTransition,
		clampAgainstCurrentViewport,
		reducedMotion
	]);
	import_react.useEffect(() => {
		const el = containerRef.current;
		if (!el) return;
		const measure = () => {
			const rect = el.getBoundingClientRect();
			if (rect.width > 0 && rect.height > 0) setViewport((prev) => prev.ready && Math.abs(prev.w - rect.width) < .5 && Math.abs(prev.h - rect.height) < .5 ? prev : {
				w: rect.width,
				h: rect.height,
				ready: true
			});
		};
		measure();
		const ro = new ResizeObserver(measure);
		ro.observe(el);
		return () => ro.disconnect();
	}, []);
	const prevKeyRef = import_react.useRef(boardKey);
	const prevFitRef = import_react.useRef({
		w: 0,
		h: 0
	});
	import_react.useEffect(() => {
		if (!viewport.ready) return;
		const keyChanged = prevKeyRef.current !== boardKey;
		const resized = Math.abs(prevFitRef.current.w - viewport.w) >= .5 || Math.abs(prevFitRef.current.h - viewport.h) >= .5;
		prevKeyRef.current = boardKey;
		prevFitRef.current = {
			w: viewport.w,
			h: viewport.h
		};
		if (keyChanged || !resized || !isCameraMovedFromFit(camRef.current, fittedCam)) {
			cancelCameraTransition();
			camRef.current = fittedCam;
			setCam(fittedCam);
			onTransformChange?.(false);
		} else applyCam(camRef.current);
	}, [
		applyCam,
		boardKey,
		cancelCameraTransition,
		fittedCam,
		onTransformChange,
		viewport.h,
		viewport.ready,
		viewport.w
	]);
	import_react.useEffect(() => {
		const rafs = activeRafsRef.current;
		return () => {
			cancelCameraTransition();
			rafs.forEach((id) => cancelAnimationFrame(id));
			rafs.clear();
			if (suppressTimerRef.current !== null) {
				window.clearTimeout(suppressTimerRef.current);
				suppressTimerRef.current = null;
			}
			if (wheelIdleTimerRef.current !== null) {
				window.clearTimeout(wheelIdleTimerRef.current);
				wheelIdleTimerRef.current = null;
			}
		};
	}, [cancelCameraTransition]);
	import_react.useEffect(() => {
		const el = containerRef.current;
		if (!el || !interactive) return;
		const handleWheel = (e) => {
			e.preventDefault();
			cancelCameraTransition();
			setIsGestureActive(true);
			if (wheelIdleTimerRef.current !== null) window.clearTimeout(wheelIdleTimerRef.current);
			wheelIdleTimerRef.current = window.setTimeout(() => {
				wheelIdleTimerRef.current = null;
				setIsGestureActive(false);
			}, 140);
			const rect = el.getBoundingClientRect();
			const anchorX = e.clientX - (rect.left + rect.width / 2);
			const anchorY = e.clientY - (rect.top + rect.height / 2);
			const fitted = fittedCamRef.current;
			const next = computeCursorZoom(camRef.current, fitted.x, fitted.y, e.deltaY, MIN_ZOOM, 3, anchorX, anchorY);
			applyCam(next);
		};
		el.addEventListener("wheel", handleWheel, { passive: false });
		return () => el.removeEventListener("wheel", handleWheel);
	}, [
		applyCam,
		cancelCameraTransition,
		interactive
	]);
	const clearAnimations = import_react.useCallback(() => {
		cancelCameraTransition();
		activeRafsRef.current.forEach((id) => cancelAnimationFrame(id));
		activeRafsRef.current.clear();
		activeBlockedIdsRef.current.clear();
		if (animLayerRef.current) while (animLayerRef.current.firstChild) animLayerRef.current.removeChild(animLayerRef.current.firstChild);
		setBumpingIds([]);
		setBlockerHighlightIds([]);
	}, [cancelCameraTransition]);
	const centerOnSnakePreservingZoom = import_react.useCallback((snake) => {
		const cur = camRef.current;
		if (cur.zoom <= 1.005) return;
		let minX = 1e400;
		let maxX = -1e400;
		let minY = 1e400;
		let maxY = -1e400;
		for (const cell of snake.cells) {
			const p = cellCenter(cell.r, cell.c, CELL, PAD);
			if (p.x < minX) minX = p.x;
			if (p.x > maxX) maxX = p.x;
			if (p.y < minY) minY = p.y;
			if (p.y > maxY) maxY = p.y;
		}
		const cx = (minX + maxX) / 2;
		const cy = (minY + maxY) / 2;
		const effScale = fitScaleRef.current * cur.zoom;
		const targetX = (boardW / 2 - cx) * effScale;
		const targetY = (boardH / 2 - cy) * effScale;
		animateCameraTo({
			zoom: cur.zoom,
			x: targetX,
			y: targetY
		}, 220);
	}, [
		animateCameraTo,
		boardH,
		boardW
	]);
	import_react.useImperativeHandle(ref, () => ({
		fitView() {
			animateCameraTo(fittedCamRef.current, 170);
		},
		zoomBy(factor) {
			if (!Number.isFinite(factor) || factor <= 0) return;
			cancelCameraTransition();
			const cur = camRef.current;
			const nextZoom = clampCameraZoom(cur.zoom * factor, MIN_ZOOM, 3);
			const ratio = nextZoom / Math.max(.01, cur.zoom);
			applyCam({
				zoom: nextZoom,
				x: cur.x * ratio,
				y: cur.y * ratio
			});
		},
		panToSnake(snake) {
			const cur = camRef.current;
			if (cur.zoom <= 1.005) return;
			const vp = viewportRef.current;
			const effScale = fitScaleRef.current * cur.zoom;
			let minSX = 1e400;
			let maxSX = -1e400;
			let minSY = 1e400;
			let maxSY = -1e400;
			for (const cell of snake.cells) {
				const p = cellCenter(cell.r, cell.c, CELL, PAD);
				const sx = vp.w / 2 + cur.x + (p.x - boardW / 2) * effScale;
				const sy = vp.h / 2 + cur.y + (p.y - boardH / 2) * effScale;
				if (sx < minSX) minSX = sx;
				if (sx > maxSX) maxSX = sx;
				if (sy < minSY) minSY = sy;
				if (sy > maxSY) maxSY = sy;
			}
			const margin = 36;
			if (!(maxSX >= margin && minSX <= vp.w - margin && maxSY >= margin && minSY <= vp.h - margin)) centerOnSnakePreservingZoom(snake);
		},
		clearAnimations,
		isBlockedAnimating(snakeId) {
			return activeBlockedIdsRef.current.has(snakeId);
		},
		animateSlitherOut(snake, color) {
			const layer = animLayerRef.current;
			if (!layer) return;
			const scale = Math.max(.3, fitScale * camRef.current.zoom);
			const halfViewW = Math.max(200, viewport.w) / 2 / scale;
			const halfViewH = Math.max(200, viewport.h) / 2 / scale;
			const edgeReach = Math.max(halfViewW, halfViewH) + Math.max(activeBounds.width, activeBounds.height) * .65 + 60;
			const exitDist = Math.max(320, edgeReach);
			const pts = snake.cells.map((cell) => cellCenter(cell.r, cell.c, CELL, PAD));
			const head = pts[pts.length - 1];
			pts.push({
				x: head.x + snake.dc * exitDist,
				y: head.y + snake.dr * exitDist
			});
			const track = buildSampledSnakeTrack(snake, CELL, PAD, exitDist, .08);
			const extD = (() => {
				const parts = [`M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`];
				const cornerRadius = CELL * .28;
				for (let i = 1; i < pts.length - 1; i++) {
					const prev = pts[i - 1];
					const curr = pts[i];
					const next = pts[i + 1];
					const v1x = curr.x - prev.x;
					const v1y = curr.y - prev.y;
					const len1 = Math.hypot(v1x, v1y);
					const v2x = next.x - curr.x;
					const v2y = next.y - curr.y;
					const len2 = Math.hypot(v2x, v2y);
					if (len1 < .001 || len2 < .001) {
						parts.push(`L ${curr.x.toFixed(2)} ${curr.y.toFixed(2)}`);
						continue;
					}
					const u1x = v1x / len1;
					const u1y = v1y / len1;
					const u2x = v2x / len2;
					const u2y = v2y / len2;
					if (u1x * u2x + u1y * u2y > .999) {
						parts.push(`L ${curr.x.toFixed(2)} ${curr.y.toFixed(2)}`);
						continue;
					}
					const r = Math.min(cornerRadius, len1 * .48, len2 * .48);
					parts.push(`L ${(curr.x - u1x * r).toFixed(2)} ${(curr.y - u1y * r).toFixed(2)}`);
					parts.push(`Q ${curr.x.toFixed(2)} ${curr.y.toFixed(2)} ${(curr.x + u2x * r).toFixed(2)} ${(curr.y + u2y * r).toFixed(2)}`);
				}
				const last = pts[pts.length - 1];
				parts.push(`L ${last.x.toFixed(2)} ${last.y.toFixed(2)}`);
				return parts.join(" ");
			})();
			const g = document.createElementNS(SVG_NS, "g");
			g.style.pointerEvents = "none";
			const extPath = document.createElementNS(SVG_NS, "path");
			extPath.setAttribute("d", extD);
			extPath.setAttribute("fill", "none");
			extPath.setAttribute("stroke", color);
			extPath.setAttribute("stroke-width", STROKE_WIDTH.toFixed(2));
			extPath.setAttribute("stroke-linecap", "round");
			extPath.setAttribute("stroke-linejoin", "round");
			const headPoly = document.createElementNS(SVG_NS, "polygon");
			headPoly.setAttribute("points", getArrowheadPolygonPoints(CELL));
			headPoly.setAttribute("fill", color);
			g.appendChild(extPath);
			g.appendChild(headPoly);
			layer.appendChild(g);
			const snakeLen = track.bodyLength;
			const totalLen = track.totalLength;
			const travelDist = Math.max(80, totalLen - snakeLen);
			extPath.setAttribute("stroke-dasharray", `${snakeLen.toFixed(2)} ${totalLen.toFixed(2)}`);
			extPath.setAttribute("stroke-dashoffset", "0");
			const startPos = evaluateTrackAtDistance(track, Math.min(totalLen, snakeLen));
			headPoly.setAttribute("transform", `translate(${startPos.x.toFixed(2)}, ${startPos.y.toFixed(2)}) rotate(${track.headAngleDeg.toFixed(2)})`);
			const duration = reducedMotion ? 85 : getAdaptiveSlitherDurationMs(snake.cells.length);
			const startTime = performance.now();
			let lastFrameTime = startTime;
			let rafId = 0;
			const step = (now) => {
				const frameDt = now - lastFrameTime;
				lastFrameTime = now;
				if (frameDt > 0 && frameDt < 120) reportAnimationFrameDelta(frameDt, now);
				const rawT = Math.min(1, (now - startTime) / duration);
				if (reducedMotion) g.setAttribute("opacity", Math.max(0, 1 - rawT).toFixed(3));
				else {
					const accel = rawT * rawT * (.38 + .62 * rawT);
					const pop = rawT < .24 ? 1 + .14 * Math.sin(rawT / .24 * Math.PI) : 1;
					const offset = accel * travelDist;
					const headDist = Math.min(totalLen, snakeLen + offset);
					extPath.setAttribute("stroke-dashoffset", (-offset).toFixed(2));
					if (pop !== 1) extPath.setAttribute("stroke-width", (STROKE_WIDTH * pop).toFixed(2));
					else extPath.setAttribute("stroke-width", STROKE_WIDTH.toFixed(2));
					const p = evaluateTrackAtDistance(track, headDist);
					headPoly.setAttribute("transform", `translate(${p.x.toFixed(2)}, ${p.y.toFixed(2)}) rotate(${p.angleDeg.toFixed(2)}) scale(${pop.toFixed(3)})`);
					if (rawT > .72) {
						const fade = 1 - (rawT - .72) / .28;
						g.setAttribute("opacity", Math.max(0, fade).toFixed(3));
					}
				}
				if (rawT < 1) {
					rafId = requestAnimationFrame(step);
					activeRafsRef.current.add(rafId);
				} else {
					activeRafsRef.current.delete(rafId);
					g.remove();
				}
			};
			rafId = requestAnimationFrame(step);
			activeRafsRef.current.add(rafId);
		},
		animateBlockedBump(snake, blockerDist, blockerId = null, onComplete) {
			if (activeBlockedIdsRef.current.has(snake.id)) return;
			const layer = animLayerRef.current;
			if (!layer) {
				onComplete?.();
				return;
			}
			activeBlockedIdsRef.current.add(snake.id);
			setBumpingIds((prev) => prev.includes(snake.id) ? prev : [...prev, snake.id]);
			if (blockerId !== null) setBlockerHighlightIds((prev) => prev.includes(blockerId) ? prev : [...prev, blockerId]);
			const maxShift = Math.min(CELL * .44, Math.max(CELL * .18, (blockerDist - .5) * CELL * .52));
			const exitDist = maxShift + CELL * .5;
			const track = buildSampledSnakeTrack(snake, CELL, PAD, exitDist, .08);
			const snakeLen = track.bodyLength;
			const totalLen = track.totalLength;
			const pts = snake.cells.map((cell) => cellCenter(cell.r, cell.c, CELL, PAD));
			const head = pts[pts.length - 1];
			pts.push({
				x: head.x + snake.dc * exitDist,
				y: head.y + snake.dr * exitDist
			});
			const extD = (() => {
				const parts = [`M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`];
				const cornerRadius = CELL * .28;
				for (let i = 1; i < pts.length - 1; i++) {
					const prev = pts[i - 1];
					const curr = pts[i];
					const next = pts[i + 1];
					const v1x = curr.x - prev.x;
					const v1y = curr.y - prev.y;
					const len1 = Math.hypot(v1x, v1y);
					const v2x = next.x - curr.x;
					const v2y = next.y - curr.y;
					const len2 = Math.hypot(v2x, v2y);
					if (len1 < .001 || len2 < .001) {
						parts.push(`L ${curr.x.toFixed(2)} ${curr.y.toFixed(2)}`);
						continue;
					}
					const u1x = v1x / len1;
					const u1y = v1y / len1;
					const u2x = v2x / len2;
					const u2y = v2y / len2;
					if (u1x * u2x + u1y * u2y > .999) {
						parts.push(`L ${curr.x.toFixed(2)} ${curr.y.toFixed(2)}`);
						continue;
					}
					const r = Math.min(cornerRadius, len1 * .48, len2 * .48);
					parts.push(`L ${(curr.x - u1x * r).toFixed(2)} ${(curr.y - u1y * r).toFixed(2)}`);
					parts.push(`Q ${curr.x.toFixed(2)} ${curr.y.toFixed(2)} ${(curr.x + u2x * r).toFixed(2)} ${(curr.y + u2y * r).toFixed(2)}`);
				}
				const last = pts[pts.length - 1];
				parts.push(`L ${last.x.toFixed(2)} ${last.y.toFixed(2)}`);
				return parts.join(" ");
			})();
			const g = document.createElementNS(SVG_NS, "g");
			g.style.pointerEvents = "none";
			const glowPath = document.createElementNS(SVG_NS, "path");
			glowPath.setAttribute("d", extD);
			glowPath.setAttribute("fill", "none");
			glowPath.setAttribute("stroke", BOARD_COLORS.blockedGlow);
			glowPath.setAttribute("stroke-width", 22.6.toFixed(2));
			glowPath.setAttribute("stroke-linecap", "round");
			glowPath.setAttribute("stroke-linejoin", "round");
			const extPath = document.createElementNS(SVG_NS, "path");
			extPath.setAttribute("d", extD);
			extPath.setAttribute("fill", "none");
			extPath.setAttribute("stroke", BOARD_COLORS.blocked);
			extPath.setAttribute("stroke-width", (STROKE_WIDTH * 1.05).toFixed(2));
			extPath.setAttribute("stroke-linecap", "round");
			extPath.setAttribute("stroke-linejoin", "round");
			const headPoly = document.createElementNS(SVG_NS, "polygon");
			headPoly.setAttribute("points", getArrowheadPolygonPoints(CELL));
			headPoly.setAttribute("fill", BOARD_COLORS.blocked);
			g.appendChild(glowPath);
			g.appendChild(extPath);
			g.appendChild(headPoly);
			layer.appendChild(g);
			const dash = `${snakeLen.toFixed(2)} ${totalLen.toFixed(2)}`;
			glowPath.setAttribute("stroke-dasharray", dash);
			glowPath.setAttribute("stroke-dashoffset", "0");
			extPath.setAttribute("stroke-dasharray", dash);
			extPath.setAttribute("stroke-dashoffset", "0");
			const bumpDuration = reducedMotion ? 110 : 240;
			const startTime = performance.now();
			let lastFrameTime = startTime;
			let rafId = 0;
			const step = (now) => {
				const frameDt = now - lastFrameTime;
				lastFrameTime = now;
				if (frameDt > 0 && frameDt < 120) reportAnimationFrameDelta(frameDt, now);
				const rawT = Math.min(1, (now - startTime) / bumpDuration);
				const bumpCurve = rawT < .38 ? easeInOutCubic(rawT / .38) : 1 - easeInOutCubic((rawT - .38) / .62);
				const offset = reducedMotion ? 0 : bumpCurve * maxShift;
				const headDist = Math.min(totalLen, snakeLen + offset);
				const offsetStr = (-offset).toFixed(2);
				glowPath.setAttribute("stroke-dashoffset", offsetStr);
				extPath.setAttribute("stroke-dashoffset", offsetStr);
				const p = evaluateTrackAtDistance(track, headDist);
				headPoly.setAttribute("transform", `translate(${p.x.toFixed(2)}, ${p.y.toFixed(2)}) rotate(${p.angleDeg.toFixed(2)})`);
				if (rawT < 1) {
					rafId = requestAnimationFrame(step);
					activeRafsRef.current.add(rafId);
				} else {
					activeRafsRef.current.delete(rafId);
					activeBlockedIdsRef.current.delete(snake.id);
					g.remove();
					setBumpingIds((prev) => prev.filter((id) => id !== snake.id));
					if (blockerId !== null) setBlockerHighlightIds((prev) => prev.filter((id) => id !== blockerId));
					onComplete?.();
				}
			};
			rafId = requestAnimationFrame(step);
			activeRafsRef.current.add(rafId);
		}
	}), [
		activeBounds.height,
		activeBounds.width,
		animateCameraTo,
		applyCam,
		boardH,
		boardW,
		cancelCameraTransition,
		centerOnSnakePreservingZoom,
		clearAnimations,
		fitScale,
		reducedMotion,
		viewport.h,
		viewport.w
	]);
	const pointersRef = import_react.useRef(/* @__PURE__ */ new Map());
	const dragStartCamRef = import_react.useRef({
		zoom: 1,
		x: 0,
		y: 0
	});
	const wasMultiTouchRef = import_react.useRef(false);
	const pinchRef = import_react.useRef({
		active: false,
		dist: 0,
		midX: 0,
		midY: 0,
		startZoom: 1,
		startX: 0,
		startY: 0
	});
	const suppressClickRef = import_react.useRef(false);
	import_react.useEffect(() => {
		const clearPointers = () => {
			pointersRef.current.clear();
			pinchRef.current.active = false;
			pinchRef.current.dist = 0;
			wasMultiTouchRef.current = false;
			suppressClickRef.current = false;
			setIsGestureActive(false);
		};
		const handleWindowPointerEnd = (e) => {
			if (!pointersRef.current.has(e.pointerId)) return;
			pointersRef.current.delete(e.pointerId);
			if (pointersRef.current.size < 2) {
				pinchRef.current.active = false;
				pinchRef.current.dist = 0;
			}
			if (pointersRef.current.size === 0) {
				setIsGestureActive(false);
				if (suppressTimerRef.current !== null) window.clearTimeout(suppressTimerRef.current);
				suppressTimerRef.current = window.setTimeout(() => {
					suppressTimerRef.current = null;
					suppressClickRef.current = false;
					wasMultiTouchRef.current = false;
				}, 40);
			}
		};
		const onVisibility = () => {
			if (document.hidden) clearPointers();
		};
		window.addEventListener("blur", clearPointers);
		window.addEventListener("pointerup", handleWindowPointerEnd);
		window.addEventListener("pointercancel", handleWindowPointerEnd);
		document.addEventListener("visibilitychange", onVisibility);
		return () => {
			window.removeEventListener("blur", clearPointers);
			window.removeEventListener("pointerup", handleWindowPointerEnd);
			window.removeEventListener("pointercancel", handleWindowPointerEnd);
			document.removeEventListener("visibilitychange", onVisibility);
		};
	}, []);
	const handlePointerDown = (e) => {
		if (!interactive) return;
		if (e.pointerType === "mouse" && e.button !== 0) return;
		pointersRef.current.set(e.pointerId, {
			startX: e.clientX,
			startY: e.clientY,
			x: e.clientX,
			y: e.clientY,
			dragged: false
		});
		if (pointersRef.current.size >= 2) {
			cancelCameraTransition();
			setIsGestureActive(true);
			wasMultiTouchRef.current = true;
			suppressClickRef.current = true;
			const pts = Array.from(pointersRef.current.values());
			const rect = containerRef.current?.getBoundingClientRect();
			const centerX = rect ? rect.left + rect.width / 2 : 0;
			const centerY = rect ? rect.top + rect.height / 2 : 0;
			pinchRef.current = {
				active: true,
				dist: Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y),
				midX: (pts[0].x + pts[1].x) / 2 - centerX,
				midY: (pts[0].y + pts[1].y) / 2 - centerY,
				startZoom: clampCameraZoom(camRef.current.zoom, MIN_ZOOM, 3),
				startX: camRef.current.x,
				startY: camRef.current.y
			};
		} else if (!wasMultiTouchRef.current) {
			if (suppressTimerRef.current !== null) {
				window.clearTimeout(suppressTimerRef.current);
				suppressTimerRef.current = null;
			}
			suppressClickRef.current = false;
			dragStartCamRef.current = camRef.current;
		}
	};
	const handlePointerMove = (e) => {
		const ptr = pointersRef.current.get(e.pointerId);
		if (!interactive || !ptr) return;
		ptr.x = e.clientX;
		ptr.y = e.clientY;
		if (pointersRef.current.size >= 2 && pinchRef.current.active) {
			const pts = Array.from(pointersRef.current.values());
			const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
			if (pinchRef.current.dist > 10) {
				const rect = containerRef.current?.getBoundingClientRect();
				const centerX = rect ? rect.left + rect.width / 2 : 0;
				const centerY = rect ? rect.top + rect.height / 2 : 0;
				const curMidX = (pts[0].x + pts[1].x) / 2 - centerX;
				const curMidY = (pts[0].y + pts[1].y) / 2 - centerY;
				const nextZoom = clampCameraZoom(pinchRef.current.startZoom * (dist / pinchRef.current.dist), MIN_ZOOM, 3);
				const ratio = nextZoom / Math.max(.01, pinchRef.current.startZoom);
				const nextX = curMidX - (pinchRef.current.midX - pinchRef.current.startX) * ratio;
				const nextY = curMidY - (pinchRef.current.midY - pinchRef.current.startY) * ratio;
				applyCam({
					zoom: nextZoom,
					x: nextX,
					y: nextY
				});
				suppressClickRef.current = true;
			}
			return;
		}
		if (pointersRef.current.size === 1 && !wasMultiTouchRef.current) {
			const dx = e.clientX - ptr.startX;
			const dy = e.clientY - ptr.startY;
			if (Math.hypot(dx, dy) > TAP_SLOP_PX) {
				ptr.dragged = true;
				suppressClickRef.current = true;
				if (camRef.current.zoom > 1.005) {
					cancelCameraTransition();
					setIsGestureActive(true);
					applyCam({
						zoom: camRef.current.zoom,
						x: dragStartCamRef.current.x + dx,
						y: dragStartCamRef.current.y + dy
					});
				}
			}
		}
	};
	const handlePointerUpOrCancel = (e) => {
		if (pointersRef.current.get(e.pointerId)?.dragged) suppressClickRef.current = true;
		pointersRef.current.delete(e.pointerId);
		if (pointersRef.current.size === 1) {
			pinchRef.current.active = false;
			pinchRef.current.dist = 0;
			const remaining = pointersRef.current.values().next().value;
			if (remaining) {
				remaining.startX = remaining.x;
				remaining.startY = remaining.y;
				remaining.dragged = true;
			}
			dragStartCamRef.current = camRef.current;
			suppressClickRef.current = true;
		} else if (pointersRef.current.size === 0) {
			pinchRef.current.active = false;
			pinchRef.current.dist = 0;
			setIsGestureActive(false);
			if (suppressClickRef.current || wasMultiTouchRef.current) {
				suppressClickRef.current = true;
				if (suppressTimerRef.current !== null) window.clearTimeout(suppressTimerRef.current);
				suppressTimerRef.current = window.setTimeout(() => {
					suppressTimerRef.current = null;
					suppressClickRef.current = false;
					wasMultiTouchRef.current = false;
				}, 40);
			} else wasMultiTouchRef.current = false;
		}
	};
	const handleActivateSnake = import_react.useCallback((snake, clientX, clientY) => {
		if (suppressClickRef.current || wasMultiTouchRef.current) return;
		onTapSnake(snake, clientX, clientY);
	}, [onTapSnake]);
	const activeDotsPath = import_react.useMemo(() => buildActiveDotsPath(rows, cols, mask), [
		rows,
		cols,
		mask
	]);
	const bumpingSet = import_react.useMemo(() => new Set(bumpingIds), [bumpingIds]);
	const blockerSet = import_react.useMemo(() => new Set(blockerHighlightIds), [blockerHighlightIds]);
	const arrowPoints = import_react.useMemo(() => getArrowheadPolygonPoints(CELL), []);
	const effScale = fitScale * cam.zoom;
	const isCameraActive = isCameraAnimating || isGestureActive;
	const offscreenHint = import_react.useMemo(() => {
		if (hintSnakeId === null || !viewport.ready || cam.zoom <= 1.005) return null;
		const target = snakes.find((s) => s.id === hintSnakeId);
		if (!target || target.cells.length === 0) return null;
		let sumX = 0;
		let sumY = 0;
		for (const c of target.cells) {
			const pt = cellCenter(c.r, c.c, CELL, PAD);
			sumX += pt.x;
			sumY += pt.y;
		}
		const cx = sumX / target.cells.length;
		const cy = sumY / target.cells.length;
		const screenX = viewport.w / 2 + cam.x + (cx - boardW / 2) * effScale;
		const screenY = viewport.h / 2 + cam.y + (cy - boardH / 2) * effScale;
		const pad = 28;
		if (screenX >= pad && screenX <= viewport.w - pad && screenY >= pad && screenY <= viewport.h - pad) return null;
		const dx = screenX - viewport.w / 2;
		const dy = screenY - viewport.h / 2;
		const angleDeg = Math.atan2(dy, dx) * 180 / Math.PI;
		return {
			snake: target,
			left: Math.max(36, Math.min(viewport.w - 36, screenX)),
			top: Math.max(30, Math.min(viewport.h - 30, screenY)),
			angleDeg
		};
	}, [
		boardH,
		boardW,
		cam.x,
		cam.y,
		cam.zoom,
		effScale,
		hintSnakeId,
		snakes,
		viewport.h,
		viewport.ready,
		viewport.w
	]);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		ref: containerRef,
		"data-testid": testId,
		"data-fit-scale": viewport.ready ? fitScale.toFixed(4) : "0",
		"data-zoom": cam.zoom.toFixed(4),
		"data-min-zoom": MIN_ZOOM.toFixed(2),
		"data-max-zoom": 3 .toFixed(2),
		"data-cam-x": cam.x.toFixed(1),
		"data-cam-y": cam.y.toFixed(1),
		onPointerDown: handlePointerDown,
		onPointerMove: handlePointerMove,
		onPointerUp: handlePointerUpOrCancel,
		onPointerCancel: handlePointerUpOrCancel,
		onContextMenu: (e) => {
			if (interactive) e.preventDefault();
		},
		className: "relative flex h-full w-full items-center justify-center overflow-hidden",
		style: { touchAction: interactive ? "none" : "manipulation" },
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: isCameraActive ? "shrink-0 will-change-transform" : "shrink-0",
			style: {
				width: boardW,
				height: boardH,
				opacity: viewport.ready ? 1 : 0,
				transform: `translate3d(${cam.x.toFixed(2)}px, ${cam.y.toFixed(2)}px, 0) scale(${effScale.toFixed(5)})`,
				transformOrigin: "center center"
			},
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
				width: boardW,
				height: boardH,
				viewBox: `0 0 ${boardW} ${boardH}`,
				className: "block overflow-visible",
				role: "img",
				"aria-label": `ArrowFlow puzzle with ${snakes.length} remaining arrows`,
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("path", {
						d: activeDotsPath,
						fill: BOARD_COLORS.dot,
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("g", { children: snakes.map((snake) => /* @__PURE__ */ import_jsx_runtime.jsx(SnakeArrowItem, {
						snake,
						arrowPoints,
						isHinted: hintSnakeId === snake.id,
						isBumping: bumpingSet.has(snake.id),
						isBlocker: blockerSet.has(snake.id),
						isTutorialClear: tutorialHighlightId === snake.id && tutorialHighlightKind === "clear",
						isTutorialBlocked: tutorialHighlightId === snake.id && tutorialHighlightKind === "blocked",
						reducedMotion,
						onActivate: handleActivateSnake
					}, snake.id)) }),
					/* @__PURE__ */ import_jsx_runtime.jsx("g", {
						ref: animLayerRef,
						"aria-hidden": "true"
					})
				]
			})
		}), offscreenHint && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
			type: "button",
			"data-testid": "hint-offscreen-indicator",
			onClick: (e) => {
				e.stopPropagation();
				centerOnSnakePreservingZoom(offscreenHint.snake);
			},
			style: {
				left: offscreenHint.left,
				top: offscreenHint.top,
				transform: "translate(-50%, -50%)"
			},
			className: "absolute z-20 flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-[#F59E0B]/70 bg-[#FFFBEB]/95 px-2.5 text-[11px] font-extrabold text-[#92400E] shadow-[0_6px_18px_rgba(245,158,11,0.28)] backdrop-blur-sm transition-transform hover:scale-105 active:scale-95",
			"aria-label": "Locate hinted arrow",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Hint" }), /* @__PURE__ */ import_jsx_runtime.jsx("svg", {
				width: "12",
				height: "12",
				viewBox: "0 0 12 12",
				style: { transform: `rotate(${offscreenHint.angleDeg.toFixed(1)}deg)` },
				"aria-hidden": "true",
				children: /* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M2 6h7M6.5 2.5L10 6l-3.5 3.5",
					fill: "none",
					stroke: "#B45309",
					strokeWidth: "2",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})
			})]
		})]
	});
});
var VALID_MODES = [
	"campaign",
	"zen",
	"daily",
	"freeplay"
];
var VALID_TIERS$1 = [
	"Easy",
	"Medium",
	"Hard",
	"Expert",
	"Master"
];
function createDefaultRecordsState() {
	return {
		version: 1,
		processedCompletionIds: [],
		processedAttemptEndIds: [],
		attemptsByMode: {
			campaign: {
				won: 0,
				failedOrAbandoned: 0
			},
			zen: {
				won: 0,
				failedOrAbandoned: 0
			},
			daily: {
				won: 0,
				failedOrAbandoned: 0
			},
			freeplay: {
				won: 0,
				failedOrAbandoned: 0
			}
		},
		totalActivePlaySeconds: null,
		crossModeBestCombo: 0,
		zenSolvedKeys: [],
		zenLegacyBaseline: 0,
		zenHintsUsed: 0,
		freeplaySolvedKeys: [],
		freeplayLegacyBaseline: 0,
		freeplayValidatedByDifficulty: {
			Easy: 0,
			Medium: 0,
			Hard: 0,
			Expert: 0,
			Master: 0
		},
		freeplayShapesCompleted: [],
		perfectClearKeys: [],
		hintFreeKeys: [],
		dailyCompletedDates: [],
		campaignQuickClearEarned: false,
		freeplayValidatedMasterEarned: false,
		bestTimeByIdentity: {}
	};
}
function buildPuzzleIdentity(params) {
	if (params.mode === "campaign" && params.campaignLevel !== null && params.campaignLevel !== void 0) return `campaign:L${Math.max(1, Math.min(100, Math.floor(params.campaignLevel)))}`;
	if (params.mode === "daily" && params.dailyDateKey) return `daily:${params.dailyDateKey}`;
	return `${params.mode}:${params.shapeId}:${params.validatedDifficulty}:${params.rows}x${params.cols}:${params.seed >>> 0}`;
}
function buildComparableTimeKey(params) {
	if (params.mode === "zen") return null;
	if (params.mode === "campaign" && params.campaignLevel !== null && params.campaignLevel !== void 0) {
		const lv = Math.max(1, Math.min(100, Math.floor(params.campaignLevel)));
		return {
			key: `campaign:L${lv}`,
			label: `Campaign Level ${lv}`
		};
	}
	if (params.mode === "daily" && params.dailyDateKey) return {
		key: `daily:${params.dailyDateKey}`,
		label: `Daily · ${params.dailyDateKey}`
	};
	const shapeName = SHAPE_BLUEPRINTS[params.shapeId]?.name ?? params.shapeId;
	return {
		key: `freeplay:${params.shapeId}:${params.validatedDifficulty}:${params.rows}x${params.cols}`,
		label: `${shapeName} · ${params.validatedDifficulty} (${params.rows}×${params.cols})`
	};
}
function appendBoundedUnique(list, value, maxLen) {
	if (!value) return list;
	const filtered = list.filter((item) => item !== value);
	filtered.push(value);
	if (filtered.length > maxLen) return filtered.slice(filtered.length - maxLen);
	return filtered;
}
function sanitizeStringArray(raw, maxLen) {
	if (!Array.isArray(raw)) return [];
	const seen = /* @__PURE__ */ new Set();
	const out = [];
	for (const item of raw) if (typeof item === "string" && item.length > 0 && item.length <= 160 && !seen.has(item)) {
		seen.add(item);
		out.push(item);
	}
	return out.length > maxLen ? out.slice(out.length - maxLen) : out;
}
function normalizeRecordsState(raw) {
	const fallback = createDefaultRecordsState();
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) return fallback;
	const obj = raw;
	if (obj.version !== 1) return fallback;
	const rawAttempts = obj.attemptsByMode && typeof obj.attemptsByMode === "object" && !Array.isArray(obj.attemptsByMode) ? obj.attemptsByMode : {};
	const attemptsByMode = {
		campaign: {
			won: 0,
			failedOrAbandoned: 0
		},
		zen: {
			won: 0,
			failedOrAbandoned: 0
		},
		daily: {
			won: 0,
			failedOrAbandoned: 0
		},
		freeplay: {
			won: 0,
			failedOrAbandoned: 0
		}
	};
	for (const mode of VALID_MODES) {
		const entry = rawAttempts[mode];
		if (entry && typeof entry === "object" && !Array.isArray(entry)) {
			const rec = entry;
			attemptsByMode[mode] = {
				won: sanitizeNonNegativeInt(rec.won, 0),
				failedOrAbandoned: sanitizeNonNegativeInt(rec.failedOrAbandoned, 0)
			};
		}
	}
	const rawDiff = obj.freeplayValidatedByDifficulty && typeof obj.freeplayValidatedByDifficulty === "object" && !Array.isArray(obj.freeplayValidatedByDifficulty) ? obj.freeplayValidatedByDifficulty : {};
	const freeplayValidatedByDifficulty = {
		Easy: sanitizeNonNegativeInt(rawDiff.Easy, 0),
		Medium: sanitizeNonNegativeInt(rawDiff.Medium, 0),
		Hard: sanitizeNonNegativeInt(rawDiff.Hard, 0),
		Expert: sanitizeNonNegativeInt(rawDiff.Expert, 0),
		Master: sanitizeNonNegativeInt(rawDiff.Master, 0)
	};
	const rawShapes = Array.isArray(obj.freeplayShapesCompleted) ? obj.freeplayShapesCompleted : [];
	const shapeSet = /* @__PURE__ */ new Set();
	for (const s of rawShapes) if (typeof s === "string" && SHAPE_BLUEPRINTS[s]) shapeSet.add(s);
	const rawDailyDates = Array.isArray(obj.dailyCompletedDates) ? obj.dailyCompletedDates : [];
	const dateSet = /* @__PURE__ */ new Set();
	for (const d of rawDailyDates) if (typeof d === "string" && isValidUtcDateKey(d)) dateSet.add(d);
	const dailyCompletedDates = Array.from(dateSet).sort().slice(-1200);
	const rawBestTimes = obj.bestTimeByIdentity && typeof obj.bestTimeByIdentity === "object" && !Array.isArray(obj.bestTimeByIdentity) ? obj.bestTimeByIdentity : {};
	const bestTimeByIdentity = {};
	for (const [k, item] of Object.entries(rawBestTimes).slice(0, 400)) {
		if (!item || typeof item !== "object" || Array.isArray(item)) continue;
		const rec = item;
		const mode = typeof rec.mode === "string" && VALID_MODES.includes(rec.mode) ? rec.mode : null;
		const shapeId = typeof rec.shapeId === "string" && SHAPE_BLUEPRINTS[rec.shapeId] ? rec.shapeId : "square";
		const diff = typeof rec.difficulty === "string" && VALID_TIERS$1.includes(rec.difficulty) ? rec.difficulty : "Medium";
		const bestTimeSec = typeof rec.bestTimeSec === "number" && Number.isFinite(rec.bestTimeSec) && rec.bestTimeSec >= 0 ? rec.bestTimeSec : null;
		if (!mode || bestTimeSec === null) continue;
		bestTimeByIdentity[k] = {
			key: typeof rec.key === "string" && rec.key ? rec.key : k,
			mode,
			label: typeof rec.label === "string" && rec.label ? rec.label : k,
			shapeId,
			difficulty: diff,
			bestTimeSec,
			updatedAt: typeof rec.updatedAt === "string" ? rec.updatedAt : ""
		};
	}
	const totalActivePlaySeconds = typeof obj.totalActivePlaySeconds === "number" && Number.isFinite(obj.totalActivePlaySeconds) && obj.totalActivePlaySeconds >= 0 ? Math.round(obj.totalActivePlaySeconds) : null;
	return {
		version: 1,
		processedCompletionIds: sanitizeStringArray(obj.processedCompletionIds, 120),
		processedAttemptEndIds: sanitizeStringArray(obj.processedAttemptEndIds, 120),
		attemptsByMode,
		totalActivePlaySeconds,
		crossModeBestCombo: sanitizeNonNegativeInt(obj.crossModeBestCombo, 0),
		zenSolvedKeys: sanitizeStringArray(obj.zenSolvedKeys, 300),
		zenLegacyBaseline: sanitizeNonNegativeInt(obj.zenLegacyBaseline, 0),
		zenHintsUsed: sanitizeNonNegativeInt(obj.zenHintsUsed, 0),
		freeplaySolvedKeys: sanitizeStringArray(obj.freeplaySolvedKeys, 300),
		freeplayLegacyBaseline: sanitizeNonNegativeInt(obj.freeplayLegacyBaseline, 0),
		freeplayValidatedByDifficulty,
		freeplayShapesCompleted: Array.from(shapeSet),
		perfectClearKeys: sanitizeStringArray(obj.perfectClearKeys, 300),
		hintFreeKeys: sanitizeStringArray(obj.hintFreeKeys, 300),
		dailyCompletedDates,
		campaignQuickClearEarned: Boolean(obj.campaignQuickClearEarned),
		freeplayValidatedMasterEarned: Boolean(obj.freeplayValidatedMasterEarned),
		bestTimeByIdentity
	};
}
function loadRecordsState(storage = getBrowserStorage$1()) {
	const raw = safeGet$1(storage, PHASE06_STORAGE_KEYS.records);
	if (!raw) return {
		state: createDefaultRecordsState(),
		existed: false
	};
	return {
		state: normalizeRecordsState(safeParseJson$1(raw)),
		existed: true
	};
}
function saveRecordsState(state, storage = getBrowserStorage$1()) {
	safeSet$1(storage, PHASE06_STORAGE_KEYS.records, JSON.stringify(state));
}
/**
* Seeds RecordsState from provable v0.5.0 state only when arrowflow_records_v1 is absent.
* Never fabricates historical heart-loss, hint-usage, or unrecorded playtime.
*/
function buildInitialRecordsFromV05(progression, modeStats, dailyState) {
	const base = createDefaultRecordsState();
	const dailyCombos = Object.values(dailyState.records).map((r) => r.bestCombo);
	const crossModeBestCombo = Math.max(progression.bestComboAll, 0, ...dailyCombos);
	const dailyDates = Object.values(dailyState.records).filter((r) => r.completed && isValidUtcDateKey(r.dateKey)).map((r) => r.dateKey).sort();
	const fpShapes = /* @__PURE__ */ new Set();
	const bestTimeByIdentity = {};
	for (const [lvStr, stat] of Object.entries(progression.levelStats)) {
		const lv = Number.parseInt(lvStr, 10);
		if (stat.bestTimeSec !== null && Number.isFinite(stat.bestTimeSec)) {
			const comp = buildComparableTimeKey({
				mode: "campaign",
				campaignLevel: lv,
				shapeId: "square",
				validatedDifficulty: lv <= 15 ? "Easy" : lv <= 45 ? "Medium" : lv <= 75 ? "Hard" : lv <= 90 ? "Expert" : "Master",
				rows: 0,
				cols: 0
			});
			if (comp) bestTimeByIdentity[comp.key] = {
				key: comp.key,
				mode: "campaign",
				label: comp.label,
				shapeId: "square",
				difficulty: "Medium",
				bestTimeSec: stat.bestTimeSec,
				updatedAt: ""
			};
		}
	}
	for (const rec of Object.values(dailyState.records)) if (rec.completed && rec.bestTimeSec !== null) {
		const comp = buildComparableTimeKey({
			mode: "daily",
			dailyDateKey: rec.dateKey,
			shapeId: rec.shapeId,
			validatedDifficulty: rec.difficulty,
			rows: 0,
			cols: 0
		});
		if (comp) bestTimeByIdentity[comp.key] = {
			key: comp.key,
			mode: "daily",
			label: comp.label,
			shapeId: rec.shapeId,
			difficulty: rec.difficulty,
			bestTimeSec: rec.bestTimeSec,
			updatedAt: rec.firstCompletedAt ?? ""
		};
	}
	for (const [key, bestSec] of Object.entries(modeStats.freeplay.bestTimeByKey)) {
		const parts = key.split(":");
		const shapeCandidate = parts[0];
		const diffCandidate = parts[1];
		const [rStr, cStr] = (parts[2] ?? "").split("x");
		const rows = sanitizeNonNegativeInt(rStr, 10);
		const cols = sanitizeNonNegativeInt(cStr, 10);
		if (SHAPE_BLUEPRINTS[shapeCandidate]) {
			fpShapes.add(shapeCandidate);
			if (VALID_TIERS$1.includes(diffCandidate)) {
				const comp = buildComparableTimeKey({
					mode: "freeplay",
					shapeId: shapeCandidate,
					validatedDifficulty: diffCandidate,
					rows,
					cols
				});
				if (comp) bestTimeByIdentity[comp.key] = {
					key: comp.key,
					mode: "freeplay",
					label: comp.label,
					shapeId: shapeCandidate,
					difficulty: diffCandidate,
					bestTimeSec: bestSec,
					updatedAt: ""
				};
			}
		}
	}
	return {
		...base,
		crossModeBestCombo,
		zenLegacyBaseline: modeStats.zen.puzzlesCompleted,
		freeplayLegacyBaseline: modeStats.freeplay.puzzlesCompleted,
		freeplayValidatedByDifficulty: { ...modeStats.freeplay.completedByDifficulty },
		freeplayShapesCompleted: Array.from(fpShapes),
		dailyCompletedDates: dailyDates,
		bestTimeByIdentity
	};
}
/**
* Applies a single CompletionEvent idempotently to RecordsState.
*/
function applyCompletionEventToRecords(prev, event) {
	if (prev.processedCompletionIds.includes(event.attemptId)) return {
		nextState: prev,
		duplicate: true,
		isNewComparableBest: false
	};
	const next = {
		...prev,
		processedCompletionIds: appendBoundedUnique(prev.processedCompletionIds, event.attemptId, 120),
		attemptsByMode: {
			...prev.attemptsByMode,
			[event.mode]: { ...prev.attemptsByMode[event.mode] }
		},
		freeplayValidatedByDifficulty: { ...prev.freeplayValidatedByDifficulty },
		freeplayShapesCompleted: [...prev.freeplayShapesCompleted],
		bestTimeByIdentity: { ...prev.bestTimeByIdentity }
	};
	if (event.mode !== "zen") next.crossModeBestCombo = Math.max(next.crossModeBestCombo, Math.max(1, event.bestCombo));
	if (event.mode !== "zen") {
		if (event.heartsLost === 0) next.perfectClearKeys = appendBoundedUnique(next.perfectClearKeys, event.puzzleIdentity, 300);
		if (event.hintsUsed === 0) next.hintFreeKeys = appendBoundedUnique(next.hintFreeKeys, event.puzzleIdentity, 300);
	}
	if (event.mode === "campaign") {
		if (event.totalSnakes >= 10 && event.elapsedSec <= 15) next.campaignQuickClearEarned = true;
	} else if (event.mode === "zen") next.zenSolvedKeys = appendBoundedUnique(next.zenSolvedKeys, event.puzzleIdentity, 300);
	else if (event.mode === "daily") {
		const dk = event.dailyDateKey && isValidUtcDateKey(event.dailyDateKey) ? event.dailyDateKey : getUtcDateKey();
		if (!next.dailyCompletedDates.includes(dk)) next.dailyCompletedDates = [...next.dailyCompletedDates, dk].sort().slice(-1200);
	} else if (event.mode === "freeplay") {
		next.freeplaySolvedKeys = appendBoundedUnique(next.freeplaySolvedKeys, event.puzzleIdentity, 300);
		next.freeplayValidatedByDifficulty[event.validatedDifficulty] = (next.freeplayValidatedByDifficulty[event.validatedDifficulty] ?? 0) + 1;
		if (!next.freeplayShapesCompleted.includes(event.shapeId)) next.freeplayShapesCompleted.push(event.shapeId);
		if (event.validatedDifficulty === "Master") next.freeplayValidatedMasterEarned = true;
	}
	let isNewComparableBest = false;
	const comparable = buildComparableTimeKey({
		mode: event.mode,
		campaignLevel: event.campaignLevel,
		dailyDateKey: event.dailyDateKey,
		shapeId: event.shapeId,
		validatedDifficulty: event.validatedDifficulty,
		rows: event.rows,
		cols: event.cols
	});
	if (comparable) {
		const existing = next.bestTimeByIdentity[comparable.key];
		const safeElapsed = Math.max(0, Math.round(event.elapsedSec));
		if (!existing || safeElapsed < existing.bestTimeSec) {
			isNewComparableBest = Boolean(existing);
			next.bestTimeByIdentity[comparable.key] = {
				key: comparable.key,
				mode: event.mode,
				label: comparable.label,
				shapeId: event.shapeId,
				difficulty: event.validatedDifficulty,
				bestTimeSec: safeElapsed,
				updatedAt: event.completedAt
			};
		}
	}
	return {
		nextState: next,
		duplicate: false,
		isNewComparableBest
	};
}
/**
* Records a finalized attempt outcome (`won` | `failed` | `abandoned`) + active playtime
* exactly once per attemptId. Untouched exits and Tutorial should never dispatch this.
*/
function applyAttemptEndToRecords(prev, event) {
	if (prev.processedAttemptEndIds.includes(event.attemptId)) return {
		nextState: prev,
		duplicate: true
	};
	const prevCounter = prev.attemptsByMode[event.mode] ?? {
		won: 0,
		failedOrAbandoned: 0
	};
	const safeSecs = Math.max(0, Math.round(event.activeElapsedSec));
	return {
		duplicate: false,
		nextState: {
			...prev,
			processedAttemptEndIds: appendBoundedUnique(prev.processedAttemptEndIds, event.attemptId, 120),
			attemptsByMode: {
				...prev.attemptsByMode,
				[event.mode]: {
					won: prevCounter.won + (event.outcome === "won" ? 1 : 0),
					failedOrAbandoned: prevCounter.failedOrAbandoned + (event.outcome === "won" ? 0 : 1)
				}
			},
			totalActivePlaySeconds: safeSecs > 0 ? (prev.totalActivePlaySeconds ?? 0) + safeSecs : prev.totalActivePlaySeconds
		}
	};
}
function incrementZenHintUsed(prev) {
	return {
		...prev,
		zenHintsUsed: prev.zenHintsUsed + 1
	};
}
function computeCompletionRate(counters) {
	const finalized = counters.won + counters.failedOrAbandoned;
	if (finalized <= 0) return null;
	return Math.round(counters.won / finalized * 100);
}
/**
* Counts unique puzzles cleared across all 4 modes without inflating from replays.
*/
function countUniquePuzzlesCompletedAllModes(progression, records, modeStats, dailyState) {
	const campaignUnique = progression.completedLevels.length;
	const dailyUnique = Math.max(dailyState.totalCompletedDays, records.dailyCompletedDates.length);
	const zenUnique = Math.max(records.zenLegacyBaseline + records.zenSolvedKeys.length, modeStats.zen.puzzlesCompleted);
	const fpUnique = Math.max(records.freeplayLegacyBaseline + records.freeplaySolvedKeys.length, modeStats.freeplay.puzzlesCompleted);
	return campaignUnique + dailyUnique + zenUnique + fpUnique;
}
// src/game/achievements.ts
var ACHIEVEMENT_CATEGORIES = [
	{
		id: "campaign",
		label: "Campaign Progress"
	},
	{
		id: "gameplay",
		label: "Gameplay Mastery"
	},
	{
		id: "combo",
		label: "Combo Flow"
	},
	{
		id: "daily",
		label: "Daily Puzzle"
	},
	{
		id: "zen",
		label: "Zen Mode"
	},
	{
		id: "freeplay",
		label: "Free Play"
	}
];
function sectionCompletedCount(sectionId, completedLevels) {
	const start = (sectionId - 1) * 20 + 1;
	const end = sectionId * 20;
	let count = 0;
	const done = new Set(completedLevels);
	for (let lv = start; lv <= end; lv++) if (done.has(lv)) count++;
	return count;
}
var ACHIEVEMENT_CATALOG = [
	{
		id: "first_step",
		name: "First Step",
		description: "Complete Campaign Level 1.",
		category: "campaign",
		icon: "flag",
		modes: ["campaign"],
		target: 1,
		evaluate: ({ progression }) => {
			const done = progression.completedLevels.includes(1);
			return {
				unlocked: done,
				progress: done ? 1 : 0,
				target: 1
			};
		}
	},
	{
		id: "section_1_master",
		name: "Warmup Complete",
		description: "Complete all 20 levels in Section 1.",
		category: "campaign",
		icon: "layers",
		modes: ["campaign"],
		target: 20,
		evaluate: ({ progression }) => {
			const count = sectionCompletedCount(1, progression.completedLevels);
			return {
				unlocked: isSectionComplete(1, progression.completedLevels),
				progress: count,
				target: 20
			};
		}
	},
	{
		id: "section_2_master",
		name: "Turning Point",
		description: "Complete all 20 levels in Section 2.",
		category: "campaign",
		icon: "compass",
		modes: ["campaign"],
		target: 20,
		evaluate: ({ progression }) => {
			const count = sectionCompletedCount(2, progression.completedLevels);
			return {
				unlocked: isSectionComplete(2, progression.completedLevels),
				progress: count,
				target: 20
			};
		}
	},
	{
		id: "halfway_there",
		name: "Halfway Flow",
		description: "Complete 50 Campaign levels.",
		category: "campaign",
		icon: "award",
		modes: ["campaign"],
		target: 50,
		evaluate: ({ progression }) => {
			const count = progression.completedLevels.length;
			return {
				unlocked: count >= 50,
				progress: Math.min(50, count),
				target: 50
			};
		}
	},
	{
		id: "section_3_master",
		name: "Pattern Seeker",
		description: "Complete all 20 levels in Section 3.",
		category: "campaign",
		icon: "layers",
		modes: ["campaign"],
		target: 20,
		evaluate: ({ progression }) => {
			const count = sectionCompletedCount(3, progression.completedLevels);
			return {
				unlocked: isSectionComplete(3, progression.completedLevels),
				progress: count,
				target: 20
			};
		}
	},
	{
		id: "section_4_master",
		name: "Labyrinth Weaver",
		description: "Complete all 20 levels in Section 4.",
		category: "campaign",
		icon: "compass",
		modes: ["campaign"],
		target: 20,
		evaluate: ({ progression }) => {
			const count = sectionCompletedCount(4, progression.completedLevels);
			return {
				unlocked: isSectionComplete(4, progression.completedLevels),
				progress: count,
				target: 20
			};
		}
	},
	{
		id: "campaign_champion",
		name: "Campaign Champion",
		description: "Complete all 100 Campaign levels.",
		category: "campaign",
		icon: "crown",
		modes: ["campaign"],
		target: 100,
		evaluate: ({ progression }) => {
			const count = progression.completedLevels.length;
			return {
				unlocked: count >= 100,
				progress: Math.min(100, count),
				target: 100
			};
		}
	},
	{
		id: "first_perfect",
		name: "Clean Sweep",
		description: "Finish a Campaign, Daily, or Free Play puzzle with all 3 hearts.",
		category: "gameplay",
		icon: "heart",
		modes: [
			"campaign",
			"daily",
			"freeplay"
		],
		target: 1,
		evaluate: ({ records }) => {
			const count = records.perfectClearKeys.length;
			return {
				unlocked: count >= 1,
				progress: Math.min(1, count),
				target: 1
			};
		}
	},
	{
		id: "five_perfects",
		name: "Steady Hand",
		description: "Finish 5 unique puzzles without losing a heart.",
		category: "gameplay",
		icon: "shield",
		modes: [
			"campaign",
			"daily",
			"freeplay"
		],
		target: 5,
		evaluate: ({ records }) => {
			const count = records.perfectClearKeys.length;
			return {
				unlocked: count >= 5,
				progress: Math.min(5, count),
				target: 5
			};
		}
	},
	{
		id: "ten_perfects",
		name: "Unbreakable",
		description: "Finish 10 unique puzzles without losing a heart.",
		category: "gameplay",
		icon: "shield",
		modes: [
			"campaign",
			"daily",
			"freeplay"
		],
		target: 10,
		evaluate: ({ records }) => {
			const count = records.perfectClearKeys.length;
			return {
				unlocked: count >= 10,
				progress: Math.min(10, count),
				target: 10
			};
		}
	},
	{
		id: "no_help_needed",
		name: "No Help Needed",
		description: "Solve a finite-hint puzzle without using a hint.",
		category: "gameplay",
		icon: "lightbulb",
		modes: [
			"campaign",
			"daily",
			"freeplay"
		],
		target: 1,
		evaluate: ({ records }) => {
			const count = records.hintFreeKeys.length;
			return {
				unlocked: count >= 1,
				progress: Math.min(1, count),
				target: 1
			};
		}
	},
	{
		id: "independent_solver",
		name: "Independent Solver",
		description: "Solve 10 unique finite-hint puzzles without using hints.",
		category: "gameplay",
		icon: "lightbulb",
		modes: [
			"campaign",
			"daily",
			"freeplay"
		],
		target: 10,
		evaluate: ({ records }) => {
			const count = records.hintFreeKeys.length;
			return {
				unlocked: count >= 10,
				progress: Math.min(10, count),
				target: 10
			};
		}
	},
	{
		id: "quick_thinker",
		name: "Quick Thinker",
		description: "Clear a Campaign puzzle of 10+ arrows in 15 seconds or under.",
		category: "gameplay",
		icon: "zap",
		modes: ["campaign"],
		target: 1,
		evaluate: ({ records }) => ({
			unlocked: records.campaignQuickClearEarned,
			progress: records.campaignQuickClearEarned ? 1 : 0,
			target: 1
		})
	},
	{
		id: "puzzle_enthusiast",
		name: "Dedicated Solver",
		description: "Complete 25 unique puzzles across any game mode.",
		category: "gameplay",
		icon: "puzzle",
		modes: [
			"campaign",
			"zen",
			"daily",
			"freeplay"
		],
		target: 25,
		evaluate: ({ progression, records, modeStats, dailyState }) => {
			const count = countUniquePuzzlesCompletedAllModes(progression, records, modeStats, dailyState);
			return {
				unlocked: count >= 25,
				progress: Math.min(25, count),
				target: 25
			};
		}
	},
	{
		id: "combo_starter",
		name: "Smooth Rhythm",
		description: "Reach a 5× combo chain in one puzzle.",
		category: "combo",
		icon: "flame",
		modes: [
			"campaign",
			"daily",
			"freeplay"
		],
		target: 5,
		evaluate: ({ progression, records }) => {
			const best = Math.max(progression.bestComboAll, records.crossModeBestCombo);
			return {
				unlocked: best >= 5,
				progress: Math.min(5, best),
				target: 5
			};
		}
	},
	{
		id: "combo_flow",
		name: "In the Flow",
		description: "Reach an 8× combo chain in one puzzle.",
		category: "combo",
		icon: "flame",
		modes: [
			"campaign",
			"daily",
			"freeplay"
		],
		target: 8,
		evaluate: ({ progression, records }) => {
			const best = Math.max(progression.bestComboAll, records.crossModeBestCombo);
			return {
				unlocked: best >= 8,
				progress: Math.min(8, best),
				target: 8
			};
		}
	},
	{
		id: "combo_cascade",
		name: "Cascade",
		description: "Reach a 12× combo chain in one puzzle.",
		category: "combo",
		icon: "zap",
		modes: [
			"campaign",
			"daily",
			"freeplay"
		],
		target: 12,
		evaluate: ({ progression, records }) => {
			const best = Math.max(progression.bestComboAll, records.crossModeBestCombo);
			return {
				unlocked: best >= 12,
				progress: Math.min(12, best),
				target: 12
			};
		}
	},
	{
		id: "combo_unstoppable",
		name: "Unstoppable",
		description: "Reach a 20× combo chain in one puzzle.",
		category: "combo",
		icon: "trophy",
		modes: [
			"campaign",
			"daily",
			"freeplay"
		],
		target: 20,
		evaluate: ({ progression, records }) => {
			const best = Math.max(progression.bestComboAll, records.crossModeBestCombo);
			return {
				unlocked: best >= 20,
				progress: Math.min(20, best),
				target: 20
			};
		}
	},
	{
		id: "daily_first",
		name: "Daily Challenger",
		description: "Complete your first Daily Puzzle.",
		category: "daily",
		icon: "calendar",
		modes: ["daily"],
		target: 1,
		evaluate: ({ dailyState, records }) => {
			const count = Math.max(dailyState.totalCompletedDays, records.dailyCompletedDates.length);
			return {
				unlocked: count >= 1,
				progress: Math.min(1, count),
				target: 1
			};
		}
	},
	{
		id: "daily_streak_3",
		name: "Three-Day Spark",
		description: "Reach a 3-day UTC Daily Puzzle streak.",
		category: "daily",
		icon: "flame",
		modes: ["daily"],
		target: 3,
		evaluate: ({ records, dailyState, todayUtcKey }) => {
			const dates = collectAllDailyDates(records, dailyState);
			const longest = computeDailyStreaks(dates, todayUtcKey).longestStreak;
			return {
				unlocked: longest >= 3,
				progress: Math.min(3, longest),
				target: 3
			};
		}
	},
	{
		id: "daily_streak_7",
		name: "Weekly Rhythm",
		description: "Reach a 7-day UTC Daily Puzzle streak.",
		category: "daily",
		icon: "flame",
		modes: ["daily"],
		target: 7,
		evaluate: ({ records, dailyState, todayUtcKey }) => {
			const dates = collectAllDailyDates(records, dailyState);
			const longest = computeDailyStreaks(dates, todayUtcKey).longestStreak;
			return {
				unlocked: longest >= 7,
				progress: Math.min(7, longest),
				target: 7
			};
		}
	},
	{
		id: "daily_streak_14",
		name: "Fortnight Focus",
		description: "Reach a 14-day UTC Daily Puzzle streak.",
		category: "daily",
		icon: "flame",
		modes: ["daily"],
		target: 14,
		evaluate: ({ records, dailyState, todayUtcKey }) => {
			const dates = collectAllDailyDates(records, dailyState);
			const longest = computeDailyStreaks(dates, todayUtcKey).longestStreak;
			return {
				unlocked: longest >= 14,
				progress: Math.min(14, longest),
				target: 14
			};
		}
	},
	{
		id: "daily_streak_30",
		name: "Monthly Habit",
		description: "Reach a 30-day UTC Daily Puzzle streak.",
		category: "daily",
		icon: "crown",
		modes: ["daily"],
		target: 30,
		evaluate: ({ records, dailyState, todayUtcKey }) => {
			const dates = collectAllDailyDates(records, dailyState);
			const longest = computeDailyStreaks(dates, todayUtcKey).longestStreak;
			return {
				unlocked: longest >= 30,
				progress: Math.min(30, longest),
				target: 30
			};
		}
	},
	{
		id: "daily_total_10",
		name: "Daily Regular",
		description: "Complete 10 unique Daily Puzzles total.",
		category: "daily",
		icon: "calendar",
		modes: ["daily"],
		target: 10,
		evaluate: ({ dailyState, records }) => {
			const count = Math.max(dailyState.totalCompletedDays, records.dailyCompletedDates.length);
			return {
				unlocked: count >= 10,
				progress: Math.min(10, count),
				target: 10
			};
		}
	},
	{
		id: "zen_first",
		name: "Mindful Start",
		description: "Complete your first Zen Mode puzzle.",
		category: "zen",
		icon: "leaf",
		modes: ["zen"],
		target: 1,
		evaluate: ({ modeStats, records }) => {
			const count = Math.max(modeStats.zen.puzzlesCompleted, records.zenLegacyBaseline + records.zenSolvedKeys.length);
			return {
				unlocked: count >= 1,
				progress: Math.min(1, count),
				target: 1
			};
		}
	},
	{
		id: "zen_ten",
		name: "Calm Mind",
		description: "Complete 10 Zen Mode puzzles.",
		category: "zen",
		icon: "wind",
		modes: ["zen"],
		target: 10,
		evaluate: ({ modeStats, records }) => {
			const count = Math.max(modeStats.zen.puzzlesCompleted, records.zenLegacyBaseline + records.zenSolvedKeys.length);
			return {
				unlocked: count >= 10,
				progress: Math.min(10, count),
				target: 10
			};
		}
	},
	{
		id: "zen_hundred_arrows",
		name: "Flow State",
		description: "Clear 100 arrows in Zen Mode.",
		category: "zen",
		icon: "leaf",
		modes: ["zen"],
		target: 100,
		evaluate: ({ modeStats }) => {
			const arrows = modeStats.zen.totalArrowsCleared;
			return {
				unlocked: arrows >= 100,
				progress: Math.min(100, arrows),
				target: 100
			};
		}
	},
	{
		id: "freeplay_first",
		name: "Custom Explorer",
		description: "Complete your first Free Play puzzle.",
		category: "freeplay",
		icon: "sparkles",
		modes: ["freeplay"],
		target: 1,
		evaluate: ({ modeStats, records }) => {
			const count = Math.max(modeStats.freeplay.puzzlesCompleted, records.freeplayLegacyBaseline + records.freeplaySolvedKeys.length);
			return {
				unlocked: count >= 1,
				progress: Math.min(1, count),
				target: 1
			};
		}
	},
	{
		id: "shape_explorer",
		name: "Shape Collector",
		description: "Complete Free Play puzzles across 5 distinct shapes.",
		category: "freeplay",
		icon: "shapes",
		modes: ["freeplay"],
		target: 5,
		evaluate: ({ records }) => {
			const count = records.freeplayShapesCompleted.length;
			return {
				unlocked: count >= 5,
				progress: Math.min(5, count),
				target: 5
			};
		}
	},
	{
		id: "master_challenge",
		name: "Master Challenge",
		description: "Complete a validated Master-difficulty Free Play puzzle.",
		category: "freeplay",
		icon: "trophy",
		modes: ["freeplay"],
		target: 1,
		evaluate: ({ records }) => ({
			unlocked: records.freeplayValidatedMasterEarned,
			progress: records.freeplayValidatedMasterEarned ? 1 : 0,
			target: 1
		})
	}
];
function collectAllDailyDates(records, dailyState) {
	const set = new Set(records.dailyCompletedDates);
	for (const rec of Object.values(dailyState.records)) if (rec.completed) set.add(rec.dateKey);
	return Array.from(set).sort();
}
var PLAYER_TITLES = [
	{
		minAchievements: 0,
		title: "Beginner"
	},
	{
		minAchievements: 5,
		title: "Puzzle Explorer"
	},
	{
		minAchievements: 10,
		title: "Path Finder"
	},
	{
		minAchievements: 15,
		title: "Arrow Expert"
	},
	{
		minAchievements: 20,
		title: "Maze Master"
	},
	{
		minAchievements: 30,
		title: "ArrowFlow Legend"
	}
];
function getEarnedPlayerTitle(unlockedCount) {
	let current = PLAYER_TITLES[0];
	let next = null;
	for (let i = 0; i < PLAYER_TITLES.length; i++) if (unlockedCount >= PLAYER_TITLES[i].minAchievements) {
		current = PLAYER_TITLES[i];
		next = PLAYER_TITLES[i + 1] ?? null;
	}
	return {
		current,
		next
	};
}
function createDefaultAchievementsState() {
	return {
		version: 1,
		unlocked: {}
	};
}
var VALID_ACHIEVEMENT_IDS = new Set(ACHIEVEMENT_CATALOG.map((a) => a.id));
function normalizeAchievementsState(raw) {
	const fallback = createDefaultAchievementsState();
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) return fallback;
	const obj = raw;
	if (obj.version !== 1) return fallback;
	const rawUnlocked = obj.unlocked && typeof obj.unlocked === "object" && !Array.isArray(obj.unlocked) ? obj.unlocked : {};
	const unlocked = {};
	for (const [id, item] of Object.entries(rawUnlocked)) {
		if (!VALID_ACHIEVEMENT_IDS.has(id) || !item || typeof item !== "object" || Array.isArray(item)) continue;
		const rec = item;
		unlocked[id] = {
			id,
			unlockedAt: typeof rec.unlockedAt === "string" ? rec.unlockedAt : "",
			notified: typeof rec.notified === "boolean" ? rec.notified : true,
			retroactive: typeof rec.retroactive === "boolean" ? rec.retroactive : void 0
		};
	}
	return {
		version: 1,
		unlocked
	};
}
function loadAchievementsState(storage = getBrowserStorage$1()) {
	const raw = safeGet$1(storage, PHASE06_STORAGE_KEYS.achievements);
	if (!raw) return {
		state: createDefaultAchievementsState(),
		existed: false
	};
	return {
		state: normalizeAchievementsState(safeParseJson$1(raw)),
		existed: true
	};
}
function saveAchievementsState(state, storage = getBrowserStorage$1()) {
	safeSet$1(storage, PHASE06_STORAGE_KEYS.achievements, JSON.stringify(state));
}
/**
* Evaluates all 30 achievements deterministically and idempotently.
* - Permanent unlocks: once unlocked, an entry is never revoked unless data is reset.
* - When `silent` is true (e.g. historical v0.5.0 migration), unlocks are marked
*   `notified: true, retroactive: true` and `newlyUnlocked` returns empty for notifications
*   unless caller explicitly checks `unlockedIds`.
*/
function evaluateAndUnlockAchievements(prev, ctx, options) {
	const nowIso = options?.nowIso ?? (/* @__PURE__ */ new Date()).toISOString();
	const silent = Boolean(options?.silent);
	const nextUnlocked = { ...prev.unlocked };
	const newlyUnlocked = [];
	const retroactiveIds = [];
	for (const def of ACHIEVEMENT_CATALOG) {
		if (nextUnlocked[def.id]) continue;
		if (def.evaluate(ctx).unlocked) {
			nextUnlocked[def.id] = {
				id: def.id,
				unlockedAt: nowIso,
				notified: silent,
				...silent ? { retroactive: true } : {}
			};
			if (silent) retroactiveIds.push(def.id);
			else newlyUnlocked.push(def);
		}
	}
	if (newlyUnlocked.length === 0 && retroactiveIds.length === 0) return {
		nextState: prev,
		newlyUnlocked: [],
		retroactiveIds: []
	};
	return {
		nextState: {
			version: 1,
			unlocked: nextUnlocked
		},
		newlyUnlocked,
		retroactiveIds
	};
}
function getAchievementDisplayList(state, ctx) {
	const todayUtcKey = ctx.todayUtcKey ?? getUtcDateKey();
	const fullCtx = {
		...ctx,
		todayUtcKey
	};
	return ACHIEVEMENT_CATALOG.map((definition) => {
		const record = state.unlocked[definition.id];
		const evalRes = definition.evaluate(fullCtx);
		const unlocked = Boolean(record) || evalRes.unlocked;
		return {
			definition,
			unlocked,
			unlockedAt: record?.unlockedAt ?? null,
			progress: unlocked ? definition.target : Math.min(definition.target, evalRes.progress),
			target: definition.target
		};
	});
}
// src/game/profile.ts
var PLAYER_AVATARS = [
	{
		id: "compass",
		label: "Compass",
		accentColor: "#2563EB",
		bgColor: "#EFF6FF"
	},
	{
		id: "star",
		label: "Star",
		accentColor: "#D97706",
		bgColor: "#FFFBEB"
	},
	{
		id: "flame",
		label: "Flame",
		accentColor: "#EA580C",
		bgColor: "#FFF7ED"
	},
	{
		id: "leaf",
		label: "Leaf",
		accentColor: "#10B981",
		bgColor: "#ECFDF5"
	},
	{
		id: "crown",
		label: "Crown",
		accentColor: "#7C3AED",
		bgColor: "#F5F3FF"
	},
	{
		id: "rocket",
		label: "Rocket",
		accentColor: "#0891B2",
		bgColor: "#ECFEFF"
	}
];
var DEFAULT_DISPLAY_NAME = "Player";
var VALID_AVATAR_IDS = new Set(PLAYER_AVATARS.map((a) => a.id));
/**
* Validates and sanitizes the local display name cleanly:
* - Strips control/unsafe angle brackets.
* - Collapses repeated whitespace and trims.
* - Bounds length to 1..20 chars, falling back to `"Player"` when empty.
*/
function sanitizeDisplayName(raw) {
	if (typeof raw !== "string") return DEFAULT_DISPLAY_NAME;
	const cleaned = raw.replace(/[\u0000-\u001F\u007F<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 20);
	return cleaned.length > 0 ? cleaned : DEFAULT_DISPLAY_NAME;
}
function createDefaultProfileState(nowIso) {
	return {
		version: 1,
		displayName: DEFAULT_DISPLAY_NAME,
		avatarId: "compass",
		createdAt: nowIso ?? (/* @__PURE__ */ new Date()).toISOString()
	};
}
function normalizeProfileState(raw) {
	const fallback = createDefaultProfileState();
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) return fallback;
	const obj = raw;
	if (obj.version !== 1) return fallback;
	const avatarCandidate = typeof obj.avatarId === "string" ? obj.avatarId : "compass";
	const avatarId = VALID_AVATAR_IDS.has(avatarCandidate) ? avatarCandidate : "compass";
	return {
		version: 1,
		displayName: sanitizeDisplayName(obj.displayName),
		avatarId,
		createdAt: typeof obj.createdAt === "string" && obj.createdAt.length > 0 ? obj.createdAt : fallback.createdAt
	};
}
function loadProfileState(storage = getBrowserStorage$1()) {
	const raw = safeGet$1(storage, PHASE06_STORAGE_KEYS.profile);
	if (!raw) return {
		state: createDefaultProfileState(),
		existed: false
	};
	return {
		state: normalizeProfileState(safeParseJson$1(raw)),
		existed: true
	};
}
function saveProfileState(profile, storage = getBrowserStorage$1()) {
	safeSet$1(storage, PHASE06_STORAGE_KEYS.profile, JSON.stringify(profile));
}
function derivePlayerProfileSummary(params) {
	const todayUtcKey = params.todayUtcKey ?? getUtcDateKey();
	const unlockedCount = Object.keys(params.achievements.unlocked).length;
	const { current: title, next: nextTitle } = getEarnedPlayerTitle(unlockedCount);
	const campaign = getCampaignProgress(params.progression);
	const currentSectionId = getSectionForLevel(params.progression.currentCampaignLevel);
	const currentSectionTitle = CHAPTERS[currentSectionId - 1]?.name ?? `Section ${currentSectionId}`;
	const allDailyDates = collectAllDailyDates(params.records, params.dailyState);
	const dailyStreak = computeDailyStreaks(allDailyDates, todayUtcKey);
	const totalPuzzlesCompleted = countUniquePuzzlesCompletedAllModes(params.progression, params.records, params.modeStats, params.dailyState);
	return {
		displayName: params.profile.displayName,
		avatarId: params.profile.avatarId,
		title,
		nextTitle,
		achievementsUnlocked: unlockedCount,
		achievementsTotal: 30,
		totalPuzzlesCompleted,
		campaignCompleted: campaign.completed,
		campaignTotal: 100,
		campaignPercent: campaign.percent,
		currentSectionId,
		currentSectionTitle,
		bestComboAllModes: Math.max(params.progression.bestComboAll, params.records.crossModeBestCombo),
		dailyStreak,
		zenCompleted: Math.max(params.modeStats.zen.puzzlesCompleted, params.records.zenLegacyBaseline + params.records.zenSolvedKeys.length),
		freeplayCompleted: Math.max(params.modeStats.freeplay.puzzlesCompleted, params.records.freeplayLegacyBaseline + params.records.freeplaySolvedKeys.length)
	};
}
/**
* Loads Profile, Records, and Achievements safely and performs a one-time
* quiet, idempotent retroactive migration of provable v0.5.0 history without
* fabricating unrecorded stats or flooding the player with unlock banners.
*/
function initializePhase06State(params) {
	const storage = params.storage === void 0 ? getBrowserStorage$1() : params.storage;
	const todayUtcKey = params.todayUtcKey ?? getUtcDateKey();
	const loadedProfile = loadProfileState(storage);
	const profile = loadedProfile.state;
	if (!loadedProfile.existed) saveProfileState(profile, storage);
	const loadedRecords = loadRecordsState(storage);
	let records = loadedRecords.state;
	if (!loadedRecords.existed) {
		records = buildInitialRecordsFromV05(params.progression, params.modeStats, params.dailyState);
		saveRecordsState(records, storage);
	}
	const loadedAchievements = loadAchievementsState(storage);
	let achievements = loadedAchievements.state;
	let retroactiveCount = 0;
	const evalRes = evaluateAndUnlockAchievements(achievements, {
		progression: params.progression,
		modeStats: params.modeStats,
		dailyState: params.dailyState,
		records,
		todayUtcKey
	}, { silent: true });
	if (evalRes.retroactiveIds.length > 0) {
		achievements = evalRes.nextState;
		retroactiveCount = evalRes.retroactiveIds.length;
		saveAchievementsState(achievements, storage);
	} else if (!loadedAchievements.existed) {
		achievements = createDefaultAchievementsState();
		saveAchievementsState(achievements, storage);
	}
	return {
		profile,
		records,
		achievements,
		retroactiveCount
	};
}
// src/game/audio.ts
var HAPTIC_PATTERNS = {
	clear: 10,
	blocked: [
		18,
		22,
		18
	],
	heartLoss: 34,
	comboMilestone: [
		14,
		16,
		14
	],
	victory: [
		16,
		24,
		18,
		24,
		28
	],
	gameOver: [
		32,
		24,
		32
	],
	achievement: [
		12,
		20,
		18
	],
	button: 8
};
var HAPTIC_COOLDOWN_MS = {
	clear: 55,
	blocked: 80,
	heartLoss: 120,
	comboMilestone: 140,
	victory: 200,
	gameOver: 200,
	achievement: 220,
	button: 45
};
var defaultWebHapticAdapter = {
	trigger(pattern) {
		if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") try {
			return Boolean(navigator.vibrate(pattern));
		} catch {
			return false;
		}
		return false;
	},
	cancel() {
		if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") try {
			navigator.vibrate(0);
		} catch {}
	}
};
var activeHapticAdapter = defaultWebHapticAdapter;
var lastHapticAtMs = 0;
function setHapticAdapter(adapter) {
	activeHapticAdapter = adapter ?? defaultWebHapticAdapter;
}
var SoundEngine = class {
	constructor() {
		this.ctx = null;
		this.masterGain = null;
		this.compressor = null;
		this.slitherNoiseBuffer = null;
		this.muted = false;
		this.gestureUnlocked = false;
		this.hidden = false;
		this.activeVoices = 0;
		this.maxConcurrentVoices = 12;
		this.voiceTimers = /* @__PURE__ */ new Set();
		this.lastClearSoundMs = 0;
		this.lastButtonSoundMs = 0;
	}
	setMuted(muted) {
		this.muted = muted;
		if (this.masterGain && this.ctx) this.masterGain.gain.setTargetAtTime(muted ? 0 : .85, this.ctx.currentTime, .015);
	}
	isMuted() {
		return this.muted;
	}
	setAppHidden(hidden) {
		this.hidden = hidden;
		if (!this.ctx) return;
		if (hidden) {
			if (this.ctx.state === "running") this.ctx.suspend().catch(() => {});
		} else if (this.gestureUnlocked && !this.muted && (this.ctx.state === "suspended" || this.ctx.state === "interrupted")) this.ctx.resume().catch(() => {});
	}
	/**
	* Call strictly from direct user pointer/key gesture handlers so browsers
	* never emit autoplay AudioContext warnings on automatic page loads.
	*/
	unlockFromGesture() {
		this.gestureUnlocked = true;
		this.ensureContext();
		if (this.ctx && !this.hidden && (this.ctx.state === "suspended" || this.ctx.state === "interrupted")) this.ctx.resume().catch(() => {});
	}
	/** Backward-compatible alias that safely requires prior user gesture or current gesture context. */
	unlock() {
		this.unlockFromGesture();
	}
	ensureContext() {
		if (typeof window === "undefined" || !this.gestureUnlocked) return null;
		if (!this.ctx) {
			const AudioCtor = window.AudioContext || window.webkitAudioContext;
			if (!AudioCtor) return null;
			const ctx = new AudioCtor();
			const compressor = ctx.createDynamicsCompressor();
			compressor.threshold.setValueAtTime(-16, ctx.currentTime);
			compressor.knee.setValueAtTime(14, ctx.currentTime);
			compressor.ratio.setValueAtTime(4, ctx.currentTime);
			compressor.attack.setValueAtTime(.004, ctx.currentTime);
			compressor.release.setValueAtTime(.14, ctx.currentTime);
			const master = ctx.createGain();
			master.gain.setValueAtTime(this.muted ? 0 : .85, ctx.currentTime);
			compressor.connect(master);
			master.connect(ctx.destination);
			ctx.onstatechange = () => {
				if (!this.hidden && this.gestureUnlocked && !this.muted && (ctx.state === "suspended" || ctx.state === "interrupted")) ctx.resume().catch(() => {});
			};
			this.ctx = ctx;
			this.compressor = compressor;
			this.masterGain = master;
			this.slitherNoiseBuffer = null;
		}
		return this.ctx;
	}
	getSlitherNoiseBuffer(ctx) {
		if (this.slitherNoiseBuffer && this.slitherNoiseBuffer.sampleRate === ctx.sampleRate) return this.slitherNoiseBuffer;
		const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * .145));
		const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
		const data = buffer.getChannelData(0);
		for (let i = 0; i < sampleCount; i++) data[i] = (Math.random() * 2 - 1) * Math.sin(i / sampleCount * Math.PI);
		this.slitherNoiseBuffer = buffer;
		return buffer;
	}
	getReadyOutput() {
		if (this.muted || this.hidden || !this.gestureUnlocked) return null;
		const ctx = this.ensureContext();
		if (!ctx || !this.compressor) return null;
		if (ctx.state === "suspended" || ctx.state === "interrupted") ctx.resume().catch(() => {});
		if (this.activeVoices >= this.maxConcurrentVoices) return null;
		return {
			ctx,
			out: this.compressor
		};
	}
	trackVoice(durationSec) {
		if (this.activeVoices >= this.maxConcurrentVoices) return false;
		this.activeVoices += 1;
		if (typeof window !== "undefined") {
			const id = window.setTimeout(() => {
				this.voiceTimers.delete(id);
				this.activeVoices = Math.max(0, this.activeVoices - 1);
			}, Math.max(40, Math.ceil(durationSec * 1e3) + 25));
			this.voiceTimers.add(id);
		} else this.activeVoices = Math.max(0, this.activeVoices - 1);
		return true;
	}
	disposeTimers() {
		if (typeof window !== "undefined") this.voiceTimers.forEach((id) => window.clearTimeout(id));
		this.voiceTimers.clear();
		this.activeVoices = 0;
	}
	autoDisconnect(source, nodes) {
		source.onended = () => {
			for (let i = 0; i < nodes.length; i++) try {
				nodes[i].disconnect();
			} catch {}
		};
	}
	playButtonPress() {
		const nowPerf = typeof performance !== "undefined" ? performance.now() : Date.now();
		if (nowPerf - this.lastButtonSoundMs < 40) return;
		const ready = this.getReadyOutput();
		if (!ready || !this.trackVoice(.06)) return;
		this.lastButtonSoundMs = nowPerf;
		const { ctx, out } = ready;
		const now = ctx.currentTime;
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "sine";
		osc.frequency.setValueAtTime(520, now);
		osc.frequency.exponentialRampToValueAtTime(340, now + .045);
		gain.gain.setValueAtTime(1e-4, now);
		gain.gain.linearRampToValueAtTime(.065, now + .006);
		gain.gain.exponentialRampToValueAtTime(1e-4, now + .05);
		osc.connect(gain);
		gain.connect(out);
		this.autoDisconnect(osc, [osc, gain]);
		osc.start(now);
		osc.stop(now + .055);
	}
	playClearSlither(combo) {
		const nowPerf = typeof performance !== "undefined" ? performance.now() : Date.now();
		if (nowPerf - this.lastClearSoundMs < 35) return;
		const ready = this.getReadyOutput();
		if (!ready || !this.trackVoice(.18)) return;
		this.lastClearSoundMs = nowPerf;
		const { ctx, out } = ready;
		const now = ctx.currentTime;
		const baseFreq = getSlitherPitch(combo);
		const dur = .145;
		const noise = ctx.createBufferSource();
		noise.buffer = this.getSlitherNoiseBuffer(ctx);
		const bp = ctx.createBiquadFilter();
		bp.type = "bandpass";
		bp.Q.setValueAtTime(2.5, now);
		bp.frequency.setValueAtTime(baseFreq * 1.05, now);
		bp.frequency.exponentialRampToValueAtTime(baseFreq * 2.6, now + dur);
		const nGain = ctx.createGain();
		nGain.gain.setValueAtTime(1e-4, now);
		nGain.gain.linearRampToValueAtTime(.075, now + .02);
		nGain.gain.exponentialRampToValueAtTime(1e-4, now + dur);
		noise.connect(bp);
		bp.connect(nGain);
		nGain.connect(out);
		this.autoDisconnect(noise, [
			noise,
			bp,
			nGain
		]);
		noise.start(now);
		const osc = ctx.createOscillator();
		const oGain = ctx.createGain();
		osc.type = "triangle";
		osc.frequency.setValueAtTime(baseFreq * .9, now);
		osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.08, now + .05);
		osc.frequency.exponentialRampToValueAtTime(baseFreq, now + .14);
		oGain.gain.setValueAtTime(1e-4, now);
		oGain.gain.linearRampToValueAtTime(.14, now + .012);
		oGain.gain.exponentialRampToValueAtTime(1e-4, now + .15);
		osc.connect(oGain);
		oGain.connect(out);
		this.autoDisconnect(osc, [osc, oGain]);
		osc.start(now);
		osc.stop(now + .16);
	}
	playBlockedThud() {
		const ready = this.getReadyOutput();
		if (!ready || !this.trackVoice(.16)) return;
		const { ctx, out } = ready;
		const now = ctx.currentTime;
		const osc = ctx.createOscillator();
		const filter = ctx.createBiquadFilter();
		const gain = ctx.createGain();
		osc.type = "sine";
		osc.frequency.setValueAtTime(145, now);
		osc.frequency.exponentialRampToValueAtTime(68, now + .11);
		filter.type = "lowpass";
		filter.frequency.setValueAtTime(290, now);
		gain.gain.setValueAtTime(1e-4, now);
		gain.gain.linearRampToValueAtTime(.22, now + .01);
		gain.gain.exponentialRampToValueAtTime(1e-4, now + .14);
		osc.connect(filter);
		filter.connect(gain);
		gain.connect(out);
		this.autoDisconnect(osc, [
			osc,
			filter,
			gain
		]);
		osc.start(now);
		osc.stop(now + .15);
	}
	playHeartLoss() {
		const ready = this.getReadyOutput();
		if (!ready || !this.trackVoice(.22)) return;
		const { ctx, out } = ready;
		const now = ctx.currentTime;
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "triangle";
		osc.frequency.setValueAtTime(260, now);
		osc.frequency.exponentialRampToValueAtTime(148, now + .18);
		gain.gain.setValueAtTime(1e-4, now);
		gain.gain.linearRampToValueAtTime(.13, now + .012);
		gain.gain.exponentialRampToValueAtTime(1e-4, now + .19);
		osc.connect(gain);
		gain.connect(out);
		this.autoDisconnect(osc, [osc, gain]);
		osc.start(now);
		osc.stop(now + .21);
	}
	playHintPing() {
		const ready = this.getReadyOutput();
		if (!ready || !this.trackVoice(.28)) return;
		const { ctx, out } = ready;
		const now = ctx.currentTime;
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "sine";
		osc.frequency.setValueAtTime(659.25, now);
		osc.frequency.exponentialRampToValueAtTime(987.77, now + .15);
		gain.gain.setValueAtTime(1e-4, now);
		gain.gain.linearRampToValueAtTime(.11, now + .014);
		gain.gain.exponentialRampToValueAtTime(1e-4, now + .24);
		osc.connect(gain);
		gain.connect(out);
		this.autoDisconnect(osc, [osc, gain]);
		osc.start(now);
		osc.stop(now + .26);
	}
	playComboMilestone(threshold) {
		const ready = this.getReadyOutput();
		if (!ready || !this.trackVoice(.32)) return;
		const { ctx, out } = ready;
		const now = ctx.currentTime;
		const base = threshold >= 20 ? 880 : threshold >= 12 ? 783.99 : threshold >= 8 ? 698.46 : threshold >= 5 ? 659.25 : 587.33;
		[
			base,
			base * 1.25,
			base * 1.5
		].forEach((freq, idx) => {
			const start = now + idx * .036;
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "sine";
			osc.frequency.setValueAtTime(freq, start);
			gain.gain.setValueAtTime(1e-4, start);
			gain.gain.linearRampToValueAtTime(.085, start + .012);
			gain.gain.exponentialRampToValueAtTime(1e-4, start + .24);
			osc.connect(gain);
			gain.connect(out);
			this.autoDisconnect(osc, [osc, gain]);
			osc.start(start);
			osc.stop(start + .26);
		});
	}
	playLevelComplete() {
		const ready = this.getReadyOutput();
		if (!ready || !this.trackVoice(.75)) return;
		const { ctx, out } = ready;
		const now = ctx.currentTime;
		[
			523.25,
			659.25,
			783.99,
			1046.5,
			1318.51
		].forEach((freq, idx) => {
			const start = now + idx * .064;
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "triangle";
			osc.frequency.setValueAtTime(freq, start);
			gain.gain.setValueAtTime(1e-4, start);
			gain.gain.linearRampToValueAtTime(.115, start + .015);
			gain.gain.exponentialRampToValueAtTime(1e-4, start + .42);
			osc.connect(gain);
			gain.connect(out);
			this.autoDisconnect(osc, [osc, gain]);
			osc.start(start);
			osc.stop(start + .44);
		});
	}
	playSectionUnlock() {
		const ready = this.getReadyOutput();
		if (!ready || !this.trackVoice(.9)) return;
		const { ctx, out } = ready;
		const now = ctx.currentTime;
		[
			523.25,
			659.25,
			783.99,
			1046.5,
			1318.51,
			1567.98
		].forEach((freq, idx) => {
			const start = now + idx * .068;
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = idx % 2 === 0 ? "triangle" : "sine";
			osc.frequency.setValueAtTime(freq, start);
			gain.gain.setValueAtTime(1e-4, start);
			gain.gain.linearRampToValueAtTime(.12, start + .016);
			gain.gain.exponentialRampToValueAtTime(1e-4, start + .5);
			osc.connect(gain);
			gain.connect(out);
			this.autoDisconnect(osc, [osc, gain]);
			osc.start(start);
			osc.stop(start + .52);
		});
	}
	playCampaignComplete() {
		const ready = this.getReadyOutput();
		if (!ready || !this.trackVoice(1.1)) return;
		const { ctx, out } = ready;
		const now = ctx.currentTime;
		[
			523.25,
			659.25,
			783.99,
			987.77,
			1046.5,
			1318.51,
			1567.98
		].forEach((freq, idx) => {
			const start = now + idx * .075;
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "triangle";
			osc.frequency.setValueAtTime(freq, start);
			gain.gain.setValueAtTime(1e-4, start);
			gain.gain.linearRampToValueAtTime(.125, start + .016);
			gain.gain.exponentialRampToValueAtTime(1e-4, start + .58);
			osc.connect(gain);
			gain.connect(out);
			this.autoDisconnect(osc, [osc, gain]);
			osc.start(start);
			osc.stop(start + .6);
		});
	}
	playAchievementUnlock() {
		const ready = this.getReadyOutput();
		if (!ready || !this.trackVoice(.55)) return;
		const { ctx, out } = ready;
		const now = ctx.currentTime;
		[
			659.25,
			880,
			1174.66
		].forEach((freq, idx) => {
			const start = now + idx * .052;
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "sine";
			osc.frequency.setValueAtTime(freq, start);
			gain.gain.setValueAtTime(1e-4, start);
			gain.gain.linearRampToValueAtTime(.095, start + .012);
			gain.gain.exponentialRampToValueAtTime(1e-4, start + .34);
			osc.connect(gain);
			gain.connect(out);
			this.autoDisconnect(osc, [osc, gain]);
			osc.start(start);
			osc.stop(start + .36);
		});
	}
	playGameOver() {
		const ready = this.getReadyOutput();
		if (!ready || !this.trackVoice(.55)) return;
		const { ctx, out } = ready;
		const now = ctx.currentTime;
		[
			392,
			329.63,
			261.63
		].forEach((freq, idx) => {
			const start = now + idx * .095;
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "sine";
			osc.frequency.setValueAtTime(freq, start);
			gain.gain.setValueAtTime(1e-4, start);
			gain.gain.linearRampToValueAtTime(.13, start + .02);
			gain.gain.exponentialRampToValueAtTime(1e-4, start + .28);
			osc.connect(gain);
			gain.connect(out);
			this.autoDisconnect(osc, [osc, gain]);
			osc.start(start);
			osc.stop(start + .3);
		});
	}
};
var soundEngine = new SoundEngine();
function isAppHiddenForHaptics() {
	return typeof document !== "undefined" && Boolean(document.hidden);
}
function triggerHapticPreset(preset, enabled = true, nowMs = typeof performance !== "undefined" ? performance.now() : Date.now()) {
	if (!enabled || isAppHiddenForHaptics()) return false;
	const cooldown = HAPTIC_COOLDOWN_MS[preset];
	if (nowMs - lastHapticAtMs < cooldown) return false;
	lastHapticAtMs = nowMs;
	if (typeof activeHapticAdapter.triggerPreset === "function") return activeHapticAdapter.triggerPreset(preset);
	return triggerHaptic(HAPTIC_PATTERNS[preset], enabled);
}
function triggerHaptic(pattern, enabled = true) {
	if (!enabled || isAppHiddenForHaptics()) return false;
	return activeHapticAdapter.trigger(pattern);
}
function cancelHaptics() {
	activeHapticAdapter.cancel();
}
// src/components/ArrowFlowLogo.tsx
/**
* Temporary replaceable ArrowFlow emblem preserving the approved interlocking
* cobalt/emerald winding arrows on a transparent background until final SVG drop-in.
*/
function ArrowFlowMark({ className = "h-16 w-16" }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		viewBox: "0 0 88 80",
		"aria-hidden": "true",
		className: `shrink-0 ${className}`,
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
				opacity: "0.14",
				fill: "none",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M16 57 V31 C16 21 23 15 33 15 H55",
					stroke: "#1E3A8A",
					strokeWidth: "11",
					transform: "translate(0 3)"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M70 30 V49 C70 59 63 65 53 65 H36",
					stroke: "#065F46",
					strokeWidth: "11",
					transform: "translate(0 3)"
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
				fill: "none",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M16 55 V29 C16 20 23 14 32 14 H56",
					stroke: "#2563EB",
					strokeWidth: "11"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
					points: "73,14 53,2.5 53,25.5",
					fill: "#2563EB",
					stroke: "none"
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
				fill: "none",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M70 29 V49 C70 58 63 64 54 64 H34",
					stroke: "#10B981",
					strokeWidth: "11"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
					points: "17,64 37,52.5 37,75.5",
					fill: "#10B981",
					stroke: "none"
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
				fill: "none",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("path", {
						d: "M36 41 H45 C49.5 41 52 38.5 52 34.5 V31.5",
						stroke: "#FFFFFF",
						strokeWidth: "14"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("path", {
						d: "M36 41 H45 C49.5 41 52 38.5 52 34.5 V32",
						stroke: "#F59E0B",
						strokeWidth: "7.5"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
						points: "52,23 44.5,34.5 59.5,34.5",
						fill: "#EC4899",
						stroke: "none"
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "32",
				cy: "41",
				r: "3.5",
				fill: "#0891B2"
			})
		]
	});
}
/**
* Replaceable ArrowFlow brand wordmark slot (transparent background, navy "Arrow",
* cobalt "Flow", and "COLORFUL ARROW PUZZLE" subtitle).
*/
function ArrowFlowLogo({ size = "lg", layout = "stacked", showSubtitle = true, customSvgSlot }) {
	if (customSvgSlot) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "mx-auto flex w-[88%] max-w-[340px] items-center justify-center md:mx-0 md:w-full md:justify-start",
		"data-testid": "arrowflow-logo",
		children: customSvgSlot
	});
	const markClass = size === "lg" ? "h-10 w-[44px] sm:h-13 sm:w-[58px] md:h-[58px] md:w-[64px] lg:h-[68px] lg:w-[76px]" : size === "md" ? "h-11 w-12" : "h-7 w-8";
	const titleClass = size === "lg" ? "text-[31px] leading-[0.98] font-black tracking-[-0.04em] sm:text-[38px] md:text-[40px] lg:text-[48px]" : size === "md" ? "text-2xl leading-none font-black tracking-[-0.035em]" : "text-base leading-none font-black tracking-[-0.03em]";
	const subtitleClass = size === "lg" ? "mt-1 text-[10px] font-extrabold tracking-[0.11em] text-[#53627A] uppercase sm:mt-1.5 sm:text-[11px]" : "mt-1 text-[10px] font-extrabold tracking-[0.07em] text-[#53627A] uppercase";
	if (layout === "inline") return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "flex items-center gap-3",
		"data-testid": "arrowflow-logo",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowFlowMark, { className: markClass }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "text-left",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h1", {
				className: titleClass,
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "text-[#121826]",
					children: "Arrow"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "text-[#2563EB]",
					children: "Flow"
				})]
			}), showSubtitle && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: subtitleClass,
				children: "Colorful Arrow Puzzle"
			})]
		})]
	});
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "flex w-full max-w-[90%] flex-col items-center text-center md:max-w-full md:items-start md:text-left",
		"data-testid": "arrowflow-logo",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex flex-col items-center gap-1.5 sm:flex-row sm:items-center sm:gap-3.5 md:gap-4",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowFlowMark, { className: markClass }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "text-center sm:text-left",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h1", {
					className: titleClass,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-[#121826]",
						children: "Arrow"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-[#2563EB]",
						children: "Flow"
					})]
				}), showSubtitle && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: subtitleClass,
					children: "Colorful Arrow Puzzle"
				})]
			})]
		})
	});
}
// src/components/TitleScreen.tsx
/**
* Crystal Flow lightweight ambient backdrop using static radial washes and
* subtle GPU-composited drifting arrow motifs (transform + opacity only).
* Unmounts automatically during active gameplay so zero cycles compete with play.
*/
function AnimatedCrystalFlowBackground({ paused = false }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		"aria-hidden": "true",
		className: "pointer-events-none absolute inset-0 z-0 overflow-hidden",
		"data-testid": "home-animated-bg",
		style: paused ? { visibility: "hidden" } : void 0,
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "absolute -top-28 -left-24 h-88 w-88 rounded-full",
				style: { background: "radial-gradient(circle, rgba(37,99,235,0.16) 0%, rgba(37,99,235,0) 70%)" }
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "absolute -right-24 top-1/5 h-80 w-80 rounded-full",
				style: { background: "radial-gradient(circle, rgba(16,185,129,0.13) 0%, rgba(16,185,129,0) 70%)" }
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "absolute -bottom-24 left-1/4 h-88 w-88 rounded-full",
				style: { background: "radial-gradient(circle, rgba(124,58,237,0.08) 0%, rgba(124,58,237,0) 70%)" }
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
				className: "absolute inset-0 h-full w-full",
				viewBox: "0 0 420 840",
				preserveAspectRatio: "xMidYMid slice",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
						className: "af-drift-a",
						fill: "none",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M22 140 V92 Q22 72 42 72 H68",
							stroke: "#2563EB",
							strokeWidth: "11"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "82,72 64,61 64,83",
							fill: "#2563EB",
							stroke: "none"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
						className: "af-drift-b",
						style: { animationDelay: "-3s" },
						fill: "none",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M396 150 V198 Q396 218 376 218 H350",
							stroke: "#10B981",
							strokeWidth: "11"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "336,218 354,207 354,229",
							fill: "#10B981",
							stroke: "none"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
						className: "af-drift-c",
						style: { animationDelay: "-5s" },
						fill: "none",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M-8 370 H28 Q46 370 46 352 V328",
							stroke: "#F59E0B",
							strokeWidth: "10"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "46,314 35,332 57,332",
							fill: "#F59E0B",
							stroke: "none"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
						className: "af-drift-a",
						style: { animationDelay: "-7s" },
						fill: "none",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M428 450 H390 Q372 450 372 468 V496",
							stroke: "#0891B2",
							strokeWidth: "10"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "372,510 361,492 383,492",
							fill: "#0891B2",
							stroke: "none"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
						className: "af-drift-b",
						style: { animationDelay: "-2s" },
						fill: "none",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M24 620 V660 Q24 678 42 678 H70",
							stroke: "#EC4899",
							strokeWidth: "10"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "84,678 66,667 66,689",
							fill: "#EC4899",
							stroke: "none"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
						className: "af-drift-c",
						style: { animationDelay: "-9s" },
						fill: "none",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M394 700 V662 Q394 644 376 644 H348",
							stroke: "#7C3AED",
							strokeWidth: "10"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "334,644 352,633 352,655",
							fill: "#7C3AED",
							stroke: "none"
						})]
					})
				]
			})
		]
	});
}
function TitleScreen({ progression, profileSummary, todayDailyCompleted, dailyCurrentStreak, hapticsEnabled, reducedMotion, backgroundPaused = false, onStartCampaign, onOpenLevels, onStartZen, onOpenDaily, onOpenFreePlay, onOpenProfile, onOpenSettings, onPreviewBurst }) {
	const boardRef = import_react.useRef(null);
	const resetTimerRef = import_react.useRef(null);
	const [preview, setPreview] = import_react.useState(() => createTitleSnakePreview());
	import_react.useEffect(() => {
		const board = boardRef.current;
		return () => {
			if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);
			board?.clearAnimations();
		};
	}, []);
	const handleResetPreview = import_react.useCallback(() => {
		if (resetTimerRef.current !== null) {
			window.clearTimeout(resetTimerRef.current);
			resetTimerRef.current = null;
		}
		soundEngine.unlockFromGesture();
		soundEngine.playButtonPress();
		triggerHapticPreset("button", hapticsEnabled);
		boardRef.current?.clearAnimations();
		setPreview(createTitleSnakePreview());
	}, [hapticsEnabled]);
	const handlePreviewTap = import_react.useCallback((snake, clientX, clientY) => {
		soundEngine.unlockFromGesture();
		setPreview((prev) => {
			const occ = buildOccupancyFromSnakes(prev.rows, prev.cols, prev.snakes);
			if (!isSnakePathClear(occ, snake)) {
				const blockerInfo = findSnakeBlockerInfo(occ, snake);
				const dist = blockerInfo?.distance ?? 1;
				boardRef.current?.animateBlockedBump(snake, dist, blockerInfo?.blockerId ?? null);
				soundEngine.playBlockedThud();
				triggerHapticPreset("blocked", hapticsEnabled);
				return prev;
			}
			const color = VIVID_PALETTE[snake.colorIndex % VIVID_PALETTE.length];
			boardRef.current?.animateSlitherOut(snake, color);
			if (!reducedMotion) onPreviewBurst?.(clientX, clientY, color);
			soundEngine.playClearSlither(1);
			triggerHapticPreset("clear", hapticsEnabled);
			const remaining = prev.snakes.filter((s) => s.id !== snake.id);
			if (remaining.length === 0) {
				if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);
				resetTimerRef.current = window.setTimeout(() => {
					boardRef.current?.clearAnimations();
					setPreview(createTitleSnakePreview());
				}, reducedMotion ? 220 : 420);
			}
			return {
				...prev,
				snakes: remaining
			};
		});
	}, [
		hapticsEnabled,
		onPreviewBurst,
		reducedMotion
	]);
	const completedCount = progression.completedLevels.length;
	const allCleared = isCampaignComplete(progression);
	const targetLevel = clampCampaignLevel(progression.currentCampaignLevel);
	const activeSection = getSectionForLevel(targetLevel);
	const sectionChapter = CHAPTERS[activeSection - 1] ?? CHAPTERS[0];
	const sectionProg = getChapterProgress(activeSection, progression);
	const bestComboAll = Math.max(progression.bestComboAll, profileSummary?.bestComboAllModes ?? 0);
	const displayName = profileSummary?.displayName ?? "Player";
	const earnedTitle = profileSummary?.title.title ?? "Beginner";
	const avatarSpec = PLAYER_AVATARS.find((a) => a.id === (profileSummary?.avatarId ?? "compass")) ?? PLAYER_AVATARS[0];
	const statsPanel = /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "grid w-full grid-cols-3 divide-x divide-[#E1EAF6] rounded-2xl border border-[#DCE6F5] bg-white/92 py-2 shadow-[0_6px_18px_rgba(37,99,235,0.06)]",
		"data-testid": "title-progress-info",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-col items-center justify-center px-1.5 text-center",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "text-[10px] font-bold tracking-[0.03em] text-[#5B6980]",
					children: "Completed"
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
					className: "mt-0.5 text-sm leading-tight font-black text-[#059669] tabular-nums sm:text-base",
					"data-testid": "home-stat-completed",
					children: [
						completedCount,
						"/",
						100
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-col items-center justify-center px-1.5 text-center",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "text-[10px] font-bold tracking-[0.03em] text-[#5B6980]",
					children: "Best Combo"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "mt-0.5 text-sm leading-tight font-black text-[#121826] tabular-nums sm:text-base",
					"data-testid": "home-stat-combo",
					children: bestComboAll > 0 ? `${bestComboAll}×` : "—"
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-col items-center justify-center px-1.5 text-center",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "text-[10px] font-bold tracking-[0.03em] text-[#5B6980]",
					children: "Daily Streak"
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
					className: "mt-0.5 flex items-center gap-0.5 text-sm leading-tight font-black text-[#C2410C] tabular-nums sm:text-base",
					"data-testid": "home-stat-streak",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Flame, { className: "h-3.5 w-3.5 shrink-0 text-[#EA580C]" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [dailyCurrentStreak, "d"] })]
				})]
			})
		]
	});
	const modeBar = (isDesktop) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "grid w-full grid-cols-3 gap-2",
		role: "navigation",
		"aria-label": "Additional Game Modes",
		"data-testid": isDesktop ? "mode-bar-desktop" : "mode-bar-mobile",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
				type: "button",
				onClick: () => {
					soundEngine.unlockFromGesture();
					soundEngine.playButtonPress();
					triggerHapticPreset("button", hapticsEnabled);
					onStartZen();
				},
				"data-testid": isDesktop ? "mode-zen-button" : "mode-zen-button-mobile",
				className: "flex min-h-[62px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-2xl border border-[#A7E6CE] bg-[#ECFDF5]/95 px-1.5 py-2 text-center text-[#065F46] shadow-[0_3px_10px_rgba(16,185,129,0.09)] transition-all hover:border-[#10B981] hover:bg-[#D1FAE5]/85 active:scale-[0.97]",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(Leaf, { className: "h-4 w-4 shrink-0 text-[#059669]" }),
					/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-[11px] leading-tight font-extrabold tracking-tight",
						children: "Zen"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-[9.5px] leading-tight font-semibold text-[#047857]",
						children: "Relax & solve"
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
				type: "button",
				onClick: () => {
					soundEngine.unlockFromGesture();
					soundEngine.playButtonPress();
					triggerHapticPreset("button", hapticsEnabled);
					onOpenDaily();
				},
				"data-testid": isDesktop ? "mode-daily-button" : "mode-daily-button-mobile",
				className: "relative flex min-h-[62px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-2xl border border-[#F7CCA7] bg-[#FFF7ED]/95 px-1.5 py-2 text-center text-[#7C2D12] shadow-[0_3px_10px_rgba(234,88,12,0.09)] transition-all hover:border-[#EA580C] hover:bg-[#FFEDD5]/85 active:scale-[0.97]",
				children: [
					todayDailyCompleted && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						"aria-label": "Daily puzzle solved today",
						"data-testid": isDesktop ? "daily-solved-badge" : "daily-solved-badge-mobile",
						className: "absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#10B981] text-white",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "h-2.5 w-2.5 stroke-[3]" })
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(Calendar, { className: "h-4 w-4 shrink-0 text-[#EA580C]" }),
					/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-[11px] leading-tight font-extrabold tracking-tight",
						children: "Daily Puzzle"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-[9.5px] leading-tight font-semibold text-[#C2410C]",
						children: "Daily challenge"
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
				type: "button",
				onClick: () => {
					soundEngine.unlockFromGesture();
					soundEngine.playButtonPress();
					triggerHapticPreset("button", hapticsEnabled);
					onOpenFreePlay();
				},
				"data-testid": isDesktop ? "mode-freeplay-button" : "mode-freeplay-button-mobile",
				className: "flex min-h-[62px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-2xl border border-[#D4C8FA] bg-[#F5F3FF]/95 px-1.5 py-2 text-center text-[#4C1D95] shadow-[0_3px_10px_rgba(124,58,237,0.09)] transition-all hover:border-[#7C3AED] hover:bg-[#EDE9FE]/85 active:scale-[0.97]",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(Shuffle, { className: "h-4 w-4 shrink-0 text-[#7C3AED]" }),
					/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-[11px] leading-tight font-extrabold tracking-tight",
						children: "Free Play"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-[9.5px] leading-tight font-semibold text-[#6D28D9]",
						children: "Your challenge"
					})
				]
			})
		]
	});
	const campaignSectionCard = (isDesktop) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
		type: "button",
		"data-start": "true",
		"data-testid": isDesktop ? "start-button" : "start-button-mobile",
		onClick: () => {
			soundEngine.unlockFromGesture();
			soundEngine.playButtonPress();
			triggerHapticPreset("button", hapticsEnabled);
			onStartCampaign(targetLevel);
		},
		className: "af-btn-primary flex w-full cursor-pointer flex-col gap-2 rounded-[22px] bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] px-4 py-3 text-left text-white hover:from-[#1D4ED8] hover:to-[#1E40AF]",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex w-full items-center justify-between gap-2 text-[11px] font-bold text-blue-100",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
					className: "truncate",
					children: [
						"Section ",
						activeSection,
						" · ",
						sectionChapter.name
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
					className: "shrink-0 font-extrabold text-white tabular-nums",
					children: [
						sectionProg.completed,
						"/",
						sectionProg.total
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "h-1.5 w-full overflow-hidden rounded-full bg-white/25",
				"aria-hidden": "true",
				children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "h-full rounded-full bg-white transition-all duration-300",
					style: { width: `${Math.max(4, sectionProg.percent)}%` }
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex w-full items-center justify-between gap-2 pt-0.5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/20",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "h-4 w-4 fill-current text-white" })
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "leading-tight",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-[15px] font-black tracking-tight text-white sm:text-base",
							children: allCleared ? "Replay Finale" : "Continue Campaign"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-[11px] font-bold text-blue-100 tabular-nums",
							children: allCleared ? "All 100 Levels Cleared" : `Level ${targetLevel}`
						})]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, { className: "h-5 w-5 shrink-0 text-blue-100" })]
			})
		]
	});
	const actionButtons = (isDesktop) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "flex w-full flex-col gap-2 sm:gap-2.5",
		children: [
			campaignSectionCard(isDesktop),
			/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
				type: "button",
				onClick: () => {
					soundEngine.unlockFromGesture();
					soundEngine.playButtonPress();
					triggerHapticPreset("button", hapticsEnabled);
					onOpenLevels();
				},
				"data-testid": isDesktop ? "title-levels-button" : "title-levels-button-mobile",
				className: "af-btn-secondary flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-2xl border border-[#D8E2F2] bg-white px-4 py-2 text-sm font-extrabold text-[#1E2536] hover:bg-[#F3F7FD]",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(LayoutGrid, { className: "h-4 w-4 shrink-0 text-[#2563EB]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Select Level" })]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
					className: "text-xs font-bold text-[#53627A] tabular-nums",
					children: [
						completedCount,
						"/",
						100
					]
				})]
			}),
			modeBar(isDesktop)
		]
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "relative flex h-dvh w-full flex-col overflow-hidden bg-gradient-to-b from-[#E8F1FF] via-[#F5F9FF] to-[#EBF3FE] sm:px-8",
		style: {
			paddingTop: "max(0.65rem, env(safe-area-inset-top))",
			paddingBottom: "max(0.65rem, env(safe-area-inset-bottom))",
			paddingLeft: "max(0.95rem, env(safe-area-inset-left))",
			paddingRight: "max(0.95rem, env(safe-area-inset-right))"
		},
		"data-testid": "crystal-flow-home",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(AnimatedCrystalFlowBackground, { paused: backgroundPaused }),
			/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
				className: "relative z-10 flex shrink-0 items-center justify-between gap-2 pb-1",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => {
						soundEngine.unlockFromGesture();
						soundEngine.playButtonPress();
						triggerHapticPreset("button", hapticsEnabled);
						onOpenProfile();
					},
					"data-testid": "title-profile-button",
					"aria-label": `Open player profile for ${displayName}`,
					className: "flex min-h-[44px] max-w-[74%] cursor-pointer items-center gap-2.5 rounded-2xl border border-[#DCE6F5] bg-white/94 py-1.5 pr-3.5 pl-1.5 text-left shadow-[0_4px_12px_rgba(37,99,235,0.08)] transition-all hover:bg-white active:scale-[0.98]",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
						style: {
							backgroundColor: avatarSpec.bgColor,
							color: avatarSpec.accentColor
						},
						children: /* @__PURE__ */ import_jsx_runtime.jsx(PlayerAvatarGlyph, {
							avatarId: avatarSpec.id,
							className: "h-4.5 w-4.5"
						})
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
						className: "min-w-0 leading-tight",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "block truncate text-[13px] font-black tracking-tight text-[#121826]",
							children: displayName
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "block truncate text-[10px] font-bold text-[#2563EB]",
							children: earnedTitle
						})]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => {
						soundEngine.unlockFromGesture();
						soundEngine.playButtonPress();
						triggerHapticPreset("button", hapticsEnabled);
						onOpenSettings();
					},
					"data-testid": "title-settings-button",
					"aria-label": "Open settings",
					className: "flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-2xl border border-[#DCE6F5] bg-white/95 text-[#3B4457] shadow-[0_4px_12px_rgba(37,99,235,0.08)] transition-all hover:bg-white hover:text-[#121826] active:scale-[0.95]",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(Settings, { className: "h-5 w-5" })
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("main", {
				className: "cw-scroll relative z-10 min-h-0 flex-1 overflow-y-auto md:overflow-visible",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mx-auto flex min-h-full w-full max-w-5xl flex-col items-center justify-evenly gap-2.5 py-1 sm:gap-3.5 md:flex-row md:items-center md:justify-center md:gap-10 md:py-4 lg:gap-14",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
							className: "flex w-full max-w-[330px] shrink-0 flex-col items-center md:max-w-[370px] md:items-start lg:max-w-[410px]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowFlowLogo, {
								size: "lg",
								layout: "stacked",
								showSubtitle: true
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "mt-4 hidden w-full flex-col gap-3 md:flex lg:mt-5",
								children: [actionButtons(true), statsPanel]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("section", {
							className: "flex shrink-0 flex-col items-center justify-center",
							"aria-label": "Interactive ArrowFlow preview",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "relative",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									"aria-hidden": "true",
									className: "pointer-events-none absolute -inset-4 rounded-[36px]",
									style: { background: "radial-gradient(circle, rgba(37,99,235,0.14) 0%, rgba(16,185,129,0.08) 52%, rgba(255,255,255,0) 74%)" }
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "af-float af-preview-surface relative flex flex-col items-center rounded-[26px] border border-[#DCE6F5] bg-white/96 px-2.5 pt-2 pb-2 sm:rounded-[28px] sm:px-4 sm:pt-3 sm:pb-3",
									"data-testid": "home-preview-panel",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											onClick: handleResetPreview,
											"data-testid": "home-preview-reset",
											"aria-label": "Reset interactive preview",
											className: "absolute top-2 right-2 z-10 flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#E5E9F2] bg-[#F8FAFC] text-[#53627A] transition-colors hover:bg-[#EFF6FF] hover:text-[#2563EB] active:scale-95",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "h-3.5 w-3.5" })
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "relative h-[min(40vw,20dvh,168px)] w-[min(40vw,20dvh,168px)] shrink-0 overflow-hidden sm:h-[min(42vw,28dvh,236px)] sm:w-[min(42vw,28dvh,236px)] md:h-[min(34vw,46dvh,296px)] md:w-[min(34vw,46dvh,296px)]",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(SnakeBoard, {
												ref: boardRef,
												rows: preview.rows,
												cols: preview.cols,
												mask: preview.mask,
												snakes: preview.snakes,
												hintSnakeId: null,
												interactive: false,
												reducedMotion,
												boardKey: "title-preview",
												onTapSnake: handlePreviewTap,
												testId: "title-preview-board"
											})
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
											className: "mt-0.5 flex items-center gap-1.5 text-[10px] font-bold tracking-wide text-[#53627A] sm:text-xs",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												"aria-hidden": "true",
												className: "inline-block h-1.5 w-1.5 rounded-full bg-[#10B981]"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Tap an arrow to try" })]
										})
									]
								})]
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
							className: "flex w-full max-w-[330px] shrink-0 flex-col items-center gap-2 pb-0.5 md:hidden",
							children: [actionButtons(false), statsPanel]
						})
					]
				})
			})
		]
	});
}
// src/game/tutorial.ts
var TUTORIAL_PROMPTS = {
	1: {
		step: 1,
		title: "Clear an Arrow",
		instruction: "Tap an arrow to clear it."
	},
	2: {
		step: 2,
		title: "Blocked Arrows",
		instruction: "This arrow is blocked. Clear its path first."
	},
	3: {
		step: 3,
		title: "Watch Your Hearts",
		instruction: "Blocked moves cost a heart."
	},
	4: {
		step: 4,
		title: "Use a Hint",
		instruction: "Tap Hint to highlight a clear arrow without guessing."
	},
	5: {
		step: 5,
		title: "You're Ready!",
		instruction: "Finish clearing the remaining arrows to begin."
	}
};
function computeTutorialTargets(rows, cols, snakes) {
	const occ = buildOccupancyFromSnakes(rows, cols, snakes);
	const step1Snake = getClearableSnakes(occ, snakes).sort((a, b) => a.id - b.id)[0] ?? null;
	let step2Snake = snakes.filter((s) => !isSnakePathClear(occ, s)).sort((a, b) => a.id - b.id)[0] ?? null;
	let step2BlockerId = null;
	let step2BlockerDist = 1;
	if (step2Snake) {
		const info = findSnakeBlockerInfo(occ, step2Snake);
		if (info) {
			step2BlockerId = info.blockerId;
			step2BlockerDist = info.distance;
		}
	}
	return {
		step1ClearSnakeId: step1Snake?.id ?? null,
		step2BlockedSnakeId: step2Snake?.id ?? null,
		step2BlockerId,
		step2BlockerDist
	};
}
/**
* Finds the best currently blocked snake for Step 2 after Step 1 cleared a snake.
*/
function findCurrentTutorialBlockedTarget(rows, cols, snakes) {
	const occ = buildOccupancyFromSnakes(rows, cols, snakes);
	const blocked = snakes.filter((s) => !isSnakePathClear(occ, s)).sort((a, b) => a.id - b.id);
	for (const snake of blocked) {
		const info = findSnakeBlockerInfo(occ, snake);
		if (info) return {
			snake,
			blockerId: info.blockerId,
			distance: info.distance
		};
	}
	return null;
}
function shouldAutoStartTutorial(params) {
	if (params.tutorialCompleted) return false;
	if (params.autostartLevelParam !== null && params.autostartLevelParam > 1) return false;
	return true;
}
// src/components/TutorialOverlay.tsx
function TutorialBanner({ step, onAdvanceStep, onSkip }) {
	const prompt = TUTORIAL_PROMPTS[step];
	const needsNextButton = step === 2 || step === 3;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "mx-auto flex w-full max-w-md items-center justify-between gap-2.5 rounded-2xl border border-[#D8E2F4] bg-[#F4F8FF] px-3.5 py-2 shadow-[0_4px_14px_rgba(37,99,235,0.08)]",
		"data-testid": "tutorial-banner",
		"data-tutorial-step": step,
		role: "region",
		"aria-label": `Tutorial Step ${step} of 5`,
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "min-w-0 flex-1",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center gap-1.5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
					className: "text-[10px] font-extrabold tracking-wider text-[#2563EB] uppercase tabular-nums",
					children: [
						"Tutorial ",
						step,
						"/5"
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
					className: "text-[10px] font-bold text-[#647084]",
					children: ["· ", prompt.title]
				})]
			}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "mt-0.5 text-xs leading-snug font-bold text-[#141824] sm:text-[13px]",
				"data-testid": "tutorial-instruction",
				children: prompt.instruction
			})]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex shrink-0 items-center gap-1.5",
			children: [needsNextButton && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
				type: "button",
				onClick: onAdvanceStep,
				"data-testid": "tutorial-next-button",
				className: "flex min-h-[34px] cursor-pointer items-center gap-1 rounded-xl bg-[#2563EB] px-3 py-1.5 text-xs font-extrabold text-white transition-colors hover:bg-[#1D4ED8] active:scale-[0.97]",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: step === 3 ? "Got it" : "Next" }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "h-3.5 w-3.5" })]
			}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
				type: "button",
				onClick: onSkip,
				"data-testid": "tutorial-skip-button",
				className: "flex min-h-[34px] cursor-pointer items-center rounded-xl border border-[#DCE4F2] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#5B6272] transition-colors hover:bg-[#EDF1F7] hover:text-[#141418]",
				children: "Skip"
			})]
		})]
	});
}
function TutorialReadyModal({ onStartGame }) {
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-[#141418]/26 p-4 backdrop-blur-[2px]",
		style: {
			paddingTop: "max(1rem, env(safe-area-inset-top))",
			paddingBottom: "max(1rem, env(safe-area-inset-bottom))"
		},
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "You're Ready",
		"data-testid": "tutorial-ready-modal",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "cw-modal-in w-full max-w-[350px] rounded-[28px] border border-[#E5E9F2] bg-white p-6 text-center shadow-[0_20px_52px_rgba(20,20,24,0.16)] sm:p-7",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "relative mx-auto mb-4 flex h-16 w-16 items-center justify-center",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						"aria-hidden": "true",
						className: "absolute inset-0 rounded-full bg-[#2563EB]/12"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "cw-trophy-pop relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2563EB] text-white shadow-[0_8px_22px_rgba(37,99,235,0.28)]",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "h-7 w-7 stroke-[2.2]" })
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mb-1 text-[11px] font-bold tracking-[0.08em] text-[#2563EB] uppercase",
					children: "ArrowFlow"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "text-[26px] leading-tight font-black tracking-tight text-[#141418]",
					children: "You're Ready!"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-2 text-sm leading-relaxed font-medium text-[#5B6272]",
					children: "Clear every arrow path, protect your hearts, and build fast combos across 100 levels."
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					"data-start": "true",
					"data-testid": "tutorial-ready-button",
					onClick: onStartGame,
					className: "af-btn-primary mt-6 flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#2563EB] py-3 text-sm font-extrabold text-white transition-all hover:bg-[#1D4ED8]",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Start Level 1" }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "h-4 w-4 stroke-[2.5]" })]
				})
			]
		})
	});
}
// node_modules/@capacitor/core/dist/index.js
/*! Capacitor: https://capacitorjs.com/ - MIT License */
var ExceptionCode;
(function(ExceptionCode) {
	/**
	* API is not implemented.
	*
	* This usually means the API can't be used because it is not implemented for
	* the current platform.
	*/
	ExceptionCode["Unimplemented"] = "UNIMPLEMENTED";
	/**
	* API is not available.
	*
	* This means the API can't be used right now because:
	*   - it is currently missing a prerequisite, such as network connectivity
	*   - it requires a particular platform or browser version
	*/
	ExceptionCode["Unavailable"] = "UNAVAILABLE";
})(ExceptionCode || (ExceptionCode = {}));
var CapacitorException = class extends Error {
	constructor(message, code, data) {
		super(message);
		this.message = message;
		this.code = code;
		this.data = data;
	}
};
var getPlatformId = (win) => {
	var _a, _b;
	if (win === null || win === void 0 ? void 0 : win.androidBridge) return "android";
	else if ((_b = (_a = win === null || win === void 0 ? void 0 : win.webkit) === null || _a === void 0 ? void 0 : _a.messageHandlers) === null || _b === void 0 ? void 0 : _b.bridge) return "ios";
	else return "web";
};
var createCapacitor = (win) => {
	const capCustomPlatform = win.CapacitorCustomPlatform || null;
	const cap = win.Capacitor || {};
	const Plugins = cap.Plugins = cap.Plugins || {};
	const getPlatform = () => {
		return capCustomPlatform !== null ? capCustomPlatform.name : getPlatformId(win);
	};
	const isNativePlatform = () => getPlatform() !== "web";
	const isPluginAvailable = (pluginName) => {
		const plugin = registeredPlugins.get(pluginName);
		if (plugin === null || plugin === void 0 ? void 0 : plugin.platforms.has(getPlatform())) return true;
		if (getPluginHeader(pluginName)) return true;
		return false;
	};
	const getPluginHeader = (pluginName) => {
		var _a;
		return (_a = cap.PluginHeaders) === null || _a === void 0 ? void 0 : _a.find((h) => h.name === pluginName);
	};
	const handleError = (err) => win.console.error(err);
	const registeredPlugins = /* @__PURE__ */ new Map();
	const registerPlugin = (pluginName, jsImplementations = {}) => {
		const registeredPlugin = registeredPlugins.get(pluginName);
		if (registeredPlugin) {
			console.warn(`Capacitor plugin "${pluginName}" already registered. Cannot register plugins twice.`);
			return registeredPlugin.proxy;
		}
		const platform = getPlatform();
		const pluginHeader = getPluginHeader(pluginName);
		let jsImplementation;
		const loadPluginImplementation = async () => {
			if (!jsImplementation && platform in jsImplementations) jsImplementation = typeof jsImplementations[platform] === "function" ? jsImplementation = await jsImplementations[platform]() : jsImplementation = jsImplementations[platform];
			else if (capCustomPlatform !== null && !jsImplementation && "web" in jsImplementations) jsImplementation = typeof jsImplementations["web"] === "function" ? jsImplementation = await jsImplementations["web"]() : jsImplementation = jsImplementations["web"];
			return jsImplementation;
		};
		const createPluginMethod = (impl, prop) => {
			var _a, _b;
			if (pluginHeader) {
				const methodHeader = pluginHeader === null || pluginHeader === void 0 ? void 0 : pluginHeader.methods.find((m) => prop === m.name);
				if (methodHeader) {
					if (methodHeader.rtype === "promise") return (options) => cap.nativePromise(pluginName, prop.toString(), options);
					else return (options, callback) => cap.nativeCallback(pluginName, prop.toString(), options, callback);
				} else if (impl) return (_a = impl[prop]) === null || _a === void 0 ? void 0 : _a.bind(impl);
			} else if (impl) return (_b = impl[prop]) === null || _b === void 0 ? void 0 : _b.bind(impl);
			else throw new CapacitorException(`"${pluginName}" plugin is not implemented on ${platform}`, ExceptionCode.Unimplemented);
		};
		const createPluginMethodWrapper = (prop) => {
			let remove;
			const wrapper = (...args) => {
				const p = loadPluginImplementation().then((impl) => {
					const fn = createPluginMethod(impl, prop);
					if (fn) {
						const p = fn(...args);
						remove = p === null || p === void 0 ? void 0 : p.remove;
						return p;
					} else throw new CapacitorException(`"${pluginName}.${prop}()" is not implemented on ${platform}`, ExceptionCode.Unimplemented);
				});
				if (prop === "addListener") p.remove = async () => remove();
				return p;
			};
			wrapper.toString = () => `${prop.toString()}() { [capacitor code] }`;
			Object.defineProperty(wrapper, "name", {
				value: prop,
				writable: false,
				configurable: false
			});
			return wrapper;
		};
		const addListener = createPluginMethodWrapper("addListener");
		const removeListener = createPluginMethodWrapper("removeListener");
		const addListenerNative = (eventName, callback) => {
			const call = addListener({ eventName }, callback).then((callbackId) => callbackId);
			const remove = async () => {
				const callbackId = await call;
				await removeListener({
					eventName,
					callbackId
				});
			};
			const p = new Promise((resolve) => call.then(() => resolve({ remove })));
			p.remove = async () => {
				console.warn(`Using addListener() without 'await' is deprecated.`);
				await remove();
			};
			return p;
		};
		const proxy = new Proxy({}, { get(_, prop) {
			switch (prop) {
				case "$$typeof": return;
				case "toJSON": return () => ({});
				case "addListener": return pluginHeader ? addListenerNative : addListener;
				case "removeListener": return removeListener;
				default: return createPluginMethodWrapper(prop);
			}
		} });
		Plugins[pluginName] = proxy;
		registeredPlugins.set(pluginName, {
			name: pluginName,
			proxy,
			platforms: /* @__PURE__ */ new Set([...Object.keys(jsImplementations), ...pluginHeader ? [platform] : []])
		});
		return proxy;
	};
	if (!cap.convertFileSrc) cap.convertFileSrc = (filePath) => filePath;
	cap.getPlatform = getPlatform;
	cap.handleError = handleError;
	cap.isNativePlatform = isNativePlatform;
	cap.isPluginAvailable = isPluginAvailable;
	cap.registerPlugin = registerPlugin;
	cap.Exception = CapacitorException;
	cap.DEBUG = !!cap.DEBUG;
	cap.isLoggingEnabled = !!cap.isLoggingEnabled;
	return cap;
};
var initCapacitorGlobal = (win) => win.Capacitor = createCapacitor(win);
var Capacitor = /*#__PURE__*/ initCapacitorGlobal(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
var registerPlugin = Capacitor.registerPlugin;
/**
* Base class web plugins should extend.
*/
var WebPlugin = class {
	constructor() {
		this.listeners = {};
		this.retainedEventArguments = {};
		this.windowListeners = {};
	}
	addListener(eventName, listenerFunc) {
		let firstListener = false;
		if (!this.listeners[eventName]) {
			this.listeners[eventName] = [];
			firstListener = true;
		}
		this.listeners[eventName].push(listenerFunc);
		const windowListener = this.windowListeners[eventName];
		if (windowListener && !windowListener.registered) this.addWindowListener(windowListener);
		if (firstListener) this.sendRetainedArgumentsForEvent(eventName);
		const remove = async () => this.removeListener(eventName, listenerFunc);
		return Promise.resolve({ remove });
	}
	async removeAllListeners() {
		this.listeners = {};
		for (const listener in this.windowListeners) this.removeWindowListener(this.windowListeners[listener]);
		this.windowListeners = {};
	}
	notifyListeners(eventName, data, retainUntilConsumed) {
		const listeners = this.listeners[eventName];
		if (!listeners) {
			if (retainUntilConsumed) {
				let args = this.retainedEventArguments[eventName];
				if (!args) args = [];
				args.push(data);
				this.retainedEventArguments[eventName] = args;
			}
			return;
		}
		listeners.forEach((listener) => listener(data));
	}
	hasListeners(eventName) {
		var _a;
		return !!((_a = this.listeners[eventName]) === null || _a === void 0 ? void 0 : _a.length);
	}
	registerWindowListener(windowEventName, pluginEventName) {
		this.windowListeners[pluginEventName] = {
			registered: false,
			windowEventName,
			pluginEventName,
			handler: (event) => {
				this.notifyListeners(pluginEventName, event);
			}
		};
	}
	unimplemented(msg = "not implemented") {
		return new Capacitor.Exception(msg, ExceptionCode.Unimplemented);
	}
	unavailable(msg = "not available") {
		return new Capacitor.Exception(msg, ExceptionCode.Unavailable);
	}
	async removeListener(eventName, listenerFunc) {
		const listeners = this.listeners[eventName];
		if (!listeners) return;
		const index = listeners.indexOf(listenerFunc);
		if (index !== -1) this.listeners[eventName].splice(index, 1);
		if (!this.listeners[eventName].length) this.removeWindowListener(this.windowListeners[eventName]);
	}
	addWindowListener(handle) {
		window.addEventListener(handle.windowEventName, handle.handler);
		handle.registered = true;
	}
	removeWindowListener(handle) {
		if (!handle) return;
		window.removeEventListener(handle.windowEventName, handle.handler);
		handle.registered = false;
	}
	sendRetainedArgumentsForEvent(eventName) {
		const args = this.retainedEventArguments[eventName];
		if (!args) return;
		delete this.retainedEventArguments[eventName];
		args.forEach((arg) => {
			this.notifyListeners(eventName, arg);
		});
	}
};
/******** END WEB VIEW PLUGIN ********/
/******** COOKIES PLUGIN ********/
/**
* Safely web encode a string value (inspired by js-cookie)
* @param str The string value to encode
*/
var encode = (str) => encodeURIComponent(str).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
/**
* Safely web decode a string value (inspired by js-cookie)
* @param str The string value to decode
*/
var decode = (str) => str.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
var CapacitorCookiesPluginWeb = class extends WebPlugin {
	async getCookies() {
		const cookies = document.cookie;
		const cookieMap = {};
		cookies.split(";").forEach((cookie) => {
			if (cookie.length <= 0) return;
			let [key, value] = cookie.replace(/=/, "CAP_COOKIE").split("CAP_COOKIE");
			key = decode(key).trim();
			value = decode(value).trim();
			cookieMap[key] = value;
		});
		return cookieMap;
	}
	async setCookie(options) {
		try {
			const encodedKey = encode(options.key);
			const encodedValue = encode(options.value);
			const expires = options.expires ? `; expires=${options.expires.replace("expires=", "")}` : "";
			const path = (options.path || "/").replace("path=", "");
			const domain = options.url != null && options.url.length > 0 ? `domain=${options.url}` : "";
			document.cookie = `${encodedKey}=${encodedValue || ""}${expires}; path=${path}; ${domain};`;
		} catch (error) {
			return Promise.reject(error);
		}
	}
	async deleteCookie(options) {
		try {
			document.cookie = `${options.key}=; Max-Age=0`;
		} catch (error) {
			return Promise.reject(error);
		}
	}
	async clearCookies() {
		try {
			const cookies = document.cookie.split(";") || [];
			for (const cookie of cookies) document.cookie = cookie.replace(/^ +/, "").replace(/=.*/, `=;expires=${(/* @__PURE__ */ new Date()).toUTCString()};path=/`);
		} catch (error) {
			return Promise.reject(error);
		}
	}
	async clearAllCookies() {
		try {
			await this.clearCookies();
		} catch (error) {
			return Promise.reject(error);
		}
	}
};
registerPlugin("CapacitorCookies", { web: () => new CapacitorCookiesPluginWeb() });
/**
* Read in a Blob value and return it as a base64 string
* @param blob The blob value to convert to a base64 string
*/
var readBlobAsBase64 = async (blob) => new Promise((resolve, reject) => {
	const reader = new FileReader();
	reader.onload = () => {
		const base64String = reader.result;
		resolve(base64String.indexOf(",") >= 0 ? base64String.split(",")[1] : base64String);
	};
	reader.onerror = (error) => reject(error);
	reader.readAsDataURL(blob);
});
/**
* Normalize an HttpHeaders map by lowercasing all of the values
* @param headers The HttpHeaders object to normalize
*/
var normalizeHttpHeaders = (headers = {}) => {
	const originalKeys = Object.keys(headers);
	return Object.keys(headers).map((k) => k.toLocaleLowerCase()).reduce((acc, key, index) => {
		acc[key] = headers[originalKeys[index]];
		return acc;
	}, {});
};
/**
* Builds a string of url parameters that
* @param params A map of url parameters
* @param shouldEncode true if you should encodeURIComponent() the values (true by default)
*/
var buildUrlParams = (params, shouldEncode = true) => {
	if (!params) return null;
	return Object.entries(params).reduce((accumulator, entry) => {
		const [key, value] = entry;
		let encodedValue;
		let item;
		if (Array.isArray(value)) {
			item = "";
			value.forEach((str) => {
				encodedValue = shouldEncode ? encodeURIComponent(str) : str;
				item += `${key}=${encodedValue}&`;
			});
			item.slice(0, -1);
		} else {
			encodedValue = shouldEncode ? encodeURIComponent(value) : value;
			item = `${key}=${encodedValue}`;
		}
		return `${accumulator}&${item}`;
	}, "").substr(1);
};
/**
* Build the RequestInit object based on the options passed into the initial request
* @param options The Http plugin options
* @param extra Any extra RequestInit values
*/
var buildRequestInit = (options, extra = {}) => {
	const output = Object.assign({
		method: options.method || "GET",
		headers: options.headers
	}, extra);
	const type = normalizeHttpHeaders(options.headers)["content-type"] || "";
	if (typeof options.data === "string") output.body = options.data;
	else if (type.includes("application/x-www-form-urlencoded")) {
		const params = new URLSearchParams();
		for (const [key, value] of Object.entries(options.data || {})) params.set(key, value);
		output.body = params.toString();
	} else if (type.includes("multipart/form-data") || options.data instanceof FormData) {
		const form = new FormData();
		if (options.data instanceof FormData) options.data.forEach((value, key) => {
			form.append(key, value);
		});
		else for (const key of Object.keys(options.data)) form.append(key, options.data[key]);
		output.body = form;
		const headers = new Headers(output.headers);
		headers.delete("content-type");
		output.headers = headers;
	} else if (type.includes("application/json") || typeof options.data === "object") output.body = JSON.stringify(options.data);
	return output;
};
var CapacitorHttpPluginWeb = class extends WebPlugin {
	/**
	* Perform an Http request given a set of options
	* @param options Options to build the HTTP request
	*/
	async request(options) {
		const requestInit = buildRequestInit(options, options.webFetchExtra);
		const urlParams = buildUrlParams(options.params, options.shouldEncodeUrlParams);
		const url = urlParams ? `${options.url}?${urlParams}` : options.url;
		const response = await fetch(url, requestInit);
		const contentType = response.headers.get("content-type") || "";
		let { responseType = "text" } = response.ok ? options : {};
		if (contentType.includes("application/json")) responseType = "json";
		let data;
		let blob;
		switch (responseType) {
			case "arraybuffer":
			case "blob":
				blob = await response.blob();
				data = await readBlobAsBase64(blob);
				break;
			case "json":
				data = await response.json();
				break;
			default: data = await response.text();
		}
		const headers = {};
		response.headers.forEach((value, key) => {
			headers[key] = value;
		});
		return {
			data,
			headers,
			status: response.status,
			url: response.url
		};
	}
	/**
	* Perform an Http GET request given a set of options
	* @param options Options to build the HTTP request
	*/
	async get(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "GET" }));
	}
	/**
	* Perform an Http POST request given a set of options
	* @param options Options to build the HTTP request
	*/
	async post(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "POST" }));
	}
	/**
	* Perform an Http PUT request given a set of options
	* @param options Options to build the HTTP request
	*/
	async put(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "PUT" }));
	}
	/**
	* Perform an Http PATCH request given a set of options
	* @param options Options to build the HTTP request
	*/
	async patch(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "PATCH" }));
	}
	/**
	* Perform an Http DELETE request given a set of options
	* @param options Options to build the HTTP request
	*/
	async delete(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "DELETE" }));
	}
};
registerPlugin("CapacitorHttp", { web: () => new CapacitorHttpPluginWeb() });
/******** END HTTP PLUGIN ********/
/******** SYSTEM BARS PLUGIN ********/
/**
* Available status bar styles.
*/
var SystemBarsStyle;
(function(SystemBarsStyle) {
	/**
	* Light system bar content on a dark background.
	*
	* @since 8.0.0
	*/
	SystemBarsStyle["Dark"] = "DARK";
	/**
	* For dark system bar content on a light background.
	*
	* @since 8.0.0
	*/
	SystemBarsStyle["Light"] = "LIGHT";
	/**
	* The style is based on the device appearance or the underlying content.
	* If the device is using Dark mode, the system bars content will be light.
	* If the device is using Light mode, the system bars content will be dark.
	*
	* @since 8.0.0
	*/
	SystemBarsStyle["Default"] = "DEFAULT";
})(SystemBarsStyle || (SystemBarsStyle = {}));
/**
* Available system bar types.
*/
var SystemBarType;
(function(SystemBarType) {
	/**
	* The top status bar on both Android and iOS.
	*
	* @since 8.0.0
	*/
	SystemBarType["StatusBar"] = "StatusBar";
	/**
	* The navigation bar (or gesture bar on iOS) on both Android and iOS.
	*
	* @since 8.0.0
	*/
	SystemBarType["NavigationBar"] = "NavigationBar";
})(SystemBarType || (SystemBarType = {}));
var SystemBarsPluginWeb = class extends WebPlugin {
	async setStyle() {
		this.unavailable("not available for web");
	}
	async setAnimation() {
		this.unavailable("not available for web");
	}
	async show() {
		this.unavailable("not available for web");
	}
	async hide() {
		this.unavailable("not available for web");
	}
};
var SystemBars = registerPlugin("SystemBars", { web: () => new SystemBarsPluginWeb() });
// \0vite/preload-helper.js
var scriptRel = "modulepreload";
var assetsURL = function(dep) {
	return "/" + dep;
};
var seen = {};
var failedCssLinks = {};
var isCssPreloadUrl = function isCssPreloadUrl(url) {
	return url.pathname.endsWith(".css");
};
var preloadOnce = function preloadOnce(seen, href, preload) {
	if (href in seen) return seen[href];
	const promise = preload();
	if (!promise) {
		seen[href] = void 0;
		return;
	}
	const preloadPromise = promise.then(() => {
		seen[href] = void 0;
	}, (err) => {
		delete seen[href];
		throw err;
	});
	seen[href] = preloadPromise;
	return preloadPromise;
};
var __vitePreload = function preload(baseModule, deps, importerUrl) {
	let promise = Promise.resolve();
	if (deps && deps.length > 0) {
		let preloadedHrefs;
		const cspNonceMeta = document.querySelector("meta[property=csp-nonce]");
		const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
		function allSettled(promises) {
			return Promise.all(promises.map((p) => Promise.resolve(p).then((value) => ({
				status: "fulfilled",
				value
			}), (reason) => ({
				status: "rejected",
				reason
			}))));
		}
		function importMetaResolve(specifier) {
			if (import.meta.resolve) return new URL(import.meta.resolve(specifier));
			return new URL(
				specifier,
				/** #__KEEP__ */
				import.meta.url
			);
		}
		promise = allSettled(deps.map((depString) => {
			depString = assetsURL(depString, importerUrl);
			const dep = importMetaResolve(depString);
			const isCss = isCssPreloadUrl(dep);
			return preloadOnce(seen, dep.href, () => {
				if (preloadedHrefs === void 0) {
					preloadedHrefs = {
						all: /* @__PURE__ */ new Set(),
						styles: /* @__PURE__ */ new Set()
					};
					const links = document.getElementsByTagName("link");
					for (let i = links.length - 1; i >= 0; i--) {
						const link = links[i];
						preloadedHrefs.all.add(link.href);
						if (link.rel === "stylesheet") preloadedHrefs.styles.add(link.href);
					}
				}
				const preloadedHrefSet = isCss ? preloadedHrefs.styles : preloadedHrefs.all;
				const failedCssLink = isCss ? failedCssLinks[dep.href] : void 0;
				if (!failedCssLink && preloadedHrefSet.has(dep.href)) return;
				const link = document.createElement("link");
				link.rel = isCss ? "stylesheet" : scriptRel;
				if (!isCss) link.as = "script";
				link.crossOrigin = "";
				link.href = dep.href;
				if (cspNonce) link.setAttribute("nonce", cspNonce);
				if (failedCssLink) delete failedCssLinks[dep.href];
				if (failedCssLink?.isConnected) failedCssLink.replaceWith(link);
				else document.head.appendChild(link);
				if (isCss) return new Promise((res, rej) => {
					const handleSettle = (e) => {
						link.removeEventListener("load", handleSettle);
						link.removeEventListener("error", handleSettle);
						if (e.type === "error") {
							failedCssLinks[dep.href] = link;
							rej(/* @__PURE__ */ new Error(`Unable to preload CSS for ${dep}`));
						} else res(e);
					};
					link.addEventListener("load", handleSettle);
					link.addEventListener("error", handleSettle);
				});
			});
		}).filter((p) => p !== void 0));
	}
	function handlePreloadError(err) {
		const e = new Event("vite:preloadError", { cancelable: true });
		e.payload = err;
		window.dispatchEvent(e);
		if (!e.defaultPrevented) throw err;
	}
	return promise.then((res) => {
		for (const item of res || []) {
			if (item.status !== "rejected") continue;
			handlePreloadError(item.reason);
		}
		return baseModule().catch(handlePreloadError);
	});
};
var __vitePreloadThunk = (factory, deps, importerUrl) => __vitePreload(factory, deps, importerUrl).then((thunk) => thunk?.());
// node_modules/@capacitor/app/dist/esm/index.js
var App$1 = registerPlugin("App", { web: () => __vitePreloadThunk(() => import("./web-BQPKzaB3.js").then((m) => () => new m.AppWeb()), []) });
// node_modules/@capacitor/haptics/dist/esm/definitions.js
var ImpactStyle;
(function(ImpactStyle) {
	/**
	* A collision between large, heavy user interface elements
	*
	* @since 1.0.0
	*/
	ImpactStyle["Heavy"] = "HEAVY";
	/**
	* A collision between moderately sized user interface elements
	*
	* @since 1.0.0
	*/
	ImpactStyle["Medium"] = "MEDIUM";
	/**
	* A collision between small, light user interface elements
	*
	* @since 1.0.0
	*/
	ImpactStyle["Light"] = "LIGHT";
})(ImpactStyle || (ImpactStyle = {}));
var NotificationType;
(function(NotificationType) {
	/**
	* A notification feedback type indicating that a task has completed successfully
	*
	* @since 1.0.0
	*/
	NotificationType["Success"] = "SUCCESS";
	/**
	* A notification feedback type indicating that a task has produced a warning
	*
	* @since 1.0.0
	*/
	NotificationType["Warning"] = "WARNING";
	/**
	* A notification feedback type indicating that a task has failed
	*
	* @since 1.0.0
	*/
	NotificationType["Error"] = "ERROR";
})(NotificationType || (NotificationType = {}));
// node_modules/@capacitor/haptics/dist/esm/index.js
var Haptics = registerPlugin("Haptics", { web: () => __vitePreloadThunk(() => import("./web-BhD1T8fo.js").then((m) => () => new m.HapticsWeb()), []) });
// node_modules/@capacitor/splash-screen/dist/esm/index.js
var SplashScreen = registerPlugin("SplashScreen", { web: () => __vitePreloadThunk(() => import("./web-B5gbxxld.js").then((m) => () => new m.SplashScreenWeb()), []) });
// src/game/native.ts
/**
* Pure state-machine resolver for Android hardware back button presses.
* Ensures exactly one deterministic action per press with zero duplicate navigation.
*/
function resolveAndroidBackAction(ctx) {
	if (ctx.resetConfirmOpen) return "close-reset-confirm";
	if (ctx.pendingConfirmOpen) return "close-pending-confirm";
	if (ctx.tutorialReadyOpen) return "close-tutorial-ready";
	if (ctx.settingsOpen) return "close-settings";
	if (ctx.drawerOpen) return "close-drawer";
	if (ctx.isGeneratingRuntime) return "cancel-generation";
	if (ctx.activeScreen === "gameplay") {
		if (ctx.phase === "victory" || ctx.phase === "gameover") return "leave-terminal-modal";
		if (ctx.tutorialActive) return "leave-tutorial";
		if (ctx.hasActiveMidProgress) return "prompt-leave-gameplay";
		return "go-home";
	}
	if (ctx.activeScreen === "achievements" || ctx.activeScreen === "statistics") return "go-profile";
	if (ctx.activeScreen === "profile" || ctx.activeScreen === "daily-setup" || ctx.activeScreen === "freeplay-setup") return "go-home";
	return "minimize-app";
}
function isNativePlatform() {
	try {
		return Capacitor.isNativePlatform();
	} catch {
		return false;
	}
}
function isNativeAndroid() {
	try {
		return Capacitor.isNativePlatform() && Capacitor.getPlatform() === "android";
	} catch {
		return false;
	}
}
/**
* Wraps Capacitor Haptics so Android native devices use OS haptic actuators
* exclusively (without double-triggering navigator.vibrate).
*/
function createCapacitorHapticAdapter(plugin = Haptics) {
	return {
		trigger(pattern) {
			const duration = Array.isArray(pattern) ? pattern[0] ?? 18 : pattern;
			plugin.vibrate({ duration: Math.max(8, Math.min(120, duration)) }).catch(() => {});
			return true;
		},
		triggerPreset(preset) {
			switch (preset) {
				case "clear":
				case "button":
					plugin.impact({ style: ImpactStyle.Light }).catch(() => {});
					return true;
				case "blocked":
					plugin.impact({ style: ImpactStyle.Medium }).catch(() => {});
					return true;
				case "heartLoss":
					plugin.notification({ type: NotificationType.Warning }).catch(() => {});
					return true;
				case "comboMilestone":
					plugin.impact({ style: ImpactStyle.Light }).catch(() => {});
					return true;
				case "victory":
					plugin.notification({ type: NotificationType.Success }).catch(() => {});
					return true;
				case "gameOver":
					plugin.notification({ type: NotificationType.Error }).catch(() => {});
					return true;
				case "achievement":
					plugin.notification({ type: NotificationType.Success }).catch(() => {});
					return true;
			}
		},
		cancel() {}
	};
}
var splashHiddenOnce = false;
async function initNativeSystemUi() {
	if (!isNativeAndroid()) return;
	try {
		await SystemBars.setStyle({ style: SystemBarsStyle.Light });
	} catch {}
}
async function dismissNativeSplashScreen() {
	if (splashHiddenOnce || !isNativePlatform()) return;
	splashHiddenOnce = true;
	try {
		await SplashScreen.hide({ fadeOutDuration: 180 });
	} catch {}
}
function initNativeHaptics() {
	if (!isNativePlatform()) return () => {};
	setHapticAdapter(createCapacitorHapticAdapter(Haptics));
	return () => {
		setHapticAdapter(null);
	};
}
/**
* Registers Capacitor App lifecycle + hardware back-button listeners once.
* Returns a cleanup callback that cleanly detaches all native listeners.
*/
function registerNativeAppListeners(handlers) {
	if (!isNativePlatform()) return () => {};
	let disposed = false;
	const handles = [];
	const attach = async () => {
		try {
			const stateHandle = await App$1.addListener("appStateChange", ({ isActive }) => {
				if (isActive) handlers.onForeground();
				else handlers.onBackground();
			});
			if (disposed) {
				await stateHandle.remove();
				return;
			}
			handles.push(stateHandle);
			const pauseHandle = await App$1.addListener("pause", () => {
				handlers.onBackground();
			});
			if (disposed) {
				await pauseHandle.remove();
				return;
			}
			handles.push(pauseHandle);
			const resumeHandle = await App$1.addListener("resume", () => {
				handlers.onForeground();
			});
			if (disposed) {
				await resumeHandle.remove();
				return;
			}
			handles.push(resumeHandle);
			const backHandle = await App$1.addListener("backButton", () => {
				handlers.onBackButton();
			});
			if (disposed) {
				await backHandle.remove();
				return;
			}
			handles.push(backHandle);
		} catch {}
	};
	attach();
	return () => {
		disposed = true;
		const copy = handles.splice(0, handles.length);
		for (const handle of copy) handle.remove().catch(() => {});
	};
}
function minimizeNativeAndroidApp() {
	if (!isNativeAndroid()) return;
	App$1.minimizeApp().catch(() => {
		App$1.exitApp().catch(() => {});
	});
}
// src/game/combo.ts
var COMBO_MILESTONES = [
	{
		threshold: 3,
		label: "Nice!"
	},
	{
		threshold: 5,
		label: "Great!"
	},
	{
		threshold: 8,
		label: "Amazing!"
	},
	{
		threshold: 12,
		label: "Incredible!"
	},
	{
		threshold: 20,
		label: "Unstoppable!"
	}
];
function createComboChainState() {
	return {
		combo: 0,
		lastClearMs: 0,
		bestCombo: 0,
		triggeredMilestones: []
	};
}
function resetComboChain(state) {
	if (state.combo === 0 && state.triggeredMilestones.length === 0) return state;
	return {
		combo: 0,
		lastClearMs: 0,
		bestCombo: state.bestCombo,
		triggeredMilestones: []
	};
}
/**
* Computes next combo step, preserving COMBO_RESET_MS chain timing while
* triggering each combo milestone at most once per chain.
*/
function evaluateComboStep(prev, nowMs, resetMs = 950) {
	const withinWindow = prev.lastClearMs > 0 && nowMs - prev.lastClearMs <= resetMs;
	const nextCombo = withinWindow ? prev.combo + 1 : 1;
	const baseTriggered = withinWindow ? prev.triggeredMilestones : [];
	let hitMilestone = null;
	let nextTriggered = baseTriggered;
	for (const m of COMBO_MILESTONES) if (nextCombo >= m.threshold && !baseTriggered.includes(m.threshold)) {
		hitMilestone = m;
		nextTriggered = [...nextTriggered, m.threshold];
	}
	return {
		nextState: {
			combo: nextCombo,
			lastClearMs: nowMs,
			bestCombo: Math.max(prev.bestCombo, nextCombo),
			triggeredMilestones: nextTriggered
		},
		combo: nextCombo,
		milestone: hitMilestone
	};
}
// src/game/hints.ts
/**
* Configurable starting hint allowance per difficulty tier.
* Kept isolated here so campaign/attempt balancing can be tuned cleanly.
*/
var DIFFICULTY_HINT_ALLOWANCE = {
	Easy: 3,
	Medium: 3,
	Hard: 3,
	Expert: 4,
	Master: 4
};
function getHintAllowanceForDifficulty(tier = "Easy") {
	return DIFFICULTY_HINT_ALLOWANCE[tier] ?? 3;
}
function createHintAttemptState(tier = "Easy") {
	const max = Math.max(0, getHintAllowanceForDifficulty(tier));
	return {
		remaining: max,
		max,
		used: 0
	};
}
/**
* Selects the next clearable arrow for the Hint button.
* - Cycles stably through all currently valid clearable arrows on repeated presses.
* - Safely returns null when no clearable arrows remain.
* - Resets to the first valid arrow when the previous hint is gone or no longer clearable.
*/
function pickNextHintSnake(occ, snakes, prevHintId) {
	if (snakes.length === 0 || occ.length === 0) return null;
	const clearable = getClearableSnakes(occ, snakes).sort((a, b) => a.id - b.id);
	if (clearable.length === 0) return null;
	if (clearable.length === 1 || prevHintId === null) return clearable[0];
	const currentIdx = clearable.findIndex((s) => s.id === prevHintId);
	if (currentIdx === -1) return clearable[0];
	return clearable[(currentIdx + 1) % clearable.length];
}
/**
* Evaluates a player's hint request with full allowance, deduplication, and
* tutorial isolation guarantees.
*
* Rules:
* - Does not consume a hint if the game is not active, the board is empty,
*   no valid target exists, hints are exhausted, or the only valid target is
*   already highlighted (same hint active).
* - Tutorial mode demonstrates a valid hint without consuming any hint.
* - Revealing a valid NEW target deducts 1 hint.
*/
function requestHint(params) {
	const { isPlaying, occ, snakes, currentHintId, hintState, isTutorialFree = false, isUnlimited = false } = params;
	const bypassAllowance = isTutorialFree || isUnlimited;
	if (!isPlaying || snakes.length === 0 || occ.length === 0) return {
		status: !isPlaying ? "blocked_phase" : "no_valid_target",
		consumed: false,
		target: null,
		state: hintState
	};
	if (!bypassAllowance && hintState.remaining <= 0) return {
		status: "exhausted",
		consumed: false,
		target: null,
		state: hintState
	};
	const nextTarget = pickNextHintSnake(occ, snakes, currentHintId);
	if (!nextTarget) return {
		status: "no_valid_target",
		consumed: false,
		target: null,
		state: hintState
	};
	if (currentHintId !== null && nextTarget.id === currentHintId) return {
		status: "already_active",
		consumed: false,
		target: nextTarget,
		state: hintState
	};
	if (bypassAllowance) return {
		status: "revealed",
		consumed: false,
		target: nextTarget,
		state: hintState
	};
	return {
		status: "revealed",
		consumed: true,
		target: nextTarget,
		state: {
			remaining: Math.max(0, hintState.remaining - 1),
			max: hintState.max,
			used: hintState.used + 1
		}
	};
}
// src/game/modeStorage.ts
var MODE_STORAGE_KEYS = {
	modes: "arrowflow_modes_v1",
	daily: "arrowflow_daily_v1"
};
var VALID_TIERS = [
	"Easy",
	"Medium",
	"Hard",
	"Expert",
	"Master"
];
function getBrowserStorage() {
	if (typeof window === "undefined") return null;
	try {
		return window.localStorage;
	} catch {
		return null;
	}
}
function safeParseJson(raw) {
	if (!raw) return null;
	try {
		return JSON.parse(raw);
	} catch {
		return null;
	}
}
function safeGet(storage, key) {
	if (!storage) return null;
	try {
		return storage.getItem(key);
	} catch {
		return null;
	}
}
function safeSet(storage, key, value) {
	if (!storage) return;
	try {
		storage.setItem(key, value);
	} catch {}
}
function createDefaultModeStats() {
	return {
		version: 1,
		zen: {
			puzzlesStarted: 0,
			puzzlesCompleted: 0,
			totalArrowsCleared: 0
		},
		freeplay: {
			puzzlesStarted: 0,
			puzzlesCompleted: 0,
			completedByDifficulty: {
				Easy: 0,
				Medium: 0,
				Hard: 0,
				Expert: 0,
				Master: 0
			},
			bestTimeByKey: {}
		}
	};
}
function createDefaultDailyState() {
	return {
		version: 1,
		totalCompletedDays: 0,
		records: {}
	};
}
function buildFreePlayBestKey(shapeId, difficulty, rows, cols) {
	return `${shapeId}:${difficulty}:${rows}x${cols}`;
}
function sanitizeBestTimeByKey(raw) {
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
	const result = {};
	const entries = Object.entries(raw).slice(0, 200);
	for (const [k, v] of entries) if (typeof k === "string" && k.length > 0 && typeof v === "number" && Number.isFinite(v) && v >= 0) result[k] = v;
	return result;
}
function normalizeModeStats(raw) {
	const fallback = createDefaultModeStats();
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) return fallback;
	const obj = raw;
	if (obj.version !== 1) return fallback;
	const rawZen = obj.zen && typeof obj.zen === "object" && !Array.isArray(obj.zen) ? obj.zen : {};
	const rawFree = obj.freeplay && typeof obj.freeplay === "object" && !Array.isArray(obj.freeplay) ? obj.freeplay : {};
	const rawByDiff = rawFree.completedByDifficulty && typeof rawFree.completedByDifficulty === "object" && !Array.isArray(rawFree.completedByDifficulty) ? rawFree.completedByDifficulty : {};
	const completedByDifficulty = {
		Easy: sanitizeNonNegativeInt(rawByDiff.Easy, 0),
		Medium: sanitizeNonNegativeInt(rawByDiff.Medium, 0),
		Hard: sanitizeNonNegativeInt(rawByDiff.Hard, 0),
		Expert: sanitizeNonNegativeInt(rawByDiff.Expert, 0),
		Master: sanitizeNonNegativeInt(rawByDiff.Master, 0)
	};
	return {
		version: 1,
		zen: {
			puzzlesStarted: sanitizeNonNegativeInt(rawZen.puzzlesStarted, 0),
			puzzlesCompleted: sanitizeNonNegativeInt(rawZen.puzzlesCompleted, 0),
			totalArrowsCleared: sanitizeNonNegativeInt(rawZen.totalArrowsCleared, 0)
		},
		freeplay: {
			puzzlesStarted: sanitizeNonNegativeInt(rawFree.puzzlesStarted, 0),
			puzzlesCompleted: sanitizeNonNegativeInt(rawFree.puzzlesCompleted, 0),
			completedByDifficulty,
			bestTimeByKey: sanitizeBestTimeByKey(rawFree.bestTimeByKey)
		}
	};
}
function pruneDailyRecords(records, maxRecords = 90) {
	const keys = Object.keys(records).filter((k) => isValidUtcDateKey(k)).sort((a, b) => b.localeCompare(a));
	const pruned = {};
	for (let i = 0; i < Math.min(keys.length, maxRecords); i++) {
		const k = keys[i];
		pruned[k] = records[k];
	}
	return pruned;
}
function normalizeDailyState(raw) {
	const fallback = createDefaultDailyState();
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) return fallback;
	const obj = raw;
	if (obj.version !== 1) return fallback;
	const rawRecords = obj.records && typeof obj.records === "object" && !Array.isArray(obj.records) ? obj.records : {};
	const sanitized = {};
	for (const [key, item] of Object.entries(rawRecords)) {
		if (!isValidUtcDateKey(key) || !item || typeof item !== "object" || Array.isArray(item)) continue;
		const rec = item;
		const shapeCandidate = typeof rec.shapeId === "string" ? rec.shapeId : "diamond";
		const shapeId = SHAPE_BLUEPRINTS[shapeCandidate] ? shapeCandidate : "diamond";
		const diffCandidate = typeof rec.difficulty === "string" ? rec.difficulty : "Medium";
		const difficulty = VALID_TIERS.includes(diffCandidate) ? diffCandidate : "Medium";
		const completions = sanitizeNonNegativeInt(rec.completions, 0);
		const completed = Boolean(rec.completed) || completions > 0;
		const bestTimeSec = typeof rec.bestTimeSec === "number" && Number.isFinite(rec.bestTimeSec) && rec.bestTimeSec >= 0 ? rec.bestTimeSec : null;
		sanitized[key] = {
			dateKey: key,
			generatorVersion: Math.max(1, sanitizeNonNegativeInt(rec.generatorVersion, 1)),
			shapeId,
			difficulty,
			attempts: sanitizeNonNegativeInt(rec.attempts, completed ? 1 : 0),
			completions: completed ? Math.max(1, completions) : 0,
			completed,
			bestTimeSec,
			bestCombo: sanitizeNonNegativeInt(rec.bestCombo, 0),
			bestHearts: Math.min(3, sanitizeNonNegativeInt(rec.bestHearts, 0)),
			firstCompletedAt: typeof rec.firstCompletedAt === "string" ? rec.firstCompletedAt : null,
			lastPlayedAt: typeof rec.lastPlayedAt === "string" ? rec.lastPlayedAt : null
		};
	}
	const pruned = pruneDailyRecords(sanitized, 90);
	const completedCountInRecords = Object.values(pruned).filter((r) => r.completed).length;
	return {
		version: 1,
		totalCompletedDays: Math.max(completedCountInRecords, sanitizeNonNegativeInt(obj.totalCompletedDays, 0)),
		records: pruned
	};
}
function loadModeStats(storage = getBrowserStorage()) {
	return normalizeModeStats(safeParseJson(safeGet(storage, MODE_STORAGE_KEYS.modes)));
}
function saveModeStats(stats, storage = getBrowserStorage()) {
	safeSet(storage, MODE_STORAGE_KEYS.modes, JSON.stringify(stats));
}
function loadDailyState(storage = getBrowserStorage()) {
	return normalizeDailyState(safeParseJson(safeGet(storage, MODE_STORAGE_KEYS.daily)));
}
function saveDailyState(daily, storage = getBrowserStorage()) {
	safeSet(storage, MODE_STORAGE_KEYS.daily, JSON.stringify(daily));
}
function recordZenAttemptStart(prev) {
	return {
		...prev,
		zen: {
			...prev.zen,
			puzzlesStarted: prev.zen.puzzlesStarted + 1
		}
	};
}
function recordZenCompletion(prev, arrowsCleared) {
	const safeArrows = Math.max(0, Math.floor(arrowsCleared));
	return {
		...prev,
		zen: {
			puzzlesStarted: Math.max(prev.zen.puzzlesStarted, prev.zen.puzzlesCompleted + 1),
			puzzlesCompleted: prev.zen.puzzlesCompleted + 1,
			totalArrowsCleared: prev.zen.totalArrowsCleared + safeArrows
		}
	};
}
function recordFreePlayAttemptStart(prev) {
	return {
		...prev,
		freeplay: {
			...prev.freeplay,
			puzzlesStarted: prev.freeplay.puzzlesStarted + 1
		}
	};
}
function recordFreePlayCompletion(prev, params) {
	const safeElapsed = Math.max(0, Number.isFinite(params.elapsedSec) ? params.elapsedSec : 0);
	const key = buildFreePlayBestKey(params.shapeId, params.difficulty, params.rows, params.cols);
	const prevBest = prev.freeplay.bestTimeByKey[key];
	const isNewBestTime = prevBest === void 0 || safeElapsed < prevBest;
	const nextBest = prevBest === void 0 ? safeElapsed : Math.min(prevBest, safeElapsed);
	return {
		isNewBestTime,
		nextStats: {
			...prev,
			freeplay: {
				puzzlesStarted: Math.max(prev.freeplay.puzzlesStarted, prev.freeplay.puzzlesCompleted + 1),
				puzzlesCompleted: prev.freeplay.puzzlesCompleted + 1,
				completedByDifficulty: {
					...prev.freeplay.completedByDifficulty,
					[params.difficulty]: (prev.freeplay.completedByDifficulty[params.difficulty] ?? 0) + 1
				},
				bestTimeByKey: {
					...prev.freeplay.bestTimeByKey,
					[key]: nextBest
				}
			}
		}
	};
}
function recordDailyAttemptStart(prev, params) {
	if (!isValidUtcDateKey(params.dateKey)) return prev;
	const existing = prev.records[params.dateKey];
	const nowIso = params.nowIso ?? (/* @__PURE__ */ new Date()).toISOString();
	const updated = existing ? {
		...existing,
		attempts: existing.attempts + 1,
		lastPlayedAt: nowIso
	} : {
		dateKey: params.dateKey,
		generatorVersion: params.generatorVersion,
		shapeId: params.shapeId,
		difficulty: params.difficulty,
		attempts: 1,
		completions: 0,
		completed: false,
		bestTimeSec: null,
		bestCombo: 0,
		bestHearts: 0,
		firstCompletedAt: null,
		lastPlayedAt: nowIso
	};
	return {
		...prev,
		records: pruneDailyRecords({
			...prev.records,
			[params.dateKey]: updated
		}, 90)
	};
}
function recordDailyCompletion(prev, params) {
	if (!isValidUtcDateKey(params.dateKey)) return {
		nextState: prev,
		isNewPersonalBest: false,
		isFirstClearToday: false
	};
	const existing = prev.records[params.dateKey];
	const nowIso = params.nowIso ?? (/* @__PURE__ */ new Date()).toISOString();
	const safeElapsed = Math.max(0, Number.isFinite(params.elapsedSec) ? params.elapsedSec : 0);
	const safeCombo = Math.max(0, Math.floor(params.bestCombo));
	const safeHearts = Math.max(0, Math.min(3, Math.floor(params.remainingHearts)));
	const wasCompleted = Boolean(existing?.completed);
	const prevBest = existing?.bestTimeSec ?? null;
	const isNewPersonalBest = wasCompleted && prevBest !== null ? safeElapsed < prevBest : !wasCompleted;
	const nextBestTime = prevBest === null ? safeElapsed : Math.min(prevBest, safeElapsed);
	const updated = {
		dateKey: params.dateKey,
		generatorVersion: params.generatorVersion,
		shapeId: params.shapeId,
		difficulty: params.difficulty,
		attempts: Math.max(existing?.attempts ?? 0, (existing?.completions ?? 0) + 1),
		completions: (existing?.completions ?? 0) + 1,
		completed: true,
		bestTimeSec: nextBestTime,
		bestCombo: Math.max(existing?.bestCombo ?? 0, safeCombo),
		bestHearts: Math.max(existing?.bestHearts ?? 0, safeHearts),
		firstCompletedAt: existing?.firstCompletedAt ?? nowIso,
		lastPlayedAt: nowIso
	};
	return {
		isFirstClearToday: !wasCompleted,
		isNewPersonalBest,
		nextState: {
			version: 1,
			totalCompletedDays: wasCompleted ? prev.totalCompletedDays : prev.totalCompletedDays + 1,
			records: pruneDailyRecords({
				...prev.records,
				[params.dateKey]: updated
			}, 90)
		}
	};
}
// src/game/modes.ts
var GAME_MODE_CONFIGS = {
	campaign: {
		id: "campaign",
		displayName: "Campaign",
		accentColor: "#2563EB",
		accentSoft: "#EFF6FF",
		puzzleSource: "campaign_catalog",
		difficultyRules: "100 curated campaign levels across 5 progressive chapters",
		heartAllowance: 3,
		unlimitedHints: false,
		showTimer: true,
		comboEnabled: true,
		completionDestination: "campaign",
		restartBehavior: "confirm_when_progressed",
		nextPuzzleBehavior: "next_campaign_level",
		persistenceKey: "snakemaze_progression_v2"
	},
	zen: {
		id: "zen",
		displayName: "Zen Mode",
		accentColor: "#10B981",
		accentSoft: "#ECFDF5",
		puzzleSource: "runtime_zen",
		difficultyRules: "Easy to Medium relaxing endless puzzles with open paths",
		heartAllowance: null,
		unlimitedHints: true,
		showTimer: false,
		comboEnabled: false,
		completionDestination: "zen",
		restartBehavior: "restore_current_seed",
		nextPuzzleBehavior: "generate_fresh_zen",
		persistenceKey: "arrowflow_modes_v1"
	},
	daily: {
		id: "daily",
		displayName: "Daily Puzzle",
		accentColor: "#EA580C",
		accentSoft: "#FFF7ED",
		puzzleSource: "runtime_daily_utc",
		difficultyRules: "One deterministic Medium or Hard puzzle per UTC date",
		heartAllowance: 3,
		unlimitedHints: false,
		showTimer: true,
		comboEnabled: true,
		completionDestination: "daily",
		restartBehavior: "restore_current_seed",
		nextPuzzleBehavior: "none_daily_single",
		persistenceKey: "arrowflow_daily_v1"
	},
	freeplay: {
		id: "freeplay",
		displayName: "Free Play",
		accentColor: "#7C3AED",
		accentSoft: "#F5F3FF",
		puzzleSource: "runtime_freeplay",
		difficultyRules: "Player-chosen silhouette and Easy through Master difficulty",
		heartAllowance: 3,
		unlimitedHints: false,
		showTimer: true,
		comboEnabled: true,
		completionDestination: "freeplay",
		restartBehavior: "restore_current_seed",
		nextPuzzleBehavior: "generate_fresh_freeplay",
		persistenceKey: "arrowflow_modes_v1"
	}
};
function getGameModeConfig(mode) {
	return GAME_MODE_CONFIGS[mode];
}
// src/game/timer.ts
function createAttemptTimer(nowMs, startPaused = false) {
	return {
		accumulatedMs: 0,
		runningSinceMs: startPaused ? null : nowMs,
		paused: startPaused
	};
}
function pauseAttemptTimer(timer, nowMs) {
	if (timer.paused || timer.runningSinceMs === null) return timer.paused ? timer : {
		...timer,
		paused: true,
		runningSinceMs: null
	};
	const delta = Math.max(0, nowMs - timer.runningSinceMs);
	return {
		accumulatedMs: timer.accumulatedMs + delta,
		runningSinceMs: null,
		paused: true
	};
}
function resumeAttemptTimer(timer, nowMs) {
	if (!timer.paused && timer.runningSinceMs !== null) return timer;
	return {
		accumulatedMs: timer.accumulatedMs,
		runningSinceMs: nowMs,
		paused: false
	};
}
function getAttemptElapsedSeconds(timer, nowMs) {
	const activeDelta = !timer.paused && timer.runningSinceMs !== null ? Math.max(0, nowMs - timer.runningSinceMs) : 0;
	return Math.max(0, (timer.accumulatedMs + activeDelta) / 1e3);
}
// src/App.tsx
/**
* @license
* SPDX-License-Identifier: Apache-2.0
*/
var loadAchievementsScreen = () => __vitePreloadThunk(() => import("./AchievementsScreen-B0_xP5en.js").then((m) => () => ({ default: m.AchievementsScreen })), __vite__mapDeps([0,1,2,3,4,5]));
var loadDailyPuzzleScreen = () => __vitePreloadThunk(() => import("./DailyPuzzleScreen-DZjo947O.js").then((m) => () => ({ default: m.DailyPuzzleScreen })), __vite__mapDeps([6,1,2,3,4,7,8,9,10]));
var loadFreePlaySetupScreen = () => __vitePreloadThunk(() => import("./FreePlaySetupScreen-Dc6eoN2k.js").then((m) => () => ({ default: m.FreePlaySetupScreen })), __vite__mapDeps([11,1,2,4,8,9,10]));
var loadLevelDrawer = () => __vitePreloadThunk(() => import("./LevelDrawer--KDPORyw.js").then((m) => () => ({ default: m.LevelDrawer })), __vite__mapDeps([12,1,2,4,5,13]));
var loadPlayerProfileScreen = () => __vitePreloadThunk(() => import("./PlayerProfileScreen-xMnGIpmb.js").then((m) => () => ({ default: m.PlayerProfileScreen })), __vite__mapDeps([14,1,2,4]));
var loadSettingsModal = () => __vitePreloadThunk(() => import("./SettingsModal-q4Ixp1xT.js").then((m) => () => ({ default: m.SettingsModal })), __vite__mapDeps([15,1,2,4,16,13]));
var loadStatisticsScreen = () => __vitePreloadThunk(() => import("./StatisticsScreen-CFKCEmB6.js").then((m) => () => ({ default: m.StatisticsScreen })), __vite__mapDeps([17,1,2,4,7,8,9,13]));
var loadStatusModal = () => __vitePreload(() => import("./StatusModal-BNegAejd.js"), __vite__mapDeps([18,4,1,2,7,8,9]));
var AchievementsScreen = import_react.lazy(loadAchievementsScreen);
var DailyPuzzleScreen = import_react.lazy(loadDailyPuzzleScreen);
var FreePlaySetupScreen = import_react.lazy(loadFreePlaySetupScreen);
var LevelDrawer = import_react.lazy(loadLevelDrawer);
var PlayerProfileScreen = import_react.lazy(loadPlayerProfileScreen);
var SettingsModal = import_react.lazy(loadSettingsModal);
var StatisticsScreen = import_react.lazy(loadStatisticsScreen);
var CampaignCompleteModal = import_react.lazy(() => loadStatusModal().then((m) => ({ default: m.CampaignCompleteModal })));
var DailyCompleteModal = import_react.lazy(() => loadStatusModal().then((m) => ({ default: m.DailyCompleteModal })));
var FreePlayCompleteModal = import_react.lazy(() => loadStatusModal().then((m) => ({ default: m.FreePlayCompleteModal })));
var GameOverModal = import_react.lazy(() => loadStatusModal().then((m) => ({ default: m.GameOverModal })));
var ResetDataConfirmModal = import_react.lazy(() => loadStatusModal().then((m) => ({ default: m.ResetDataConfirmModal })));
var RestartConfirmModal = import_react.lazy(() => loadStatusModal().then((m) => ({ default: m.RestartConfirmModal })));
var VictoryModal = import_react.lazy(() => loadStatusModal().then((m) => ({ default: m.VictoryModal })));
var ZenCompleteModal = import_react.lazy(() => loadStatusModal().then((m) => ({ default: m.ZenCompleteModal })));
function cloneSnakes(snakes) {
	return snakes.map((s) => ({
		...s,
		cells: s.cells.map((c) => ({ ...c }))
	}));
}
function App() {
	const initialStateRef = import_react.useRef(null);
	if (initialStateRef.current === null) initialStateRef.current = loadAppState();
	const initialModesRef = import_react.useRef(null);
	if (initialModesRef.current === null) initialModesRef.current = {
		modes: loadModeStats(),
		daily: loadDailyState()
	};
	const initialDateKeyRef = import_react.useRef(null);
	if (initialDateKeyRef.current === null) initialDateKeyRef.current = getUtcDateKey();
	const initialPhase06Ref = import_react.useRef(null);
	if (initialPhase06Ref.current === null) initialPhase06Ref.current = initializePhase06State({
		progression: initialStateRef.current.progression,
		modeStats: initialModesRef.current.modes,
		dailyState: initialModesRef.current.daily,
		todayUtcKey: initialDateKeyRef.current
	});
	const [progression, setProgression] = import_react.useState(initialStateRef.current.progression);
	const [settings, setSettings] = import_react.useState(initialStateRef.current.settings);
	const [modeStats, setModeStats] = import_react.useState(initialModesRef.current.modes);
	const [dailyState, setDailyState] = import_react.useState(initialModesRef.current.daily);
	const [profile, setProfile] = import_react.useState(initialPhase06Ref.current.profile);
	const [records, setRecords] = import_react.useState(initialPhase06Ref.current.records);
	const [achievements, setAchievements] = import_react.useState(initialPhase06Ref.current.achievements);
	const [currentDailyDateKey, setCurrentDailyDateKey] = import_react.useState(initialDateKeyRef.current);
	const [activeScreen, setActiveScreen] = import_react.useState("title");
	const [statisticsTab, setStatisticsTab] = import_react.useState("overview");
	const [phase, setPhase] = import_react.useState("title");
	const [sessionMeta, setSessionMeta] = import_react.useState(null);
	const [freePlayConfig, setFreePlayConfig] = import_react.useState({
		shapeChoice: "random",
		difficulty: "Medium"
	});
	const [selectedLevel, setSelectedLevel] = import_react.useState(initialStateRef.current.progression.currentCampaignLevel);
	const [boardInstanceKey, setBoardInstanceKey] = import_react.useState("init");
	const [snapshot, setSnapshot] = import_react.useState(null);
	const [snakes, setSnakes] = import_react.useState([]);
	const [hearts, setHearts] = import_react.useState(3);
	const [justLostIndex, setJustLostIndex] = import_react.useState(null);
	const [hintSnakeId, setHintSnakeId] = import_react.useState(null);
	const [hintState, setHintState] = import_react.useState(() => createHintAttemptState("Easy"));
	const [hintFeedback, setHintFeedback] = import_react.useState(null);
	const [comboCallout, setComboCallout] = import_react.useState(null);
	const [levelBestCombo, setLevelBestCombo] = import_react.useState(0);
	const [isNewBestRecord, setIsNewBestRecord] = import_react.useState(false);
	const [elapsedSeconds, setElapsedSeconds] = import_react.useState(0);
	const [drawerOpen, setDrawerOpen] = import_react.useState(false);
	const [selectedSection, setSelectedSection] = import_react.useState(() => getSectionForLevel(initialStateRef.current.progression.currentCampaignLevel));
	const [unlockedSection, setUnlockedSection] = import_react.useState(null);
	const [campaignMilestone, setCampaignMilestone] = import_react.useState(null);
	const [lastUnlockedAchievementNames, setLastUnlockedAchievementNames] = import_react.useState([]);
	const [achievementToastQueue, setAchievementToastQueue] = import_react.useState([]);
	const [settingsOpen, setSettingsOpen] = import_react.useState(false);
	const [resetConfirmOpen, setResetConfirmOpen] = import_react.useState(false);
	const [pendingConfirm, setPendingConfirm] = import_react.useState(null);
	const [isTransformed, setIsTransformed] = import_react.useState(false);
	const [isGeneratingRuntime, setIsGeneratingRuntime] = import_react.useState(false);
	const [tutorialActive, setTutorialActive] = import_react.useState(false);
	const [tutorialStep, setTutorialStep] = import_react.useState(1);
	const [tutorialHighlight, setTutorialHighlight] = import_react.useState({
		id: null,
		kind: null
	});
	const [tutorialReadyOpen, setTutorialReadyOpen] = import_react.useState(false);
	const boardRef = import_react.useRef(null);
	const particlesRef = import_react.useRef(null);
	const occRef = import_react.useRef([]);
	const snakesRef = import_react.useRef([]);
	const activeSnakeIdsRef = import_react.useRef(/* @__PURE__ */ new Set());
	const snapshotRef = import_react.useRef(null);
	const heartsRef = import_react.useRef(3);
	const phaseRef = import_react.useRef("title");
	const activeScreenRef = import_react.useRef("title");
	const sessionMetaRef = import_react.useRef(null);
	const progressionRef = import_react.useRef(progression);
	const settingsRef = import_react.useRef(settings);
	const modeStatsRef = import_react.useRef(modeStats);
	const dailyStateRef = import_react.useRef(dailyState);
	const profileRef = import_react.useRef(profile);
	const recordsRef = import_react.useRef(records);
	const achievementsRef = import_react.useRef(achievements);
	const currentDailyDateKeyRef = import_react.useRef(currentDailyDateKey);
	const freePlayConfigRef = import_react.useRef(freePlayConfig);
	const hintSnakeIdRef = import_react.useRef(null);
	const hintStateRef = import_react.useRef(hintState);
	const comboChainRef = import_react.useRef(createComboChainState());
	const attemptTimerRef = import_react.useRef(createAttemptTimer(Date.now(), true));
	const activeBoardTimerRef = import_react.useRef(createAttemptTimer(Date.now(), true));
	const startBestComboRef = import_react.useRef(progression.bestComboAll);
	const levelBestComboRef = import_react.useRef(0);
	const comboCalloutKeyRef = import_react.useRef(0);
	const sessionTokenRef = import_react.useRef(0);
	const attemptCompletedRef = import_react.useRef(false);
	const attemptEndedRef = import_react.useRef(false);
	const attemptSeqRef = import_react.useRef(0);
	const attemptIdRef = import_react.useRef(null);
	const hintsUsedInAttemptRef = import_react.useRef(0);
	const heartsLostInAttemptRef = import_react.useRef(0);
	const boardSeqRef = import_react.useRef(0);
	const runtimeSeedSeqRef = import_react.useRef(0);
	const runtimeGenAbortRef = import_react.useRef(null);
	const freePlayGenLockRef = import_react.useRef(false);
	const tutorialActiveRef = import_react.useRef(false);
	const tutorialStepRef = import_react.useRef(1);
	const drawerOpenRef = import_react.useRef(false);
	const settingsOpenRef = import_react.useRef(false);
	const resetConfirmOpenRef = import_react.useRef(false);
	const pendingConfirmRef = import_react.useRef(null);
	const tutorialReadyOpenRef = import_react.useRef(false);
	const isGeneratingRuntimeRef = import_react.useRef(false);
	const hasActiveMidProgressRef = import_react.useRef(() => false);
	const appHiddenRef = import_react.useRef(false);
	const navLockUntilRef = import_react.useRef(0);
	const victoryTimerRef = import_react.useRef(null);
	const gameOverTimerRef = import_react.useRef(null);
	const heartTimerRef = import_react.useRef(null);
	const comboTimerRef = import_react.useRef(null);
	const tutorialDemoTimerRef = import_react.useRef(null);
	snapshotRef.current = snapshot;
	phaseRef.current = phase;
	activeScreenRef.current = activeScreen;
	sessionMetaRef.current = sessionMeta;
	progressionRef.current = progression;
	settingsRef.current = settings;
	modeStatsRef.current = modeStats;
	dailyStateRef.current = dailyState;
	profileRef.current = profile;
	recordsRef.current = records;
	achievementsRef.current = achievements;
	currentDailyDateKeyRef.current = currentDailyDateKey;
	freePlayConfigRef.current = freePlayConfig;
	hintSnakeIdRef.current = hintSnakeId;
	hintStateRef.current = hintState;
	tutorialActiveRef.current = tutorialActive;
	tutorialStepRef.current = tutorialStep;
	drawerOpenRef.current = drawerOpen;
	settingsOpenRef.current = settingsOpen;
	resetConfirmOpenRef.current = resetConfirmOpen;
	pendingConfirmRef.current = pendingConfirm;
	tutorialReadyOpenRef.current = tutorialReadyOpen;
	isGeneratingRuntimeRef.current = isGeneratingRuntime;
	const activeMode = sessionMeta?.mode ?? "campaign";
	const modeConfig = getGameModeConfig(activeMode);
	const clearPendingTimers = import_react.useCallback(() => {
		sessionTokenRef.current += 1;
		if (victoryTimerRef.current !== null) {
			window.clearTimeout(victoryTimerRef.current);
			victoryTimerRef.current = null;
		}
		if (gameOverTimerRef.current !== null) {
			window.clearTimeout(gameOverTimerRef.current);
			gameOverTimerRef.current = null;
		}
		if (heartTimerRef.current !== null) {
			window.clearTimeout(heartTimerRef.current);
			heartTimerRef.current = null;
		}
		if (comboTimerRef.current !== null) {
			window.clearTimeout(comboTimerRef.current);
			comboTimerRef.current = null;
		}
		if (tutorialDemoTimerRef.current !== null) {
			window.clearTimeout(tutorialDemoTimerRef.current);
			tutorialDemoTimerRef.current = null;
		}
	}, []);
	import_react.useEffect(() => {
		return () => {
			clearPendingTimers();
			runtimeGenAbortRef.current?.abort();
		};
	}, [clearPendingTimers]);
	import_react.useEffect(() => {
		const unlockOnce = () => {
			soundEngine.unlockFromGesture();
		};
		window.addEventListener("pointerdown", unlockOnce, { passive: true });
		window.addEventListener("keydown", unlockOnce, { passive: true });
		return () => {
			window.removeEventListener("pointerdown", unlockOnce);
			window.removeEventListener("keydown", unlockOnce);
		};
	}, []);
	import_react.useEffect(() => {
		soundEngine.setMuted(settings.muted);
	}, [settings.muted]);
	import_react.useEffect(() => {
		document.documentElement.dataset.reducedMotion = settings.reducedMotion ? "1" : "0";
	}, [settings.reducedMotion]);
	import_react.useEffect(() => {
		document.body.dataset.state = activeScreen !== "gameplay" ? "title" : phase === "victory" || phase === "gameover" ? "gameover" : phase;
	}, [activeScreen, phase]);
	const refreshDailyDateKeyIfSafe = import_react.useCallback(() => {
		const latest = getUtcDateKey();
		setCurrentDailyDateKey((prev) => prev === latest ? prev : latest);
	}, []);
	const syncTimerLifecycle = import_react.useCallback(() => {
		const cfg = getGameModeConfig(sessionMetaRef.current?.mode ?? "campaign");
		const hidden = typeof document !== "undefined" && document.hidden;
		const isModalOpen = drawerOpenRef.current || settingsOpenRef.current || pendingConfirmRef.current !== null || tutorialReadyOpenRef.current;
		const shouldPause = hidden || activeScreenRef.current !== "gameplay" || phaseRef.current !== "playing" || isModalOpen;
		const now = Date.now();
		activeBoardTimerRef.current = shouldPause || tutorialActiveRef.current ? pauseAttemptTimer(activeBoardTimerRef.current, now) : resumeAttemptTimer(activeBoardTimerRef.current, now);
		if (!cfg.showTimer) {
			attemptTimerRef.current = pauseAttemptTimer(attemptTimerRef.current, now);
			return;
		}
		attemptTimerRef.current = shouldPause ? pauseAttemptTimer(attemptTimerRef.current, now) : resumeAttemptTimer(attemptTimerRef.current, now);
	}, []);
	import_react.useEffect(() => {
		syncTimerLifecycle();
	}, [
		activeScreen,
		drawerOpen,
		pendingConfirm,
		phase,
		settingsOpen,
		syncTimerLifecycle,
		tutorialReadyOpen
	]);
	import_react.useEffect(() => {
		const unsub = subscribeVisualQuality(() => {});
		const prefetchAll = () => {
			loadLevelDrawer().catch(() => {});
			loadSettingsModal().catch(() => {});
			loadDailyPuzzleScreen().catch(() => {});
			loadFreePlaySetupScreen().catch(() => {});
			loadPlayerProfileScreen().catch(() => {});
			loadAchievementsScreen().catch(() => {});
			loadStatisticsScreen().catch(() => {});
			loadStatusModal().catch(() => {});
		};
		const win = window;
		let idleId = null;
		let timeoutId = null;
		if (typeof win.requestIdleCallback === "function") idleId = win.requestIdleCallback(prefetchAll, { timeout: 1500 });
		else timeoutId = window.setTimeout(prefetchAll, 700);
		return () => {
			unsub();
			if (idleId !== null && typeof win.cancelIdleCallback === "function") win.cancelIdleCallback(idleId);
			if (timeoutId !== null) window.clearTimeout(timeoutId);
		};
	}, []);
	import_react.useEffect(() => {
		initNativeSystemUi();
		const cleanupHaptics = initNativeHaptics();
		let raf1 = 0;
		let raf2 = 0;
		raf1 = window.requestAnimationFrame(() => {
			raf2 = window.requestAnimationFrame(() => {
				dismissNativeSplashScreen();
			});
		});
		const safetyTimer = window.setTimeout(() => {
			dismissNativeSplashScreen();
		}, 1600);
		return () => {
			window.cancelAnimationFrame(raf1);
			window.cancelAnimationFrame(raf2);
			window.clearTimeout(safetyTimer);
			cleanupHaptics();
		};
	}, []);
	import_react.useEffect(() => {
		const syncHiddenUi = (isHidden) => {
			if (appHiddenRef.current === isHidden) return;
			appHiddenRef.current = isHidden;
			document.documentElement.dataset.appHidden = isHidden ? "1" : "0";
			soundEngine.setAppHidden(isHidden);
			if (isHidden) {
				cancelHaptics();
				particlesRef.current?.clear();
				if (runtimeGenAbortRef.current) {
					runtimeGenAbortRef.current.abort();
					runtimeGenAbortRef.current = null;
					setIsGeneratingRuntime(false);
				}
				const now = Date.now();
				attemptTimerRef.current = pauseAttemptTimer(attemptTimerRef.current, now);
				activeBoardTimerRef.current = pauseAttemptTimer(activeBoardTimerRef.current, now);
			} else {
				if (activeScreenRef.current !== "gameplay") refreshDailyDateKeyIfSafe();
				syncTimerLifecycle();
			}
		};
		const handleVisibility = () => {
			syncHiddenUi(document.hidden);
		};
		const handlePageHide = () => {
			syncHiddenUi(true);
		};
		const handlePageShow = () => {
			syncHiddenUi(document.hidden);
		};
		const handleBlur = () => {
			cancelHaptics();
			const now = Date.now();
			attemptTimerRef.current = pauseAttemptTimer(attemptTimerRef.current, now);
			activeBoardTimerRef.current = pauseAttemptTimer(activeBoardTimerRef.current, now);
		};
		const handleFocus = () => {
			if (!document.hidden) syncHiddenUi(false);
			if (activeScreenRef.current !== "gameplay") refreshDailyDateKeyIfSafe();
			syncTimerLifecycle();
		};
		document.addEventListener("visibilitychange", handleVisibility);
		window.addEventListener("pagehide", handlePageHide);
		window.addEventListener("pageshow", handlePageShow);
		window.addEventListener("blur", handleBlur);
		window.addEventListener("focus", handleFocus);
		return () => {
			document.removeEventListener("visibilitychange", handleVisibility);
			window.removeEventListener("pagehide", handlePageHide);
			window.removeEventListener("pageshow", handlePageShow);
			window.removeEventListener("blur", handleBlur);
			window.removeEventListener("focus", handleFocus);
		};
	}, [refreshDailyDateKeyIfSafe, syncTimerLifecycle]);
	const updateSettings = import_react.useCallback((patch) => {
		const next = {
			...settingsRef.current,
			...patch,
			version: 2
		};
		settingsRef.current = next;
		saveSettings(next);
		setSettings(next);
	}, []);
	const updateProfileDisplayName = import_react.useCallback((rawName) => {
		const next = {
			...profileRef.current,
			displayName: sanitizeDisplayName(rawName)
		};
		profileRef.current = next;
		saveProfileState(next);
		setProfile(next);
	}, []);
	const updateProfileAvatar = import_react.useCallback((avatarId) => {
		const next = {
			...profileRef.current,
			avatarId
		};
		profileRef.current = next;
		saveProfileState(next);
		setProfile(next);
	}, []);
	const enqueueAchievementToasts = import_react.useCallback((unlocked) => {
		if (unlocked.length === 0) return;
		setAchievementToastQueue((prev) => [...prev, ...unlocked]);
		soundEngine.playAchievementUnlock();
		triggerHapticPreset("achievement", settingsRef.current.hapticsEnabled);
	}, []);
	const finalizeAttemptOutcome = import_react.useCallback((outcome) => {
		const meta = sessionMetaRef.current;
		const attemptId = attemptIdRef.current;
		if (!meta || tutorialActiveRef.current || !attemptId || attemptEndedRef.current) return;
		const now = Date.now();
		activeBoardTimerRef.current = pauseAttemptTimer(activeBoardTimerRef.current, now);
		const activeElapsedSec = getAttemptElapsedSeconds(activeBoardTimerRef.current, now);
		if (outcome === "abandoned") {
			const snap = snapshotRef.current;
			const cfg = getGameModeConfig(meta.mode);
			const lostHeart = cfg.heartAllowance !== null && heartsRef.current < cfg.heartAllowance;
			const moved = snap ? snakesRef.current.length < snap.totalSnakes : false;
			const usedHint = hintStateRef.current.used > 0 || hintsUsedInAttemptRef.current > 0;
			if (!moved && !lostHeart && !usedHint) return;
		}
		attemptEndedRef.current = true;
		let nextRecs = applyAttemptEndToRecords(recordsRef.current, {
			attemptId,
			mode: meta.mode,
			outcome,
			activeElapsedSec,
			endedAt: (/* @__PURE__ */ new Date()).toISOString()
		}).nextState;
		if (meta.mode !== "zen" && levelBestComboRef.current > nextRecs.crossModeBestCombo) nextRecs = {
			...nextRecs,
			crossModeBestCombo: levelBestComboRef.current
		};
		recordsRef.current = nextRecs;
		saveRecordsState(nextRecs);
		setRecords(nextRecs);
	}, []);
	const handleCompletionPipeline = import_react.useCallback((params) => {
		const recRes = applyCompletionEventToRecords(recordsRef.current, params.event);
		recordsRef.current = recRes.nextState;
		saveRecordsState(recRes.nextState);
		setRecords(recRes.nextState);
		if (params.extraNewBest || recRes.isNewComparableBest) setIsNewBestRecord(true);
		const achRes = evaluateAndUnlockAchievements(achievementsRef.current, {
			progression: params.nextProg,
			modeStats: params.nextModes,
			dailyState: params.nextDaily,
			records: recRes.nextState,
			todayUtcKey: params.event.dailyDateKey ?? currentDailyDateKeyRef.current
		});
		if (achRes.newlyUnlocked.length > 0) {
			achievementsRef.current = achRes.nextState;
			saveAchievementsState(achRes.nextState);
			setAchievements(achRes.nextState);
			setLastUnlockedAchievementNames(achRes.newlyUnlocked.map((a) => a.name));
			enqueueAchievementToasts(achRes.newlyUnlocked);
		} else setLastUnlockedAchievementNames([]);
	}, [enqueueAchievementToasts]);
	const showComboCallout = import_react.useCallback((combo, label, threshold) => {
		if (settingsRef.current.reducedMotion && !label) return;
		if (comboTimerRef.current !== null) window.clearTimeout(comboTimerRef.current);
		comboCalloutKeyRef.current += 1;
		setComboCallout({
			combo,
			label,
			threshold,
			key: comboCalloutKeyRef.current
		});
		const token = sessionTokenRef.current;
		comboTimerRef.current = window.setTimeout(() => {
			if (sessionTokenRef.current !== token) return;
			setComboCallout(null);
		}, label ? 1120 : 880);
	}, []);
	const applySessionSnapshot = import_react.useCallback((snap, meta, options) => {
		const isTutorial = Boolean(options?.tutorial);
		const cfg = getGameModeConfig(meta.mode);
		clearPendingTimers();
		boardRef.current?.clearAnimations();
		boardSeqRef.current += 1;
		attemptCompletedRef.current = false;
		attemptEndedRef.current = false;
		hintsUsedInAttemptRef.current = 0;
		heartsLostInAttemptRef.current = 0;
		if (isTutorial) attemptIdRef.current = null;
		else {
			attemptSeqRef.current += 1;
			attemptIdRef.current = `${meta.mode}-${Date.now()}-${attemptSeqRef.current}`;
		}
		const fresh = cloneSnakes(snap.snakes);
		occRef.current = buildOccupancyFromSnakes(snap.rows, snap.cols, fresh);
		snakesRef.current = fresh;
		activeSnakeIdsRef.current = new Set(fresh.map((s) => s.id));
		const initialHearts = cfg.heartAllowance ?? 3;
		heartsRef.current = initialHearts;
		const initialHints = createHintAttemptState(snap.difficultyTier ?? meta.difficulty ?? "Easy");
		hintStateRef.current = initialHints;
		hintSnakeIdRef.current = null;
		comboChainRef.current = createComboChainState();
		levelBestComboRef.current = 0;
		const now = Date.now();
		const hidden = typeof document !== "undefined" && document.hidden;
		attemptTimerRef.current = createAttemptTimer(now, !cfg.showTimer || hidden);
		activeBoardTimerRef.current = createAttemptTimer(now, isTutorial || hidden);
		startBestComboRef.current = progressionRef.current.bestComboAll;
		sessionMetaRef.current = meta;
		setSessionMeta(meta);
		setSnapshot(snap);
		setSnakes(fresh);
		setSelectedLevel(meta.campaignLevel ?? 0);
		setBoardInstanceKey(`${meta.mode}-${isTutorial ? "tut-" : ""}${meta.campaignLevel ?? meta.seed}-${boardSeqRef.current}`);
		setHearts(initialHearts);
		setJustLostIndex(null);
		setHintSnakeId(null);
		setHintState(initialHints);
		setHintFeedback(null);
		setComboCallout(null);
		setLevelBestCombo(0);
		setIsNewBestRecord(false);
		setElapsedSeconds(0);
		setIsTransformed(false);
		setUnlockedSection(null);
		setCampaignMilestone(null);
		setLastUnlockedAchievementNames([]);
		setDrawerOpen(false);
		setSettingsOpen(false);
		setPendingConfirm(null);
		setTutorialReadyOpen(false);
		if (isTutorial && meta.mode === "campaign") {
			const targets = computeTutorialTargets(snap.rows, snap.cols, fresh);
			tutorialActiveRef.current = true;
			tutorialStepRef.current = 1;
			setTutorialActive(true);
			setTutorialStep(1);
			setTutorialHighlight({
				id: targets.step1ClearSnakeId,
				kind: "clear"
			});
		} else {
			tutorialActiveRef.current = false;
			tutorialStepRef.current = 1;
			setTutorialActive(false);
			setTutorialStep(1);
			setTutorialHighlight({
				id: null,
				kind: null
			});
		}
		activeScreenRef.current = "gameplay";
		phaseRef.current = "playing";
		setActiveScreen("gameplay");
		setPhase("playing");
	}, [clearPendingTimers]);
	const startTutorial = import_react.useCallback(() => {
		const snap = generateSnakeLevel(1);
		const meta = {
			mode: "campaign",
			campaignLevel: 1,
			seed: snap.seed ?? 1,
			shapeId: "square",
			shapeName: snap.name,
			difficulty: snap.difficultyTier ?? "Easy",
			requestedDifficulty: "Easy",
			dailyDateKey: null,
			dailyGeneratorVersion: null,
			fallbackUsed: false,
			fallbackNotice: null
		};
		applySessionSnapshot(snap, meta, { tutorial: true });
	}, [applySessionSnapshot]);
	const startCampaignLevel = import_react.useCallback((targetLevel, options) => {
		const now = performance.now();
		if (now < navLockUntilRef.current) return;
		navLockUntilRef.current = now + 90;
		const safeLevel = clampCampaignLevel(targetLevel);
		if (!options?.bypassTutorial && safeLevel === 1 && progressionRef.current.completedLevels.length === 0 && shouldAutoStartTutorial({
			tutorialCompleted: settingsRef.current.tutorialCompleted,
			autostartLevelParam: safeLevel
		})) {
			startTutorial();
			return;
		}
		const snap = generateSnakeLevel(safeLevel);
		const meta = {
			mode: "campaign",
			campaignLevel: safeLevel,
			seed: snap.seed ?? safeLevel,
			shapeId: "square",
			shapeName: snap.name,
			difficulty: snap.difficultyTier ?? "Easy",
			requestedDifficulty: snap.difficultyTier ?? "Easy",
			dailyDateKey: null,
			dailyGeneratorVersion: null,
			fallbackUsed: false,
			fallbackNotice: null
		};
		applySessionSnapshot(snap, meta, { tutorial: false });
	}, [applySessionSnapshot, startTutorial]);
	const startZenPuzzle = import_react.useCallback(() => {
		runtimeSeedSeqRef.current += 1;
		const seed = createFreshRuntimeSeed(runtimeSeedSeqRef.current);
		const generated = generateRuntimePuzzle({
			mode: "zen",
			seed,
			shapeChoice: "random"
		});
		const nextModes = recordZenAttemptStart(modeStatsRef.current);
		modeStatsRef.current = nextModes;
		saveModeStats(nextModes);
		setModeStats(nextModes);
		applySessionSnapshot(generated.snapshot, generated.sessionMeta, { tutorial: false });
	}, [applySessionSnapshot]);
	const startDailyPuzzle = import_react.useCallback((dateKey) => {
		const generated = generateDailyPuzzle(dateKey, { version: 1 });
		const nextDaily = recordDailyAttemptStart(dailyStateRef.current, {
			dateKey,
			generatorVersion: 1,
			shapeId: generated.sessionMeta.shapeId,
			difficulty: generated.sessionMeta.difficulty
		});
		dailyStateRef.current = nextDaily;
		saveDailyState(nextDaily);
		setDailyState(nextDaily);
		applySessionSnapshot(generated.snapshot, generated.sessionMeta, { tutorial: false });
	}, [applySessionSnapshot]);
	const startFreePlayPuzzle = import_react.useCallback(async (config, signal) => {
		if (freePlayGenLockRef.current) return;
		freePlayGenLockRef.current = true;
		setIsGeneratingRuntime(true);
		freePlayConfigRef.current = config;
		setFreePlayConfig(config);
		runtimeSeedSeqRef.current += 1;
		const seed = createFreshRuntimeSeed(runtimeSeedSeqRef.current);
		try {
			const generated = await generateRuntimePuzzleAsync({
				mode: "freeplay",
				seed,
				shapeChoice: config.shapeChoice,
				difficulty: config.difficulty
			}, signal);
			if (!generated || signal?.aborted) return;
			const nextModes = recordFreePlayAttemptStart(modeStatsRef.current);
			modeStatsRef.current = nextModes;
			saveModeStats(nextModes);
			setModeStats(nextModes);
			applySessionSnapshot(generated.snapshot, generated.sessionMeta, { tutorial: false });
		} finally {
			freePlayGenLockRef.current = false;
			setIsGeneratingRuntime(false);
		}
	}, [applySessionSnapshot]);
	const restartCurrentPuzzle = import_react.useCallback(() => {
		const meta = sessionMetaRef.current;
		if (!snapshot || !meta) return;
		if (tutorialActiveRef.current && meta.mode === "campaign") {
			startTutorial();
			return;
		}
		if (meta.mode === "daily" && meta.dailyDateKey) {
			startDailyPuzzle(meta.dailyDateKey);
			return;
		}
		applySessionSnapshot(snapshot, meta, { tutorial: false });
	}, [
		applySessionSnapshot,
		snapshot,
		startDailyPuzzle,
		startTutorial
	]);
	const openLevelSelector = import_react.useCallback(() => {
		setSelectedSection(getSectionForLevel(progressionRef.current.currentCampaignLevel));
		setDrawerOpen(true);
	}, []);
	const performGoHome = import_react.useCallback(() => {
		runtimeGenAbortRef.current?.abort();
		clearPendingTimers();
		cancelHaptics();
		particlesRef.current?.clear();
		boardRef.current?.clearAnimations();
		tutorialActiveRef.current = false;
		setTutorialActive(false);
		setTutorialReadyOpen(false);
		setTutorialHighlight({
			id: null,
			kind: null
		});
		setDrawerOpen(false);
		setSettingsOpen(false);
		setPendingConfirm(null);
		setHintSnakeId(null);
		hintSnakeIdRef.current = null;
		setHintFeedback(null);
		setComboCallout(null);
		setIsTransformed(false);
		refreshDailyDateKeyIfSafe();
		activeScreenRef.current = "title";
		phaseRef.current = "title";
		setActiveScreen("title");
		setPhase("title");
	}, [clearPendingTimers, refreshDailyDateKeyIfSafe]);
	const performOpenDailySetup = import_react.useCallback(() => {
		runtimeGenAbortRef.current?.abort();
		clearPendingTimers();
		boardRef.current?.clearAnimations();
		tutorialActiveRef.current = false;
		setTutorialActive(false);
		setDrawerOpen(false);
		setSettingsOpen(false);
		setPendingConfirm(null);
		refreshDailyDateKeyIfSafe();
		activeScreenRef.current = "daily-setup";
		phaseRef.current = "title";
		setActiveScreen("daily-setup");
		setPhase("title");
	}, [clearPendingTimers, refreshDailyDateKeyIfSafe]);
	const performOpenFreePlaySetup = import_react.useCallback(() => {
		runtimeGenAbortRef.current?.abort();
		clearPendingTimers();
		boardRef.current?.clearAnimations();
		tutorialActiveRef.current = false;
		setTutorialActive(false);
		setDrawerOpen(false);
		setSettingsOpen(false);
		setPendingConfirm(null);
		activeScreenRef.current = "freeplay-setup";
		phaseRef.current = "title";
		setActiveScreen("freeplay-setup");
		setPhase("title");
	}, [clearPendingTimers]);
	const openProfileScreen = import_react.useCallback(() => {
		runtimeGenAbortRef.current?.abort();
		clearPendingTimers();
		refreshDailyDateKeyIfSafe();
		activeScreenRef.current = "profile";
		phaseRef.current = "title";
		setActiveScreen("profile");
		setPhase("title");
	}, [clearPendingTimers, refreshDailyDateKeyIfSafe]);
	const openAchievementsScreen = import_react.useCallback(() => {
		refreshDailyDateKeyIfSafe();
		activeScreenRef.current = "achievements";
		phaseRef.current = "title";
		setActiveScreen("achievements");
		setPhase("title");
	}, [refreshDailyDateKeyIfSafe]);
	const openStatisticsScreen = import_react.useCallback((tab = "overview") => {
		refreshDailyDateKeyIfSafe();
		setStatisticsTab(tab);
		activeScreenRef.current = "statistics";
		phaseRef.current = "title";
		setActiveScreen("statistics");
		setPhase("title");
	}, [refreshDailyDateKeyIfSafe]);
	const handleConfirmResetAllData = import_react.useCallback(() => {
		resetAllGameData();
		const freshProg = createDefaultProgression();
		const freshSettings = createDefaultSettings();
		const freshModes = createDefaultModeStats();
		const freshDaily = createDefaultDailyState();
		const freshProfile = createDefaultProfileState();
		const freshRecords = createDefaultRecordsState();
		const freshAchievements = createDefaultAchievementsState();
		progressionRef.current = freshProg;
		settingsRef.current = freshSettings;
		modeStatsRef.current = freshModes;
		dailyStateRef.current = freshDaily;
		profileRef.current = freshProfile;
		recordsRef.current = freshRecords;
		achievementsRef.current = freshAchievements;
		setProgression(freshProg);
		setSettings(freshSettings);
		setModeStats(freshModes);
		setDailyState(freshDaily);
		setProfile(freshProfile);
		setRecords(freshRecords);
		setAchievements(freshAchievements);
		setAchievementToastQueue([]);
		setLastUnlockedAchievementNames([]);
		setCampaignMilestone(null);
		setResetConfirmOpen(false);
		performGoHome();
	}, [performGoHome]);
	const hasActiveMidProgress = import_react.useCallback(() => {
		if (activeScreenRef.current !== "gameplay" || phaseRef.current !== "playing" || tutorialActiveRef.current || !snapshot) return false;
		const cfg = getGameModeConfig(sessionMetaRef.current?.mode ?? "campaign");
		const lostHeart = cfg.heartAllowance !== null && heartsRef.current < cfg.heartAllowance;
		return snakesRef.current.length < snapshot.totalSnakes || lostHeart || hintStateRef.current.used > 0;
	}, [snapshot]);
	hasActiveMidProgressRef.current = hasActiveMidProgress;
	const requestConfirmOrRun = import_react.useCallback((action, runner) => {
		if (hasActiveMidProgress()) {
			setPendingConfirm(action);
			return;
		}
		runner();
	}, [hasActiveMidProgress]);
	import_react.useEffect(() => {
		const params = new URLSearchParams(window.location.search);
		if (params.get("tutorial") === "1") {
			startTutorial();
			return;
		}
		const modeParam = params.get("mode");
		if (modeParam === "zen") {
			startZenPuzzle();
			return;
		}
		if (modeParam === "daily") {
			performOpenDailySetup();
			return;
		}
		if (modeParam === "freeplay") {
			performOpenFreePlaySetup();
			return;
		}
		if (params.get("autostart") === "1") {
			const requested = Number.parseInt(params.get("level") || "", 10);
			const bypass = params.get("skipTutorial") === "1";
			startCampaignLevel(Number.isFinite(requested) && requested >= 1 ? requested : progressionRef.current.currentCampaignLevel, { bypassTutorial: bypass });
		}
	}, [
		performOpenDailySetup,
		performOpenFreePlaySetup,
		startCampaignLevel,
		startTutorial,
		startZenPuzzle
	]);
	const handleToggleMute = import_react.useCallback(() => {
		updateSettings({ muted: !settingsRef.current.muted });
	}, [updateSettings]);
	const advanceTutorialStep = import_react.useCallback((nextStep) => {
		tutorialStepRef.current = nextStep;
		setTutorialStep(nextStep);
		if (nextStep !== 2) setTutorialHighlight({
			id: null,
			kind: null
		});
	}, []);
	const handleTutorialNext = import_react.useCallback(() => {
		soundEngine.unlockFromGesture();
		soundEngine.playButtonPress();
		triggerHapticPreset("button", settingsRef.current.hapticsEnabled);
		if (tutorialStepRef.current === 2) advanceTutorialStep(3);
		else if (tutorialStepRef.current === 3) advanceTutorialStep(4);
	}, [advanceTutorialStep]);
	const handleTutorialSkip = import_react.useCallback(() => {
		soundEngine.unlockFromGesture();
		soundEngine.playButtonPress();
		triggerHapticPreset("button", settingsRef.current.hapticsEnabled);
		updateSettings({ tutorialCompleted: true });
		startCampaignLevel(1, { bypassTutorial: true });
	}, [startCampaignLevel, updateSettings]);
	const handleTutorialReadyStart = import_react.useCallback(() => {
		soundEngine.unlockFromGesture();
		soundEngine.playButtonPress();
		triggerHapticPreset("button", settingsRef.current.hapticsEnabled);
		setTutorialReadyOpen(false);
		updateSettings({ tutorialCompleted: true });
		startCampaignLevel(1, { bypassTutorial: true });
	}, [startCampaignLevel, updateSettings]);
	import_react.useEffect(() => {
		const applyNativeBackground = (isHidden) => {
			if (appHiddenRef.current === isHidden) return;
			appHiddenRef.current = isHidden;
			document.documentElement.dataset.appHidden = isHidden ? "1" : "0";
			soundEngine.setAppHidden(isHidden);
			if (isHidden) {
				cancelHaptics();
				particlesRef.current?.clear();
				if (runtimeGenAbortRef.current) {
					runtimeGenAbortRef.current.abort();
					runtimeGenAbortRef.current = null;
					setIsGeneratingRuntime(false);
				}
				const now = Date.now();
				attemptTimerRef.current = pauseAttemptTimer(attemptTimerRef.current, now);
				activeBoardTimerRef.current = pauseAttemptTimer(activeBoardTimerRef.current, now);
			} else {
				if (activeScreenRef.current !== "gameplay") refreshDailyDateKeyIfSafe();
				syncTimerLifecycle();
			}
		};
		const handleNativeBack = () => {
			const nowPerf = typeof performance !== "undefined" ? performance.now() : Date.now();
			if (nowPerf < navLockUntilRef.current) return;
			navLockUntilRef.current = nowPerf + 180;
			switch (resolveAndroidBackAction({
				activeScreen: activeScreenRef.current,
				phase: phaseRef.current,
				resetConfirmOpen: resetConfirmOpenRef.current,
				pendingConfirmOpen: pendingConfirmRef.current !== null,
				tutorialReadyOpen: tutorialReadyOpenRef.current,
				settingsOpen: settingsOpenRef.current,
				drawerOpen: drawerOpenRef.current,
				isGeneratingRuntime: isGeneratingRuntimeRef.current,
				tutorialActive: tutorialActiveRef.current,
				hasActiveMidProgress: hasActiveMidProgressRef.current()
			})) {
				case "close-reset-confirm":
					setResetConfirmOpen(false);
					return;
				case "close-pending-confirm":
					setPendingConfirm(null);
					return;
				case "close-tutorial-ready":
					handleTutorialReadyStart();
					return;
				case "close-settings":
					setSettingsOpen(false);
					return;
				case "close-drawer":
					setDrawerOpen(false);
					return;
				case "cancel-generation":
					runtimeGenAbortRef.current?.abort();
					runtimeGenAbortRef.current = null;
					setIsGeneratingRuntime(false);
					return;
				case "leave-terminal-modal":
				case "leave-tutorial":
				case "go-home":
					performGoHome();
					return;
				case "prompt-leave-gameplay":
					setPendingConfirm({ type: "go-home" });
					return;
				case "go-profile":
					openProfileScreen();
					return;
				case "minimize-app":
					minimizeNativeAndroidApp();
					return;
			}
		};
		return registerNativeAppListeners({
			onBackground: () => applyNativeBackground(true),
			onForeground: () => applyNativeBackground(false),
			onBackButton: handleNativeBack
		});
	}, [
		handleTutorialReadyStart,
		openProfileScreen,
		performGoHome,
		refreshDailyDateKeyIfSafe,
		syncTimerLifecycle
	]);
	const handleHint = import_react.useCallback(() => {
		if (phaseRef.current !== "playing") return;
		soundEngine.unlockFromGesture();
		const isTutorial = tutorialActiveRef.current;
		const currentCfg = getGameModeConfig(sessionMetaRef.current?.mode ?? "campaign");
		const result = requestHint({
			isPlaying: phaseRef.current === "playing",
			occ: occRef.current,
			snakes: snakesRef.current,
			currentHintId: hintSnakeIdRef.current,
			hintState: hintStateRef.current,
			isTutorialFree: isTutorial,
			isUnlimited: currentCfg.unlimitedHints
		});
		if (result.status === "exhausted") {
			setHintFeedback("No hints left.");
			soundEngine.playBlockedThud();
			return;
		}
		if (result.status === "no_valid_target") {
			setHintSnakeId(null);
			hintSnakeIdRef.current = null;
			return;
		}
		if (result.status === "already_active" && result.target) {
			boardRef.current?.panToSnake(result.target);
			return;
		}
		if (result.status === "revealed" && result.target) {
			hintStateRef.current = result.state;
			setHintState(result.state);
			hintSnakeIdRef.current = result.target.id;
			setHintSnakeId(result.target.id);
			if (!isTutorial) {
				if (currentCfg.unlimitedHints && sessionMetaRef.current?.mode === "zen") {
					const nextRec = incrementZenHintUsed(recordsRef.current);
					recordsRef.current = nextRec;
					saveRecordsState(nextRec);
					setRecords(nextRec);
				} else if (result.consumed) hintsUsedInAttemptRef.current += 1;
			}
			setHintFeedback(!isTutorial && !currentCfg.unlimitedHints && result.state.remaining === 0 ? "No hints left." : null);
			boardRef.current?.panToSnake(result.target);
			soundEngine.playHintPing();
			triggerHapticPreset("button", settingsRef.current.hapticsEnabled);
			if (isTutorial && tutorialStepRef.current === 4) advanceTutorialStep(5);
		}
	}, [advanceTutorialStep]);
	const handlePreviewBurst = import_react.useCallback((x, y, color) => {
		particlesRef.current?.burstTile(x, y, color);
	}, []);
	const handleTapSnake = import_react.useCallback((snake, clientX, clientY) => {
		const meta = sessionMetaRef.current;
		const cfg = getGameModeConfig(meta?.mode ?? "campaign");
		if (phaseRef.current !== "playing") return;
		if (cfg.heartAllowance !== null && heartsRef.current <= 0) return;
		if (!activeSnakeIdsRef.current.has(snake.id)) return;
		soundEngine.unlockFromGesture();
		const occ = occRef.current;
		const currentSettings = settingsRef.current;
		const token = sessionTokenRef.current;
		const isTutorial = tutorialActiveRef.current && meta?.mode === "campaign";
		if (isSnakePathClear(occ, snake)) {
			activeSnakeIdsRef.current.delete(snake.id);
			for (const cell of snake.cells) occ[cell.r][cell.c] = 0;
			const nextSnakes = snakesRef.current.filter((s) => s.id !== snake.id);
			snakesRef.current = nextSnakes;
			setSnakes(nextSnakes);
			const currentHintId = hintSnakeIdRef.current;
			if (currentHintId !== null) {
				const hinted = nextSnakes.find((s) => s.id === currentHintId);
				if (!hinted || nextSnakes.length === 0 || !isSnakePathClear(occ, hinted)) {
					hintSnakeIdRef.current = null;
					setHintSnakeId(null);
				}
			}
			const color = VIVID_PALETTE[snake.colorIndex % VIVID_PALETTE.length];
			boardRef.current?.animateSlitherOut(snake, color);
			if (!currentSettings.reducedMotion) particlesRef.current?.burstTile(clientX, clientY, color);
			let bestComboAttempt = 1;
			if (cfg.comboEnabled) {
				const stepRes = evaluateComboStep(comboChainRef.current, performance.now(), 950);
				comboChainRef.current = stepRes.nextState;
				bestComboAttempt = Math.max(1, stepRes.nextState.bestCombo);
				if (stepRes.nextState.bestCombo > levelBestComboRef.current) {
					levelBestComboRef.current = stepRes.nextState.bestCombo;
					setLevelBestCombo(stepRes.nextState.bestCombo);
				}
				if (meta?.mode === "campaign" && !isTutorial && nextSnakes.length > 0 && stepRes.combo > progressionRef.current.bestComboAll) {
					const nextBest = {
						...progressionRef.current,
						bestComboAll: stepRes.combo
					};
					progressionRef.current = nextBest;
					saveProgression(nextBest);
					setProgression(nextBest);
				}
				soundEngine.playClearSlither(stepRes.combo);
				triggerHapticPreset("clear", currentSettings.hapticsEnabled);
				if (stepRes.milestone) {
					showComboCallout(stepRes.combo, stepRes.milestone.label, stepRes.milestone.threshold);
					soundEngine.playComboMilestone(stepRes.milestone.threshold);
					triggerHapticPreset("comboMilestone", currentSettings.hapticsEnabled);
				} else if (stepRes.combo >= 2 && nextSnakes.length > 0) showComboCallout(stepRes.combo, null, null);
			} else {
				soundEngine.playClearSlither(1);
				triggerHapticPreset("clear", currentSettings.hapticsEnabled);
			}
			if (isTutorial && tutorialStepRef.current === 1 && snapshot && nextSnakes.length > 0) {
				const blockedDemo = findCurrentTutorialBlockedTarget(snapshot.rows, snapshot.cols, nextSnakes);
				if (blockedDemo) {
					tutorialStepRef.current = 2;
					setTutorialStep(2);
					setTutorialHighlight({
						id: blockedDemo.snake.id,
						kind: "blocked"
					});
					tutorialDemoTimerRef.current = window.setTimeout(() => {
						if (sessionTokenRef.current !== token) return;
						boardRef.current?.animateBlockedBump(blockedDemo.snake, blockedDemo.distance, blockedDemo.blockerId);
						soundEngine.playBlockedThud();
					}, currentSettings.reducedMotion ? 80 : 210);
				} else advanceTutorialStep(4);
			} else if (isTutorial && tutorialStepRef.current === 4 && nextSnakes.length > 0) advanceTutorialStep(5);
			if (nextSnakes.length === 0 && snapshot && meta) {
				if (attemptCompletedRef.current) return;
				attemptCompletedRef.current = true;
				if (isTutorial) {
					updateSettings({ tutorialCompleted: true });
					const delay = currentSettings.reducedMotion ? 140 : 320;
					victoryTimerRef.current = window.setTimeout(() => {
						if (sessionTokenRef.current !== token) return;
						setTutorialHighlight({
							id: null,
							kind: null
						});
						setTutorialReadyOpen(true);
						soundEngine.playLevelComplete();
						triggerHapticPreset("victory", settingsRef.current.hapticsEnabled);
						if (!settingsRef.current.reducedMotion) particlesRef.current?.burstConfetti();
					}, delay);
					return;
				}
				let secs = 0;
				if (cfg.showTimer) {
					attemptTimerRef.current = pauseAttemptTimer(attemptTimerRef.current, Date.now());
					secs = getAttemptElapsedSeconds(attemptTimerRef.current, Date.now());
					setElapsedSeconds(secs);
				}
				finalizeAttemptOutcome("won");
				const validatedDifficulty = snapshot.difficultyTier ?? meta.difficulty;
				const puzzleIdentity = buildPuzzleIdentity({
					mode: meta.mode,
					campaignLevel: meta.campaignLevel,
					dailyDateKey: meta.dailyDateKey,
					shapeId: meta.shapeId,
					validatedDifficulty,
					rows: snapshot.rows,
					cols: snapshot.cols,
					seed: meta.seed
				});
				const completionEvent = {
					attemptId: attemptIdRef.current ?? `win-${Date.now()}`,
					mode: meta.mode,
					puzzleIdentity,
					campaignLevel: meta.campaignLevel,
					dailyDateKey: meta.dailyDateKey,
					shapeId: meta.shapeId,
					shapeName: meta.shapeName,
					rows: snapshot.rows,
					cols: snapshot.cols,
					totalSnakes: snapshot.totalSnakes,
					requestedDifficulty: meta.requestedDifficulty,
					validatedDifficulty,
					elapsedSec: secs,
					heartsLost: heartsLostInAttemptRef.current,
					hintsUsed: hintsUsedInAttemptRef.current,
					bestCombo: bestComboAttempt,
					completedAt: (/* @__PURE__ */ new Date()).toISOString()
				};
				if (meta.mode === "campaign" && meta.campaignLevel !== null) {
					const prevProg = progressionRef.current;
					const prevStat = prevProg.levelStats[meta.campaignLevel];
					const beatTime = prevStat?.bestTimeSec != null && secs < prevStat.bestTimeSec;
					const beatCombo = bestComboAttempt > startBestComboRef.current && bestComboAttempt > 1;
					setIsNewBestRecord(beatCombo || beatTime);
					const nextProg = completeCampaignLevel(prevProg, meta.campaignLevel, secs, bestComboAttempt, heartsRef.current);
					const newlyUnlocked = detectSectionUnlock(prevProg, nextProg);
					const prevTotal = prevProg.completedLevels.length;
					const nextTotal = nextProg.completedLevels.length;
					const crossedMilestone = [
						20,
						40,
						60,
						80,
						100
					].find((m) => prevTotal < m && nextTotal >= m) ?? null;
					setCampaignMilestone(crossedMilestone);
					saveProgression(nextProg);
					progressionRef.current = nextProg;
					setProgression(nextProg);
					if (newlyUnlocked !== null) {
						setUnlockedSection(newlyUnlocked);
						setSelectedSection(newlyUnlocked);
					} else setUnlockedSection(null);
					handleCompletionPipeline({
						event: completionEvent,
						nextProg,
						nextModes: modeStatsRef.current,
						nextDaily: dailyStateRef.current,
						extraNewBest: beatCombo || beatTime
					});
					const delay = currentSettings.reducedMotion ? 120 : 300;
					victoryTimerRef.current = window.setTimeout(() => {
						if (sessionTokenRef.current !== token) return;
						phaseRef.current = "victory";
						setPhase("victory");
						if (meta.campaignLevel >= 100) soundEngine.playCampaignComplete();
						else if (newlyUnlocked !== null) soundEngine.playSectionUnlock();
						else soundEngine.playLevelComplete();
						triggerHapticPreset("victory", settingsRef.current.hapticsEnabled);
						if (!settingsRef.current.reducedMotion) particlesRef.current?.burstConfetti();
					}, delay);
				} else if (meta.mode === "zen") {
					const nextModes = recordZenCompletion(modeStatsRef.current, snapshot.totalSnakes);
					modeStatsRef.current = nextModes;
					saveModeStats(nextModes);
					setModeStats(nextModes);
					handleCompletionPipeline({
						event: completionEvent,
						nextProg: progressionRef.current,
						nextModes,
						nextDaily: dailyStateRef.current
					});
					const delay = currentSettings.reducedMotion ? 120 : 280;
					victoryTimerRef.current = window.setTimeout(() => {
						if (sessionTokenRef.current !== token) return;
						phaseRef.current = "victory";
						setPhase("victory");
						soundEngine.playLevelComplete();
						triggerHapticPreset("victory", settingsRef.current.hapticsEnabled);
						if (!settingsRef.current.reducedMotion) particlesRef.current?.burstConfetti();
					}, delay);
				} else if (meta.mode === "daily" && meta.dailyDateKey) {
					const res = recordDailyCompletion(dailyStateRef.current, {
						dateKey: meta.dailyDateKey,
						generatorVersion: meta.dailyGeneratorVersion ?? 1,
						shapeId: meta.shapeId,
						difficulty: validatedDifficulty,
						elapsedSec: secs,
						bestCombo: bestComboAttempt,
						remainingHearts: heartsRef.current
					});
					dailyStateRef.current = res.nextState;
					saveDailyState(res.nextState);
					setDailyState(res.nextState);
					setIsNewBestRecord(res.isNewPersonalBest);
					handleCompletionPipeline({
						event: completionEvent,
						nextProg: progressionRef.current,
						nextModes: modeStatsRef.current,
						nextDaily: res.nextState,
						extraNewBest: res.isNewPersonalBest
					});
					const delay = currentSettings.reducedMotion ? 120 : 300;
					victoryTimerRef.current = window.setTimeout(() => {
						if (sessionTokenRef.current !== token) return;
						phaseRef.current = "victory";
						setPhase("victory");
						soundEngine.playLevelComplete();
						triggerHapticPreset("victory", settingsRef.current.hapticsEnabled);
						if (!settingsRef.current.reducedMotion) particlesRef.current?.burstConfetti();
					}, delay);
				} else if (meta.mode === "freeplay") {
					const res = recordFreePlayCompletion(modeStatsRef.current, {
						shapeId: meta.shapeId,
						difficulty: validatedDifficulty,
						rows: snapshot.rows,
						cols: snapshot.cols,
						elapsedSec: secs
					});
					modeStatsRef.current = res.nextStats;
					saveModeStats(res.nextStats);
					setModeStats(res.nextStats);
					setIsNewBestRecord(res.isNewBestTime);
					handleCompletionPipeline({
						event: completionEvent,
						nextProg: progressionRef.current,
						nextModes: res.nextStats,
						nextDaily: dailyStateRef.current,
						extraNewBest: res.isNewBestTime
					});
					const delay = currentSettings.reducedMotion ? 120 : 300;
					victoryTimerRef.current = window.setTimeout(() => {
						if (sessionTokenRef.current !== token) return;
						phaseRef.current = "victory";
						setPhase("victory");
						soundEngine.playLevelComplete();
						triggerHapticPreset("victory", settingsRef.current.hapticsEnabled);
						if (!settingsRef.current.reducedMotion) particlesRef.current?.burstConfetti();
					}, delay);
				}
			}
		} else {
			if (boardRef.current?.isBlockedAnimating(snake.id)) return;
			const blockerInfo = findSnakeBlockerInfo(occ, snake);
			const blockerDist = blockerInfo?.distance ?? 1;
			const blockerId = blockerInfo?.blockerId ?? null;
			if (cfg.comboEnabled) {
				comboChainRef.current = resetComboChain(comboChainRef.current);
				setComboCallout(null);
			}
			boardRef.current?.animateBlockedBump(snake, blockerDist, blockerId);
			soundEngine.playBlockedThud();
			triggerHapticPreset("blocked", currentSettings.hapticsEnabled);
			if (cfg.heartAllowance === null) return;
			if (isTutorial && tutorialStepRef.current <= 4) return;
			const nextHearts = Math.max(isTutorial ? 1 : 0, heartsRef.current - 1);
			if (nextHearts === heartsRef.current) return;
			heartsLostInAttemptRef.current += 1;
			heartsRef.current = nextHearts;
			setHearts(nextHearts);
			setJustLostIndex(nextHearts);
			soundEngine.playHeartLoss();
			if (heartTimerRef.current !== null) window.clearTimeout(heartTimerRef.current);
			heartTimerRef.current = window.setTimeout(() => {
				if (sessionTokenRef.current !== token) return;
				setJustLostIndex(null);
			}, 420);
			if (nextHearts === 0) {
				attemptTimerRef.current = pauseAttemptTimer(attemptTimerRef.current, Date.now());
				finalizeAttemptOutcome("failed");
				const delay = currentSettings.reducedMotion ? 140 : 260;
				if (gameOverTimerRef.current !== null) window.clearTimeout(gameOverTimerRef.current);
				gameOverTimerRef.current = window.setTimeout(() => {
					if (sessionTokenRef.current !== token || heartsRef.current !== 0) return;
					phaseRef.current = "gameover";
					setPhase("gameover");
					soundEngine.playGameOver();
					triggerHapticPreset("gameOver", currentSettings.hapticsEnabled);
				}, delay);
			}
		}
	}, [
		advanceTutorialStep,
		finalizeAttemptOutcome,
		handleCompletionPipeline,
		showComboCallout,
		snapshot,
		updateSettings
	]);
	import_react.useEffect(() => {
		const onKeyDown = (e) => {
			if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
			const key = e.key.toLowerCase();
			if (key === "escape") {
				if (resetConfirmOpen) setResetConfirmOpen(false);
				else if (pendingConfirmRef.current !== null) setPendingConfirm(null);
				else if (settingsOpen) setSettingsOpen(false);
				else if (drawerOpen) setDrawerOpen(false);
				return;
			}
			if (resetConfirmOpen) return;
			if (key === "m") {
				handleToggleMute();
				return;
			}
			if (key === "l" && activeMode === "campaign" && !settingsOpen && pendingConfirmRef.current === null) {
				setDrawerOpen((o) => {
					if (!o) setSelectedSection(getSectionForLevel(progressionRef.current.currentCampaignLevel));
					return !o;
				});
				return;
			}
			if (drawerOpen || settingsOpen || pendingConfirmRef.current !== null || tutorialReadyOpen) return;
			if (activeScreen === "title") {
				if (e.key === "Enter" || e.key === " ") {
					e.preventDefault();
					startCampaignLevel(progressionRef.current.currentCampaignLevel);
				}
				return;
			}
			if (activeScreen === "gameplay" && phase === "playing") {
				if (key === "h") handleHint();
				else if (key === "r") requestConfirmOrRun({ type: "restart" }, restartCurrentPuzzle);
				else if (key === "f" || key === "0") boardRef.current?.fitView();
				else if (key === "+" || key === "=") boardRef.current?.zoomBy(1.1);
				else if (key === "-" || key === "_") boardRef.current?.zoomBy(1 / 1.1);
				return;
			}
			if (activeScreen === "gameplay" && phase === "victory" && (e.key === "Enter" || e.key === " ")) {
				e.preventDefault();
				if (activeMode === "zen") startZenPuzzle();
				else if (activeMode === "freeplay") {
					runtimeGenAbortRef.current?.abort();
					const ctrl = new AbortController();
					runtimeGenAbortRef.current = ctrl;
					startFreePlayPuzzle(freePlayConfigRef.current, ctrl.signal);
				} else if (activeMode === "daily") performOpenDailySetup();
				else if (selectedLevel < 100) startCampaignLevel(unlockedSection ? getSectionRange(unlockedSection).startLevel : selectedLevel % 20 === 0 ? progressionRef.current.currentCampaignLevel : selectedLevel + 1, { bypassTutorial: true });
				else openLevelSelector();
			} else if (activeScreen === "gameplay" && phase === "gameover" && (e.key === "Enter" || e.key === " ")) {
				e.preventDefault();
				restartCurrentPuzzle();
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [
		activeMode,
		activeScreen,
		drawerOpen,
		handleHint,
		handleToggleMute,
		openLevelSelector,
		performOpenDailySetup,
		phase,
		requestConfirmOrRun,
		resetConfirmOpen,
		restartCurrentPuzzle,
		selectedLevel,
		settingsOpen,
		startCampaignLevel,
		startFreePlayPuzzle,
		startZenPuzzle,
		tutorialReadyOpen,
		unlockedSection
	]);
	const showFitView = isTransformed && phase === "playing";
	const hintsExhausted = !tutorialActive && !modeConfig.unlimitedHints && hintState.remaining === 0;
	const fallbackNotice = sessionMeta?.fallbackNotice ?? null;
	const showUtilityStrip = phase === "playing" && (tutorialActive || showFitView || hintsExhausted || Boolean(hintFeedback) || Boolean(fallbackNotice));
	const allDailyDates = import_react.useMemo(() => collectAllDailyDates(records, dailyState), [records, dailyState]);
	const dailyStreakSummary = import_react.useMemo(() => computeDailyStreaks(allDailyDates, currentDailyDateKey), [allDailyDates, currentDailyDateKey]);
	const todayDailyCompleted = dailyStreakSummary.todayCompleted;
	const profileSummary = import_react.useMemo(() => derivePlayerProfileSummary({
		profile,
		progression,
		modeStats,
		dailyState,
		records,
		achievements,
		todayUtcKey: currentDailyDateKey
	}), [
		achievements,
		currentDailyDateKey,
		dailyState,
		modeStats,
		profile,
		progression,
		records
	]);
	const hudTitle = tutorialActive ? "Tutorial" : activeMode === "campaign" ? `L${selectedLevel}` : activeMode === "zen" ? "Zen Mode" : activeMode === "daily" ? "Daily Puzzle" : "Free Play";
	const hudSubtitle = tutorialActive ? "Interactive Guide" : activeMode === "daily" && sessionMeta?.dailyDateKey ? `${sessionMeta.dailyDateKey} · ${sessionMeta.shapeName}` : activeMode === "freeplay" && sessionMeta ? `${sessionMeta.shapeName} · ${sessionMeta.difficulty}` : snapshot?.name ?? "";
	const confirmCopy = (() => {
		if (!pendingConfirm) return null;
		if (pendingConfirm.type === "restart") return {
			title: "Restart this puzzle?",
			description: "Your current progress on this board will be reset.",
			confirmLabel: "Restart",
			testId: "restart-confirm-modal"
		};
		if (pendingConfirm.type === "new-zen" || pendingConfirm.type === "new-freeplay") return {
			title: "Generate new puzzle?",
			description: "Replace your current in-progress board with a fresh puzzle?",
			confirmLabel: "New Puzzle",
			testId: "new-puzzle-confirm-modal"
		};
		return {
			title: "Leave current puzzle?",
			description: "Your current board progress will not be saved.",
			confirmLabel: "Leave",
			testId: "leave-confirm-modal"
		};
	})();
	const executePendingConfirm = () => {
		const action = pendingConfirm;
		setPendingConfirm(null);
		if (!action) return;
		finalizeAttemptOutcome("abandoned");
		if (action.type === "restart") restartCurrentPuzzle();
		else if (action.type === "go-home") performGoHome();
		else if (action.type === "open-daily-setup") performOpenDailySetup();
		else if (action.type === "open-freeplay-setup") performOpenFreePlaySetup();
		else if (action.type === "new-zen") startZenPuzzle();
		else if (action.type === "new-freeplay") {
			runtimeGenAbortRef.current?.abort();
			const ctrl = new AbortController();
			runtimeGenAbortRef.current = ctrl;
			startFreePlayPuzzle(freePlayConfigRef.current, ctrl.signal);
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "relative flex h-dvh w-full flex-col overflow-hidden bg-white",
		"data-game-mode": activeMode,
		"data-tutorial-active": tutorialActive ? "1" : "0",
		children: [
			activeScreen === "title" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "af-screen-enter h-full w-full",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(TitleScreen, {
					progression,
					profileSummary,
					todayDailyCompleted,
					dailyCurrentStreak: dailyStreakSummary.currentStreak,
					hapticsEnabled: settings.hapticsEnabled,
					reducedMotion: settings.reducedMotion,
					backgroundPaused: settingsOpen || drawerOpen,
					onStartCampaign: (lv) => startCampaignLevel(lv),
					onOpenLevels: openLevelSelector,
					onStartZen: startZenPuzzle,
					onOpenDaily: performOpenDailySetup,
					onOpenFreePlay: performOpenFreePlaySetup,
					onOpenProfile: openProfileScreen,
					onOpenSettings: () => setSettingsOpen(true),
					onPreviewBurst: handlePreviewBurst
				})
			}, "title-screen"),
			activeScreen === "profile" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "af-screen-enter h-full w-full",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(import_react.Suspense, {
					fallback: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "h-dvh w-full bg-[#F7FAFF]",
						"aria-hidden": "true"
					}),
					children: /* @__PURE__ */ import_jsx_runtime.jsx(PlayerProfileScreen, {
						summary: profileSummary,
						hapticsEnabled: settings.hapticsEnabled,
						onBack: performGoHome,
						onUpdateDisplayName: updateProfileDisplayName,
						onUpdateAvatar: updateProfileAvatar,
						onOpenAchievements: openAchievementsScreen,
						onOpenStatistics: () => openStatisticsScreen("overview"),
						onOpenRecords: () => openStatisticsScreen("records"),
						onRequestResetAll: () => setResetConfirmOpen(true)
					})
				})
			}, "profile-screen"),
			activeScreen === "achievements" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "af-screen-enter h-full w-full",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(import_react.Suspense, {
					fallback: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "h-dvh w-full bg-[#F8FAFC]",
						"aria-hidden": "true"
					}),
					children: /* @__PURE__ */ import_jsx_runtime.jsx(AchievementsScreen, {
						achievements,
						progression,
						modeStats,
						dailyState,
						records,
						todayUtcKey: currentDailyDateKey,
						hapticsEnabled: settings.hapticsEnabled,
						onBack: openProfileScreen
					})
				})
			}, "achievements-screen"),
			activeScreen === "statistics" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "af-screen-enter h-full w-full",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(import_react.Suspense, {
					fallback: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "h-dvh w-full bg-[#F7FAFF]",
						"aria-hidden": "true"
					}),
					children: /* @__PURE__ */ import_jsx_runtime.jsx(StatisticsScreen, {
						activeTab: statisticsTab,
						onChangeTab: setStatisticsTab,
						progression,
						modeStats,
						dailyState,
						records,
						achievements,
						todayUtcKey: currentDailyDateKey,
						hapticsEnabled: settings.hapticsEnabled,
						onBack: openProfileScreen
					})
				})
			}, "statistics-screen"),
			activeScreen === "daily-setup" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "af-screen-enter h-full w-full",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(import_react.Suspense, {
					fallback: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "h-dvh w-full bg-[#FFFDF9]",
						"aria-hidden": "true"
					}),
					children: /* @__PURE__ */ import_jsx_runtime.jsx(DailyPuzzleScreen, {
						dateKey: currentDailyDateKey,
						dailyState,
						completedDates: allDailyDates,
						hapticsEnabled: settings.hapticsEnabled,
						onBack: performGoHome,
						onPlayDaily: (dk) => startDailyPuzzle(dk)
					})
				})
			}, "daily-setup-screen"),
			activeScreen === "freeplay-setup" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "af-screen-enter h-full w-full",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(import_react.Suspense, {
					fallback: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "h-dvh w-full bg-[#FAF9FF]",
						"aria-hidden": "true"
					}),
					children: /* @__PURE__ */ import_jsx_runtime.jsx(FreePlaySetupScreen, {
						initialConfig: freePlayConfig,
						hapticsEnabled: settings.hapticsEnabled,
						onBack: performGoHome,
						onStartGenerated: (cfg, sig) => startFreePlayPuzzle(cfg, sig)
					})
				})
			}, "freeplay-setup-screen"),
			activeScreen === "gameplay" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "af-screen-enter flex h-full w-full flex-col overflow-hidden bg-white",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
						className: "flex shrink-0 items-center justify-between gap-2 border-b border-[#EEF1F7] bg-white pb-2.5 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:px-5",
						style: {
							paddingTop: "max(0.6rem, env(safe-area-inset-top))",
							paddingLeft: "max(0.75rem, env(safe-area-inset-left))",
							paddingRight: "max(0.75rem, env(safe-area-inset-right))"
						},
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex min-w-0 items-center gap-1.5 sm:gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => {
										soundEngine.unlockFromGesture();
										soundEngine.playButtonPress();
										triggerHapticPreset("button", settings.hapticsEnabled);
										requestConfirmOrRun({ type: "go-home" }, performGoHome);
									},
									"aria-label": "Back to home",
									"data-testid": "home-button",
									className: "flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E5E9F2] bg-[#F7F9FC] text-[#4B5263] transition-colors hover:bg-[#ECEFF6] hover:text-[#141418]",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "h-4.5 w-4.5" })
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-0 leading-tight",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-baseline gap-1.5 whitespace-nowrap",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-sm font-black tracking-tight text-[#141418] sm:text-base",
											"data-testid": "hud-mode-title",
											children: hudTitle
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "text-[11px] font-bold text-[#5B6272] tabular-nums",
											"data-testid": "arrows-left",
											children: [snakes.length, " left"]
										})]
									}), hudSubtitle && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "truncate text-[10px] font-semibold text-[#7A8294] sm:text-[11px]",
										children: hudSubtitle
									})]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex justify-center px-0.5",
								children: modeConfig.heartAllowance !== null ? /* @__PURE__ */ import_jsx_runtime.jsx(HeartRow, {
									hearts,
									maxHearts: modeConfig.heartAllowance,
									justLostIndex,
									highlightTutorial: tutorialActive && tutorialStep === 3
								}) : /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-xs font-extrabold tracking-wide text-[#10B981]",
									"data-testid": "zen-relaxed-indicator",
									children: "Relaxed Flow"
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex items-center justify-end",
								children: /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => {
										soundEngine.unlockFromGesture();
										soundEngine.playButtonPress();
										triggerHapticPreset("button", settings.hapticsEnabled);
										setSettingsOpen(true);
									},
									"data-testid": "settings-button",
									"aria-label": "Open settings",
									className: "flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#E5E9F2] bg-[#F7F9FC] text-[#4B5263] transition-colors hover:bg-[#ECEFF6] hover:text-[#141418] sm:w-auto sm:gap-1.5 sm:px-3",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Settings, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "hidden text-xs font-bold sm:inline",
										children: "Settings"
									})]
								})
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("main", {
						className: "relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-white",
						"data-testid": "board-viewport",
						children: [snapshot && /* @__PURE__ */ import_jsx_runtime.jsx(SnakeBoard, {
							ref: boardRef,
							rows: snapshot.rows,
							cols: snapshot.cols,
							mask: snapshot.mask,
							snakes,
							hintSnakeId,
							tutorialHighlightId: tutorialActive ? tutorialHighlight.id : null,
							tutorialHighlightKind: tutorialActive ? tutorialHighlight.kind : null,
							interactive: phase === "playing",
							reducedMotion: settings.reducedMotion,
							boardKey: boardInstanceKey,
							onTapSnake: handleTapSnake,
							onTransformChange: setIsTransformed
						}), modeConfig.comboEnabled && comboCallout && phase === "playing" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							"data-testid": comboCallout.label ? "combo-milestone" : "combo-pop",
							className: `af-combo-milestone pointer-events-none absolute top-3 left-1/2 z-20 flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-black tracking-tight text-white shadow-[0_6px_18px_rgba(16,185,129,0.28)] sm:text-sm ${comboCallout.label ? "bg-[#2563EB]" : "bg-[#10B981]"}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "tabular-nums",
								children: [comboCallout.combo, "×"]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: comboCallout.label ?? "Combo" })]
						}, comboCallout.key)]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("footer", {
						className: "flex shrink-0 flex-col gap-2 border-t border-[#EEF1F7] bg-white pt-2.5 sm:px-5",
						style: {
							paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
							paddingLeft: "max(0.75rem, env(safe-area-inset-left))",
							paddingRight: "max(0.75rem, env(safe-area-inset-right))"
						},
						children: [showUtilityStrip && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mx-auto flex min-h-[34px] w-full max-w-md flex-col items-center justify-center gap-1.5",
							"data-testid": "utility-strip",
							children: [tutorialActive && /* @__PURE__ */ import_jsx_runtime.jsx(TutorialBanner, {
								step: tutorialStep,
								onAdvanceStep: handleTutorialNext,
								onSkip: handleTutorialSkip
							}), (showFitView || hintsExhausted || hintFeedback || fallbackNotice) && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-center justify-center gap-2",
								children: [
									fallbackNotice && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "rounded-xl border border-[#DDD6FE] bg-[#F5F3FF] px-3 py-1 text-[11px] font-bold text-[#5B21B6]",
										"data-testid": "fallback-notice",
										children: fallbackNotice
									}),
									(hintsExhausted || hintFeedback) && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "rounded-xl border border-[#E5E9F2] bg-[#F7F9FC] px-3 py-1 text-[11px] font-bold text-[#5B6272]",
										"data-testid": "no-hints-message",
										children: "No hints left."
									}),
									showFitView && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => {
											soundEngine.unlockFromGesture();
											soundEngine.playButtonPress();
											boardRef.current?.fitView();
										},
										"data-testid": "fit-view-button",
										className: "flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#D8E2F0] bg-[#EFF6FF] px-3 py-1.5 text-xs font-bold text-[#1D4ED8] transition-colors hover:bg-[#DBEAFE] active:scale-[0.98]",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Maximize2, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Fit View" })]
									})
								]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mx-auto flex w-full max-w-md items-center justify-center gap-2 sm:gap-3",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: handleHint,
									disabled: hintsExhausted,
									"data-testid": "hint-button",
									"aria-label": tutorialActive || modeConfig.unlimitedHints ? "Hint" : `Hint (${hintState.remaining} left)`,
									className: `flex min-h-[46px] flex-1 items-center justify-center gap-1.5 rounded-2xl border px-3 py-2.5 text-xs font-bold transition-all ${tutorialActive && tutorialStep === 4 ? "cursor-pointer border-[#10B981] bg-[#ECFDF5] text-[#065F46] ring-2 ring-[#10B981]/50 active:scale-[0.98]" : hintsExhausted ? "cursor-not-allowed border-[#E5E9F2] bg-[#F7F9FC] text-[#94A3B8] opacity-70" : "cursor-pointer border-[#E5E9F2] bg-[#F7F9FC] text-[#141418] hover:bg-[#EDF1F7] active:scale-[0.98]"}`,
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx(Lightbulb, { className: `h-4 w-4 shrink-0 ${hintsExhausted ? "text-[#94A3B8]" : "text-[#10B981]"}` }),
										/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Hint" }),
										!tutorialActive && !modeConfig.unlimitedHints && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: `rounded-md px-1.5 py-0.5 text-[10px] font-black tabular-nums ${hintsExhausted ? "bg-[#E2E8F0] text-[#64748B]" : "bg-[#D1FAE5] text-[#047857]"}`,
											"data-testid": "hint-count",
											children: hintState.remaining
										})
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => {
										soundEngine.unlockFromGesture();
										soundEngine.playButtonPress();
										triggerHapticPreset("button", settings.hapticsEnabled);
										requestConfirmOrRun({ type: "restart" }, restartCurrentPuzzle);
									},
									"data-testid": "restart-button",
									className: "flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] px-3.5 py-2.5 text-xs font-bold text-[#141418] transition-all hover:bg-[#EDF1F7] active:scale-[0.98]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "h-4 w-4 shrink-0 text-[#5B6272]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Restart" })]
								}),
								activeMode === "campaign" && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => {
										soundEngine.unlockFromGesture();
										soundEngine.playButtonPress();
										triggerHapticPreset("button", settings.hapticsEnabled);
										openLevelSelector();
									},
									"data-testid": "levels-button",
									className: "flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[#E5E9F2] bg-[#F7F9FC] px-3.5 py-2.5 text-xs font-bold text-[#141418] transition-all hover:bg-[#EDF1F7] active:scale-[0.98]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(LayoutGrid, { className: "h-4 w-4 shrink-0 text-[#5B6272]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Levels" })]
								}),
								activeMode === "zen" && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => {
										soundEngine.unlockFromGesture();
										soundEngine.playButtonPress();
										triggerHapticPreset("button", settings.hapticsEnabled);
										requestConfirmOrRun({ type: "new-zen" }, startZenPuzzle);
									},
									"data-testid": "zen-bottom-new-button",
									className: "flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-2xl border border-[#C6F0DF] bg-[#ECFDF5] px-2.5 py-2.5 text-xs font-bold text-[#065F46] transition-all hover:bg-[#D1FAE5] active:scale-[0.98]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "h-4 w-4 shrink-0 text-[#10B981]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "New Puzzle" })]
								}),
								activeMode === "daily" && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => {
										soundEngine.unlockFromGesture();
										soundEngine.playButtonPress();
										triggerHapticPreset("button", settings.hapticsEnabled);
										requestConfirmOrRun({ type: "open-daily-setup" }, performOpenDailySetup);
									},
									"data-testid": "daily-bottom-info-button",
									className: "flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-2xl border border-[#F5E0CC] bg-[#FFF7ED] px-2.5 py-2.5 text-xs font-bold text-[#9A3412] transition-colors hover:bg-[#FFEDD5] active:scale-[0.98]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Calendar, { className: "h-4 w-4 shrink-0 text-[#EA580C]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Daily Info" })]
								}),
								activeMode === "freeplay" && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									disabled: isGeneratingRuntime,
									onClick: () => {
										soundEngine.unlockFromGesture();
										soundEngine.playButtonPress();
										triggerHapticPreset("button", settings.hapticsEnabled);
										requestConfirmOrRun({ type: "new-freeplay" }, () => {
											runtimeGenAbortRef.current?.abort();
											const ctrl = new AbortController();
											runtimeGenAbortRef.current = ctrl;
											startFreePlayPuzzle(freePlayConfigRef.current, ctrl.signal);
										});
									},
									"data-testid": "freeplay-bottom-new-button",
									className: "flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-2xl border border-[#DDD6FE] bg-[#F5F3FF] px-2.5 py-2.5 text-xs font-bold text-[#5B21B6] transition-all hover:bg-[#EDE9FE] active:scale-[0.98] disabled:opacity-60",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "h-4 w-4 shrink-0 text-[#7C3AED]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "New Puzzle" })]
								})
							]
						})]
					})
				]
			}, "gameplay-screen"),
			drawerOpen && /* @__PURE__ */ import_jsx_runtime.jsx(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ import_jsx_runtime.jsx(LevelDrawer, {
					progression,
					activeLevel: activeScreen === "gameplay" && activeMode === "campaign" && phase === "playing" && !tutorialActive ? selectedLevel : null,
					selectedSection,
					onChangeSection: setSelectedSection,
					onSelectLevel: (chosen) => {
						if (activeScreenRef.current === "gameplay" && hasActiveMidProgress()) finalizeAttemptOutcome("abandoned");
						startCampaignLevel(chosen, { bypassTutorial: true });
					},
					onClose: () => setDrawerOpen(false)
				})
			}),
			settingsOpen && /* @__PURE__ */ import_jsx_runtime.jsx(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ import_jsx_runtime.jsx(SettingsModal, {
					settings,
					onUpdateSettings: updateSettings,
					onReplayTutorial: () => {
						setSettingsOpen(false);
						startTutorial();
					},
					onClose: () => setSettingsOpen(false)
				})
			}),
			resetConfirmOpen && /* @__PURE__ */ import_jsx_runtime.jsx(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ import_jsx_runtime.jsx(ResetDataConfirmModal, {
					onCancel: () => setResetConfirmOpen(false),
					onConfirm: handleConfirmResetAllData
				})
			}),
			confirmCopy && /* @__PURE__ */ import_jsx_runtime.jsx(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ import_jsx_runtime.jsx(RestartConfirmModal, {
					title: confirmCopy.title,
					description: confirmCopy.description,
					confirmLabel: confirmCopy.confirmLabel,
					testId: confirmCopy.testId,
					onCancel: () => setPendingConfirm(null),
					onConfirm: executePendingConfirm
				})
			}),
			tutorialReadyOpen && /* @__PURE__ */ import_jsx_runtime.jsx(TutorialReadyModal, { onStartGame: handleTutorialReadyStart }),
			activeScreen === "gameplay" && phase === "victory" && snapshot && sessionMeta?.mode === "campaign" && /* @__PURE__ */ import_jsx_runtime.jsx(import_react.Suspense, {
				fallback: null,
				children: snapshot.level >= 100 ? /* @__PURE__ */ import_jsx_runtime.jsx(CampaignCompleteModal, {
					completedTotal: progression.completedLevels.length,
					hearts,
					maxHearts: 3,
					elapsedSeconds,
					bestCombo: Math.max(1, levelBestCombo),
					unlockedAchievementNames: lastUnlockedAchievementNames,
					onReplay: restartCurrentPuzzle,
					onOpenLevels: openLevelSelector,
					onHome: performGoHome
				}) : /* @__PURE__ */ import_jsx_runtime.jsx(VictoryModal, {
					level: snapshot.level,
					hearts,
					maxHearts: 3,
					elapsedSeconds,
					bestCombo: Math.max(1, levelBestCombo),
					isNewBestCombo: isNewBestRecord,
					unlockedSection,
					campaignMilestone,
					unlockedAchievementNames: lastUnlockedAchievementNames,
					onNext: () => startCampaignLevel(unlockedSection ? getSectionRange(unlockedSection).startLevel : snapshot.level % 20 === 0 ? progressionRef.current.currentCampaignLevel : Math.min(100, snapshot.level + 1), { bypassTutorial: true }),
					onReplay: restartCurrentPuzzle,
					onOpenLevels: openLevelSelector
				})
			}),
			activeScreen === "gameplay" && phase === "victory" && snapshot && sessionMeta?.mode === "zen" && /* @__PURE__ */ import_jsx_runtime.jsx(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ import_jsx_runtime.jsx(ZenCompleteModal, {
					shapeName: sessionMeta.shapeName,
					puzzlesCompleted: modeStats.zen.puzzlesCompleted,
					unlockedAchievementNames: lastUnlockedAchievementNames,
					onNextPuzzle: startZenPuzzle,
					onReplay: restartCurrentPuzzle,
					onHome: performGoHome
				})
			}),
			activeScreen === "gameplay" && phase === "victory" && snapshot && sessionMeta?.mode === "daily" && /* @__PURE__ */ import_jsx_runtime.jsx(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ import_jsx_runtime.jsx(DailyCompleteModal, {
					dateKey: sessionMeta.dailyDateKey ?? currentDailyDateKey,
					shapeName: sessionMeta.shapeName,
					difficulty: sessionMeta.difficulty,
					hearts,
					maxHearts: 3,
					elapsedSeconds,
					bestCombo: Math.max(1, levelBestCombo),
					isNewPersonalBest: isNewBestRecord,
					unlockedAchievementNames: lastUnlockedAchievementNames,
					onReplay: restartCurrentPuzzle,
					onHome: performGoHome
				})
			}),
			activeScreen === "gameplay" && phase === "victory" && snapshot && sessionMeta?.mode === "freeplay" && /* @__PURE__ */ import_jsx_runtime.jsx(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ import_jsx_runtime.jsx(FreePlayCompleteModal, {
					shapeName: sessionMeta.shapeName,
					difficulty: sessionMeta.difficulty,
					requestedDifficulty: sessionMeta.requestedDifficulty,
					hearts,
					maxHearts: 3,
					elapsedSeconds,
					bestCombo: Math.max(1, levelBestCombo),
					isNewPersonalBest: isNewBestRecord,
					unlockedAchievementNames: lastUnlockedAchievementNames,
					onNewPuzzle: () => {
						runtimeGenAbortRef.current?.abort();
						const ctrl = new AbortController();
						runtimeGenAbortRef.current = ctrl;
						startFreePlayPuzzle(freePlayConfigRef.current, ctrl.signal);
					},
					onReplay: restartCurrentPuzzle,
					onChangeSettings: performOpenFreePlaySetup,
					onHome: performGoHome
				})
			}),
			activeScreen === "gameplay" && phase === "gameover" && snapshot && sessionMeta && /* @__PURE__ */ import_jsx_runtime.jsx(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ import_jsx_runtime.jsx(GameOverModal, {
					subtitle: sessionMeta.mode === "campaign" ? `Level ${snapshot.level} · ${snapshot.name}` : sessionMeta.mode === "daily" ? `${sessionMeta.dailyDateKey ?? ""} · ${sessionMeta.shapeName}` : `${sessionMeta.shapeName} · ${sessionMeta.difficulty}`,
					remaining: snakes.length,
					secondaryLabel: sessionMeta.mode === "campaign" ? "Select Level" : sessionMeta.mode === "daily" ? "Daily Puzzle" : "Change Settings",
					onRetry: restartCurrentPuzzle,
					onSecondary: () => {
						if (sessionMeta.mode === "campaign") openLevelSelector();
						else if (sessionMeta.mode === "daily") performOpenDailySetup();
						else performOpenFreePlaySetup();
					}
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(AchievementToast, {
				achievement: achievementToastQueue[0] ?? null,
				remainingQueueCount: Math.max(0, achievementToastQueue.length - 1),
				reducedMotion: settings.reducedMotion,
				onDismiss: () => setAchievementToastQueue((prev) => prev.slice(1))
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(ParticleLayer, { ref: particlesRef })
		]
	});
}
// src/main.tsx
import_client.createRoot(document.getElementById("root")).render(/* @__PURE__ */ import_jsx_runtime.jsx(App, {}));
export { Award as A, LayoutGrid as C, ChevronLeft as D, ChevronRight as E, Check as O, Leaf as S, Crown as T, Trophy as _, triggerHapticPreset as a, RotateCcw as b, ACHIEVEMENT_CATEGORIES as c, computeCompletionRate as d, countUniquePuzzlesCompletedAllModes as f, X as g, PlayerAvatarGlyph as h, soundEngine as i, ArrowRight as j, Calendar as k, collectAllDailyDates as l, AchievementGlyph as m, NotificationType as n, PLAYER_AVATARS as o, HeartRow as p, WebPlugin as r, sanitizeDisplayName as s, ImpactStyle as t, getAchievementDisplayList as u, Sparkles as v, Flame as w, Play as x, Shuffle as y };
