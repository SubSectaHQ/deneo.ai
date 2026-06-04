/**
 * DS: ProjectCard
 *
 * Purpose: Showcase card for a project/system. Used in grid lists.
 *
 * Variants:
 *   default  — standard card with optional color accent line
 *   compact  — reduced padding, no description, for dense grids
 *   featured — wider, shows metrics row
 *
 * States: default, hover (lift + border glow + arrow animate)
 * Mobile: full-width stack, 1 col → 2 col → 3 col grid
 * Animation: fadeUp on scroll-into-view, hover lift y-3
 * Spacing: p-6 default
 * Typography: font-mono project name, text-sm description, text-[10px] labels
 */

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function ProjectCard({
  title,
  slug,
  desc,
  status = 'live',
  category,
  color = '#3B82F6',
  metrics,
  tags,
  variant = 'default',
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ delay, duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -3, transition: { duration: 0.18 } }}
    >
      <Link
        to={slug ? `/systems/${slug}` : '#'}
        className="block h-full p-6 rounded-2xl border border-[rgba(59,130,246,0.1)] bg-[#070B18]
                   hover:border-[rgba(59,130,246,0.28)] hover:shadow-[0_8px_40px_rgba(59,130,246,0.15)]
                   transition-all duration-300 group relative overflow-hidden"
      >
        {/* Top colour accent line */}
        <div
          className="absolute top-0 left-0 w-24 h-px opacity-60"
          style={{ background: `linear-gradient(90deg, ${color}80, transparent)` }}
        />

        <div className="flex items-start justify-between mb-4">
          <StatusBadge status={status} />
          {category && (
            <span className="font-mono text-[10px] text-[#475569] tracking-widest uppercase">
              {category.replace('_', ' ')}
            </span>
          )}
          <ArrowUpRight className="w-4 h-4 text-[#334155] group-hover:text-[#00D4FF] transition-colors duration-200 flex-shrink-0" />
        </div>

        <h3
          className="font-mono text-sm font-bold tracking-wide mb-2"
          style={{ color }}
        >
          {title}
        </h3>

        {variant !== 'compact' && desc && (
          <p className="text-sm text-[#64748B] leading-relaxed line-clamp-2">{desc}</p>
        )}

        {/* Metrics row (featured variant) */}
        {variant === 'featured' && metrics && metrics.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {metrics.slice(0, 3).map((m, i) => (
              <div
                key={i}
                className="px-2.5 py-1 rounded-md bg-[rgba(59,130,246,0.08)] border border-[rgba(59,130,246,0.12)]
                           font-mono text-[10px] text-[#3B82F6] tracking-wider"
              >
                {m.value} <span className="text-[#475569]">{m.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* Tags */}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-4">
            {tags.map((tag, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded text-[10px] text-[#475569]
                           bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.06)] tracking-wide"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </Link>
    </motion.div>
  );
}