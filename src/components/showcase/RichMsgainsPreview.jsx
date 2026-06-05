export default function RichMsgainsPreview() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#070B18] to-[#0D1526] rounded-2xl p-8 border border-[rgba(59,130,246,0.1)]">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <div className="text-[9px] font-mono text-blue-400 tracking-widest uppercase mb-2">Client Portal</div>
          <div className="text-lg font-bold text-white">Coach Dashboard</div>
        </div>

        {/* Client stats */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Clients', value: 'Managed', color: 'cyan' },
            { label: 'Status', value: 'Active', color: 'emerald' },
          ].map((stat, i) => (
            <div key={i} className={`p-3 rounded-lg border ${
              stat.color === 'cyan' ? 'bg-cyan-500/10 border-cyan-500/20' :
              'bg-emerald-500/10 border-emerald-500/20'
            }`}>
              <div className="text-[8px] text-[#475569] mb-1">{stat.label}</div>
              <div className={`text-lg font-black ${stat.color === 'cyan' ? 'text-cyan-300' : 'text-emerald-300'}`}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Progress cards */}
        <div>
          <div className="text-[9px] font-mono text-[#334155] tracking-widest uppercase mb-3">Progress</div>
          <div className="space-y-3">
            {[
              { name: 'Program setup', progress: 'Review', width: '82%', color: 'emerald' },
              { name: 'Check-in flow', progress: 'Ready', width: '68%', color: 'cyan' },
              { name: 'Progress view', progress: 'Draft', width: '54%', color: 'blue' },
            ].map((client, i) => (
              <div key={i} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#94A3B8]">{client.name}</span>
                  <span className={`font-bold ${
                    client.color === 'emerald' ? 'text-emerald-300' :
                    client.color === 'cyan' ? 'text-cyan-300' :
                    'text-blue-300'
                  }`}>
                    {client.progress}
                  </span>
                </div>
                <div className={`h-2 rounded-full bg-${client.color}-500/20`}>
                  <div className={`h-full rounded-full bg-${client.color}-500`} style={{ width: client.width }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next sessions */}
        <div>
          <div className="text-[9px] font-mono text-[#334155] tracking-widest uppercase mb-2">Sessions</div>
          <div className="space-y-2 text-[10px]">
            {[
              { time: 'Next step', client: 'Program review' },
              { time: 'Queued', client: 'Client check-in' },
            ].map((s, i) => (
              <div key={i} className="flex items-center justify-between p-2 rounded bg-blue-500/10 border border-blue-500/15">
                <span className="text-[#94A3B8]">{s.client}</span>
                <span className="text-cyan-400 font-mono text-[9px]">{s.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
