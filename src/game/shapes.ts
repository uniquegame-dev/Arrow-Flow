import {
  CAMPAIGN_LEVELS,
  CAMPAIGN_TOTAL_LEVELS,
  getCampaignLevelSpec,
  getCampaignMask,
} from './campaign';
import {ShapeDefinition} from './snakeTypes';

export function trimEmptyRowsCols(mask: boolean[][]): boolean[][] {
  let minR = mask.length;
  let maxR = -1;
  let minC = mask[0]?.length ?? 0;
  let maxC = -1;

  for (let r = 0; r < mask.length; r++) {
    for (let c = 0; c < mask[r].length; c++) {
      if (mask[r][c]) {
        if (r < minR) minR = r;
        if (r > maxR) maxR = r;
        if (c < minC) minC = c;
        if (c > maxC) maxC = c;
      }
    }
  }
  if (maxR < minR) return mask;
  return mask.slice(minR, maxR + 1).map((row) => row.slice(minC, maxC + 1));
}

export function countMaskCells(mask: boolean[][]): number {
  let total = 0;
  for (let r = 0; r < mask.length; r++) {
    for (let c = 0; c < mask[r].length; c++) {
      if (mask[r][c]) total++;
    }
  }
  return total;
}

export function getShapeDefinition(level: number): ShapeDefinition {
  const safe = Math.max(1, Math.min(CAMPAIGN_TOTAL_LEVELS, Math.floor(level)));
  const spec = getCampaignLevelSpec(safe);
  const mask = getCampaignMask(safe);
  return {
    level: spec.level,
    name: spec.name,
    rows: spec.rows,
    cols: spec.cols,
    mask,
    minTailExtra: spec.minTailExtra,
    maxTailExtra: spec.maxTailExtra,
    hintText: spec.hintText,
  };
}

export function getLevelList(
  count = CAMPAIGN_TOTAL_LEVELS,
): Array<{level: number; name: string}> {
  const safeCount = Math.max(1, Math.min(CAMPAIGN_TOTAL_LEVELS, Math.floor(count)));
  return CAMPAIGN_LEVELS.slice(0, safeCount).map((spec) => ({
    level: spec.level,
    name: spec.name,
  }));
}

export const LEVEL_CATALOG: ReadonlyArray<{level: number; name: string}> =
  getLevelList(CAMPAIGN_TOTAL_LEVELS);
