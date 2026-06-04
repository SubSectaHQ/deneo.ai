import { motion } from 'framer-motion';

export default function TechStack({ techStack }) {
  if (!techStack || techStack.length === 0) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className="px-6 py-16 border-b border-[rgba(255,255,255,0.05)]"
    >
      <div className="max-w-5xl mx-auto">
        <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase block mb-6">
          Technologies Used
        </span>
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech, i) => (
            <span
              key={i}
              className="px-3 py-1.5 rounded-md border border-[rgba(59,130,246,0.15)] bg-[#070B18] text-xs text-[#94A3B8] font-mono"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.section>
  );
}