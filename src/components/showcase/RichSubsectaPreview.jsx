export default function RichSubsectaPreview() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#070B18] to-[#0D1526] rounded-2xl p-8 border border-[rgba(168,85,247,0.15)]">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <div className="text-[9px] font-mono text-purple-400 tracking-widest uppercase mb-2">Community Platform</div>
          <div className="text-lg font-bold text-white">Artist Network</div>
        </div>

        {/* Featured artist card */}
        <div className="rounded-lg bg-gradient-to-r from-purple-500/15 to-pink-500/10 border border-purple-500/20 p-4">
          <div className="flex items-start justify-between mb-3">
            <div>
              <div className="text-sm font-bold text-white mb-1">Open Decks</div>
              <div className="text-[10px] text-[#475569]">Artist applications</div>
            </div>
            <span className="text-[9px] font-mono px-2 py-1 rounded bg-purple-500/20 text-purple-300">Open</span>
          </div>
          <div className="space-y-2">
            {[
              { name: 'Artist profile', skill: 'Genre tags' },
              { name: 'Mix submission', skill: 'Review' },
              { name: 'Promoter tools', skill: 'Workflow' },
            ].map((artist, i) => (
              <div key={i} className="flex items-center justify-between text-xs p-2 rounded bg-[rgba(255,255,255,0.02)]">
                <span className="text-[#94A3B8]">{artist.name}</span>
                <span className="text-purple-300 text-[9px]">{artist.skill}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Events */}
        <div>
          <div className="text-[9px] font-mono text-[#334155] tracking-widest uppercase mb-3">Upcoming</div>
          <div className="space-y-2">
            {[
              { venue: 'Venue profile', date: 'Draft', artists: 'Lineup tools' },
              { venue: 'Event listing', date: 'Review', artists: 'Artist slots' },
            ].map((event, i) => (
              <div key={i} className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/15">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-white">{event.venue}</span>
                  <span className="text-[9px] font-mono text-purple-300">{event.date}</span>
                </div>
                <span className="text-[10px] text-[#475569]">{event.artists}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Community stats */}
        <div className="grid grid-cols-3 gap-2 text-[10px]">
          <div className="p-2 rounded bg-cyan-500/10 border border-cyan-500/15 text-center">
            <div className="text-[8px] text-[#475569] mb-1">Members</div>
            <div className="font-bold text-cyan-300">Profiles</div>
          </div>
          <div className="p-2 rounded bg-purple-500/10 border border-purple-500/15 text-center">
            <div className="text-[8px] text-[#475569] mb-1">Events</div>
            <div className="font-bold text-purple-300">Listings</div>
          </div>
          <div className="p-2 rounded bg-pink-500/10 border border-pink-500/15 text-center">
            <div className="text-[8px] text-[#475569] mb-1">Artists</div>
            <div className="font-bold text-pink-300">Tools</div>
          </div>
        </div>
      </div>
    </div>
  );
}
