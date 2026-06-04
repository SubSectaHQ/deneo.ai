import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function PremiumFeaturedProject({ project, mockup: Mockup, accentColor, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.7 }}
      className="grid md:grid-cols-[1.1fr_1fr] gap-12 items-center py-32 border-b border-[rgba(255,255,255,0.05)]"
    >
      {/* Left: Copy */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <span className={`inline-block px-3 py-1.5 rounded-full text-xs font-black tracking-widest ${accentColor} opacity-90 border border-current border-opacity-30 bg-opacity-10`}>
            {project.status.toUpperCase()}
          </span>
          {project.url && (
            <span className="text-xs font-mono text-[#475569] tracking-widest">
              {project.url.replace('https://', '').replace('http://', '')}
            </span>
          )}
          {!project.url && project.category && (
            <span className="text-xs font-mono text-[#475569] tracking-widest uppercase">
              {project.category.replace('_', ' ')}
            </span>
          )}
        </div>

        <h2 className="text-5xl md:text-6xl font-black text-white tracking-tight leading-tight mb-6">
          {project.title}
        </h2>

        <p className="text-lg text-[#94A3B8] leading-relaxed mb-10 max-w-xl font-light">
          {project.shortDesc}
        </p>

        {project.features && project.features.length > 0 && (
          <div className="space-y-3 mb-12">
            {project.features.slice(0, 4).map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.5 }}
                className="flex items-start gap-3"
              >
                <span className={`${accentColor} mt-1 text-sm font-semibold flex-shrink-0`}>→</span>
                <span className="text-base text-[#94A3B8]">{feature.title}</span>
              </motion.div>
            ))}
          </div>
        )}

        <Link
          to={`/systems/${project.slug}`}
          className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white text-[#050A14] text-sm font-semibold
                     hover:bg-[#F0F4FF] hover:shadow-lg hover:shadow-white/20 transition-all duration-200"
        >
          View project
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>
      </motion.div>

      {/* Right: Rich mockup */}
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="relative h-96 md:h-full min-h-96 rounded-3xl overflow-hidden border-2 border-[rgba(255,255,255,0.08)] bg-gradient-to-br from-[rgba(255,255,255,0.02)] to-[rgba(255,255,255,0.01)] backdrop-blur-lg shadow-2xl hover:border-[rgba(255,255,255,0.15)] transition-all duration-300 group"
      >
        {/* Glow effect */}
        <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none ${
          accentColor.includes('emerald')
            ? 'bg-gradient-to-br from-emerald-500/10 to-transparent'
            : accentColor.includes('cyan')
            ? 'bg-gradient-to-br from-cyan-500/10 to-transparent'
            : 'bg-gradient-to-br from-blue-500/10 to-transparent'
        }`} />
        
        {Mockup && <Mockup />}
      </motion.div>
    </motion.div>
  );
}