/**
 * SectionHeading — the one canonical section header for the site.
 *
 * Editorial treatment in the DENEO.AI language: a mono eyebrow, an
 * Instrument-Serif display headline at its correct (single) weight, and an
 * optional lede. Using one component keeps every section's rhythm, type scale,
 * and entrance motion consistent instead of bespoke per-section markup.
 *
 * Props:
 *   eyebrow    — small mono kicker (string)
 *   title      — headline (string or node; pass a <span className="text-gradient"> for accents)
 *   subtext    — supporting lede (string or node)
 *   align      — 'left' | 'center'
 *   accent     — tint the eyebrow cyan
 *   className  — extra classes on the wrapper
 */

import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  subtext = '',
  align = 'left',
  accent = false,
  className = '',
}) {
  const alignCls =
    align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`flex max-w-3xl flex-col ${alignCls} ${className}`}
    >
      {eyebrow && (
        <span className={`eyebrow mb-5 block ${accent ? 'eyebrow-accent' : ''}`}>{eyebrow}</span>
      )}
      {title && <h2 className="display-2 text-white">{title}</h2>}
      {subtext && <p className="lede mt-5 max-w-2xl">{subtext}</p>}
    </motion.div>
  );
}
