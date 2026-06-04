import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import StatusBadge from '@/components/ds/StatusBadge';

export default function ProjectStatusBar({ project }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className="px-6 py-12 border-b border-[rgba(255,255,255,0.05)]"
    >
      <div className="max-w-5xl mx-auto">
        <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase block mb-6">
          Project Status
        </span>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <StatusBadge status={project.status} />
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-[#3B82F6] hover:text-[#00D4FF] transition-colors"
            >
              {project.url.replace(/^https?:\/\//, '')}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </motion.section>
  );
}