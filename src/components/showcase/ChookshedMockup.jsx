import ProjectMockup from './ProjectMockup';

export default function ChookshedMockup() {
  return (
    <ProjectMockup className="aspect-video">
      <div className="w-full h-full bg-gradient-to-br from-[#1a1f3a] to-[#0f1420] p-6 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="space-y-2">
            <div className="h-3 w-32 bg-[rgba(249,158,11,0.3)] rounded" />
            <div className="h-2 w-20 bg-[rgba(249,158,11,0.15)] rounded" />
          </div>
          <div className="flex gap-2">
            <div className="w-8 h-8 rounded-lg bg-[rgba(249,158,11,0.2)]" />
            <div className="w-8 h-8 rounded-lg bg-[rgba(249,158,11,0.2)]" />
          </div>
        </div>

        {/* Gallery grid preview */}
        <div className="grid grid-cols-3 gap-3 flex-1">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="aspect-square bg-gradient-to-br from-[rgba(249,158,11,0.2)] to-[rgba(249,158,11,0.05)] rounded-lg border border-[rgba(249,158,11,0.15)] flex items-center justify-center">
              <div className="w-8 h-8 bg-[rgba(249,158,11,0.3)] rounded-full" />
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-6 flex gap-2">
          <div className="flex-1 h-8 bg-[rgba(249,158,11,0.15)] rounded-lg border border-[rgba(249,158,11,0.2)]" />
          <div className="w-8 h-8 bg-[rgba(249,158,11,0.2)] rounded-lg border border-[rgba(249,158,11,0.2)]" />
        </div>
      </div>
    </ProjectMockup>
  );
}