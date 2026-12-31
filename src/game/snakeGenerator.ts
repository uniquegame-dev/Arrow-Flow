import {getCampaignLevelSpec, getCampaignMask} from './campaign';
import {evaluateMazeDifficulty} from './difficulty';
import {countMaskCells} from './shapes';
import {
  GridCell,
  MazeSnapshot,
  ORTHO_DIRS,
  SnakeData,
  VIVID_PALETTE,
} from './snakeTypes';

export function createRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createOccupancyGrid(rows: number, cols: number): number[][] {
  return Array.from({length: rows}, () =>
    Array.from({length: cols}, () => 0),
  );
}

export function buildOccupancyFromSnakes(
  rows: number,
  cols: number,
  snakes: SnakeData[],
): number[][] {
  const occ = createOccupancyGrid(rows, cols);
  for (const snake of snakes) {
    for (const cell of snake.cells) {
      occ[cell.r][cell.c] = snake.id;
    }
  }
  return occ;
}

export function isSnakePathClear(occ: number[][], snake: SnakeData): boolean {
  const rows = occ.length;
  const cols = occ[0].length;
  const head = snake.cells[snake.cells.length - 1];
  let r = head.r + snake.dr;
  let c = head.c + snake.dc;

  while (r >= 0 && r < rows && c >= 0 && c < cols) {
    if (occ[r][c] !== 0 && occ[r][c] !== snake.id) {
      return false;
    }
    r += snake.dr;
    c += snake.dc;
  }
  return true;
}

export function getClearableSnakes(
  occ: number[][],
  snakes: SnakeData[],
): SnakeData[] {
  return snakes.filter((s) => isSnakePathClear(occ, s));
}

export interface SnakeBlockerInfo {
  distance: number;
  blockerId: number;
}

export function findSnakeBlockerInfo(
  occ: number[][],
  snake: SnakeData,
): SnakeBlockerInfo | null {
  const rows = occ.length;
  const cols = occ[0].length;
  const head = snake.cells[snake.cells.length - 1];
  let r = head.r + snake.dr;
  let c = head.c + snake.dc;
  let dist = 1;

  while (r >= 0 && r < rows && c >= 0 && c < cols) {
    const blockerId = occ[r][c];
    if (blockerId !== 0 && blockerId !== snake.id) {
      return {distance: dist, blockerId};
    }
    r += snake.dr;
    c += snake.dc;
    dist++;
  }
  return null;
}

export function findSnakeBlockerDistance(
  occ: number[][],
  snake: SnakeData,
): number | null {
  return findSnakeBlockerInfo(occ, snake)?.distance ?? null;
}

export function verifyMazeSolvable(
  rows: number,
  cols: number,
  snakes: SnakeData[],
): boolean {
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
      } else {
        i++;
      }
    }
  }
  return remainingCount === 0;
}

function recordSnakeExitRay(
  rayHits: Uint16Array,
  rows: number,
  cols: number,
  hr: number,
  hc: number,
  dr: number,
  dc: number,
): void {
  let r = hr + dr;
  let c = hc + dc;
  while (r >= 0 && r < rows && c >= 0 && c < cols) {
    rayHits[r * cols + c]++;
    r += dr;
    c += dc;
  }
}

