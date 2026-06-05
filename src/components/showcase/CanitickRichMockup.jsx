import { motion } from 'framer-motion';

export default function CanitickRichMockup() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full h-full bg-gradient-to-br from-[#0A1628] to-[#050A14] flex flex-col overflow-hidden relative"
    >
      {/* Header bar */}
      <div className="border-b border-emerald-500/20 px-4 py-3 flex items-center justify-between bg-[#070B18]/50 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-mono text-emerald-400 tracking-wider">LIVE</span>
        </div>
        <span className="text-xs text-[#94A3B8] font-mono">Event Operations</span>
        <div className="w-6 h-6 rounded bg-emerald-500/20 flex items-center justify-center border border-emerald-500/40" />
      </div>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-48 border-r border-emerald-500/15 bg-[#050A14]/40 p-3 space-y-2 overflow-hidden">
          {['Dashboard', 'Tickets', 'Orders', 'Attendees', 'Settings'].map((item, i) => (
            <div
              key={i}
              className={`px-3 py-2 rounded text-xs font-mono tracking-wider cursor-pointer transition-colors ${
                i === 0
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'text-[#475569] hover:text-[#94A3B8]'
              }`}
            >
              {item}
            </div>
          ))}
        </div>

        {/* Main panel */}
        <div className="flex-1 p-4 space-y-4 overflow-hidden">
          {/* Title and key areas row */}
          <div className="space-y-2">
            <h3 className="text-sm font-black text-white">Canitick.it</h3>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { label: 'Tickets', status: 'Active', color: 'emerald' },
                { label: 'Check-in', status: 'Ready', color: 'cyan' },
                { label: 'Access', status: 'Live', color: 'blue' },
              ].map((area, i) => (
                <div
                  key={i}
                  className={`px-2 py-2 rounded border bg-opacity-5 text-[9px] ${
                    area.color === 'emerald'
                      ? 'border-emerald-500/30 bg-emerald-500'
                      : area.color === 'cyan'
                      ? 'border-cyan-500/30 bg-cyan-500'
                      : 'border-blue-500/30 bg-blue-500'
                  }`}
                >
                  <p className={`font-mono tracking-wider truncate ${
                    area.color === 'emerald'
                      ? 'text-emerald-300'
                      : area.color === 'cyan'
                      ? 'text-cyan-300'
                      : 'text-blue-300'
                  }`}>
                    {area.label}
                  </p>
                  <p className="font-black mt-1 text-white text-xs">{area.status}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Ticket tiers */}
          <div className="space-y-2">
            <p className="text-[9px] font-mono text-[#475569] tracking-wider uppercase">Ticket Tiers</p>
            {['Ticket setup', 'Entry flow', 'Access rules'].map((tier, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between items-center text-[9px]">
                  <span className="text-[#94A3B8]">{tier}</span>
                  <span className="text-emerald-400 font-mono">{['Draft', 'Ready', 'Review'][i]}</span>
                </div>
                <div className="h-1.5 bg-[#0D1526] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
                    style={{ width: `${(i + 1) * 28}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Activity */}
          <div className="space-y-2">
            <p className="text-[9px] font-mono text-[#475569] tracking-wider uppercase">Recent</p>
            {['Scanner flow prepared', 'Ticketing view mapped', 'Access rules reviewed'].map((activity, i) => (
              <div key={i} className="text-[8px] text-[#94A3B8] font-mono px-2 py-1 rounded bg-[#0D1526]/50 border border-emerald-500/10">
                {activity}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
