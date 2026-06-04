import { motion } from 'framer-motion';

const SERVICES = [
  {
    index: '01',
    label: 'Event Technology',
    desc: 'Ticketing platforms, QR scanning systems, event operations software, and infrastructure for teams that cannot afford downtime.',
  },
  {
    index: '02',
    label: 'Business Automation',
    desc: 'Operational tooling that removes repetitive work and creates reliable workflows — with audit trails, not just outputs.',
  },
  {
    index: '03',
    label: 'Digital Products',
    desc: 'Platforms built around real user behaviour instead of feature lists. Software that fits the way people actually work.',
  },
];

export default function WhatIBuild() {
  return (
    <section className="relative border-t border-[rgba(255,255,255,0.05)]">
      <div className="px-6 md:px-12 pt-28 pb-10 max-w-6xl mx-auto">
        <p className="font-mono text-[10px] text-[#334155] tracking-[0.25em] uppercase mb-6">
          What I build
        </p>
        <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
          Software that quietly<br />runs important things.
        </h2>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 pb-28">
        {SERVICES.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="group"
          >
            <div className="w-full h-px bg-[rgba(255,255,255,0.05)]" />
            <div className="grid md:grid-cols-[80px_220px_1fr] gap-8 py-10 items-start">
              <span className="font-mono text-xs text-[#334155] pt-0.5">{s.index}</span>
              <h3 className="text-lg font-semibold text-white tracking-tight">
                {s.label}
              </h3>
              <p className="text-[#475569] text-sm leading-relaxed max-w-lg">
                {s.desc}
              </p>
            </div>
          </motion.div>
        ))}
        <div className="w-full h-px bg-[rgba(255,255,255,0.05)]" />
      </div>
    </section>
  );
}