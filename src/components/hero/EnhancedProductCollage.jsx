import { motion, useReducedMotion } from 'framer-motion';
import { Braces, Command, Database, Layers, LockKeyhole, Workflow } from 'lucide-react';
import { SEED_PROJECTS } from '@/lib/projectSeedData';

const STACK = ['React', 'TypeScript', 'JavaScript', 'CSS', 'C#', 'AI assistance'];

const SYSTEM_LAYERS = [
  {
    label: 'The Public Site',
    detail: 'The pages visitors see — work, demos and contact',
    icon: Layers,
    color: 'cyan',
  },
  {
    label: 'The Foundations',
    detail: 'The shared data and logic that keep it consistent',
    icon: Braces,
    color: 'blue',
  },
  {
    label: 'The Private Area',
    detail: 'A secure space for clients, invoices and inquiries',
    icon: LockKeyhole,
    color: 'emerald',
  },
];

const COLOR_CLASS = {
  cyan: {
    text: 'text-cyan-300',
    border: 'border-cyan-400/30',
    bg: 'bg-cyan-400/10',
    line: 'from-cyan-400/80',
  },
  blue: {
    text: 'text-blue-300',
    border: 'border-blue-400/30',
    bg: 'bg-blue-400/10',
    line: 'from-blue-400/80',
  },
  emerald: {
    text: 'text-emerald-300',
    border: 'border-emerald-400/30',
    bg: 'bg-emerald-400/10',
    line: 'from-emerald-400/80',
  },
};

export default function EnhancedProductCollage() {
  const reduceMotion = useReducedMotion();
  const projectCount = SEED_PROJECTS.length;

  const panelMotion = reduceMotion
    ? {}
    : {
        y: [0, -6, 0],
        transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
      };

  return (
    <div className="relative w-full">
      <div className="absolute inset-0 rounded-[2rem] border border-cyan-400/10 bg-[linear-gradient(135deg,rgba(0,212,255,0.12),rgba(59,130,246,0.04)_32%,rgba(16,185,129,0.08)_72%,rgba(5,10,20,0.2))] shadow-[0_32px_120px_rgba(0,0,0,0.55)]" />
      <div className="absolute inset-0 rounded-[2rem] bg-[linear-gradient(rgba(59,130,246,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.08)_1px,transparent_1px)] bg-[size:32px_32px] opacity-40" />
      <div className="absolute inset-x-8 top-10 h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent" />
      <div className="absolute inset-x-8 bottom-10 h-px bg-gradient-to-r from-transparent via-emerald-300/30 to-transparent" />

      <motion.div
        animate={panelMotion}
        className="relative z-10 flex flex-col gap-4 p-4"
      >
        <section className="relative overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#07111F]/85 p-5 backdrop-blur-xl">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,212,255,0.12),transparent_56%)]" />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-cyan-300/80">
                DENEO.AI
              </p>
              <h2 className="mt-2 text-2xl font-black leading-tight text-white">
                Built end to end, the right way
              </h2>
            </div>
            <div className="hidden rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-3 py-2 text-right sm:block">
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-emerald-300">
                Status
              </p>
              <p className="mt-1 text-xs font-semibold text-emerald-100">Available</p>
            </div>
          </div>

          <div className="relative mt-5 grid grid-cols-3 gap-2">
            {SYSTEM_LAYERS.map((layer, index) => {
              const Icon = layer.icon;
              const colors = COLOR_CLASS[layer.color];
              return (
                <motion.div
                  key={layer.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.08, duration: 0.45 }}
                  className={`relative min-h-28 rounded-xl border ${colors.border} ${colors.bg} p-3`}
                >
                  {index < SYSTEM_LAYERS.length - 1 && (
                    <span className={`absolute left-[calc(100%+0.5rem)] top-8 hidden h-px w-4 bg-gradient-to-r ${colors.line} to-transparent md:block`} />
                  )}
                  <Icon className={`h-4 w-4 ${colors.text}`} />
                  <h3 className="mt-3 text-sm font-black leading-tight text-white">{layer.label}</h3>
                  <p className="mt-2 text-[10px] leading-relaxed text-[#94A3B8]">{layer.detail}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        <div className="grid grid-cols-[0.9fr_1.1fr] gap-4">
          <section className="rounded-2xl border border-blue-400/20 bg-[#071020]/80 p-4 backdrop-blur-xl">
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-blue-300" />
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-blue-300">What It Keeps Track Of</p>
            </div>
            <div className="mt-4 space-y-2">
              {['Projects', 'Inquiries', 'Clients', 'Invoices', 'Visitor insights'].map((entity) => (
                <div key={entity} className="flex items-center gap-2.5 rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400/70" />
                  <span className="text-xs font-semibold text-white">{entity}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="relative overflow-hidden rounded-2xl border border-emerald-400/20 bg-[#07150F]/80 p-4 backdrop-blur-xl">
            {!reduceMotion && (
              <motion.div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/80 to-transparent"
                animate={{ y: [0, 220, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
              />
            )}
            <div className="flex items-center gap-2">
              <Workflow className="h-4 w-4 text-emerald-300" />
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-emerald-300">At A Glance</p>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-emerald-400/15 bg-emerald-400/10 p-3">
                <p className="font-mono text-[9px] uppercase tracking-widest text-emerald-300">Projects</p>
                <p className="mt-2 text-2xl font-black text-white">{projectCount}</p>
                <p className="mt-1 text-[10px] text-[#94A3B8]">in this portfolio</p>
              </div>
              <div className="rounded-xl border border-cyan-400/15 bg-cyan-400/10 p-3">
                <p className="font-mono text-[9px] uppercase tracking-widest text-cyan-300">Experience</p>
                <p className="mt-2 text-2xl font-black text-white">5+</p>
                <p className="mt-1 text-[10px] text-[#94A3B8]">years building</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {STACK.map((item) => (
                <span key={item} className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[9px] text-[#CBD5E1]">
                  {item}
                </span>
              ))}
            </div>
          </section>
        </div>

        <section className="flex items-center justify-between gap-3 rounded-2xl border border-cyan-400/20 bg-[#07111F]/85 px-4 py-3 backdrop-blur-xl">
          <div className="flex items-center gap-2">
            <Command className="h-4 w-4 text-cyan-300" />
            <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-cyan-300">Quick search anywhere</span>
          </div>
          <span className="rounded-md border border-cyan-400/20 bg-cyan-400/10 px-2 py-1 font-mono text-[9px] text-cyan-100">
            Ctrl K
          </span>
        </section>
      </motion.div>
    </div>
  );
}
