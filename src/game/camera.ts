export interface CameraState {
  zoom: number;
  x: number;
  y: number;
}

export interface BoardBounds {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  width: number;
  height: number;
  centerX: number;
  centerY: number;
}

/** Normalized zoom factor bounds relative to the auto-fitted board scale. */
export const MIN_ZOOM = 0.85;
export const DEFAULT_ZOOM = 1.0;
export const MAX_ZOOM = 3.0;
export const ZOOM_PAN_THRESHOLD = 1.005;

/**
 * Clamps any zoom candidate strictly into [MIN_ZOOM, MAX_ZOOM] and guards
 * against NaN / Infinity / invalid values.
 */
export function clampCameraZoom(
  zoom: number,
  minZoom = MIN_ZOOM,
  maxZoom = MAX_ZOOM,
): number {
  const safeMin = Number.isFinite(minZoom) ? minZoom : MIN_ZOOM;
  const safeMax = Number.isFinite(maxZoom) ? Math.max(safeMin, maxZoom) : MAX_ZOOM;
  if (!Number.isFinite(zoom)) return DEFAULT_ZOOM;
  return Math.max(safeMin, Math.min(safeMax, zoom));
}

/**
 * Computes exact pixel bounds around active mask cells including stroke width,
 * arrowhead tip protrusion, and hint-halo clearance so zero arrows clip at fit scale.
 */
export function computeActiveBoardBounds(
  rows: number,
  cols: number,
  mask: boolean[][],
  cellSize: number,
  pad: number,
  edgeAllowance = cellSize * 0.24,
): BoardBounds {
  let minR = rows;
  let maxR = -1;
  let minC = cols;
  let maxC = -1;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (mask[r]?.[c]) {
        if (r < minR) minR = r;
        if (r > maxR) maxR = r;
        if (c < minC) minC = c;
        if (c > maxC) maxC = c;
      }
    }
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
    centerY: minY + height / 2,
  };
}

/**
 * Computes exact aspect-preserving scale so the complete board bounds fit inside
 * the unobstructed central viewport: fitScale = min(availableWidth / boundsWidth, availableHeight / boundsHeight).
 */
export function computeFitScale(
  viewportW: number,
  viewportH: number,
  boundsWidth: number,
  boundsHeight: number,
  safePadX = 16,
  safePadY = 16,
  maxScale = 1.65,
): number {
  if (viewportW <= 0 || viewportH <= 0 || boundsWidth <= 0 || boundsHeight <= 0) {
    return 1;
  }
  const availW = Math.max(48, viewportW - safePadX * 2);
  const availH = Math.max(48, viewportH - safePadY * 2);
  const raw = Math.min(availW / boundsWidth, availH / boundsHeight);
  return Math.max(0.18, Math.min(maxScale, raw));
}

/**
 * Computes the fitted camera state that centers active silhouette bounds at (0, 0)
 * inside the viewport at default zoom (1.0).
 */
export function computeFittedCamera(
  boardW: number,
  boardH: number,
  bounds: BoardBounds,
  fitScale: number,
): CameraState {
  const safeScale = Number.isFinite(fitScale) && fitScale > 0 ? fitScale : 1;
  const offsetX = (boardW / 2 - bounds.centerX) * safeScale;
  const offsetY = (boardH / 2 - bounds.centerY) * safeScale;
  return {zoom: DEFAULT_ZOOM, x: offsetX, y: offsetY};
}

/**
 * Clamps zoom into [MIN_ZOOM, MAX_ZOOM] and anchors pan at the given origin.
 */
export function clampCameraState(
  zoom: number,
  originX: number,
  originY: number,
  minZoom = MIN_ZOOM,
  maxZoom = MAX_ZOOM,
): CameraState {
  const safeZoom = clampCameraZoom(zoom, minZoom, maxZoom);
  const safeX = Number.isFinite(originX) ? originX : 0;
  const safeY = Number.isFinite(originY) ? originY : 0;
  return {
    zoom: safeZoom,
    x: safeX,
    y: safeY,
  };
}

/**
 * Computes the bounded camera pan limits for a given zoom factor so the puzzle
 * stays cleanly centered at fit scale (zoom <= 1.005) and remains smoothly
 * pannable without drifting off-screen when zoomed in up to MAX_ZOOM (3.0x).
 */
