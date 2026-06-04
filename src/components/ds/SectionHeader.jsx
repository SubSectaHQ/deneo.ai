/**
 * DS: SectionHeader
 *
 * Purpose: Standardised eyebrow + heading + optional subtext block for sections.
 *
 * Variants:
 *   left    — left-aligned (default)
 *   center  — centered
 *
 * Props:
 *   eyebrow    — small mono label above the heading
 *   heading    — main heading (supports JSX for gradient spans)
 *   sub        — optional subtitle / lead paragraph
 *   accentBar  — show vertical accent bar beside eyebrow (default false)
 *
 * Animation: fadeUp on viewport entry
 * Spacing: mb-16 default for the block
 * Typography: eyebrow 11px mono, heading 3xl–4xl black, sub base light
 */

import { motion } from 'framer-motion';

export default function SectionHeader({
  eyebrow,
  heading,
  sub,
  variant = 'left',
  accentBar = false,
  className = '',
}) {
  const align = variant === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`flex flex-col mb-16 ${align} ${className}`}
    >
      {eyebrow && (
        <div className={`flex items-center gap-2 mb-4 ${variant === 'center' ? 'justify-center' : ''}`}>
          {accentBar && (
            <div className="w-1 h-4 bg-gradient-to-b from-[#3B82F6] to-[#00D4FF] rounded-full flex-shrink-0" />
          )}
          <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">
            {eyebrow}
          </span>
        </div>
      )}

      {heading && (
        <h2 className="text-3xl md:text-4xl font-black text-white leading-tight tracking-tight">
          {heading}
        </h2>
      )}

      {sub && (
        <p className="mt-4 text-base text-[#64748B] leading-relaxed max-w-xl font-light">
          {sub}
        </p>
      )}
    </motion.div>
  );
}