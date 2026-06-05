import { motion } from 'framer-motion';
import { Braces, Command, Component, GitBranch, Layers3, Route } from 'lucide-react';

const CRAFT_ITEMS = [
  {
    title: 'Composable surfaces',
    description: 'Hero consoles, system cards, project mockups, CTA blocks, and admin shells use shared visual grammar instead of one-off sections.',
    icon: Component,
    color: 'text-cyan-300',
    border: 'border-cyan-400/20',
    bg: 'bg-cyan-400/[0.06]',
  },
  {
    title: 'Command-first navigation',
    description: 'A keyboard palette exposes pages, portfolio projects, external links, clipboard actions, and scroll utilities without leaking admin routes.',
    icon: Command,
    color: 'text-blue-300',
    border: 'border-blue-400/20',
    bg: 'bg-blue-400/[0.06]',
  },
  {
    title: 'Data-shaped portfolio',
    description: 'Project pages are generated from structured project records, keeping copy, tags, status, mockups, and case-study sections aligned.',
    icon: GitBranch,
    color: 'text-emerald-300',
    border: 'border-emerald-400/20',
    bg: 'bg-emerald-400/[0.06]',
  },
  {
    title: 'Public/private routing',
    description: 'Public storytelling and private business operations are visibly separate, with admin surfaces protected behind role-aware routing.',
    icon: Route,
    color: 'text-violet-300',
    border: 'border-violet-400/20',
    bg: 'bg-violet-400/[0.06]',
  },
];

const SYSTEM_FLOW = [
  'Design tokens',
  'Reusable UI',
  'Project data',
  'Route shells',
  'Analytics guardrails',
  'Admin access',
];

export default function FrontendCraftSection() {
  return (
    <section className="relative overflow-hidden border-y border-white/[0.06] px-6 py-28 md:px-12">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,212,255,0.06),transparent_30%,rgba(16,185,129,0.05)_68%,transparent)]" />
        <div className="absolute inset-0 grid-bg-dense opacity-25" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="lg:sticky lg:top-28"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-300/70">
            Frontend Architecture
          </span>
          <h2 className="mt-6 text-5xl font-black leading-tight tracking-normal text-white md:text-6xl">
            Built to feel engineered, not decorated.
          </h2>
          <p className="mt-6 max-w-xl text-lg font-light leading-relaxed text-[#94A3B8]">
            DENEO.AI should reward a closer look. The interface exposes structure: reusable primitives, keyboard workflows, data-driven project pages, and a private operations layer behind the public portfolio.
          </p>

          <div className="mt-8 border border-cyan-400/15 bg-[#07111F]/80 p-5 backdrop-blur-xl">
            <div className="flex items-center gap-2">
              <Braces className="h-4 w-4 text-cyan-300" />
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-cyan-300">Render path</span>
            </div>
            <div className="mt-5 space-y-3">
              {SYSTEM_FLOW.map((step, index) => (
                <div key={step} className="grid grid-cols-[1.5rem_1fr] items-center gap-3">
                  <span className="font-mono text-[10px] text-[#475569]">{String(index + 1).padStart(2, '0')}</span>
                  <div className="flex items-center gap-3">
                    <div className="h-px flex-1 bg-gradient-to-r from-cyan-400/40 to-transparent" />
                    <span className="min-w-36 text-sm font-semibold text-white">{step}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2">
          {CRAFT_ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className={`group relative min-h-72 overflow-hidden border ${item.border} ${item.bg} p-6 backdrop-blur-xl transition-colors hover:border-white/20`}
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <Icon className={`h-7 w-7 ${item.color}`} />
                <h3 className="mt-8 text-2xl font-black leading-tight tracking-normal text-white">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
                  {item.description}
                </p>
                <div className="absolute bottom-5 left-6 right-6 flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 ${item.bg} border ${item.border}`} />
                  <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#475569]">
                    interface primitive
                  </span>
                </div>
              </motion.article>
            );
          })}

          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.24, duration: 0.5 }}
            className="relative overflow-hidden border border-amber-400/20 bg-amber-400/[0.05] p-6 backdrop-blur-xl md:col-span-2"
          >
            <div className="flex items-center gap-3">
              <Layers3 className="h-5 w-5 text-amber-300" />
              <h3 className="text-xl font-black tracking-normal text-white">Layered without hiding the work</h3>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {['Truth-safe copy', 'Visual project mockups', 'Admin-aware backend'].map((label) => (
                <div key={label} className="border border-white/10 bg-white/[0.03] px-4 py-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-amber-200/80">{label}</p>
                </div>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
