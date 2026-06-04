import { motion } from 'framer-motion';

export default function HeroProductCollage() {
  return (
    <div className="relative h-full">
      {/* Aurora glow backdrop */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-cyan-500/10 rounded-3xl blur-2xl" />

      {/* Layered glass panels with real product UI feel */}
      <div className="relative h-full flex flex-col gap-4 p-4">
        
        {/* Top admin/ticketing panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex-1 bg-gradient-to-br from-[#0D1B2A]/80 to-[#0A0F18]/80 border border-cyan-500/30 rounded-2xl p-4 backdrop-blur-xl shadow-2xl overflow-hidden group hover:border-cyan-500/50 transition-all duration-300"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-cyan-400 text-xs font-black tracking-widest">LIVE SYSTEM</span>
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="space-y-2">
              <div className="h-2 bg-cyan-500/20 rounded w-3/4" />
              <div className="h-2 bg-blue-500/15 rounded w-1/2" />
            </div>
            <div className="grid grid-cols-3 gap-2 mt-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="aspect-square bg-gradient-to-br from-blue-500/20 to-cyan-500/10 rounded border border-blue-500/20 flex items-center justify-center">
                  <span className="text-[10px] text-blue-400">+{i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Middle row: two smaller panels */}
        <div className="flex gap-4 flex-1">
          {/* Scanner/mobile UI */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex-1 bg-gradient-to-br from-[#0A1F2E]/80 to-[#050A14]/80 border border-emerald-500/25 rounded-2xl p-3 backdrop-blur-xl shadow-xl hover:border-emerald-500/40 transition-all duration-300"
          >
            <div className="space-y-2">
              <span className="text-emerald-400 text-[9px] font-black tracking-widest block">SCAN</span>
              <div className="aspect-square bg-gradient-to-br from-emerald-500/15 to-teal-500/10 rounded border border-emerald-500/20 flex items-center justify-center">
                <div className="text-2xl">◆</div>
              </div>
              <div className="h-1.5 bg-emerald-500/15 rounded" />
            </div>
          </motion.div>

          {/* Automation workflow */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="flex-1 bg-gradient-to-br from-[#1A0D2E]/80 to-[#0A0515]/80 border border-violet-500/25 rounded-2xl p-3 backdrop-blur-xl shadow-xl hover:border-violet-500/40 transition-all duration-300"
          >
            <div className="space-y-2">
              <span className="text-violet-400 text-[9px] font-black tracking-widest block">FLOW</span>
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-violet-500/60" />
                  <div className="h-1 flex-1 bg-violet-500/20 rounded" />
                </div>
                <div className="flex items-center gap-1.5 ml-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/50" />
                  <div className="h-1 flex-1 bg-indigo-500/15 rounded" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom accent bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="h-12 bg-gradient-to-r from-cyan-500/15 via-blue-500/15 to-indigo-500/15 border border-cyan-500/20 rounded-2xl flex items-center px-4 gap-3 backdrop-blur-sm"
        >
          <div className="flex gap-1.5">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="w-1 h-1 rounded-full bg-cyan-400/60" />
            ))}
          </div>
          <span className="text-[9px] text-cyan-400/80 tracking-widest font-mono">OPERATIONAL</span>
        </motion.div>
      </div>
    </div>
  );
}