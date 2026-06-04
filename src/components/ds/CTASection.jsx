/**
 * DS: CTASection
 *
 * Purpose: Full-width call-to-action section. Used at the bottom of pages.
 *
 * Props:
 *   heading   — main heading text (string or JSX)
 *   sub       — supporting paragraph
 *   primaryLabel / primaryTo — primary button
 *   secondaryLabel / secondaryTo — optional secondary button
 *   borderTop — show divider line above (default true)
 *
 * Variants:
 *   default   — centered column
 *   split     — heading left, button right (desktop)
 *
 * Animation: fadeUp on viewport entry
 * Spacing: py-32 default section padding
 * Typography: 4xl-5xl heading, base sub, xs button label
 */

import { motion } from 'framer-motion';
import Button from './Button';

export default function CTASection({
  heading,
  sub,
  primaryLabel = 'Get in Touch',
  primaryTo = '/contact',
  secondaryLabel,
  secondaryTo,
  borderTop = true,
  variant = 'default',
  className = '',
}) {
  return (
    <section
      className={`px-6 py-32 ${borderTop ? 'border-t border-[rgba(59,130,246,0.06)]' : ''} ${className}`}
    >
      <div
        className={`max-w-7xl mx-auto ${
          variant === 'split'
            ? 'flex flex-col md:flex-row items-center justify-between gap-8'
            : 'max-w-3xl mx-auto text-center'
        }`}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={variant === 'split' ? '' : ''}
        >
          {heading && (
            <h2 className="text-4xl md:text-5xl font-black text-white mb-5 tracking-tight leading-tight">
              {heading}
            </h2>
          )}
          {sub && (
            <p className="text-lg text-[#64748B] leading-relaxed max-w-xl mx-auto mb-10 font-light">
              {sub}
            </p>
          )}

          <div className={`flex gap-4 flex-wrap ${variant === 'default' ? 'justify-center' : ''}`}>
            <Button label={primaryLabel} to={primaryTo} variant="primary" size="lg" />
            {secondaryLabel && (
              <Button label={secondaryLabel} to={secondaryTo} variant="ghost" size="lg" />
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}