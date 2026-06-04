import { useEffect } from 'react';
import { trackPageView } from '@/lib/analytics';
import GlobalLayout from '../components/layout/GlobalLayout';
import HeroSection from '../components/hero/HeroSection';
import WhatIBuild from '../components/home/WhatIBuild';
import FeaturedSystems from '../components/home/FeaturedSystems';
import CTASection from '@/components/ds/CTASection';

export default function Home() {
  useEffect(() => {
    trackPageView('/');
  }, []);

  return (
    <GlobalLayout>
      <HeroSection />
      <WhatIBuild />
      <FeaturedSystems />

      <CTASection
        heading={<>Have a project<br /><span className="text-gradient">worth building?</span></>}
        sub="I take on a small number of projects at a time. If you have something that needs to work properly, get in touch."
        primaryLabel="Get in Touch"
        primaryTo="/contact"
      />
    </GlobalLayout>
  );
}