/**
 * DS: AnimatedGrid
 *
 * Purpose: Decorative background grid that gives depth to section backgrounds.
 *          Always absolutely positioned, pointer-events-none.
 *
 * Variants:
 *   sparse  — 40px grid, 4% blue opacity (default)
 *   dense   — 24px grid, 6% blue opacity
 *   radial  — sparse grid + centered radial glow overlay
 *
 * States: static (no interaction)
 * Mobile: same as desktop (background decoration)
 * Animation: fades in on mount
 * Spacing: fills parent (absolute inset-0)
 * Typography: n/a
 */

import { motion } from 'framer-motion';

const BG = {
  sparse: `
    linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)
  `,
  dense: `
    linear-gradient(rgba(59,130,246,0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(59,130,246,0.06) 1px, transparent 1px)
  `,
};

const SIZE = {
  sparse: '40px 40px',
  dense:  '24px 24px',
  radial: '40px 40px',
};

export default function AnimatedGrid({
  variant = 'sparse',
  opacity = 1,
  className = '',
}) {
  const isRadial = variant === 'radial';
  const gridVariant = isRadial ? 'sparse' : variant;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity }}
      transition={{ duration: 1.2 }}
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none ${className}`}
    >
      {/* Grid lines */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: BG[gridVariant],
          backgroundSize: SIZE[gridVariant],
        }}
      />

      {/* Radial glow overlay */}
      {isRadial && (
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(59,130,246,0.08) 0%, transparent 70%)',
          }}
        />
      )}
    </motion.div>
  );
}