import { motion } from 'framer-motion';

export default function AftermathRichMockup() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="flex h-full w-full flex-col overflow-hidden bg-gradient-to-br from-[#1F0B1A] via-[#0D1022] to-[#050A14]"
    >
      <div className="flex items-center justify-between border-b border-pink-500/20 bg-[#070B18]/60 px-4 py-3 backdrop-blur-sm">
        <span className="font-mono text-xs text-pink-300">AFTERMATH</span>
        <span className="rounded border border-pink-400/20 bg-pink-400/10 px-2 py-1 font-mono text-[9px] text-pink-200">
          Event Website
        </span>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[1fr_0.85fr] gap-3 p-4">
        <div className="flex flex-col gap-3">
          <div className="border border-pink-400/25 bg-pink-400/10 p-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-pink-300">Landing System</p>
            <p className="mt-3 text-xl font-black leading-tight text-white">Event announcement page</p>
            <p className="mt-2 text-[10px] leading-relaxed text-[#94A3B8]">
              Hero, lineup, venue notes, and inquiry pathways.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {['Lineup', 'Venue', 'Tickets', 'Contact'].map((item) => (
              <div key={item} className="border border-white/10 bg-white/[0.04] px-3 py-3">
                <p className="font-mono text-[9px] uppercase tracking-widest text-pink-200">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden border border-rose-400/20 bg-rose-400/[0.05] p-3">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(244,63,94,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(244,63,94,0.08)_1px,transparent_1px)] bg-[size:18px_18px]" />
          <div className="relative space-y-2">
            {['Publish draft', 'Review content', 'Open inquiry'].map((step, index) => (
              <div key={step} className="flex items-center gap-2 rounded border border-rose-400/15 bg-[#070B18]/75 px-2 py-2">
                <span className="font-mono text-[9px] text-rose-300">{String(index + 1).padStart(2, '0')}</span>
                <span className="text-[10px] text-[#CBD5E1]">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
