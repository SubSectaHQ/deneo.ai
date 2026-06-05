import { useState } from 'react';
import NavBar from './NavBar';
import Footer from './Footer';
import ScrollProgress from '@/components/ui/ScrollProgress';
import CommandMenu from '@/components/command/CommandMenu';
import InteractiveGridField from '@/components/hero/InteractiveGridField';
import BackToTop from '@/components/ui/BackToTop';

export default function GlobalLayout({ children }) {
  const [cmdOpen, setCmdOpen] = useState(false);

  return (
    <div className="min-h-screen bg-navy-deep relative overflow-x-hidden">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <InteractiveGridField fixed />
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(0,212,255,0.05),transparent_30%,rgba(16,185,129,0.04)_70%,transparent)]" />
        <div className="absolute inset-y-0 left-6 w-px bg-gradient-to-b from-transparent via-cyan-300/20 to-transparent" />
        <div className="absolute inset-y-0 right-6 w-px bg-gradient-to-b from-transparent via-blue-300/20 to-transparent" />
      </div>
      <ScrollProgress />
      <NavBar onOpenCommand={() => setCmdOpen(true)} />
      <main id="main-content" tabIndex={-1} className="relative z-10 outline-none">
        {children}
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <BackToTop />
      <CommandMenu open={cmdOpen} onOpenChange={setCmdOpen} />
    </div>
  );
}
