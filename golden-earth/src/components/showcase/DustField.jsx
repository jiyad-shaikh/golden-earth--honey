import { useEffect, useRef } from 'react';

/** A handful of slow, soft golden motes on a 2D canvas. Stops completely when `active` is false. */
export default function DustField({ active, count = 26 }) {
  const ref = useRef(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return undefined;
    const ctx = c.getContext('2d');
    if (!active) { ctx.clearRect(0, 0, c.width, c.height); return undefined; }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0, h = 0, raf = 0, last = performance.now();
    const resize = () => { w = c.clientWidth; h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(c);

    let s = 7; // seeded: same layout every load
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const motes = Array.from({ length: count }, () => ({ x: rnd(), y: rnd(), r: 0.6 + rnd() * 1.6, v: 0.006 + rnd() * 0.012, ph: rnd() * 6.28, sw: 0.01 + rnd() * 0.02 }));

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      ctx.clearRect(0, 0, w, h);
      for (const p of motes) {
        p.y -= p.v * dt; if (p.y < -0.02) p.y = 1.02;
        p.ph += dt * 0.8;
        const x = (p.x + Math.sin(p.ph) * p.sw) * w, y = p.y * h, a = 0.16 + 0.3 * (0.5 + 0.5 * Math.sin(p.ph * 1.3));
        const g = ctx.createRadialGradient(x, y, 0, x, y, p.r * 3);
        g.addColorStop(0, `rgba(240,205,140,${a})`); g.addColorStop(1, 'rgba(240,205,140,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, p.r * 3, 0, 6.283); ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [active, count]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
