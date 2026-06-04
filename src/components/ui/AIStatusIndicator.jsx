import { motion, AnimatePresence } from 'framer-motion';

export default function AIStatusIndicator({ status = 'online', label, compact = false }) {
  const states = {
    loading: { color: 'bg-amber-400', text: label || 'LOADING SYSTEM', pulse: true },
    online: { color: 'bg-emerald-400', text: label || 'DENIS.AI ONLINE', pulse: true },
    active: { color: 'bg-electric-blue', text: label || 'SYSTEM ACTIVE', pulse: true },
    idle: { color: 'bg-[#475569]', text: label || 'SYSTEM IDLE', pulse: false },
  };

  const current = states[status] || states.online;

  if (compact) {
    return (
      <div className="flex items-center gap-2 font-mono text-[10px] text-[#475569]">
        <span className={`w-1.5 h-1.5 rounded-full ${current.color} ${current.pulse ? 'animate-pulse-glow' : ''}`} />
        <span className="hidden sm:inline tracking-widest">{current.text}</span>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-[rgba(59,130,246,0.15)] bg-[rgba(7,11,24,0.6)]"
    >
      <span className={`w-2 h-2 rounded-full ${current.color} ${current.pulse ? 'animate-pulse-glow' : ''}`} />
      <span className="font-mono text-[11px] text-[#94A3B8] tracking-widest">{current.text}</span>
    </motion.div>
  );
}