export function clampCameraPan(
  zoom: number,
  x: number,
  y: number,
  viewportW: number,
  viewportH: number,
  fitScale: number,
  boundsWidth: number,
  boundsHeight: number,
  fittedX: number,
  fittedY: number,
  minZoom = MIN_ZOOM,
  maxZoom = MAX_ZOOM,
): CameraState {
  const safeZoom = clampCameraZoom(zoom, minZoom, maxZoom);
  const safeFittedX = Number.isFinite(fittedX) ? fittedX : 0;
  const safeFittedY = Number.isFinite(fittedY) ? fittedY : 0;
  const originX = safeFittedX * safeZoom;
  const originY = safeFittedY * safeZoom;

  if (
    safeZoom <= ZOOM_PAN_THRESHOLD ||
    viewportW <= 0 ||
    viewportH <= 0 ||
    fitScale <= 0
  ) {
    return {zoom: safeZoom, x: originX, y: originY};
  }

  const effScale = fitScale * safeZoom;
  const renderedW = boundsWidth * effScale;
  const renderedH = boundsHeight * effScale;
  const edgeComfort = 24;

  const maxPanX =
    renderedW > viewportW
      ? (renderedW - viewportW) / 2 + edgeComfort
      : 0;
  const maxPanY =
    renderedH > viewportH
      ? (renderedH - viewportH) / 2 + edgeComfort
      : 0;

  const safeX = Number.isFinite(x) ? x : originX;
  const safeY = Number.isFinite(y) ? y : originY;

  return {
    zoom: safeZoom,
    x: Math.max(originX - maxPanX, Math.min(originX + maxPanX, safeX)),
    y: Math.max(originY - maxPanY, Math.min(originY + maxPanY, safeY)),
  };
}

/**
 * Returns true when the camera is zoomed or panned meaningfully away from default Fit View.
 */
export function isCameraMovedFromFit(
  cam: CameraState,
  fitted: CameraState,
  zoomEpsilon = 0.015,
  panEpsilon = 4,
): boolean {
  return (
    Math.abs(cam.zoom - DEFAULT_ZOOM) > zoomEpsilon ||
    Math.abs(cam.x - fitted.x) > panEpsilon ||
    Math.abs(cam.y - fitted.y) > panEpsilon
  );
}

/**
 * Computes wheel zoom step around the pointer's viewport-center offset (anchorX, anchorY),
 * clamped cleanly into [MIN_ZOOM, MAX_ZOOM] and returned relative to the focal anchor.
 */
export function computeCursorZoom(
  prev: CameraState,
  fittedX: number,
  fittedY: number,
  deltaY: number,
  minZoom = MIN_ZOOM,
  maxZoom = MAX_ZOOM,
  anchorX = 0,
  anchorY = 0,
): CameraState {
  const factor = deltaY < 0 ? 1.12 : 1 / 1.12;
  const baseZoom = clampCameraZoom(prev.zoom, minZoom, maxZoom);
  const nextZoom = clampCameraZoom(baseZoom * factor, minZoom, maxZoom);
  const safeFittedX = Number.isFinite(fittedX) ? fittedX : 0;
  const safeFittedY = Number.isFinite(fittedY) ? fittedY : 0;

  if (nextZoom <= ZOOM_PAN_THRESHOLD) {
    return {
      zoom: nextZoom,
      x: safeFittedX * nextZoom,
      y: safeFittedY * nextZoom,
    };
  }

  const ratio = nextZoom / Math.max(0.01, baseZoom);
  const safePrevX = Number.isFinite(prev.x) ? prev.x : safeFittedX * baseZoom;
  const safePrevY = Number.isFinite(prev.y) ? prev.y : safeFittedY * baseZoom;
  const safeAnchorX = Number.isFinite(anchorX) ? anchorX : 0;
  const safeAnchorY = Number.isFinite(anchorY) ? anchorY : 0;

  return {
    zoom: nextZoom,
    x: safeAnchorX - (safeAnchorX - safePrevX) * ratio,
    y: safeAnchorY - (safeAnchorY - safePrevY) * ratio,
  };
}
