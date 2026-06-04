import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { SEED_PROJECTS } from '@/lib/projectSeedData';
import PremiumProjectCard from './PremiumProjectCard';
import RichCanitickPreview from '@/components/showcase/RichCanitickPreview';
import RichCaniscanPreview from '@/components/showcase/RichCaniscanPreview';
import RichMsgainsPreview from '@/components/showcase/RichMsgainsPreview';
import RichSubsectaPreview from '@/components/showcase/RichSubsectaPreview';
import RichChookshedPreview from '@/components/showcase/RichChookshedPreview';
import RichRugbyPreview from '@/components/showcase/RichRugbyPreview';

const MOCKUPS = {
  'ticketing-os': RichCanitickPreview,
  'caniscan': RichCaniscanPreview,
  'msgains': RichMsgainsPreview,
  'subsecta-arts': RichSubsectaPreview,
  'chookshed-studios': RichChookshedPreview,
  'rugby-league-takeover': RichRugbyPreview,
};

const PROJECT_COLORS = {
  'ticketing-os': {
    accent: 'text-emerald-400',
    bg: 'from-emerald-500/8 to-transparent border-emerald-500/25',
  },
  'caniscan': {
    accent: 'text-cyan-400',
    bg: 'from-cyan-500/8 to-transparent border-cyan-500/25',
  },
  'msgains': {
    accent: 'text-blue-400',
    bg: 'from-blue-500/8 to-pink-500/5 border-blue-500/25',
  },
  'subsecta-arts': {
    accent: 'text-violet-400',
    bg: 'from-violet-500/8 to-transparent border-violet-500/25',
  },
  'chookshed-studios': {
    accent: 'text-amber-400',
    bg: 'from-amber-500/8 to-transparent border-amber-500/25',
  },
  'rugby-league-takeover': {
    accent: 'text-rose-400',
    bg: 'from-rose-500/8 to-transparent border-rose-500/25',
  },
};

export default function FeaturedSystemsNew() {
  const [projects, setProjects] = useState(SEED_PROJECTS);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await base44.entities.Project.list('order', 20);
        if (data && data.length > 0) setProjects(data);
      } catch (e) {
        // Use seed
      }
    };
    load();
  }, []);

  const featured = projects.filter(p => 
    ['ticketing-os', 'caniscan', 'msgains', 'subsecta-arts', 'chookshed-studios', 'rugby-league-takeover'].includes(p.slug)
  );

  return (
    <section className="relative py-32 px-6 md:px-12 bg-section-indigo">
      {/* Backdrop glows */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-indigo-500/12 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-20 max-w-2xl">
          <span className="font-mono text-[10px] text-[#334155] tracking-[0.3em] uppercase block mb-6">
            Selected Systems
          </span>
          <h2 className="text-5xl md:text-6xl font-black text-white tracking-tight leading-tight mb-6">
            Real platforms. <span className="text-gradient">Honest status.</span>
          </h2>
          <p className="text-lg text-[#94A3B8] leading-relaxed font-light">
            A mix of live production systems and active builds. Each one is a real platform with real users depending on it working properly.
          </p>
        </div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((project, i) => {
            const colors = PROJECT_COLORS[project.slug] || PROJECT_COLORS['ticketing-os'];
            const Mockup = MOCKUPS[project.slug];
            return (
              <PremiumProjectCard
                key={project.slug}
                project={project}
                accentColor={colors.accent}
                accentBg={colors.bg}
                mockup={Mockup}
                index={i}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}