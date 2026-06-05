import { motion } from 'framer-motion';

export default function ChallengeList({ challenges }) {
  if (!challenges || challenges.length === 0) return null;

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
          Technical Challenges
        </span>
        <div className="grid gap-4">
          {challenges.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="grid gap-4 border border-amber-400/15 bg-amber-400/[0.035] p-5 md:grid-cols-[6rem_1fr]"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber-300">
                Challenge {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-white mb-1.5">{c.title}</h3>
                <p className="text-sm text-[#64748B] leading-relaxed">{c.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
