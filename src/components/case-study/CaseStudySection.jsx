import { motion } from 'framer-motion';

export default function CaseStudySection({ eyebrow, children, index = 0 }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: 0.05 * index }}
      className="px-6 py-16 border-b border-[rgba(255,255,255,0.05)]"
    >
      <div className="max-w-5xl mx-auto">
        <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase block mb-5">
          {eyebrow}
        </span>
        <div className="text-[#94A3B8] leading-relaxed text-base max-w-3xl space-y-4">
          {children}
        </div>
      </div>
    </motion.section>
  );
}