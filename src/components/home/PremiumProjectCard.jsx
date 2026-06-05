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
      className={`group relative overflow-hidden border bg-gradient-to-br from-[rgba(255,255,255,0.04)] to-[rgba(255,255,255,0.01)] backdrop-blur-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${accentBg}`}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative aspect-video overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#070B18] to-[#050A14]">
        {Mockup && <Mockup />}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050A14]/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <div className="p-6">
        <div className="mb-5 flex items-center justify-between gap-3">
          <span className={`border border-current border-opacity-25 bg-white/[0.03] px-3 py-1.5 font-mono text-[9px] font-black uppercase tracking-[0.2em] ${accentColor}`}>
            {project.status.toUpperCase()}
          </span>
          {project.category && (
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#475569]">
              {project.category.replace('_', ' ')}
            </span>
          )}
        </div>

        <h3 className="mb-3 text-2xl font-black leading-tight tracking-normal text-white transition-transform duration-300 group-hover:translate-x-1">
          {project.title}
        </h3>

        <p className="mb-6 text-sm font-light leading-relaxed text-[#94A3B8]">
          {project.shortDesc}
        </p>

        {project.features && project.features.slice(0, 2).length > 0 && (
          <div className="mb-6 grid gap-2">
            {project.features.slice(0, 2).map((feature, i) => (
              <span key={i} className="border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-[#CBD5E1]">
                {feature.title}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between border-t border-white/[0.06] pt-5">
          <div className="flex gap-1.5">
            {(project.tags || []).slice(0, 2).map((tag) => (
              <span key={tag} className="font-mono text-[8px] uppercase tracking-widest text-[#64748B]">
                {tag}
              </span>
            ))}
          </div>
          <Link
            to={`/systems/${project.slug}`}
            className={`inline-flex items-center gap-2 text-sm font-semibold transition-all duration-200 ${accentColor} group-hover:gap-3`}
          >
            Explore
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
