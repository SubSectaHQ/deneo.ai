import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SystemTopology from './SystemTopology';

const METRICS = [
  { label: 'Systems Online', value: '3', unit: '/ 6', color: '#10B981' },
  { label: 'Avg Latency', value: '143', unit: 'ms', color: '#3B82F6' },
  { label: 'Events Processed', value: '2.4M', unit: '+', color: '#00D4FF' },
  { label: 'Active Nodes', value: '47', unit: '', color: '#3B82F6' },
  { label: 'Uptime', value: '99.98', unit: '%', color: '#10B981' },
];

function MetricCounter({ metric, index }) {
  const [displayed, setDisplayed] = useState('0');

  useEffect(() => {
    const timer = setTimeout(() => setDisplayed(metric.value), 400 + index * 120);
    return () => clearTimeout(timer);
  }, [metric.value, index]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="flex flex-col gap-1 p-4 rounded-lg border border-[rgba(59,130,246,0.1)] bg-[#070B18] hover:border-[rgba(59,130,246,0.25)] transition-all duration-200"
    >
      <div className="text-[10px] font-mono text-[#475569] tracking-widest uppercase">{metric.label}</div>
      <div className="flex items-baseline gap-0.5">
        <span
          className="text-2xl font-black font-mono tabular-nums"
          style={{ color: metric.color }}
        >
          {displayed}
        </span>
        <span className="text-sm font-mono text-[#475569]">{metric.unit}</span>
      </div>
    </motion.div>
  );
}

export default function LiveSystemStatus() {
  const [tick, setTick] = useState(0);

  // Subtle heartbeat to keep it feeling "live"
  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative px-6 py-24 border-t border-[rgba(59,130,246,0.07)]">
      <div className="absolute inset-0 grid-bg-dense opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-glow" />
              <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">
                live system status
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
              Infrastructure<br />
              <span className="text-gradient">operations centre</span>
            </h2>
          </div>

          {/* Live indicator */}
          <div className="flex items-center gap-3 px-4 py-2.5 rounded-lg border border-[rgba(16,185,129,0.2)] bg-[rgba(16,185,129,0.06)]">
            <motion.span
              className="w-2 h-2 rounded-full bg-emerald-400"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
            <span className="font-mono text-[11px] text-emerald-400 tracking-widest">MONITORING ACTIVE</span>
            <span className="font-mono text-[10px] text-[#475569]">
              T+{String(tick * 4).padStart(4, '0')}s
            </span>
          </div>
        </motion.div>

        {/* Live metrics strip */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-10">
          {METRICS.map((m, i) => (
            <MetricCounter key={m.label} metric={m} index={i} />
          ))}
        </div>

        {/* Topology canvas */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="rounded-xl border border-[rgba(59,130,246,0.12)] bg-[#070B18] overflow-hidden"
        >
          {/* Canvas header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-[rgba(59,130,246,0.08)] bg-[#0D1526]">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-500/50" />
                <span className="w-2 h-2 rounded-full bg-amber-500/50" />
                <span className="w-2 h-2 rounded-full bg-emerald-500/50" />
              </div>
              <span className="font-mono text-[10px] text-[#475569] tracking-widest">
                DENEO.AI — NODE TOPOLOGY v1.0
              </span>
            </div>
            <div className="flex items-center gap-4 font-mono text-[10px] text-[#475569]">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> ONLINE
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" /> DEV
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" /> CONCEPT
              </span>
            </div>
          </div>

          {/* Topology diagram */}
          <div className="p-6">
            <SystemTopology key={tick} />
          </div>

          {/* Canvas footer */}
          <div className="px-5 py-2.5 border-t border-[rgba(59,130,246,0.06)] bg-[#0A1020] flex items-center justify-between">
            <span className="font-mono text-[9px] text-[#475569] tracking-widest">
              HOVER NODES TO INSPECT SYSTEM ARCHITECTURE
            </span>
            <span className="font-mono text-[9px] text-[#475569]">
              6 NODES · 8 CONNECTIONS · 3 ONLINE
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}