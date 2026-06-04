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

// Seed data — kept in sync with Systems.jsx and SystemTopology.jsx
const SEED_PROJECTS = [
  { id: 'seed-1', title: 'Can I Ticket', slug: 'ticketing-os', status: 'live', category: 'ticketing', shortDesc: 'A ticketing platform for live events — handling seat selection, payments, and order management.', techStack: ['Next.js', 'PostgreSQL', 'Stripe'], metrics: [], tags: ['Ticketing', 'Payments', 'Live Events'], order: 1, fullDesc: 'A ticketing platform built for live events. Handles the core problem of concurrent seat selection — making sure two people cannot book the same seat at the same time. Integrated with Stripe for payment processing.', flowNodes: [{ id: '1', label: 'Buyer', type: 'input' }, { id: '2', label: 'Seat Selection', type: 'process' }, { id: '3', label: 'Payment', type: 'process' }, { id: '4', label: 'Confirmation', type: 'output' }], flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }] },
  { id: 'seed-2', title: 'CaniScan', slug: 'caniscan', status: 'live', category: 'realtime', shortDesc: 'A check-in and access control system for events — works offline, syncs when reconnected.', techStack: ['React', 'Node.js', 'PostgreSQL'], metrics: [], tags: ['Access Control', 'Check-in', 'Offline-first'], order: 2, fullDesc: 'A scanner and check-in system built for live events where connectivity is unreliable. Devices validate tickets locally and sync to the server when back online. Prevents duplicate entry without needing a constant internet connection.', flowNodes: [{ id: '1', label: 'Scan', type: 'input' }, { id: '2', label: 'Local Validation', type: 'process' }, { id: '3', label: 'Sync to Server', type: 'process' }, { id: '4', label: 'Entry Logged', type: 'output' }], flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }] },
  { id: 'seed-3', title: 'MSGains', slug: 'msgains', status: 'live', category: 'event', shortDesc: 'A fitness and music platform — combining workout tracking with community and content features.', techStack: ['React', 'Node.js', 'PostgreSQL'], metrics: [], tags: ['Fitness', 'Music', 'Community', 'Platform'], order: 3, fullDesc: 'A platform combining fitness tracking with music-oriented community features. Built for an audience that trains with purpose. Includes workout logging, progress tracking, and content feeds.', flowNodes: [{ id: '1', label: 'User', type: 'input' }, { id: '2', label: 'Workout Log', type: 'process' }, { id: '3', label: 'Community Feed', type: 'process' }, { id: '4', label: 'Progress', type: 'output' }], flowEdges: [{ from: '1', to: '2' }, { from: '1', to: '3' }, { from: '2', to: '4' }] },
  { id: 'seed-4', title: 'Rugby League Takeover', slug: 'rugby-league-takeover', status: 'live', category: 'event', shortDesc: 'An event and community platform for a rugby league initiative — registration, scheduling, and communication.', techStack: ['React', 'Node.js', 'PostgreSQL'], metrics: [], tags: ['Events', 'Community', 'Sports', 'Platform'], order: 4, fullDesc: 'A community and event platform built for a rugby league project. Handles participant registration, event scheduling, team communication, and result tracking. Designed to be simple enough for non-technical administrators to manage.', flowNodes: [{ id: '1', label: 'Participant', type: 'input' }, { id: '2', label: 'Registration', type: 'process' }, { id: '3', label: 'Events & Schedule', type: 'process' }, { id: '4', label: 'Dashboard', type: 'output' }], flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }] },
  { id: 'seed-5', title: 'BOQ Workflow Tools', slug: 'boq-workflow', status: 'concept', category: 'automation', shortDesc: 'Internal automation concepts for reducing manual workflow overhead — document processing, approvals, and routing.', techStack: ['Node.js', 'PostgreSQL'], metrics: [], tags: ['Automation', 'Internal Tools', 'Workflow'], order: 5, fullDesc: 'A set of internal automation tools designed to reduce manual overhead in business operations. Focuses on document processing, structured approval flows, and task routing — replacing repetitive manual steps with reliable automated processes.', flowNodes: [{ id: '1', label: 'Input Doc', type: 'input' }, { id: '2', label: 'Processing', type: 'process' }, { id: '3', label: 'Approval Flow', type: 'process' }, { id: '4', label: 'Output / Action', type: 'output' }], flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }] },
  { id: 'seed-6', title: 'AI Agent Workflows', slug: 'agent-workflows', status: 'concept', category: 'ai_agent', shortDesc: 'Multi-agent planning systems — breaking complex tasks into routed subtasks handled by specialised AI agents.', techStack: ['Python', 'OpenAI', 'Node.js'], metrics: [], tags: ['AI Agents', 'LLM', 'Automation', 'Planning'], order: 6, fullDesc: 'Architectural concepts for multi-agent AI systems. A coordinator agent receives a task, decomposes it, and delegates to specialised sub-agents. Each step is logged so outputs are traceable and the system can be overridden at any point.', flowNodes: [{ id: '1', label: 'Task', type: 'input' }, { id: '2', label: 'Coordinator Agent', type: 'ai' }, { id: '3', label: 'Sub-agents', type: 'ai' }, { id: '4', label: 'Result', type: 'output' }], flowEdges: [{ from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '4' }] },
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