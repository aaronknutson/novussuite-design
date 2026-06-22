import { useEffect, useRef, useState } from 'react';

// Odometer count-up for instrument readouts. Mechanical settle (ease-out, no overshoot),
// mirroring the preset's `mechanical` cubic-bezier(0.2, 0, 0, 1). Respects reduced-motion.
export function useCountUp(target, { duration = 950, decimals = 0 } = {}) {
  const [value, setValue] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      setValue(target);
      return;
    }

    let startTs = null;
    // Ease-out cubic: fast settle, no overshoot — the mechanical curve.
    const ease = (t) => 1 - Math.pow(1 - t, 3);

    const step = (ts) => {
      if (startTs === null) startTs = ts;
      const p = Math.min((ts - startTs) / duration, 1);
      setValue(target * ease(p));
      if (p < 1) rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration]);

  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}
