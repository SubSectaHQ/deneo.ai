import "./portfolio.css";
import { useState } from 'react';
import NavBar from './NavBar';
import Footer from './Footer';
import ScrollProgress from '@/components/ui/ScrollProgress';
import CommandMenu from '@/components/command/CommandMenu';
import BackToTop from '@/components/ui/BackToTop';

/**
 * The page shell.
 *
 * What used to be here: a fixed animated constellation canvas, a full-viewport
 * diagonal gradient wash, and two vertical glowing hairlines pinned 24px inside
 * each edge. Three stacked decorative layers behind every page, none of which
 * carried information, all of which composited on every scroll frame.
 *
 * The register does not need a backdrop. The ground is one flat tone and the
 * structure comes from the rules between sections.
 */
export default function GlobalLayout({ children }) {
  const [cmdOpen, setCmdOpen] = useState(false);

  return (
    <div className="min-h-screen bg-ground">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <ScrollProgress />
      <NavBar onOpenCommand={() => setCmdOpen(true)} />
      <main id="main-content" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
      <BackToTop />
      <CommandMenu open={cmdOpen} onOpenChange={setCmdOpen} />
    </div>
  );
}
