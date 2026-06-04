import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Cpu } from 'lucide-react';
import GlobalLayout from '../components/layout/GlobalLayout';
import HeroSection from '../components/hero/HeroSection';
import CommandButton from '../components/ui/CommandButton';
import LiveSystemStatus from '../components/dashboard/LiveSystemStatus';

const CAPABILITY_PILLARS = [
  {
    icon: Cpu,
    title: 'Systems Architecture',
    desc: 'End-to-end infrastructure design for AI-native products. From data pipelines to distributed compute.',
  },
  {
    icon: Zap,
    title: 'Real-time Intelligence',
    desc: 'Sub-200ms event processing. Scanner systems, live ticketing OS, and real-time analytics platforms.',
  },
  {
    icon: Shield,
    title: 'Autonomous Agent Networks',
    desc: 'Multi-agent orchestration layers designed for enterprise reliability and observable AI behaviour.',
  },
];

export default function Home() {
  return (
    <GlobalLayout>
      <HeroSection />

      {/* Capability pillars */}
      <section className="relative px-6 py-32">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase border border-[rgba(59,130,246,0.15)] px-3 py-1 rounded-full">
              Core Capabilities
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white mt-6 mb-4 leading-tight tracking-tight">
              The architecture behind<br />
              <span className="text-gradient">enterprise-grade AI systems</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {CAPABILITY_PILLARS.map((pillar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="group p-6 rounded-xl border border-[rgba(59,130,246,0.1)] bg-[#070B18] hover:border-[rgba(0,212,255,0.25)] transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-electric-blue/20 to-cyan-accent/10 border border-[rgba(59,130,246,0.2)] flex items-center justify-center mb-5">
                  <pillar.icon className="w-4 h-4 text-electric-blue" />
                </div>
                <h3 className="text-base font-bold text-white mb-3">{pillar.title}</h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <LiveSystemStatus />

      {/* Systems preview strip */}
      <section className="px-6 py-24 border-y border-[rgba(59,130,246,0.06)]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mb-12">
            <div>
              <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">Projects</span>
              <h2 className="text-3xl font-black text-white mt-3 tracking-tight">
                What I've built.
              </h2>
            </div>
            <CommandButton label="View All Projects" to="/systems" variant="outline" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { name: 'Can I Ticket', status: 'LIVE', cat: 'Ticketing Platform' },
              { name: 'CaniScan', status: 'LIVE', cat: 'Access Control' },
              { name: 'MSGains', status: 'LIVE', cat: 'Fitness & Music' },
              { name: 'Rugby League Takeover', status: 'LIVE', cat: 'Event & Community' },
              { name: 'BOQ Workflow Tools', status: 'CONCEPT', cat: 'Internal Automation' },
              { name: 'AI Agent Workflows', status: 'CONCEPT', cat: 'AI Planning' },
            ].map((sys, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className="p-4 rounded-lg border border-[rgba(59,130,246,0.08)] bg-[#070B18] hover:border-[rgba(59,130,246,0.25)] transition-all duration-200 group cursor-pointer"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[9px] font-mono tracking-widest px-2 py-0.5 rounded-full ${
                    sys.status === 'LIVE'
                      ? 'text-emerald-400 bg-emerald-400/10'
                      : 'text-amber-400 bg-amber-400/10'
                  }`}>
                    {sys.status}
                  </span>
                  <ArrowRight className="w-3 h-3 text-[#475569] group-hover:text-cyan-accent transition-colors" />
                </div>
                <div className="text-sm font-semibold text-white mt-2">{sys.name}</div>
                <div className="text-[10px] text-[#475569] tracking-wider mt-0.5">{sys.cat}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="px-6 py-32">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[rgba(0,212,255,0.2)] bg-[rgba(0,212,255,0.04)] mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-accent animate-pulse-glow" />
              <span className="font-mono text-[11px] text-cyan-accent tracking-widest">AVAILABLE FOR PROJECTS</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight leading-tight">
              Got a problem<br />
              <span className="text-gradient">that needs solving?</span>
            </h2>
            <p className="text-lg text-[#94A3B8] mb-10 leading-relaxed">
              I build practical systems — AI-powered tools, automation workflows, and operational platforms
              that work reliably in the real world.
            </p>

            <CommandButton
              label="Start a Conversation"
              to="/contact"
              variant="primary"
              size="lg"
            />
          </motion.div>
        </div>
      </section>
    </GlobalLayout>
  );
}