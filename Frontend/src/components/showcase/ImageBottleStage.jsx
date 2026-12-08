import { useRef } from 'react';
import { AnimatePresence, motion, useInView, useTransform } from 'framer-motion';
import DustField from './DustField.jsx';

/**
 * Image-based viewport for <BottleShowcase>. The bottle photo is NEVER warped: only a limited
 * rotation/tilt of the whole flat image, so it always stays visibly front-facing.
 *
 * VIEWPORT CONTRACT (so a GLB viewport can replace this file):
 *   props: { product, products, pose, sway, reduced } where pose = { rotX, rotY } are framer MotionValues in degrees
 */
export default function ImageBottleStage({ product, products, pose, sway, reduced }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '80px' });
  const animate = inView && !reduced;
  const sheen = useTransform(pose.rotY, [-28, 28], [92, 8]);
  const sheenPos = useTransform(sheen, (v) => `${v}% 0`);

  return (
    <div ref={ref} className="relative h-[52svh] w-full md:h-[68svh]" style={{ perspective: 1500 }}>
      {/* Restrained light ring + soft spotlight behind the product */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
        <div className="h-[86%] w-[86%] max-w-[560px] rounded-full border border-champagne/25" style={{ boxShadow: '0 0 60px rgba(217,181,116,.10), inset 0 0 60px rgba(217,181,116,.06)' }} />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
        <div className="h-[110%] w-[110%] max-w-[760px]" style={{ filter: 'blur(26px)', background: 'radial-gradient(closest-side, rgba(255,214,150,.42), rgba(240,178,84,.18) 40%, rgba(217,154,50,.05) 72%, rgba(217,154,50,0))' }} />
      </div>

      <DustField active={animate} count={window.matchMedia?.('(max-width: 767px)').matches ? 14 : 26} />

      {/* Ground shadow, breathing with the float */}
      <motion.div
        aria-hidden="true" className="pointer-events-none absolute bottom-[3%] left-1/2 h-[5%] w-[52%] -translate-x-1/2"
        style={{ filter: 'blur(12px)', background: 'radial-gradient(closest-side, rgba(0,0,0,.65), rgba(0,0,0,0))' }}
        animate={animate ? { scaleX: [1, 0.88], opacity: [0.9, 0.65] } : { scaleX: 1, opacity: 0.9 }}
        transition={animate ? { duration: 5.5, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' } : { duration: 0.3 }}
      />

      <motion.div className="absolute inset-0" style={{ rotateX: pose.rotX, rotateY: pose.rotY }}>
        <motion.div
          className="absolute inset-0"
          animate={animate ? { y: [0, -9], rotateY: sway ? [-11, 11] : 0 } : { y: 0, rotateY: 0 }}
          transition={animate ? {
            y: { duration: 5.5, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' },
            rotateY: sway ? { duration: 8, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' } : { duration: 0.6, ease: 'easeOut' },
          } : { duration: 0.4 }}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={product.id} className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.965, rotateY: -18 }} animate={{ opacity: 1, scale: 1, rotateY: 0 }} exit={{ opacity: 0, scale: 0.97, rotateY: 18 }}
              transition={{ duration: 0.65, ease: [0.22, 0.7, 0.2, 1] }}
            >
              <div className="relative h-[86%]">
                <img
                  src={product.images[0].src} width={product.images[0].width} height={product.images[0].height} alt={product.images[0].alt}
                  draggable="false" className="block h-full w-auto select-none drop-shadow-[0_26px_34px_rgba(0,0,0,.5)]"
                />
                {/* Moving highlight, clipped to the bottle's own silhouette */}
                <motion.span
                  aria-hidden="true" className="pointer-events-none absolute inset-0 mix-blend-screen"
                  style={{
                    WebkitMaskImage: `url(${product.images[0].src})`, maskImage: `url(${product.images[0].src})`,
                    WebkitMaskSize: '100% 100%', maskSize: '100% 100%', opacity: 0.5, backgroundSize: '260% 100%', backgroundRepeat: 'no-repeat',
                    backgroundPosition: reduced ? '50% 0' : sheenPos,
                    backgroundImage: 'linear-gradient(105deg, transparent 36%, rgba(255,255,255,.55) 47%, rgba(255,226,160,.36) 53%, transparent 66%)',
                  }}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
}
