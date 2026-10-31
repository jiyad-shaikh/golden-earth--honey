import { memo } from 'react';

/** Overlapping bottle layers. GSAP drives rotation/scale/opacity of each [data-bottle]. */
function BottleStage({ flavours }) {
  return (
    <div className="bottle-stage relative grid place-items-center">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40"
        style={{ background: 'radial-gradient(circle, rgba(247,240,228,.28) 0%, transparent 65%)' }}
      />
      {flavours.map((f, i) => (
        <div key={f.id} data-bottle className="col-start-1 row-start-1 will-change-transform">
          <img
            src={f.image.lg}
            width={f.image.w}
            height={f.image.h}
            alt={`${f.name} — 500 g`}
            className="bottle-img"
            style={{ '--s': f.scale }}
            decoding="async"
            fetchpriority={i === 0 ? 'high' : 'auto'}
            draggable="false"
          />
        </div>
      ))}
    </div>
  );
}

export default memo(BottleStage);
