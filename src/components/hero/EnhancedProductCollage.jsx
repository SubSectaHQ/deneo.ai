import { motion } from 'framer-motion';

export default function EnhancedProductCollage() {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.1 * i, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
    }),
  };

  return (
    <div className="relative w-full h-full">
      {/* Background aurora glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-cyan-500/15 rounded-3xl blur-3xl pointer-events-none" />

      {/* Container with layered panels */}
      <div className="relative h-full flex flex-col gap-4 p-4">
        
        {/* TOP: Large featured dashboard panel */}
        <motion.div
          custom={0}
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          className="flex-1 bg-gradient-to-br from-[#0D1B2A]/85 via-[#0A0F24]/70 to-[#050A14]/85 border-2 border-cyan-500/30 rounded-3xl p-5 backdrop-blur-xl shadow-2xl overflow-hidden group hover:border-cyan-500/50 transition-all duration-300 relative"
        >
          {/* Inner glow on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none bg-gradient-to-tr from-cyan-500/10 to-transparent" />

          <div className="relative z-10 space-y-3">
            {/* Status bar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-lg shadow-emerald-500/50" />
                <span className="text-cyan-400 text-xs font-black tracking-widest">OPERATIONS</span>
              </div>
              <div className="flex gap-1">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="w-1 h-1 rounded-full bg-cyan-500/50" style={{ animation: `pulse ${1.5 + i * 0.2}s infinite` }} />
                ))}
              </div>
            </div>

            {/* Dashboard content grid */}
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: 'Events Live', value: '4', accent: 'emerald' },
                { label: 'Attendees', value: '12.4K', accent: 'cyan' },
                { label: 'Revenue', value: '$247K', accent: 'blue' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                  className={`px-3 py-2 rounded-lg border-2 backdrop-blur-sm ${
                    item.accent === 'emerald'
                      ? 'border-emerald-500/40 bg-emerald-500/12'
                      : item.accent === 'cyan'
                      ? 'border-cyan-500/40 bg-cyan-500/12'
                      : 'border-blue-500/40 bg-blue-500/12'
                  }`}
                >
                  <p className={`text-[9px] font-mono tracking-wider ${
                    item.accent === 'emerald'
                      ? 'text-emerald-400'
                      : item.accent === 'cyan'
                      ? 'text-cyan-400'
                      : 'text-blue-400'
                  }`}>
                    {item.label}
                  </p>
                  <p className={`text-sm font-black mt-1 ${
                    item.accent === 'emerald'
                      ? 'text-emerald-300'
                      : item.accent === 'cyan'
                      ? 'text-cyan-300'
                      : 'text-blue-300'
                  }`}>
                    {item.value}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* MIDDLE ROW: Two capability panels */}
        <div className="flex gap-4 flex-1 min-h-0">
          {/* Left: Scanner/mobile interface */}
          <motion.div
            custom={1}
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="flex-1 bg-gradient-to-br from-[#0A1F2E]/85 via-[#0A1520]/70 to-[#050A14]/85 border-2 border-emerald-500/25 rounded-3xl p-4 backdrop-blur-xl shadow-xl hover:border-emerald-500/45 transition-all duration-300 group relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-tr from-emerald-500/8 to-transparent rounded-3xl pointer-events-none" />
            
            <div className="relative z-10 space-y-3">
              <span className="inline-block text-emerald-400 text-xs font-black tracking-widest px-2 py-1 bg-emerald-500/10 rounded border border-emerald-500/30">SCANNER</span>
              
              <div className="aspect-square bg-gradient-to-br from-emerald-500/15 to-teal-500/5 rounded-2xl border-2 border-emerald-500/30 flex items-center justify-center relative overflow-hidden group/scan">
                <div className="text-5xl text-emerald-500/40 group-hover/scan:text-emerald-500/60 transition-colors">◆</div>
                <div className="absolute inset-0 opacity-0 group-hover/scan:opacity-100 transition-opacity duration-300 bg-gradient-radial from-emerald-500/20 to-transparent pointer-events-none" />
              </div>
              
              <div className="space-y-1.5">
                {['✓ Check-in', '✓ Scan', '✓ Access'].map((action, i) => (
                  <div key={i} className="text-[8px] text-emerald-300 font-mono px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/20">
                    {action}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Automation workflow */}
          <motion.div
            custom={2}
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="flex-1 bg-gradient-to-br from-[#1A0D2E]/85 via-[#0F0820]/70 to-[#050A14]/85 border-2 border-violet-500/25 rounded-3xl p-4 backdrop-blur-xl shadow-xl hover:border-violet-500/45 transition-all duration-300 group relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-tr from-violet-500/8 to-transparent rounded-3xl pointer-events-none" />
            
            <div className="relative z-10 space-y-3">
              <span className="inline-block text-violet-400 text-xs font-black tracking-widest px-2 py-1 bg-violet-500/10 rounded border border-violet-500/30">AUTOMATION</span>
              
              <div className="space-y-2">
                {[
                  { step: 'Trigger', status: 'active' },
                  { step: 'Process', status: 'pending' },
                  { step: 'Complete', status: 'idle' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full transition-all ${
                      item.status === 'active'
                        ? 'bg-violet-500 shadow-lg shadow-violet-500/50'
                        : item.status === 'pending'
                        ? 'bg-violet-500/50'
                        : 'bg-violet-500/20'
                    }`} />
                    <div className={`h-0.5 flex-1 rounded-full ${
                      item.status === 'active'
                        ? 'bg-gradient-to-r from-violet-500 to-indigo-500'
                        : 'bg-violet-500/20'
                    }`} />
                    <span className={`text-[8px] font-mono tracking-wider ${
                      item.status === 'active'
                        ? 'text-violet-400'
                        : 'text-[#475569]'
                    }`}>
                      {item.step}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM: Status indicator bar */}
        <motion.div
          custom={3}
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          className="h-14 bg-gradient-to-r from-cyan-500/15 via-blue-500/15 to-indigo-500/15 border-2 border-cyan-500/25 rounded-3xl flex items-center px-5 gap-4 backdrop-blur-sm hover:border-cyan-500/40 transition-all duration-300 group"
        >
          <div className="flex gap-1.5">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-cyan-400/80"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, delay: i * 0.15, repeat: Infinity }}
              />
            ))}
          </div>
          <span className="text-[9px] text-cyan-400/90 tracking-widest font-mono font-black group-hover:text-cyan-300 transition-colors">REAL-TIME SYNC ACTIVE</span>
        </motion.div>
      </div>
    </div>
  );
}