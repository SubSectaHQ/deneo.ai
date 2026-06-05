import { motion } from 'framer-motion';

export default function AdminPageHeader({
  eyebrow = 'DENEO.AI OPS',
  title,
  description,
  meta = [],
  actions = null,
}) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="relative overflow-hidden border border-cyan-400/15 bg-[#07111F]/80 p-5 backdrop-blur-xl md:p-6"
    >
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-cyan-300 via-emerald-300 to-amber-300" />
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="font-mono text-[10px] font-black uppercase tracking-[0.28em] text-cyan-300">
            {eyebrow}
          </p>
          <h1 className="mt-3 text-[clamp(2rem,4vw,3.5rem)] font-black leading-none tracking-normal text-white">
            {title}
          </h1>
          {description && (
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#94A3B8] md:text-base">
              {description}
            </p>
          )}
        </div>

        {(meta.length > 0 || actions) && (
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:justify-end">
            {meta.map((item) => (
              <div
                key={`${item.label}-${item.value}`}
                className="border border-white/10 bg-white/[0.04] px-3 py-2"
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#64748B]">{item.label}</p>
                <p className="mt-1 text-sm font-black text-white">{item.value}</p>
              </div>
            ))}
            {actions}
          </div>
        )}
      </div>
    </motion.header>
  );
}
