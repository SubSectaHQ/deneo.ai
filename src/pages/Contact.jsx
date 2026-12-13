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
        <p className="eyebrow">Contact</p>
        <h1>Start a <br/>project<span>.</span></h1>
        <p className="lede-copy">Tell me what you’re working on and what you’d like to change. I’ll read your brief and reply by email.</p>
        <a className="plain-link" href={'mailto:' + CONTACT_EMAIL}>{CONTACT_EMAIL} <ArrowUpRight className="inline" size={16} aria-hidden="true"/></a>
      </div>
      <PremiumContactForm />
    </div>
  </GlobalLayout>;
}
