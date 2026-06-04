import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Subtle grid */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 px-6 md:px-12 pt-32 pb-24 max-w-6xl mx-auto w-full"
      >
        {/* Wordmark */}
        <motion.div variants={item} className="mb-20">
          <span className="font-mono text-[10px] text-[#334155] tracking-[0.35em] uppercase">
            DENEO.AI
          </span>
        </motion.div>

        {/* Headline */}
        <div className="mb-14">
          <motion.h1
            variants={item}
            className="text-[clamp(3rem,8vw,6.5rem)] font-black leading-[1.0] tracking-[-0.04em] text-white"
          >
            I build software
          </motion.h1>
          <motion.h1
            variants={item}
            className="text-[clamp(3rem,8vw,6.5rem)] font-black leading-[1.0] tracking-[-0.04em] text-white"
          >
            that runs
          </motion.h1>
          <motion.h1
            variants={item}
            className="text-[clamp(3rem,8vw,6.5rem)] font-black leading-[1.0] tracking-[-0.04em] text-white"
          >
            real operations.
          </motion.h1>
        </div>

        {/* Two-col lower */}
        <motion.div
          variants={item}
          className="grid md:grid-cols-[1fr_auto] items-end gap-12 max-w-5xl"
        >
          <p className="text-[#475569] text-base md:text-lg leading-loose max-w-sm font-light">
            Event platforms. Business automation.<br />
            Operational systems. Products designed to be used.
          </p>

          <div className="flex flex-col gap-3 items-start md:items-end">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-md
                         bg-white text-[#050A14] text-sm font-semibold
                         hover:bg-[#F0F4FF] transition-colors duration-200"
            >
              Start a conversation
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </Link>
            <Link
              to="/systems"
              className="inline-flex items-center gap-2 text-sm text-[#334155]
                         hover:text-[#64748B] transition-colors duration-200 font-mono tracking-wide"
            >
              View selected work
              <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
        </motion.div>

        {/* Availability */}
        <motion.div variants={item} className="mt-20 flex items-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span className="font-mono text-[10px] text-[#334155] tracking-[0.2em] uppercase">
            Available for new projects
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}