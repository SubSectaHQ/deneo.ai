export default function RichCaniscanPreview() {
  return (
    <div className="w-full h-full bg-gradient-to-b from-[#070B18] to-[#0D1526] rounded-2xl p-6 border border-[rgba(0,212,255,0.15)]">
      <div className="space-y-6">
        {/* Mobile frame header */}
        <div className="text-center">
          <div className="text-[9px] font-mono text-cyan-400 tracking-widest uppercase mb-3">Mobile Scanner</div>
          <div className="text-sm font-bold text-white mb-4">Check-In Hub</div>
        </div>

        {/* Scanner viewport */}
        <div className="aspect-square bg-gradient-to-b from-cyan-500/20 to-blue-500/10 rounded-xl border-2 border-cyan-500/40 flex flex-col items-center justify-center space-y-4">
          <div className="w-16 h-16 border-2 border-cyan-400 rounded-lg flex items-center justify-center bg-cyan-500/10">
            <svg className="w-10 h-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <span className="text-xs text-cyan-300 font-mono">Scanner ready</span>
        </div>

        {/* Status */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-emerald-300">Ticket verified</span>
            <span className="text-[8px] text-[#475569] ml-auto">Ready</span>
          </div>

          <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
            <div className="text-[8px] text-[#475569] mb-2">Latest check-ins</div>
            <div className="space-y-2">
              {[
                { name: 'Ticket scan', time: 'Synced' },
                { name: 'Entry check', time: 'Ready' },
                { name: 'Device status', time: 'Online' },
              ].map((guest, i) => (
                <div key={i} className="flex items-center justify-between text-[10px]">
                  <span className="text-[#94A3B8]">{guest.name}</span>
                  <span className="text-cyan-400 font-mono">{guest.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-2 text-[10px]">
          <div className="p-2 rounded bg-cyan-500/10 border border-cyan-500/15 text-center">
            <div className="text-[8px] text-[#475569] mb-1">Mode</div>
            <div className="font-bold text-cyan-300">Event</div>
          </div>
          <div className="p-2 rounded bg-blue-500/10 border border-blue-500/15 text-center">
            <div className="text-[8px] text-[#475569] mb-1">Sync</div>
            <div className="font-bold text-blue-300">Ready</div>
          </div>
        </div>
      </div>
    </div>
  );
}
