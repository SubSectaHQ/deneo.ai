import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import GlobalLayout from '@/components/layout/GlobalLayout';
import { SEED_PROJECTS } from '@/lib/projectSeedData';
import CanitickRichMockup from '@/components/showcase/CanitickRichMockup';
import CaniscanRichMockup from '@/components/showcase/CaniscanRichMockup';
import MsgainsRichMockup from '@/components/showcase/MsgainsRichMockup';
import SubsectaRichMockup from '@/components/showcase/SubsectaRichMockup';
import ChookshedRichMockup from '@/components/showcase/ChookshedRichMockup';
import RugbyRichMockup from '@/components/showcase/RugbyRichMockup';
import AftermathRichMockup from '@/components/showcase/AftermathRichMockup';

const MOCKUPS = {
  'ticketing-os': CanitickRichMockup,
  'caniscan': CaniscanRichMockup,
  'msgains': MsgainsRichMockup,
  'subsecta-arts': SubsectaRichMockup,
  'chookshed-studios': ChookshedRichMockup,
  'rugby-league-takeover': RugbyRichMockup,
  'aftermath-events': AftermathRichMockup,
};

import CaseStudyHero from '@/components/case-study/CaseStudyHero';
import CaseStudySection from '@/components/case-study/CaseStudySection';
import FeatureList from '@/components/case-study/FeatureList';
import ChallengeList from '@/components/case-study/ChallengeList';
import ProjectGallery from '@/components/case-study/ProjectGallery';
import RoadmapList from '@/components/case-study/RoadmapList';
import TechStack from '@/components/case-study/TechStack';
import ProjectStatusBar from '@/components/case-study/ProjectStatusBar';
import ProjectPager from '@/components/case-study/ProjectPager';
import CTASection from '@/components/ds/CTASection';

export default function SystemDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await base44.entities.Project.filter({ slug });
        if (data && data.length > 0) {
          setProject(data[0]);
        } else {
          setProject(SEED_PROJECTS.find(p => p.slug === slug) || null);
        }
      } catch {
        setProject(SEED_PROJECTS.find(p => p.slug === slug) || null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [slug]);

  if (loading) {
    return (
      <GlobalLayout>
        <div className="min-h-screen pt-32 px-6 md:px-12">
          <div className="mx-auto max-w-5xl animate-pulse space-y-6">
            <div className="h-3 w-24 rounded bg-white/[0.06]" />
            <div className="h-12 w-2/3 rounded bg-white/[0.09]" />
            <div className="h-4 w-full max-w-xl rounded bg-white/[0.05]" />
            <div className="h-4 w-4/5 max-w-lg rounded bg-white/[0.04]" />
            <div className="mt-10 aspect-video rounded-2xl border border-white/[0.05] bg-white/[0.03]" />
          </div>
        </div>
      </GlobalLayout>
    );
  }

  if (!project) {
    return (
      <GlobalLayout>
        <div className="min-h-screen flex flex-col items-center justify-center gap-4">
          <span className="text-sm text-[#475569]">Project not found</span>
          <Link to="/systems" className="text-sm text-[#3B82F6] hover:text-[#00D4FF] transition-colors">
            ← Back to projects
          </Link>
        </div>
      </GlobalLayout>
    );
  }

  return (
    <GlobalLayout>
      <div className="min-h-screen pt-16">

        {/* 1. Hero */}
        <CaseStudyHero project={project} />

        {/* 1b. Mockup */}
        {MOCKUPS[project.slug] && (() => {
          const MockupComponent = MOCKUPS[project.slug];
          return (
            <div className="max-w-5xl mx-auto px-6 md:px-12 py-16">
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-[rgba(59,130,246,0.15)]">
                <MockupComponent />
              </div>
            </div>
          );
        })()}

        {/* 2. Problem */}
        {project.problem && (
          <CaseStudySection eyebrow="The Problem" index={0}>
            <p>{project.problem}</p>
          </CaseStudySection>
        )}

        {/* 3. Solution */}
        {project.solution && (
          <CaseStudySection eyebrow="The Solution" index={1}>
            <p>{project.solution}</p>
          </CaseStudySection>
        )}

        {/* 4. System Architecture */}
        {project.architecture && (
          <CaseStudySection eyebrow="System Architecture" index={2}>
            <p>{project.architecture}</p>
          </CaseStudySection>
        )}

        {/* 5. Core Features */}
        <FeatureList features={project.features} />

        {/* 6. Technical Challenges */}
        <ChallengeList challenges={project.challenges} />

        {/* 7. Gallery */}
        <ProjectGallery gallery={project.gallery} />

        {/* 8. Future Roadmap */}
        <RoadmapList roadmap={project.roadmap} />

        {/* 9. Technologies Used */}
        <TechStack techStack={project.techStack} />

        {/* 10. Project Status */}
        <ProjectStatusBar project={project} />

        {/* 10b. Prev / Next project */}
        <ProjectPager slug={project.slug} />

        {/* 11. CTA */}
        <CTASection
          heading={<>Have a project<br /><span className="text-gradient">worth building?</span></>}
          sub="I take on a small number of projects at a time. Get in touch to discuss yours."
          primaryLabel="Get in Touch"
          primaryTo="/contact"
          secondaryLabel="All Projects"
          secondaryTo="/systems"
        />

      </div>
    </GlobalLayout>
  );
}