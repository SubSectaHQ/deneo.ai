import { useEffect, useState } from 'react';
import GlobalLayout from '@/components/layout/GlobalLayout';
import HeroSectionNew from '@/components/hero/HeroSectionNew';
import Register from '@/components/register/Register';
import HowItBroke from '@/components/sections/HowItBroke';
import PremiumCTASection from '@/components/sections/PremiumCTASection';
import { fetchProjects, seedProjects, trackPageView } from '@/lib/content';
import { useSeo, personJsonLd } from '@/lib/seo';

/**
 * The index.
 *
 * Four sections, in this order, and nothing else: the masthead, the register of
 * work, the evidence, the way to get in touch. The previous home page ran seven
 * sections across 8,578px, and five of them restated the same claim in a
 * different card layout.
 *
 * Projects are seeded synchronously from local data and then replaced if the
 * backend answers, so the register is complete in the first paint rather than
 * popping in — it is the primary navigation and must never be empty.
 */
export default function Home() {
  const [projects, setProjects] = useState(seedProjects);

  useSeo({
    description:
      'Seven software systems built solo — event ticketing, door access control, fitness and community platforms — six of them live on their own domains, each written up with the engineering problems named.',
    path: '/',
    jsonLd: personJsonLd,
  });

  useEffect(() => {
    trackPageView('/');
    const controller = new AbortController();
    fetchProjects({ signal: controller.signal }).then(setProjects).catch(() => {});
    return () => controller.abort();
  }, []);

  return (
    <GlobalLayout>
      <HeroSectionNew projects={projects} />
      <Register projects={projects} />
      <HowItBroke projects={projects} />
      <PremiumCTASection />
    </GlobalLayout>
  );
}
