import {DifficultyTier} from './difficulty';
import {CAMPAIGN_SEEDS} from './campaignSeeds';
import {SHAPE_BLUEPRINTS, ShapeId, buildShapeMask} from './shapeLibrary';

export const CAMPAIGN_TOTAL_LEVELS = 100;
export const LEVELS_PER_CHAPTER = 20;

export interface ChapterDefinition {
  id: number;
  name: string;
  difficulty: DifficultyTier;
  startLevel: number;
  endLevel: number;
  accentColor: string;
  accentSoft: string;
  targetClearableRange: [number, number];
}

export const CHAPTERS: ReadonlyArray<ChapterDefinition> = [
  {
    id: 1,
    name: 'First Steps',
    difficulty: 'Easy',
    startLevel: 1,
    endLevel: 20,
    accentColor: '#10B981',
    accentSoft: '#ECFDF5',
    targetClearableRange: [0.28, 0.52],
  },
  {
    id: 2,
    name: 'Twisted Paths',
    difficulty: 'Medium',
    startLevel: 21,
    endLevel: 40,
    accentColor: '#2563EB',
    accentSoft: '#EFF6FF',
    targetClearableRange: [0.18, 0.36],
  },
  {
    id: 3,
    name: 'Color Labyrinth',
    difficulty: 'Hard',
    startLevel: 41,
    endLevel: 60,
    accentColor: '#EA580C',
    accentSoft: '#FFF7ED',
    targetClearableRange: [0.12, 0.27],
  },
  {
    id: 4,
    name: 'Maze Master',
    difficulty: 'Expert',
    startLevel: 61,
    endLevel: 80,
    accentColor: '#7C3AED',
    accentSoft: '#F5F3FF',
    targetClearableRange: [0.08, 0.2],
  },
  {
    id: 5,
    name: 'Ultimate Escape',
    difficulty: 'Master',
    startLevel: 81,
    endLevel: 100,
    accentColor: '#DB2777',
    accentSoft: '#FDF2F8',
    targetClearableRange: [0.05, 0.16],
  },
];

export interface CampaignLevelSpec {
  level: number;
  chapterId: number;
  difficulty: DifficultyTier;
  shapeId: ShapeId;
  name: string;
  rows: number;
  cols: number;
  exactMask: boolean;
  minTailExtra: number;
  maxTailExtra: number;
  chainWeightScale: number;
  turnBonusScale: number;
  blockerExponent: number;
  targetClearableRatio: number;
  targetScore: number;
  seed: number;
  isMilestone: boolean;
  isRecovery: boolean;
  hintText: string | null;
}

