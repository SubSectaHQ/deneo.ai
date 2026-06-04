import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SectionHeader from '@/components/ds/SectionHeader';
import StatusBadge from '@/components/ds/StatusBadge';

const PROJECTS = [
  {
    id: 'canitick',
    name: 'CAN I TICKET',
    desc: 'Modern event ticketing platform with real-time operations, integrated scanner infrastructure, and a straightforward purchase experience.',
    status: 'active',
    slug: 'ticketing-os',
    url: 'https://canitick.it',
    color: '#3B82F6',
  },
  {
    id: 'caniscan',
    name: 'CANISCAN',
    desc: 'Companion check-in and scanner platform for live events with high-speed QR scanning, offline support, and real-time attendee sync.',
    status: 'active',
    slug: 'caniscan',
    url: 'https://caniscan.it',
    color: '#00D4FF',
  },
  {
    id: 'subsecta',
    name: 'SUBSECTA',
    desc: 'Music and arts community platform with social profiles, venue and event management, an Open Decks DJ system, and artist tools.',
    status: 'active',
    slug: 'subsecta-arts',
    url: 'https://subsecta.au',
    color: '#8B5CF6',
  },
  {
    id: 'chookshed',
    name: 'CHOOKSHED STUDIOS',
    desc: 'Photography studio management platform covering bookings, client portals, proof galleries, secure delivery, and a digital storefront.',
    status: 'active',
    slug: 'chookshed-studios',
    url: 'https://chookshed.au',
    color: '#F59E0B',
  },
  {
    id: 'msgains',
    name: 'MSGAINS FITNESS',
    desc: 'Fitness coaching and client management platform covering coaching workflows, digital products, progress tracking, and community features.',
    status: 'active',
    slug: 'msgains',
    url: 'https://msgains.com.au',
    color: '#10B981',
  },
  {
    id: 'rugby',
    name: 'RUGBY LEAGUE TAKEOVER',
    desc: 'Community and event platform for a live sports experience brand, covering events, engagement, Las Vegas takeover, and future ticketing.',
    status: 'active',
    slug: 'rugby-league-takeover',
    url: 'https://rugbyleaguetakeover.com',
    color: '#3B82F6',
  },
];

const STATUS_MAP = {
  live: { label: 'Live', dot: '#10B981', bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.2)', text: '#10B981' },
  active: { label: 'Active Development', dot: '#F59E0B', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.2)', text: '#F59E0B' },
  internal: { label: 'Internal', dot: '#8B5CF6', bg: 'rgba(139,92,246,0.08)', border: 'rgba(139,92,246,0.2)', text: '#8B5CF6' },
};

export default function ProjectEcosystem() {
  return (
    <section className="relative px-6 py-24 border-t border-[rgba(255,255,255,0.05)]">
      <div className="max-w-7xl mx-auto relative">

        <SectionHeader
          eyebrow="Projects"
          heading="What I've built."
          sub="Six platforms, built for real users."
        />

        <div className="mt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PROJECTS.map((proj, i) => {
              const s = STATUS_MAP[proj.status];
              return (
                <motion.div
                  key={proj.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ delay: i * 0.08, duration: 0.45 }}
                  whileHover={{ y: -3, transition: { duration: 0.18 } }}
                >
                  <Link
                    to={`/systems/${proj.slug}`}
                    className="block h-full p-6 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[#070B18]
                               hover:border-[rgba(255,255,255,0.12)] hover:bg-[#0A1020]
                               transition-all duration-200 group"
                  >
                    <div className="flex items-start justify-between mb-5">
                      <StatusBadge status={proj.status} label={s?.label} />
                      <ArrowUpRight
                        className="w-3.5 h-3.5 text-[#2D3748] group-hover:text-[#94A3B8] transition-colors duration-200"
                      />
                    </div>

                    <h3 className="text-sm font-semibold text-white mb-2 tracking-tight">
                      {proj.name}
                    </h3>
                    <p className="text-sm text-[#64748B] leading-relaxed">{proj.desc}</p>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>


        {/* View all */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="mt-10 flex justify-center"
        >
          <Link
            to="/systems"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#475569] tracking-widest uppercase
                       hover:text-white transition-colors duration-200 group"
          >
            View all projects
            <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}