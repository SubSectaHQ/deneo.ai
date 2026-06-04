import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import GlobalLayout from '../components/layout/GlobalLayout';
import SystemCard from '../components/showcase/SystemCard';
import CommandButton from '../components/ui/CommandButton';

const SEED_PROJECTS = [
  {
    id: 'seed-1', title: 'Can I Ticket — Ticketing OS', slug: 'ticketing-os', status: 'live',
    category: 'ticketing', shortDesc: 'Real-time ticket availability engine processing 180k+ tickets/day with sub-200ms API response.',
    techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Stripe', 'Vercel'],
    metrics: [{ label: 'tickets/day', value: '180k+', trend: 'up' }, { label: 'uptime', value: '99.98%', trend: 'stable' }, { label: 'response', value: '<200ms', trend: 'up' }],
    tags: ['Real-time', 'Payments', 'API', 'Scale'], order: 1,
    fullDesc: 'End-to-end ticketing infrastructure for live events. Built with real-time inventory management, Stripe payment processing, and a distributed caching layer. Designed for peak load handling during on-sales.',
    flowNodes: [{ id: '1', label: 'User Request', type: 'input' }, { id: '2', label: 'Cache Layer', type: 'storage' }, { id: '3', label: 'Inventory Engine', type: 'process' }, { id: '4', label: 'Payment Gateway', type: 'process' }, { id: '5', label: 'Confirmation', type: 'output' }],
    flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }, { from: '4', to: '5' }],
  },
  {
    id: 'seed-2', title: 'Event OS — Infrastructure Platform', slug: 'event-os', status: 'live',
    category: 'event', shortDesc: 'Full-stack event operations system: venue management, attendee flows, and real-time analytics.',
    techStack: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'Redis'],
    metrics: [{ label: 'events managed', value: '500+', trend: 'up' }, { label: 'attendees', value: '2M+', trend: 'up' }, { label: 'uptime', value: '99.9%', trend: 'stable' }],
    tags: ['Operations', 'Real-time', 'Analytics', 'Scale'], order: 2,
    fullDesc: 'Comprehensive event management infrastructure used by live event operators. Handles attendee check-in, venue capacity, staff coordination, and post-event analytics pipelines.',
    flowNodes: [{ id: '1', label: 'Event Config', type: 'input' }, { id: '2', label: 'Operations Core', type: 'process' }, { id: '3', label: 'Analytics Engine', type: 'ai' }, { id: '4', label: 'Real-time DB', type: 'storage' }, { id: '5', label: 'Dashboard', type: 'output' }],
    flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '2', to: '4' }, { from: '3', to: '5' }],
  },
  {
    id: 'seed-3', title: 'Scanner System — Real-time Access', slug: 'scanner-system', status: 'live',
    category: 'realtime', shortDesc: 'High-throughput barcode scanning system with offline-first architecture and real-time sync.',
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    metrics: [{ label: 'scans/sec', value: '2k+', trend: 'up' }, { label: 'offline sync', value: '100%', trend: 'stable' }, { label: 'accuracy', value: '99.99%', trend: 'stable' }],
    tags: ['Real-time', 'Offline-first', 'IoT', 'Edge'], order: 3,
    fullDesc: 'Mission-critical entry system for high-volume live events. Offline-first PWA scanner with local queue and real-time sync. Built for resilience — works with no connectivity and syncs when reconnected.',
    flowNodes: [{ id: '1', label: 'Scanner Input', type: 'input' }, { id: '2', label: 'Local Queue', type: 'storage' }, { id: '3', label: 'Validation Engine', type: 'process' }, { id: '4', label: 'Sync Layer', type: 'ai' }, { id: '5', label: 'Central DB', type: 'output' }],
    flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }, { from: '4', to: '5' }],
  },
  {
    id: 'seed-4', title: 'Automation Engine — AI Workflows', slug: 'automation-engine', status: 'concept',
    category: 'automation', shortDesc: 'Declarative AI workflow orchestration platform. Define business logic in plain language, execute at scale.',
    techStack: ['Python', 'TypeScript', 'OpenAI', 'Node.js', 'PostgreSQL', 'Redis'],
    metrics: [{ label: 'workflow types', value: '40+', trend: 'up' }, { label: 'execution speed', value: 'x12', trend: 'up' }, { label: 'model', value: 'Concept', trend: 'stable' }],
    tags: ['AI', 'Automation', 'LLM', 'Orchestration'], order: 4,
    fullDesc: 'A declarative automation platform where enterprise workflows are described in structured language and compiled to reliable execution graphs. Built on top of LLM reasoning with deterministic output guarantees.',
    flowNodes: [{ id: '1', label: 'Task Input', type: 'input' }, { id: '2', label: 'LLM Planner', type: 'ai' }, { id: '3', label: 'Execution Engine', type: 'process' }, { id: '4', label: 'State Store', type: 'storage' }, { id: '5', label: 'Output', type: 'output' }],
    flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }, { from: '3', to: '5' }],
  },
  {
    id: 'seed-5', title: 'AI Agent Network — Multi-agent OS', slug: 'agent-network', status: 'concept',
    category: 'ai_agent', shortDesc: 'Hierarchical multi-agent coordination system. Supervisor + specialist agents with observable reasoning.',
    techStack: ['Python', 'OpenAI', 'TypeScript', 'PostgreSQL', 'Docker', 'Kubernetes'],
    metrics: [{ label: 'agent types', value: '8+', trend: 'up' }, { label: 'coordination', value: 'Real-time', trend: 'stable' }, { label: 'observability', value: '100%', trend: 'stable' }],
    tags: ['Multi-agent', 'LLM', 'Orchestration', 'Enterprise'], order: 5,
    fullDesc: 'A production-grade multi-agent framework where supervisor agents delegate to specialist sub-agents. Full observability over reasoning chains, tool use, and inter-agent communication. Designed for enterprise AI reliability.',
    flowNodes: [{ id: '1', label: 'Supervisor Agent', type: 'ai' }, { id: '2', label: 'Task Router', type: 'process' }, { id: '3', label: 'Specialist Agents', type: 'ai' }, { id: '4', label: 'Memory Store', type: 'storage' }, { id: '5', label: 'Response', type: 'output' }],
    flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }, { from: '3', to: '5' }],
  },
  {
    id: 'seed-6', title: 'Portfolio Engine — DENEO.AI OS', slug: 'portfolio-engine', status: 'concept',
    category: 'portfolio', shortDesc: 'Developer Brand OS — an intelligent portfolio that functions as a product showcase and AI intelligence layer.',
    techStack: ['React', 'TypeScript', 'Supabase', 'Vercel', 'Node.js'],
    metrics: [{ label: 'systems', value: '6+', trend: 'up' }, { label: 'load time', value: '<1s', trend: 'up' }, { label: 'type', value: 'Concept', trend: 'stable' }],
    tags: ['Platform', 'AI', 'Brand OS', 'Design System'], order: 6,
    fullDesc: 'This system itself — DENEO.AI is built as a modular Developer Brand OS. Each system module is a living product showcase with architecture diagrams, real metrics, and interactive flows.',
    flowNodes: [{ id: '1', label: 'Visitor', type: 'input' }, { id: '2', label: 'Boot System', type: 'process' }, { id: '3', label: 'Showcase Engine', type: 'ai' }, { id: '4', label: 'Project Graph', type: 'storage' }, { id: '5', label: 'Contact Flow', type: 'output' }],
    flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }, { from: '3', to: '5' }],
  },
];

const FILTERS = ['ALL', 'LIVE', 'CONCEPT'];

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
              Active deployments<br />
              <span className="text-gradient">+ architectural concepts</span>
            </h1>
            <p className="text-[#94A3B8] max-w-xl leading-relaxed">
              Real systems in production and next-generation concepts in architectural design.
              Each module represents a complete engineering system.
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
              {filtered.length} SYSTEMS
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
              Ready to commission a system like these?
            </p>
            <CommandButton label="Initiate Project" to="/contact" variant="primary" size="lg" />
          </motion.div>
        </div>
      </div>
    </GlobalLayout>
  );
}