/** Curated sequence of 100 shapes preserving L1-L8 original identities with high variety across all 31 silhouettes. */
const SHAPE_SEQUENCE: ReadonlyArray<ShapeId> = [
  // Ch 1: First Steps (1–20) — L1-L8 exact legacy identities preserved
  'square',    // 1  (6x6)
  'square',    // 2  (8x8)
  'square',    // 3  (10x10)
  'heart',     // 4  (12x12)
  'diamond',   // 5  (12x12) — milestone
  'knight',    // 6  (15x15)
  'star',      // 7  (14x14)
  'crown',     // 8  (14x14)
  'rectangle', // 9
  'circle',    // 10 — milestone
  'triangle',  // 11
  'cross',     // 12
  'cloud',     // 13
  'moon',      // 14
  'hexagon',   // 15 — milestone
  'leaf',      // 16
  'mushroom',  // 17
  'pentagon',  // 18
  'flower',    // 19
  'gift',      // 20 — milestone finale

  // Ch 2: Twisted Paths (21–40)
  'octagon',   // 21
  'fish',      // 22
  'bell',      // 23
  'shield',    // 24
  'butterfly', // 25 — milestone
  'key',       // 26
  'tree',      // 27
  'rectangle', // 28
  'lightning', // 29
  'hourglass', // 30 — milestone
  'heart',     // 31
  'diamond',   // 32
  'bird',      // 33
  'rocket',    // 34
  'trophy',    // 35 — milestone
  'spiral',    // 36
  'hexagon',   // 37
  'circle',    // 38
  'triangle',  // 39
  'star',      // 40 — milestone finale

  // Ch 3: Color Labyrinth (41–60)
  'cross',     // 41
  'flower',    // 42
  'shield',    // 43
  'mushroom',  // 44
  'knight',    // 45 — milestone
  'cloud',     // 46
  'pentagon',  // 47
  'leaf',      // 48
  'gift',      // 49
  'crown',     // 50 — milestone
  'moon',      // 51
  'octagon',   // 52
  'key',       // 53
  'fish',      // 54
  'butterfly', // 55 — milestone
  'bell',      // 56
  'tree',      // 57
  'lightning', // 58
  'bird',      // 59
  'spiral',    // 60 — milestone finale

  // Ch 4: Maze Master (61–80)
  'hexagon',   // 61
  'hourglass', // 62
  'rocket',    // 63
  'diamond',   // 64
  'trophy',    // 65 — milestone
  'heart',     // 66
  'rectangle', // 67
  'mushroom',  // 68
  'shield',    // 69
  'knight',    // 70 — milestone
  'flower',    // 71
  'pentagon',  // 72
  'butterfly', // 73
  'bell',      // 74
  'star',      // 75 — milestone
  'cross',     // 76
  'leaf',      // 77
  'octagon',   // 78
  'key',       // 79
  'crown',     // 80 — milestone finale

  // Ch 5: Ultimate Escape (81–100)
  'spiral',    // 81
  'fish',      // 82
  'lightning', // 83
  'cloud',     // 84
  'hourglass', // 85 — milestone
  'tree',      // 86
  'rocket',    // 87
  'bird',      // 88
  'gift',      // 89
  'butterfly', // 90 — milestone
  'moon',      // 91
  'diamond',   // 92
  'shield',    // 93
  'hexagon',   // 94
  'knight',    // 95 — milestone
  'flower',    // 96
  'star',      // 97
  'crown',     // 98
  'spiral',    // 99
  'trophy',    // 100 — Grand Campaign Finale!
];

function computeLevelDims(
  level: number,
  chapterId: number,
  shapeId: ShapeId,
  isMilestone: boolean,
  isRecovery: boolean,
): {rows: number; cols: number; exactMask: boolean} {
  // Preserve exact L1-L8 legacy masks and dimensions for save continuity
  if (level === 1) return {rows: 6, cols: 6, exactMask: true};
  if (level === 2) return {rows: 8, cols: 8, exactMask: true};
  if (level === 3) return {rows: 10, cols: 10, exactMask: true};
  if (level === 4) return {rows: 12, cols: 12, exactMask: true};
  if (level === 5) return {rows: 12, cols: 12, exactMask: true};
  if (level === 6) return {rows: 15, cols: 15, exactMask: true};
  if (level === 7) return {rows: 14, cols: 14, exactMask: true};
  if (level === 8) return {rows: 14, cols: 14, exactMask: true};

  const localIdx = (level - 1) % LEVELS_PER_CHAPTER; // 0..19
  const progress = localIdx / (LEVELS_PER_CHAPTER - 1); // 0..1

  let size: number;
  if (chapterId === 1) {
    // 7x7 to 9x9 (gentle, readable early shapes)
    size = isMilestone ? 9 : localIdx < 12 ? 8 : 9;
    if (isRecovery) size = 7;
  } else if (chapterId === 2) {
    // 9x9 to 12x12
    size = Math.round(9 + progress * 3);
    if (isRecovery) size = Math.max(9, size - 1);
    if (isMilestone) size = Math.min(12, size + 1);
  } else if (chapterId === 3) {
    // 11x11 to 14x14
    size = Math.round(11 + progress * 3);
    if (isRecovery) size = Math.max(11, size - 1);
    if (isMilestone) size = Math.min(14, size + 1);
  } else if (chapterId === 4) {
    // 13x13 to 16x16 (readable on 320px+ phones; max 17 on milestone finale)
    size = Math.round(13 + progress * 3);
    if (isRecovery) size = Math.max(12, size - 1);
    if (isMilestone && level === 80) size = 16;
  } else {
    // Ch 5: 14x14 to 18x18 (Level 100 trophy finale at 18x18 for strong mobile readability)
    size = Math.round(14 + progress * 3.5);
    if (isRecovery) size = Math.max(14, size - 1);
    if (level === 100) size = 18;
    else size = Math.min(17, size);
  }

  if (shapeId === 'rectangle') {
    const rows = Math.max(6, size - 2);
    const cols = Math.min(20, size + 1);
    return {rows, cols, exactMask: false};
  }

  // Keep spiral slightly roomier so its inner arm has clean cell width
  if (shapeId === 'spiral') {
    const spiralSize = Math.max(12, Math.min(18, size));
    return {rows: spiralSize, cols: spiralSize, exactMask: false};
  }

  return {rows: size, cols: size, exactMask: false};
}

