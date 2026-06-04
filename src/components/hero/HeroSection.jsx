import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AuroraBackground from './AuroraBackground';
import BootSequence from './BootSequence';
import AIStatusIndicator from '../ui/AIStatusIndicator';
import CommandButton from '../ui/CommandButton';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function HeroSection() {
  const [bootDone, setBootDone] = useState(false);
  const [status, setStatus] = useState('loading');

  const handleBootComplete = () => {
    setBootDone(true);
    setStatus('online');
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-16 overflow-hidden">
      <AuroraBackground />

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        {/* System boot console */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 p-4 rounded-lg system-panel max-w-md"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
            </div>
            <span className="font-mono text-[10px] text-[#475569] tracking-widest ml-2">SYSTEM.BOOT</span>
          </div>
          <BootSequence onComplete={handleBootComplete} />
        </motion.div>

        {/* Main headline */}
        <AnimatePresence>
          {bootDone && (
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="mb-10"
            >
              <motion.div variants={item} className="mb-4">
                <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase border border-[rgba(59,130,246,0.2)] px-3 py-1 rounded-full">
                  Systems Builder · AI · Automation · Event Tech
                </span>
              </motion.div>

              <motion.h1 variants={item} className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.02] tracking-[-0.04em] mb-6">
                <span className="text-white block">Built for scale.</span>
                <span className="text-gradient block">Designed with</span>
                <span className="text-white block">intelligence.</span>
              </motion.h1>

              <motion.p variants={item} className="text-lg md:text-xl text-[#94A3B8] max-w-2xl leading-relaxed mb-10 font-light">
                I design and build AI-powered systems, automation workflows, event platforms,
                and operational tools that solve real-world business problems.
              </motion.p>

              <motion.div variants={item} className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <CommandButton
                  label="Start a Conversation"
                  to="/contact"
                  variant="primary"
                  size="lg"
                />
                <CommandButton
                  label="View Projects"
                  to="/systems"
                  variant="ghost"
                  size="lg"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* System status strip */}
        <AnimatePresence>
          {bootDone && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              className="flex flex-wrap gap-6 mt-16 pt-8 border-t border-[rgba(59,130,246,0.08)]"
            >
              {[
                { label: 'Platforms\nBuilt', value: '—' },
                { label: 'Automation\nWorkflows', value: '—' },
                { label: 'Projects\nIn Progress', value: '—' },
                { label: 'Real-world\nFocus', value: '✓' },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1 min-w-0">
                  <span className="font-mono text-xl font-bold text-white">{stat.value}</span>
                  <span className="text-[10px] text-[#475569] tracking-wider uppercase whitespace-pre-line leading-tight">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Scroll hint */}
      <AnimatePresence>
        {bootDone && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <span className="font-mono text-[10px] text-[#475569] tracking-widest">SCROLL</span>
            <div className="w-px h-8 bg-gradient-to-b from-[#475569] to-transparent" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}