export function assignVividColors(
  rows: number,
  cols: number,
  snakes: SnakeData[],
): SnakeData[] {
  if (snakes.length === 0) return snakes;
  const occ = buildOccupancyFromSnakes(rows, cols, snakes);
  const idToIdx = new Map<number, number>();
  snakes.forEach((s, i) => idToIdx.set(s.id, i));

  const adj: Set<number>[] = snakes.map(() => new Set<number>());

  for (let i = 0; i < snakes.length; i++) {
    for (const cell of snakes[i].cells) {
      for (const d of ORTHO_DIRS) {
        const nr = cell.r + d.dr;
        const nc = cell.c + d.dc;
        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
        const otherId = occ[nr][nc];
        if (otherId !== 0 && otherId !== snakes[i].id) {
          const j = idToIdx.get(otherId);
          if (j !== undefined) {
            adj[i].add(j);
            adj[j].add(i);
          }
        }
      }
    }
  }

  const order = snakes.map((_, i) => i).sort((a, b) => adj[b].size - adj[a].size);
  const colors = new Array<number>(snakes.length).fill(-1);
  const colorUsage = new Array<number>(VIVID_PALETTE.length).fill(0);

  for (const idx of order) {
    const blocked = new Set<number>();
    for (const nb of adj[idx]) {
      if (colors[nb] !== -1) blocked.add(colors[nb]);
    }
    let bestColor = 0;
    let bestScore = Infinity;

    for (let c = 0; c < VIVID_PALETTE.length; c++) {
      const collisionPenalty = blocked.has(c) ? 1000 : 0;
      const score = collisionPenalty + colorUsage[c];
      if (score < bestScore) {
        bestScore = score;
        bestColor = c;
      }
    }

    colors[idx] = bestColor;
    colorUsage[bestColor]++;
  }

  return snakes.map((s, i) => ({...s, colorIndex: colors[i]}));
}

export interface GenerationTuning {
  chainWeightScale?: number;
  turnBonusScale?: number;
  /** Optional exponent raising exit-ray blocking priority for harder chapters (default 1.0). */
  blockerExponent?: number;
  /** Optional runtime-only multiplier for tail body crossing existing exit rays (default 1.0). */
  rayCrossScale?: number;
  /** Optional runtime-only weight encouraging heads to point across interior mask cells (default 0). */
  inwardRayWeight?: number;
}

