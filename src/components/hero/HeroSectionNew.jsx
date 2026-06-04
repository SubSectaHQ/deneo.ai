import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import EnhancedProductCollage from './EnhancedProductCollage';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function HeroSectionNew() {
  return (
    <section className="relative min-h-[110vh] flex flex-col justify-center overflow-hidden pt-12">
      {/* Multi-layer backdrop */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-500/15 to-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-indigo-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 grid md:grid-cols-[1fr_1.2fr] gap-12 items-center px-6 md:px-12 py-16 max-w-7xl mx-auto w-full"
      >
        {/* Left: Copy & CTA */}
        <div>
          {/* Wordmark */}
          <motion.div variants={item} className="mb-10">
            <img
              src="https://media.base44.com/images/public/6a2115025d0d26c68b54b819/4be07ad1c_IMG_4693.png"
              alt="DENEO.AI"
              className="h-7 w-auto object-contain brightness-0 invert"
            />
          </motion.div>

          {/* Headline with gradient accent */}
          <motion.div variants={item} className="mb-8">
            <h1 className="text-6xl md:text-7xl font-black leading-[1.05] tracking-[-0.03em] text-white">
              I build{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                software
              </span>
              <br />
              that runs{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                real operations.
              </span>
            </h1>
          </motion.div>

          {/* Supporting copy */}
          <motion.p
            variants={item}
            className="text-lg text-[#94A3B8] leading-relaxed mb-12 max-w-lg font-light"
          >
            Event platforms, business automation, digital products, and operational systems designed to be used by people who depend on them working properly.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg
                         bg-gradient-to-br from-white to-[#F0F4FF] text-[#050A14] text-sm font-semibold
                         hover:shadow-lg hover:shadow-white/20 hover:scale-105 transition-all duration-200"
            >
              Start a conversation
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </Link>
            <Link
              to="/systems"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg
                         border border-cyan-500/40 bg-cyan-500/5 text-cyan-300 text-sm font-semibold
                         hover:border-cyan-500/70 hover:bg-cyan-500/10 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-200 backdrop-blur-sm"
            >
              View work
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </Link>
          </motion.div>

          {/* Status badge */}
          <motion.div variants={item} className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/50" />
            <span className="font-mono text-xs text-[#475569] tracking-widest uppercase">
              Available for new projects
            </span>
          </motion.div>
        </div>

        {/* Right: Enhanced product collage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="hidden md:block h-[500px] relative"
        >
          <EnhancedProductCollage />
        </motion.div>
      </motion.div>
    </section>
  );
}