function buildCampaignSpecs(): CampaignLevelSpec[] {
  const specs: CampaignLevelSpec[] = [];

  for (let level = 1; level <= CAMPAIGN_TOTAL_LEVELS; level++) {
    const chapterId = Math.floor((level - 1) / LEVELS_PER_CHAPTER) + 1;
    const chapter = CHAPTERS[chapterId - 1];
    const localIdx = (level - 1) % LEVELS_PER_CHAPTER; // 0..19
    const localProgress = localIdx / (LEVELS_PER_CHAPTER - 1);

    const isMilestone = level % 5 === 0 || level === 100;
    // Gentle recovery dip inside each chapter after major milestones (e.g. L11, L16, L26, L31...)
    const isRecovery =
      level > 10 &&
      !isMilestone &&
      (localIdx === 10 || localIdx === 15);

    const shapeId = SHAPE_SEQUENCE[level - 1];
    const {rows, cols, exactMask} = computeLevelDims(
      level,
      chapterId,
      shapeId,
      isMilestone,
      isRecovery,
    );

    const blueprint = SHAPE_BLUEPRINTS[shapeId];
    let name: string;
    if (level === 1) name = 'Square 6×6';
    else if (level === 2) name = 'Square 8×8';
    else if (level === 3) name = 'Square 10×10';
    else if (level <= 8) name = blueprint.name;
    else if (level === 100) name = 'Grand Trophy';
    else name = blueprint.name;

    // Gradual length, turn, and dependency tuning per chapter
    let minTailExtra = 2;
    let maxTailExtra = 4;
    let chainWeightScale = 0.25;
    let turnBonusScale = 0.55;
    let blockerExponent = 0.75;
    let targetClearableRatio = 0.44;
    let targetScore = 18;

    if (chapterId === 1) {
      minTailExtra = 2;
      maxTailExtra = 4 + Math.floor(localProgress * 2.5);
      chainWeightScale = 0.25 + localProgress * 0.35;
      turnBonusScale = 0.5 + localProgress * 0.35;
      blockerExponent = 0.6 + localProgress * 0.35;
      targetClearableRatio = 0.45 - localProgress * 0.12;
      targetScore = 14 + localProgress * 12;
    } else if (chapterId === 2) {
      minTailExtra = 2 + (localProgress > 0.4 ? 1 : 0);
      maxTailExtra = 6 + Math.round(localProgress * 2.5);
      chainWeightScale = 0.8 + localProgress * 0.5;
      turnBonusScale = 0.85 + localProgress * 0.35;
      blockerExponent = 1.05 + localProgress * 0.35;
      targetClearableRatio = 0.31 - localProgress * 0.09;
      targetScore = 30 + localProgress * 14;
    } else if (chapterId === 3) {
      minTailExtra = 3 + (localProgress > 0.5 ? 1 : 0);
      maxTailExtra = 8 + Math.round(localProgress * 3);
      chainWeightScale = 1.35 + localProgress * 0.6;
      turnBonusScale = 1.15 + localProgress * 0.35;
      blockerExponent = 1.45 + localProgress * 0.35;
      targetClearableRatio = 0.22 - localProgress * 0.07;
      targetScore = 47 + localProgress * 14;
    } else if (chapterId === 4) {
      minTailExtra = 4;
      maxTailExtra = 10 + Math.round(localProgress * 3);
      chainWeightScale = 1.9 + localProgress * 0.65;
      turnBonusScale = 1.35 + localProgress * 0.35;
      blockerExponent = 1.85 + localProgress * 0.35;
      targetClearableRatio = 0.15 - localProgress * 0.04;
      targetScore = 64 + localProgress * 13;
    } else {
      minTailExtra = 4 + (localProgress > 0.5 ? 1 : 0);
      maxTailExtra = 11 + Math.round(localProgress * 4);
      chainWeightScale = 2.4 + localProgress * 0.7;
      turnBonusScale = 1.5 + localProgress * 0.35;
      blockerExponent = 2.25 + localProgress * 0.45;
      targetClearableRatio = 0.12 - localProgress * 0.04;
      targetScore = 79 + localProgress * 14;
    }

    if (isRecovery) {
      chainWeightScale *= 0.78;
      blockerExponent = Math.max(0.65, blockerExponent - 0.25);
      targetClearableRatio = Math.min(0.48, targetClearableRatio + 0.06);
      targetScore = Math.max(10, targetScore - 4.5);
    } else if (isMilestone) {
      chainWeightScale *= 1.18;
      blockerExponent += 0.15;
      targetClearableRatio = Math.max(0.05, targetClearableRatio - 0.025);
      targetScore = Math.min(96, targetScore + 3);
    }

    // Exact L1-L8 legacy tail limits
    if (level === 1) { minTailExtra = 2; maxTailExtra = 4; blockerExponent = 1.0; }
    else if (level === 2) { minTailExtra = 2; maxTailExtra = 6; blockerExponent = 1.0; }
    else if (level === 3) { minTailExtra = 3; maxTailExtra = 8; blockerExponent = 1.0; }
    else if (level === 4) { minTailExtra = 3; maxTailExtra = 8; blockerExponent = 1.0; }
    else if (level === 5) { minTailExtra = 3; maxTailExtra = 9; blockerExponent = 1.0; }
    else if (level === 6) { minTailExtra = 3; maxTailExtra = 10; blockerExponent = 1.0; }
    else if (level === 7) { minTailExtra = 3; maxTailExtra = 10; blockerExponent = 1.0; }
    else if (level === 8) { minTailExtra = 3; maxTailExtra = 10; blockerExponent = 1.0; }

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
      seed: CAMPAIGN_SEEDS[level] ?? ((Math.imul(level, 2654435761) + 1315423911) >>> 0),
      isMilestone,
      isRecovery,
      hintText: level === 1 ? 'Tap arrows whose head has a clear path out' : null,
    });
  }

  return specs;
}

