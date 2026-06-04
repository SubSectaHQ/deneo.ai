import { motion } from 'framer-motion';

const SERVICES = [
  {
    label: 'Event Technology',
    desc: 'Ticketing platforms, QR scanner infrastructure, live check-in systems, and community tooling for events that cannot afford to fail.',
  },
  {
    label: 'Business Automation',
    desc: 'Operational workflows, internal tooling, and AI-assisted processes that remove the manual work from complex business operations.',
  },
  {
    label: 'Digital Products',
    desc: 'Client portals, management platforms, and web applications built for real user workflows — not just to ship a feature list.',
  },
];

export default function WhatIBuild() {
  return (
    <section className="relative px-6 py-24 border-t border-[rgba(255,255,255,0.05)]">
      <div className="max-w-5xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-16"
        >
          <span className="text-xs text-[#475569] uppercase tracking-widest">Services</span>
        </motion.div>

        <div className="space-y-0 divide-y divide-[rgba(255,255,255,0.05)]">
          {SERVICES.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="py-8 grid md:grid-cols-[200px_1fr] gap-6 md:gap-16 items-start
                         group hover:pl-2 transition-all duration-300"
            >
              <h3 className="text-sm font-medium text-white">{s.label}</h3>
              <p className="text-[#64748B] leading-relaxed text-sm md:text-base">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}