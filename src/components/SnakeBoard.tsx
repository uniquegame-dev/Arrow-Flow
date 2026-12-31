import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  CameraState,
  DEFAULT_ZOOM,
  MAX_ZOOM,
  MIN_ZOOM,
  ZOOM_PAN_THRESHOLD,
  clampCameraPan,
  clampCameraZoom,
  computeActiveBoardBounds,
  computeCursorZoom,
  computeFitScale,
  computeFittedCamera,
  isCameraMovedFromFit,
} from '../game/camera';
import {reportAnimationFrameDelta} from '../game/quality';
import {
  buildSampledSnakeTrack,
  buildSnakeBodyPath,
  cellCenter,
  easeInOutCubic,
  evaluateTrackAtDistance,
  getArrowheadPolygonPoints,
  getStaticArrowheadTransform,
} from '../game/snakeGeometry';
import {getAdaptiveSlitherDurationMs} from '../game/snakeGenerator';
import {
  BLOCKED_DURATION_MS,
  BOARD_COLORS,
  SnakeData,
  VIVID_PALETTE,
} from '../game/snakeTypes';

const CELL = 40;
const PAD = 24;
const STROKE_WIDTH = CELL * 0.34;
const HIT_WIDTH = CELL * 0.86;
const EDGE_ALLOWANCE = CELL * 0.24; // Arrowhead tip + stroke/halo clearance
const SVG_NS = 'http://www.w3.org/2000/svg';
const DOT_RADIUS = 1.9;
const TAP_SLOP_PX = 7;

export interface SnakeBoardHandle {
  fitView: () => void;
  zoomBy: (factor: number) => void;
  panToSnake: (snake: SnakeData) => void;
  clearAnimations: () => void;
  isBlockedAnimating: (snakeId: number) => boolean;
  animateSlitherOut: (snake: SnakeData, color: string) => void;
  animateBlockedBump: (
    snake: SnakeData,
    blockerDist: number,
    blockerId?: number | null,
    onComplete?: () => void,
  ) => void;
}

interface SnakeBoardProps {
  rows: number;
  cols: number;
  mask: boolean[][];
  snakes: SnakeData[];
  hintSnakeId: number | null;
  tutorialHighlightId?: number | null;
  tutorialHighlightKind?: 'clear' | 'blocked' | null;
  interactive?: boolean;
  reducedMotion?: boolean;
  /** Optional key identifying the current level/board instance so camera resets cleanly on level change. */
  boardKey?: string | number;
  onTapSnake: (snake: SnakeData, clientX: number, clientY: number) => void;
  onTransformChange?: (transformed: boolean) => void;
  testId?: string;
}

interface CachedSnakeGeometry {
  bodyD: string;
  hitD: string;
  headX: number;
  headY: number;
  headTransform: string;
  hintArrowTransform: string;
  baseColor: string;
  dirLabel: string;
}

const snakeGeometryCache = new WeakMap<SnakeData, CachedSnakeGeometry>();

function getSnakeGeometry(snake: SnakeData): CachedSnakeGeometry {
  const existing = snakeGeometryCache.get(snake);
  if (existing) return existing;

  const bodyD = buildSnakeBodyPath(snake, CELL, PAD, 0.08);
  const hitD = buildSnakeBodyPath(snake, CELL, PAD, 0);
  const head = snake.cells[snake.cells.length - 1];
  const headPt = cellCenter(head.r, head.c, CELL, PAD);
  const headAngle = (Math.atan2(snake.dr, snake.dc) * 180) / Math.PI;
  const headTransform = getStaticArrowheadTransform(
    head,
    snake.dr,
    snake.dc,
    CELL,
    PAD,
  );
  const hintArrowTransform = `translate(${(headPt.x + snake.dc * CELL * 0.54).toFixed(2)}, ${(headPt.y + snake.dr * CELL * 0.54).toFixed(2)}) rotate(${headAngle.toFixed(2)})`;
  const baseColor = VIVID_PALETTE[snake.colorIndex % VIVID_PALETTE.length];
  const dirLabel =
    snake.dr === -1
      ? 'up'
      : snake.dr === 1
        ? 'down'
        : snake.dc === 1
          ? 'right'
          : 'left';

  const geom: CachedSnakeGeometry = {
    bodyD,
    hitD,
    headX: headPt.x,
    headY: headPt.y,
    headTransform,
    hintArrowTransform,
    baseColor,
    dirLabel,
  };
  snakeGeometryCache.set(snake, geom);
  return geom;
}

function buildActiveDotsPath(
  rows: number,
  cols: number,
  mask: boolean[][],
): string {
  const d2 = (DOT_RADIUS * 2).toFixed(2);
  const rStr = DOT_RADIUS.toFixed(2);
  const parts: string[] = [];

  for (let r = 0; r < rows; r++) {
    const rowMask = mask[r];
    if (!rowMask) continue;
    for (let c = 0; c < cols; c++) {
      if (!rowMask[c]) continue;
      const p = cellCenter(r, c, CELL, PAD);
      parts.push(
        `M${(p.x - DOT_RADIUS).toFixed(2)},${p.y.toFixed(2)}a${rStr},${rStr} 0 1,0 ${d2},0a${rStr},${rStr} 0 1,0 -${d2},0`,
      );
    }
  }
  return parts.join('');
}

