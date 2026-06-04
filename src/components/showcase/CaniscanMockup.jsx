import ProjectMockup from './ProjectMockup';

export default function CaniscanMockup() {
  return (
    <ProjectMockup className="aspect-[9/16]">
      <div className="w-full h-full bg-gradient-to-b from-[#1a1f3a] to-[#0f1420] p-4 flex flex-col">
        {/* Mobile notch */}
        <div className="h-6 flex items-center justify-center mb-4">
          <div className="w-32 h-5 bg-black rounded-full" />
        </div>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="h-2 w-24 bg-[rgba(0,212,255,0.3)] rounded mx-auto mb-2" />
          <div className="h-2 w-16 bg-[rgba(0,212,255,0.15)] rounded mx-auto" />
        </div>

        {/* Large QR scanner area */}
        <div className="flex-1 bg-gradient-to-br from-[rgba(0,212,255,0.15)] to-[rgba(59,130,246,0.1)] rounded-2xl border-2 border-[rgba(0,212,255,0.3)] flex items-center justify-center mb-6 relative overflow-hidden">
          <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 opacity-20">
            {[...Array(16)].map((_, i) => (
              <div key={i} className="border border-[rgba(0,212,255,0.3)]" />
            ))}
          </div>
          <div className="relative text-center">
            <div className="w-12 h-12 mx-auto bg-[rgba(0,212,255,0.3)] rounded-lg flex items-center justify-center mb-2">
              <div className="w-6 h-6 border-2 border-[rgba(0,212,255,0.6)] rounded" />
            </div>
            <div className="h-1 w-8 bg-[rgba(0,212,255,0.4)] rounded mx-auto" />
          </div>
        </div>

        {/* Checkin status */}
        <div className="space-y-3 mb-4">
          <div className="p-3 bg-[rgba(16,185,129,0.15)] rounded-lg border border-[rgba(16,185,129,0.3)]">
            <div className="h-1.5 w-20 bg-[rgba(16,185,129,0.4)] rounded" />
          </div>
          <div className="p-3 bg-[rgba(59,130,246,0.1)] rounded-lg border border-[rgba(59,130,246,0.2)]">
            <div className="h-1.5 w-24 bg-[rgba(59,130,246,0.3)] rounded" />
          </div>
        </div>

        {/* Bottom action */}
        <div className="h-10 bg-[rgba(0,212,255,0.2)] rounded-lg border border-[rgba(0,212,255,0.3)]" />
      </div>
    </ProjectMockup>
  );
}