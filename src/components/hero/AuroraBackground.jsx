export default function AuroraBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Single subtle grid */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* One soft blue glow, top-left */}
      <div
        className="absolute top-[-10%] left-[-5%] w-[700px] h-[700px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 60%)',
          filter: 'blur(80px)',
        }}
      />

      {/* One faint cyan, right */}
      <div
        className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0,212,255,0.05) 0%, transparent 60%)',
          filter: 'blur(80px)',
        }}
      />
    </div>
  );
}