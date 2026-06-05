export default function RichChookshedPreview() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#070B18] to-[#0D1526] rounded-2xl p-8 border border-[rgba(139,92,246,0.15)]">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <div className="text-[9px] font-mono text-indigo-400 tracking-widest uppercase mb-2">Studio Portal</div>
          <div className="text-lg font-bold text-white">Session Gallery</div>
        </div>

        {/* Image grid preview */}
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="aspect-square rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/10 border border-indigo-500/20 flex items-center justify-center">
              <svg className="w-6 h-6 text-indigo-400/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          ))}
        </div>

        {/* Booking & status */}
        <div>
          <div className="text-[9px] font-mono text-[#334155] tracking-widest uppercase mb-3">Bookings</div>
          <div className="space-y-2">
            {[
              { client: 'Client workspace', session: 'Session planning', date: 'Draft' },
              { client: 'Gallery review', session: 'Proofing flow', date: 'Review' },
            ].map((booking, i) => (
              <div key={i} className="p-3 rounded-lg bg-indigo-500/10 border border-indigo-500/15">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-white">{booking.client}</div>
                    <div className="text-[9px] text-[#475569]">{booking.session}</div>
                  </div>
                  <span className="text-[9px] font-mono text-indigo-400">{booking.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Proofing status */}
        <div>
          <div className="text-[9px] font-mono text-[#334155] tracking-widest uppercase mb-3">Unlock Tokens</div>
          <div className="space-y-2">
            {[
              { status: 'Ready for share', count: 'Client link' },
              { status: 'In progress', count: 'Proofing' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-2 rounded bg-purple-500/10 border border-purple-500/15 text-xs">
                <span className="text-[#94A3B8]">{item.status}</span>
                <span className="text-purple-300 font-semibold">{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-2 text-[10px]">
          <div className="p-2 rounded bg-indigo-500/10 border border-indigo-500/15 text-center">
            <div className="text-[8px] text-[#475569] mb-1">Clients</div>
            <div className="font-bold text-indigo-300">Managed</div>
          </div>
          <div className="p-2 rounded bg-purple-500/10 border border-purple-500/15 text-center">
            <div className="text-[8px] text-[#475569] mb-1">Sessions</div>
            <div className="font-bold text-purple-300">Planned</div>
          </div>
        </div>
      </div>
    </div>
  );
}
