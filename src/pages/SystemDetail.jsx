import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import GlobalLayout from '../components/layout/GlobalLayout';
import StatusBadge from '../components/ui/StatusBadge';
import FlowDiagramBlock from '../components/detail/FlowDiagramBlock';
import DataPanel from '../components/detail/DataPanel';
import TechStackRail from '../components/detail/TechStackRail';
import CommandButton from '../components/ui/CommandButton';

// Reuse seed from Systems page
const SEED_PROJECTS = [
  { id: 'seed-1', title: 'Can I Ticket — Ticketing OS', slug: 'ticketing-os', status: 'live', category: 'ticketing', shortDesc: 'Real-time ticket availability engine processing 180k+ tickets/day with sub-200ms API response.', techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Stripe', 'Vercel'], metrics: [{ label: 'tickets/day', value: '180k+', trend: 'up' }, { label: 'uptime', value: '99.98%', trend: 'stable' }, { label: 'API response', value: '<200ms', trend: 'up' }, { label: 'peak load', value: '50k/hr', trend: 'up' }], tags: ['Real-time', 'Payments', 'API', 'Scale'], order: 1, fullDesc: 'End-to-end ticketing infrastructure for live events. Built with real-time inventory management, Stripe payment processing, and a distributed caching layer. Designed for peak load handling during on-sales. The system handles concurrent inventory reads across thousands of users while maintaining consistency through optimistic locking and event sourcing.', flowNodes: [{ id: '1', label: 'User Request', type: 'input' }, { id: '2', label: 'Cache Layer', type: 'storage' }, { id: '3', label: 'Inventory Engine', type: 'process' }, { id: '4', label: 'Payment Gateway', type: 'process' }, { id: '5', label: 'Confirmation', type: 'output' }], flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }, { from: '4', to: '5' }] },
  { id: 'seed-2', title: 'Event OS — Infrastructure Platform', slug: 'event-os', status: 'live', category: 'event', shortDesc: 'Full-stack event operations system: venue management, attendee flows, and real-time analytics.', techStack: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'Redis'], metrics: [{ label: 'events managed', value: '500+', trend: 'up' }, { label: 'attendees', value: '2M+', trend: 'up' }, { label: 'uptime', value: '99.9%', trend: 'stable' }, { label: 'avg check-in', value: '0.8s', trend: 'up' }], tags: ['Operations', 'Real-time', 'Analytics', 'Scale'], order: 2, fullDesc: 'Comprehensive event management infrastructure used by live event operators. Handles attendee check-in, venue capacity, staff coordination, and post-event analytics pipelines. Built to run even when network connectivity is degraded.', flowNodes: [{ id: '1', label: 'Event Config', type: 'input' }, { id: '2', label: 'Operations Core', type: 'process' }, { id: '3', label: 'Analytics Engine', type: 'ai' }, { id: '4', label: 'Real-time DB', type: 'storage' }, { id: '5', label: 'Dashboard', type: 'output' }], flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '2', to: '4' }, { from: '3', to: '5' }] },
  { id: 'seed-3', title: 'Scanner System — Real-time Access', slug: 'scanner-system', status: 'live', category: 'realtime', shortDesc: 'High-throughput barcode scanning system with offline-first architecture and real-time sync.', techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'], metrics: [{ label: 'scans/sec', value: '2k+', trend: 'up' }, { label: 'offline sync', value: '100%', trend: 'stable' }, { label: 'accuracy', value: '99.99%', trend: 'stable' }, { label: 'devices', value: '200+', trend: 'up' }], tags: ['Real-time', 'Offline-first', 'IoT', 'Edge'], order: 3, fullDesc: 'Mission-critical entry system for high-volume live events. Offline-first PWA scanner with local queue and real-time sync. Built for resilience — works with no connectivity and syncs when reconnected. Supports 200+ concurrent scanning devices.', flowNodes: [{ id: '1', label: 'Scanner Input', type: 'input' }, { id: '2', label: 'Local Queue', type: 'storage' }, { id: '3', label: 'Validation Engine', type: 'process' }, { id: '4', label: 'Sync Layer', type: 'ai' }, { id: '5', label: 'Central DB', type: 'output' }], flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }, { from: '4', to: '5' }] },
  { id: 'seed-4', title: 'Automation Engine — AI Workflows', slug: 'automation-engine', status: 'concept', category: 'automation', shortDesc: 'Declarative AI workflow orchestration platform. Define business logic in plain language, execute at scale.', techStack: ['Python', 'TypeScript', 'OpenAI', 'Node.js', 'PostgreSQL', 'Redis'], metrics: [{ label: 'workflow types', value: '40+', trend: 'up' }, { label: 'execution speed', value: 'x12', trend: 'up' }, { label: 'model', value: 'Concept', trend: 'stable' }, { label: 'agents', value: '8 types', trend: 'stable' }], tags: ['AI', 'Automation', 'LLM', 'Orchestration'], order: 4, fullDesc: 'A declarative automation platform where enterprise workflows are described in structured language and compiled to reliable execution graphs. Built on top of LLM reasoning with deterministic output guarantees. Each workflow is versioned, auditable, and observable.', flowNodes: [{ id: '1', label: 'Task Input', type: 'input' }, { id: '2', label: 'LLM Planner', type: 'ai' }, { id: '3', label: 'Execution Engine', type: 'process' }, { id: '4', label: 'State Store', type: 'storage' }, { id: '5', label: 'Output', type: 'output' }], flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }, { from: '3', to: '5' }] },
  { id: 'seed-5', title: 'AI Agent Network — Multi-agent OS', slug: 'agent-network', status: 'concept', category: 'ai_agent', shortDesc: 'Hierarchical multi-agent coordination system. Supervisor + specialist agents with observable reasoning.', techStack: ['Python', 'OpenAI', 'TypeScript', 'PostgreSQL', 'Docker', 'Kubernetes'], metrics: [{ label: 'agent types', value: '8+', trend: 'up' }, { label: 'coordination', value: 'Real-time', trend: 'stable' }, { label: 'observability', value: '100%', trend: 'stable' }, { label: 'model', value: 'Concept', trend: 'stable' }], tags: ['Multi-agent', 'LLM', 'Orchestration', 'Enterprise'], order: 5, fullDesc: 'A production-grade multi-agent framework where supervisor agents delegate to specialist sub-agents. Full observability over reasoning chains, tool use, and inter-agent communication. Designed for enterprise AI reliability with human-in-the-loop override capability.', flowNodes: [{ id: '1', label: 'Supervisor Agent', type: 'ai' }, { id: '2', label: 'Task Router', type: 'process' }, { id: '3', label: 'Specialist Agents', type: 'ai' }, { id: '4', label: 'Memory Store', type: 'storage' }, { id: '5', label: 'Response', type: 'output' }], flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }, { from: '3', to: '5' }] },
  { id: 'seed-6', title: 'Portfolio Engine — DENEO.AI OS', slug: 'portfolio-engine', status: 'concept', category: 'portfolio', shortDesc: 'Developer Brand OS — an intelligent portfolio that functions as a product showcase and AI intelligence layer.', techStack: ['React', 'TypeScript', 'Supabase', 'Vercel', 'Node.js'], metrics: [{ label: 'systems', value: '6+', trend: 'up' }, { label: 'load time', value: '<1s', trend: 'up' }, { label: 'type', value: 'Concept', trend: 'stable' }, { label: 'components', value: '40+', trend: 'up' }], tags: ['Platform', 'AI', 'Brand OS', 'Design System'], order: 6, fullDesc: 'This system itself — DENEO.AI is built as a modular Developer Brand OS. Each system module is a living product showcase with architecture diagrams, real metrics, and interactive flows. The entire portfolio is a demonstration of systems thinking applied to brand identity.', flowNodes: [{ id: '1', label: 'Visitor', type: 'input' }, { id: '2', label: 'Boot System', type: 'process' }, { id: '3', label: 'Showcase Engine', type: 'ai' }, { id: '4', label: 'Project Graph', type: 'storage' }, { id: '5', label: 'Contact Flow', type: 'output' }], flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }, { from: '3', to: '5' }] },
];

