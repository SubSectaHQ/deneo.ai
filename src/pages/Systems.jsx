import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import GlobalLayout from '../components/layout/GlobalLayout';
import CTASection from '@/components/ds/CTASection';
import { SEED_PROJECTS } from '@/lib/projectSeedData';

const FILTERS = ['All', 'Live', 'Active', 'Concept'];

const STATUS_COLOR = {
  live: 'text-emerald-400',
  active: 'text-emerald-400',
  concept: 'text-amber-400',
  archived: 'text-[#475569]',
};

function ProjectRow({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
      className="group"
    >
      <div className="w-full h-px bg-[rgba(255,255,255,0.05)]" />
      <Link to={`/systems/${project.slug}`}>
        <div className="grid md:grid-cols-[1fr_auto] gap-8 py-10 items-center">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight group-hover:text-white transition-colors">
                {project.title}
              </h2>
              <span className={`font-mono text-[9px] tracking-[0.2em] uppercase opacity-70 ${STATUS_COLOR[project.status] || 'text-[#475569]'}`}>
                {project.status}
              </span>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed max-w-xl group-hover:text-[#64748B] transition-colors">
              {project.shortDesc}
            </p>
            {project.tags && project.tags.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-4">
                {project.tags.map((tag) => (
                  <span key={tag} className="font-mono text-[10px] text-[#334155] tracking-widest uppercase">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-[#334155] group-hover:text-[#64748B] transition-colors whitespace-nowrap">
            Explore
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function Systems() {
  const [projects, setProjects] = useState(SEED_PROJECTS);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await base44.entities.Project.list('order', 20);
        if (data && data.length > 0) setProjects(data);
      } catch (e) {
        // Use seed data
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = filter === 'All'
    ? projects
    : projects.filter(p => p.status?.toLowerCase() === filter.toLowerCase());

  return (
    <GlobalLayout>
      <div className="min-h-screen pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-20"
          >
            <span className="font-mono text-[10px] text-[#334155] tracking-[0.3em] uppercase">
              Projects
            </span>
            <h1 className="mt-6 text-[clamp(2.5rem,6vw,4rem)] font-black text-white tracking-tight leading-tight">
              Selected work.
            </h1>
            <p className="mt-5 text-[#475569] text-base leading-relaxed max-w-xl">
              A mix of live platforms and active builds. Honest status on each one.
            </p>
          </motion.div>

          {/* Filter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="flex items-center gap-6 mb-8"
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`font-mono text-[10px] tracking-widest uppercase transition-colors duration-200 ${
                  filter === f ? 'text-white' : 'text-[#334155] hover:text-[#64748B]'
                }`}
              >
                {f}
              </button>
            ))}
            <span className="ml-auto font-mono text-[10px] text-[#334155] tracking-widest">
              {filtered.length} projects
            </span>
          </motion.div>

          {/* Projects list */}
          <div>
            {filtered.map((project, i) => (
              <ProjectRow key={project.id || project.slug} project={project} index={i} />
            ))}
            <div className="w-full h-px bg-[rgba(255,255,255,0.05)]" />
          </div>

        </div>
      </div>

      <CTASection
        heading={<>Have a project<br /><span className="text-gradient">worth building?</span></>}
        sub="I take on a small number of projects at a time. Get in touch to discuss yours."
        primaryLabel="Get in Touch"
        primaryTo="/contact"
      />
    </GlobalLayout>
  );
}