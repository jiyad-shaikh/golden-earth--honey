import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion.js';

/**
 * A thin golden thread that "draws" itself as you scroll through the sections.
 * Sits above section backgrounds but below content. Hidden on small screens.
 */
export default function GoldenThread() {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 35%'] });
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] hidden md:block">
      <svg className="h-full w-full" viewBox="0 0 100 1000" preserveAspectRatio="none">
        <defs>
          <linearGradient id="thread" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#D9B574" /><stop offset="0.5" stopColor="#B98236" /><stop offset="1" stopColor="#D9B574" />
          </linearGradient>
        </defs>
        <motion.path
          d="M50 0 C50 70 88 100 84 190 S12 300 16 410 S88 520 84 630 S12 740 18 850 S50 940 50 1000"
          fill="none" stroke="url(#thread)" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke"
          opacity="0.55" style={{ pathLength: reduced ? 1 : draw }}
        />
      </svg>
    </div>
  );
}
