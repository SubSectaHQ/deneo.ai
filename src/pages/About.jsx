import { motion } from 'framer-motion';
import GlobalLayout from '../components/layout/GlobalLayout';
import CommandButton from '../components/ui/CommandButton';

const PHILOSOPHY_POINTS = [
  {
    number: '01',
    title: 'Design the data model first',
    desc: 'The database schema is the most important decision in any project. Get it wrong and every feature that follows is harder. Get it right and the rest tends to fall into place.',
  },
  {
    number: '02',
    title: 'Reliability is a constraint, not a feature',
    desc: 'Systems that break under pressure are not systems — they\'re prototypes. I design for failure from the start, not as an afterthought.',
  },
  {
    number: '03',
    title: 'AI needs guardrails, not just capability',
    desc: 'An LLM that can\'t be audited or overridden is a liability. I build AI workflows with logging, error handling, and clear human control points.',
  },
  {
    number: '04',
    title: 'The best abstraction is one you don\'t think about',
    desc: 'Good architecture is invisible. The right cache layer, the right queue, the right index — they make the system work without the team having to work around them.',
  },
];

export default function About() {
  return (
    <GlobalLayout>
      <div className="min-h-screen pt-28 pb-32 relative">
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 relative">
          {/* Identity */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-24"
          >
            <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">About</span>
            <div className="mt-8 grid md:grid-cols-2 gap-16 items-start">
              <div>
                <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight leading-tight">
                  Deneo.<br />
                  <span className="text-gradient">Systems</span><br />
                  Builder.
                </h1>
                <p className="text-[#94A3B8] leading-relaxed mb-6">
                  I build practical AI-powered systems, automation tools, and digital platforms
                  for real operational problems. My work focuses on reliability, clarity, and
                  turning complex workflows into systems people can actually use.
                </p>
                <p className="text-[#94A3B8] leading-relaxed">
                  I'm particularly interested in event technology, internal tooling, and AI workflows
                  that are transparent and auditable. If you have a problem that needs a proper system
                  built around it — not just a quick fix — I'd like to hear about it.
                </p>
              </div>

              {/* Identity panel */}
              <div className="system-panel p-6 space-y-4">
                {[
                  { label: 'Focus', value: 'AI · Automation · Event Tech' },
                  { label: 'Status', value: 'Taking New Projects' },
                  { label: 'Approach', value: 'Practical, not hype-driven' },
                  { label: 'Response Time', value: 'Within 24 hours' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-3 border-b border-[rgba(59,130,246,0.08)] last:border-0">
                    <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">{item.label}</span>
                    <span className="font-mono text-sm text-white">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* How I think */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-24"
          >
            <div className="flex items-center gap-2 mb-12">
              <div className="w-1 h-4 bg-gradient-to-b from-electric-blue to-cyan-accent rounded-full" />
              <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">How I Think About Engineering</span>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {PHILOSOPHY_POINTS.map((point, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="p-6 rounded-xl border border-[rgba(59,130,246,0.1)] bg-[#070B18] hover:border-[rgba(59,130,246,0.25)] transition-all duration-300"
                >
                  <div className="font-mono text-[11px] text-[#475569] tracking-widest mb-4">{point.number}</div>
                  <h3 className="text-base font-bold text-white mb-3">{point.title}</h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">{point.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center pt-8 border-t border-[rgba(59,130,246,0.08)]"
          >
            <p className="text-[#94A3B8] mb-8 leading-relaxed">
              If you have a system that needs to be designed properly — not just shipped — I'd like to hear about it.
            </p>
            <CommandButton label="Get in Touch" to="/contact" variant="primary" size="lg" />
          </motion.div>
        </div>
      </div>
    </GlobalLayout>
  );
}