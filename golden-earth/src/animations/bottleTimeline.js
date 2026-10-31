import { gsap } from './gsapConfig.js';

/** Timeline units per flavour: 1 hold + 1 transition. */
export const STEP = 2;
const OFFSTAGE = { rotationY: -90, scale: 0.86, autoAlpha: 0 };

/**
 * Builds ONE scrubbed, pinned timeline for the whole showcase.
 * Must be called inside a gsap.context() so everything is reverted on cleanup.
 * Only transform + opacity (+ visibility) are animated.
 */
export function buildBottleTimeline(root, count) {
  const q = gsap.utils.selector(root);
  const bottles = q('[data-bottle]');
  const bgs = q('[data-bg]');
  const copy = q('[data-content]');
  const bar = q('[data-progress-bar]')[0];
  const counter = q('[data-counter]')[0];
  const hint = q('[data-hint]')[0];

  // Initial state: first flavour on stage, everything else waiting off-stage.
  gsap.set(bottles, { transformPerspective: 1400, transformOrigin: '50% 50%' });
  gsap.set(bottles.slice(1), OFFSTAGE);
  gsap.set(bgs.slice(1), { autoAlpha: 0 });
  gsap.set(copy.slice(1), { autoAlpha: 0, y: 48 });

  const total = (count - 1) * STEP + 1; // trailing hold on the last flavour
  const compact = window.innerWidth < 768;

  const tl = gsap.timeline({
    defaults: { ease: 'power2.inOut' },
    scrollTrigger: {
      trigger: root,
      start: 'top top',
      end: () => `+=${Math.round(window.innerHeight * count * (compact ? 0.85 : 1.1))}`,
      pin: true,
      scrub: 0.6,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate(self) {
        if (!counter) return;
        const t = self.progress * total;
        const idx = Math.min(count - 1, Math.max(0, Math.floor((t - 1.5) / STEP) + 1));
        const label = String(idx + 1).padStart(2, '0');
        if (counter.textContent !== label) counter.textContent = label;
      },
    },
  });

  for (let i = 0; i < count - 1; i++) {
    const t = i * STEP + 1;

    // Outgoing bottle: 0° → 90°
    tl.to(bottles[i], { rotationY: 90, scale: 0.86, autoAlpha: 0, duration: 0.75, ease: 'power2.in' }, t);
    // Incoming bottle: -90° → 0°, overlapping the exit
    tl.fromTo(
      bottles[i + 1],
      { rotationY: -90, scale: 0.86, autoAlpha: 0 },
      { rotationY: 0, scale: 1, autoAlpha: 1, duration: 0.8, ease: 'power2.out' },
      t + 0.25
    );
    // Background colour crossfade (opacity of stacked layers — cheaper than animating colour)
    tl.to(bgs[i + 1], { autoAlpha: 1, duration: 1, ease: 'none' }, t);
    // Copy swap
    tl.to(copy[i], { autoAlpha: 0, y: -48, duration: 0.4, ease: 'power2.in' }, t);
    tl.to(copy[i + 1], { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' }, t + 0.55);
  }

  if (bar) tl.fromTo(bar, { scaleY: 0 }, { scaleY: 1, duration: total, ease: 'none' }, 0);
  if (hint) tl.to(hint, { autoAlpha: 0, duration: 0.3, ease: 'none' }, 0.2);

  return tl;
}
