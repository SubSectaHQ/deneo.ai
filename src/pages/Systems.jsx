import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import GlobalLayout from '../components/layout/GlobalLayout';
import CTASection from '@/components/ds/CTASection';
import CanitickMockup from '@/components/showcase/CanitickMockup';
import CaniscanMockup from '@/components/showcase/CaniscanMockup';
import ChookshedMockup from '@/components/showcase/ChookshedMockup';
import SubsectaMockup from '@/components/showcase/SubsectaMockup';
import MsgainsMockup from '@/components/showcase/MsgainsMockup';
import RugbyMockup from '@/components/showcase/RugbyMockup';
import { SEED_PROJECTS } from '@/lib/projectSeedData';

const MOCKUPS = {
  'ticketing-os': CanitickMockup,
  'caniscan': CaniscanMockup,
  'chookshed-studios': ChookshedMockup,
  'subsecta-arts': SubsectaMockup,
  'msgains': MsgainsMockup,
  'rugby-league-takeover': RugbyMockup,
};

function ProjectCard({ project, direction = 'ltr', mockupComponent: MockupComponent }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      className={`grid gap-12 items-center py-16 border-t border-[rgba(255,255,255,0.05)] last:border-b ${
        direction === 'rtl' ? 'md:grid-cols-[1fr_1fr] md:direction-rtl' : 'md:grid-cols-[1fr_1fr]'
      }`}
    >
      {/* Text content */}
      <div className={direction === 'rtl' ? 'md:order-2' : ''}>
        <div className="flex items-center gap-2 mb-4">
          <span className={`font-mono text-[9px] tracking-[0.2em] uppercase ${
            project.status === 'live' ? 'text-emerald-400' : 'text-amber-400'
          }`}>
            {project.status}
          </span>
          {project.category && (
            <span className="font-mono text-[9px] text-[#334155] tracking-[0.2em] uppercase">
              {project.category.replace('_', ' ')}
            </span>
          )}
        </div>

        <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-4">
          {project.title}
        </h2>

        <p className="text-base text-[#64748B] leading-relaxed mb-6 max-w-lg">
          {project.shortDesc}
        </p>

        {project.features && project.features.length > 0 && (
          <div className="space-y-2 mb-8">
            {project.features.slice(0, 3).map((feature, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-[#334155] mt-1.5 text-xs">✓</span>
                <span className="text-sm text-[#475569]">{feature.title}</span>
              </div>
            ))}
          </div>
        )}

        <Link
          to={`/systems/${project.slug}`}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white text-[#050A14] text-sm font-semibold hover:bg-[#F0F4FF] transition-colors duration-200"
        >
          View project
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Mockup */}
      <div className={direction === 'rtl' ? 'md:order-1' : ''}>
        {MockupComponent ? <MockupComponent /> : <div className="aspect-video bg-[#070B18] rounded-xl" />}
      </div>
    </motion.div>
  );
}

function TwoColumnGrid({ projects }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      className="grid md:grid-cols-2 gap-12 border-t border-[rgba(255,255,255,0.05)] py-16"
    >
      {projects.map((project) => {
        const MockupComponent = MOCKUPS[project.slug];
        return (
          <div key={project.slug} className="flex flex-col h-full">
            <div className="flex items-center gap-2 mb-4">
              <span className={`font-mono text-[9px] tracking-[0.2em] uppercase ${
                project.status === 'live' ? 'text-emerald-400' : 'text-amber-400'
              }`}>
                {project.status}
              </span>
            </div>

            <h3 className="text-2xl font-black text-white tracking-tight mb-3">
              {project.title}
            </h3>

            <p className="text-sm text-[#64748B] leading-relaxed mb-6 flex-1">
              {project.shortDesc}
            </p>

            {MockupComponent && (
              <div className="mb-6">
                <MockupComponent />
              </div>
            )}

            <Link
              to={`/systems/${project.slug}`}
              className="inline-flex items-center gap-2 text-sm text-[#475569] hover:text-white transition-colors font-mono tracking-widest uppercase"
            >
              Explore
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        );
      })}
    </motion.div>
  );
}

export default function Systems() {
  const [projects, setProjects] = useState(SEED_PROJECTS);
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

  const canitick = projects.find(p => p.slug === 'ticketing-os');
  const caniscan = projects.find(p => p.slug === 'caniscan');
  const msgains = projects.find(p => p.slug === 'msgains');
  const subsecta = projects.find(p => p.slug === 'subsecta-arts');
  const chookshed = projects.find(p => p.slug === 'chookshed-studios');
  const rugby = projects.find(p => p.slug === 'rugby-league-takeover');

  return (
    <GlobalLayout>
      <div className="min-h-screen pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="font-mono text-[10px] text-[#334155] tracking-[0.3em] uppercase">
              Selected Systems
            </span>
            <h1 className="mt-6 text-[clamp(2.5rem,6vw,4rem)] font-black text-white tracking-tight leading-tight">
              Real platforms.<br />
              Honest status.
            </h1>
            <p className="mt-5 text-[#475569] text-base leading-relaxed max-w-2xl">
              A mix of live production systems and active builds. Each one is a real platform with real users.
            </p>
          </motion.div>

          {/* Featured: CANITICK */}
          {canitick && <ProjectCard project={canitick} mockupComponent={MOCKUPS[canitick.slug]} />}

          {/* Two-column: CANISCAN + MSGAINS */}
          {caniscan && msgains && <TwoColumnGrid projects={[caniscan, msgains]} />}

          {/* Full-width: SUBSECTA */}
          {subsecta && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="border-t border-[rgba(255,255,255,0.05)] py-16"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className={`font-mono text-[9px] tracking-[0.2em] uppercase ${
                  subsecta.status === 'live' ? 'text-emerald-400' : 'text-amber-400'
                }`}>
                  {subsecta.status}
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-4">
                {subsecta.title}
              </h2>

              <p className="text-base text-[#64748B] leading-relaxed mb-10 max-w-2xl">
                {subsecta.shortDesc}
              </p>

              <div className="mb-8">
                <SubsectaMockup />
              </div>

              <Link
                to={`/systems/${subsecta.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white text-[#050A14] text-sm font-semibold hover:bg-[#F0F4FF] transition-colors duration-200"
              >
                View project
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
          )}

          {/* Two-column: CHOOKSHED + RUGBY */}
          {chookshed && rugby && <TwoColumnGrid projects={[chookshed, rugby]} />}

        </div>
      </div>

      <CTASection
        heading={<>Have a project<br /><span className="text-gradient">worth building?</span></>}
        sub="I take on a small number of projects at a time. If you have something that needs to work properly, get in touch."
        primaryLabel="Get in Touch"
        primaryTo="/contact"
      />
    </GlobalLayout>
  );
}