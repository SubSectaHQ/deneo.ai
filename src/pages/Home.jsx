import { useEffect } from 'react';
import { trackPageView } from '@/lib/analytics';
import GlobalLayout from '../components/layout/GlobalLayout';
import HeroSectionNew from '../components/hero/HeroSectionNew';
import WhatIBuildNew from '../components/home/WhatIBuildNew';
import FeaturedSystemsNew from '../components/home/FeaturedSystemsNew';
import CTASection from '@/components/ds/CTASection';

export default function Home() {
  useEffect(() => {
    trackPageView('/');
  }, []);

  return (
    <GlobalLayout>
      <HeroSectionNew />
      <WhatIBuildNew />
      <FeaturedSystemsNew />

      <CTASection
        heading={<>Have a project<br /><span className="text-gradient">worth building?</span></>}
        sub="I take on a small number of projects at a time. If you have something that needs to work properly, get in touch."
        primaryLabel="Get in Touch"
        primaryTo="/contact"
      />
    </GlobalLayout>
  );
}