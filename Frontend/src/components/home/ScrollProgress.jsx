import { memo } from 'react';

/** Presentational only — the timeline updates the bar, counter and hint via data attributes. */
function ScrollProgress({ total }) {
  return (
    <>
      <div
        className="absolute right-4 top-1/2 z-20 flex -translate-y-1/2 flex-col items-center gap-3 md:right-10"
        aria-hidden="true"
      >
        <span className="label text-champagne">
          <span data-counter>01</span>
        </span>
        <div className="relative h-24 w-px bg-cream/25 md:h-40">
          <div data-progress-bar className="absolute inset-0 origin-top scale-y-0 bg-champagne" />
        </div>
        <span className="label text-cream/60">{String(total).padStart(2, '0')}</span>
      </div>
      <p data-hint className="label absolute bottom-6 left-1/2 z-20 -translate-x-1/2 text-cream/70 md:left-12 md:translate-x-0">
        Scroll to explore
      </p>
    </>
  );
}

export default memo(ScrollProgress);
