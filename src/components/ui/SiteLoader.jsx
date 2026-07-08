import { motion, AnimatePresence } from 'framer-motion';

export default function SiteLoader({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="site-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeOut' } }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050A14] overflow-hidden"
        >
          {/* Grid */}
          <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

          {/* Radial glow */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at center, rgba(59,130,246,0.08) 0%, transparent 70%)' }}
          />

          {/* Scan line */}
          <motion.div
            initial={{ top: 0 }}
            animate={{ top: '100%' }}
            transition={{ duration: 2.5, ease: 'linear', repeat: Infinity }}
            className="absolute left-0 right-0 h-px pointer-events-none"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.3), transparent)',
              position: 'absolute',
            }}
          />

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="relative z-10 flex flex-col items-center gap-4"
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #3B82F6, #00D4FF)',
                boxShadow: '0 0 30px rgba(0,212,255,0.35)',
              }}
            >
              <span className="text-base font-black text-white font-mono">D</span>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.4 }}
              className="flex flex-col items-center gap-3"
            >
              <span className="font-mono text-[11px] font-black tracking-[0.4em] text-white uppercase">
                DENEO.AI
              </span>

              {/* Progress bar */}
              <div className="w-40 h-px bg-[#0D1526] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.2, ease: 'easeInOut', delay: 0.1 }}
                  className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg, #3B82F6, #00D4FF)' }}
                />
              </div>

              <span className="font-mono text-[9px] tracking-[0.3em] text-[#94A3B8] uppercase animate-pulse">
                INITIALISING
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}