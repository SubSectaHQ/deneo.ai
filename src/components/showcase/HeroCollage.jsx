import { motion } from 'framer-motion';

const floatingPanel = {
  hidden: { opacity: 0, y: 40 },
  show: (custom) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: custom * 0.15 },
  }),
};

export default function HeroCollage() {
  return (
    <div className="relative h-[600px] w-full">
      {/* Glow backdrop */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-500/10 rounded-3xl blur-2xl" />

      {/* Panel 1: Ticketing Dashboard (top-right) */}
      <motion.div
        custom={0}
        variants={floatingPanel}
        initial="hidden"
        animate="show"
        className="absolute top-0 right-0 w-96 glass-elevated rounded-2xl p-6 shadow-2xl border border-[rgba(0,212,255,0.2)] hover:border-[rgba(0,212,255,0.4)] transition-colors"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono text-cyan-400/80 tracking-widest uppercase">Ticketing</span>
            <span className="text-[9px] font-mono text-emerald-400">live</span>
          </div>
          <div className="h-8 bg-gradient-to-r from-blue-500/30 to-cyan-500/20 rounded-lg flex items-center px-3">
            <span className="text-sm font-semibold text-white">Event Dashboard</span>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-[rgba(59,130,246,0.1)] border border-[rgba(59,130,246,0.2)]">
              <div className="w-3 h-3 rounded bg-cyan-400" />
              <span className="text-xs text-[#94A3B8]">4,200 tickets sold</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2 rounded bg-[rgba(0,212,255,0.08)] border border-[rgba(0,212,255,0.15)]">
                <div className="text-[8px] text-[#475569] mb-1">VIP</div>
                <div className="text-sm font-bold text-cyan-300">240</div>
              </div>
              <div className="p-2 rounded bg-[rgba(59,130,246,0.08)] border border-[rgba(59,130,246,0.15)]">
                <div className="text-[8px] text-[#475569] mb-1">General</div>
                <div className="text-sm font-bold text-blue-300">3,960</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Panel 2: Mobile Scanner (left-middle) */}
      <motion.div
        custom={1}
        variants={floatingPanel}
        initial="hidden"
        animate="show"
        className="absolute top-32 left-0 w-56 glass-elevated rounded-3xl p-4 shadow-2xl border border-[rgba(59,130,246,0.2)] hover:border-[rgba(59,130,246,0.4)] transition-colors"
      >
        <div className="bg-gradient-to-b from-[rgba(59,130,246,0.15)] to-[rgba(0,212,255,0.1)] rounded-2xl aspect-square flex flex-col items-center justify-center mb-4 border border-[rgba(0,212,255,0.2)]">
          <div className="text-[9px] font-mono text-[#334155] tracking-widest uppercase mb-3">Scanner</div>
          <div className="w-24 h-24 border-2 border-cyan-400 rounded-lg flex items-center justify-center bg-[rgba(0,212,255,0.05)]">
            <svg className="w-12 h-12 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </div>
        </div>
        <div className="space-y-2">
          <div className="h-6 bg-[rgba(0,212,255,0.1)] rounded flex items-center px-2 border border-[rgba(0,212,255,0.15)]">
            <span className="text-[8px] text-cyan-400 font-mono">Check-in active</span>
          </div>
          <div className="text-[11px] text-[#94A3B8]">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Guest verified</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Panel 3: Workflow Pipeline (bottom-right) */}
      <motion.div
        custom={2}
        variants={floatingPanel}
        initial="hidden"
        animate="show"
        className="absolute bottom-0 right-32 w-80 glass rounded-2xl p-5 shadow-xl border border-[rgba(59,130,246,0.15)] hover:border-[rgba(59,130,246,0.3)] transition-colors"
      >
        <div className="text-[9px] font-mono text-[#334155] tracking-widest uppercase mb-4">Automation</div>
        <div className="space-y-3">
          {[
            { label: 'Trigger', color: 'from-blue-500 to-blue-600' },
            { label: 'Process', color: 'from-cyan-500 to-blue-500' },
            { label: 'Complete', color: 'from-emerald-500 to-cyan-500' },
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${step.color}`} />
              <span className="text-xs text-[#94A3B8]">{step.label}</span>
              {i < 2 && <div className="flex-1 h-px bg-[rgba(59,130,246,0.2)]" />}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Panel 4: Status (bottom-left) */}
      <motion.div
        custom={3}
        variants={floatingPanel}
        initial="hidden"
        animate="show"
        className="absolute bottom-12 left-0 w-72 glass-elevated rounded-xl p-5 shadow-lg border border-[rgba(0,212,255,0.15)]"
      >
        <div className="flex items-center justify-between mb-5">
          <span className="text-[9px] font-mono text-[#334155] tracking-widest uppercase">Systems</span>
          <span className="text-[9px] font-mono text-emerald-400">4 live</span>
        </div>
        <div className="space-y-3">
          {[
            { name: 'Events', status: 'live' },
            { name: 'Automation', status: 'live' },
            { name: 'Community', status: 'live' },
            { name: 'Studio', status: 'active' },
          ].map((sys, i) => (
            <div key={i} className="flex items-center justify-between p-2 rounded bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)]">
              <span className="text-xs text-[#94A3B8]">{sys.name}</span>
              <span className={`text-[8px] font-mono px-2 py-1 rounded-full ${
                sys.status === 'live'
                  ? 'bg-emerald-400/15 text-emerald-300'
                  : 'bg-amber-400/15 text-amber-300'
              }`}>
                {sys.status}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}