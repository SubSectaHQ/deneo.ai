import { motion } from 'framer-motion';

const STATUS_CONFIG = {
  completed:   { label: 'Completed',   dot: 'bg-emerald-400' },
  in_progress: { label: 'In Progress', dot: 'bg-[#3B82F6]' },
  planned:     { label: 'Planned',     dot: 'bg-[#475569]' },
};

export default function RoadmapList({ roadmap }) {
  if (!roadmap || roadmap.length === 0) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className="px-6 py-16 border-b border-[rgba(255,255,255,0.05)]"
    >
      <div className="max-w-5xl mx-auto">
        <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase block mb-8">
          Future Roadmap
        </span>
        <div className="space-y-4">
          {roadmap.map((item, i) => {
            const cfg = STATUS_CONFIG[item.status] || STATUS_CONFIG.planned;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="flex items-start gap-4 p-4 rounded-lg border border-[rgba(59,130,246,0.08)] bg-[#070B18]"
              >
                <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${cfg.dot}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-sm font-medium text-white">{item.title}</span>
                    <span className="font-mono text-[10px] text-[#475569] tracking-wider">{cfg.label}</span>
                  </div>
                  {item.desc && (
                    <p className="text-xs text-[#64748B] leading-relaxed">{item.desc}</p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}