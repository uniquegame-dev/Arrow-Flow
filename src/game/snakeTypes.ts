export type GamePhase = 'title' | 'playing' | 'victory' | 'gameover';

export interface GridCell {
  r: number;
  c: number;
}

export interface SnakeData {
  id: number;
  /** Ordered from tail (index 0) to head (last index). Minimum length 2. */
  cells: GridCell[];
  /** Unit exit direction vector from second-to-last cell to head cell. */
  dr: number;
  dc: number;
  /** Assigned vivid color index (0..7) chosen to avoid adjacent collisions. */
  colorIndex: number;
}

export interface ShapeDefinition {
  level: number;
  name: string;
  rows: number;
  cols: number;
  mask: boolean[][];
  minTailExtra: number;
  maxTailExtra: number;
  hintText: string | null;
}

export interface MazeSnapshot {
  level: number;
  name: string;
  rows: number;
  cols: number;
  mask: boolean[][];
  snakes: SnakeData[];
  totalSnakes: number;
  fillRatio: number;
  activeCells: number;
  initiallyClearable: number;
  hintText: string | null;
  chapterId?: number;
  seed?: number;
  difficultyScore?: number;
  difficultyTier?: 'Easy' | 'Medium' | 'Hard' | 'Expert' | 'Master';
  dependencyDepth?: number;
}

/** Crisp neutral chrome & semantic feedback colors for Vivid style. */
export const BOARD_COLORS = {
  bg: '#FFFFFF',
  surface: '#F7F9FC',
  text: '#141418',
  textMuted: '#5B6272',
  dot: '#DDE3EE',
  hint: '#10B981',
  hintGlow: 'rgba(16, 185, 129, 0.34)',
  blocked: '#EF4444',
  blockedGlow: 'rgba(239, 68, 68, 0.30)',
  border: '#E5E9F2',
};

/** 8 vibrant, high-contrast colors on crisp white canvas. */
export const VIVID_PALETTE = [
  '#16A34A', // green
  '#EA580C', // orange
  '#0891B2', // cyan
  '#2563EB', // blue
  '#7C3AED', // purple
  '#DC2626', // red
  '#DB2777', // magenta
  '#CA8A04', // gold
];

export const ORTHO_DIRS: ReadonlyArray<{dr: number; dc: number}> = [
  {dr: -1, dc: 0}, // UP
  {dr: 0, dc: 1},  // RIGHT
  {dr: 1, dc: 0},  // DOWN
  {dr: 0, dc: -1}, // LEFT
];

export const MAX_HEARTS = 3;
export const COMBO_RESET_MS = 950;
export const SLITHER_DURATION_MS = 320;
export const BLOCKED_DURATION_MS = 240;
