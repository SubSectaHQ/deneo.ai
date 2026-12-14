import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Threads, CopyButton, BrisbaneTime } from '@/components/layout/Details';
import GlobalLayout from '@/components/layout/GlobalLayout';
import PremiumContactForm from '@/components/contact/PremiumContactForm';
import { CONTACT_EMAIL } from '@/lib/contact';
import { trackPageView } from '@/lib/content';
import { useSeo } from '@/lib/seo';
import './review.css';

const reviews = ['hire', 'gym', 'general'];

export default function Contact() {
  const [params, setParams] = useSearchParams();
  const value = params.get('review');
  const review = reviews.includes(value) ? value : '';
  const previous = params.get('from');
  const source = review || (reviews.includes(previous) ? previous : 'general');

  function changeMode(wantsReview) {
    const next = new URLSearchParams(params);
    next.delete('review');
    next.delete('from');
    if (wantsReview) next.set('review', source);
    else if (source !== 'general') next.set('from', source);
    setParams(next, { replace: true });
  }

  useEffect(() => { trackPageView('/contact'); }, []);
  useSeo('/contact');
  return <GlobalLayout>
    <div className="shell enquiry">
      <div className="page-head">
        <p className="eyebrow">Brisbane <i/> <BrisbaneTime/></p>
        <h1>{review ? 'Free 15-minute review.' : 'Request a quote.'}</h1>
        <p className="lede-copy">{review
          ? 'Show me one part of your business you’d like to simplify. Pick a time for a short online call and I’ll confirm it by email or suggest another time.'
          : 'Tell me what you’d like to change. I’ll review your brief personally and prepare a private quote based on the work involved, with ongoing costs listed separately.'}</p>
        <div className="email-row"><a className="plain-link" href={'mailto:' + CONTACT_EMAIL}>{CONTACT_EMAIL} <ArrowUpRight className="inline" size={16} aria-hidden="true"/></a>
          <CopyButton label="Copy email" value={CONTACT_EMAIL}/>
        </div>
        <Threads/>
      </div>
      <PremiumContactForm review={review} changeMode={changeMode}/>
    </div>
  </GlobalLayout>;
}
