import { motion } from 'framer-motion';
import GlobalLayout from '../components/layout/GlobalLayout';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const APPROACH = [
  {
    number: '01',
    title: 'Design the data model first',
    desc: 'The database schema is the most important decision in any project. Get it wrong and every feature that follows is harder.',
  },
  {
    number: '02',
    title: 'Reliability is a constraint, not a feature',
    desc: 'Systems that break under pressure are prototypes. I design for failure from the start, not as an afterthought.',
  },
  {
    number: '03',
    title: 'Automation needs guardrails',
    desc: 'A workflow that cannot be audited or overridden is a liability. Logging, error handling, and clear control points are non-negotiable.',
  },
  {
    number: '04',
    title: 'Simplicity is the product decision',
    desc: 'Good architecture is invisible. The right abstraction makes the system work without the team having to work around it.',
  },
];

const STACK = [
  'React', 'TypeScript', 'JavaScript', 'Node.js',
  'C#', 'PostgreSQL', 'CSS', 'Cloud infrastructure',
];

export default function About() {
  return (
    <GlobalLayout>
      <div className="min-h-screen pt-32 pb-32">
        <div className="max-w-4xl mx-auto px-6 md:px-12">

          {/* Identity */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-32"
          >
            <span className="font-mono text-[10px] text-[#334155] tracking-[0.3em] uppercase">
              About
            </span>

            <h1 className="mt-8 text-[clamp(2.5rem,6vw,4.5rem)] font-black text-white tracking-tight leading-[1.05] mb-12">
              Deneo.<br />Systems Builder.
            </h1>

            <div className="grid md:grid-cols-[1fr_280px] gap-16 items-start">
              <div className="space-y-6 text-[#64748B] leading-relaxed text-base">
                <p>
                  I build software for people who actually need it to work.
                </p>
                <p>
                  Most of my projects start because existing tools don't quite fit the
                  way real operators work. Rather than forcing teams to adapt to software,
                  I prefer building systems around the workflow itself.
                </p>
                <p>
                  Over the last five years I've built ticketing platforms, scanner infrastructure,
                  business automation tools, community platforms, studio management software,
                  and digital products for operational teams.
                </p>
                <p>
                  I enjoy solving complicated problems and making them feel simple.
                </p>
              </div>

              {/* Facts panel */}
              <div className="space-y-0">
                {[
                  { label: 'Experience', value: '5+ Years' },
                  { label: 'Based in', value: 'Australia' },
                  { label: 'Focus', value: 'Event Tech · Automation' },
                  { label: 'Status', value: 'Available' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start justify-between py-4 border-b border-[rgba(255,255,255,0.05)] last:border-0"
                  >
                    <span className="font-mono text-[10px] text-[#334155] tracking-widest uppercase">{item.label}</span>
                    <span className="text-sm text-[#94A3B8] text-right">{item.value}</span>
                  </div>
                ))}

                <div className="pt-6">
                  <p className="font-mono text-[10px] text-[#334155] tracking-widest uppercase mb-4">Stack</p>
                  <div className="flex flex-wrap gap-y-2 gap-x-3">
                    {STACK.map((tech) => (
                      <span key={tech} className="font-mono text-xs text-[#475569]">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* How I approach things */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-mono text-[10px] text-[#334155] tracking-[0.25em] uppercase mb-12">
              How I approach engineering
            </p>

            <div className="space-y-0">
              {APPROACH.map((point, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  className="grid md:grid-cols-[80px_180px_1fr] gap-8 py-8 border-b border-[rgba(255,255,255,0.05)] first:border-t"
                >
                  <span className="font-mono text-xs text-[#334155]">{point.number}</span>
                  <h3 className="text-sm font-semibold text-white leading-snug">{point.title}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{point.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-28 border-t border-[rgba(255,255,255,0.05)] pt-20"
          >
            <p className="text-[#475569] text-base leading-relaxed max-w-md mb-8">
              If you have a system that needs to be designed properly — not just shipped — I'd like to hear about it.
            </p>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 text-white text-sm font-medium hover:text-[#94A3B8] transition-colors duration-200"
            >
              Get in touch
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </Link>
          </motion.div>

        </div>
      </div>
    </GlobalLayout>
  );
}