export const CAMPAIGN_LEVELS: ReadonlyArray<CampaignLevelSpec> = buildCampaignSpecs();

export function getCampaignLevelSpec(level: number): CampaignLevelSpec {
  const safe = Math.max(1, Math.min(CAMPAIGN_TOTAL_LEVELS, Math.floor(level)));
  return CAMPAIGN_LEVELS[safe - 1];
}

export function getChapterForLevel(level: number): ChapterDefinition {
  const safe = Math.max(1, Math.min(CAMPAIGN_TOTAL_LEVELS, Math.floor(level)));
  const id = Math.floor((safe - 1) / LEVELS_PER_CHAPTER);
  return CHAPTERS[Math.max(0, Math.min(CHAPTERS.length - 1, id))];
}

export function getChapterLevels(chapterId: number): CampaignLevelSpec[] {
  const safe = Math.max(1, Math.min(CHAPTERS.length, Math.floor(chapterId)));
  const ch = CHAPTERS[safe - 1];
  return CAMPAIGN_LEVELS.slice(ch.startLevel - 1, ch.endLevel);
}

/** Cached masks per level so thumbnails & gameplay never rebuild identical masks repeatedly. */
const maskCache = new Map<number, boolean[][]>();

export function getCampaignMask(level: number): boolean[][] {
  const spec = getCampaignLevelSpec(level);
  const cached = maskCache.get(spec.level);
  if (cached) return cached;
  const mask = buildShapeMask(spec.shapeId, spec.rows, spec.cols, spec.exactMask);
  maskCache.set(spec.level, mask);
  return mask;
}
