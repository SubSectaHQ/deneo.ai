import { useState } from 'react';
import NavBar from './NavBar';
import Footer from './Footer';
import ScrollProgress from '@/components/ui/ScrollProgress';
import CommandMenu from '@/components/command/CommandMenu';

export default function GlobalLayout({ children }) {
  const [cmdOpen, setCmdOpen] = useState(false);

  return (
    <div className="min-h-screen bg-navy-deep relative overflow-x-hidden">
      <ScrollProgress />
      <NavBar onOpenCommand={() => setCmdOpen(true)} />
      <main className="relative">
        {children}
      </main>
      <Footer />
      <CommandMenu open={cmdOpen} onOpenChange={setCmdOpen} />
    </div>
  );
}
