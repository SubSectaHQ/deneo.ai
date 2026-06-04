import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function PremiumProjectCard({ project, accentColor, accentBg, mockup: Mockup, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ delay: index * 0.12, duration: 0.6 }}
      className={`group rounded-3xl overflow-hidden border-2 bg-gradient-to-br from-[rgba(255,255,255,0.03)] to-[rgba(255,255,255,0.01)] backdrop-blur-lg hover:shadow-2xl transition-all duration-300 cursor-pointer ${accentBg}`}
    >
      {/* Mockup container */}
      <div className={`aspect-video overflow-hidden border-b-2 bg-gradient-to-b from-[#070B18] to-[#050A14] relative`}>
        {Mockup && <Mockup />}
        
        {/* Overlay gradient on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-t from-black/40 to-transparent transition-opacity duration-300 pointer-events-none" />
      </div>

      {/* Content section */}
      <div className="p-8">
        {/* Status badge */}
        <div className="flex items-center gap-2 mb-4">
          <span className={`text-xs font-black px-3 py-1.5 rounded-full ${accentColor} opacity-80 group-hover:opacity-100 transition-opacity`}>
            {project.status.toUpperCase()}
          </span>
          {project.category && (
            <span className="text-[9px] text-[#475569] font-mono tracking-widest uppercase">
              {project.category.replace('_', ' ')}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-2xl font-black text-white tracking-tight mb-3 group-hover:translate-x-1 transition-transform duration-300">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-[#94A3B8] text-sm leading-relaxed mb-6 font-light">
          {project.shortDesc}
        </p>

        {/* Quick features */}
        {project.features && project.features.slice(0, 2).length > 0 && (
          <div className="flex gap-3 mb-6 flex-wrap">
            {project.features.slice(0, 2).map((feature, i) => (
              <span key={i} className="text-xs px-2.5 py-1.5 rounded-lg bg-[rgba(255,255,255,0.05)] text-[#94A3B8] border border-[rgba(255,255,255,0.08)]">
                {feature.title}
              </span>
            ))}
          </div>
        )}

        {/* CTA */}
        <Link
          to={`/systems/${project.slug}`}
          className={`inline-flex items-center gap-2 text-sm font-semibold transition-all duration-200 ${accentColor} group-hover:gap-3`}
        >
          Explore project
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  );
}