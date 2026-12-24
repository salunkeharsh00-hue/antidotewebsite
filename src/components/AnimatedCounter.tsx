import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

interface AnimatedCounterProps {
  target: number | null;
  suffix?: string;
  displayText?: string;
  durationMs?: number;
}

export function AnimatedCounter({
  target,
  suffix = '',
  displayText,
  durationMs = 1500,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReducedMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (target === null) return;
    if (!inView) return;
    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, durationMs, prefersReducedMotion]);

  if (target === null) {
    return (
      <span ref={ref} className="inline-block">
        {displayText || 'Multiple'}
      </span>
    );
  }

  return (
    <span ref={ref} className="inline-block tabular-nums">
      {value.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}
