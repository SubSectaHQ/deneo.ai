import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

const BOOT_LINES = [
  'initialising deneo.ai...',
  'loading systems...',
  'ready.',
];

export default function SiteLoader({ visible }) {
  const [lines, setLines] = useState([]);

  useEffect(() => {
    if (!visible) return;
    setLines([]);
    let i = 0;
    const interval = setInterval(() => {
      if (i < BOOT_LINES.length) {
        setLines(prev => [...prev, BOOT_LINES[i]]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 350);
    return () => clearInterval(interval);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="site-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeOut' } }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050A14] overflow-hidden"
        >
          {/* Grid background */}
          <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

          {/* Radial glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.08)_0%,transparent_70%)] pointer-events-none" />

          {/* Scan line */}
          <motion.div
            initial={{ top: '-2px' }}
            animate={{ top: '100vh' }}
            transition={{ duration: 2.5, ease: 'linear', repeat: Infinity }}
            className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent pointer-events-none"
            style={{ position: 'absolute' }}
          />

          <div className="relative z-10 flex flex-col items-center gap-10">
            {/* Logo mark */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="flex flex-col items-center gap-3"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#3B82F6] to-[#00D4FF] flex items-center justify-center shadow-[0_0_30px_rgba(0,212,255,0.3)]">
                <span className="text-lg font-black text-white font-mono">D</span>
              </div>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="font-mono text-xs font-black tracking-[0.4em] text-white uppercase"
              >
                DENEO.AI
              </motion.span>
            </motion.div>

            {/* Terminal boot lines */}
            <div className="w-64 space-y-1.5">
              {lines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center gap-2"
                >
                  <span className={`font-mono text-[11px] tracking-wider ${
                    line === 'ready.' ? 'text-emerald-400' : 'text-[#475569]'
                  }`}>
                    {line === 'ready.' ? '✓' : '$'}
                  </span>
                  <span className={`font-mono text-[11px] tracking-wider ${
                    line === 'ready.' ? 'text-emerald-400' : 'text-[#334155]'
                  }`}>
                    {line}
                  </span>
                  {i === lines.length - 1 && line !== 'ready.' && (
                    <span className="w-1.5 h-3 bg-cyan-400 cursor-blink inline-block" />
                  )}
                </motion.div>
              ))}
            </div>

            {/* Progress bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="w-64 h-px bg-[#0D1526] rounded-full overflow-hidden"
            >
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.4, ease: 'easeInOut', delay: 0.1 }}
                className="h-full bg-gradient-to-r from-[#3B82F6] to-[#00D4FF] rounded-full"
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}