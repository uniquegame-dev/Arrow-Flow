import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_ZOOM,
  MAX_ZOOM,
  MIN_ZOOM,
  clampCameraPan,
  clampCameraState,
  clampCameraZoom,
  computeActiveBoardBounds,
  computeCursorZoom,
  computeFitScale,
  computeFittedCamera,
  isCameraMovedFromFit,
} from './camera';
import {getShapeDefinition} from './shapes';

test('camera zoom constants enforce Phase 08.1 normalized range [0.85, 3.0]', () => {
  assert.equal(MIN_ZOOM, 0.85);
  assert.equal(DEFAULT_ZOOM, 1.0);
  assert.equal(MAX_ZOOM, 3.0);
});

test('clampCameraZoom clamps above 3.0, below 0.85, and guards invalid numbers', () => {
  assert.equal(clampCameraZoom(3.01), 3.0);
  assert.equal(clampCameraZoom(5.5), 3.0);
  assert.equal(clampCameraZoom(100), 3.0);
  assert.equal(clampCameraZoom(2.25), 2.25);
  assert.equal(clampCameraZoom(0.84), 0.85);
  assert.equal(clampCameraZoom(0.5), 0.85);
  assert.equal(clampCameraZoom(-2), 0.85);
  assert.equal(clampCameraZoom(Number.NaN), 1.0);
  assert.equal(clampCameraZoom(Number.POSITIVE_INFINITY), 1.0);
  assert.equal(clampCameraZoom(Number.NEGATIVE_INFINITY), 1.0);
  assert.equal(clampCameraZoom(0.92), 0.92);
});

test('computeActiveBoardBounds trims empty silhouette rows and includes arrowhead clearance', () => {
  const heart = getShapeDefinition(4); // 12x12 with bottom row empty
  const cell = 40;
  const pad = 24;
  const allowance = 9.6;
  const fullBoardH = heart.rows * cell + pad * 2;
  const bounds = computeActiveBoardBounds(
    heart.rows,
    heart.cols,
    heart.mask,
    cell,
    pad,
    allowance,
  );

  // Heart bottom row is empty, so active bounds centerY sits above full board center
  assert.ok(bounds.centerY < fullBoardH / 2);
  assert.ok(bounds.width > 0 && bounds.height > 0);
  // Active box must include stroke/arrowhead allowance outside cell grid
  assert.ok(bounds.minX < pad);
});

test('computeFitScale fits small squares, large squares, and custom silhouettes across portrait & landscape', () => {
  const viewports = [
    [320, 420],
    [360, 480],
    [390, 680],
    [768, 860],
    [844, 290], // landscape mobile
    [1280, 560],
    [1440, 740],
    [1920, 920],
  ];

  for (const lv of [1, 3, 4, 6, 8, 12]) {
    const shape = getShapeDefinition(lv);
    const bounds = computeActiveBoardBounds(
      shape.rows,
      shape.cols,
      shape.mask,
      40,
      24,
      9.6,
    );

    for (const [vw, vh] of viewports) {
      const safePad = vw < 380 ? 10 : 16;
      const scale = computeFitScale(vw, vh, bounds.width, bounds.height, safePad, safePad, 1.6);
      const renderedW = bounds.width * scale;
      const renderedH = bounds.height * scale;

      assert.ok(
        renderedW <= vw - safePad * 2 + 0.01,
        `L${lv} width ${renderedW} clipped viewport ${vw}`,
      );
      assert.ok(
        renderedH <= vh - safePad * 2 + 0.01,
        `L${lv} height ${renderedH} clipped viewport ${vh}`,
      );
    }
  }
});

test('computeFittedCamera centers silhouette bounds and isCameraMovedFromFit detects zoom or pan change', () => {
  const heart = getShapeDefinition(4);
  const boardW = heart.cols * 40 + 48;
  const boardH = heart.rows * 40 + 48;
  const bounds = computeActiveBoardBounds(heart.rows, heart.cols, heart.mask, 40, 24, 9.6);
  const fitScale = computeFitScale(390, 600, bounds.width, bounds.height, 16, 16, 1.6);
  const fitted = computeFittedCamera(boardW, boardH, bounds, fitScale);

  assert.equal(fitted.zoom, 1.0);
  assert.equal(isCameraMovedFromFit(fitted, fitted), false);
  assert.equal(isCameraMovedFromFit({...fitted, zoom: 0.99}, fitted), false);
  assert.equal(isCameraMovedFromFit({...fitted, zoom: 0.85}, fitted), true);
  assert.equal(isCameraMovedFromFit({...fitted, zoom: 1.5}, fitted), true);
  assert.equal(isCameraMovedFromFit({...fitted, zoom: 3.0}, fitted), true);
  assert.equal(isCameraMovedFromFit({...fitted, x: fitted.x + 25}, fitted), true);
});

test('mouse-wheel zoom reaches MAX_ZOOM 3.0, MIN_ZOOM 0.85, and recenters cleanly at fit scale', () => {
  const fitted = {zoom: 1.0, x: 4, y: 12};

  // Repeated zoom-in ticks reach and stop strictly at 3.0
  let cam = {...fitted};
  for (let i = 0; i < 25; i++) {
    cam = computeCursorZoom(cam, fitted.x, fitted.y, -120, MIN_ZOOM, MAX_ZOOM, 0, 0);
  }
  assert.equal(cam.zoom, 3.0);

  // Repeated zoom-out ticks reach and stop strictly at 0.85 centered cleanly
  for (let i = 0; i < 40; i++) {
    cam = computeCursorZoom(cam, fitted.x, fitted.y, 120, MIN_ZOOM, MAX_ZOOM, 0, 0);
  }
  assert.equal(cam.zoom, 0.85);
  assert.ok(Math.abs(cam.x - fitted.x * 0.85) < 0.001);
  assert.ok(Math.abs(cam.y - fitted.y * 0.85) < 0.001);
});

test('clampCameraPan locks pan when zoomed <= 1.005 and allows bounded panning when zoomed in', () => {
  // When zoom <= 1.005, extreme pan offsets snap cleanly to centered origin
  const atFit = clampCameraPan(
    1.0,
    500,
    -500,
    390,
    600,
    0.8,
    400,
    400,
    3.5,
    12.25,
  );
  assert.equal(atFit.zoom, 1.0);
  assert.equal(atFit.x, 3.5);
  assert.equal(atFit.y, 12.25);

  // When zoomed to 2.5x on a 400x400 board at fitScale 0.8 => rendered 800x800 in 390x600 viewport
  // maxPanX = (800 - 390) / 2 + 24 = 229, maxPanY = (800 - 600) / 2 + 24 = 124
  const zoomedPan = clampCameraPan(
    2.5,
    99999,
    -99999,
    390,
    600,
    0.8,
    400,
    400,
    3.5,
    12.25,
  );
  assert.equal(zoomedPan.zoom, 2.5);
  assert.ok(Math.abs(zoomedPan.x - (3.5 * 2.5 + 229)) < 0.01);
  assert.ok(Math.abs(zoomedPan.y - (12.25 * 2.5 - 124)) < 0.01);

  const clampedLow = clampCameraState(0.1, 3.5, 12.25);
  assert.equal(clampedLow.zoom, 0.85);
  assert.equal(clampedLow.x, 3.5);
  assert.equal(clampedLow.y, 12.25);
});
