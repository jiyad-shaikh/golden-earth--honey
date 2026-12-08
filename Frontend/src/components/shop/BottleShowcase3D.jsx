import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import useMediaQuery from '../../hooks/useMediaQuery.js';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion.js';
import { formatPrice } from '../../utils/currency.js';

/**
 * Photo-based depth (no 3D model exists yet): the real bottle photo with
 *  - spring-smoothed 3D tilt that follows the cursor (fine pointers only)
 *  - a specular sheen that travels across the glass, masked to the bottle's own silhouette
 *  - an ambient glow that falls off smoothly to nothing (no clipped edges)
 *  - a contact shadow that slides opposite the light, plus a slow float + sway
 * Everything animates with transform/opacity and pauses when off-screen.
 */
const SPRING = { stiffness: 90, damping: 20, mass: 0.8 };

export default function BottleShowcase3D({ products, index }) {
  const wrap = useRef(null);
  const inView = useInView(wrap, { margin: '100px' });
  const reduced = usePrefersReducedMotion();
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)');
  const tilt = fine && !reduced;
  const [hover, setHover] = useState(false);

  const px = useMotionValue(0.5), py = useMotionValue(0.5);
  const rotX = useSpring(useTransform(py, [0, 1], [9, -9]), SPRING);
  const rotY = useSpring(useTransform(px, [0, 1], [-16, 16]), SPRING);
  const glowX = useSpring(useTransform(px, [0, 1], [-70, 70]), SPRING);
  const glowY = useSpring(useTransform(py, [0, 1], [-50, 50]), SPRING);
  const shadowX = useSpring(useTransform(px, [0, 1], [30, -30]), SPRING);
  const sheenN = useSpring(useTransform(px, [0, 1], [90, 10]), SPRING);
  const sheenPos = useTransform(sheenN, (v) => `${v}% 0`);

  const p = products[index];
  if (!p) return null;
  const img = p.images[0];

  const onMove = (e) => {
    if (!tilt) return;
    const r = wrap.current.getBoundingClientRect();
    px.set(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
    py.set(Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)));
  };
  const onLeave = () => { px.set(0.5); py.set(0.5); setHover(false); };

  const idle = reduced || !inView;
  const mask = { WebkitMaskImage: `url(${img.src})`, maskImage: `url(${img.src})`, WebkitMaskSize: '100% 100%', maskSize: '100% 100%' };

  return (
    <div
      ref={wrap} onPointerMove={onMove} onPointerEnter={() => setHover(true)} onPointerLeave={onLeave}
      className="relative grid place-items-center" style={{ perspective: 1400 }}
    >
      {/* Ambient glow: closest-side gradient reaches 0 at the box edge, then blurred — no visible boundary */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
        <motion.div
          className="h-[125%] w-[125%]"
          style={{
            x: tilt ? glowX : 0, y: tilt ? glowY : 0, filter: 'blur(28px)',
            background: 'radial-gradient(closest-side, rgba(255,214,150,.62) 0%, rgba(240,178,84,.34) 22%, rgba(217,154,50,.16) 46%, rgba(217,154,50,.05) 72%, rgba(217,154,50,0) 100%)',
          }}
          animate={{ opacity: hover || !tilt ? 1 : 0.7, scale: hover ? 1.06 : 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>

      <motion.div style={tilt ? { rotateX: rotX, rotateY: rotY } : undefined} className="relative">
        <motion.div
          animate={idle ? { rotateY: 0, y: 0 } : { rotateY: [-8, 8], y: [0, -8] }}
          transition={idle ? { duration: 0.4 } : {
            rotateY: { duration: 9, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' },
            y: { duration: 5, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' },
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={p.id} className="relative"
              initial={{ opacity: 0, rotateY: -55, scale: 0.92 }} animate={{ opacity: 1, rotateY: 0, scale: 1 }} exit={{ opacity: 0, rotateY: 55, scale: 0.92 }}
              transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <img
                src={img.src} width={img.width} height={img.height} alt={img.alt} fetchpriority="high" draggable="false"
                className="block h-[46svh] w-auto max-w-[80vw] object-contain drop-shadow-[0_30px_40px_rgba(10,4,0,.55)] md:h-[66svh]"
              />
              {/* Specular sheen travelling across the glass, clipped to the bottle's silhouette */}
              <motion.span
                aria-hidden="true" className="pointer-events-none absolute inset-0 mix-blend-screen"
                style={{
                  ...mask, opacity: 0.55, backgroundSize: '260% 100%', backgroundRepeat: 'no-repeat',
                  backgroundPosition: tilt ? sheenPos : '50% 0',
                  backgroundImage: 'linear-gradient(105deg, transparent 36%, rgba(255,255,255,.55) 47%, rgba(255,226,160,.38) 53%, transparent 66%)',
                }}
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Contact shadow slides opposite the light */}
        <motion.div
          aria-hidden="true" className="pointer-events-none absolute -bottom-4 h-8"
          style={{ left: '12%', width: '76%', x: tilt ? shadowX : 0, filter: 'blur(10px)', background: 'radial-gradient(closest-side, rgba(10,4,0,.6), rgba(10,4,0,0))' }}
        />
      </motion.div>

      <p className="relative mt-8 text-center text-cream/80">
        <Link to={`/product/${p.slug}`} className="font-display text-3xl text-ivory hover:text-champagne">{p.name}</Link>
        <span className="label ml-3 text-champagne/80">{p.weight} · {formatPrice(p.price)}</span>
      </p>
    </div>
  );
}
