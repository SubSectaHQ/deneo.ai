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

// Seed data — kept in sync with Systems.jsx
const SEED_PROJECTS = [
  { id: 'seed-1', title: 'Can I Ticket', slug: 'ticketing-os', status: 'live', category: 'ticketing', shortDesc: 'Ticketing platform for live events — real-time inventory, Stripe payments, and designed to handle on-sale spikes without going down.', techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Stripe', 'Vercel'], metrics: [{ label: 'tickets/day', value: '180k+', trend: 'up' }, { label: 'API response', value: '<200ms', trend: 'stable' }, { label: 'peak throughput', value: '50k/hr', trend: 'up' }], tags: ['Ticketing', 'Payments', 'PostgreSQL', 'Redis'], order: 1, fullDesc: 'A full ticketing platform built for live events. Concurrency is the hard problem — thousands of people hitting the same inventory at the same time. The system uses optimistic locking, a Redis cache layer, and event sourcing to keep inventory consistent without degrading purchase speed. Stripe handles payment processing. Deployed on Vercel with Postgres on Supabase.', flowNodes: [{ id: '1', label: 'Buyer Request', type: 'input' }, { id: '2', label: 'Redis Cache', type: 'storage' }, { id: '3', label: 'Inventory Check', type: 'process' }, { id: '4', label: 'Stripe Payment', type: 'process' }, { id: '5', label: 'Booking Confirmed', type: 'output' }], flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }, { from: '4', to: '5' }] },
  { id: 'seed-2', title: 'Event OS', slug: 'event-os', status: 'live', category: 'event', shortDesc: 'Operations platform for live event teams — venue setup, crew scheduling, attendee management, and post-event reporting in one system.', techStack: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'Redis'], metrics: [{ label: 'events managed', value: '500+', trend: 'up' }, { label: 'attendees', value: '2M+', trend: 'up' }, { label: 'check-in time', value: '0.8s avg', trend: 'up' }], tags: ['Event Operations', 'PostgreSQL', 'AWS', 'Real-time'], order: 2, fullDesc: 'Built to replace spreadsheets and disconnected tools for event teams. Event OS handles venue configuration, staff task assignment, real-time attendee check-in, and generates post-event reports automatically. Designed to keep working at degraded network conditions — critical for venue environments with poor connectivity.', flowNodes: [{ id: '1', label: 'Event Setup', type: 'input' }, { id: '2', label: 'Operations Core', type: 'process' }, { id: '3', label: 'Check-in Service', type: 'process' }, { id: '4', label: 'Postgres DB', type: 'storage' }, { id: '5', label: 'Reports', type: 'output' }], flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '2', to: '4' }, { from: '3', to: '5' }] },
  { id: 'seed-3', title: 'Scanner System', slug: 'scanner-system', status: 'live', category: 'realtime', shortDesc: 'Access control system for high-capacity events. Works offline, syncs in real time, and handles 200+ devices running simultaneously.', techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'], metrics: [{ label: 'concurrent devices', value: '200+', trend: 'stable' }, { label: 'offline capable', value: 'Yes', trend: 'stable' }, { label: 'scan validation', value: '<100ms', trend: 'stable' }], tags: ['Access Control', 'Offline-first', 'PWA', 'Docker'], order: 3, fullDesc: 'Stadiums and large venues have unreliable WiFi. This scanner system is built offline-first — each device maintains a local validation queue that syncs to the central database when connectivity returns. Duplicate entry attempts are caught at the edge before they even hit the server. Deployed as a PWA, runs on any Android or iOS device.', flowNodes: [{ id: '1', label: 'Barcode Scan', type: 'input' }, { id: '2', label: 'Local Queue', type: 'storage' }, { id: '3', label: 'Ticket Validation', type: 'process' }, { id: '4', label: 'Sync to Server', type: 'process' }, { id: '5', label: 'Central DB', type: 'output' }], flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }, { from: '4', to: '5' }] },
  { id: 'seed-4', title: 'Workflow Automation', slug: 'automation-engine', status: 'concept', category: 'automation', shortDesc: 'LLM-powered workflow builder for operations teams — describe a process in plain language, generate a structured execution plan, run it reliably.', techStack: ['Python', 'TypeScript', 'OpenAI', 'Node.js', 'PostgreSQL', 'Redis'], metrics: [{ label: 'status', value: 'In Design', trend: 'stable' }, { label: 'target use case', value: 'Ops Teams', trend: 'stable' }, { label: 'audit trail', value: 'Full', trend: 'stable' }], tags: ['LLM', 'Automation', 'Python', 'Workflow'], order: 4, fullDesc: 'Most AI automation tools are demos. This is designed to be production software. Workflows are described in structured natural language and compiled to versioned execution graphs — each step logged, observable, and re-runnable. The LLM handles intent parsing; deterministic code handles execution. Human override is built in from the start, not added as an afterthought.', flowNodes: [{ id: '1', label: 'Workflow Brief', type: 'input' }, { id: '2', label: 'LLM Parser', type: 'ai' }, { id: '3', label: 'Execution Graph', type: 'process' }, { id: '4', label: 'Audit Log', type: 'storage' }, { id: '5', label: 'Result', type: 'output' }], flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }, { from: '3', to: '5' }] },
  { id: 'seed-5', title: 'AI Task Routing', slug: 'agent-network', status: 'concept', category: 'ai_agent', shortDesc: 'Multi-agent system that routes complex tasks to specialised AI sub-agents — with a full trace of what each agent decided and why.', techStack: ['Python', 'OpenAI', 'TypeScript', 'PostgreSQL', 'Docker', 'Kubernetes'], metrics: [{ label: 'status', value: 'In Design', trend: 'stable' }, { label: 'observability', value: 'Full trace', trend: 'stable' }, { label: 'override', value: 'Human-in-loop', trend: 'stable' }], tags: ['LLM Orchestration', 'Python', 'Kubernetes', 'Observability'], order: 5, fullDesc: 'A coordinator-specialist pattern for AI task handling. A routing agent receives a task, breaks it down, and delegates to the right specialised agent — each with narrow, well-defined scope. Every decision is logged with the reasoning and tool calls that produced it. Designed for enterprise contexts where "the AI did it" is not an acceptable explanation.', flowNodes: [{ id: '1', label: 'Task Input', type: 'input' }, { id: '2', label: 'Routing Agent', type: 'ai' }, { id: '3', label: 'Specialist Agents', type: 'ai' }, { id: '4', label: 'Decision Log', type: 'storage' }, { id: '5', label: 'Response', type: 'output' }], flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }, { from: '3', to: '5' }] },
  { id: 'seed-6', title: 'DENEO.AI', slug: 'portfolio-engine', status: 'live', category: 'portfolio', shortDesc: 'This site — built as a working technical portfolio with a live system topology, interactive architecture diagrams, and a contact flow.', techStack: ['React', 'TypeScript', 'Framer Motion', 'Base44', 'Vercel'], metrics: [{ label: 'projects shown', value: '6', trend: 'stable' }, { label: 'load time', value: '<1s', trend: 'up' }, { label: 'built with', value: 'Base44', trend: 'stable' }], tags: ['React', 'Framer Motion', 'Base44', 'Design System'], order: 6, fullDesc: 'The portfolio itself is a project. Rather than a static list of bullet points, each system has its own architecture diagram, tech stack, and honest status — live, in progress, or concept. The interactive topology on the home page shows how the systems relate to each other. Built and deployed in a weekend using Base44, React, and Framer Motion.', flowNodes: [{ id: '1', label: 'Visitor', type: 'input' }, { id: '2', label: 'Home / Topology', type: 'process' }, { id: '3', label: 'Project Detail', type: 'process' }, { id: '4', label: 'Contact Form', type: 'output' }, { id: '5', label: 'Inquiry DB', type: 'storage' }], flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }, { from: '4', to: '5' }] },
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
          <div className="font-mono text-[#475569] text-xs tracking-widest animate-pulse">Loading...</div>
        </div>
      </GlobalLayout>
    );
  }

  if (!project) {
    return (
      <GlobalLayout>
        <div className="min-h-screen flex flex-col items-center justify-center gap-4">
          <div className="font-mono text-[#475569] text-xs tracking-widest">Project not found</div>
          <Link to="/systems" className="text-electric-blue text-sm hover:text-cyan-accent transition-colors">
            ← Back to Projects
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
              All Projects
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
                  <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">How It Works</span>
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
                    <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">Technologies</span>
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
              Need something like this built?
            </span>
            <div className="flex items-center gap-4 ml-auto">
              <Link
                to="/systems"
                className="font-mono text-xs text-[#475569] hover:text-[#94A3B8] transition-colors tracking-widest uppercase"
              >
                ← All Projects
              </Link>
              <CommandButton label="Get in Touch" to="/contact" variant="primary" size="sm" />
            </div>
          </div>
        </div>
      </div>
    </GlobalLayout>
  );
}