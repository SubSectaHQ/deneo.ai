import { motion } from 'framer-motion';

export default function RugbyRichMockup() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full h-full bg-gradient-to-br from-[#1A0A0A] to-[#050A14] flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="border-b border-rose-500/20 px-4 py-3 bg-[#070B18]/50 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <span className="text-xs text-rose-400 font-mono">RUGBY LEAGUE</span>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            <span className="text-[10px] text-[#94A3B8]">Event</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden p-3 space-y-3">
        {/* Event info */}
        <div className="border border-rose-500/30 rounded-lg p-2 bg-rose-500/5">
          <p className="text-[9px] font-mono text-rose-400 tracking-wider">EVENT</p>
          <p className="text-sm font-black text-white mt-1">Fan Experience Hub</p>
          <p className="text-[8px] text-[#94A3B8] mt-1">Registration and itinerary tools</p>
        </div>

        {/* Match schedule */}
        <div className="space-y-1.5">
          <p className="text-[8px] font-mono text-[#475569] tracking-wider">UPCOMING</p>
          {[
            { teams: 'Event registration', time: 'Open' },
            { teams: 'Itinerary update', time: 'Draft' },
          ].map((match, i) => (
            <div key={i} className="px-2 py-1.5 rounded border border-rose-500/20 bg-[#070B18]/50 hover:border-rose-500/40 transition-colors cursor-pointer">
              <div className="flex justify-between items-center">
                <p className="text-[8px] text-rose-300 font-mono">{match.teams}</p>
                <p className="text-[7px] text-[#94A3B8]">{match.time}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Event Status */}
        <div className="grid grid-cols-2 gap-2 text-[8px]">
          <div className="border border-rose-500/20 rounded px-2 py-2 bg-[#0D1526]/50">
            <p className="text-[#475569] font-mono">Registration</p>
            <p className="font-black text-rose-300 mt-1">Open</p>
          </div>
          <div className="border border-rose-500/20 rounded px-2 py-2 bg-[#0D1526]/50">
            <p className="text-[#475569] font-mono">Check-in</p>
            <p className="font-black text-rose-300 mt-1">Active</p>
          </div>
        </div>

        {/* Feed */}
        <div className="space-y-1 text-[7px]">
          {['Registration flow ready', 'Group update drafted', 'Schedule item reviewed'].map((event, i) => (
            <div key={i} className="px-2 py-1 rounded bg-[#0D1526]/50 text-[#94A3B8] font-mono border border-rose-500/10">
              {event}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
