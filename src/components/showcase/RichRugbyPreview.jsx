export default function RichRugbyPreview() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#070B18] to-[#0D1526] rounded-2xl p-8 border border-[rgba(239,68,68,0.15)]">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <div className="text-[9px] font-mono text-red-400 tracking-widest uppercase mb-2">Event Platform</div>
          <div className="text-lg font-bold text-white">2026 International</div>
        </div>

        {/* Event banner */}
        <div className="rounded-lg bg-gradient-to-r from-red-500/20 to-orange-500/10 border border-red-500/20 p-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-sm font-bold text-white mb-1">Championship Week</div>
              <div className="text-[10px] text-[#475569]">June 15-22, 2026</div>
            </div>
            <span className="text-[9px] font-mono px-2 py-1 rounded bg-red-500/20 text-red-300">LIVE</span>
          </div>
          <div className="space-y-2">
            {[
              { team: 'Team A', vs: 'Team B', time: '19:00' },
              { team: 'Team C', vs: 'Team D', time: '15:00' },
            ].map((match, i) => (
              <div key={i} className="flex items-center justify-between text-[10px] p-2 rounded bg-[rgba(255,255,255,0.02)]">
                <span className="text-[#94A3B8] font-semibold">{match.team} vs {match.vs}</span>
                <span className="text-red-300 font-mono text-[9px]">{match.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Attendee info */}
        <div>
          <div className="text-[9px] font-mono text-[#334155] tracking-widest uppercase mb-3">Attendance</div>
          <div className="space-y-2">
            {[
              { category: 'Registered', count: '8,400' },
              { category: 'Arriving', count: '2,100' },
              { category: 'Capacity', count: '12K' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-2 rounded bg-orange-500/10 border border-orange-500/15 text-xs">
                <span className="text-[#94A3B8]">{item.category}</span>
                <span className="text-orange-300 font-bold">{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Schedule */}
        <div className="text-[9px] font-mono text-[#334155] tracking-widest uppercase mb-2">
          Next match
        </div>
        <div className="p-3 rounded-lg bg-gradient-to-r from-red-500/15 to-orange-500/10 border border-red-500/20">
          <div className="text-sm font-bold text-white mb-1">Final Round</div>
          <div className="text-[10px] text-[#94A3B8]">June 22, 20:00 · Stadium</div>
        </div>
      </div>
    </div>
  );
}