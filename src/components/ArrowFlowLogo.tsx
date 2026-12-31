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
      viewBox="0 0 88 80"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Subtle floating back-shadow halo so mark reads crisply on soft Crystal Flow backdrops */}
      <g opacity="0.14" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 57 V31 C16 21 23 15 33 15 H55" stroke="#1E3A8A" strokeWidth="11" transform="translate(0 3)" />
        <path d="M70 30 V49 C70 59 63 65 53 65 H36" stroke="#065F46" strokeWidth="11" transform="translate(0 3)" />
      </g>

      {/* Primary cobalt winding arrow turning cleanly up-and-right */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M16 55 V29 C16 20 23 14 32 14 H56"
          stroke="#2563EB"
          strokeWidth="11"
        />
        <polygon points="73,14 53,2.5 53,25.5" fill="#2563EB" stroke="none" />
      </g>

      {/* Counter-flowing emerald winding arrow wrapping cleanly underneath */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M70 29 V49 C70 58 63 64 54 64 H34"
          stroke="#10B981"
          strokeWidth="11"
        />
        <polygon points="17,64 37,52.5 37,75.5" fill="#10B981" stroke="none" />
      </g>

      {/* Crisp center spark arrow connecting the flow */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M36 41 H45 C49.5 41 52 38.5 52 34.5 V31.5"
          stroke="#FFFFFF"
          strokeWidth="14"
        />
        <path
          d="M36 41 H45 C49.5 41 52 38.5 52 34.5 V32"
          stroke="#F59E0B"
          strokeWidth="7.5"
        />
        <polygon points="52,23 44.5,34.5 59.5,34.5" fill="#EC4899" stroke="none" />
      </g>

      <circle cx="32" cy="41" r="3.5" fill="#0891B2" />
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
