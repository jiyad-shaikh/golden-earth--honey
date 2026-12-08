import { useEffect } from 'react';

/** Locks page scroll while `active`, compensating for the scrollbar so nothing shifts. */
export default function useScrollLock(active) {
  useEffect(() => {
    if (!active) return undefined;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    const prev = { o: document.body.style.overflow, p: document.body.style.paddingRight };
    document.body.style.overflow = 'hidden';
    if (gap) document.body.style.paddingRight = `${gap}px`;
    return () => { document.body.style.overflow = prev.o; document.body.style.paddingRight = prev.p; };
  }, [active]);
}
