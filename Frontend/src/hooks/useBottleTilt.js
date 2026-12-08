import { useCallback, useRef, useState } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

const SPRING = { stiffness: 85, damping: 20, mass: 0.9 };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/**
 * Pointer logic for the showcase, kept apart from rendering so a future GLB viewport can reuse it.
 * Produces spring-smoothed rotation (degrees) limited to a small range:
 *  - mouse hover  → gentle cursor-follow tilt
 *  - drag (mouse/touch) → manual tilt, held until reset
 *  - reset() / double-click → back to neutral
 */
export default function useBottleTilt({ follow = true, maxY = 28, maxX = 14 } = {}) {
  const ty = useMotionValue(0), tx = useMotionValue(0);
  const rotY = useSpring(ty, SPRING), rotX = useSpring(tx, SPRING);
  const [held, setHeld] = useState(false);
  const [dragging, setDragging] = useState(false);
  const drag = useRef(null);
  const heldRef = useRef(false);

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, ry: ty.get(), rx: tx.get() };
    setDragging(true);
  };
  const onPointerMove = (e) => {
    if (drag.current) {
      const d = drag.current;
      ty.set(clamp(d.ry + (e.clientX - d.x) * 0.18, -maxY, maxY));
      tx.set(clamp(d.rx - (e.clientY - d.y) * 0.12, -maxX, maxX));
      return;
    }
    if (!follow || heldRef.current || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
    ty.set(clamp(nx * 2 * maxY * 0.55, -maxY, maxY));
    tx.set(clamp(-ny * 2 * maxX * 0.7, -maxX, maxX));
  };
  const endDrag = (e) => {
    if (!drag.current) return;
    const moved = Math.hypot(e.clientX - drag.current.x, e.clientY - drag.current.y) > 4;
    drag.current = null;
    setDragging(false);
    if (moved) { heldRef.current = true; setHeld(true); }
  };
  const onPointerLeave = (e) => {
    if (e.pointerType === 'mouse' && !drag.current && !heldRef.current) { ty.set(0); tx.set(0); }
  };
  const reset = useCallback(() => {
    heldRef.current = false; setHeld(false); ty.set(0); tx.set(0);
  }, [ty, tx]);

  return {
    pose: { rotX, rotY }, held, dragging, reset,
    handlers: { onPointerDown, onPointerMove, onPointerUp: endDrag, onPointerCancel: endDrag, onPointerLeave, onDoubleClick: reset },
  };
}
