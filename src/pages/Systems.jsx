import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import GlobalLayout from '../components/layout/GlobalLayout';
import SystemCard from '../components/showcase/SystemCard';
import CommandButton from '../components/ui/CommandButton';

const SEED_PROJECTS = [
  {
    id: 'seed-1',
    title: 'Can I Ticket',
    slug: 'ticketing-os',
    status: 'active',
    category: 'ticketing',
    shortDesc: 'Modern event ticketing platform with real-time operations, integrated scanner infrastructure, and a straightforward purchase experience.',
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    metrics: [], tags: ['Ticketing', 'Events', 'Payments'], order: 1,
    url: 'https://canitick.it',
    fullDesc: 'Can I Ticket is a modern event ticketing platform built around simplicity and real-time operations. Designed to work hand-in-hand with CaniScan for end-to-end event management — from ticket purchase through to attendee check-in.',
    flowNodes: [{ id: '1', label: 'Buyer', type: 'input' }, { id: '2', label: 'Event & Seat Selection', type: 'process' }, { id: '3', label: 'Payment', type: 'process' }, { id: '4', label: 'Ticket Issued', type: 'output' }],
    flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }],
  },
  {
    id: 'seed-2',
    title: 'CaniScan',
    slug: 'caniscan',
    status: 'active',
    category: 'realtime',
    shortDesc: 'Real-time event check-in and scanner platform with high-speed QR scanning, offline support, multi-device operation, and a live event dashboard.',
    techStack: ['React', 'Node.js', 'PostgreSQL'],
    metrics: [], tags: ['Scanner', 'Check-in', 'Events', 'Offline-first'], order: 2,
    url: 'https://caniscan.it',
    fullDesc: 'CaniScan is the companion check-in and access control platform for Can I Ticket. Built for live events where reliability matters — high-speed QR scanning, offline queue support, pass-out and re-entry management, and a live operations dashboard. Runs across multiple devices simultaneously.',
    flowNodes: [{ id: '1', label: 'QR Scan', type: 'input' }, { id: '2', label: 'Validation', type: 'process' }, { id: '3', label: 'Offline Queue', type: 'storage' }, { id: '4', label: 'Entry Logged', type: 'output' }],
    flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }],
  },
  {
    id: 'seed-7',
    title: 'SubSecta',
    slug: 'subsecta-arts',
    status: 'active',
    category: 'event',
    shortDesc: 'Music and arts community platform with social profiles, venue and event management, an Open Decks DJ system, and artist submission tools.',
    techStack: ['React', 'Node.js', 'PostgreSQL'],
    metrics: [], tags: ['Music', 'Arts', 'Events', 'Community', 'DJs'], order: 3,
    url: 'https://subsecta.au',
    fullDesc: 'SubSecta is an in-progress platform combining social networking, event management, and creative community tools for independent artists, DJs, event organisers, and venues. Features include community profiles, venue and event management, a built-in Open Decks DJ application system, artist submissions and approvals, and event promotion tools.',
    flowNodes: [{ id: '1', label: 'Artist / Venue', type: 'input' }, { id: '2', label: 'Community Profile', type: 'process' }, { id: '3', label: 'Event / Open Decks', type: 'process' }, { id: '4', label: 'Audience', type: 'output' }],
    flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }],
  },
  {
    id: 'seed-8',
    title: 'ChookShed Studios',
    slug: 'chookshed-studios',
    status: 'active',
    category: 'portfolio',
    shortDesc: 'Photography studio management platform covering bookings, client portals, proof galleries, secure delivery, and a digital storefront.',
    techStack: ['React', 'Node.js', 'PostgreSQL'],
    metrics: [], tags: ['Photography', 'Studio', 'Bookings', 'Client Portal'], order: 4,
    url: 'https://chookshed.au',
    fullDesc: 'ChookShed Studios is a photography studio management platform built for independent photographers and creative studios. Features include booking management, calendar scheduling, client portal access, watermarked proof galleries, secure unlock-token galleries, a digital storefront, and portfolio delivery.',
    flowNodes: [{ id: '1', label: 'Client', type: 'input' }, { id: '2', label: 'Booking & Calendar', type: 'process' }, { id: '3', label: 'Proof Gallery', type: 'process' }, { id: '4', label: 'Secure Delivery', type: 'output' }],
    flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }],
  },
  {
    id: 'seed-3',
    title: 'MSGAINS Fitness',
    slug: 'msgains',
    status: 'active',
    category: 'event',
    shortDesc: 'Fitness coaching and client management platform covering coaching workflows, digital products, progress tracking, and community features.',
    techStack: ['React', 'Node.js', 'PostgreSQL'],
    metrics: [], tags: ['Fitness', 'Coaching', 'Community', 'Platform'], order: 5,
    url: 'https://msgains.com.au',
    fullDesc: 'MSGAINS Fitness is a coaching and client management platform that combines coaching workflows, digital product delivery, client progress tracking, and community features into a single system designed for fitness professionals.',
    flowNodes: [{ id: '1', label: 'Client', type: 'input' }, { id: '2', label: 'Coaching Workflow', type: 'process' }, { id: '3', label: 'Progress Tracking', type: 'process' }, { id: '4', label: 'Community', type: 'output' }],
    flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }],
  },
  {
    id: 'seed-4',
    title: 'Rugby League Takeover',
    slug: 'rugby-league-takeover',
    status: 'active',
    category: 'event',
    shortDesc: 'Community and event platform for a live sports experience brand, covering events, engagement, Las Vegas experiences, and future ticketing.',
    techStack: ['React', 'Node.js', 'PostgreSQL'],
    metrics: [], tags: ['Events', 'Community', 'Sports', 'Ticketing'], order: 6,
    url: 'https://rugbyleaguetakeover.com',
    fullDesc: 'Rugby League Takeover is a client project built for a community sports experience brand. The platform supports event information, community engagement, Las Vegas takeover experiences, and is designed to grow with future ticketing and member features.',
    flowNodes: [{ id: '1', label: 'Community', type: 'input' }, { id: '2', label: 'Events', type: 'process' }, { id: '3', label: 'Experiences', type: 'process' }, { id: '4', label: 'Membership', type: 'output' }],
    flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }],
  },
];

