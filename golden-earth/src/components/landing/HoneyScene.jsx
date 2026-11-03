import { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsapConfig.js';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion.js';

/**
 * Mounts the Three.js experience. Three is loaded on demand so it never
 * touches the main bundle. GSAP choreographs the entrance by tweening `exp.state`.
 */
export default function HoneyScene({ className = '' }) {
  const mount = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    let cancelled = false, exp = null, ctx = null;

    import('../../three/createExperience.js')
      .then(({ createExperience }) => {
        if (cancelled || !mount.current) return;
        exp = createExperience(mount.current, { reduced });
        ctx = gsap.context(() => {
          if (reduced) return;
          gsap
            .timeline()
            .to(exp.state, { light: 1, duration: 2, ease: 'power2.out' }, 0.1)   // golden light rises
            .to(exp.state, { hive: 1, duration: 2.2, ease: 'power3.out' }, 0.2)  // hive settles in
            .to(exp.state, { intro: 1, duration: 3.6, ease: 'sine.inOut' }, 1.0); // bee flies in
        });
        exp.start();
      })
      .catch((err) => console.warn('3D scene unavailable (WebGL?)', err)); // page still works without it

    return () => {
      cancelled = true;
      ctx?.revert();
      exp?.dispose();
    };
  }, [reduced]);

  return <div ref={mount} className={className} aria-hidden="true" />;
}
