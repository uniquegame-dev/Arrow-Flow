import {GridCell, SnakeData} from './snakeTypes';

export interface Point2D {
  x: number;
  y: number;
}

export function cellCenter(r: number, c: number, cellSize: number, pad: number): Point2D {
  return {
    x: pad + (c + 0.5) * cellSize,
    y: pad + (r + 0.5) * cellSize,
  };
}

export function buildRoundedPolylinePath(
  points: Point2D[],
  cornerRadius: number,
): string {
  if (points.length === 0) return '';
  if (points.length === 1) {
    return `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  }

  const parts: string[] = [
    `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`,
  ];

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

    if (len1 < 0.001 || len2 < 0.001) {
      parts.push(`L ${curr.x.toFixed(2)} ${curr.y.toFixed(2)}`);
      continue;
    }

    const u1x = v1x / len1;
    const u1y = v1y / len1;
    const u2x = v2x / len2;
    const u2y = v2y / len2;

    const dot = u1x * u2x + u1y * u2y;
    if (dot > 0.999) {
      parts.push(`L ${curr.x.toFixed(2)} ${curr.y.toFixed(2)}`);
      continue;
    }

    const r = Math.min(cornerRadius, len1 * 0.48, len2 * 0.48);
    const entryX = curr.x - u1x * r;
    const entryY = curr.y - u1y * r;
    const exitX = curr.x + u2x * r;
    const exitY = curr.y + u2y * r;

    parts.push(`L ${entryX.toFixed(2)} ${entryY.toFixed(2)}`);
    parts.push(
      `Q ${curr.x.toFixed(2)} ${curr.y.toFixed(2)} ${exitX.toFixed(2)} ${exitY.toFixed(2)}`,
    );
  }

  const last = points[points.length - 1];
  parts.push(`L ${last.x.toFixed(2)} ${last.y.toFixed(2)}`);
  return parts.join(' ');
}

export function buildSnakeBodyPath(
  snake: SnakeData,
  cellSize: number,
  pad: number,
  headPullback = 0.08,
): string {
  const pts = snake.cells.map((cell) => cellCenter(cell.r, cell.c, cellSize, pad));
  if (pts.length >= 2 && headPullback > 0) {
    const last = pts[pts.length - 1];
    pts[pts.length - 1] = {
      x: last.x - snake.dc * cellSize * headPullback,
      y: last.y - snake.dr * cellSize * headPullback,
    };
  }
  return buildRoundedPolylinePath(pts, cellSize * 0.28);
}

export function buildExtendedTrackPath(
  snake: SnakeData,
  cellSize: number,
  pad: number,
  exitDist: number,
): string {
  const pts = snake.cells.map((cell) => cellCenter(cell.r, cell.c, cellSize, pad));
  const head = pts[pts.length - 1];
  pts.push({
    x: head.x + snake.dc * exitDist,
    y: head.y + snake.dr * exitDist,
  });
  return buildRoundedPolylinePath(pts, cellSize * 0.28);
}

export function getArrowheadPolygonPoints(cellSize: number): string {
  const tipX = cellSize * 0.34;
  const backX = -cellSize * 0.16;
  const halfH = cellSize * 0.285;
  return `${tipX.toFixed(2)},0 ${backX.toFixed(2)},${(-halfH).toFixed(2)} ${backX.toFixed(2)},${halfH.toFixed(2)}`;
}

export function getStaticArrowheadTransform(
  head: GridCell,
  dr: number,
  dc: number,
  cellSize: number,
  pad: number,
): string {
  const p = cellCenter(head.r, head.c, cellSize, pad);
  const angleDeg = (Math.atan2(dr, dc) * 180) / Math.PI;
  return `translate(${p.x.toFixed(2)}, ${p.y.toFixed(2)}) rotate(${angleDeg.toFixed(2)})`;
}

export function easeInOutCubic(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export interface SampledTrack {
  xs: Float64Array;
  ys: Float64Array;
  cumDist: Float64Array;
  count: number;
  bodyLength: number;
  totalLength: number;
  tailAngleDeg: number;
  headAngleDeg: number;
}

function appendRoundedPolylineSamples(
  points: Point2D[],
  cornerRadius: number,
  outX: number[],
  outY: number[],
): void {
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

    if (len1 < 0.001 || len2 < 0.001) {
      outX.push(curr.x);
      outY.push(curr.y);
      continue;
    }

    const u1x = v1x / len1;
    const u1y = v1y / len1;
    const u2x = v2x / len2;
    const u2y = v2y / len2;

    if (u1x * u2x + u1y * u2y > 0.999) {
      outX.push(curr.x);
      outY.push(curr.y);
      continue;
    }

    const r = Math.min(cornerRadius, len1 * 0.48, len2 * 0.48);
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
export function buildSampledSnakeTrack(
  snake: SnakeData,
  cellSize: number,
  pad: number,
  exitDist: number,
  headPullback = 0.08,
): SampledTrack {
  const cornerRadius = cellSize * 0.28;
  const bodyPts: Point2D[] = snake.cells.map((cell) =>
    cellCenter(cell.r, cell.c, cellSize, pad),
  );
  if (bodyPts.length >= 2 && headPullback > 0) {
    const last = bodyPts[bodyPts.length - 1];
    bodyPts[bodyPts.length - 1] = {
      x: last.x - snake.dc * cellSize * headPullback,
      y: last.y - snake.dr * cellSize * headPullback,
    };
  }

  const bodyX: number[] = [];
  const bodyY: number[] = [];
  appendRoundedPolylineSamples(bodyPts, cornerRadius, bodyX, bodyY);

  let bodyLength = 0;
  for (let i = 1; i < bodyX.length; i++) {
    bodyLength += Math.hypot(bodyX[i] - bodyX[i - 1], bodyY[i] - bodyY[i - 1]);
  }
  bodyLength = Math.max(cellSize * 0.8, bodyLength);

  const extPts: Point2D[] = snake.cells.map((cell) =>
    cellCenter(cell.r, cell.c, cellSize, pad),
  );
  const head = extPts[extPts.length - 1];
  extPts.push({
    x: head.x + snake.dc * exitDist,
    y: head.y + snake.dr * exitDist,
  });

  const extX: number[] = [];
  const extY: number[] = [];
  appendRoundedPolylineSamples(extPts, cornerRadius, extX, extY);

  const count = extX.length;
  const xs = new Float64Array(count);
  const ys = new Float64Array(count);
  const cumDist = new Float64Array(count);

  let accum = 0;
  for (let i = 0; i < count; i++) {
    xs[i] = extX[i];
    ys[i] = extY[i];
    if (i > 0) {
      accum += Math.hypot(xs[i] - xs[i - 1], ys[i] - ys[i - 1]);
    }
    cumDist[i] = accum;
  }

  const headAngleDeg = (Math.atan2(snake.dr, snake.dc) * 180) / Math.PI;
  const tailAngleDeg =
    count >= 2
      ? (Math.atan2(ys[1] - ys[0], xs[1] - xs[0]) * 180) / Math.PI
      : headAngleDeg;

  return {
    xs,
    ys,
    cumDist,
    count,
    bodyLength,
    totalLength: Math.max(bodyLength + exitDist * 0.5, accum),
    tailAngleDeg,
    headAngleDeg,
  };
}

export function evaluateTrackAtDistance(
  track: SampledTrack,
  dist: number,
): {x: number; y: number; angleDeg: number} {
  const {xs, ys, cumDist, count, headAngleDeg} = track;
  if (count === 0) return {x: 0, y: 0, angleDeg: headAngleDeg};
  if (count === 1) return {x: xs[0], y: ys[0], angleDeg: headAngleDeg};

  const maxD = cumDist[count - 1];
  const clamped = dist <= 0 ? 0 : dist >= maxD ? maxD : dist;

  let lo = 0;
  let hi = count - 1;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1;
    if (cumDist[mid] <= clamped) lo = mid;
    else hi = mid;
  }

  const d0 = cumDist[lo];
  const d1 = cumDist[hi];
  const span = d1 - d0;
  const t = span > 1e-6 ? (clamped - d0) / span : 0;
  const dx = xs[hi] - xs[lo];
  const dy = ys[hi] - ys[lo];

  return {
    x: xs[lo] + dx * t,
    y: ys[lo] + dy * t,
    angleDeg:
      Math.abs(dx) + Math.abs(dy) > 1e-6
        ? (Math.atan2(dy, dx) * 180) / Math.PI
        : headAngleDeg,
  };
}

