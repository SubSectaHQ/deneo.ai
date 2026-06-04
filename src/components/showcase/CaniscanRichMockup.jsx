import { motion } from 'framer-motion';

export default function CaniscanRichMockup() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full h-full bg-gradient-to-br from-[#0A1B2E] to-[#050A14] flex flex-col items-center justify-center p-4"
    >
      {/* Mobile frame */}
      <div className="w-40 h-72 rounded-3xl border-8 border-[#1A2540] bg-gradient-to-b from-[#0D1526] to-[#050A14] shadow-2xl shadow-cyan-500/20 overflow-hidden flex flex-col">
        
        {/* Notch */}
        <div className="h-6 bg-black rounded-b-2xl mx-auto w-24 flex-shrink-0" />

        {/* Screen content */}
        <div className="flex-1 flex flex-col bg-gradient-to-b from-[#070B18] to-[#050A14] p-3">
          
          {/* Header */}
          <div className="text-center mb-2 pb-2 border-b border-cyan-500/20">
            <p className="text-[7px] font-mono text-cyan-400 tracking-wider">SCANNER</p>
            <p className="text-[9px] text-cyan-300 font-black mt-1">Check-In</p>
          </div>

          {/* Scan zone */}
          <div className="flex-1 flex items-center justify-center relative my-2">
            <div className="w-20 h-20 border-2 border-cyan-500/40 rounded flex items-center justify-center bg-cyan-500/5">
              <div className="text-2xl">◆</div>
            </div>
            <div className="absolute inset-0 border-2 border-cyan-500/20 rounded" />
          </div>

          {/* Status */}
          <div className="bg-cyan-500/10 border border-cyan-500/30 rounded px-2 py-1.5 text-center mb-2">
            <p className="text-[7px] font-mono text-cyan-400">READY</p>
            <p className="text-[8px] text-cyan-300 font-black">Point to QR</p>
          </div>

          {/* Recent checks */}
          <div className="space-y-1 text-[7px]">
            {['✓ Guest 47', '✓ Guest 46', '✓ Guest 45'].map((item, i) => (
              <div key={i} className="flex items-center gap-1 text-cyan-400 px-1">
                <span className="w-1 h-1 rounded-full bg-emerald-500" />
                <span className="font-mono">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="h-6 bg-black flex items-center justify-center border-t border-cyan-500/10" />
      </div>
    </motion.div>
  );
}