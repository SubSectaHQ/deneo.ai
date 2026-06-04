import { useEffect, useRef } from 'react';

export default function AuroraBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Base grid */}
      <div className="absolute inset-0 grid-bg opacity-60" />

      {/* Deep aurora orbs */}
      <div
        className="absolute top-[-20%] left-[10%] w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 65%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        className="absolute top-[5%] right-[-5%] w-[500px] h-[500px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 65%)',
          filter: 'blur(50px)',
          animation: 'aurora 10s ease infinite',
        }}
      />
      <div
        className="absolute bottom-[10%] left-[30%] w-[400px] h-[400px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 65%)',
          filter: 'blur(60px)',
          animation: 'aurora 14s ease infinite reverse',
        }}
      />

      {/* Subtle scan line */}
      <div
        className="absolute left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(0,212,255,0.3) 50%, transparent 100%)',
          animation: 'scan 6s linear infinite',
          top: 0,
        }}
      />

      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-32 h-32">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-cyan-accent/30 to-transparent" />
        <div className="absolute top-0 left-0 h-full w-px bg-gradient-to-b from-cyan-accent/30 to-transparent" />
      </div>
      <div className="absolute top-0 right-0 w-32 h-32">
        <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-l from-electric-blue/30 to-transparent" />
        <div className="absolute top-0 right-0 h-full w-px bg-gradient-to-b from-electric-blue/30 to-transparent" />
      </div>
    </div>
  );
}