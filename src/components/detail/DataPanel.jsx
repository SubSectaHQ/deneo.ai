import MetricCard from '@/components/ds/MetricCard';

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
          <MetricCard key={i} label={metric.label} value={metric.value} trend={metric.trend} index={i} />
        ))}
      </div>
    </div>
  );
}