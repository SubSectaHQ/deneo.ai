import { useEffect } from 'react';
import { trackPageView } from '@/lib/analytics';
import GlobalLayout from '../components/layout/GlobalLayout';
import HeroSectionNew from '../components/hero/HeroSectionNew';
import WhatIBuildNew from '../components/home/WhatIBuildNew';
import FrontendCraftSection from '@/components/sections/FrontendCraftSection';
import FeaturedSystemsNew from '../components/home/FeaturedSystemsNew';
import SystemArchitectureShowcase from '@/components/sections/SystemArchitectureShowcase';
import EngineeringPrinciplesSection from '@/components/sections/EngineeringPrinciplesSection';
import PremiumCTASection from '@/components/sections/PremiumCTASection';

export default function Home() {
  useEffect(() => {
    trackPageView('/');
  }, []);

  return (
    <GlobalLayout>
      <HeroSectionNew />
      <FrontendCraftSection />
      <WhatIBuildNew />
      <FeaturedSystemsNew />
      <SystemArchitectureShowcase />
      <EngineeringPrinciplesSection />
      <PremiumCTASection
        heading={<>Have a project<br /><span className="text-gradient">worth building?</span></>}
        subtext="I take on a small number of projects at a time. If you have something that needs to work properly, get in touch."
      />
    </GlobalLayout>
  );
}
