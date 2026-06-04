/**
 * DS: TestimonialCard
 *
 * Purpose: Displays a quote, attribution, and optional project context.
 *
 * Variants:
 *   default  — glass card with quote mark
 *   featured — larger card, accent left-border, name prominent
 *   compact  — minimal, no card background, just text
 *
 * States: default, hover (subtle border glow)
 * Mobile: full-width, stacks in grid
 * Animation: fadeUp on scroll entry
 * Spacing: p-6 default
 * Typography: text-base quote, text-sm attribution, text-[11px] role
 */

import { motion } from 'framer-motion';

export default function TestimonialCard({
  quote,
  name,
  role,
  company,
  project,
  variant = 'default',
  index = 0,
}) {
  const wrapperClass = {
    default: 'p-6 rounded-2xl bg-[#070B18] border border-[rgba(59,130,246,0.1)] hover:border-[rgba(59,130,246,0.22)] transition-all duration-300',
    featured: 'p-8 rounded-2xl bg-[#070B18] border-l-2 border-l-[#3B82F6] border-t border-r border-b border-[rgba(59,130,246,0.1)] hover:border-[rgba(59,130,246,0.22)] transition-all duration-300',
    compact: 'py-4',
  }[variant];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.45 }}
      className={wrapperClass}
    >
      {/* Quote mark */}
      {variant !== 'compact' && (
        <div className="font-mono text-2xl text-[rgba(59,130,246,0.3)] leading-none mb-4 select-none">"</div>
      )}

      <p className="text-base text-[#94A3B8] leading-relaxed mb-5 italic">
        {quote}
      </p>

      <div className="flex items-center gap-3">
        {/* Avatar placeholder */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#00D4FF] flex items-center justify-center flex-shrink-0">
          <span className="text-[10px] font-black text-[#050A14]">
            {name?.charAt(0).toUpperCase()}
          </span>
        </div>
        <div>
          <div className="text-sm font-semibold text-white">{name}</div>
          <div className="font-mono text-[10px] text-[#475569] tracking-wider">
            {role}{company ? ` · ${company}` : ''}{project ? ` · ${project}` : ''}
          </div>
        </div>
      </div>
    </motion.div>
  );
}