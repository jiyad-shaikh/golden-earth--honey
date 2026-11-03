import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from '../../animations/gsapConfig.js';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion.js';
import HoneyScene from './HoneyScene.jsx';

const VARIETIES = ['Jamun', 'Saffron', 'Shilajit', 'Wildflower', 'Tulsi', 'Acacia', 'Multiflora'];

export default function LandingHero() {
  const root = useRef(null);
  const reduced = usePrefersReducedMotion();

  // Text is revealed as the bee crosses the frame (timed against the scene's entrance).
  useLayoutEffect(() => {
    if (reduced) return undefined;
    const ctx = gsap.context(() => {
      gsap.set('[data-reveal]', { autoAlpha: 0, y: 28 });
      gsap.set('[data-line] > span', { yPercent: 115 });
      gsap
        .timeline({ delay: 2.1, defaults: { ease: 'power3.out' } })
        .to('[data-reveal="eyebrow"]', { autoAlpha: 1, y: 0, duration: 0.9 })
        .to('[data-line] > span', { yPercent: 0, duration: 1.3, stagger: 0.14, ease: 'power4.out' }, '-=0.6')
        .to('[data-reveal="copy"]', { autoAlpha: 1, y: 0, duration: 1 }, '-=0.8')
        .to('[data-reveal="cta"]', { autoAlpha: 1, y: 0, duration: 1 }, '-=0.7')
        .to('[data-reveal="varieties"]', { autoAlpha: 1, y: 0, duration: 1 }, '-=0.6');
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={root}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 72% 46%, #A96825 0%, #6b4018 32%, #382316 66%, #1f120a 100%)' }}
    >
      {/* Transparent WebGL scene blends straight into the page background */}
      <HoneyScene className="absolute inset-0 z-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{ background: 'linear-gradient(90deg, rgba(31,18,10,.55) 0%, transparent 52%), radial-gradient(ellipse at 50% 120%, rgba(31,18,10,.6), transparent 60%)' }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 flex-col justify-start px-6 pb-28 pt-32 md:justify-center md:px-10 md:pt-24">
        <div className="max-w-[46rem] md:max-w-[44vw]">
          <p data-reveal="eyebrow" className="label mb-6 text-champagne">The art of natural goodness</p>

          <h1 className="font-display text-[clamp(3rem,6.6vw,7.5rem)] font-medium leading-[0.92] tracking-tight text-ivory">
            <span data-line className="block overflow-hidden pb-[0.1em]"><span className="block">Nature’s Gold.</span></span>
            <span data-line className="block overflow-hidden pb-[0.12em]">
              <span className="block italic text-champagne">Beautifully Discovered.</span>
            </span>
          </h1>

          <p data-reveal="copy" className="mt-7 max-w-md text-base leading-relaxed text-cream/80 md:text-lg">
            Discover the richness of nature through our distinctive collection of premium honey varieties.
          </p>

          <div data-reveal="cta" className="mt-9 flex flex-wrap gap-3">
            <Link to="/shop" className="btn btn-light">Explore Collection</Link>
            <a href="/#story" className="btn border border-champagne/60 text-champagne hover:bg-champagne hover:text-choc">
              Discover Our Story
            </a>
          </div>
        </div>
      </div>

      <ul data-reveal="varieties" className="label absolute inset-x-0 bottom-6 z-10 flex flex-wrap justify-center gap-x-5 gap-y-1 px-6 text-champagne/55 md:bottom-8">
        {VARIETIES.map((v, i) => (
          <li key={v} className="flex items-center gap-5">
            {i > 0 && <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-amber" />}
            {v}
          </li>
        ))}
      </ul>
    </section>
  );
}
