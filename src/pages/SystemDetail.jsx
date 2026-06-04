import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import GlobalLayout from '@/components/layout/GlobalLayout';
import { SEED_PROJECTS } from '@/lib/projectSeedData';

import CaseStudyHero from '@/components/case-study/CaseStudyHero.jsx';
import CaseStudySection from '@/components/case-study/CaseStudySection.jsx';
import FeatureList from '@/components/case-study/FeatureList.jsx';
import ChallengeList from '@/components/case-study/ChallengeList.jsx';
import ProjectGallery from '@/components/case-study/ProjectGallery.jsx';
import RoadmapList from '@/components/case-study/RoadmapList.jsx';
import TechStack from '@/components/case-study/TechStack.jsx';
import ProjectStatusBar from '@/components/case-study/ProjectStatusBar.jsx';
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
        <div className="min-h-screen flex items-center justify-center">
          <span className="text-sm text-[#475569]">Loading...</span>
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