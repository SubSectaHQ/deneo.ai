import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import MagneticButton from '@/components/ui/MagneticButton';

export default function PremiumCTASection({ heading, subtext }) {
  return (
    <section className="relative px-6 md:px-12 py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(0,212,255,0.10),transparent_30%,rgba(99,102,241,0.09)_70%,transparent)] pointer-events-none" />
        <div className="absolute inset-0 grid-bg-dense opacity-20 pointer-events-none" />
        <div className="absolute inset-x-10 top-12 h-px bg-gradient-to-r from-transparent via-cyan-300/35 to-transparent pointer-events-none" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        {/* Heading */}
        <h2 className="text-5xl md:text-6xl font-black text-white tracking-tight leading-tight mb-6">
          {heading}
        </h2>

        {/* Subtext */}
        <p className="text-lg md:text-xl text-[#94A3B8] leading-relaxed max-w-2xl mx-auto mb-12 font-light">
          {subtext}
        </p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <MagneticButton className="w-full sm:w-auto">
            <Link
              to="/contact"
              className="group inline-flex w-full items-center justify-center gap-2 px-8 py-4 rounded-lg
                         bg-gradient-to-br from-white to-[#F0F4FF] text-[#050A14] text-sm font-black
                         hover:shadow-xl hover:shadow-white/30 transition-all duration-200"
            >
              Start a conversation
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </MagneticButton>
          <Link
            to="/systems"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg
                       border-2 border-cyan-500/40 bg-cyan-500/5 text-cyan-300 text-sm font-black
                       hover:border-cyan-500/70 hover:bg-cyan-500/15 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-200 backdrop-blur-sm"
          >
            Explore projects
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
