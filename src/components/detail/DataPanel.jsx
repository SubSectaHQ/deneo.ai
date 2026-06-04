import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

function MetricCard({ metric, index }) {
  const TrendIcon = metric.trend === 'up' ? TrendingUp : metric.trend === 'down' ? TrendingDown : Minus;
  const trendColor = metric.trend === 'up' ? 'text-emerald-400' : metric.trend === 'down' ? 'text-red-400' : 'text-[#475569]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className="p-4 rounded-lg bg-[#0D1526] border border-[rgba(59,130,246,0.1)] hover:border-[rgba(59,130,246,0.25)] transition-all duration-200 group"
    >
      <div className="flex items-start justify-between mb-2">
        <span className="text-[10px] font-mono text-[#475569] tracking-widest uppercase">{metric.label}</span>
        {metric.trend && (
          <TrendIcon className={`w-3 h-3 ${trendColor}`} />
        )}
      </div>
      <div className="text-2xl font-black text-white group-hover:text-gradient transition-all duration-300">
        {metric.value}
      </div>
    </motion.div>
  );
}

const DEFAULT_METRICS = [
  { label: 'Uptime', value: '99.98%', trend: 'stable' },
  { label: 'Throughput', value: '12k/day', trend: 'up' },
  { label: 'Latency', value: '<200ms', trend: 'up' },
  { label: 'Scale', value: 'Enterprise', trend: 'stable' },
];

export default function DataPanel({ metrics, title = 'System Metrics' }) {
  const displayMetrics = metrics && metrics.length > 0 ? metrics : DEFAULT_METRICS;

  return (
    <div className="system-panel p-6">
      <div className="flex items-center gap-2 mb-5">
        <div className="w-1 h-4 bg-gradient-to-b from-cyan-accent to-electric-blue rounded-full" />
        <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">{title}</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {displayMetrics.map((metric, i) => (
          <MetricCard key={i} metric={metric} index={i} />
        ))}
      </div>
    </div>
  );
}