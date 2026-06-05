import { motion } from 'framer-motion';

export default function FeatureList({ features }) {
  if (!features || features.length === 0) return null;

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
          Core Features
        </span>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group relative min-h-40 overflow-hidden border border-[rgba(59,130,246,0.14)] bg-[#070B18]/90 p-5 transition-colors hover:border-cyan-400/25"
            >
              <span className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-cyan-400/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="font-mono text-[9px] text-[#475569] tracking-widest">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="text-sm font-semibold text-white mt-4 mb-2">{f.title}</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
