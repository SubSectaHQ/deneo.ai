import { motion } from 'framer-motion';
import { Zap, Workflow, Grid3x3 } from 'lucide-react';

const CAPABILITIES = [
  {
    icon: Zap,
    label: 'Event Technology',
    desc: 'Ticketing platforms, QR scanning systems, event operations software, and infrastructure for teams that cannot afford downtime.',
    color: 'from-emerald-500 to-teal-500',
    borderColor: 'border-emerald-500/20',
    accentColor: 'text-emerald-400',
    bgAccent: 'bg-emerald-500/5',
    glowColor: 'shadow-emerald-500/10',
  },
  {
    icon: Workflow,
    label: 'Business Automation',
    desc: 'Operational tooling that removes repetitive work and creates reliable workflows — with audit trails, not just outputs.',
    color: 'from-cyan-500 to-blue-500',
    borderColor: 'border-cyan-500/20',
    accentColor: 'text-cyan-400',
    bgAccent: 'bg-cyan-500/5',
    glowColor: 'shadow-cyan-500/10',
  },
  {
    icon: Grid3x3,
    label: 'Digital Products',
    desc: 'Platforms built around real user behaviour instead of feature lists. Software that fits the way people actually work.',
    color: 'from-violet-500 to-indigo-500',
    borderColor: 'border-violet-500/20',
    accentColor: 'text-violet-400',
    bgAccent: 'bg-violet-500/5',
    glowColor: 'shadow-violet-500/10',
  },
];

export default function WhatIBuild() {
  return (
    <section className="relative py-32 px-6 md:px-12 border-t border-[rgba(255,255,255,0.05)]">
      {/* Background aurora elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-500/8 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-20"
        >
          <p className="font-mono text-[10px] text-[#334155] tracking-[0.25em] uppercase mb-6">
            What I build
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight max-w-3xl">
            Software that quietly runs important things.
          </h2>
        </motion.div>

        {/* Capability Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {CAPABILITIES.map((cap, i) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative"
              >
                {/* Gradient border effect */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${cap.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 pointer-events-none`} />
                
                <div className={`relative rounded-2xl border ${cap.borderColor} ${cap.bgAccent} p-8 backdrop-blur-sm hover:border-opacity-50 transition-all duration-300 h-full group-hover:shadow-xl ${cap.glowColor}`}>
                  {/* Icon accent */}
                  <div className={`mb-6 inline-flex p-3 rounded-lg ${cap.bgAccent}`}>
                    <Icon className={`w-6 h-6 ${cap.accentColor}`} />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-4 tracking-tight">
                    {cap.label}
                  </h3>

                  {/* Description */}
                  <p className="text-[#94A3B8] text-sm leading-relaxed">
                    {cap.desc}
                  </p>

                  {/* Bottom accent line */}
                  <div className={`mt-8 pt-6 border-t ${cap.borderColor}`}>
                    <span className={`font-mono text-[10px] font-semibold ${cap.accentColor} tracking-widest`}>
                      CAPABILITY
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}