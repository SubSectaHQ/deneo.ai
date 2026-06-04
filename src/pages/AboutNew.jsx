import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { trackPageView } from '@/lib/analytics';
import GlobalLayout from '../components/layout/GlobalLayout';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Code2, Zap, Shield } from 'lucide-react';

const APPROACH = [
  {
    number: '01',
    title: 'Design the data model first',
    desc: 'The database schema is the most important decision in any project. Get it wrong and every feature that follows is harder.',
    icon: Code2,
  },
  {
    number: '02',
    title: 'Reliability is a constraint, not a feature',
    desc: 'Systems that break under pressure are prototypes. I design for failure from the start, not as an afterthought.',
    icon: Shield,
  },
  {
    number: '03',
    title: 'Automation needs guardrails',
    desc: 'A workflow that cannot be audited or overridden is a liability. Logging, error handling, and clear control points are non-negotiable.',
    icon: Zap,
  },
  {
    number: '04',
    title: 'Simplicity is the product decision',
    desc: 'Good architecture is invisible. The right abstraction makes the system work without the team having to work around it.',
    icon: Code2,
  },
];

const STACK = [
  'React', 'TypeScript', 'JavaScript', 'Node.js',
  'C#', 'PostgreSQL', 'CSS', 'Cloud infrastructure',
];

export default function AboutNew() {
  useEffect(() => {
    trackPageView('/about');
  }, []);

  return (
    <GlobalLayout>
      <div className="min-h-screen pt-32 pb-32 relative">
        {/* Gradient backdrops */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-blue-500/15 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-40 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-indigo-500/12 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">

          {/* Hero section */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-32"
          >
            <span className="font-mono text-[10px] text-[#334155] tracking-[0.3em] uppercase block mb-8">
              About
            </span>

            <h1 className="text-6xl md:text-7xl font-black text-white tracking-tight leading-tight mb-8">
              Deneo.
            </h1>
            <p className="text-2xl md:text-3xl text-gradient font-bold mb-12">
              Systems builder with 5+ years shipping production software.
            </p>

            <div className="grid md:grid-cols-[1fr_1.3fr] gap-16 items-start">
              <div className="space-y-6 text-[#94A3B8] leading-relaxed text-lg font-light">
                <p>
                  I build software for people who actually need it to work. Not demos, not MVPs—real systems that teams depend on.
                </p>
                <p>
                  Most of my projects start because existing tools don't quite fit the way real operators work. Rather than forcing teams to adapt to software, I prefer building systems around the workflow itself.
                </p>
                <p>
                  Over the last five years I've built ticketing platforms, scanner infrastructure, business automation tools, community platforms, studio management software, and digital products for operational teams.
                </p>
                <p>
                  I enjoy solving complicated problems and making them feel simple.
                </p>
              </div>

              {/* Profile card — premium version */}
              <motion.div 
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-gradient-to-br from-blue-500/12 via-cyan-500/8 to-indigo-500/5 border-2 border-blue-500/25 glass-elevated rounded-3xl p-10 space-y-8 backdrop-blur-xl hover:border-blue-500/40 transition-all duration-300"
              >
                <div>
                  <p className="font-mono text-[9px] text-blue-400 tracking-widest uppercase mb-8 font-black">Profile</p>
                  <div className="space-y-5">
                    {[
                      { label: 'Years building', value: '5+', color: 'text-blue-300' },
                      { label: 'Based in', value: 'Australia', color: 'text-cyan-300' },
                      { label: 'Focus', value: 'Event Tech · Automation', color: 'text-emerald-300' },
                      { label: 'Status', value: 'Available', color: 'text-emerald-400' },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between pb-4 border-b border-blue-500/10 last:border-0">
                        <span className="font-mono text-[10px] text-[#475569] tracking-widest uppercase">{item.label}</span>
                        <span className={`text-base font-black ${item.color}`}>{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8 border-t border-blue-500/15">
                  <p className="font-mono text-[9px] text-blue-400 tracking-widest uppercase mb-6 font-black">Tech Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {STACK.map((tech, i) => {
                      const colors = [
                        'from-blue-500/20 to-blue-500/10 text-blue-300 border-blue-500/30',
                        'from-cyan-500/20 to-cyan-500/10 text-cyan-300 border-cyan-500/30',
                        'from-emerald-500/20 to-emerald-500/10 text-emerald-300 border-emerald-500/30',
                        'from-violet-500/20 to-violet-500/10 text-violet-300 border-violet-500/30',
                        'from-indigo-500/20 to-indigo-500/10 text-indigo-300 border-indigo-500/30',
                      ];
                      const colorClass = colors[i % colors.length];
                      return (
                        <span key={tech} className={`px-3.5 py-2 rounded-full bg-gradient-to-br ${colorClass} text-xs font-semibold border`}>
                          {tech}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Engineering approach */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-32"
          >
            <div className="mb-20">
              <p className="font-mono text-[10px] text-[#334155] tracking-[0.25em] uppercase mb-6 block">
                How I approach engineering
              </p>
              <p className="text-3xl md:text-4xl font-black text-white leading-tight tracking-tight max-w-3xl mb-6">
                Architecture that makes systems <span className="text-gradient">reliable</span> and teams productive.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {APPROACH.map((point, i) => {
                const colors = [
                  { bg: 'from-blue-500/10 to-cyan-500/5', border: 'border-blue-500/25', accent: 'text-blue-400' },
                  { bg: 'from-emerald-500/10 to-teal-500/5', border: 'border-emerald-500/25', accent: 'text-emerald-400' },
                  { bg: 'from-violet-500/10 to-indigo-500/5', border: 'border-violet-500/25', accent: 'text-violet-400' },
                  { bg: 'from-amber-500/10 to-orange-500/5', border: 'border-amber-500/25', accent: 'text-amber-400' },
                ];
                const color = colors[i % colors.length];
                const Icon = point.icon;

                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className={`bg-gradient-to-br ${color.bg} border-2 ${color.border} rounded-3xl p-8 backdrop-blur-sm hover:border-opacity-100 transition-all duration-300 group`}
                  >
                    <div className="flex items-start gap-4 mb-6">
                      <span className={`font-mono text-xl font-black ${color.accent} tracking-widest`}>
                        {point.number}
                      </span>
                      <Icon className={`w-6 h-6 ${color.accent} opacity-60 group-hover:opacity-100 transition-opacity`} />
                    </div>
                    <h3 className="text-xl font-black text-white leading-tight mb-4 tracking-tight">{point.title}</h3>
                    <p className="text-[#94A3B8] text-base leading-relaxed font-light">{point.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-32 border-t border-[rgba(255,255,255,0.08)] pt-20"
          >
            <p className="text-[#94A3B8] text-lg leading-relaxed max-w-md mb-8 font-light">
              If you have a system that needs to be designed properly — not just shipped — I'd like to hear about it.
            </p>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-lg bg-gradient-to-br from-white to-[#F0F4FF] text-[#050A14] text-sm font-black 
                         hover:shadow-lg hover:shadow-white/20 hover:scale-105 transition-all duration-200"
            >
              Get in touch
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
            </Link>
          </motion.div>

        </div>
      </div>
    </GlobalLayout>
  );
}