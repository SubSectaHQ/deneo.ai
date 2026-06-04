import { motion } from 'framer-motion';

export default function SubsectaRichMockup() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full h-full bg-gradient-to-br from-[#0F0A28] to-[#050A14] flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="border-b border-violet-500/20 px-4 py-3 bg-[#070B18]/50 backdrop-blur-sm">
        <span className="text-xs text-violet-400 font-mono">ARTIST NETWORK</span>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Feed sidebar */}
        <div className="w-44 border-r border-violet-500/15 bg-[#050A14]/40 p-3 space-y-2 overflow-hidden">
          <p className="text-[8px] font-mono text-[#475569] tracking-wider mb-3">SECTIONS</p>
          {['Upcoming Events', 'Open Decks', 'Artists', 'Messages'].map((section, i) => (
            <div
              key={i}
              className={`px-3 py-2 rounded text-[9px] font-mono tracking-wider cursor-pointer transition-colors ${
                i === 1
                  ? 'bg-violet-500/20 text-violet-300 border border-violet-500/40'
                  : 'text-[#475569] hover:text-[#94A3B8]'
              }`}
            >
              {section}
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="flex-1 p-4 space-y-4 overflow-hidden">
          {/* Featured card */}
          <div className="border border-violet-500/30 rounded-lg p-3 bg-violet-500/5">
            <div className="mb-2">
              <p className="text-[10px] font-mono text-violet-400 tracking-wider uppercase">Featured</p>
              <p className="text-sm font-black text-white mt-1">Open Decks Thu 11PM</p>
            </div>
            <p className="text-[8px] text-[#94A3B8]">Apply to perform at The Junction</p>
          </div>

          {/* Artist list */}
          <div className="space-y-2">
            <p className="text-[8px] font-mono text-[#475569] tracking-wider">ACTIVE ARTISTS</p>
            {['Luna_Sound', 'dj.kess', 'synth.wave'].map((artist, i) => (
              <div key={i} className="flex items-center justify-between px-2 py-2 rounded bg-[#070B18]/50 border border-violet-500/15 hover:border-violet-500/30 transition-colors cursor-pointer">
                <div>
                  <p className="text-[9px] font-mono text-violet-300">{artist}</p>
                  <p className="text-[7px] text-[#475569]">Electronic/Synth</p>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
              </div>
            ))}
          </div>

          {/* Platform Status */}
          <div className="grid grid-cols-2 gap-2 text-[8px]">
            <div className="border border-violet-500/20 rounded px-2 py-2 bg-[#0D1526]/50">
              <p className="text-[#475569] font-mono">Events</p>
              <p className="font-black text-violet-300 mt-1">Active</p>
            </div>
            <div className="border border-violet-500/20 rounded px-2 py-2 bg-[#0D1526]/50">
              <p className="text-[#475569] font-mono">Community</p>
              <p className="font-black text-violet-300 mt-1">Live</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}