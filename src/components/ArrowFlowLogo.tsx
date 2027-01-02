import {ReactNode} from 'react';

interface ArrowFlowLogoProps {
  size?: 'lg' | 'md' | 'sm';
  layout?: 'stacked' | 'inline';
  showSubtitle?: boolean;
  /** Replaceable slot for the final external ArrowFlow SVG wordmark asset when provided. */
  customSvgSlot?: ReactNode;
}

/**
 * Temporary replaceable ArrowFlow emblem preserving the approved interlocking
 * cobalt/emerald winding arrows on a transparent background until final SVG drop-in.
 */
export function ArrowFlowMark({
  className = 'h-16 w-16',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 70"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Top green winding arrow running across top, bending downward on the left */}
      <path
        d="M105 16 H24 Q14 16 14 26 V42"
        fill="none"
        stroke="#10B981"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polygon points="14,56 4,41 24,41" fill="#10B981" stroke="none" />

      {/* Bottom blue winding arrow running across bottom, bending upward on the right */}
      <path
        d="M15 54 H96 Q106 54 106 44 V28"
        fill="none"
        stroke="#2563EB"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polygon points="106,14 96,29 116,29" fill="#2563EB" stroke="none" />
    </svg>
  );
}

/**
 * Replaceable ArrowFlow brand wordmark slot (transparent background, navy "Arrow",
 * cobalt "Flow", and "COLORFUL ARROW PUZZLE" subtitle).
 */
export function ArrowFlowLogo({
  size = 'lg',
  layout = 'stacked',
  showSubtitle = true,
  customSvgSlot,
}: ArrowFlowLogoProps) {
  if (customSvgSlot) {
    return (
      <div
        className="mx-auto flex w-[88%] max-w-[340px] items-center justify-center md:mx-0 md:w-full md:justify-start"
        data-testid="arrowflow-logo"
      >
        {customSvgSlot}
      </div>
    );
  }

  const markClass =
    size === 'lg'
      ? 'h-10 w-[44px] sm:h-13 sm:w-[58px] md:h-[58px] md:w-[64px] lg:h-[68px] lg:w-[76px]'
      : size === 'md'
        ? 'h-11 w-12'
        : 'h-7 w-8';

  const titleClass =
    size === 'lg'
      ? 'text-[31px] leading-[0.98] font-black tracking-[-0.04em] sm:text-[38px] md:text-[40px] lg:text-[48px]'
      : size === 'md'
        ? 'text-2xl leading-none font-black tracking-[-0.035em]'
        : 'text-base leading-none font-black tracking-[-0.03em]';

  const subtitleClass =
    size === 'lg'
      ? 'mt-1 text-[10px] font-extrabold tracking-[0.11em] text-[#53627A] uppercase sm:mt-1.5 sm:text-[11px]'
      : 'mt-1 text-[10px] font-extrabold tracking-[0.07em] text-[#53627A] uppercase';

  if (layout === 'inline') {
    return (
      <div className="flex items-center gap-3" data-testid="arrowflow-logo">
        <ArrowFlowMark className={markClass} />
        <div className="text-left">
          <h1 className={titleClass}>
            <span className="text-[#121826]">Arrow</span>
            <span className="text-[#2563EB]">Flow</span>
          </h1>
          {showSubtitle && (
            <p className={subtitleClass}>Colorful Arrow Puzzle</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex w-full max-w-[90%] flex-col items-center text-center md:max-w-full md:items-start md:text-left"
      data-testid="arrowflow-logo"
    >
      <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:items-center sm:gap-3.5 md:gap-4">
        <ArrowFlowMark className={markClass} />
        <div className="text-center sm:text-left">
          <h1 className={titleClass}>
            <span className="text-[#121826]">Arrow</span>
            <span className="text-[#2563EB]">Flow</span>
          </h1>
          {showSubtitle && (
            <p className={subtitleClass}>Colorful Arrow Puzzle</p>
          )}
        </div>
      </div>
    </div>
  );
}
