import { Zap, Wrench, Palette } from 'lucide-react';
import CapabilityPanel from './CapabilityPanel';

const CAPABILITIES = [
  {
    icon: Zap,
    title: 'Event Technology',
    description: 'Ticketing platforms, check-in tools, and operational dashboards for event workflows. Built for teams who need clear, dependable software.',
    accentColor: 'text-emerald-400',
    borderColor: 'border-emerald-500/30',
    glowColor: 'glow-emerald',
  },
  {
    icon: Wrench,
    title: 'Business Automation',
    description: 'Workflow orchestration, structured data flows, and integration systems that reduce manual work. Designed with reliability and auditability in mind.',
    accentColor: 'text-cyan-400',
    borderColor: 'border-cyan-500/30',
    glowColor: 'glow-cyan',
  },
  {
    icon: Palette,
    title: 'Digital Products',
    description: 'Studio management tools, community platforms, and user-facing applications shaped around real workflows.',
    accentColor: 'text-indigo-400',
    borderColor: 'border-indigo-500/30',
    glowColor: 'glow-indigo',
  },
];

export default function WhatIBuildNew() {
  return (
    <section className="relative py-32 px-6 md:px-12 bg-section-premium">
      {/* Backdrop elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className="mb-20 max-w-2xl">
          <span className="font-mono text-[10px] text-[#334155] tracking-[0.3em] uppercase block mb-6">
            What I Build
          </span>
          <h2 className="text-5xl md:text-6xl font-black text-white tracking-tight leading-tight mb-6">
            Software that <span className="text-gradient">quietly runs</span> important things.
          </h2>
          <p className="text-lg text-[#94A3B8] leading-relaxed font-light">
            Three categories. One philosophy: build useful systems around the way the work actually happens.
          </p>
        </div>

        {/* Three-column capability grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {CAPABILITIES.map((capability, i) => (
            <CapabilityPanel
              key={i}
              icon={capability.icon}
              title={capability.title}
              description={capability.description}
              accentColor={capability.accentColor}
              borderColor={capability.borderColor}
              glowColor={capability.glowColor}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
