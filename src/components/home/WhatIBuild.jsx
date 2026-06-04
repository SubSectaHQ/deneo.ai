import { motion } from 'framer-motion';
import { Ticket, Settings, Monitor } from 'lucide-react';
import SectionHeader from '@/components/ds/SectionHeader';

const PILLARS = [
  {
    icon: Ticket,
    label: 'Event Technology',
    color: '#3B82F6',
    items: [
      'Ticketing systems',
      'Scanner platforms',
      'Live event operations',
      'Community infrastructure',
    ],
  },
  {
    icon: Settings,
    label: 'Business Automation',
    color: '#00D4FF',
    items: [
      'Workflow tools',
      'Internal operations',
      'Process optimisation',
      'AI-assisted systems',
    ],
  },
  {
    icon: Monitor,
    label: 'Digital Products',
    color: '#8B5CF6',
    items: [
      'Client portals',
      'Management platforms',
      'Custom web applications',
      'Modern SaaS experiences',
    ],
  },
];

export default function WhatIBuild() {
  return (
    <section className="relative px-6 py-28">
      <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">

        <SectionHeader
          eyebrow="What I Build"
          heading={<>Practical systems<br /><span className="text-gradient">for real operations.</span></>}
        />

        <div className="grid md:grid-cols-3 gap-6">
          {PILLARS.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group p-7 rounded-2xl border border-[rgba(59,130,246,0.1)] bg-[#070B18]
                           hover:border-[rgba(59,130,246,0.28)] hover:shadow-card-hover transition-all duration-300 cursor-default"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-6"
                  style={{ background: `${pillar.color}18`, border: `1px solid ${pillar.color}30` }}
                >
                  <Icon className="w-4 h-4" style={{ color: pillar.color }} />
                </div>

                <h3 className="text-lg font-bold text-white mb-5">{pillar.label}</h3>

                <ul className="space-y-2.5">
                  {pillar.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-[#94A3B8]">
                      <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: pillar.color }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}