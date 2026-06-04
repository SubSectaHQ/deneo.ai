import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import StatusBadge from '@/components/ds/StatusBadge';

export default function CaseStudyHero({ project }) {
  return (
    <div className="border-b border-[rgba(255,255,255,0.06)] px-6 pt-10 pb-16">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            to="/systems"
            className="inline-flex items-center gap-2 text-[#475569] hover:text-[#94A3B8] transition-colors text-sm mb-10"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All projects
          </Link>

          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <StatusBadge status={project.status} />
              {project.category && (
                <span className="text-xs text-[#475569] capitalize">
                  {project.category.replace('_', ' ')}
                </span>
              )}
            </div>

            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight max-w-3xl">
              {project.title}
            </h1>

            {project.summary && (
              <p className="text-lg text-[#64748B] leading-relaxed max-w-2xl">
                {project.summary}
              </p>
            )}

            <div className="flex items-center gap-5 pt-2">
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-[#3B82F6] hover:text-[#00D4FF] transition-colors"
                >
                  Visit site
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}