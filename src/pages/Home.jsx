import GlobalLayout from '../components/layout/GlobalLayout';
import HeroSection from '../components/hero/HeroSection';
import WhatIBuild from '../components/home/WhatIBuild';
import ProjectEcosystem from '../components/home/ProjectEcosystem';
import CTASection from '@/components/ds/CTASection';

export default function Home() {
  return (
    <GlobalLayout>
      <HeroSection />
      <WhatIBuild />
      <ProjectEcosystem />

      <CTASection
        heading={<>Got a problem<br /><span className="text-gradient">that needs solving?</span></>}
        sub="I build practical systems: automation workflows, operational platforms, and tools that work reliably in the real world."
        primaryLabel="Start a Conversation"
        primaryTo="/contact"
        secondaryLabel="Explore Projects"
        secondaryTo="/systems"
      />
    </GlobalLayout>
  );
}