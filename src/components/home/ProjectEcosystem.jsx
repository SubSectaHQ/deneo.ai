import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const PROJECTS = [
  {
    id: 'canitick',
    name: 'CANITICK.IT',
    tagline: 'Ticketing infrastructure for live events.',
    desc: 'Built for promoters, venues, and operational teams.',
    slug: 'ticketing-os',
    url: 'https://canitick.it',
    accent: '#3B82F6',
    status: 'Live',
  },
  {
    id: 'caniscan',
    name: 'CANISCAN',
    tagline: 'Door infrastructure.',
    desc: 'Offline-capable check-in and QR scanning for live events.',
    slug: 'caniscan',
    url: 'https://caniscan.it',
    accent: '#00D4FF',
    status: 'Live',
  },
  {
    id: 'subsecta',
    name: 'SUBSECTA',
    tagline: 'Music community platform.',
    desc: 'Artist profiles, venue management, Open Decks and social networking for the underground arts scene.',
    slug: 'subsecta-arts',
    url: 'https://subsecta.au',
    accent: '#8B5CF6',
    status: 'Live',
  },
  {
    id: 'chookshed',
    name: 'CHOOKSHED STUDIOS',
    tagline: 'Photography operations.',
    desc: 'Bookings, proof galleries, invoicing, and secure client file delivery.',
    slug: 'chookshed-studios',
    url: 'https://chookshed.au',
    accent: '#F59E0B',
    status: 'Live',
  },
  {
    id: 'msgains',
    name: 'MSGAINS FITNESS',
    tagline: 'Digital coaching platform.',
    desc: 'Client management, program delivery, and progress tracking for a personal training brand.',
    slug: 'msgains',
    url: 'https://msgains.com.au',
    accent: '#10B981',
    status: 'Live',
  },
  {
    id: 'rugby',
    name: 'RUGBY LEAGUE TAKEOVER',
    tagline: 'International event platform.',
    desc: 'Travel coordination, registrations, and community management for fan takeover events.',
    slug: 'rugby-league-takeover',
    url: 'https://rugbyleaguetakeover.com',
    accent: '#3B82F6',
    status: 'Live',
  },
  {
    id: 'aftermath',
    name: 'AFTERMATH EVENTS',
    tagline: 'Festival infrastructure.',
    desc: 'Event management, ticketing, and promotion systems for festival operations.',
    slug: 'aftermath-events',
    url: null,
    accent: '#EC4899',
    status: 'Active',
  },
];

function ProjectRow({ proj, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group"
    >
      <div className="w-full h-px bg-[rgba(255,255,255,0.05)] group-hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-400" />

      <Link to={`/systems/${proj.slug}`}>
        <div className="grid md:grid-cols-[1fr_auto] gap-8 py-10 items-center">
          <div>
            {/* Name + status */}
            <div className="flex items-center gap-3 mb-3">
              <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight group-hover:text-white transition-colors duration-200">
                {proj.name}
              </h3>
              <span
                className="font-mono text-[9px] tracking-[0.2em] uppercase opacity-60"
                style={{ color: proj.accent }}
              >
                {proj.status}
              </span>
            </div>

            {/* Tagline */}
            <p className="text-sm font-medium text-[#64748B] mb-1 group-hover:text-[#94A3B8] transition-colors duration-200">
              {proj.tagline}
            </p>
            <p className="text-sm text-[#334155] leading-relaxed max-w-lg group-hover:text-[#475569] transition-colors duration-200">
              {proj.desc}
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-[#334155] group-hover:text-[#64748B] transition-colors duration-200 whitespace-nowrap">
            Explore project
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function ProjectEcosystem() {
  return (
    <section className="relative border-t border-[rgba(255,255,255,0.05)] px-6 md:px-12 py-24">
      <div className="max-w-6xl mx-auto">

        <div className="mb-16 grid md:grid-cols-[1fr_auto] items-end gap-6">
          <div>
            <p className="font-mono text-[10px] text-[#334155] tracking-[0.25em] uppercase mb-5">
              Selected Work
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
              Products that are<br />
              <span className="text-[#334155]">actually in use.</span>
            </h2>
          </div>
          <Link
            to="/systems"
            className="hidden md:inline-flex items-center gap-2 font-mono text-xs text-[#334155]
                       tracking-widest uppercase hover:text-[#475569] transition-colors duration-200 group"
          >
            View all
            <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </Link>
        </div>

        <div>
          {PROJECTS.map((proj, i) => (
            <ProjectRow key={proj.id} proj={proj} index={i} />
          ))}
          <div className="w-full h-px bg-[rgba(255,255,255,0.05)]" />
        </div>

        {/* Mobile view all */}
        <div className="mt-10 md:hidden flex justify-start">
          <Link
            to="/systems"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#475569]
                       tracking-widest uppercase hover:text-white transition-colors duration-200"
          >
            View all projects
            <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </section>
  );
}