import ProjectMockup from './ProjectMockup';

export default function CanitickMockup() {
  return (
    <ProjectMockup className="aspect-video">
      <div className="w-full h-full bg-gradient-to-br from-[#1a1f3a] to-[#0f1420] p-6 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="space-y-1">
            <div className="h-2 w-32 bg-[rgba(59,130,246,0.3)] rounded" />
            <div className="h-2 w-40 bg-[rgba(59,130,246,0.2)] rounded" />
          </div>
          <div className="w-8 h-8 rounded-lg bg-[rgba(59,130,246,0.2)]" />
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-3 gap-4 flex-1">
          {/* Left panel - Events list */}
          <div className="space-y-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className={`p-3 rounded-lg ${i === 0 ? 'bg-[rgba(59,130,246,0.25)] border border-[rgba(59,130,246,0.4)]' : 'bg-[rgba(59,130,246,0.08)] border border-[rgba(59,130,246,0.1)]'}`}>
                <div className="h-2 w-20 bg-[rgba(255,255,255,0.3)] rounded mb-2" />
                <div className="h-1.5 w-16 bg-[rgba(255,255,255,0.15)] rounded" />
              </div>
            ))}
          </div>

          {/* Center - Event details */}
          <div className="col-span-2 space-y-4">
            <div className="h-24 bg-gradient-to-r from-[rgba(59,130,246,0.2)] to-[rgba(0,212,255,0.15)] rounded-lg border border-[rgba(59,130,246,0.15)]" />
            <div className="space-y-2">
              <div className="h-2 w-3/4 bg-[rgba(255,255,255,0.3)] rounded" />
              <div className="h-2 w-1/2 bg-[rgba(255,255,255,0.15)] rounded" />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="p-3 bg-[rgba(59,130,246,0.08)] rounded-lg border border-[rgba(59,130,246,0.1)]">
                  <div className="h-1.5 w-8 bg-[rgba(255,255,255,0.2)] rounded mb-2" />
                  <div className="h-2 w-12 bg-[rgba(255,255,255,0.1)] rounded" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ProjectMockup>
  );
}