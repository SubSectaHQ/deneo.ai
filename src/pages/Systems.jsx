import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { trackPageView } from '@/lib/analytics';
import GlobalLayout from '../components/layout/GlobalLayout';
import PremiumCTASection from '@/components/sections/PremiumCTASection';
import CanitickRichMockup from '@/components/showcase/CanitickRichMockup';
import CaniscanRichMockup from '@/components/showcase/CaniscanRichMockup';
import MsgainsRichMockup from '@/components/showcase/MsgainsRichMockup';
import SubsectaRichMockup from '@/components/showcase/SubsectaRichMockup';
import ChookshedRichMockup from '@/components/showcase/ChookshedRichMockup';
import RugbyRichMockup from '@/components/showcase/RugbyRichMockup';
import AftermathRichMockup from '@/components/showcase/AftermathRichMockup';
import PremiumFeaturedProject from '@/components/sections/PremiumFeaturedProject';
import SystemsIndexPanel from '@/components/sections/SystemsIndexPanel';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { SEED_PROJECTS } from '@/lib/projectSeedData';

const MOCKUPS = {
  'ticketing-os': CanitickRichMockup,
  'caniscan': CaniscanRichMockup,
  'msgains': MsgainsRichMockup,
  'subsecta-arts': SubsectaRichMockup,
  'chookshed-studios': ChookshedRichMockup,
  'rugby-league-takeover': RugbyRichMockup,
  'aftermath-events': AftermathRichMockup,
};

const PROJECT_COLORS = {
  'ticketing-os': 'text-emerald-400',
  'caniscan': 'text-cyan-400',
  'msgains': 'text-blue-400',
  'subsecta-arts': 'text-violet-400',
  'chookshed-studios': 'text-amber-400',
  'rugby-league-takeover': 'text-rose-400',
  'aftermath-events': 'text-pink-400',
};

function FeaturedProject({ project, mockupComponent: MockupComponent }) {
  const accentColor = PROJECT_COLORS[project.slug] || 'text-blue-400';
  return (
    <PremiumFeaturedProject
      project={project}
      mockup={MockupComponent}
      accentColor={accentColor}
    />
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
    'aftermath-events': { border: 'border-pink-500/20', bg: 'from-pink-500/10 to-rose-500/5', accent: 'text-pink-400' },
  };
  
  const colors = colorMap[project.slug] || colorMap['ticketing-os'];
  
  return (
    <SpotlightCard
      className={`group rounded-2xl overflow-hidden border ${colors.border} bg-gradient-to-br ${colors.bg} backdrop-blur-sm`}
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
    </SpotlightCard>
  );
}

export default function Systems() {
  const [projects, setProjects] = useState(SEED_PROJECTS);
  const [isRefreshing, setIsRefreshing] = useState(true);

  useEffect(() => {
    trackPageView('/systems');
    const load = async () => {
      try {
        const data = await base44.entities.Project.list('order', 20);
        if (data && data.length > 0) setProjects(data);
      } catch (e) {
        console.warn('Failed to load live project data, using seed data', e);
      } finally {
        setIsRefreshing(false);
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
  const aftermath = projects.find(p => p.slug === 'aftermath-events');
  const finalProjects = [chookshed, rugby, aftermath].filter(Boolean);

  return (
    <GlobalLayout>
      <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(59,130,246,0.07),transparent_30%,rgba(0,212,255,0.06)_74%,transparent)]" />
          <div className="absolute inset-0 grid-bg opacity-20" />
        </div>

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
              Built to work.
            </h1>
            <p className="mt-6 text-lg text-[#94A3B8] leading-relaxed max-w-2xl font-light">
              A curated look at portfolio systems and active product builds, shown with honest status and grounded descriptions.
            </p>
          </motion.div>

          <SystemsIndexPanel projects={projects} />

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
          {finalProjects.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 py-28"
            >
              {finalProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} mockupComponent={MOCKUPS[project.slug]} />
              ))}
            </motion.div>
          )}
        </div>
      </div>

      <PremiumCTASection
        heading={<>Have a project<br /><span className="text-gradient">worth building?</span></>}
        subtext="I take on a small number of projects at a time. If you have something that needs to work properly, let's talk."
      />
    </GlobalLayout>
  );
}