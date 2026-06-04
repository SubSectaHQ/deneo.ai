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
        heading={<>Have a project<br /><span className="text-gradient">worth building?</span></>}
        sub="I take on a small number of projects at a time. If you have something that needs to work properly, get in touch."
        primaryLabel="Get in Touch"
        primaryTo="/contact"
        secondaryLabel="See the work"
        secondaryTo="/systems"
      />
    </GlobalLayout>
  );
}