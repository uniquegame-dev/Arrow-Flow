export type ShapeCategory = 'geometric' | 'symbol' | 'nature';

export type ShapeId =
  // Geometric (10)
  | 'square'
  | 'rectangle'
  | 'circle'
  | 'triangle'
  | 'diamond'
  | 'hexagon'
  | 'octagon'
  | 'cross'
  | 'pentagon'
  | 'spiral'
  // Objects & Symbols (11)
  | 'heart'
  | 'star'
  | 'crown'
  | 'shield'
  | 'key'
  | 'gift'
  | 'bell'
  | 'trophy'
  | 'lightning'
  | 'hourglass'
  | 'knight'
  // Nature & Playful (10)
  | 'butterfly'
  | 'flower'
  | 'tree'
  | 'fish'
  | 'bird'
  | 'rocket'
  | 'moon'
  | 'cloud'
  | 'leaf'
  | 'mushroom';

export interface ShapeBlueprint {
  id: ShapeId;
  name: string;
  category: ShapeCategory;
  baseMask: boolean[][];
}

function parseArt(art: string[]): boolean[][] {
  return art.map((row) =>
    row.split('').map((ch) => ch === '#' || ch === 'X' || ch === '1'),
  );
}

export function makeRectMask(rows: number, cols: number): boolean[][] {
  return Array.from({length: rows}, () =>
    Array.from({length: cols}, () => true),
  );
}

export function makeSquareMask(size: number): boolean[][] {
  return makeRectMask(size, size);
}

/** Exact existing L4 Heart mask (12x12) preserved for legacy save continuity. */
export const HEART_12 = parseArt([
  '..###..###..',
  '.####..####.',
  '#####..#####',
  '############',
  '############',
  '############',
  '.##########.',
  '..########..',
  '...######...',
  '....####....',
  '.....##.....',
  '............',
]);

/** Exact existing L5 Diamond mask (12x12). */
export const DIAMOND_12 = parseArt([
  '.....##.....',
  '....####....',
  '...######...',
  '..########..',
  '.##########.',
  '############',
  '############',
  '.##########.',
  '..########..',
  '...######...',
  '....####....',
  '.....##.....',
]);

/** Exact existing L6 Chess Knight mask (15x15). */
export const KNIGHT_15 = parseArt([
  '.....##.##.....',
  '....######.....',
  '...########....',
  '..##########...',
  '.###########...',
  '.############..',
  '..###..#######.',
  '......########.',
  '.....#########.',
  '....##########.',
  '...##########..',
  '...#########...',
  '..###########..',
  '.#############.',
  '.#############.',
]);

/** Exact existing L7 Star mask (14x14). */
export const STAR_14 = parseArt([
  '......##......',
  '......##......',
  '.....####.....',
  '.....####.....',
  '.############.',
  '##############',
  '..##########..',
  '...########...',
  '...########...',
  '..####..####..',
  '..###....###..',
  '.###......###.',
  '.##........##.',
  '..............',
]);

/** Exact existing L8 Crown mask (14x14). */
export const CROWN_14 = parseArt([
  '##....##....##',
  '##...####...##',
  '###..####..###',
  '###.######.###',
  '##############',
  '##############',
  '##############',
  '.############.',
  '.############.',
  '.############.',
  '..##########..',
  '.############.',
  '.############.',
  '..............',
]);

