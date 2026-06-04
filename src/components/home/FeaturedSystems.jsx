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
  },
  {
    title: 'CANISCAN',
    tagline: 'Door infrastructure',
    desc: 'Mobile-first QR scanning and attendee check-in for live event teams.',
    slug: 'caniscan',
    MockupComponent: CaniscanMockup,
  },
  {
    title: 'CHOOKSHED STUDIOS',
    tagline: 'Photography studio ops',
    desc: 'Bookings, client galleries, proofs, and storefront management.',
    slug: 'chookshed-studios',
    MockupComponent: ChookshedMockup,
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
            Real users.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {FEATURED.map((project, i) => {
            const { MockupComponent } = project;
            return (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group flex flex-col"
              >
                {/* Mockup */}
                <div className="mb-6 h-48 overflow-hidden rounded-xl">
                  <MockupComponent />
                </div>

                {/* Content */}
                <h3 className="text-lg font-black text-white tracking-tight mb-1">
                  {project.title}
                </h3>
                <p className="text-xs text-[#334155] font-mono tracking-widest uppercase mb-3">
                  {project.tagline}
                </p>
                <p className="text-sm text-[#64748B] leading-relaxed mb-6 flex-1">
                  {project.desc}
                </p>

                <Link
                  to={`/systems/${project.slug}`}
                  className="inline-flex items-center gap-2 text-sm text-[#475569] hover:text-white transition-colors font-mono tracking-widest uppercase"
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