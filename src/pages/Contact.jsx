import { Threads, CopyButton, BrisbaneTime } from '@/components/layout/Details';
import { ArrowUpRight } from 'lucide-react';
import { useEffect } from 'react';
import GlobalLayout from '@/components/layout/GlobalLayout';
import PremiumContactForm from '@/components/contact/PremiumContactForm';
import { CONTACT_EMAIL } from '@/lib/contact';
import { trackPageView } from '@/lib/content';
import { useSeo } from '@/lib/seo';

export default function Contact() {
  useEffect(() => { trackPageView('/contact'); }, []);
  useSeo({ title: 'Start a project', description: 'Talk directly to Dene about a website, app or a system for your team.', path: '/contact' });
  return <GlobalLayout>
    <div className="shell enquiry">
      <div className="page-head">
        <p className="eyebrow">Brisbane <i/> <BrisbaneTime/></p>
        <h1>Start a <br/><em>project.</em></h1>
        <p className="lede-copy">Tell me what you’re working on and what you’d like to change. I’ll read your brief and reply by email.</p>
        <div className="email-row"><a className="plain-link" href={'mailto:' + CONTACT_EMAIL}>{CONTACT_EMAIL} <ArrowUpRight className="inline" size={16} aria-hidden="true"/></a>
          <CopyButton label="Copy email" value={CONTACT_EMAIL}/>
        </div>
        <Threads/>
      </div>
      <PremiumContactForm />
    </div>
  </GlobalLayout>;
}
