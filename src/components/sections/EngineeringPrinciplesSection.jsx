import { motion } from 'framer-motion';
import { Code2, Shield, Zap, Lightbulb } from 'lucide-react';

const PRINCIPLES = [
  {
    number: '01',
    title: 'Design the data model first',
    description: 'The database schema is the most important decision. Get it wrong and every feature that follows is harder to build.',
    icon: Code2,
    color: 'from-blue-500/10 to-cyan-500/5',
    border: 'border-blue-500/25',
    accent: 'text-blue-400',
    bar: 'bg-blue-400',
  },
  {
    number: '02',
    title: 'Reliability is a constraint',
    description: 'Systems that break under pressure are prototypes. Design for failure from the start, not as an afterthought.',
    icon: Shield,
    color: 'from-emerald-500/10 to-teal-500/5',
    border: 'border-emerald-500/25',
    accent: 'text-emerald-400',
    bar: 'bg-emerald-400',
  },
  {
    number: '03',
    title: 'Automation needs guardrails',
    description: 'A workflow that cannot be audited or overridden is a liability. Logging, error handling, and control points are non-negotiable.',
    icon: Zap,
    color: 'from-violet-500/10 to-indigo-500/5',
    border: 'border-violet-500/25',
    accent: 'text-violet-400',
    bar: 'bg-violet-400',
  },
  {
    number: '04',
    title: 'Simplicity is the product decision',
    description: 'Good architecture is invisible. The right abstraction makes the system work without teams having to work around it.',
    icon: Lightbulb,
    color: 'from-amber-500/10 to-orange-500/5',
    border: 'border-amber-500/25',
    accent: 'text-amber-400',
    bar: 'bg-amber-400',
  },
];

export default function EngineeringPrinciplesSection() {
  return (
    <section className="relative py-32 px-6 md:px-12">
      {/* Backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(99,102,241,0.07),transparent_38%,rgba(245,158,11,0.06)_78%,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-300/30 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 max-w-2xl"
        >
          <span className="font-mono text-[10px] text-[#334155] tracking-[0.3em] uppercase block mb-6">
            Engineering Foundation
          </span>
          <h2 className="text-5xl md:text-6xl font-black text-white tracking-tight leading-tight mb-6">
            How systems are <span className="text-gradient">actually built.</span>
          </h2>
          <p className="text-lg text-[#94A3B8] leading-relaxed font-light">
            Four principles that separate production systems from everything else. These guide every decision.
          </p>
        </motion.div>

        {/* Principles grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {PRINCIPLES.map((principle, i) => {
            const Icon = principle.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className={`relative bg-gradient-to-br ${principle.color} border-2 ${principle.border} rounded-3xl p-8 backdrop-blur-sm hover:border-opacity-100 transition-all duration-300 group`}
              >
                {/* Top accent bar */}
                <div className={`absolute top-0 left-0 h-1 w-16 rounded-full ${principle.bar} opacity-60 group-hover:w-24 transition-all duration-300`} />

                {/* Number + Icon */}
                <div className="flex items-start justify-between mb-6">
                  <span className={`font-mono text-2xl font-black ${principle.accent} tracking-widest`}>
                    {principle.number}
                  </span>
                  <Icon className={`w-6 h-6 ${principle.accent} opacity-60 group-hover:opacity-100 transition-opacity`} />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-black text-white tracking-tight mb-4 leading-tight">
                  {principle.title}
                </h3>

                {/* Description */}
                <p className="text-[#94A3B8] text-base leading-relaxed font-light">
                  {principle.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
