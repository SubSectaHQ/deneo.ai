import { motion } from 'framer-motion';

const TECH_COLORS = {
  'Next.js': 'text-white',
  'React': 'text-cyan-400',
  'TypeScript': 'text-blue-400',
  'Python': 'text-yellow-400',
  'Node.js': 'text-emerald-400',
  'PostgreSQL': 'text-blue-300',
  'Redis': 'text-red-400',
  'AWS': 'text-amber-400',
  'Vercel': 'text-white',
  'Docker': 'text-blue-400',
  'Kubernetes': 'text-blue-500',
  'OpenAI': 'text-emerald-400',
  'Supabase': 'text-emerald-300',
  'Stripe': 'text-purple-400',
};

export default function TechStackRail({ techStack = [] }) {
  if (!techStack || techStack.length === 0) return null;

  return (
    <div className="system-panel p-6">
      <div className="flex items-center gap-2 mb-5">
        <div className="w-1 h-4 bg-gradient-to-b from-purple-400 to-electric-blue rounded-full" />
        <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">Tech Stack</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {techStack.map((tech, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
            className={`px-3 py-1.5 rounded-md border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] font-mono text-xs tracking-wide hover:border-[rgba(59,130,246,0.3)] transition-all duration-200 cursor-default ${
              TECH_COLORS[tech] || 'text-[#94A3B8]'
            }`}
          >
            {tech}
          </motion.span>
        ))}
      </div>
    </div>
  );
}