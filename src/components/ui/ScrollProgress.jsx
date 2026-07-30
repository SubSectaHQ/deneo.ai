import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';

/**
 * A 1px signal rule across the top of the viewport, tracking scroll position.
 *
 * Was a 2px blue-to-cyan gradient with a 12px cyan glow — three separate things
 * the register system bans, rendered on every page. It is now the same hairline
 * the rest of the site is built from, drawn in the one accent colour.
 *
 * It also carried a real layout bug. `fixed left-0 right-0` resolves against the
 * viewport, not the document, so on any page with a scrollbar the element
 * overhung the right edge by the scrollbar's width — that is what the overflow
 * sweep kept reporting as `div.fixed.top-0` sticking out past 390px.
 *
 * Kept: it only scales, so it composites without touching layout, and it stays
 * aria-hidden, because a progress bar duplicating the scrollbar is decoration
 * and should not be announced.
 */
export default function ScrollProgress() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  // A position readout that itself animates is noise for someone who asked for
  // less of it, and the scrollbar already carries the information.
  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-px w-full origin-left bg-signal"
    />
  );
}
