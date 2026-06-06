import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import EnhancedProductCollage from './EnhancedProductCollage';
import MagneticButton from '@/components/ui/MagneticButton';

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
    <section className="relative min-h-[100vh] md:min-h-[110vh] flex flex-col justify-center overflow-hidden pt-20 md:pt-12">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 grid-bg opacity-25" />
        <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(0,212,255,0.12)_0%,transparent_28%,rgba(99,102,241,0.10)_58%,transparent_78%)]" />
        <div className="absolute left-0 right-0 top-28 h-px bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent" />
        <div className="absolute left-8 top-0 h-full w-px bg-gradient-to-b from-transparent via-blue-300/25 to-transparent" />
        <div className="absolute right-10 top-0 h-full w-px bg-gradient-to-b from-transparent via-emerald-300/20 to-transparent" />
      </div>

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
            <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl font-normal leading-[1.05] tracking-tight text-white">
              I build{' '}
              <em className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent" style={{ fontStyle: 'italic' }}>software</em>
              {' '}that
              <br />
              runs{' '}
              <em className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent" style={{ fontStyle: 'italic' }}>real</em>
              {' '}operations.
            </h1>
          </motion.div>

          {/* Supporting copy */}
          <motion.p
            variants={item}
            className="text-lg text-[#94A3B8] leading-relaxed mb-12 max-w-lg font-light"
          >
            Event platforms, business automation, digital products, and private business tooling designed around real workflows, clean architecture, and truthful product storytelling.
          </motion.p>

          <motion.div variants={item} className="grid grid-cols-3 gap-3 mb-12 max-w-lg">
            {[
              { label: 'Years building', value: '5+' },
              { label: 'Portfolio systems', value: '7' },
              { label: 'Admin backend', value: 'Gated' },
            ].map((item) => (
              <div key={item.label} className="border border-cyan-400/15 bg-cyan-400/[0.04] px-3 py-3">
                <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#64748B]">{item.label}</p>
                <p className="mt-2 text-lg font-black text-white">{item.value}</p>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 mb-12">
            <MagneticButton className="w-full sm:w-auto">
              <Link
                to="/contact"
                className="group inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 rounded-lg
                           bg-gradient-to-br from-white to-[#F0F4FF] text-[#050A14] text-sm font-semibold
                           hover:shadow-lg hover:shadow-white/20 transition-all duration-200"
              >
                Start a conversation
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </Link>
            </MagneticButton>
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
          className="hidden md:block relative"
        >
          <EnhancedProductCollage />
        </motion.div>
      </motion.div>
    </section>
  );
}