export function runSingleGenerationAttempt(
  mask: boolean[][],
  rows: number,
  cols: number,
  activeCells: number,
  minTailExtra: number,
  maxTailExtra: number,
  rng: () => number,
  tuning: GenerationTuning = {},
): {snakes: SnakeData[]; fillRatio: number; initiallyClearable: number} {
  const chainScale = tuning.chainWeightScale ?? 1.0;
  const turnScale = tuning.turnBonusScale ?? 1.0;
  const blockerExp = tuning.blockerExponent ?? 1.0;
  const rayCrossScale = tuning.rayCrossScale ?? 1.0;
  const inwardRayWeight = tuning.inwardRayWeight ?? 0;

  const totalCells = rows * cols;
  const occFlat = new Int32Array(totalCells);
  const maskFlat = new Uint8Array(totalCells);
  const rayHits = new Uint16Array(totalCells);
  const selfStamp = new Int32Array(totalCells);
  const rayStamp = new Int32Array(totalCells);
  const activeIndices = new Int32Array(Math.max(1, activeCells));

  const snakes: SnakeData[] = [];
  let filled = 0;
  let nextId = 1;
  let stampId = 0;
  let activeCount = 0;
  let sumR = 0;
  let sumC = 0;

  for (let r = 0; r < rows; r++) {
    const rowMask = mask[r];
    const rowBase = r * cols;
    for (let c = 0; c < cols; c++) {
      if (rowMask[c]) {
        const idx = rowBase + c;
        maskFlat[idx] = 1;
        if (activeCount < activeIndices.length) {
          activeIndices[activeCount] = idx;
        }
        activeCount++;
        sumR += r;
        sumC += c;
      }
    }
  }

  const centerR = sumR / Math.max(1, activeCells);
  const centerC = sumC / Math.max(1, activeCells);
  const maxDist = Math.max(1, Math.hypot(rows / 2, cols / 2));

  // Pre-allocate flat candidate buffers once to eliminate GC pressure on 25x25 / 30x30 boards
  const maxCandidates = Math.max(16, activeCount * 4);
  const candHr = new Int16Array(maxCandidates);
  const candHc = new Int16Array(maxCandidates);
  const candDr = new Int8Array(maxCandidates);
  const candDc = new Int8Array(maxCandidates);
  const candWeight = new Float64Array(maxCandidates);

  const lowRayFactor =
    blockerExp > 1.05 ? Math.pow(0.42, blockerExp - 0.9) : 1;

  for (let iter = 0; iter < activeCells; iter++) {
    const fillRatio = filled / Math.max(1, activeCells);
    const applyCenterBias = fillRatio < 0.45;
    const applyLowRayPenalty = blockerExp > 1.05 && fillRatio > 0.25;
    let candCount = 0;
    let totalWeight = 0;

    for (let ai = 0; ai < activeCount; ai++) {
      const idx = activeIndices[ai];
      if (occFlat[idx] !== 0) continue;

      const r = (idx / cols) | 0;
      const c = idx - r * cols;
      const distRatio = Math.hypot(r - centerR, c - centerC) / maxDist;
      const centerBias = applyCenterBias ? 0.25 + (1 - distRatio) * 3.4 : 1.0;

      for (let di = 0; di < 4; di++) {
        const d = ORTHO_DIRS[di];
        const dr = d.dr;
        const dc = d.dc;
        const neckR = r - dr;
        const neckC = c - dc;
        if (neckR < 0 || neckR >= rows || neckC < 0 || neckC >= cols) {
          continue;
        }
        const neckIdx = neckR * cols + neckC;
        if (maskFlat[neckIdx] === 0 || occFlat[neckIdx] !== 0) {
          continue;
        }

        // Flat ray clear check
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
          if (inwardRayWeight > 0 && maskFlat[rIdx] !== 0) {
            rayMaskLen++;
          }
          rrCheck += dr;
          rcCheck += dc;
        }
        if (!rayClear) continue;

        const headRayHit = rayHits[idx];
        const neckRayHit = rayHits[neckIdx];
        const rawChain =
          1 + (headRayHit * 4.2 + neckRayHit * 3.8) * 3.2 * chainScale;
        let chainWeight =
          blockerExp !== 1.0 ? Math.pow(rawChain, blockerExp) : rawChain;
        if (applyLowRayPenalty && headRayHit === 0 && neckRayHit === 0) {
          chainWeight *= lowRayFactor;
        }

        const inwardBonus =
          inwardRayWeight > 0 ? 1 + rayMaskLen * inwardRayWeight : 1;

        const jitter = 0.72 + rng() * 0.56;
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
    const headToTail: GridCell[] = [
      {r: hr, c: hc},
      {r: neckR, c: neckC},
    ];
    selfStamp[hr * cols + hc] = stampId;
    selfStamp[neckR * cols + neckC] = stampId;

    let rr = hr + dr;
    let rc = hc + dc;
    while (rr >= 0 && rr < rows && rc >= 0 && rc < cols) {
      rayStamp[rr * cols + rc] = stampId;
      rr += dr;
      rc += dc;
    }

    const targetExtra =
      minTailExtra +
      Math.floor(rng() * (Math.max(minTailExtra, maxTailExtra) - minTailExtra + 1));

    let curR = neckR;
    let curC = neckC;
    let prevDr = -dr;
    let prevDc = -dc;

    for (let step = 0; step < targetExtra; step++) {
      const optR = [0, 0, 0, 0];
      const optC = [0, 0, 0, 0];
      const optDr = [0, 0, 0, 0];
      const optDc = [0, 0, 0, 0];
      const optW = [0, 0, 0, 0];
      let optCount = 0;
      let sumW = 0;

      for (let ndi = 0; ndi < 4; ndi++) {
        const nd = ORTHO_DIRS[ndi];
        const nr = curR + nd.dr;
        const nc = curC + nd.dc;
        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
        const key = nr * cols + nc;
        if (
          maskFlat[key] === 0 ||
          occFlat[key] !== 0 ||
          selfStamp[key] === stampId ||
          rayStamp[key] === stampId
        ) {
          continue;
        }

        let freeN = 0;
        for (let di = 0; di < 4; di++) {
          const d2 = ORTHO_DIRS[di];
          const fr = nr + d2.dr;
          const fc = nc + d2.dc;
          if (fr < 0 || fr >= rows || fc < 0 || fc >= cols) continue;
          const fKey = fr * cols + fc;
          if (
            maskFlat[fKey] !== 0 &&
            occFlat[fKey] === 0 &&
            selfStamp[fKey] !== stampId &&
            rayStamp[fKey] !== stampId
          ) {
            freeN++;
          }
        }
        const warnsdorffWeight = 5.5 / (freeN + 0.6);

        const isTurn = nd.dr !== prevDr || nd.dc !== prevDc;
        const turnBonus = isTurn ? 1 + 1.45 * turnScale : 0.95;

        const rayBonus =
          1 +
          rayHits[key] * 0.9 * chainScale * rayCrossScale;

        const w = warnsdorffWeight * turnBonus * rayBonus * (0.85 + rng() * 0.3);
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
      headToTail.push({r: pr, c: pc});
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
      colorIndex: 0,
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
    initiallyClearable,
  };
}

/** Verified emergency fallback puzzle built by placing short horizontal arrows from outer edges inward. */
export function buildFallbackPuzzle(
  mask: boolean[][],
  rows: number,
  cols: number,
): SnakeData[] {
  const snakes: SnakeData[] = [];
  let nextId = 1;
  for (let r = 0; r < rows; r++) {
    let c = 0;
    while (c < cols - 1) {
      if (mask[r]?.[c] && mask[r]?.[c + 1]) {
        snakes.push({
          id: nextId++,
          cells: [
            {r, c},
            {r, c: c + 1},
          ],
          dr: 0,
          dc: 1,
          colorIndex: 0,
        });
        c += 2;
      } else {
        c += 1;
      }
    }
  }
  return snakes;
}

export function generateSnakeLevel(level: number, seedOverride?: number): MazeSnapshot {
  const spec = getCampaignLevelSpec(level);
  const mask = getCampaignMask(spec.level);
  const {rows, cols, minTailExtra, maxTailExtra, name, hintText} = spec;
  const activeCells = countMaskCells(mask);
  const baseSeed = seedOverride ?? spec.seed;

  // Preserve original L1-L8 exact generation weights when using legacy seed continuity
  const tuning: GenerationTuning =
    spec.level <= 8
      ? {chainWeightScale: 1.0, turnBonusScale: 1.0, blockerExponent: 1.0}
      : {
          chainWeightScale: spec.chainWeightScale,
          turnBonusScale: spec.turnBonusScale,
          blockerExponent: spec.blockerExponent,
        };

  let best: {
    snakes: SnakeData[];
    fillRatio: number;
    initiallyClearable: number;
    diffScore: number;
    depDepth: number;
    fitError: number;
  } | null = null;

  // Fast bounded search: when a pre-validated seed is provided (no override) for L9+,
  // 1-2 attempts are plenty; for L1-L8 keep exact 6 attempts for bit-identical continuity.
  const attempts = spec.level <= 8 ? 6 : seedOverride !== undefined ? 6 : 1;

  for (let a = 0; a < attempts; a++) {
    const rng = createRng((baseSeed + a * 104729) >>> 0);
    const result = runSingleGenerationAttempt(
      mask,
      rows,
      cols,
      activeCells,
      minTailExtra,
      maxTailExtra,
      rng,
      tuning,
    );

    if (result.snakes.length === 0) continue;
    if (!verifyMazeSolvable(rows, cols, result.snakes)) continue;

    if (spec.level <= 8) {
      if (!best) {
        const m = evaluateMazeDifficulty(rows, cols, mask, result.snakes);
        best = {
          ...result,
          diffScore: m.difficultyScore,
          depDepth: m.dependencyDepth,
          fitError: 0,
        };
      } else {
        const bothHigh = result.fillRatio >= 0.85 && best.fillRatio >= 0.85;
        let pickNew = false;
        if (bothHigh) {
          if (result.initiallyClearable < best.initiallyClearable) pickNew = true;
          else if (
            result.initiallyClearable === best.initiallyClearable &&
            result.fillRatio > best.fillRatio
          ) {
            pickNew = true;
          }
        } else if (result.fillRatio > best.fillRatio + 0.015) {
          pickNew = true;
        } else if (
          Math.abs(result.fillRatio - best.fillRatio) <= 0.015 &&
          result.initiallyClearable < best.initiallyClearable
        ) {
          pickNew = true;
        }
        if (pickNew) {
          const m = evaluateMazeDifficulty(rows, cols, mask, result.snakes);
          best = {
            ...result,
            diffScore: m.difficultyScore,
            depDepth: m.dependencyDepth,
            fitError: 0,
          };
        }
      }
      continue;
    }

    const m = evaluateMazeDifficulty(rows, cols, mask, result.snakes);
    const clearErr = Math.abs(m.initiallyClearableRatio - spec.targetClearableRatio) * 100;
    const scoreErr = Math.abs(m.difficultyScore - spec.targetScore);
    const densityPenalty = m.fillDensity < 0.72 ? (0.72 - m.fillDensity) * 120 : 0;
    const fitError = scoreErr + clearErr * 0.85 + densityPenalty;

    if (!best || fitError < best.fitError) {
      best = {
        ...result,
        diffScore: m.difficultyScore,
        depDepth: m.dependencyDepth,
        fitError,
      };
    }
  }

  let chosenSnakes: SnakeData[];
  let chosenFill: number;
  let chosenClearable: number;

  if (best) {
    chosenSnakes = best.snakes;
    chosenFill = best.fillRatio;
    chosenClearable = best.initiallyClearable;
  } else {
    // Guaranteed solvable fallback if generation ever fails unexpectedly
    chosenSnakes = buildFallbackPuzzle(mask, rows, cols);
    const occ = buildOccupancyFromSnakes(rows, cols, chosenSnakes);
    const filled = chosenSnakes.reduce((sum, s) => sum + s.cells.length, 0);
    chosenFill = filled / Math.max(1, activeCells);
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
    dependencyDepth: finalMetrics.dependencyDepth,
  };
}

export function createTitleSnakePreview(): MazeSnapshot {
  const rows = 5;
  const cols = 5;
  const mask = Array.from({length: rows}, () =>
    Array.from({length: cols}, () => true),
  );
  const res = runSingleGenerationAttempt(mask, rows, cols, 25, 2, 5, createRng(701));
  const colored = assignVividColors(rows, cols, res.snakes);

  return {
    level: 0,
    name: 'Preview',
    rows,
    cols,
    mask,
    snakes: colored,
    totalSnakes: colored.length,
    fillRatio: res.fillRatio,
    activeCells: 25,
    initiallyClearable: res.initiallyClearable,
    hintText: null,
  };
}

export const PENTATONIC_NOTES = [
  440.0,
  493.88,
  523.25,
  587.33,
  659.25,
  783.99,
  880.0,
  987.77,
  1046.5,
  1174.66,
  1318.51,
];

export function getSlitherPitch(combo: number): number {
  const safeCombo = Math.max(1, combo);
  if (safeCombo <= PENTATONIC_NOTES.length) {
    return PENTATONIC_NOTES[safeCombo - 1];
  }
  // Gentle asymptotic rise capped at a comfortable ~1480 Hz max
  const extra = Math.min(9, safeCombo - PENTATONIC_NOTES.length);
  return 1318.51 + extra * 18;
}

export function getAdaptiveSlitherDurationMs(cellCount: number): number {
  const safeLen = Math.max(2, cellCount);
  // Bounded smoothly between 260ms and 390ms based on arrow cell length
  return Math.round(Math.min(390, Math.max(260, 240 + safeLen * 14)));
}

export function computeNextCombo(
  prevCombo: number,
  lastClearMs: number,
  nowMs: number,
  resetWindowMs = 950,
): number {
  if (lastClearMs > 0 && nowMs - lastClearMs <= resetWindowMs) {
    return prevCombo + 1;
  }
  return 1;
}
