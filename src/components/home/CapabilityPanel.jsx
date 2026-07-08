import { motion } from 'framer-motion';

const HOVER_BORDER_MAP = {
  emerald: 'hover:border-emerald-500/80',
  cyan: 'hover:border-cyan-500/80',
  indigo: 'hover:border-indigo-500/80',
};

export default function CapabilityPanel({ icon: Icon, title, description, accentColor, borderColor, glowColor, index }) {
  const accentBg = accentColor.replace('text-', 'bg-');
  const colorName = accentColor.replace('text-', '').split('-')[0];
  const hoverBorder = HOVER_BORDER_MAP[colorName] || '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className={`relative group rounded-3xl p-8 md:p-10 overflow-hidden border-2 ${borderColor} bg-gradient-to-br from-[rgba(255,255,255,0.02)] to-[rgba(255,255,255,0.01)] backdrop-blur-md transition-all duration-300 ${hoverBorder}`}
    >
      {/* Glow effect on hover */}
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${glowColor} pointer-events-none rounded-3xl`} />

      {/* Subtle accent bar */}
      <div className={`absolute top-0 left-0 h-1 w-24 ${accentBg} rounded-full`} />

      {/* Content */}
      <div className="relative z-10 space-y-6">
        {/* Icon */}
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${accentColor} ${accentBg}/10 border border-current border-opacity-20 group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="w-8 h-8" aria-hidden="true" />
        </div>

        {/* Title */}
        <h3 className="text-2xl md:text-3xl text-white tracking-tight leading-tight">
          {title}
        </h3>

        {/* Description */}
        <p className="text-lg text-[#94A3B8] leading-relaxed font-light">
          {description}
        </p>

        {/* Subtle visual motif */}
        <div className="flex gap-2 pt-4">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className={`h-1 rounded-full ${accentBg} opacity-40 group-hover:opacity-70 transition-opacity`}
              style={{ width: `${30 - i * 8}px` }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}