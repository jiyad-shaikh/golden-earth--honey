import { useLayoutEffect } from 'react';
import { gsap } from '../animations/gsapConfig.js';
import { buildBottleTimeline } from '../animations/bottleTimeline.js';

/** Wires the pinned bottle timeline to a root element and cleans it up on unmount. */
export default function useBottleAnimation(rootRef, count, disabled = false) {
  useLayoutEffect(() => {
    if (disabled || !rootRef.current || count < 2) return undefined;
    const ctx = gsap.context(() => buildBottleTimeline(rootRef.current, count), rootRef);
    return () => ctx.revert(); // kills timeline + ScrollTrigger + pin spacer
  }, [rootRef, count, disabled]);
}
