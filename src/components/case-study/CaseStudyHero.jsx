import { motion } from 'framer-motion';
import { ArrowLeft, Database, ExternalLink, Layers3, LockKeyhole, Workflow } from 'lucide-react';
import { Link } from 'react-router-dom';

const STATUS_LABELS = {
  live: { label: 'Live', color: 'text-emerald-400' },
  active: { label: 'Active', color: 'text-emerald-400' },
  concept: { label: 'Concept', color: 'text-amber-400' },
  archived: { label: 'Archived', color: 'text-[#475569]' },
};

export default function CaseStudyHero({ project }) {
  const status = STATUS_LABELS[project.status] || STATUS_LABELS.concept;
  const blueprint = [
    { label: 'Surface', value: project.category?.replace('_', ' ') || 'system', icon: Layers3 },
    { label: 'Workflow', value: project.features?.[0]?.title || 'Project flow', icon: Workflow },
    { label: 'Data', value: project.techStack?.[0] || 'Structured model', icon: Database },
    { label: 'Access', value: project.url ? 'Public URL' : 'Portfolio record', icon: LockKeyhole },
  ];

  return (
    <div className="relative overflow-hidden border-b border-[rgba(255,255,255,0.06)] px-6 pt-12 pb-20 md:px-12">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(0,212,255,0.08),transparent_34%,rgba(16,185,129,0.06)_76%,transparent)]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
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

          <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-black text-white tracking-normal leading-[1.05] mb-6">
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

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.55 }}
          className="relative overflow-hidden border border-cyan-400/15 bg-[#07111F]/80 p-5 backdrop-blur-xl"
        >
          <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.08)_1px,transparent_1px)] bg-[size:28px_28px] opacity-35" />
          <div className="relative">
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-cyan-300">
                  System Blueprint
                </p>
                <p className="mt-2 text-sm text-[#94A3B8]">How this project is framed inside DENEO.AI</p>
              </div>
              <span className={`font-mono text-[10px] uppercase tracking-[0.2em] ${status.color}`}>
                {status.label}
              </span>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {blueprint.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.05, duration: 0.35 }}
                    className="border border-white/10 bg-white/[0.04] p-4"
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-cyan-300" />
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#64748B]">{item.label}</span>
                    </div>
                    <p className="mt-3 text-sm font-black capitalize text-white">{item.value}</p>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {(project.tags || []).map((tag) => (
                <span key={tag} className="border border-cyan-400/15 bg-cyan-400/[0.06] px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-widest text-cyan-100">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