const FILTERS = ['ALL', 'ACTIVE', 'LIVE', 'CONCEPT'];

export default function Systems() {
  const [projects, setProjects] = useState(SEED_PROJECTS);
  const [filter, setFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await base44.entities.Project.list('order', 20);
        if (data && data.length > 0) {
          setProjects(data);
        }
      } catch (e) {
        // Use seed data
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = filter === 'ALL'
    ? projects
    : projects.filter(p => p.status === filter.toLowerCase());

  return (
    <GlobalLayout>
      <div className="min-h-screen px-6 pt-28 pb-24 relative">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

        <div className="max-w-7xl mx-auto relative">
          {/* Page header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">
              system modules
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-white mt-4 mb-4 tracking-tight leading-tight">
              Projects<br />
              <span className="text-gradient">I've built</span>
            </h1>
            <p className="text-[#94A3B8] max-w-xl leading-relaxed">
              A mix of live platforms and design-stage concepts. Honest status on each one.
            </p>
          </motion.div>

          {/* Filter bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="flex items-center gap-2 mb-12"
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg font-mono text-xs tracking-widest uppercase transition-all duration-200 ${
                  filter === f
                    ? 'bg-electric-blue/20 border border-electric-blue/40 text-electric-blue'
                    : 'border border-[rgba(59,130,246,0.1)] text-[#475569] hover:text-[#94A3B8] hover:border-[rgba(59,130,246,0.2)]'
                }`}
              >
                {f}
              </button>
            ))}
            <span className="ml-auto font-mono text-[11px] text-[#475569]">
              {filtered.length} PROJECTS
            </span>
          </motion.div>

          {/* System grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <SystemCard key={project.id || project.slug} project={project} />
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-24 pt-16 border-t border-[rgba(59,130,246,0.08)] text-center"
          >
            <p className="text-[#94A3B8] mb-6">
              Have a project that needs building? I'd like to hear about it.
            </p>
            <CommandButton label="Start a Conversation" to="/contact" variant="primary" size="lg" />
          </motion.div>
        </div>
      </div>
    </GlobalLayout>
  );
}