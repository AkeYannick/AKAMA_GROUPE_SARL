'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Délai avant le déclenchement de l'animation (en secondes). */
  delay?: number;
  /** Distance verticale de départ (en pixels). */
  y?: number;
  once?: boolean;
  amount?: number;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Fait apparaître son contenu en fondu + glissement vertical lorsqu'il entre
 * dans le viewport. Respecte la préférence système "réduire les animations".
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  once = true,
  amount = 0.2,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
