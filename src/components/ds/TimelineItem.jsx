/**
 * DS: TimelineItem
 *
 * Purpose: A single entry in a vertical timeline (work history, project milestones).
 *
 * Variants:
 *   default  — dot + vertical line, date left, content right
 *   compact  — reduced spacing, no connector line (use in stacks)
 *
 * States: default, hover (dot brightens, border glows)
 * Mobile: stacks vertically, date moves above content
 * Animation: fadeUp with index-based delay
 * Spacing: pb-10 between items, dot is w-2 h-2
 * Typography: font-mono date, text-base title, text-sm body
 */

import { motion } from 'framer-motion';

export default function TimelineItem({
  date,
  title,
  subtitle,
  body,
  tags = [],
  index = 0,
  variant = 'default',
  last = false,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.45 }}
      className={`relative flex gap-6 md:gap-10 ${variant === 'default' && !last ? 'pb-10' : ''}`}
    >
      {/* Left: date */}
      <div className="hidden md:block w-28 flex-shrink-0 pt-1 text-right">
        <span className="font-mono text-[11px] text-[#475569] tracking-widest">{date}</span>
      </div>

      {/* Center: dot + line */}
      {variant === 'default' && (
        <div className="relative flex flex-col items-center flex-shrink-0">
          <div className="w-2 h-2 rounded-full bg-[#3B82F6] shadow-[0_0_8px_rgba(59,130,246,0.6)] mt-1.5 z-10" />
          {!last && (
            <div className="absolute top-4 w-px flex-1 h-full bg-gradient-to-b from-[rgba(59,130,246,0.3)] to-transparent" />
          )}
        </div>
      )}

      {/* Right: content */}
      <div className="flex-1 pb-2 group hover:border-l-2 hover:border-[rgba(59,130,246,0.25)] hover:pl-3 transition-all duration-200">
        {/* Mobile date */}
        <span className="md:hidden block font-mono text-[11px] text-[#475569] tracking-widest mb-1">{date}</span>

        <h3 className="text-base font-bold text-white mb-0.5 leading-snug">{title}</h3>
        {subtitle && <p className="text-sm text-[#3B82F6] font-mono mb-2">{subtitle}</p>}
        {body && <p className="text-sm text-[#94A3B8] leading-relaxed">{body}</p>}

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded text-[10px] text-[#475569] bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.06)]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}