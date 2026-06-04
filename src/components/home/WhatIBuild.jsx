import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const SERVICES = [
  {
    index: '01',
    label: 'Event Technology',
    desc: 'Ticketing platforms, QR scanner infrastructure, live check-in systems, and community tooling for events that cannot afford to fail.',
    tags: ['Ticketing', 'Real-time', 'Access Control'],
  },
  {
    index: '02',
    label: 'Business Automation',
    desc: 'Operational workflows, internal tooling, and AI-assisted processes that remove the manual work from complex business operations.',
    tags: ['Workflows', 'AI', 'Internal Tools'],
  },
  {
    index: '03',
    label: 'Digital Products',
    desc: 'Client portals, management platforms, and web applications built for real user workflows — not just to ship a feature list.',
    tags: ['SaaS', 'Client Portals', 'Platforms'],
  },
];

export default function WhatIBuild() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-3%']);

  return (
    <section ref={ref} className="relative border-t border-[rgba(255,255,255,0.05)]">

      {/* Editorial heading row */}
      <div className="px-6 md:px-12 pt-24 pb-16 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-[1fr_auto] items-end gap-8">
          <div>
            <p className="text-xs font-mono text-[#334155] tracking-[0.2em] uppercase mb-4">
              What I build
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-none">
              Software that quietly runs<br />important things.
            </h2>
          </div>
          <motion.div
            style={{ x }}
            className="hidden md:block text-right"
          >
            <p className="font-mono text-[10px] text-[#1E293B] tracking-[0.3em] uppercase leading-loose">
              Event<br />Automation<br />Product
            </p>
          </motion.div>
        </div>
      </div>

      {/* Service rows — alternating layout */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pb-24">
        {SERVICES.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="group relative"
          >
            {/* Top rule */}
            <div className="w-full h-px bg-[rgba(255,255,255,0.05)] group-hover:bg-[rgba(59,130,246,0.15)] transition-colors duration-500" />

            <div className="grid md:grid-cols-[64px_1fr_1fr_auto] gap-8 py-10 items-start">
              {/* Index */}
              <span className="font-mono text-xs text-[#1E293B] pt-1">{s.index}</span>

              {/* Title */}
              <h3 className="text-xl font-semibold text-white tracking-tight leading-snug group-hover:text-[#E2E8F0] transition-colors duration-300">
                {s.label}
              </h3>

              {/* Description */}
              <p className="text-[#475569] text-sm leading-relaxed max-w-md group-hover:text-[#64748B] transition-colors duration-300">
                {s.desc}
              </p>

              {/* Tags */}
              <div className="hidden md:flex flex-col items-end gap-1.5">
                {s.tags.map(t => (
                  <span key={t} className="font-mono text-[10px] text-[#1E293B] tracking-wider uppercase">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
        <div className="w-full h-px bg-[rgba(255,255,255,0.05)]" />
      </div>
    </section>
  );
}