import { motion } from 'framer-motion';
import AuroraBackground from './AuroraBackground';
import CommandButton from '../ui/CommandButton';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 pt-24 pb-20 overflow-hidden">
      <AuroraBackground />

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <motion.div variants={container} initial="hidden" animate="show">

          <motion.div variants={item} className="mb-6">
            <span className="text-sm text-[#64748B] tracking-wide">
              Denis — Systems Builder, Australia
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-5xl md:text-7xl lg:text-[5.5rem] font-black leading-[1.02] tracking-[-0.04em] mb-7 max-w-4xl"
          >
            <span className="text-white block">I build systems</span>
            <span className="text-gradient block">that run</span>
            <span className="text-white block">real operations.</span>
          </motion.h1>

          <motion.p variants={item} className="text-lg md:text-xl text-[#64748B] max-w-xl leading-relaxed mb-10 font-light">
            Event infrastructure, ticketing platforms, automation workflows, and operational tools —
            designed for reliability, not demos.
          </motion.p>

          <motion.div variants={item} className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <CommandButton label="Start a Conversation" to="/contact" variant="primary" size="lg" />
            <CommandButton label="See the work" to="/systems" variant="ghost" size="lg" />
          </motion.div>

          <motion.div
            variants={item}
            className="mt-14 flex items-center gap-3"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="text-sm text-[#475569]">Available for new projects</span>
          </motion.div>

        </motion.div>
      </div>

      {/* Scroll line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-px h-8 bg-gradient-to-b from-[#3B82F6]/20 to-transparent" />
      </motion.div>
    </section>
  );
}