import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import HeroCollage from '../showcase/HeroCollage';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const floatingPanel = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export default function HeroSection() {
  return (
    <section className="relative min-h-[110vh] flex flex-col justify-center overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 grid md:grid-cols-2 gap-16 items-center px-6 md:px-12 py-32 max-w-7xl mx-auto w-full"
      >
        {/* Left: Copy & CTA */}
        <div>
          {/* Wordmark */}
          <motion.div variants={item} className="mb-12">
            <img
              src="https://media.base44.com/images/public/6a2115025d0d26c68b54b819/4be07ad1c_IMG_4693.png"
              alt="DENEO.AI"
              className="h-8 w-auto object-contain brightness-0 invert"
            />
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="text-5xl md:text-6xl font-black leading-[1.1] tracking-[-0.03em] text-white mb-8"
          >
            I build software that runs real operations.
          </motion.h1>

          {/* Supporting copy */}
          <motion.p
            variants={item}
            className="text-lg text-[#94A3B8] leading-relaxed mb-12 max-w-lg font-light"
          >
            Event platforms, business automation, digital products, and operational systems designed to be used.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg
                         bg-white text-[#050A14] text-sm font-semibold
                         hover:bg-[#F0F4FF] transition-colors duration-200"
            >
              Start a conversation
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </Link>
            <Link
              to="/systems"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg
                         border border-[rgba(255,255,255,0.1)] text-white text-sm font-semibold
                         hover:border-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.02)] transition-all duration-200"
            >
              View selected work
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </Link>
          </motion.div>

          {/* Availability */}
          <motion.div variants={item} className="mt-16 flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="font-mono text-xs text-[#475569] tracking-widest uppercase">
              Available for new projects
            </span>
          </motion.div>
        </div>

        {/* Right: Product interface collage */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden md:block"
        >
          <HeroCollage />
        </motion.div>
      </motion.div>
    </section>
  );
}