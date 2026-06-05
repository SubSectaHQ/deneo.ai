import { motion } from 'framer-motion';

export default function ChookshedRichMockup() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full h-full bg-gradient-to-br from-[#1A0F0A] to-[#050A14] flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="border-b border-amber-500/20 px-4 py-3 bg-[#070B18]/50 backdrop-blur-sm flex items-center justify-between">
        <span className="text-xs text-amber-400 font-mono">STUDIO GALLERY</span>
        <span className="text-[10px] text-[#94A3B8]">Session Tools</span>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden p-3">
        {/* Gallery grid preview */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="aspect-square rounded-lg border border-amber-500/20 bg-gradient-to-br from-amber-500/10 to-transparent overflow-hidden group cursor-pointer hover:border-amber-500/40 transition-all"
            >
              <div className="w-full h-full flex items-center justify-center text-[10px] text-amber-400/50 group-hover:text-amber-400/80 font-mono">
                Session {i + 1}
              </div>
            </div>
          ))}
        </div>

        {/* Active booking */}
        <div className="border border-amber-500/30 rounded-lg p-3 bg-amber-500/5 mb-3">
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="text-[9px] font-mono text-amber-400 tracking-wider">BOOKING</p>
              <p className="text-sm font-black text-white mt-1">Session Workspace</p>
            </div>
            <span className="text-[8px] bg-amber-500/30 text-amber-300 px-2 py-1 rounded font-mono">Draft</span>
          </div>
          <p className="text-[8px] text-[#94A3B8]">Booking, proofing, and delivery flow</p>
        </div>

        {/* Deliverables */}
        <div className="space-y-2">
          <p className="text-[8px] font-mono text-[#475569] tracking-wider">READY</p>
          {['Proof gallery', 'Access token', 'Gallery link'].map((item, i) => (
            <div key={i} className="flex items-center justify-between px-2 py-1.5 rounded bg-[#070B18]/50 border border-amber-500/15 text-[8px] text-amber-300 font-mono hover:border-amber-500/30 transition-colors cursor-pointer">
              <span>{item}</span>
              <span className="text-amber-500/60">→</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
