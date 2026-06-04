import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { trackPageView, trackProjectView } from '@/lib/analytics';
import GlobalLayout from '../components/layout/GlobalLayout';
import CTASection from '@/components/ds/CTASection';
import CanitickMockup from '@/components/showcase/CanitickMockup';
import CaniscanMockup from '@/components/showcase/CaniscanMockup';
import ChookshedMockup from '@/components/showcase/ChookshedMockup';
import SubsectaMockup from '@/components/showcase/SubsectaMockup';
import MsgainsMockup from '@/components/showcase/MsgainsMockup';
import RugbyMockup from '@/components/showcase/RugbyMockup';
import RichCanitickPreview from '@/components/showcase/RichCanitickPreview';
import RichCaniscanPreview from '@/components/showcase/RichCaniscanPreview';
import RichMsgainsPreview from '@/components/showcase/RichMsgainsPreview';
import RichSubsectaPreview from '@/components/showcase/RichSubsectaPreview';
import RichChookshedPreview from '@/components/showcase/RichChookshedPreview';
import RichRugbyPreview from '@/components/showcase/RichRugbyPreview';
import { SEED_PROJECTS } from '@/lib/projectSeedData';

const MOCKUPS = {
  'ticketing-os': RichCanitickPreview,
  'caniscan': RichCaniscanPreview,
  'chookshed-studios': RichChookshedPreview,
  'subsecta-arts': RichSubsectaPreview,
  'msgains': RichMsgainsPreview,
  'rugby-league-takeover': RichRugbyPreview,
};

function FeaturedProject({ project, mockupComponent: MockupComponent }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      className="grid md:grid-cols-2 gap-16 items-center py-28 border-b border-[rgba(255,255,255,0.05)]"
    >
      {/* Left text */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <span className={`font-mono text-[9px] tracking-[0.2em] uppercase px-2 py-1 rounded-full ${
            project.status === 'live' 
              ? 'bg-emerald-400/10 text-emerald-300' 
              : 'bg-amber-400/10 text-amber-300'
          }`}>
            {project.status}
          </span>
          {project.category && (
            <span className="font-mono text-[9px] text-[#475569] tracking-[0.15em] uppercase">
              {project.category.replace('_', ' ')}
            </span>
          )}
        </div>

        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-6 leading-tight">
          {project.title}
        </h2>

        <p className="text-lg text-[#94A3B8] leading-relaxed mb-10 max-w-md font-light">
          {project.shortDesc}
        </p>

        {project.features && project.features.length > 0 && (
          <div className="space-y-3 mb-12">
            {project.features.slice(0, 4).map((feature, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-cyan-400 mt-1 text-sm font-semibold">→</span>
                <span className="text-base text-[#94A3B8]">{feature.title}</span>
              </div>
            ))}
          </div>
        )}

        <Link
          to={`/systems/${project.slug}`}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white text-[#050A14] text-sm font-semibold
                     hover:bg-[#F0F4FF] transition-colors duration-200"
        >
          View project
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Right mockup */}
      <div className="relative">
        {MockupComponent ? <MockupComponent /> : <div className="aspect-video bg-[#070B18] rounded-2xl" />}
      </div>
    </motion.div>
  );
}

function ProjectCard({ project, mockupComponent: MockupComponent }) {
  // Project color palettes
  const colorMap = {
    'ticketing-os': { border: 'border-emerald-500/20', bg: 'from-emerald-500/10 to-teal-500/5', accent: 'text-emerald-400' },
    'caniscan': { border: 'border-cyan-500/20', bg: 'from-cyan-500/10 to-blue-500/5', accent: 'text-cyan-400' },
    'msgains': { border: 'border-blue-500/20', bg: 'from-blue-500/10 to-cyan-500/5', accent: 'text-blue-400' },
    'subsecta-arts': { border: 'border-violet-500/20', bg: 'from-violet-500/10 to-indigo-500/5', accent: 'text-violet-400' },
    'chookshed-studios': { border: 'border-amber-500/20', bg: 'from-amber-500/10 to-orange-500/5', accent: 'text-amber-400' },
    'rugby-league-takeover': { border: 'border-rose-500/20', bg: 'from-rose-500/10 to-red-500/5', accent: 'text-rose-400' },
  };
  
  const colors = colorMap[project.slug] || colorMap['ticketing-os'];
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className={`group rounded-2xl overflow-hidden border ${colors.border} bg-gradient-to-br ${colors.bg} backdrop-blur-sm hover:border-opacity-60 transition-all duration-300`}
    >
      {/* Mockup section */}
      <div className={`aspect-video overflow-hidden border-b ${colors.border}`}>
        {MockupComponent ? <MockupComponent /> : null}
      </div>

      {/* Content section */}
      <div className="p-8">
        <div className="flex items-center gap-2 mb-4">
          <span className={`font-mono text-[8px] tracking-[0.2em] uppercase px-2 py-1 rounded-full ${
            project.status === 'live'
              ? 'bg-emerald-400/10 text-emerald-300'
              : 'bg-amber-400/10 text-amber-300'
          }`}>
            {project.status}
          </span>
        </div>

        <h3 className="text-2xl font-black text-white tracking-tight mb-3">
          {project.title}
        </h3>

        <p className="text-[#94A3B8] text-sm leading-relaxed mb-6">
          {project.shortDesc}
        </p>

        <Link
          to={`/systems/${project.slug}`}
          className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors ${colors.accent} hover:text-white group-hover:translate-x-1 transition-transform`}
        >
          Explore
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  );
}

export default function Systems() {
  const [projects, setProjects] = useState(SEED_PROJECTS);

  useEffect(() => {
    trackPageView('/systems');
    const load = async () => {
      try {
        const data = await base44.entities.Project.list('order', 20);
        if (data && data.length > 0) setProjects(data);
      } catch (e) {
        // Use seed data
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
      <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 relative">
        {/* Background elements */}
        <div className="absolute top-20 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-28"
          >
            <span className="font-mono text-[10px] text-[#334155] tracking-[0.3em] uppercase">
              Selected Systems
            </span>
            <h1 className="mt-8 text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
              Real platforms.<br />
              Honest status.
            </h1>
            <p className="mt-6 text-lg text-[#94A3B8] leading-relaxed max-w-2xl font-light">
              A mix of live production systems and active builds. Each one is a real platform with real users.
            </p>
          </motion.div>

          {/* Featured: CANITICK */}
          {canitick && <FeaturedProject project={canitick} mockupComponent={MOCKUPS[canitick.slug]} />}

          {/* Two-column grid */}
          {caniscan && msgains && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="grid md:grid-cols-2 gap-8 py-28 border-b border-[rgba(255,255,255,0.05)]"
            >
              <ProjectCard project={caniscan} mockupComponent={MOCKUPS[caniscan.slug]} />
              <ProjectCard project={msgains} mockupComponent={MOCKUPS[msgains.slug]} />
            </motion.div>
          )}

          {/* Full-width: SUBSECTA */}
          {subsecta && <FeaturedProject project={subsecta} mockupComponent={MOCKUPS[subsecta.slug]} />}

          {/* Two-column grid */}
          {chookshed && rugby && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="grid md:grid-cols-2 gap-8 py-28"
            >
              <ProjectCard project={chookshed} mockupComponent={MOCKUPS[chookshed.slug]} />
              <ProjectCard project={rugby} mockupComponent={MOCKUPS[rugby.slug]} />
            </motion.div>
          )}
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