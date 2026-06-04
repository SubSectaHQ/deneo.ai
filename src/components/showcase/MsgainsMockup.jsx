import ProjectMockup from './ProjectMockup';

export default function MsgainsMockup() {
  return (
    <ProjectMockup className="aspect-video">
      <div className="w-full h-full bg-gradient-to-br from-[#1a2a1f] to-[#0f1a14] p-6 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="space-y-2">
            <div className="h-3 w-28 bg-[rgba(16,185,129,0.3)] rounded" />
            <div className="h-2 w-20 bg-[rgba(16,185,129,0.15)] rounded" />
          </div>
          <div className="w-10 h-10 rounded-full bg-[rgba(16,185,129,0.2)]" />
        </div>

        {/* Workout cards grid */}
        <div className="grid grid-cols-2 gap-4 flex-1">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="p-4 bg-[rgba(16,185,129,0.08)] rounded-lg border border-[rgba(16,185,129,0.15)]">
              <div className="h-2 w-16 bg-[rgba(16,185,129,0.3)] rounded mb-3" />
              <div className="space-y-2 mb-4">
                <div className="h-1.5 w-12 bg-[rgba(255,255,255,0.2)] rounded" />
                <div className="h-1.5 w-16 bg-[rgba(255,255,255,0.1)] rounded" />
              </div>
              <div className="h-8 bg-[rgba(16,185,129,0.15)] rounded-lg border border-[rgba(16,185,129,0.2)]" />
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="mt-6 space-y-2">
          <div className="h-1.5 w-20 bg-[rgba(255,255,255,0.2)] rounded" />
          <div className="h-2 bg-[rgba(16,185,129,0.15)] rounded-full overflow-hidden border border-[rgba(16,185,129,0.2)]">
            <div className="h-full w-2/3 bg-[rgba(16,185,129,0.5)]" />
          </div>
        </div>
      </div>
    </ProjectMockup>
  );
}