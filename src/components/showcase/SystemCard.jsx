import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import StatusBadge from '../ui/StatusBadge';

export default function SystemCard({ project }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -4 }}
      className="group relative"
    >
      <Link to={`/systems/${project.slug}`}>
        <div className="relative h-full p-6 rounded-xl border border-[rgba(59,130,246,0.12)] bg-[#070B18] transition-all duration-300 group-hover:border-[rgba(0,212,255,0.3)] group-hover:shadow-card-hover overflow-hidden">
          {/* Hover glow */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-accent/40 to-transparent" />
          </div>

          {/* Card content */}
          <div className="relative z-10">
            {/* Header */}
            <div className="flex items-start justify-between mb-5">
              <StatusBadge status={project.status} />
              <span className="font-mono text-[10px] text-[#475569] tracking-widest uppercase">
                {project.category?.replace('_', ' ')}
              </span>
            </div>

            {/* System name */}
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-gradient transition-all duration-300 leading-tight">
              {project.title}
            </h3>
            <p className="text-sm text-[#94A3B8] mb-6 leading-relaxed line-clamp-2">
              {project.shortDesc}
            </p>

            {/* Metrics */}
            {project.metrics && project.metrics.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {project.metrics.slice(0, 3).map((m, i) => (
                  <div
                    key={i}
                    className="px-2.5 py-1 rounded-md bg-[rgba(59,130,246,0.08)] border border-[rgba(59,130,246,0.12)] font-mono text-[10px] text-electric-blue tracking-wider"
                  >
                    {m.value} <span className="text-[#475569]">{m.label}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Tags */}
            {project.tags && project.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded text-[10px] text-[#475569] bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.06)] tracking-wide"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* CTA */}
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#475569] group-hover:text-cyan-accent transition-colors duration-200 uppercase">
              Enter System
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}