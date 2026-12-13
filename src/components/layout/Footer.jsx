import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from '@/lib/contact';

export default function Footer() {
  return <footer className="rule-t">
    <div className="shell foot">
      <span>© {new Date().getFullYear()} Deneo.ai</span>
      <Link to="/systems">Work</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link>
      <a href={'mailto:' + CONTACT_EMAIL}>{CONTACT_EMAIL} ↗</a>
    </div>
  </footer>;
}
