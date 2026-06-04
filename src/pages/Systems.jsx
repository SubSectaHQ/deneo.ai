import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import GlobalLayout from '../components/layout/GlobalLayout';
import SystemCard from '../components/showcase/SystemCard';
import CTASection from '@/components/ds/CTASection';
import { SEED_PROJECTS } from '@/lib/projectSeedData';

const FILTERS = ['ALL', 'ACTIVE', 'LIVE', 'CONCEPT'];

export default function Systems() {
  const [projects, setProjects] = useState(SEED_PROJECTS);
  const [filter, setFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await base44.entities.Project.list('order', 20);
        if (data && data.length > 0) {
          setProjects(data);
        }
      } catch (e) {
        // Use seed data
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = filter === 'ALL'
    ? projects
    : projects.filter(p => p.status === filter.toLowerCase());

  return (
    <GlobalLayout>
      <div className="min-h-screen px-6 pt-28 pb-24 relative">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

        <div className="max-w-7xl mx-auto relative">
          {/* Page header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">
              system modules
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-white mt-4 mb-4 tracking-tight leading-tight">
              Projects<br />
              <span className="text-gradient">I've built</span>
            </h1>
            <p className="text-[#94A3B8] max-w-xl leading-relaxed">
              A mix of live platforms and design-stage concepts. Honest status on each one.
            </p>
          </motion.div>

          {/* Filter bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="flex items-center gap-2 mb-12"
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg font-mono text-xs tracking-widest uppercase transition-all duration-200 ${
                  filter === f
                    ? 'bg-electric-blue/20 border border-electric-blue/40 text-electric-blue'
                    : 'border border-[rgba(59,130,246,0.1)] text-[#475569] hover:text-[#94A3B8] hover:border-[rgba(59,130,246,0.2)]'
                }`}
              >
                {f}
              </button>
            ))}
            <span className="ml-auto font-mono text-[11px] text-[#475569]">
              {filtered.length} PROJECTS
            </span>
          </motion.div>

          {/* System grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <SystemCard key={project.id || project.slug} project={project} />
            ))}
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