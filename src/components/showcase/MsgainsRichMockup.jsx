import { motion } from 'framer-motion';

export default function MsgainsRichMockup() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full h-full bg-gradient-to-br from-[#0A0F28] to-[#050A14] flex flex-col overflow-hidden"
    >
      {/* Top bar */}
      <div className="border-b border-blue-500/20 px-4 py-3 bg-[#070B18]/50 backdrop-blur-sm flex items-center justify-between">
        <span className="text-xs text-blue-400 font-mono">COACH DASHBOARD</span>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-[10px] text-[#94A3B8]">Profile</span>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left sidebar - programs */}
        <div className="w-40 border-r border-blue-500/15 bg-[#050A14]/40 p-3 space-y-2 overflow-hidden">
          <p className="text-[8px] font-mono text-[#475569] tracking-wider mb-3">PROGRAMS</p>
          {['Strength Plan', 'Conditioning', 'Nutrition'].map((prog, i) => (
            <div
              key={i}
              className={`px-3 py-2 rounded text-[9px] font-mono tracking-wider cursor-pointer transition-colors ${
                i === 0
                  ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                  : 'text-[#475569] hover:text-[#94A3B8]'
              }`}
            >
              {prog}
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="flex-1 p-4 space-y-4 overflow-hidden">
          {/* Client card */}
          <div className="border border-blue-500/30 rounded-lg p-3 bg-blue-500/5">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="text-sm font-black text-white">Program Workspace</p>
                <p className="text-[8px] text-[#94A3B8] font-mono">Plan review</p>
              </div>
              <span className="text-[9px] bg-blue-500/30 text-blue-300 px-2 py-1 rounded font-mono">Ready</span>
            </div>
            <div className="h-1.5 bg-[#0D1526] rounded-full overflow-hidden">
              <div className="h-full w-[72%] bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
            </div>
          </div>

          {/* Program areas */}
           <div className="grid grid-cols-2 gap-2">
             {[
               { label: 'Coaching', area: 'Active' },
               { label: 'Check-ins', area: 'Live' },
               { label: 'Progress', area: 'Tracking' },
               { label: 'Products', area: 'Available' },
             ].map((area, i) => (
              <div key={i} className="border border-blue-500/25 rounded px-2 py-2 bg-[#070B18]/50">
                <p className="text-[7px] font-mono text-[#475569] tracking-wider">{area.label}</p>
                <p className="text-[11px] font-black text-blue-300 mt-1">{area.area}</p>
              </div>
              ))}
              </div>

          {/* Upcoming */}
          <div className="text-[8px] space-y-1">
            <p className="font-mono text-[#475569] tracking-wider mb-2">NEXT SESSION</p>
            <div className="border border-blue-500/20 rounded px-2 py-2 bg-[#0D1526]/50">
              <p className="text-blue-300 font-mono">Training block review</p>
              <p className="text-[#94A3B8] mt-1">Coach workflow</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