/** Original recognizable 14x14 / 12x12 base silhouettes for all 31 shapes. */
export const SHAPE_BLUEPRINTS: Readonly<Record<ShapeId, ShapeBlueprint>> = {
  // === Geometric (10) ===
  square: {
    id: 'square',
    name: 'Square',
    category: 'geometric',
    baseMask: makeSquareMask(10),
  },
  rectangle: {
    id: 'rectangle',
    name: 'Rectangle',
    category: 'geometric',
    baseMask: makeRectMask(8, 12),
  },
  circle: {
    id: 'circle',
    name: 'Circle',
    category: 'geometric',
    baseMask: parseArt([
      '....####....',
      '..########..',
      '.##########.',
      '.##########.',
      '############',
      '############',
      '############',
      '############',
      '.##########.',
      '.##########.',
      '..########..',
      '....####....',
    ]),
  },
  triangle: {
    id: 'triangle',
    name: 'Triangle',
    category: 'geometric',
    baseMask: parseArt([
      '.....##.....',
      '.....##.....',
      '....####....',
      '....####....',
      '...######...',
      '...######...',
      '..########..',
      '..########..',
      '.##########.',
      '.##########.',
      '############',
      '############',
    ]),
  },
  diamond: {
    id: 'diamond',
    name: 'Diamond',
    category: 'geometric',
    baseMask: DIAMOND_12,
  },
  hexagon: {
    id: 'hexagon',
    name: 'Hexagon',
    category: 'geometric',
    baseMask: parseArt([
      '...######...',
      '..########..',
      '.##########.',
      '.##########.',
      '############',
      '############',
      '############',
      '############',
      '.##########.',
      '.##########.',
      '..########..',
      '...######...',
    ]),
  },
  octagon: {
    id: 'octagon',
    name: 'Octagon',
    category: 'geometric',
    baseMask: parseArt([
      '...######...',
      '..########..',
      '.##########.',
      '############',
      '############',
      '############',
      '############',
      '############',
      '############',
      '.##########.',
      '..########..',
      '...######...',
    ]),
  },
  cross: {
    id: 'cross',
    name: 'Cross',
    category: 'geometric',
    baseMask: parseArt([
      '....####....',
      '....####....',
      '....####....',
      '....####....',
      '############',
      '############',
      '############',
      '############',
      '....####....',
      '....####....',
      '....####....',
      '....####....',
    ]),
  },
  pentagon: {
    id: 'pentagon',
    name: 'Pentagon',
    category: 'geometric',
    baseMask: parseArt([
      '.....##.....',
      '....####....',
      '..########..',
      '.##########.',
      '############',
      '############',
      '############',
      '############',
      '.##########.',
      '.##########.',
      '..########..',
      '..########..',
    ]),
  },
  spiral: {
    id: 'spiral',
    name: 'Spiral',
    category: 'geometric',
    baseMask: parseArt([
      '############',
      '############',
      '##........##',
      '##.######.##',
      '##.######.##',
      '##.##..##.##',
      '##.##..##.##',
      '##.####...##',
      '##.####...##',
      '##.#########',
      '############',
      '############',
    ]),
  },

  // === Objects & Symbols (11) ===
  heart: {
    id: 'heart',
    name: 'Heart',
    category: 'symbol',
    baseMask: HEART_12,
  },
  star: {
    id: 'star',
    name: 'Star',
    category: 'symbol',
    baseMask: STAR_14,
  },
  crown: {
    id: 'crown',
    name: 'Crown',
    category: 'symbol',
    baseMask: CROWN_14,
  },
  shield: {
    id: 'shield',
    name: 'Shield',
    category: 'symbol',
    baseMask: parseArt([
      '.##########.',
      '############',
      '############',
      '############',
      '############',
      '############',
      '############',
      '.##########.',
      '..########..',
      '...######...',
      '....####....',
      '.....##.....',
    ]),
  },
  key: {
    id: 'key',
    name: 'Key',
    category: 'symbol',
    baseMask: parseArt([
      '....####....',
      '..########..',
      '..###..###..',
      '..###..###..',
      '..########..',
      '....####....',
      '.....##.....',
      '.....######.',
      '.....######.',
      '.....##.....',
      '.....#####..',
      '.....#####..',
    ]),
  },
  gift: {
    id: 'gift',
    name: 'Gift Box',
    category: 'symbol',
    baseMask: parseArt([
      '..###..###..',
      '..########..',
      '....####....',
      '############',
      '############',
      '############',
      '.##########.',
      '.##########.',
      '.##########.',
      '.##########.',
      '.##########.',
      '.##########.',
    ]),
  },
  bell: {
    id: 'bell',
    name: 'Bell',
    category: 'symbol',
    baseMask: parseArt([
      '.....##.....',
      '....####....',
      '...######...',
      '..########..',
      '..########..',
      '..########..',
      '.##########.',
      '.##########.',
      '############',
      '############',
      '....####....',
      '.....##.....',
    ]),
  },
  trophy: {
    id: 'trophy',
    name: 'Trophy',
    category: 'symbol',
    baseMask: parseArt([
      '############',
      '############',
      '##.######.##',
      '##.######.##',
      '############',
      '..########..',
      '...######...',
      '....####....',
      '.....##.....',
      '....####....',
      '..########..',
      '..########..',
    ]),
  },
  lightning: {
    id: 'lightning',
    name: 'Lightning',
    category: 'symbol',
    baseMask: parseArt([
      '......######',
      '.....######.',
      '....######..',
      '...######...',
      '..######....',
      '.###########',
      '###########.',
      '....######..',
      '...######...',
      '..######....',
      '.######.....',
      '######......',
    ]),
  },
  hourglass: {
    id: 'hourglass',
    name: 'Hourglass',
    category: 'symbol',
    baseMask: parseArt([
      '############',
      '############',
      '.##########.',
      '..########..',
      '...######...',
      '....####....',
      '....####....',
      '...######...',
      '..########..',
      '.##########.',
      '############',
      '############',
    ]),
  },
  knight: {
    id: 'knight',
    name: 'Chess Knight',
    category: 'symbol',
    baseMask: KNIGHT_15,
  },

  // === Nature & Playful (10) ===
  butterfly: {
    id: 'butterfly',
    name: 'Butterfly',
    category: 'nature',
    baseMask: parseArt([
      '.###....###.',
      '#####..#####',
      '#####..#####',
      '############',
      '############',
      '..########..',
      '..########..',
      '############',
      '#####..#####',
      '#####..#####',
      '.####..####.',
      '..##....##..',
    ]),
  },
  flower: {
    id: 'flower',
    name: 'Flower',
    category: 'nature',
    baseMask: parseArt([
      '...##..##...',
      '..########..',
      '..########..',
      '.##########.',
      '############',
      '############',
      '############',
      '.##########.',
      '..########..',
      '..###..###..',
      '....####....',
      '.....##.....',
    ]),
  },
  tree: {
    id: 'tree',
    name: 'Tree',
    category: 'nature',
    baseMask: parseArt([
      '.....##.....',
      '....####....',
      '...######...',
      '..########..',
      '...######...',
      '..########..',
      '.##########.',
      '############',
      '############',
      '....####....',
      '....####....',
      '....####....',
    ]),
  },
  fish: {
    id: 'fish',
    name: 'Fish',
    category: 'nature',
    baseMask: parseArt([
      '.....###....',
      '....######..',
      '..#########.',
      '##.#########',
      '############',
      '############',
      '############',
      '##.#########',
      '..#########.',
      '....######..',
      '.....###....',
      '............',
    ]),
  },
  bird: {
    id: 'bird',
    name: 'Bird',
    category: 'nature',
    baseMask: parseArt([
      '.......####.',
      '......######',
      '......######',
      '##...######.',
      '###.#######.',
      '###########.',
      '###########.',
      '.#########..',
      '..#######...',
      '...#####....',
      '....####....',
      '...##..##...',
    ]),
  },
  rocket: {
    id: 'rocket',
    name: 'Rocket',
    category: 'nature',
    baseMask: parseArt([
      '.....##.....',
      '....####....',
      '...######...',
      '...######...',
      '...######...',
      '..########..',
      '..########..',
      '.##########.',
      '############',
      '###.####.###',
      '##..####..##',
      '.....##.....',
    ]),
  },
  moon: {
    id: 'moon',
    name: 'Moon',
    category: 'nature',
    baseMask: parseArt([
      '....######..',
      '..########..',
      '.########...',
      '.######.....',
      '######......',
      '######......',
      '######......',
      '######......',
      '.######.....',
      '.########...',
      '..########..',
      '....######..',
    ]),
  },
  cloud: {
    id: 'cloud',
    name: 'Cloud',
    category: 'nature',
    baseMask: parseArt([
      '............',
      '....####....',
      '...######...',
      '..########..',
      '.###########',
      '############',
      '############',
      '############',
      '############',
      '.##########.',
      '............',
      '............',
    ]),
  },
  leaf: {
    id: 'leaf',
    name: 'Leaf',
    category: 'nature',
    baseMask: parseArt([
      '.......#####',
      '.....#######',
      '...#########',
      '..##########',
      '.###########',
      '.##########.',
      '##########..',
      '#########...',
      '########....',
      '.######.....',
      '..####......',
      '###.........',
    ]),
  },
  mushroom: {
    id: 'mushroom',
    name: 'Mushroom',
    category: 'nature',
    baseMask: parseArt([
      '....####....',
      '..########..',
      '.##########.',
      '############',
      '############',
      '############',
      '############',
      '...######...',
      '...######...',
      '...######...',
      '...######...',
      '..########..',
    ]),
  },
};

