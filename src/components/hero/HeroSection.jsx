import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import AuroraBackground from './AuroraBackground';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const line = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      <AuroraBackground />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 px-6 md:px-12 pt-32 pb-24 max-w-7xl mx-auto w-full"
      >
        <motion.div variants={container} initial="hidden" animate="show">

          {/* Identity line */}
          <motion.div variants={line} className="mb-16 flex items-center gap-4">
            <div className="w-6 h-px bg-[#1E293B]" />
            <span className="font-mono text-[10px] text-[#1E293B] tracking-[0.3em] uppercase">
              Denis — Australia
            </span>
          </motion.div>

          {/* Main headline — editorial, not stacked slogans */}
          <div className="mb-12 max-w-4xl">
            <motion.h1
              variants={line}
              className="text-[clamp(2.8rem,7vw,6rem)] font-black leading-[1.0] tracking-[-0.04em] text-white"
            >
              I build systems
            </motion.h1>
            <motion.h1
              variants={line}
              className="text-[clamp(2.8rem,7vw,6rem)] font-black leading-[1.0] tracking-[-0.04em] text-[#1E293B]"
            >
              that run real
            </motion.h1>
            <motion.h1
              variants={line}
              className="text-[clamp(2.8rem,7vw,6rem)] font-black leading-[1.0] tracking-[-0.04em] text-white"
            >
              operations.
            </motion.h1>
          </div>

          {/* Two-column lower section */}
          <motion.div
            variants={line}
            className="grid md:grid-cols-[1fr_auto] items-end gap-12 max-w-4xl"
          >
            <p className="text-[#334155] text-base md:text-lg leading-relaxed max-w-md font-light">
              Event infrastructure, ticketing platforms, automation workflows, and operational
              tools — engineered for reliability.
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
                className="inline-flex items-center gap-2 text-sm text-[#1E293B]
                           hover:text-[#475569] transition-colors duration-200 font-mono tracking-wide"
              >
                See the work
                <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
          </motion.div>

          {/* Availability */}
          <motion.div
            variants={line}
            className="mt-16 flex items-center gap-3"
          >
            <span className="w-1 h-1 rounded-full bg-emerald-500" />
            <span className="font-mono text-[10px] text-[#1E293B] tracking-[0.2em] uppercase">
              Available for new projects
            </span>
          </motion.div>

        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-10 left-6 md:left-12"
      >
        <div className="flex items-center gap-3">
          <div className="w-px h-10 bg-gradient-to-b from-[rgba(255,255,255,0.08)] to-transparent" />
          <span className="font-mono text-[9px] text-[#1E293B] tracking-[0.25em] uppercase -rotate-0">
            Scroll
          </span>
        </div>
      </motion.div>
    </section>
  );
}