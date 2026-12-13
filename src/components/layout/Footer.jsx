import { ArrowUpRight } from 'lucide-react';
import { MotionButton, FeedbackButton } from './Motion';
import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from '@/lib/contact';

export default function Footer() {
  return <footer className="rule-t">
    <div className="shell foot">
      <span>© {new Date().getFullYear()} Deneo.ai</span>
      <MotionButton/><FeedbackButton/>
      <Link to="/systems">Work</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link>
      <a href={'mailto:' + CONTACT_EMAIL}>{CONTACT_EMAIL} <ArrowUpRight className="inline" size={16} aria-hidden="true"/></a>
    </div>
  </footer>;
}
