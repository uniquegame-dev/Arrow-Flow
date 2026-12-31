import React from 'react';

interface HeartRowProps {
  hearts: number;
  maxHearts: number;
  justLostIndex: number | null;
  highlightTutorial?: boolean;
}

export const HeartRow = React.memo(function HeartRow({
  hearts,
  maxHearts,
  justLostIndex,
  highlightTutorial = false,
}: HeartRowProps) {
  const lowHealth = hearts === 1;

  return (
    <div
      className={`flex items-center justify-center gap-1.5 rounded-full px-2 py-1 transition-colors duration-200 ${
        highlightTutorial
          ? 'bg-[#FFF1F2] ring-2 ring-[#F43F5E]/55'
          : lowHealth
            ? 'border border-[#FECDD3] bg-[#FFF1F2]/90'
            : 'border border-transparent'
      }`}
      role="status"
      aria-label={`${hearts} of ${maxHearts} hearts remaining`}
      data-testid="hearts-row"
      data-low-health={lowHealth ? '1' : '0'}
    >
      {Array.from({length: maxHearts}, (_, idx) => {
        const alive = idx < hearts;
        const justLost = justLostIndex === idx;
        return (
          <svg
            key={idx}
            viewBox="0 0 24 24"
            width="22"
            height="22"
            className={`shrink-0 transition-transform duration-200 ${
              justLost ? 'cw-heart-lost' : alive ? 'scale-100' : 'scale-95'
            }`}
            aria-hidden="true"
            data-alive={alive ? '1' : '0'}
          >
            <path
              d="M12 20.6l-1.35-1.22C5.4 14.62 2 11.54 2 7.75 2 4.72 4.42 2.4 7.4 2.4c1.72 0 3.36.8 4.6 2.08C13.24 3.2 14.88 2.4 16.6 2.4 19.58 2.4 22 4.72 22 7.75c0 3.79-3.4 6.87-8.65 11.63L12 20.6z"
              fill={alive ? '#E11D48' : '#E2E6F0'}
              stroke={alive ? '#9F1239' : '#C5CCD9'}
              strokeWidth="1.4"
              strokeLinejoin="round"
              style={{transition: 'fill 180ms ease, stroke 180ms ease'}}
            />
            {alive && (
              <path
                d="M6.2 8.2c0-1.65 1.25-2.95 2.8-3.05"
                fill="none"
                stroke="rgba(255,255,255,0.68)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            )}
          </svg>
        );
      })}
    </div>
  );
});
