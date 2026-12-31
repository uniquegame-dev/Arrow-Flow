import { a as getCampaignMask, f as ORTHO_DIRS, i as getCampaignLevelSpec, p as VIVID_PALETTE, t as countMaskCells } from "./shapes-eGlvJrOP.js";
// src/game/difficulty.ts
/**
* Normalizes difficulty score thresholds (0..100).
*   Easy   : < 30
*   Medium : 30 .. 43.9
*   Hard   : 44 .. 56.9
*   Expert : 57 .. 69.9
*   Master : >= 70
*/
function classifyDifficulty(score) {
	if (score < 30) return "Easy";
	if (score < 44) return "Medium";
	if (score < 57) return "Hard";
	if (score < 70) return "Expert";
	return "Master";
}
function clamp01(value) {
	if (!Number.isFinite(value)) return 0;
	return Math.max(0, Math.min(1, value));
}
function countSnakeTurns(snake) {
	let turns = 0;
	for (let i = 2; i < snake.cells.length; i++) {
		const dr1 = snake.cells[i - 1].r - snake.cells[i - 2].r;
		const dc1 = snake.cells[i - 1].c - snake.cells[i - 2].c;
		const dr2 = snake.cells[i].r - snake.cells[i - 1].r;
		const dc2 = snake.cells[i].c - snake.cells[i - 1].c;
		if (dr1 !== dr2 || dc1 !== dc2) turns++;
	}
	return turns;
}
function isFlatRayClear(occ, rows, cols, snake) {
	const head = snake.cells[snake.cells.length - 1];
	let r = head.r + snake.dr;
	let c = head.c + snake.dc;
	while (r >= 0 && r < rows && c >= 0 && c < cols) {
		const val = occ[r * cols + c];
		if (val !== 0 && val !== snake.id) return false;
		r += snake.dr;
		c += snake.dc;
	}
	return true;
}
function makeFlatOcc(rows, cols, snakes) {
	const occ = new Int32Array(rows * cols);
	for (let i = 0; i < snakes.length; i++) {
		const s = snakes[i];
		const cells = s.cells;
		for (let j = 0; j < cells.length; j++) {
			const c = cells[j];
			if (c.r >= 0 && c.r < rows && c.c >= 0 && c.c < cols) occ[c.r * cols + c.c] = s.id;
		}
	}
	return occ;
}
function makeOcc(rows, cols, snakes) {
	const occ = Array.from({ length: rows }, () => Array.from({ length: cols }, () => 0));
	for (const s of snakes) for (const c of s.cells) if (c.r >= 0 && c.r < rows && c.c >= 0 && c.c < cols) occ[c.r][c.c] = s.id;
	return occ;
}
/**
* Evaluates all 12 Phase 03 difficulty metrics using wave-peel forward solving
* so dependency depth and branching factor reflect true structural complexity.
*/
function evaluateMazeDifficulty(rows, cols, mask, snakes, options) {
	let activeCells = 0;
	for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (mask[r]?.[c]) activeCells++;
	const snakeCount = snakes.length;
	if (snakeCount === 0) return {
		activeCells,
		filledCells: 0,
		snakeCount: 0,
		avgSnakeLength: 0,
		maxSnakeLength: 0,
		directionChanges: 0,
		avgDirectionChanges: 0,
		fillDensity: 0,
		initiallyClearable: 0,
		initiallyClearableRatio: 0,
		dependencyDepth: 0,
		avgBranchingFactor: 0,
		blockedExitCount: 0,
		visualComplexity: 0,
		estimatedMistakeChoices: 0,
		difficultyScore: 0,
		difficultyTier: "Easy",
		solvable: false
	};
	let filledCells = 0;
	let maxSnakeLength = 0;
	let directionChanges = 0;
	for (let i = 0; i < snakeCount; i++) {
		const s = snakes[i];
		filledCells += s.cells.length;
		if (s.cells.length > maxSnakeLength) maxSnakeLength = s.cells.length;
		directionChanges += countSnakeTurns(s);
	}
	const avgSnakeLength = filledCells / snakeCount;
	const avgDirectionChanges = directionChanges / snakeCount;
	const fillDensity = activeCells > 0 ? filledCells / activeCells : 0;
	const occ = makeFlatOcc(rows, cols, snakes);
	const remaining = snakes.slice();
	let remainingCount = snakeCount;
	let wave = 0;
	let initiallyClearable = 0;
	let branchingSum = 0;
	let mistakeProxySum = 0;
	for (let i = 0; i < snakeCount; i++) {
		const s = snakes[i];
		const head = s.cells[s.cells.length - 1];
		let dist = 1;
		let r = head.r + s.dr;
		let c = head.c + s.dc;
		let blocked = false;
		while (r >= 0 && r < rows && c >= 0 && c < cols) {
			const val = occ[r * cols + c];
			if (val !== 0 && val !== s.id) {
				blocked = true;
				break;
			}
			r += s.dr;
			c += s.dc;
			dist++;
		}
		if (blocked) mistakeProxySum += dist >= 2 ? 1 : .65;
	}
	const clearNow = [];
	while (remainingCount > 0) {
		clearNow.length = 0;
		for (let i = 0; i < remainingCount; i++) {
			const s = remaining[i];
			if (isFlatRayClear(occ, rows, cols, s)) clearNow.push(s);
		}
		if (clearNow.length === 0) break;
		if (wave === 0) initiallyClearable = clearNow.length;
		branchingSum += clearNow.length;
		wave++;
		for (let i = 0; i < clearNow.length; i++) {
			const cells = clearNow[i].cells;
			for (let j = 0; j < cells.length; j++) {
				const c = cells[j];
				occ[c.r * cols + c.c] = 0;
			}
		}
		let write = 0;
		for (let i = 0; i < remainingCount; i++) {
			const s = remaining[i];
			const head = s.cells[s.cells.length - 1];
			if (occ[head.r * cols + head.c] !== 0) remaining[write++] = s;
		}
		remainingCount = write;
	}
	const solvable = remainingCount === 0;
	const initiallyClearableRatio = initiallyClearable / snakeCount;
	const blockedExitCount = snakeCount - initiallyClearable;
	const avgBranchingFactor = wave > 0 ? branchingSum / wave : 0;
	const dependencyDepth = wave;
	const scaleMode = options?.scaleMode ?? "standard";
	const gridArea = rows * cols;
	const visualComplexity = scaleMode === "freeplay_expanded" ? clamp01(.35 * clamp01((snakeCount - 6) / 68) + .35 * clamp01((avgDirectionChanges - .5) / 5.2) + .3 * clamp01((gridArea - 80) / 760)) : clamp01(.35 * clamp01((snakeCount - 4) / 38) + .35 * clamp01((avgDirectionChanges - .5) / 5.5) + .3 * clamp01((activeCells - 25) / 280));
	/**
	* Weighted normalized difficulty formula (0..100):
	* - Opening tightness (1 - clearRatio) : 22 pts
	* - Dependency chain depth             : 21 pts
	* - Board scale & snake volume         : 18 pts
	* - Turn & length winding complexity   : 19 pts
	* - Fill density pressure              : 8 pts
	* - Visual & mistake complexity        : 12 pts
	*/
	const openingScore = clamp01((.52 - initiallyClearableRatio) / .42);
	const depthScore = scaleMode === "freeplay_expanded" ? clamp01((dependencyDepth - 2.6) / 10.5) : clamp01((dependencyDepth - 2.5) / 8.5);
	const sizeScore = scaleMode === "freeplay_expanded" ? clamp01(.42 * clamp01((snakeCount - 6) / 62) + .58 * clamp01((gridArea - 95) / 720)) : clamp01(.55 * clamp01((snakeCount - 6) / 22) + .45 * clamp01((activeCells - 36) / 220));
	const windingScore = scaleMode === "freeplay_expanded" ? clamp01(.5 * clamp01((avgSnakeLength - 3.1) / 5.6) + .5 * clamp01((avgDirectionChanges - .85) / 4.4)) : clamp01(.5 * clamp01((avgSnakeLength - 3.2) / 5.5) + .5 * clamp01((avgDirectionChanges - .9) / 4.2));
	const densityScore = scaleMode === "freeplay_expanded" ? clamp01((fillDensity - .58) / .34) : clamp01((fillDensity - .68) / .28);
	const mistakeScore = scaleMode === "freeplay_expanded" ? clamp01(mistakeProxySum / 44) : clamp01(mistakeProxySum / 24);
	const rawScore = 100 * (.22 * openingScore + .21 * depthScore + .18 * sizeScore + .19 * windingScore + .08 * densityScore + .12 * (.6 * visualComplexity + .4 * mistakeScore));
	const difficultyScore = Math.round(rawScore * 10) / 10;
	return {
		activeCells,
		filledCells,
		snakeCount,
		avgSnakeLength: Math.round(avgSnakeLength * 100) / 100,
		maxSnakeLength,
		directionChanges,
		avgDirectionChanges: Math.round(avgDirectionChanges * 100) / 100,
		fillDensity: Math.round(fillDensity * 1e3) / 1e3,
		initiallyClearable,
		initiallyClearableRatio: Math.round(initiallyClearableRatio * 1e3) / 1e3,
		dependencyDepth,
		avgBranchingFactor: Math.round(avgBranchingFactor * 100) / 100,
		blockedExitCount,
		visualComplexity: Math.round(visualComplexity * 1e3) / 1e3,
		estimatedMistakeChoices: Math.round(mistakeProxySum * 10) / 10,
		difficultyScore,
		difficultyTier: classifyDifficulty(difficultyScore),
		solvable
	};
}
/**
* Full structural integrity & solvability check for campaign validation and tests.
*/
function validateMazeIntegrity(rows, cols, mask, snakes, options) {
	const errors = [];
	const seen = /* @__PURE__ */ new Set();
	const metrics = evaluateMazeDifficulty(rows, cols, mask, snakes, options);
	if (rows < 4 || cols < 4) errors.push(`Grid too small: ${rows}x${cols}`);
	if (snakes.length === 0) errors.push("Zero snakes generated");
	if (metrics.activeCells < 16) errors.push(`Too few active cells: ${metrics.activeCells}`);
	const snakeIds = /* @__PURE__ */ new Set();
	for (const s of snakes) {
		if (snakeIds.has(s.id)) errors.push(`Duplicate snake id ${s.id}`);
		snakeIds.add(s.id);
		if (s.cells.length < 2) {
			errors.push(`Snake ${s.id} shorter than 2 cells`);
			continue;
		}
		const ownSet = /* @__PURE__ */ new Set();
		for (let i = 0; i < s.cells.length; i++) {
			const cell = s.cells[i];
			if (cell.r < 0 || cell.r >= rows || cell.c < 0 || cell.c >= cols) {
				errors.push(`Snake ${s.id} cell out of bounds (${cell.r},${cell.c})`);
				continue;
			}
			if (!mask[cell.r]?.[cell.c]) errors.push(`Snake ${s.id} cell outside silhouette mask (${cell.r},${cell.c})`);
			const key = `${cell.r},${cell.c}`;
			if (seen.has(key)) errors.push(`Overlapping cell at (${key}) on snake ${s.id}`);
			seen.add(key);
			ownSet.add(key);
			if (i > 0) {
				const prev = s.cells[i - 1];
				if (Math.abs(cell.r - prev.r) + Math.abs(cell.c - prev.c) !== 1) errors.push(`Snake ${s.id} non-orthogonal step from (${prev.r},${prev.c}) to (${cell.r},${cell.c})`);
			}
		}
		const neck = s.cells[s.cells.length - 2];
		const head = s.cells[s.cells.length - 1];
		if (head.r - neck.r !== s.dr || head.c - neck.c !== s.dc) errors.push(`Snake ${s.id} exit direction mismatch`);
		if (Math.abs(s.dr) + Math.abs(s.dc) !== 1) errors.push(`Snake ${s.id} non-unit exit vector (${s.dr},${s.dc})`);
		let r = head.r + s.dr;
		let c = head.c + s.dc;
		while (r >= 0 && r < rows && c >= 0 && c < cols) {
			if (ownSet.has(`${r},${c}`)) {
				errors.push(`Snake ${s.id} self-blocks its forward exit ray`);
				break;
			}
			r += s.dr;
			c += s.dc;
		}
		if (!Number.isInteger(s.colorIndex) || s.colorIndex < 0 || s.colorIndex > 7) errors.push(`Snake ${s.id} invalid colorIndex ${s.colorIndex}`);
	}
	if (metrics.initiallyClearable < 1) errors.push("No legal opening move available");
	if (!metrics.solvable) errors.push("Forward-peel solver found a deadlock");
	const occ = makeOcc(rows, cols, snakes);
	const byId = new Map(snakes.map((s) => [s.id, s]));
	let colorCollisions = 0;
	for (const s of snakes) for (const c of s.cells) for (const d of ORTHO_DIRS) {
		const nr = c.r + d.dr;
		const nc = c.c + d.dc;
		if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
		const oid = occ[nr][nc];
		if (oid > s.id) {
			const other = byId.get(oid);
			if (other && other.colorIndex === s.colorIndex) colorCollisions++;
		}
	}
	return {
		valid: errors.length === 0,
		errors,
		colorCollisions,
		metrics
	};
}
// src/game/snakeGenerator.ts
function createRng(seed) {
	let a = seed >>> 0;
	return () => {
		a |= 0;
		a = a + 0x6d2b79f5 | 0;
		let t = Math.imul(a ^ a >>> 15, 1 | a);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
function createOccupancyGrid(rows, cols) {
	return Array.from({ length: rows }, () => Array.from({ length: cols }, () => 0));
}
function buildOccupancyFromSnakes(rows, cols, snakes) {
	const occ = createOccupancyGrid(rows, cols);
	for (const snake of snakes) for (const cell of snake.cells) occ[cell.r][cell.c] = snake.id;
	return occ;
}
function isSnakePathClear(occ, snake) {
	const rows = occ.length;
	const cols = occ[0].length;
	const head = snake.cells[snake.cells.length - 1];
	let r = head.r + snake.dr;
	let c = head.c + snake.dc;
	while (r >= 0 && r < rows && c >= 0 && c < cols) {
		if (occ[r][c] !== 0 && occ[r][c] !== snake.id) return false;
		r += snake.dr;
		c += snake.dc;
	}
	return true;
}
function getClearableSnakes(occ, snakes) {
	return snakes.filter((s) => isSnakePathClear(occ, s));
}
function findSnakeBlockerInfo(occ, snake) {
	const rows = occ.length;
	const cols = occ[0].length;
	const head = snake.cells[snake.cells.length - 1];
	let r = head.r + snake.dr;
	let c = head.c + snake.dc;
	let dist = 1;
	while (r >= 0 && r < rows && c >= 0 && c < cols) {
		const blockerId = occ[r][c];
		if (blockerId !== 0 && blockerId !== snake.id) return {
			distance: dist,
			blockerId
		};
		r += snake.dr;
		c += snake.dc;
		dist++;
	}
	return null;
}
function verifyMazeSolvable(rows, cols, snakes) {
	const count = snakes.length;
	if (count === 0) return false;
	const occ = new Int32Array(rows * cols);
	for (let i = 0; i < count; i++) {
		const s = snakes[i];
		const cells = s.cells;
		for (let j = 0; j < cells.length; j++) {
			const c = cells[j];
			occ[c.r * cols + c.c] = s.id;
		}
	}
	const remaining = snakes.slice();
	let remainingCount = count;
	let progress = true;
	while (remainingCount > 0 && progress) {
		progress = false;
		let i = 0;
		while (i < remainingCount) {
			const snake = remaining[i];
			const cells = snake.cells;
			const head = cells[cells.length - 1];
			let r = head.r + snake.dr;
			let c = head.c + snake.dc;
			let clear = true;
			while (r >= 0 && r < rows && c >= 0 && c < cols) {
				const val = occ[r * cols + c];
				if (val !== 0 && val !== snake.id) {
					clear = false;
					break;
				}
				r += snake.dr;
				c += snake.dc;
			}
			if (clear) {
				for (let j = 0; j < cells.length; j++) {
					const cell = cells[j];
					occ[cell.r * cols + cell.c] = 0;
				}
				remainingCount--;
				remaining[i] = remaining[remainingCount];
				progress = true;
			} else i++;
		}
	}
	return remainingCount === 0;
}
function recordSnakeExitRay(rayHits, rows, cols, hr, hc, dr, dc) {
	let r = hr + dr;
	let c = hc + dc;
	while (r >= 0 && r < rows && c >= 0 && c < cols) {
		rayHits[r * cols + c]++;
		r += dr;
		c += dc;
	}
}
function assignVividColors(rows, cols, snakes) {
	if (snakes.length === 0) return snakes;
	const occ = buildOccupancyFromSnakes(rows, cols, snakes);
	const idToIdx = /* @__PURE__ */ new Map();
	snakes.forEach((s, i) => idToIdx.set(s.id, i));
	const adj = snakes.map(() => /* @__PURE__ */ new Set());
	for (let i = 0; i < snakes.length; i++) for (const cell of snakes[i].cells) for (const d of ORTHO_DIRS) {
		const nr = cell.r + d.dr;
		const nc = cell.c + d.dc;
		if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
		const otherId = occ[nr][nc];
		if (otherId !== 0 && otherId !== snakes[i].id) {
			const j = idToIdx.get(otherId);
			if (j !== void 0) {
				adj[i].add(j);
				adj[j].add(i);
			}
		}
	}
	const order = snakes.map((_, i) => i).sort((a, b) => adj[b].size - adj[a].size);
	const colors = new Array(snakes.length).fill(-1);
	const colorUsage = new Array(VIVID_PALETTE.length).fill(0);
	for (const idx of order) {
		const blocked = /* @__PURE__ */ new Set();
		for (const nb of adj[idx]) if (colors[nb] !== -1) blocked.add(colors[nb]);
		let bestColor = 0;
		let bestScore = 1e400;
		for (let c = 0; c < VIVID_PALETTE.length; c++) {
			const score = (blocked.has(c) ? 1e3 : 0) + colorUsage[c];
			if (score < bestScore) {
				bestScore = score;
				bestColor = c;
			}
		}
		colors[idx] = bestColor;
		colorUsage[bestColor]++;
	}
	return snakes.map((s, i) => ({
		...s,
		colorIndex: colors[i]
	}));
}
function runSingleGenerationAttempt(mask, rows, cols, activeCells, minTailExtra, maxTailExtra, rng, tuning = {}) {
	const chainScale = tuning.chainWeightScale ?? 1;
	const turnScale = tuning.turnBonusScale ?? 1;
	const blockerExp = tuning.blockerExponent ?? 1;
	const rayCrossScale = tuning.rayCrossScale ?? 1;
	const inwardRayWeight = tuning.inwardRayWeight ?? 0;
	const totalCells = rows * cols;
	const occFlat = new Int32Array(totalCells);
	const maskFlat = new Uint8Array(totalCells);
	const rayHits = new Uint16Array(totalCells);
	const selfStamp = new Int32Array(totalCells);
	const rayStamp = new Int32Array(totalCells);
	const activeIndices = new Int32Array(Math.max(1, activeCells));
	const snakes = [];
	let filled = 0;
	let nextId = 1;
	let stampId = 0;
	let activeCount = 0;
	let sumR = 0;
	let sumC = 0;
	for (let r = 0; r < rows; r++) {
		const rowMask = mask[r];
		const rowBase = r * cols;
		for (let c = 0; c < cols; c++) if (rowMask[c]) {
			const idx = rowBase + c;
			maskFlat[idx] = 1;
			if (activeCount < activeIndices.length) activeIndices[activeCount] = idx;
			activeCount++;
			sumR += r;
			sumC += c;
		}
	}
	const centerR = sumR / Math.max(1, activeCells);
	const centerC = sumC / Math.max(1, activeCells);
	const maxDist = Math.max(1, Math.hypot(rows / 2, cols / 2));
	const maxCandidates = Math.max(16, activeCount * 4);
	const candHr = new Int16Array(maxCandidates);
	const candHc = new Int16Array(maxCandidates);
	const candDr = new Int8Array(maxCandidates);
	const candDc = new Int8Array(maxCandidates);
	const candWeight = new Float64Array(maxCandidates);
	const lowRayFactor = blockerExp > 1.05 ? Math.pow(.42, blockerExp - .9) : 1;
	for (let iter = 0; iter < activeCells; iter++) {
		const fillRatio = filled / Math.max(1, activeCells);
		const applyCenterBias = fillRatio < .45;
		const applyLowRayPenalty = blockerExp > 1.05 && fillRatio > .25;
		let candCount = 0;
		let totalWeight = 0;
		for (let ai = 0; ai < activeCount; ai++) {
			const idx = activeIndices[ai];
			if (occFlat[idx] !== 0) continue;
			const r = idx / cols | 0;
			const c = idx - r * cols;
			const distRatio = Math.hypot(r - centerR, c - centerC) / maxDist;
			const centerBias = applyCenterBias ? .25 + (1 - distRatio) * 3.4 : 1;
			for (let di = 0; di < 4; di++) {
				const d = ORTHO_DIRS[di];
				const dr = d.dr;
				const dc = d.dc;
				const neckR = r - dr;
				const neckC = c - dc;
				if (neckR < 0 || neckR >= rows || neckC < 0 || neckC >= cols) continue;
				const neckIdx = neckR * cols + neckC;
				if (maskFlat[neckIdx] === 0 || occFlat[neckIdx] !== 0) continue;
				let rrCheck = r + dr;
				let rcCheck = c + dc;
				let rayClear = true;
				let rayMaskLen = 0;
				while (rrCheck >= 0 && rrCheck < rows && rcCheck >= 0 && rcCheck < cols) {
					const rIdx = rrCheck * cols + rcCheck;
					if (occFlat[rIdx] !== 0) {
						rayClear = false;
						break;
					}
					if (inwardRayWeight > 0 && maskFlat[rIdx] !== 0) rayMaskLen++;
					rrCheck += dr;
					rcCheck += dc;
				}
				if (!rayClear) continue;
				const headRayHit = rayHits[idx];
				const neckRayHit = rayHits[neckIdx];
				const rawChain = 1 + (headRayHit * 4.2 + neckRayHit * 3.8) * 3.2 * chainScale;
				let chainWeight = blockerExp !== 1 ? Math.pow(rawChain, blockerExp) : rawChain;
				if (applyLowRayPenalty && headRayHit === 0 && neckRayHit === 0) chainWeight *= lowRayFactor;
				const inwardBonus = inwardRayWeight > 0 ? 1 + rayMaskLen * inwardRayWeight : 1;
				const jitter = .72 + rng() * .56;
				const weight = centerBias * chainWeight * inwardBonus * jitter;
				candHr[candCount] = r;
				candHc[candCount] = c;
				candDr[candCount] = dr;
				candDc[candCount] = dc;
				candWeight[candCount] = weight;
				candCount++;
				totalWeight += weight;
			}
		}
		if (candCount === 0) break;
		let pick = rng() * totalWeight;
		let chosenIdx = candCount - 1;
		for (let ci = 0; ci < candCount; ci++) {
			pick -= candWeight[ci];
			if (pick <= 0) {
				chosenIdx = ci;
				break;
			}
		}
		const hr = candHr[chosenIdx];
		const hc = candHc[chosenIdx];
		const dr = candDr[chosenIdx];
		const dc = candDc[chosenIdx];
		const neckR = hr - dr;
		const neckC = hc - dc;
		stampId++;
		const headToTail = [{
			r: hr,
			c: hc
		}, {
			r: neckR,
			c: neckC
		}];
		selfStamp[hr * cols + hc] = stampId;
		selfStamp[neckR * cols + neckC] = stampId;
		let rr = hr + dr;
		let rc = hc + dc;
		while (rr >= 0 && rr < rows && rc >= 0 && rc < cols) {
			rayStamp[rr * cols + rc] = stampId;
			rr += dr;
			rc += dc;
		}
		const targetExtra = minTailExtra + Math.floor(rng() * (Math.max(minTailExtra, maxTailExtra) - minTailExtra + 1));
		let curR = neckR;
		let curC = neckC;
		let prevDr = -dr;
		let prevDc = -dc;
		for (let step = 0; step < targetExtra; step++) {
			const optR = [
				0,
				0,
				0,
				0
			];
			const optC = [
				0,
				0,
				0,
				0
			];
			const optDr = [
				0,
				0,
				0,
				0
			];
			const optDc = [
				0,
				0,
				0,
				0
			];
			const optW = [
				0,
				0,
				0,
				0
			];
			let optCount = 0;
			let sumW = 0;
			for (let ndi = 0; ndi < 4; ndi++) {
				const nd = ORTHO_DIRS[ndi];
				const nr = curR + nd.dr;
				const nc = curC + nd.dc;
				if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
				const key = nr * cols + nc;
				if (maskFlat[key] === 0 || occFlat[key] !== 0 || selfStamp[key] === stampId || rayStamp[key] === stampId) continue;
				let freeN = 0;
				for (let di = 0; di < 4; di++) {
					const d2 = ORTHO_DIRS[di];
					const fr = nr + d2.dr;
					const fc = nc + d2.dc;
					if (fr < 0 || fr >= rows || fc < 0 || fc >= cols) continue;
					const fKey = fr * cols + fc;
					if (maskFlat[fKey] !== 0 && occFlat[fKey] === 0 && selfStamp[fKey] !== stampId && rayStamp[fKey] !== stampId) freeN++;
				}
				const warnsdorffWeight = 5.5 / (freeN + .6);
				const turnBonus = nd.dr !== prevDr || nd.dc !== prevDc ? 1 + 1.45 * turnScale : .95;
				const rayBonus = 1 + rayHits[key] * .9 * chainScale * rayCrossScale;
				const w = warnsdorffWeight * turnBonus * rayBonus * (.85 + rng() * .3);
				optR[optCount] = nr;
				optC[optCount] = nc;
				optDr[optCount] = nd.dr;
				optDc[optCount] = nd.dc;
				optW[optCount] = w;
				optCount++;
				sumW += w;
			}
			if (optCount === 0) break;
			let roll = rng() * sumW;
			let pickedIdx = optCount - 1;
			for (let oi = 0; oi < optCount; oi++) {
				roll -= optW[oi];
				if (roll <= 0) {
					pickedIdx = oi;
					break;
				}
			}
			const pr = optR[pickedIdx];
			const pc = optC[pickedIdx];
			headToTail.push({
				r: pr,
				c: pc
			});
			selfStamp[pr * cols + pc] = stampId;
			prevDr = optDr[pickedIdx];
			prevDc = optDc[pickedIdx];
			curR = pr;
			curC = pc;
		}
		const tailToHead = headToTail.reverse();
		const id = nextId++;
		for (let ti = 0; ti < tailToHead.length; ti++) {
			const cell = tailToHead[ti];
			occFlat[cell.r * cols + cell.c] = id;
		}
		filled += tailToHead.length;
		recordSnakeExitRay(rayHits, rows, cols, hr, hc, dr, dc);
		snakes.push({
			id,
			cells: tailToHead,
			dr,
			dc,
			colorIndex: 0
		});
	}
	let initiallyClearable = 0;
	for (let si = 0; si < snakes.length; si++) {
		const s = snakes[si];
		const head = s.cells[s.cells.length - 1];
		let r = head.r + s.dr;
		let c = head.c + s.dc;
		let clear = true;
		while (r >= 0 && r < rows && c >= 0 && c < cols) {
			const val = occFlat[r * cols + c];
			if (val !== 0 && val !== s.id) {
				clear = false;
				break;
			}
			r += s.dr;
			c += s.dc;
		}
		if (clear) initiallyClearable++;
	}
	return {
		snakes,
		fillRatio: filled / Math.max(1, activeCells),
		initiallyClearable
	};
}
/** Verified emergency fallback puzzle built by placing short horizontal arrows from outer edges inward. */
function buildFallbackPuzzle(mask, rows, cols) {
	const snakes = [];
	let nextId = 1;
	for (let r = 0; r < rows; r++) {
		let c = 0;
		while (c < cols - 1) if (mask[r]?.[c] && mask[r]?.[c + 1]) {
			snakes.push({
				id: nextId++,
				cells: [{
					r,
					c
				}, {
					r,
					c: c + 1
				}],
				dr: 0,
				dc: 1,
				colorIndex: 0
			});
			c += 2;
		} else c += 1;
	}
	return snakes;
}
function generateSnakeLevel(level, seedOverride) {
	const spec = getCampaignLevelSpec(level);
	const mask = getCampaignMask(spec.level);
	const { rows, cols, minTailExtra, maxTailExtra, name, hintText } = spec;
	const activeCells = countMaskCells(mask);
	const baseSeed = seedOverride ?? spec.seed;
	const tuning = spec.level <= 8 ? {
		chainWeightScale: 1,
		turnBonusScale: 1,
		blockerExponent: 1
	} : {
		chainWeightScale: spec.chainWeightScale,
		turnBonusScale: spec.turnBonusScale,
		blockerExponent: spec.blockerExponent
	};
	let best = null;
	const attempts = spec.level <= 8 ? 6 : seedOverride !== void 0 ? 6 : 1;
	for (let a = 0; a < attempts; a++) {
		const result = runSingleGenerationAttempt(mask, rows, cols, activeCells, minTailExtra, maxTailExtra, createRng(baseSeed + a * 104729 >>> 0), tuning);
		if (result.snakes.length === 0) continue;
		if (!verifyMazeSolvable(rows, cols, result.snakes)) continue;
		if (spec.level <= 8) {
			if (!best) {
				const m = evaluateMazeDifficulty(rows, cols, mask, result.snakes);
				best = {
					...result,
					diffScore: m.difficultyScore,
					depDepth: m.dependencyDepth,
					fitError: 0
				};
			} else {
				const bothHigh = result.fillRatio >= .85 && best.fillRatio >= .85;
				let pickNew = false;
				if (bothHigh) {
					if (result.initiallyClearable < best.initiallyClearable) pickNew = true;
					else if (result.initiallyClearable === best.initiallyClearable && result.fillRatio > best.fillRatio) pickNew = true;
				} else if (result.fillRatio > best.fillRatio + .015) pickNew = true;
				else if (Math.abs(result.fillRatio - best.fillRatio) <= .015 && result.initiallyClearable < best.initiallyClearable) pickNew = true;
				if (pickNew) {
					const m = evaluateMazeDifficulty(rows, cols, mask, result.snakes);
					best = {
						...result,
						diffScore: m.difficultyScore,
						depDepth: m.dependencyDepth,
						fitError: 0
					};
				}
			}
			continue;
		}
		const m = evaluateMazeDifficulty(rows, cols, mask, result.snakes);
		const clearErr = Math.abs(m.initiallyClearableRatio - spec.targetClearableRatio) * 100;
		const scoreErr = Math.abs(m.difficultyScore - spec.targetScore);
		const densityPenalty = m.fillDensity < .72 ? (.72 - m.fillDensity) * 120 : 0;
		const fitError = scoreErr + clearErr * .85 + densityPenalty;
		if (!best || fitError < best.fitError) best = {
			...result,
			diffScore: m.difficultyScore,
			depDepth: m.dependencyDepth,
			fitError
		};
	}
	let chosenSnakes;
	let chosenFill;
	let chosenClearable;
	if (best) {
		chosenSnakes = best.snakes;
		chosenFill = best.fillRatio;
		chosenClearable = best.initiallyClearable;
	} else {
		chosenSnakes = buildFallbackPuzzle(mask, rows, cols);
		const occ = buildOccupancyFromSnakes(rows, cols, chosenSnakes);
		chosenFill = chosenSnakes.reduce((sum, s) => sum + s.cells.length, 0) / Math.max(1, activeCells);
		chosenClearable = getClearableSnakes(occ, chosenSnakes).length;
	}
	const colored = assignVividColors(rows, cols, chosenSnakes);
	const finalMetrics = evaluateMazeDifficulty(rows, cols, mask, colored);
	return {
		level: spec.level,
		name,
		rows,
		cols,
		mask,
		snakes: colored,
		totalSnakes: colored.length,
		fillRatio: chosenFill,
		activeCells,
		initiallyClearable: chosenClearable,
		hintText,
		chapterId: spec.chapterId,
		seed: baseSeed,
		difficultyScore: finalMetrics.difficultyScore,
		difficultyTier: finalMetrics.difficultyTier,
		dependencyDepth: finalMetrics.dependencyDepth
	};
}
function createTitleSnakePreview() {
	const rows = 5;
	const cols = 5;
	const mask = Array.from({ length: rows }, () => Array.from({ length: cols }, () => true));
	const res = runSingleGenerationAttempt(mask, rows, cols, 25, 2, 5, createRng(701));
	const colored = assignVividColors(rows, cols, res.snakes);
	return {
		level: 0,
		name: "Preview",
		rows,
		cols,
		mask,
		snakes: colored,
		totalSnakes: colored.length,
		fillRatio: res.fillRatio,
		activeCells: 25,
		initiallyClearable: res.initiallyClearable,
		hintText: null
	};
}
var PENTATONIC_NOTES = [
	440,
	493.88,
	523.25,
	587.33,
	659.25,
	783.99,
	880,
	987.77,
	1046.5,
	1174.66,
	1318.51
];
function getSlitherPitch(combo) {
	const safeCombo = Math.max(1, combo);
	if (safeCombo <= PENTATONIC_NOTES.length) return PENTATONIC_NOTES[safeCombo - 1];
	return 1318.51 + Math.min(9, safeCombo - PENTATONIC_NOTES.length) * 18;
}
function getAdaptiveSlitherDurationMs(cellCount) {
	return Math.round(Math.min(390, Math.max(260, 240 + Math.max(2, cellCount) * 14)));
}
export { createTitleSnakePreview as a, getAdaptiveSlitherDurationMs as c, isSnakePathClear as d, runSingleGenerationAttempt as f, validateMazeIntegrity as g, evaluateMazeDifficulty as h, createRng as i, getClearableSnakes as l, classifyDifficulty as m, buildFallbackPuzzle as n, findSnakeBlockerInfo as o, verifyMazeSolvable as p, buildOccupancyFromSnakes as r, generateSnakeLevel as s, assignVividColors as t, getSlitherPitch as u };
