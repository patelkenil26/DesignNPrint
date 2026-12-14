'use client';

import { motion } from 'framer-motion';
import { useHydratedReducedMotion } from '@/lib/useHydratedReducedMotion';

interface WordRiseProps {
  text: string;
  className?: string;
  /** seconds before the first word starts */
  delay?: number;
}

/** Each word settles crisply into position out of its mask without delaying initial text visibility. */
export default function WordRise({ text, className = '', delay = 0 }: WordRiseProps) {
  const prefersReducedMotion = useHydratedReducedMotion();
  const words = text.split(' ');

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span key={`${word}-${index}`} className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom">
            <motion.span
              className="inline-block"
              initial={prefersReducedMotion ? false : { y: '35%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.5, delay: delay + index * 0.045, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </span>
    </span>
  );
}
