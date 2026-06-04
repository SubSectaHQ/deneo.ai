import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import GlobalLayout from '../components/layout/GlobalLayout';
import SystemCard from '../components/showcase/SystemCard';
import CommandButton from '../components/ui/CommandButton';

const SEED_PROJECTS = [
  {
    id: 'seed-7', title: 'Subsecta Arts', slug: 'subsecta-arts', status: 'live',
    category: 'automation', shortDesc: 'Creative brand and social management platform.',
    techStack: ['React', 'Node.js', 'PostgreSQL'],
    metrics: [], tags: ['Creative', 'Brand', 'Social', 'Platform'], order: 5,
    fullDesc: 'A platform for managing a creative brand and social presence — content planning, publication management, and audience engagement tooling.',
    flowNodes: [{ id: '1', label: 'Content', type: 'input' }, { id: '2', label: 'Planning', type: 'process' }, { id: '3', label: 'Publish', type: 'process' }, { id: '4', label: 'Audience', type: 'output' }],
    flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }],
  },
  {
    id: 'seed-8', title: 'Chookshed Studios', slug: 'chookshed-studios', status: 'live',
    category: 'portfolio', shortDesc: 'Photography showcase and studio management platform.',
    techStack: ['React', 'Node.js', 'PostgreSQL'],
    metrics: [], tags: ['Photography', 'Studio', 'Showcase', 'Platform'], order: 6,
    fullDesc: 'A showcase and management platform for a photography studio — portfolio display, booking management, and client communication.',
    flowNodes: [{ id: '1', label: 'Client', type: 'input' }, { id: '2', label: 'Portfolio', type: 'process' }, { id: '3', label: 'Booking', type: 'process' }, { id: '4', label: 'Delivery', type: 'output' }],
    flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }],
  },
  {
    id: 'seed-1', title: 'Can I Ticket', slug: 'ticketing-os', status: 'live',
    category: 'ticketing', shortDesc: 'A ticketing platform for live events — handling seat selection, payments, and order management.',
    techStack: ['Next.js', 'PostgreSQL', 'Stripe'],
    metrics: [],
    tags: ['Ticketing', 'Payments', 'Live Events'], order: 1,
    fullDesc: 'A ticketing platform built for live events. Handles the core problem of concurrent seat selection — making sure two people cannot book the same seat at the same time. Integrated with Stripe for payment processing.',
    flowNodes: [{ id: '1', label: 'Buyer', type: 'input' }, { id: '2', label: 'Seat Selection', type: 'process' }, { id: '3', label: 'Payment', type: 'process' }, { id: '4', label: 'Confirmation', type: 'output' }],
    flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }],
  },
  {
    id: 'seed-2', title: 'CaniScan', slug: 'caniscan', status: 'live',
    category: 'realtime', shortDesc: 'A check-in and access control system for events — works offline, syncs when reconnected.',
    techStack: ['React', 'Node.js', 'PostgreSQL'],
    metrics: [],
    tags: ['Access Control', 'Check-in', 'Offline-first'], order: 2,
    fullDesc: 'A scanner and check-in system built for live events where connectivity is unreliable. Devices validate tickets locally and sync to the server when back online. Prevents duplicate entry without needing a constant internet connection.',
    flowNodes: [{ id: '1', label: 'Scan', type: 'input' }, { id: '2', label: 'Local Validation', type: 'process' }, { id: '3', label: 'Sync to Server', type: 'process' }, { id: '4', label: 'Entry Logged', type: 'output' }],
    flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }],
  },
  {
    id: 'seed-3', title: 'MSGains', slug: 'msgains', status: 'live',
    category: 'event', shortDesc: 'A fitness and music platform — combining workout tracking with community and content features.',
    techStack: ['React', 'Node.js', 'PostgreSQL'],
    metrics: [],
    tags: ['Fitness', 'Music', 'Community', 'Platform'], order: 3,
    fullDesc: 'A platform combining fitness tracking with music-oriented community features. Built for an audience that trains with purpose. Includes workout logging, progress tracking, and content feeds.',
    flowNodes: [{ id: '1', label: 'User', type: 'input' }, { id: '2', label: 'Workout Log', type: 'process' }, { id: '3', label: 'Community Feed', type: 'process' }, { id: '4', label: 'Progress', type: 'output' }],
    flowEdges: [{ from: '1', to: '2' }, { from: '1', to: '3' }, { from: '2', to: '4' }],
  },
  {
    id: 'seed-4', title: 'Rugby League Takeover', slug: 'rugby-league-takeover', status: 'live',
    category: 'event', shortDesc: 'An event and community platform for a rugby league initiative — registration, scheduling, and communication.',
    techStack: ['React', 'Node.js', 'PostgreSQL'],
    metrics: [],
    tags: ['Events', 'Community', 'Sports', 'Platform'], order: 4,
    fullDesc: 'A community and event platform built for a rugby league project. Handles participant registration, event scheduling, team communication, and result tracking. Designed to be simple enough for non-technical administrators to manage.',
    flowNodes: [{ id: '1', label: 'Participant', type: 'input' }, { id: '2', label: 'Registration', type: 'process' }, { id: '3', label: 'Events & Schedule', type: 'process' }, { id: '4', label: 'Dashboard', type: 'output' }],
    flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }],
  },
  {
    id: 'seed-5', title: 'BOQ Workflow Tools', slug: 'boq-workflow', status: 'concept',
    category: 'automation', shortDesc: 'Internal automation concepts for reducing manual workflow overhead — document processing, approvals, and routing.',
    techStack: ['Node.js', 'PostgreSQL'],
    metrics: [],
    tags: ['Automation', 'Internal Tools', 'Workflow'], order: 5,
    fullDesc: 'A set of internal automation tools designed to reduce manual overhead in business operations. Focuses on document processing, structured approval flows, and task routing — replacing repetitive manual steps with reliable automated processes.',
    flowNodes: [{ id: '1', label: 'Input Doc', type: 'input' }, { id: '2', label: 'Processing', type: 'process' }, { id: '3', label: 'Approval Flow', type: 'process' }, { id: '4', label: 'Output / Action', type: 'output' }],
    flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }],
  },
  {
    id: 'seed-6', title: 'AI Agent Workflows', slug: 'agent-workflows', status: 'concept',
    category: 'ai_agent', shortDesc: 'Multi-agent planning systems — breaking complex tasks into routed subtasks handled by specialised AI agents.',
    techStack: ['Python', 'OpenAI', 'Node.js'],
    metrics: [],
    tags: ['AI Agents', 'LLM', 'Automation', 'Planning'], order: 6,
    fullDesc: 'Architectural concepts for multi-agent AI systems. A coordinator agent receives a task, decomposes it, and delegates to specialised sub-agents. Each step is logged so outputs are traceable and the system can be overridden at any point.',
    flowNodes: [{ id: '1', label: 'Task', type: 'input' }, { id: '2', label: 'Coordinator Agent', type: 'ai' }, { id: '3', label: 'Sub-agents', type: 'ai' }, { id: '4', label: 'Result', type: 'output' }],
    flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }],
  },
];

const FILTERS = ['ALL', 'LIVE', 'CONCEPT', 'ACTIVE'];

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