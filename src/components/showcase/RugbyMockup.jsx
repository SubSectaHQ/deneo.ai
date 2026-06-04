import ProjectMockup from './ProjectMockup';

export default function RugbyMockup() {
  return (
    <ProjectMockup className="aspect-video">
      <div className="w-full h-full bg-gradient-to-br from-[#1f2a3a] to-[#0f1520] p-6 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="space-y-2">
            <div className="h-3 w-32 bg-[rgba(59,130,246,0.3)] rounded" />
            <div className="h-2 w-24 bg-[rgba(59,130,246,0.15)] rounded" />
          </div>
          <div className="flex gap-1">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="w-2 h-8 bg-[rgba(59,130,246,0.2)] rounded" />
            ))}
          </div>
        </div>

        {/* Event cards */}
        <div className="space-y-3 flex-1">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex gap-4 p-3 bg-[rgba(59,130,246,0.08)] rounded-lg border border-[rgba(59,130,246,0.15)]">
              <div className="w-16 h-16 bg-gradient-to-br from-[rgba(59,130,246,0.2)] to-[rgba(59,130,246,0.05)] rounded-lg flex-shrink-0" />
              <div className="flex-1 space-y-1">
                <div className="h-2 w-24 bg-[rgba(255,255,255,0.3)] rounded" />
                <div className="h-1.5 w-full bg-[rgba(255,255,255,0.1)] rounded" />
                <div className="flex gap-2 pt-1">
                  <div className="h-1.5 w-12 bg-[rgba(59,130,246,0.2)] rounded" />
                  <div className="h-1.5 w-12 bg-[rgba(59,130,246,0.2)] rounded" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ProjectMockup>
  );
}