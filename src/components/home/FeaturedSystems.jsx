import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import CanitickMockup from '@/components/showcase/CanitickMockup';
import CaniscanMockup from '@/components/showcase/CaniscanMockup';
import ChookshedMockup from '@/components/showcase/ChookshedMockup';

const FEATURED = [
  {
    title: 'CANITICK.IT',
    tagline: 'Event operations & ticketing',
    desc: 'Ticketing, event management, QR access control, and live operations tooling.',
    slug: 'ticketing-os',
    MockupComponent: CanitickMockup,
    accentColor: 'emerald',
    borderColor: 'border-emerald-500/20',
    bgGradient: 'from-emerald-500/10 to-teal-500/5',
  },
  {
    title: 'CANISCAN',
    tagline: 'Door infrastructure',
    desc: 'Mobile-first QR scanning and attendee check-in for live event teams.',
    slug: 'caniscan',
    MockupComponent: CaniscanMockup,
    accentColor: 'cyan',
    borderColor: 'border-cyan-500/20',
    bgGradient: 'from-cyan-500/10 to-blue-500/5',
  },
  {
    title: 'CHOOKSHED STUDIOS',
    tagline: 'Photography studio ops',
    desc: 'Bookings, client galleries, proofs, and storefront management.',
    slug: 'chookshed-studios',
    MockupComponent: ChookshedMockup,
    accentColor: 'amber',
    borderColor: 'border-amber-500/20',
    bgGradient: 'from-amber-500/10 to-orange-500/5',
  },
];

export default function FeaturedSystems() {
  return (
    <section className="relative border-t border-[rgba(255,255,255,0.05)] px-6 md:px-12 py-28">
      <div className="max-w-6xl mx-auto">

        <div className="mb-20">
          <p className="font-mono text-[10px] text-[#334155] tracking-[0.25em] uppercase mb-5">
            Featured Systems
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
            Real platforms.<br />
            Built to work.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {FEATURED.map((project, i) => {
            const { MockupComponent, accentColor, borderColor, bgGradient } = project;
            const accentMap = {
              emerald: 'text-emerald-400',
              cyan: 'text-cyan-400',
              amber: 'text-amber-400',
            };
            return (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group flex flex-col"
              >
                {/* Mockup card with colored border */}
                <div className={`mb-6 overflow-hidden rounded-xl border ${borderColor} bg-gradient-to-br ${bgGradient} backdrop-blur-sm`}>
                  <div className="h-48 overflow-hidden">
                    <MockupComponent />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-lg font-black text-white tracking-tight mb-1">
                  {project.title}
                </h3>
                <p className={`text-xs font-mono tracking-widest uppercase mb-3 ${accentMap[accentColor]}`}>
                  {project.tagline}
                </p>
                <p className="text-sm text-[#94A3B8] leading-relaxed mb-6 flex-1">
                  {project.desc}
                </p>

                <Link
                  to={`/systems/${project.slug}`}
                  className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors ${accentMap[accentColor]} hover:text-white group-hover:translate-x-0.5 transition-transform`}
                >
                  Explore
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-16 pt-16 border-t border-[rgba(255,255,255,0.05)] flex justify-center"
        >
          <Link
            to="/systems"
            className="inline-flex items-center gap-2 font-mono text-[10px] text-[#475569] hover:text-white transition-colors tracking-widest uppercase"
          >
            View all systems
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
