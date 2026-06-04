import { motion } from 'framer-motion';

export default function NodeTooltip({ node, pos, containerDims, statusConfig }) {
  const status = statusConfig[node.status];
  const PANEL_W = 240;
  const PANEL_H = 210;

  // Keep tooltip within container bounds
  let left = pos.x + 20;
  let top = pos.y - PANEL_H / 2;

  if (left + PANEL_W > containerDims.w - 8) left = pos.x - PANEL_W - 20;
  if (top < 8) top = 8;
  if (top + PANEL_H > containerDims.h - 8) top = containerDims.h - PANEL_H - 8;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: 4 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="absolute pointer-events-none z-50"
      style={{ left, top, width: PANEL_W }}
    >
      <div className="glass-elevated rounded-xl p-4 border shadow-panel" style={{ borderColor: `${node.color}30` }}>
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="text-[10px] font-mono text-[#475569] tracking-widest uppercase mb-0.5">
              {node.sublabel}
            </div>
            <div className="text-sm font-bold text-white leading-tight">{node.label}</div>
          </div>
          <span
            className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-mono tracking-widest font-semibold"
            style={{ color: status.color, background: `${status.color}15`, border: `1px solid ${status.color}30` }}
          >
            <span
              className="w-1 h-1 rounded-full inline-block"
              style={{ background: status.color, boxShadow: `0 0 4px ${status.color}` }}
            />
            {status.label}
          </span>
        </div>

        {/* Metrics row */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          {[
            { label: 'Version', value: node.version },
            { label: 'Throughput', value: node.throughput },
            { label: 'Latency', value: node.latency },
          ].map((m) => (
            <div key={m.label} className="col-span-1">
              <div className="text-[9px] font-mono text-[#475569] tracking-widest uppercase">{m.label}</div>
              <div className="text-[11px] font-mono font-semibold text-white mt-0.5">{m.value}</div>
            </div>
          ))}
        </div>

        {/* Description */}
        <p className="text-[10px] text-[#94A3B8] leading-relaxed mb-3 border-t border-[rgba(59,130,246,0.1)] pt-3">
          {node.desc}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1">
          {node.tech.map((t) => (
            <span
              key={t}
              className="px-1.5 py-0.5 rounded text-[9px] font-mono text-[#94A3B8] bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.07)]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}