export default function RichCanitickPreview() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#070B18] to-[#0D1526] rounded-2xl p-8 border border-[rgba(59,130,246,0.1)]">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[9px] font-mono text-blue-400 tracking-widest uppercase mb-2">Event Dashboard</div>
            <div className="text-lg font-bold text-white">Event Operations</div>
          </div>
          <div className="text-[8px] font-mono text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full">
            Preview
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Tickets', value: 'Setup', color: 'cyan' },
            { label: 'Check-in', value: 'Ready', color: 'blue' },
            { label: 'Access', value: 'Rules', color: 'emerald' },
          ].map((stat, i) => (
            <div key={i} className={`p-3 rounded-lg border ${
              stat.color === 'cyan' ? 'bg-cyan-500/10 border-cyan-500/20' :
              stat.color === 'blue' ? 'bg-blue-500/10 border-blue-500/20' :
              'bg-emerald-500/10 border-emerald-500/20'
            }`}>
              <div className="text-[8px] text-[#475569] mb-1">{stat.label}</div>
              <div className={`text-lg font-black ${
                stat.color === 'cyan' ? 'text-cyan-300' :
                stat.color === 'blue' ? 'text-blue-300' :
                'text-emerald-300'
              }`}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Ticket tiers */}
        <div>
          <div className="text-[9px] font-mono text-[#334155] tracking-widest uppercase mb-3">Ticket Tiers</div>
          <div className="space-y-2">
            {[
              { tier: 'Ticket setup', width: '78%', status: 'Draft', color: 'purple' },
              { tier: 'Entry flow', width: '68%', status: 'Ready', color: 'cyan' },
              { tier: 'Access rules', width: '58%', status: 'Review', color: 'blue' },
            ].map((t, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-xs text-[#94A3B8] w-16">{t.tier}</span>
                <div className={`flex-1 h-2 rounded-full bg-${t.color === 'purple' ? 'purple' : t.color === 'cyan' ? 'cyan' : 'blue'}-500/30`}>
                  <div className={`h-full rounded-full bg-gradient-to-r ${
                    t.color === 'purple' ? 'from-purple-500 to-pink-500' :
                    t.color === 'cyan' ? 'from-cyan-500 to-blue-500' :
                    'from-blue-500 to-cyan-500'
                  }`} style={{ width: t.width }} />
                </div>
                <span className="text-xs font-semibold text-white w-12 text-right">{t.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent activity */}
        <div>
          <div className="text-[9px] font-mono text-[#334155] tracking-widest uppercase mb-2">Activity</div>
          <div className="space-y-2 text-[11px]">
            {[
              'Ticketing view mapped',
              'Scanner flow prepared',
              'Access rules reviewed',
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-[#475569]">
                <span className="text-cyan-400">→</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