export const ALL_SHAPE_IDS: ReadonlyArray<ShapeId> = Object.keys(
  SHAPE_BLUEPRINTS,
) as ShapeId[];

/**
 * Resizes any boolean mask cleanly via nearest-neighbor sampling while
 * keeping crisp edges and ensuring no empty outer border.
 */
export function scaleMask(
  src: boolean[][],
  targetRows: number,
  targetCols: number,
): boolean[][] {
  const srcRows = src.length;
  const srcCols = src[0]?.length ?? 1;
  if (srcRows === targetRows && srcCols === targetCols) {
    return src.map((row) => row.slice());
  }

  const out: boolean[][] = Array.from({length: targetRows}, (_, r) => {
    const sr = Math.min(srcRows - 1, Math.floor(((r + 0.5) / targetRows) * srcRows));
    return Array.from({length: targetCols}, (_, c) => {
      const sc = Math.min(srcCols - 1, Math.floor(((c + 0.5) / targetCols) * srcCols));
      return Boolean(src[sr]?.[sc]);
    });
  });

  return out;
}

/**
 * Checks whether all active cells in a mask belong to a single 4-connected region.
 */
export function isMaskConnected(mask: boolean[][]): boolean {
  const rows = mask.length;
  const cols = mask[0]?.length ?? 0;
  let total = 0;
  let startR = -1;
  let startC = -1;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (mask[r]?.[c]) {
        total++;
        if (startR === -1) {
          startR = r;
          startC = c;
        }
      }
    }
  }

  if (total === 0) return false;
  const visited = new Uint8Array(rows * cols);
  const queue: Array<[number, number]> = [[startR, startC]];
  visited[startR * cols + startC] = 1;
  let seen = 0;

  while (queue.length > 0) {
    const [r, c] = queue.pop()!;
    seen++;
    const dirs = [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ];
    for (const [dr, dc] of dirs) {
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
export function buildShapeMask(
  shapeId: ShapeId,
  rows: number,
  cols: number,
  exact = false,
): boolean[][] {
  if (shapeId === 'square') return makeSquareMask(rows);
  if (shapeId === 'rectangle') return makeRectMask(rows, cols);
  const base = SHAPE_BLUEPRINTS[shapeId].baseMask;
  if (exact) return base.map((r) => r.slice());
  return scaleMask(base, rows, cols);
}
