/**
 * ScrollProgress — a thin gradient bar at the very top of the viewport that
 * tracks reading/scroll position across the page. Subtle, GPU-cheap, and
 * disabled for users who prefer reduced motion.
 */

import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';

export default function ScrollProgress() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-[60] h-0.5 origin-left
                 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500
                 shadow-[0_0_12px_rgba(0,212,255,0.5)]"
    />
  );
}
