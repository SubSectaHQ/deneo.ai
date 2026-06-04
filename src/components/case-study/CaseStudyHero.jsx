import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const STATUS_LABELS = {
  live: { label: 'Live', color: 'text-emerald-400' },
  active: { label: 'Active', color: 'text-emerald-400' },
  concept: { label: 'Concept', color: 'text-amber-400' },
  archived: { label: 'Archived', color: 'text-[#475569]' },
};

export default function CaseStudyHero({ project }) {
  const status = STATUS_LABELS[project.status] || STATUS_LABELS.concept;

  return (
    <div className="border-b border-[rgba(255,255,255,0.05)] px-6 md:px-12 pt-12 pb-20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            to="/systems"
            className="inline-flex items-center gap-2 text-[#334155] hover:text-[#64748B] transition-colors text-xs font-mono tracking-widest uppercase mb-14"
          >
            <ArrowLeft className="w-3 h-3" />
            All projects
          </Link>

          <div className="flex items-center gap-3 mb-6">
            <span className={`font-mono text-[10px] tracking-[0.2em] uppercase ${status.color}`}>
              {status.label}
            </span>
            {project.category && (
              <span className="font-mono text-[10px] text-[#334155] tracking-[0.2em] uppercase">
                {project.category.replace('_', ' ')}
              </span>
            )}
          </div>

          <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-black text-white tracking-tight leading-[1.05] mb-6">
            {project.title}
          </h1>

          {project.summary && (
            <p className="text-base text-[#64748B] leading-relaxed max-w-2xl mb-8">
              {project.summary}
            </p>
          )}

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#475569] hover:text-[#94A3B8] transition-colors tracking-widest uppercase"
            >
              Visit site
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </motion.div>
      </div>
    </div>
  );
}