interface SnakeArrowItemProps {
  snake: SnakeData;
  arrowPoints: string;
  isHinted: boolean;
  isBumping: boolean;
  isBlocker: boolean;
  isTutorialClear: boolean;
  isTutorialBlocked: boolean;
  reducedMotion: boolean;
  onActivate: (snake: SnakeData, clientX: number, clientY: number) => void;
}

const SnakeArrowItem = React.memo(function SnakeArrowItem({
  snake,
  arrowPoints,
  isHinted,
  isBumping,
  isBlocker,
  isTutorialClear,
  isTutorialBlocked,
  reducedMotion,
  onActivate,
}: SnakeArrowItemProps) {
  const geom = getSnakeGeometry(snake);
  const strokeColor = isHinted ? BOARD_COLORS.hint : geom.baseColor;

  return (
    <g
      data-snake-id={snake.id}
      data-blocker-highlighted={isBlocker ? '1' : '0'}
      className="sm-snake-group"
      style={{
        opacity: isBumping ? 0 : 1,
        transition: 'opacity 60ms linear',
      }}
    >
      {isBlocker && (
        <path
          d={geom.bodyD}
          fill="none"
          stroke={BOARD_COLORS.blocked}
          strokeWidth={STROKE_WIDTH + 11}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity={0.34}
          className="af-blocker-halo"
        />
      )}
      {isTutorialBlocked && (
        <path
          d={geom.bodyD}
          fill="none"
          stroke="#F59E0B"
          strokeWidth={STROKE_WIDTH + 12}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="sm-hint-halo"
          data-testid="tutorial-blocked-halo"
        />
      )}
      {(isHinted || isTutorialClear) && (
        <>
          <path
            d={geom.bodyD}
            fill="none"
            stroke={BOARD_COLORS.hint}
            strokeWidth={STROKE_WIDTH + 12}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="sm-hint-halo"
          />
          <g
            transform={geom.hintArrowTransform}
            className="pointer-events-none"
            data-testid="hint-direction-indicator"
          >
            <path
              d="M -4 -5 L 3 0 L -4 5"
              fill="none"
              stroke={BOARD_COLORS.hint}
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </>
      )}
      <path
        d={geom.bodyD}
        fill="none"
        stroke={strokeColor}
        strokeWidth={STROKE_WIDTH}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="sm-snake-body"
        style={{transition: 'stroke 150ms ease'}}
      />
      <polygon
        points={arrowPoints}
        fill={strokeColor}
        transform={geom.headTransform}
        className="sm-snake-head"
        style={{transition: 'fill 150ms ease'}}
      />
      {isTutorialClear && !reducedMotion && (
        <circle
          cx={geom.headX}
          cy={geom.headY}
          r={CELL * 0.42}
          fill="none"
          stroke={BOARD_COLORS.hint}
          strokeWidth="2.5"
          className="af-tap-ring pointer-events-none"
          data-testid="tutorial-arrow-highlight"
        />
      )}
      {/* Wide accessible touch hitbox matching scaled SVG coordinates */}
      <path
        d={geom.hitD}
        fill="none"
        stroke="transparent"
        strokeWidth={HIT_WIDTH}
        strokeLinecap="round"
        strokeLinejoin="round"
        role="button"
        tabIndex={0}
        aria-label={`Arrow ${snake.id} pointing ${geom.dirLabel}`}
        style={{cursor: 'pointer', outline: 'none'}}
        onClick={(e) => {
          e.stopPropagation();
          onActivate(snake, e.clientX, e.clientY);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const rect = (e.target as Element).getBoundingClientRect();
            onActivate(
              snake,
              rect.left + rect.width / 2,
              rect.top + rect.height / 2,
            );
          }
        }}
      />
    </g>
  );
});

