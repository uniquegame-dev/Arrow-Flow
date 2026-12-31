import {useMemo} from 'react';
import {Shuffle} from 'lucide-react';
import {getCachedShapeMask} from '../game/runtimeGenerator';
import {ShapeId} from '../game/shapeLibrary';

interface ShapeThumbnailProps {
  shapeId: ShapeId | 'random';
  color?: string;
  sizeClassName?: string;
  active?: boolean;
}

/**
 * Lightweight silhouette SVG rendered purely from cached boolean masks.
 * Never triggers puzzle generation for thumbnails.
 */
export function ShapeThumbnail({
  shapeId,
  color = '#2563EB',
  sizeClassName = 'h-9 w-9',
  active = false,
}: ShapeThumbnailProps) {
  const cells = useMemo(() => {
    if (shapeId === 'random') return null;
    const size = shapeId === 'knight' ? 12 : 11;
    const mask = getCachedShapeMask(shapeId, size, size, false);
    const rects: Array<{r: number; c: number}> = [];
    for (let r = 0; r < mask.length; r++) {
      for (let c = 0; c < (mask[r]?.length ?? 0); c++) {
        if (mask[r][c]) rects.push({r, c});
      }
    }
    return {size, rects};
  }, [shapeId]);

  if (shapeId === 'random' || !cells) {
    return (
      <div
        className={`flex items-center justify-center rounded-xl ${
          active ? 'bg-[#7C3AED]/15 text-[#6D28D9]' : 'bg-[#F5F3FF] text-[#7C3AED]'
        } ${sizeClassName}`}
        aria-hidden="true"
      >
        <Shuffle className="h-5 w-5" />
      </div>
    );
  }

  return (
    <svg
      viewBox={`-0.6 -0.6 ${cells.size + 1.2} ${cells.size + 1.2}`}
      className={sizeClassName}
      aria-hidden="true"
    >
      {cells.rects.map(({r, c}) => (
        <rect
          key={`${r}-${c}`}
          x={c + 0.08}
          y={r + 0.08}
          width={0.84}
          height={0.84}
          rx={0.22}
          fill={color}
          opacity={active ? 1 : 0.88}
        />
      ))}
    </svg>
  );
}
