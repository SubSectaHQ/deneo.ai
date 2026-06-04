/**
 * DS: GlassCard
 *
 * Purpose: Frosted-glass surface container for dialogs, tooltips, elevated panels.
 *
 * Variants:
 *   default  — 70% opacity dark bg, 16px blur, subtle blue border
 *   elevated — 80% opacity, 20px blur, slightly brighter border
 *   panel    — solid card surface (no blur), used for inline panels
 *
 * States: default, hover (border brightens), focus-within
 * Mobile: full-width, reduced padding on sm
 * Animation: fade-in on mount via Framer Motion (optional)
 * Spacing: p-6 default, configurable via `padding` prop
 * Typography: inherits from parent
 */

import { motion } from 'framer-motion';

const VARIANTS = {
  default: [
    'bg-[rgba(7,11,24,0.7)]',
    'backdrop-blur-[16px]',
    'border border-[rgba(59,130,246,0.12)]',
  ].join(' '),

  elevated: [
    'bg-[rgba(13,21,38,0.8)]',
    'backdrop-blur-[20px]',
    'border border-[rgba(59,130,246,0.18)]',
  ].join(' '),

  panel: [
    'bg-[#070B18]',
    'border border-[rgba(59,130,246,0.1)]',
  ].join(' '),
};

export default function GlassCard({
  children,
  variant = 'default',
  radius = 'rounded-xl',
  padding = 'p-6',
  hover = false,
  animate = false,
  className = '',
}) {
  const hoverClasses = hover
    ? 'hover:border-[rgba(59,130,246,0.28)] hover:shadow-[0_8px_40px_rgba(59,130,246,0.15)] transition-all duration-300 cursor-default'
    : '';

  const combined = [VARIANTS[variant], radius, padding, hoverClasses, className].join(' ');

  if (animate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={combined}
      >
        {children}
      </motion.div>
    );
  }

  return <div className={combined}>{children}</div>;
}