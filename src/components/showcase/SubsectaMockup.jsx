import ProjectMockup from './ProjectMockup';

export default function SubsectaMockup() {
  return (
    <ProjectMockup className="aspect-video">
      <div className="w-full h-full bg-gradient-to-br from-[#2a1f3a] to-[#1a0f28] p-6 flex flex-col">
        {/* Header nav */}
        <div className="flex gap-4 mb-8 pb-4 border-b border-[rgba(139,92,246,0.1)]">
          {['Feed', 'Artists', 'Venues', 'Decks'].map((label, i) => (
            <div key={i} className={`h-2 w-16 rounded ${i === 0 ? 'bg-[rgba(139,92,246,0.4)]' : 'bg-[rgba(139,92,246,0.1)]'}`} />
          ))}
        </div>

        {/* Feed cards */}
        <div className="space-y-4 flex-1">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="p-4 bg-[rgba(139,92,246,0.08)] rounded-lg border border-[rgba(139,92,246,0.15)]">
              <div className="flex gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-[rgba(139,92,246,0.25)]" />
                <div className="flex-1">
                  <div className="h-2 w-20 bg-[rgba(255,255,255,0.3)] rounded mb-1" />
                  <div className="h-1.5 w-12 bg-[rgba(255,255,255,0.1)] rounded" />
                </div>
              </div>
              <div className="h-20 bg-gradient-to-br from-[rgba(139,92,246,0.15)] to-[rgba(139,92,246,0.05)] rounded-lg mb-3" />
              <div className="flex gap-2">
                <div className="h-1.5 w-8 bg-[rgba(255,255,255,0.15)] rounded" />
                <div className="h-1.5 w-8 bg-[rgba(255,255,255,0.15)] rounded" />
                <div className="h-1.5 w-8 bg-[rgba(255,255,255,0.15)] rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </ProjectMockup>
  );
}