import { useRef } from 'react';
import { showcaseFlavours as flavours } from '../../data/flavours.js';
import useBottleAnimation from '../../hooks/useBottleAnimation.js';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion.js';
import BottleStage from './BottleStage.jsx';
import FlavourContent, { FlavourBlock } from './FlavourContent.jsx';
import ScrollProgress from './ScrollProgress.jsx';

/** Reduced-motion alternative: no pin, no rotation — simple stacked sections. */
function StaticShowcase() {
  return (
    <section aria-label="Our flavours">
      {flavours.map((f, i) => (
        <div key={f.id} className="px-6 py-16 md:py-24" style={{ background: f.bg }}>
          <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2">
            <img
              src={f.image.lg}
              width={f.image.w}
              height={f.image.h}
              alt={`${f.name} — 500 g`}
              loading="lazy"
              className="mx-auto h-[48svh] w-auto object-contain drop-shadow-2xl"
            />
            <FlavourBlock flavour={f} index={i} total={flavours.length} />
          </div>
        </div>
      ))}
    </section>
  );
}

export default function BottleShowcase() {
  const rootRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  useBottleAnimation(rootRef, flavours.length, reduced);

  if (reduced) return <StaticShowcase />;

  return (
    <section
      ref={rootRef}
      aria-label="Our flavours"
      className="relative h-[100svh] w-full overflow-hidden bg-choc"
    >
      {flavours.map((f) => (
        <div key={f.id} data-bg className="absolute inset-0" style={{ background: f.bg }} />
      ))}
      <div className="relative z-10 mx-auto grid h-full max-w-[1500px] grid-rows-[46%_54%] pt-16 md:grid-cols-[1.05fr_1fr] md:grid-rows-1 md:pt-0">
        <BottleStage flavours={flavours} />
        <FlavourContent flavours={flavours} />
      </div>
      <ScrollProgress total={flavours.length} />
    </section>
  );
}
