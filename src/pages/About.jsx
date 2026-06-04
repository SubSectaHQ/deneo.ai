import { motion } from 'framer-motion';
import GlobalLayout from '../components/layout/GlobalLayout';
import CommandButton from '../components/ui/CommandButton';

const PHILOSOPHY_POINTS = [
  {
    number: '01',
    title: 'Systems over solutions',
    desc: 'A solution solves a problem once. A system solves a class of problems forever. Every build starts with architecture, not code.',
  },
  {
    number: '02',
    title: 'Reliability is a product feature',
    desc: '99.98% uptime is not an accident — it is an engineering decision made at the architecture level, before a line of code is written.',
  },
  {
    number: '03',
    title: 'Intelligence must be observable',
    desc: 'AI systems that cannot be audited, traced, or overridden are liabilities. Every agent network I build has full observability built in.',
  },
  {
    number: '04',
    title: 'Speed is a design constraint',
    desc: 'Sub-200ms response times at enterprise scale require trade-offs. Understanding those trade-offs is the difference between a developer and a systems architect.',
  },
];

const TIMELINE = [
  { year: '2019', event: 'First production API — 50k daily users' },
  { year: '2020', event: 'Built real-time event infrastructure for 100+ events' },
  { year: '2021', event: 'Ticketing OS: 180k+ tickets processed / day' },
  { year: '2022', event: 'Scanner system deployed at scale, offline-first architecture' },
  { year: '2023', event: 'AI agent frameworks — first multi-agent production system' },
  { year: '2024', event: 'Enterprise AI systems — autonomous workflow orchestration' },
  { year: '2025', event: 'DENEO.AI — Developer Brand OS + full systems portfolio' },
];

export default function About() {
  return (
    <GlobalLayout>
      <div className="min-h-screen pt-28 pb-32 relative">
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 relative">
          {/* Founder identity */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-24"
          >
            <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">Identity System</span>
            <div className="mt-8 grid md:grid-cols-2 gap-16 items-start">
              <div>
                <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight leading-tight">
                  Denis.<br />
                  <span className="text-gradient">AI Systems</span><br />
                  Architect.
                </h1>
                <p className="text-[#94A3B8] leading-relaxed mb-6">
                  I build the infrastructure that powers events, enterprises, and intelligent systems.
                  Not features — systems. The kind of architecture that processes 180k+ tickets/day
                  without breaking a sweat, scans 2k+ barcodes/second in a stadium, and routes
                  decisions through AI agents that can explain every step.
                </p>
                <p className="text-[#94A3B8] leading-relaxed">
                  My work sits at the intersection of real-time infrastructure, AI orchestration,
                  and product engineering. I work with enterprises and ambitious founders who need
                  systems built right — not just built fast.
                </p>
              </div>

              {/* Identity panel */}
              <div className="system-panel p-6 space-y-4">
                {[
                  { label: 'Role', value: 'AI Systems Architect' },
                  { label: 'Focus', value: 'Enterprise + Scale' },
                  { label: 'Mode', value: 'Available for Projects' },
                  { label: 'Location', value: 'Remote-first / Global' },
                  { label: 'Response', value: '< 24 hours' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-3 border-b border-[rgba(59,130,246,0.08)] last:border-0">
                    <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">{item.label}</span>
                    <span className="font-mono text-sm text-white">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Systems philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-24"
          >
            <div className="flex items-center gap-2 mb-12">
              <div className="w-1 h-4 bg-gradient-to-b from-electric-blue to-cyan-accent rounded-full" />
              <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">Systems Philosophy</span>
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

          {/* Builder timeline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-24"
          >
            <div className="flex items-center gap-2 mb-12">
              <div className="w-1 h-4 bg-gradient-to-b from-cyan-accent to-electric-blue rounded-full" />
              <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">Builder Timeline</span>
            </div>

            <div className="relative">
              <div className="absolute left-16 top-0 bottom-0 w-px bg-gradient-to-b from-electric-blue/30 via-cyan-accent/20 to-transparent" />
              <div className="space-y-6">
                {TIMELINE.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                    className="flex items-start gap-8"
                  >
                    <span className="font-mono text-[11px] text-electric-blue tracking-widest w-16 shrink-0 pt-0.5">
                      {item.year}
                    </span>
                    <div className="flex items-start gap-4">
                      <div className="w-2 h-2 rounded-full bg-electric-blue/60 border border-electric-blue/30 mt-1 shrink-0" />
                      <p className="text-sm text-[#94A3B8] leading-relaxed">{item.event}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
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
              If you're building something that needs to work at scale, reliably, with intelligence —
              let's talk.
            </p>
            <CommandButton label="Start a Conversation" to="/contact" variant="primary" size="lg" />
          </motion.div>
        </div>
      </div>
    </GlobalLayout>
  );
}