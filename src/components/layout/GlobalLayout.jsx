import './portfolio.css';
import './motion.css';
import './design.css';
import './pages.css';
import { useState } from 'react';
import NavBar from './NavBar';
import Footer from './Footer';
import ScrollProgress from '@/components/ui/ScrollProgress';
import CommandMenu from '@/components/command/CommandMenu';
import BackToTop from '@/components/ui/BackToTop';
import { MotionContext, useMotionSettings, pulse } from './Motion';

export default function GlobalLayout({ children }) {
  const [cmdOpen, setCmdOpen] = useState(false);
  const settings = useMotionSettings();
  const feedback = event => {
    if (!settings.tactile || !event.isTrusted || !event.detail) return;
    if (event.target.closest('button:not(:disabled),a[href],input[type=radio],[role=option]')) pulse();
  };
  return (
    <MotionContext.Provider value={settings}>
      <div className="portfolio min-h-screen bg-ground" data-motion={settings.moving ? 'on' : 'off'} onClickCapture={feedback}>
        <a href="#main-content" className="skip-link">Skip to content</a>
        {settings.moving && <ScrollProgress/>}
        <NavBar onOpenCommand={() => setCmdOpen(true)} />
        <main id="main-content" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <BackToTop />
        <CommandMenu open={cmdOpen} onOpenChange={setCmdOpen} />
      </div>
    </MotionContext.Provider>
  );
}