export default function SystemDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await base44.entities.Project.filter({ slug });
        if (data && data.length > 0) {
          setProject(data[0]);
        } else {
          const seed = SEED_PROJECTS.find(p => p.slug === slug);
          setProject(seed || null);
        }
      } catch {
        const seed = SEED_PROJECTS.find(p => p.slug === slug);
        setProject(seed || null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [slug]);

  if (loading) {
    return (
      <GlobalLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="font-mono text-[#475569] text-xs tracking-widest animate-pulse">LOADING SYSTEM...</div>
        </div>
      </GlobalLayout>
    );
  }

  if (!project) {
    return (
      <GlobalLayout>
        <div className="min-h-screen flex flex-col items-center justify-center gap-4">
          <div className="font-mono text-[#475569] text-xs tracking-widest">SYSTEM NOT FOUND</div>
          <Link to="/systems" className="text-electric-blue text-sm hover:text-cyan-accent transition-colors">
            ← Return to Systems
          </Link>
        </div>
      </GlobalLayout>
    );
  }

  return (
    <GlobalLayout>
      <div className="min-h-screen pt-24 pb-32 relative">
        <div className="absolute inset-0 grid-bg-dense opacity-20 pointer-events-none" />

        {/* Hero band */}
        <div className="relative border-b border-[rgba(59,130,246,0.08)] px-6 pb-12 pt-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Link
                to="/systems"
                className="inline-flex items-center gap-2 text-[#475569] hover:text-[#94A3B8] transition-colors font-mono text-xs tracking-widest uppercase mb-8"
              >
                <ArrowLeft className="w-3 h-3" />
                All Systems
              </Link>

              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <StatusBadge status={project.status} />
                    <span className="font-mono text-[10px] text-[#475569] tracking-widest uppercase">
                      {project.category?.replace('_', ' ')}
                    </span>
                  </div>
                  <h1 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight leading-tight">
                    {project.title}
                  </h1>
                  <p className="text-[#94A3B8] text-lg max-w-2xl leading-relaxed">
                    {project.shortDesc}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Main content */}
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left: Architecture narrative + flow */}
            <div className="lg:col-span-2 space-y-8">
              {/* Architecture narrative */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="system-panel p-8"
              >
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-1 h-4 bg-gradient-to-b from-electric-blue to-cyan-accent rounded-full" />
                  <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">Architecture Overview</span>
                </div>
                <p className="text-[#94A3B8] leading-relaxed text-sm">
                  {project.fullDesc}
                </p>
              </motion.div>

              {/* Flow diagram */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <FlowDiagramBlock nodes={project.flowNodes} />
              </motion.div>

              {/* Tech stack */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <TechStackRail techStack={project.techStack} />
              </motion.div>
            </div>

            {/* Right: Metrics */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25, duration: 0.5 }}
              >
                <DataPanel metrics={project.metrics} />
              </motion.div>

              {/* Tags */}
              {project.tags && (
                <motion.div
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35, duration: 0.5 }}
                  className="system-panel p-6"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-1 h-4 bg-gradient-to-b from-amber-400 to-electric-blue rounded-full" />
                    <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">System Tags</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-md text-[11px] font-mono text-[#94A3B8] border border-[rgba(59,130,246,0.12)] bg-[rgba(59,130,246,0.04)]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Sticky bottom CTA */}
        <div className="fixed bottom-0 left-0 right-0 p-4 glass border-t border-[rgba(59,130,246,0.1)] z-40">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <span className="font-mono text-xs text-[#475569] hidden md:block tracking-widest">
              BUILD SOMETHING LIKE THIS
            </span>
            <div className="flex items-center gap-4 ml-auto">
              <Link
                to="/systems"
                className="font-mono text-xs text-[#475569] hover:text-[#94A3B8] transition-colors tracking-widest uppercase"
              >
                ← All Systems
              </Link>
              <CommandButton label="Initiate Project" to="/contact" variant="primary" size="sm" />
            </div>
          </div>
        </div>
      </div>
    </GlobalLayout>
  );
}