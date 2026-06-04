import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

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
    <section className="relative px-6 py-28 border-t border-[rgba(59,130,246,0.07)]">
      <div className="absolute inset-0 grid-bg-dense opacity-15 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-4"
        >
          <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">
            Project Ecosystem
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white mt-4 mb-3 leading-tight tracking-tight">
            What I've built.
          </h2>
          <p className="text-[#64748B] text-base max-w-xl leading-relaxed">
            Six platforms, built for real users. Honest status on each one.
          </p>
        </motion.div>

        {/* Connection lines (decorative SVG) */}
        <div className="relative mt-12">
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <defs>
              <marker id="arrowhead" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#3B82F6" />
              </marker>
            </defs>
            {/* Subtle diagonal connectors */}
            <line x1="16%" y1="30%" x2="50%" y2="30%" stroke="#3B82F6" strokeWidth="0.5" strokeDasharray="4 6" />
            <line x1="50%" y1="30%" x2="84%" y2="30%" stroke="#00D4FF" strokeWidth="0.5" strokeDasharray="4 6" />
            <line x1="16%" y1="70%" x2="50%" y2="70%" stroke="#3B82F6" strokeWidth="0.5" strokeDasharray="4 6" />
            <line x1="50%" y1="70%" x2="84%" y2="70%" stroke="#8B5CF6" strokeWidth="0.5" strokeDasharray="4 6" />
            <line x1="16%" y1="30%" x2="16%" y2="70%" stroke="#3B82F6" strokeWidth="0.5" strokeDasharray="4 6" />
            <line x1="50%" y1="30%" x2="50%" y2="70%" stroke="#00D4FF" strokeWidth="0.5" strokeDasharray="4 6" />
            <line x1="84%" y1="30%" x2="84%" y2="70%" stroke="#F59E0B" strokeWidth="0.5" strokeDasharray="4 6" />
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
                    className="block h-full p-6 rounded-2xl border border-[rgba(59,130,246,0.1)] bg-[#070B18]
                               hover:border-[rgba(59,130,246,0.28)] hover:shadow-card-hover
                               transition-all duration-300 group relative overflow-hidden"
                  >
                    {/* Subtle color accent top-left */}
                    <div
                      className="absolute top-0 left-0 w-24 h-px opacity-60"
                      style={{ background: `linear-gradient(90deg, ${proj.color}80, transparent)` }}
                    />

                    <div className="flex items-start justify-between mb-4">
                      {/* Status badge */}
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono tracking-wider"
                        style={{ background: s.bg, border: `1px solid ${s.border}`, color: s.text }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: s.dot }} />
                        {s.label}
                      </span>

                      <ArrowUpRight
                        className="w-4 h-4 text-[#334155] group-hover:text-cyan-accent transition-colors duration-200"
                      />
                    </div>

                    <h3
                      className="font-mono text-sm font-bold tracking-wide mb-2"
                      style={{ color: proj.color }}
                    >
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