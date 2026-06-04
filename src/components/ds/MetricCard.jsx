/**
 * DS: MetricCard
 *
 * Purpose: Displays a single KPI with optional trend indicator.
 *
 * Variants:
 *   default  — standard panel card
 *   inline   — no background, just the value+label stack
 *   compact  — smaller text, tighter padding for dense grids
 *
 * States: default, hover (value animates to gradient text)
 * Mobile: 2-col grid recommended
 * Animation: fadeUp with index-based delay
 * Spacing: p-4 default
 * Typography: text-[10px] mono label, text-2xl black value
 */

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const TREND_ICON  = { up: TrendingUp, down: TrendingDown, stable: Minus };
const TREND_COLOR = { up: 'text-emerald-400', down: 'text-red-400', stable: 'text-[#475569]' };

export default function MetricCard({
  label,
  value,
  trend,
  index = 0,
  variant = 'default',
}) {
  const TIcon = trend ? TREND_ICON[trend] : null;

  const wrapperClass = {
    default: 'p-4 rounded-lg bg-[#0D1526] border border-[rgba(59,130,246,0.1)] hover:border-[rgba(59,130,246,0.25)] transition-all duration-200 group',
    compact: 'p-3 rounded-lg bg-[#0D1526] border border-[rgba(59,130,246,0.1)] hover:border-[rgba(59,130,246,0.2)] transition-all duration-200 group',
    inline:  'group',
  }[variant];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className={wrapperClass}
    >
      <div className="flex items-start justify-between mb-2">
        <span className="text-[10px] font-mono text-[#475569] tracking-widest uppercase">{label}</span>
        {TIcon && <TIcon className={`w-3 h-3 flex-shrink-0 ${TREND_COLOR[trend]}`} />}
      </div>
      <div className={`font-black text-white group-hover:bg-gradient-to-r group-hover:from-[#3B82F6] group-hover:to-[#00D4FF] group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300 ${variant === 'compact' ? 'text-xl' : 'text-2xl'}`}>
        {value}
      </div>
    </motion.div>
  );
}