import Wordmark from '@/components/Wordmark';
import { ArrowUpRight } from 'lucide-react';
import { MotionButton, FeedbackButton } from './Motion';
import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from '@/lib/contact';

export default function Footer() {
  return <footer className="rule-t">
    <div className="shell foot">
      <span className="foot-brand"><Wordmark width={132}/> © {new Date().getFullYear()}</span>
      <MotionButton/><FeedbackButton/>
      <Link to="/systems">Work</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link><Link to="/privacy">Privacy</Link>
      <a href={'mailto:' + CONTACT_EMAIL}>{CONTACT_EMAIL} <ArrowUpRight className="inline" size={16} aria-hidden="true"/></a>
    </div>
  </footer>;
}
