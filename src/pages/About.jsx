import { motion } from 'framer-motion';
import GlobalLayout from '../components/layout/GlobalLayout';
import CommandButton from '../components/ui/CommandButton';

const APPROACH = [
  {
    number: '01',
    title: 'Design the data model first',
    desc: 'The database schema is the most important decision in any project. Get it wrong and every feature that follows is harder. Get it right and the rest tends to fall into place.',
  },
  {
    number: '02',
    title: 'Reliability is a constraint, not a feature',
    desc: "Systems that break under pressure are prototypes. I design for failure from the start, not as an afterthought.",
  },
  {
    number: '03',
    title: 'AI needs guardrails, not just capability',
    desc: "An AI workflow that can't be audited or overridden is a liability. I build AI-assisted tools with logging, error handling, and clear human control points.",
  },
  {
    number: '04',
    title: 'Simplicity is a product decision',
    desc: "Good architecture is invisible. The right abstraction makes the system work without the team having to work around it.",
  },
];

const STACK = [
  'React', 'TypeScript', 'JavaScript', 'CSS',
  'C#', 'Node.js', 'PostgreSQL',
  'AI-assisted development', 'Modern cloud infrastructure',
];

export default function About() {
  return (
    <GlobalLayout>
      <div className="min-h-screen pt-28 pb-32 relative">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 relative">

          {/* Identity */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-28"
          >
            <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">About</span>
            <div className="mt-8 grid md:grid-cols-2 gap-16 items-start">
              <div>
                <h1 className="text-4xl md:text-6xl font-black text-white mb-7 tracking-tight leading-tight">
                  Deneo.<br />
                  <span className="text-gradient">Systems</span><br />
                  Builder.
                </h1>
                <div className="space-y-5 text-[#94A3B8] leading-relaxed">
                  <p>
                    I build practical software systems that solve operational problems.
                  </p>
                  <p>
                    My work sits at the intersection of automation, event technology,
                    AI-assisted development, and product engineering.
                  </p>
                  <p>
                    Rather than building features, I focus on building systems that are reliable,
                    maintainable, and genuinely useful.
                  </p>
                  <p>
                    Over the last five years I've worked on projects spanning ticketing platforms,
                    scanner infrastructure, community systems, digital products,
                    and business automation tools.
                  </p>
                  <p>
                    I enjoy taking complicated workflows and turning them into software that
                    feels effortless to use.
                  </p>
                </div>
              </div>

              {/* Quick stats panel */}
              <div className="space-y-5">
                <div className="system-panel p-6 space-y-1">
                  {[
                    { label: 'Experience', value: '5+ Years' },
                    { label: 'Focus', value: 'Event Tech · Automation · AI' },
                    { label: 'Status', value: 'Available for Projects' },
                    { label: 'Approach', value: 'Practical, not hype-driven' },
                    { label: 'Response Time', value: 'Within 24 hours' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between py-3 border-b border-[rgba(59,130,246,0.07)] last:border-0"
                    >
                      <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">{item.label}</span>
                      <span className="font-mono text-sm text-white text-right">{item.value}</span>
                    </div>
                  ))}
                </div>

                {/* Tech stack */}
                <div className="system-panel p-6">
                  <span className="font-mono text-[10px] text-[#475569] tracking-widest uppercase block mb-4">Tech Stack</span>
                  <div className="flex flex-wrap gap-2">
                    {STACK.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono text-[#94A3B8] px-2.5 py-1 rounded-md
                                   border border-[rgba(59,130,246,0.12)] bg-[rgba(59,130,246,0.04)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* How I approach engineering */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-28"
          >
            <div className="flex items-center gap-2 mb-12">
              <div className="w-1 h-4 bg-gradient-to-b from-electric-blue to-cyan-accent rounded-full" />
              <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">How I Approach Engineering</span>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {APPROACH.map((point, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="p-6 rounded-2xl border border-[rgba(59,130,246,0.1)] bg-[#070B18]
                             hover:border-[rgba(59,130,246,0.22)] transition-all duration-300"
                >
                  <div className="font-mono text-[11px] text-[#3B82F6] tracking-widest mb-4">{point.number}</div>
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
            <p className="text-[#64748B] mb-8 leading-relaxed">
              If you have a system that needs to be designed properly — not just shipped — I'd like to hear about it.
            </p>
            <CommandButton label="Get in Touch" to="/contact" variant="primary" size="lg" />
          </motion.div>
        </div>
      </div>
    </GlobalLayout>
  );
}