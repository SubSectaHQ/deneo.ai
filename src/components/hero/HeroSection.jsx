import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AuroraBackground from './AuroraBackground';
import BootSequence from './BootSequence';
import CommandButton from '../ui/CommandButton';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function HeroSection() {
  const [bootDone, setBootDone] = useState(false);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 pb-16 overflow-hidden">
      <AuroraBackground />

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        {/* Boot console */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-10 p-4 rounded-lg system-panel max-w-sm"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500/50" />
              <span className="w-2 h-2 rounded-full bg-amber-500/50" />
              <span className="w-2 h-2 rounded-full bg-emerald-500/50" />
            </div>
            <span className="font-mono text-[10px] text-[#475569] tracking-widest ml-1">DENEO.AI</span>
          </div>
          <BootSequence onComplete={() => setBootDone(true)} />
        </motion.div>

        <AnimatePresence>
          {bootDone && (
            <motion.div variants={container} initial="hidden" animate="show">

              <motion.div variants={item} className="mb-5">
                <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">
                  Systems Builder · 5+ Years
                </span>
              </motion.div>

              <motion.h1 variants={item} className="text-5xl md:text-7xl lg:text-[5.5rem] font-black leading-[1.02] tracking-[-0.04em] mb-7">
                <span className="text-white block">Built for scale.</span>
                <span className="text-gradient block">Designed for</span>
                <span className="text-white block">intelligence.</span>
              </motion.h1>

              <motion.p variants={item} className="text-lg md:text-xl text-[#94A3B8] max-w-2xl leading-relaxed mb-3 font-light">
                I design and build intelligent software systems — from event infrastructure and ticketing platforms
                to automation workflows and AI-powered operational tools.
              </motion.p>

              <motion.p variants={item} className="text-base text-[#64748B] max-w-xl leading-relaxed mb-10 font-light">
                Real systems. Real users. Built from first principles.
              </motion.p>

              <motion.div variants={item} className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <CommandButton label="Start a Conversation" to="/contact" variant="primary" size="lg" />
                <CommandButton label="Explore Projects" to="/systems" variant="ghost" size="lg" />
              </motion.div>

              {/* Availability pill */}
              <motion.div
                variants={item}
                className="mt-12 inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[rgba(16,185,129,0.2)] bg-[rgba(16,185,129,0.05)]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-[11px] text-emerald-400 tracking-widest">AVAILABLE FOR NEW PROJECTS</span>
              </motion.div>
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
            transition={{ delay: 1.2, duration: 0.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <div className="w-px h-10 bg-gradient-to-b from-[#3B82F6]/40 to-transparent" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}