export const SnakeBoard = forwardRef<SnakeBoardHandle, SnakeBoardProps>(
  function SnakeBoard(
    {
      rows,
      cols,
      mask,
      snakes,
      hintSnakeId,
      tutorialHighlightId = null,
      tutorialHighlightKind = null,
      interactive = true,
      reducedMotion = false,
      boardKey,
      onTapSnake,
      onTransformChange,
      testId = 'snake-board',
    },
    ref,
  ) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const animLayerRef = useRef<SVGGElement | null>(null);
    const activeRafsRef = useRef<Set<number>>(new Set());
    const activeBlockedIdsRef = useRef<Set<number>>(new Set());
    const camRafRef = useRef<number | null>(null);
    const suppressTimerRef = useRef<number | null>(null);
    const wheelIdleTimerRef = useRef<number | null>(null);

    // Wait for real ResizeObserver measurement before displaying fitted scale
    const [viewport, setViewport] = useState<{w: number; h: number; ready: boolean}>({
      w: 0,
      h: 0,
      ready: false,
    });
    const [cam, setCam] = useState<CameraState>({zoom: 1, x: 0, y: 0});
    const [isCameraAnimating, setIsCameraAnimating] = useState(false);
    const [isGestureActive, setIsGestureActive] = useState(false);
    const [bumpingIds, setBumpingIds] = useState<number[]>([]);
    const [blockerHighlightIds, setBlockerHighlightIds] = useState<number[]>([]);

    const camRef = useRef<CameraState>(cam);
    camRef.current = cam;

    const viewportRef = useRef(viewport);
    viewportRef.current = viewport;

    const boardW = cols * CELL + PAD * 2;
    const boardH = rows * CELL + PAD * 2;

    // Exact active silhouette bounding box including arrowhead & stroke clearance
    const activeBounds = useMemo(
      () => computeActiveBoardBounds(rows, cols, mask, CELL, PAD, EDGE_ALLOWANCE),
      [rows, cols, mask],
    );
    const activeBoundsRef = useRef(activeBounds);
    activeBoundsRef.current = activeBounds;

    const safePad = viewport.w < 380 ? 10 : 16;

    const fitScale = useMemo(
      () =>
        computeFitScale(
          viewport.w,
          viewport.h,
          activeBounds.width,
          activeBounds.height,
          safePad,
          safePad,
          interactive ? 1.6 : 1.8,
        ),
      [
        viewport.w,
        viewport.h,
        activeBounds.width,
        activeBounds.height,
        safePad,
        interactive,
      ],
    );
    const fitScaleRef = useRef(fitScale);
    fitScaleRef.current = fitScale;

    const fittedCam = useMemo(
      () => computeFittedCamera(boardW, boardH, activeBounds, fitScale),
      [boardW, boardH, activeBounds, fitScale],
    );

    const fittedCamRef = useRef(fittedCam);
    fittedCamRef.current = fittedCam;

    const cancelCameraTransition = useCallback(() => {
      if (camRafRef.current !== null) {
        cancelAnimationFrame(camRafRef.current);
        camRafRef.current = null;
      }
      setIsCameraAnimating(false);
    }, []);

    const clampAgainstCurrentViewport = useCallback((next: CameraState): CameraState => {
      const fitted = fittedCamRef.current;
      const vp = viewportRef.current;
      const bounds = activeBoundsRef.current;
      return clampCameraPan(
        next.zoom,
        next.x,
        next.y,
        vp.w,
        vp.h,
        fitScaleRef.current,
        bounds.width,
        bounds.height,
        fitted.x,
        fitted.y,
        MIN_ZOOM,
        MAX_ZOOM,
      );
    }, []);

    const applyCam = useCallback(
      (next: CameraState) => {
        const fitted = fittedCamRef.current;
        const clamped = clampAgainstCurrentViewport(next);
        camRef.current = clamped;
        setCam(clamped);
        onTransformChange?.(isCameraMovedFromFit(clamped, fitted));
      },
      [clampAgainstCurrentViewport, onTransformChange],
    );

    const animateCameraTo = useCallback(
      (target: CameraState, durationMs = 180) => {
        cancelCameraTransition();
        const clampedTarget = clampAgainstCurrentViewport(target);
        if (reducedMotion || durationMs <= 0) {
          applyCam(clampedTarget);
          return;
        }
        const start = camRef.current;
        const t0 = performance.now();
        setIsCameraAnimating(true);

        const step = (now: number) => {
          const t = Math.min(1, (now - t0) / durationMs);
          const e = easeInOutCubic(t);
          const next: CameraState = {
            zoom: start.zoom + (clampedTarget.zoom - start.zoom) * e,
            x: start.x + (clampedTarget.x - start.x) * e,
            y: start.y + (clampedTarget.y - start.y) * e,
          };
          applyCam(next);
          if (t < 1) {
            camRafRef.current = requestAnimationFrame(step);
          } else {
            camRafRef.current = null;
            setIsCameraAnimating(false);
          }
        };

        camRafRef.current = requestAnimationFrame(step);
      },
      [applyCam, cancelCameraTransition, clampAgainstCurrentViewport, reducedMotion],
    );

    // Measure actual central viewport box synchronously + on resize/orientation change
    useEffect(() => {
      const el = containerRef.current;
      if (!el) return;
      const measure = () => {
        const rect = el.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          setViewport((prev) =>
            prev.ready &&
            Math.abs(prev.w - rect.width) < 0.5 &&
            Math.abs(prev.h - rect.height) < 0.5
              ? prev
              : {w: rect.width, h: rect.height, ready: true},
          );
        }
      };
      measure();
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    }, []);

    // Keep camera fitted when board identity changes or viewport resizes while fitted
    const prevKeyRef = useRef<string | number | undefined>(boardKey);
    const prevFitRef = useRef<{w: number; h: number}>({w: 0, h: 0});

    useEffect(() => {
      if (!viewport.ready) return;
      const keyChanged = prevKeyRef.current !== boardKey;
      const resized =
        Math.abs(prevFitRef.current.w - viewport.w) >= 0.5 ||
        Math.abs(prevFitRef.current.h - viewport.h) >= 0.5;

      prevKeyRef.current = boardKey;
      prevFitRef.current = {w: viewport.w, h: viewport.h};

      if (keyChanged || !resized || !isCameraMovedFromFit(camRef.current, fittedCam)) {
        cancelCameraTransition();
        camRef.current = fittedCam;
        setCam(fittedCam);
        onTransformChange?.(false);
      } else {
        // Re-clamp existing zoom and pan cleanly inside [0.85, 3.0] on viewport resize
        applyCam(camRef.current);
      }
    }, [
      applyCam,
      boardKey,
      cancelCameraTransition,
      fittedCam,
      onTransformChange,
      viewport.h,
      viewport.ready,
      viewport.w,
    ]);

    // Cancel running animations & timers on unmount
    useEffect(() => {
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

    // Native non-passive wheel zoom anchored around pointer position within [0.85, 3.0]
    useEffect(() => {
      const el = containerRef.current;
      if (!el || !interactive) return;

      const handleWheel = (e: WheelEvent) => {
        e.preventDefault();
        cancelCameraTransition();
        setIsGestureActive(true);
        if (wheelIdleTimerRef.current !== null) {
          window.clearTimeout(wheelIdleTimerRef.current);
        }
        wheelIdleTimerRef.current = window.setTimeout(() => {
          wheelIdleTimerRef.current = null;
          setIsGestureActive(false);
        }, 140);

        const rect = el.getBoundingClientRect();
        const anchorX = e.clientX - (rect.left + rect.width / 2);
        const anchorY = e.clientY - (rect.top + rect.height / 2);
        const fitted = fittedCamRef.current;
        const next = computeCursorZoom(
          camRef.current,
          fitted.x,
          fitted.y,
          e.deltaY,
          MIN_ZOOM,
          MAX_ZOOM,
          anchorX,
          anchorY,
        );
        applyCam(next);
      };

      el.addEventListener('wheel', handleWheel, {passive: false});
      return () => el.removeEventListener('wheel', handleWheel);
    }, [applyCam, cancelCameraTransition, interactive]);

    const clearAnimations = useCallback(() => {
      cancelCameraTransition();
      activeRafsRef.current.forEach((id) => cancelAnimationFrame(id));
      activeRafsRef.current.clear();
      activeBlockedIdsRef.current.clear();
      if (animLayerRef.current) {
        while (animLayerRef.current.firstChild) {
          animLayerRef.current.removeChild(animLayerRef.current.firstChild);
        }
      }
      setBumpingIds([]);
      setBlockerHighlightIds([]);
    }, [cancelCameraTransition]);

    const centerOnSnakePreservingZoom = useCallback(
      (snake: SnakeData) => {
        const cur = camRef.current;
        if (cur.zoom <= ZOOM_PAN_THRESHOLD) return;
        let minX = Infinity;
        let maxX = -Infinity;
        let minY = Infinity;
        let maxY = -Infinity;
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
        animateCameraTo({zoom: cur.zoom, x: targetX, y: targetY}, 220);
      },
      [animateCameraTo, boardH, boardW],
    );

    useImperativeHandle(
      ref,
      () => ({
        fitView() {
          // Cancel ongoing camera motion and smoothly/instantly restore zoom 1.0 at center
          animateCameraTo(fittedCamRef.current, 170);
        },

        zoomBy(factor: number) {
          if (!Number.isFinite(factor) || factor <= 0) return;
          cancelCameraTransition();
          const cur = camRef.current;
          const nextZoom = clampCameraZoom(cur.zoom * factor, MIN_ZOOM, MAX_ZOOM);
          const ratio = nextZoom / Math.max(0.01, cur.zoom);
          applyCam({
            zoom: nextZoom,
            x: cur.x * ratio,
            y: cur.y * ratio,
          });
        },

        panToSnake(snake: SnakeData) {
          const cur = camRef.current;
          if (cur.zoom <= ZOOM_PAN_THRESHOLD) return;
          const vp = viewportRef.current;
          const effScale = fitScaleRef.current * cur.zoom;
          let minSX = Infinity;
          let maxSX = -Infinity;
          let minSY = Infinity;
          let maxSY = -Infinity;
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
          const visible =
            maxSX >= margin &&
            minSX <= vp.w - margin &&
            maxSY >= margin &&
            minSY <= vp.h - margin;
          if (!visible) {
            // Preserve current zoom and gently frame the hinted snake into view
            centerOnSnakePreservingZoom(snake);
          }
        },

        clearAnimations,

        isBlockedAnimating(snakeId: number) {
          return activeBlockedIdsRef.current.has(snakeId);
        },

        animateSlitherOut(snake: SnakeData, color: string) {
          const layer = animLayerRef.current;
          if (!layer) return;

          const scale = Math.max(0.3, fitScale * camRef.current.zoom);
          const halfViewW = Math.max(200, viewport.w) / 2 / scale;
          const halfViewH = Math.max(200, viewport.h) / 2 / scale;
          const edgeReach =
            Math.max(halfViewW, halfViewH) +
            Math.max(activeBounds.width, activeBounds.height) * 0.65 +
            60;
          const exitDist = Math.max(CELL * 8, edgeReach);

          // Pure JS path points + exact sampled track (zero temporary measurer DOM node)
          const pts = snake.cells.map((cell) => cellCenter(cell.r, cell.c, CELL, PAD));
          const head = pts[pts.length - 1];
          pts.push({
            x: head.x + snake.dc * exitDist,
            y: head.y + snake.dr * exitDist,
          });
          // Reconstruct extended SVG path string cleanly matching buildExtendedTrackPath
          const track = buildSampledSnakeTrack(snake, CELL, PAD, exitDist, 0.08);
          const extD = (() => {
            const parts: string[] = [`M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`];
            const cornerRadius = CELL * 0.28;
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
              if (len1 < 0.001 || len2 < 0.001) {
                parts.push(`L ${curr.x.toFixed(2)} ${curr.y.toFixed(2)}`);
                continue;
              }
              const u1x = v1x / len1;
              const u1y = v1y / len1;
              const u2x = v2x / len2;
              const u2y = v2y / len2;
              if (u1x * u2x + u1y * u2y > 0.999) {
                parts.push(`L ${curr.x.toFixed(2)} ${curr.y.toFixed(2)}`);
                continue;
              }
              const r = Math.min(cornerRadius, len1 * 0.48, len2 * 0.48);
              parts.push(`L ${(curr.x - u1x * r).toFixed(2)} ${(curr.y - u1y * r).toFixed(2)}`);
              parts.push(
                `Q ${curr.x.toFixed(2)} ${curr.y.toFixed(2)} ${(curr.x + u2x * r).toFixed(2)} ${(curr.y + u2y * r).toFixed(2)}`,
              );
            }
            const last = pts[pts.length - 1];
            parts.push(`L ${last.x.toFixed(2)} ${last.y.toFixed(2)}`);
            return parts.join(' ');
          })();

          const g = document.createElementNS(SVG_NS, 'g');
          g.style.pointerEvents = 'none';

          const extPath = document.createElementNS(SVG_NS, 'path');
          extPath.setAttribute('d', extD);
          extPath.setAttribute('fill', 'none');
          extPath.setAttribute('stroke', color);
          extPath.setAttribute('stroke-width', STROKE_WIDTH.toFixed(2));
          extPath.setAttribute('stroke-linecap', 'round');
          extPath.setAttribute('stroke-linejoin', 'round');

          const headPoly = document.createElementNS(SVG_NS, 'polygon');
          headPoly.setAttribute('points', getArrowheadPolygonPoints(CELL));
          headPoly.setAttribute('fill', color);

          g.appendChild(extPath);
          g.appendChild(headPoly);
          layer.appendChild(g);

          const snakeLen = track.bodyLength;
          const totalLen = track.totalLength;
          const travelDist = Math.max(CELL * 2, totalLen - snakeLen);

          extPath.setAttribute(
            'stroke-dasharray',
            `${snakeLen.toFixed(2)} ${totalLen.toFixed(2)}`,
          );
          extPath.setAttribute('stroke-dashoffset', '0');

          const startPos = evaluateTrackAtDistance(track, Math.min(totalLen, snakeLen));
          headPoly.setAttribute(
            'transform',
            `translate(${startPos.x.toFixed(2)}, ${startPos.y.toFixed(2)}) rotate(${track.headAngleDeg.toFixed(2)})`,
          );

          const duration = reducedMotion
            ? 85
            : getAdaptiveSlitherDurationMs(snake.cells.length);
          const startTime = performance.now();
          let lastFrameTime = startTime;
          let rafId = 0;

          const step = (now: number) => {
            const frameDt = now - lastFrameTime;
            lastFrameTime = now;
            if (frameDt > 0 && frameDt < 120) {
              reportAnimationFrameDelta(frameDt, now);
            }

            const rawT = Math.min(1, (now - startTime) / duration);
            if (reducedMotion) {
              g.setAttribute('opacity', Math.max(0, 1 - rawT).toFixed(3));
            } else {
              // Smooth acceleration along the path with subtle initial tap-scale pop
              const accel = rawT * rawT * (0.38 + 0.62 * rawT);
              const pop =
                rawT < 0.24
                  ? 1 + 0.14 * Math.sin((rawT / 0.24) * Math.PI)
                  : 1;
              const offset = accel * travelDist;
              const headDist = Math.min(totalLen, snakeLen + offset);

              extPath.setAttribute('stroke-dashoffset', (-offset).toFixed(2));
              if (pop !== 1) {
                extPath.setAttribute('stroke-width', (STROKE_WIDTH * pop).toFixed(2));
              } else {
                extPath.setAttribute('stroke-width', STROKE_WIDTH.toFixed(2));
              }

              const p = evaluateTrackAtDistance(track, headDist);
              headPoly.setAttribute(
                'transform',
                `translate(${p.x.toFixed(2)}, ${p.y.toFixed(2)}) rotate(${p.angleDeg.toFixed(2)}) scale(${pop.toFixed(3)})`,
              );

              if (rawT > 0.72) {
                const fade = 1 - (rawT - 0.72) / 0.28;
                g.setAttribute('opacity', Math.max(0, fade).toFixed(3));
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

        animateBlockedBump(
          snake: SnakeData,
          blockerDist: number,
          blockerId: number | null = null,
          onComplete?: () => void,
        ) {
          // Guard against overlapping blocked animations on the same arrow
          if (activeBlockedIdsRef.current.has(snake.id)) {
            return;
          }

          const layer = animLayerRef.current;
          if (!layer) {
            onComplete?.();
            return;
          }

          activeBlockedIdsRef.current.add(snake.id);
          setBumpingIds((prev) =>
            prev.includes(snake.id) ? prev : [...prev, snake.id],
          );
          if (blockerId !== null) {
            setBlockerHighlightIds((prev) =>
              prev.includes(blockerId) ? prev : [...prev, blockerId],
            );
          }

          const maxShift = Math.min(
            CELL * 0.44,
            Math.max(CELL * 0.18, (blockerDist - 0.5) * CELL * 0.52),
          );
          const exitDist = maxShift + CELL * 0.5;
          const track = buildSampledSnakeTrack(snake, CELL, PAD, exitDist, 0.08);
          const snakeLen = track.bodyLength;
          const totalLen = track.totalLength;

          const pts = snake.cells.map((cell) => cellCenter(cell.r, cell.c, CELL, PAD));
          const head = pts[pts.length - 1];
          pts.push({
            x: head.x + snake.dc * exitDist,
            y: head.y + snake.dr * exitDist,
          });
          const extD = (() => {
            const parts: string[] = [`M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`];
            const cornerRadius = CELL * 0.28;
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
              if (len1 < 0.001 || len2 < 0.001) {
                parts.push(`L ${curr.x.toFixed(2)} ${curr.y.toFixed(2)}`);
                continue;
              }
              const u1x = v1x / len1;
              const u1y = v1y / len1;
              const u2x = v2x / len2;
              const u2y = v2y / len2;
              if (u1x * u2x + u1y * u2y > 0.999) {
                parts.push(`L ${curr.x.toFixed(2)} ${curr.y.toFixed(2)}`);
                continue;
              }
              const r = Math.min(cornerRadius, len1 * 0.48, len2 * 0.48);
              parts.push(`L ${(curr.x - u1x * r).toFixed(2)} ${(curr.y - u1y * r).toFixed(2)}`);
              parts.push(
                `Q ${curr.x.toFixed(2)} ${curr.y.toFixed(2)} ${(curr.x + u2x * r).toFixed(2)} ${(curr.y + u2y * r).toFixed(2)}`,
              );
            }
            const last = pts[pts.length - 1];
            parts.push(`L ${last.x.toFixed(2)} ${last.y.toFixed(2)}`);
            return parts.join(' ');
          })();

          const g = document.createElementNS(SVG_NS, 'g');
          g.style.pointerEvents = 'none';

          // Soft red outer glow highlighting the blocked arrow
          const glowPath = document.createElementNS(SVG_NS, 'path');
          glowPath.setAttribute('d', extD);
          glowPath.setAttribute('fill', 'none');
          glowPath.setAttribute('stroke', BOARD_COLORS.blockedGlow);
          glowPath.setAttribute('stroke-width', (STROKE_WIDTH + 9).toFixed(2));
          glowPath.setAttribute('stroke-linecap', 'round');
          glowPath.setAttribute('stroke-linejoin', 'round');

          const extPath = document.createElementNS(SVG_NS, 'path');
          extPath.setAttribute('d', extD);
          extPath.setAttribute('fill', 'none');
          extPath.setAttribute('stroke', BOARD_COLORS.blocked);
          extPath.setAttribute('stroke-width', (STROKE_WIDTH * 1.05).toFixed(2));
          extPath.setAttribute('stroke-linecap', 'round');
          extPath.setAttribute('stroke-linejoin', 'round');

          const headPoly = document.createElementNS(SVG_NS, 'polygon');
          headPoly.setAttribute('points', getArrowheadPolygonPoints(CELL));
          headPoly.setAttribute('fill', BOARD_COLORS.blocked);

          g.appendChild(glowPath);
          g.appendChild(extPath);
          g.appendChild(headPoly);
          layer.appendChild(g);

          const dash = `${snakeLen.toFixed(2)} ${totalLen.toFixed(2)}`;
          glowPath.setAttribute('stroke-dasharray', dash);
          glowPath.setAttribute('stroke-dashoffset', '0');
          extPath.setAttribute('stroke-dasharray', dash);
          extPath.setAttribute('stroke-dashoffset', '0');

          const bumpDuration = reducedMotion ? 110 : BLOCKED_DURATION_MS;
          const startTime = performance.now();
          let lastFrameTime = startTime;
          let rafId = 0;

          const step = (now: number) => {
            const frameDt = now - lastFrameTime;
            lastFrameTime = now;
            if (frameDt > 0 && frameDt < 120) {
              reportAnimationFrameDelta(frameDt, now);
            }

            const rawT = Math.min(1, (now - startTime) / bumpDuration);
            const bumpCurve =
              rawT < 0.38
                ? easeInOutCubic(rawT / 0.38)
                : 1 - easeInOutCubic((rawT - 0.38) / 0.62);

            const offset = reducedMotion ? 0 : bumpCurve * maxShift;
            const headDist = Math.min(totalLen, snakeLen + offset);
            const offsetStr = (-offset).toFixed(2);
            glowPath.setAttribute('stroke-dashoffset', offsetStr);
            extPath.setAttribute('stroke-dashoffset', offsetStr);

            const p = evaluateTrackAtDistance(track, headDist);
            headPoly.setAttribute(
              'transform',
              `translate(${p.x.toFixed(2)}, ${p.y.toFixed(2)}) rotate(${p.angleDeg.toFixed(2)})`,
            );

            if (rawT < 1) {
              rafId = requestAnimationFrame(step);
              activeRafsRef.current.add(rafId);
            } else {
              activeRafsRef.current.delete(rafId);
              activeBlockedIdsRef.current.delete(snake.id);
              g.remove();
              setBumpingIds((prev) => prev.filter((id) => id !== snake.id));
              if (blockerId !== null) {
                setBlockerHighlightIds((prev) =>
                  prev.filter((id) => id !== blockerId),
                );
              }
              onComplete?.();
            }
          };

          rafId = requestAnimationFrame(step);
          activeRafsRef.current.add(rafId);
        },
      }),
      [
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
        viewport.w,
      ],
    );

    // Unified 2-finger pinch-to-zoom + zoomed 1-finger drag panning with 7px tap slop
    const pointersRef = useRef<
      Map<number, {startX: number; startY: number; x: number; y: number; dragged: boolean}>
    >(new Map());
    const dragStartCamRef = useRef<CameraState>({zoom: DEFAULT_ZOOM, x: 0, y: 0});
    const wasMultiTouchRef = useRef(false);
    const pinchRef = useRef<{
      active: boolean;
      dist: number;
      midX: number;
      midY: number;
      startZoom: number;
      startX: number;
      startY: number;
    }>({
      active: false,
      dist: 0,
      midX: 0,
      midY: 0,
      startZoom: DEFAULT_ZOOM,
      startX: 0,
      startY: 0,
    });
    const suppressClickRef = useRef(false);

    // Clear stale touch/pointer state on window blur, hide, or outside pointerup so locks never persist
    useEffect(() => {
      const clearPointers = () => {
        pointersRef.current.clear();
        pinchRef.current.active = false;
        pinchRef.current.dist = 0;
        wasMultiTouchRef.current = false;
        suppressClickRef.current = false;
        setIsGestureActive(false);
      };
      const handleWindowPointerEnd = (e: PointerEvent) => {
        if (!pointersRef.current.has(e.pointerId)) return;
        pointersRef.current.delete(e.pointerId);
        if (pointersRef.current.size < 2) {
          pinchRef.current.active = false;
          pinchRef.current.dist = 0;
        }
        if (pointersRef.current.size === 0) {
          setIsGestureActive(false);
          if (suppressTimerRef.current !== null) {
            window.clearTimeout(suppressTimerRef.current);
          }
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
      window.addEventListener('blur', clearPointers);
      window.addEventListener('pointerup', handleWindowPointerEnd);
      window.addEventListener('pointercancel', handleWindowPointerEnd);
      document.addEventListener('visibilitychange', onVisibility);
      return () => {
        window.removeEventListener('blur', clearPointers);
        window.removeEventListener('pointerup', handleWindowPointerEnd);
        window.removeEventListener('pointercancel', handleWindowPointerEnd);
        document.removeEventListener('visibilitychange', onVisibility);
      };
    }, []);

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!interactive) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      pointersRef.current.set(e.pointerId, {
        startX: e.clientX,
        startY: e.clientY,
        x: e.clientX,
        y: e.clientY,
        dragged: false,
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
          startZoom: clampCameraZoom(camRef.current.zoom, MIN_ZOOM, MAX_ZOOM),
          startX: camRef.current.x,
          startY: camRef.current.y,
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

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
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
          const nextZoom = clampCameraZoom(
            pinchRef.current.startZoom * (dist / pinchRef.current.dist),
            MIN_ZOOM,
            MAX_ZOOM,
          );
          const ratio = nextZoom / Math.max(0.01, pinchRef.current.startZoom);
          const nextX = curMidX - (pinchRef.current.midX - pinchRef.current.startX) * ratio;
          const nextY = curMidY - (pinchRef.current.midY - pinchRef.current.startY) * ratio;
          applyCam({zoom: nextZoom, x: nextX, y: nextY});
          suppressClickRef.current = true;
        }
        return;
      }

      if (pointersRef.current.size === 1 && !wasMultiTouchRef.current) {
        const dx = e.clientX - ptr.startX;
        const dy = e.clientY - ptr.startY;
        const moveDist = Math.hypot(dx, dy);
        if (moveDist > TAP_SLOP_PX) {
          ptr.dragged = true;
          suppressClickRef.current = true;
          if (camRef.current.zoom > ZOOM_PAN_THRESHOLD) {
            cancelCameraTransition();
            setIsGestureActive(true);
            applyCam({
              zoom: camRef.current.zoom,
              x: dragStartCamRef.current.x + dx,
              y: dragStartCamRef.current.y + dy,
            });
          }
        }
      }
    };

    const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
      const ptr = pointersRef.current.get(e.pointerId);
      if (ptr?.dragged) {
        suppressClickRef.current = true;
      }
      pointersRef.current.delete(e.pointerId);

      if (pointersRef.current.size === 1) {
        // Transition from 2-finger pinch to 1 remaining finger without sudden jump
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
          if (suppressTimerRef.current !== null) {
            window.clearTimeout(suppressTimerRef.current);
          }
          suppressTimerRef.current = window.setTimeout(() => {
            suppressTimerRef.current = null;
            suppressClickRef.current = false;
            wasMultiTouchRef.current = false;
          }, 40);
        } else {
          wasMultiTouchRef.current = false;
        }
      }
    };

    const handleActivateSnake = useCallback(
      (snake: SnakeData, clientX: number, clientY: number) => {
        if (suppressClickRef.current || wasMultiTouchRef.current) return;
        onTapSnake(snake, clientX, clientY);
      },
      [onTapSnake],
    );

    const activeDotsPath = useMemo(
      () => buildActiveDotsPath(rows, cols, mask),
      [rows, cols, mask],
    );

    const bumpingSet = useMemo(() => new Set(bumpingIds), [bumpingIds]);
    const blockerSet = useMemo(() => new Set(blockerHighlightIds), [blockerHighlightIds]);

    const arrowPoints = useMemo(() => getArrowheadPolygonPoints(CELL), []);
    const effScale = fitScale * cam.zoom;
    // Apply will-change strictly while animating or actively gesturing so Chromium re-rasterizes SVG crisply on rest
    const isCameraActive = isCameraAnimating || isGestureActive;

    // Detect whether an active hint sits outside the current zoomed viewport
    const offscreenHint = useMemo(() => {
      if (hintSnakeId === null || !viewport.ready || cam.zoom <= ZOOM_PAN_THRESHOLD) {
        return null;
      }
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
      if (
        screenX >= pad &&
        screenX <= viewport.w - pad &&
        screenY >= pad &&
        screenY <= viewport.h - pad
      ) {
        return null;
      }
      const dx = screenX - viewport.w / 2;
      const dy = screenY - viewport.h / 2;
      const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
      const clampedX = Math.max(36, Math.min(viewport.w - 36, screenX));
      const clampedY = Math.max(30, Math.min(viewport.h - 30, screenY));
      return {
        snake: target,
        left: clampedX,
        top: clampedY,
        angleDeg,
      };
    }, [boardH, boardW, cam.x, cam.y, cam.zoom, effScale, hintSnakeId, snakes, viewport.h, viewport.ready, viewport.w]);

    return (
      <div
        ref={containerRef}
        data-testid={testId}
        data-fit-scale={viewport.ready ? fitScale.toFixed(4) : '0'}
        data-zoom={cam.zoom.toFixed(4)}
        data-min-zoom={MIN_ZOOM.toFixed(2)}
        data-max-zoom={MAX_ZOOM.toFixed(2)}
        data-cam-x={cam.x.toFixed(1)}
        data-cam-y={cam.y.toFixed(1)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUpOrCancel}
        onPointerCancel={handlePointerUpOrCancel}
        onContextMenu={(e) => {
          if (interactive) e.preventDefault();
        }}
        className="relative flex h-full w-full items-center justify-center overflow-hidden"
        style={{touchAction: interactive ? 'none' : 'manipulation'}}
      >
        <div
          className={isCameraActive ? 'shrink-0 will-change-transform' : 'shrink-0'}
          style={{
            width: boardW,
            height: boardH,
            opacity: viewport.ready ? 1 : 0,
            transform: `translate3d(${cam.x.toFixed(2)}px, ${cam.y.toFixed(2)}px, 0) scale(${effScale.toFixed(5)})`,
            transformOrigin: 'center center',
          }}
        >
          <svg
            width={boardW}
            height={boardH}
            viewBox={`0 0 ${boardW} ${boardH}`}
            className="block overflow-visible"
            role="img"
            aria-label={`ArrowFlow puzzle with ${snakes.length} remaining arrows`}
          >
            {/* Subtle dot grid collapsed to a single SVG path */}
            <path d={activeDotsPath} fill={BOARD_COLORS.dot} aria-hidden="true" />

            {/* Colorful Vivid arrows (memoized per-snake items) */}
            <g>
              {snakes.map((snake) => (
                <SnakeArrowItem
                  key={snake.id}
                  snake={snake}
                  arrowPoints={arrowPoints}
                  isHinted={hintSnakeId === snake.id}
                  isBumping={bumpingSet.has(snake.id)}
                  isBlocker={blockerSet.has(snake.id)}
                  isTutorialClear={
                    tutorialHighlightId === snake.id &&
                    tutorialHighlightKind === 'clear'
                  }
                  isTutorialBlocked={
                    tutorialHighlightId === snake.id &&
                    tutorialHighlightKind === 'blocked'
                  }
                  reducedMotion={reducedMotion}
                  onActivate={handleActivateSnake}
                />
              ))}
            </g>

            {/* Active slither & blocked-bump animation layer */}
            <g ref={animLayerRef} aria-hidden="true" />
          </svg>
        </div>

        {offscreenHint && (
          <button
            type="button"
            data-testid="hint-offscreen-indicator"
            onClick={(e) => {
              e.stopPropagation();
              centerOnSnakePreservingZoom(offscreenHint.snake);
            }}
            style={{
              left: offscreenHint.left,
              top: offscreenHint.top,
              transform: 'translate(-50%, -50%)',
            }}
            className="absolute z-20 flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-[#F59E0B]/70 bg-[#FFFBEB]/95 px-2.5 text-[11px] font-extrabold text-[#92400E] shadow-[0_6px_18px_rgba(245,158,11,0.28)] backdrop-blur-sm transition-transform hover:scale-105 active:scale-95"
            aria-label="Locate hinted arrow"
          >
            <span>Hint</span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              style={{transform: `rotate(${offscreenHint.angleDeg.toFixed(1)}deg)`}}
              aria-hidden="true"
            >
              <path
                d="M2 6h7M6.5 2.5L10 6l-3.5 3.5"
                fill="none"
                stroke="#B45309"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
      </div>
    );
  },
);
