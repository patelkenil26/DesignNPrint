'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { useHydratedReducedMotion } from '@/lib/useHydratedReducedMotion';

interface CountUpProps {
  target: number;
  suffix?: string;
}

/** Counts up from 0 when scrolled into view, or renders the final figure immediately for reduced-motion users. */
export default function CountUp({ target, suffix = '' }: CountUpProps) {
  const elementRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(elementRef, { once: true, margin: '-60px' });
  const prefersReducedMotion = useHydratedReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;
    const controls = animate(0, target, {
      duration: 1.4,
      ease: 'easeOut',
      onUpdate: (value) => setDisplayValue(Math.round(value)),
    });
    return () => controls.stop();
  }, [isInView, target, prefersReducedMotion]);

  return (
    <span ref={elementRef} className="tabular-nums">
      {prefersReducedMotion ? target : displayValue}
      {suffix}
    </span>
  );
}
