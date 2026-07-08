import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Boxes, Layers3, Network } from 'lucide-react';

const COLOR_MAP = {
  ticketing: 'border-emerald-400/25 bg-emerald-400/[0.06] text-emerald-300',
  realtime: 'border-cyan-400/25 bg-cyan-400/[0.06] text-cyan-300',
  fitness: 'border-blue-400/25 bg-blue-400/[0.06] text-blue-300',
  community: 'border-violet-400/25 bg-violet-400/[0.06] text-violet-300',
  studio: 'border-amber-400/25 bg-amber-400/[0.06] text-amber-300',
  event: 'border-rose-400/25 bg-rose-400/[0.06] text-rose-300',
};

const FLOW = [
  'The problem it solves',
  'How it looks and feels',
  'How it actually works',
  'The admin side',
  "What's next",
];

export default function SystemsIndexPanel({ projects = [] }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.55 }}
      className="mb-20 overflow-hidden border border-cyan-400/15 bg-[#07111F]/80 backdrop-blur-xl"
    >
      <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
        <div className="border-b border-white/[0.06] p-6 md:p-8 lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center border border-cyan-400/20 bg-cyan-400/10">
              <Network className="h-5 w-5 text-cyan-300" />
            </span>
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-cyan-300">The Projects</p>
              <h2 className="mt-1 text-2xl font-black tracking-normal text-white">Everything I've built</h2>
            </div>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-[#94A3B8]">
            A quick index of every project. Click any one to read the full story — what it solves, how it works, and what runs behind the scenes.
          </p>

          <p className="mt-8 font-mono text-[9px] uppercase tracking-[0.24em] text-[#94A3B8]">Each write-up covers</p>
          <div className="mt-4 space-y-3">
            {FLOW.map((item, index) => (
              <div key={item} className="grid grid-cols-[1.75rem_1fr] items-center gap-3">
                <span className="font-mono text-[10px] text-[#94A3B8]">{String(index + 1).padStart(2, '0')}</span>
                <div className="flex items-center gap-3">
                  <div className="h-px flex-1 bg-gradient-to-r from-cyan-400/35 to-transparent" />
                  <span className="text-sm font-semibold text-white">{item}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <div className="border border-white/10 bg-white/[0.03] p-4">
              <Boxes className="h-4 w-4 text-emerald-300" />
              <p className="mt-3 text-2xl font-black text-white">{projects.length}</p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-widest text-[#94A3B8]">projects built</p>
            </div>
            <div className="border border-white/10 bg-white/[0.03] p-4">
              <Layers3 className="h-4 w-4 text-blue-300" />
              <p className="mt-3 text-2xl font-black text-white">Real</p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-widest text-[#94A3B8]">working products</p>
            </div>
          </div>
        </div>

        <div className="relative min-h-[420px] p-5 md:p-8">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.07)_1px,transparent_1px)] bg-[size:30px_30px] opacity-40" />
          <div className="relative grid gap-3 sm:grid-cols-2">
            {projects.map((project, index) => {
              const color = COLOR_MAP[project.category] || 'border-white/10 bg-white/[0.04] text-cyan-300';
              return (
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                >
                  <Link
                    to={`/systems/${project.slug}`}
                    className={`group block min-h-36 border ${color} p-4 transition-colors hover:border-white/25 hover:bg-white/[0.07]`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-[9px] uppercase tracking-[0.22em] opacity-75">
                          {project.category?.replace('_', ' ') || 'system'}
                        </p>
                        <h3 className="mt-3 text-base font-black leading-tight tracking-normal text-white">
                          {project.title}
                        </h3>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </div>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {(project.tags || []).slice(0, 3).map((tag) => (
                        <span key={tag} className="border border-white/10 bg-[#050A14]/40 px-2 py-1 font-mono text-[8px] uppercase tracking-widest text-[#CBD5E1]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
