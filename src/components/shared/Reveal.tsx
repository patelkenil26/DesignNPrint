'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useHydratedReducedMotion } from '@/lib/useHydratedReducedMotion';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/** Fade-and-rise on scroll. Leaf client component so sections stay server-rendered. */
export default function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const prefersReducedMotion = useHydratedReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.6, delay: prefersReducedMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
