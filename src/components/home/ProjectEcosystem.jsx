import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const PROJECTS = [
  {
    id: 'canitick',
    name: 'CANITICK.IT',
    tagline: 'Event operations software.',
    desc: 'Built for promoters, venues, and live event teams.',
    domain: 'canitick.it',
    status: 'Live',
    slug: 'ticketing-os',
    url: 'https://canitick.it',
    accent: '#3B82F6',
    accentDim: 'rgba(59,130,246,0.06)',
    type: 'Ticketing Platform',
  },
  {
    id: 'caniscan',
    name: 'CANISCAN',
    tagline: 'Door infrastructure.',
    desc: 'Offline-capable check-in and QR scanning for live events.',
    domain: 'caniscan.it',
    status: 'Live',
    slug: 'caniscan',
    url: 'https://caniscan.it',
    accent: '#00D4FF',
    accentDim: 'rgba(0,212,255,0.06)',
    type: 'Access Control',
  },
  {
    id: 'subsecta',
    name: 'SUBSECTA',
    tagline: 'Underground music community.',
    desc: 'Artist profiles, Open Decks, venue listings, and a social feed for the arts scene.',
    domain: 'subsecta.au',
    status: 'Live',
    slug: 'subsecta-arts',
    url: 'https://subsecta.au',
    accent: '#8B5CF6',
    accentDim: 'rgba(139,92,246,0.06)',
    type: 'Community Platform',
  },
  {
    id: 'chookshed',
    name: 'CHOOKSHED STUDIOS',
    tagline: 'Photography studio operations.',
    desc: 'Bookings, proof galleries, invoicing, and secure file delivery in one system.',
    domain: 'chookshed.au',
    status: 'Live',
    slug: 'chookshed-studios',
    url: 'https://chookshed.au',
    accent: '#F59E0B',
    accentDim: 'rgba(245,158,11,0.06)',
    type: 'Studio Management',
  },
  {
    id: 'msgains',
    name: 'MSGAINS FITNESS',
    tagline: 'Coaching platform.',
    desc: 'Programs, check-ins, progress tracking, and digital product sales.',
    domain: 'msgains.com.au',
    status: 'Live',
    slug: 'msgains',
    url: 'https://msgains.com.au',
    accent: '#10B981',
    accentDim: 'rgba(16,185,129,0.06)',
    type: 'Fitness SaaS',
  },
  {
    id: 'rugby',
    name: 'RUGBY LEAGUE TAKEOVER',
    tagline: 'Fan travel community.',
    desc: 'Event registration, group coordination, and itinerary management for international takeovers.',
    domain: 'rugbyleaguetakeover.com',
    status: 'Live',
    slug: 'rugby-league-takeover',
    url: 'https://rugbyleaguetakeover.com',
    accent: '#3B82F6',
    accentDim: 'rgba(59,130,246,0.06)',
    type: 'Events & Community',
  },
];

function ProjectCard({ proj, index }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-80, 80], [3, -3]), { stiffness: 200, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-80, 80], [-3, 3]), { stiffness: 200, damping: 30 });

  function onMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }
  function onMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{ perspective: 1200 }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <Link to={`/systems/${proj.slug}`} className="block group">
        <motion.div
          style={{ rotateX, rotateY }}
          className="relative overflow-hidden rounded-lg border border-[rgba(255,255,255,0.05)]
                     bg-[#070B18] hover:border-[rgba(255,255,255,0.1)]
                     transition-colors duration-300"
        >
          {/* Accent top bar */}
          <div
            className="h-px w-full opacity-60 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: `linear-gradient(90deg, ${proj.accent}, transparent)` }}
          />

          {/* Faint accent glow background */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background: `radial-gradient(ellipse at top left, ${proj.accentDim} 0%, transparent 60%)`
            }}
          />

          <div className="relative p-6 md:p-8">
            {/* Type label */}
            <div className="flex items-center justify-between mb-8">
              <span className="font-mono text-[10px] text-[#1E293B] tracking-[0.2em] uppercase">
                {proj.type}
              </span>
              <ArrowUpRight
                className="w-3.5 h-3.5 text-[#1E293B] group-hover:text-[#475569]
                           group-hover:translate-x-0.5 group-hover:-translate-y-0.5
                           transition-all duration-200"
              />
            </div>

            {/* Name */}
            <h3
              className="text-xl md:text-2xl font-bold tracking-tight leading-none mb-2 text-white
                         group-hover:text-white transition-colors duration-200"
            >
              {proj.name}
            </h3>

            {/* Tagline */}
            <p className="text-sm font-medium mb-1" style={{ color: proj.accent }}>
              {proj.tagline}
            </p>

            {/* Description */}
            <p className="text-[#334155] text-sm leading-relaxed group-hover:text-[#475569] transition-colors duration-300">
              {proj.desc}
            </p>

            {/* Footer */}
            <div className="mt-8 pt-5 border-t border-[rgba(255,255,255,0.04)] flex items-center justify-between">
              <span className="font-mono text-[10px] text-[#1E293B] tracking-wider">
                {proj.domain}
              </span>
              <div className="flex items-center gap-1.5">
                <span
                  className="w-1 h-1 rounded-full"
                  style={{ backgroundColor: proj.accent, opacity: 0.8 }}
                />
                <span className="font-mono text-[10px] tracking-wider" style={{ color: proj.accent, opacity: 0.7 }}>
                  {proj.status}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}

export default function ProjectEcosystem() {
  return (
    <section className="relative border-t border-[rgba(255,255,255,0.05)] px-6 md:px-12 py-24">
      <div className="max-w-7xl mx-auto">

        {/* Editorial heading — left-aligned, no SectionHeader component */}
        <div className="mb-16 grid md:grid-cols-[1fr_auto] items-end gap-6">
          <div>
            <p className="font-mono text-[10px] text-[#1E293B] tracking-[0.25em] uppercase mb-5">
              Selected Systems
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              Six platforms.<br />
              <span className="text-[#334155]">Each built for a specific operation.</span>
            </h2>
          </div>
          <Link
            to="/systems"
            className="hidden md:inline-flex items-center gap-2 font-mono text-xs text-[#1E293B]
                       tracking-widest uppercase hover:text-[#475569] transition-colors duration-200 group"
          >
            View all
            <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </Link>
        </div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {PROJECTS.map((proj, i) => (
            <ProjectCard key={proj.id} proj={proj} index={i} />
          ))}
        </div>

        {/* Mobile view all */}
        <div className="mt-8 md:hidden flex justify-center">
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