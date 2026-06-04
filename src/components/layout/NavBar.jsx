import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import AIStatusIndicator from '../ui/AIStatusIndicator';

const navLinks = [
  { label: 'Systems', href: '/systems' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass border-b border-[rgba(59,130,246,0.12)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo / Wordmark */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative flex items-center justify-center w-8 h-8">
            <div className="absolute inset-0 rounded-md bg-gradient-to-br from-electric-blue to-cyan-accent opacity-20 group-hover:opacity-40 transition-opacity duration-300" />
            <div className="relative w-5 h-5 rounded-sm bg-gradient-to-br from-electric-blue to-cyan-accent flex items-center justify-center">
              <span className="text-[10px] font-black text-white font-mono leading-none">D</span>
            </div>
          </div>
          <span className="font-heading font-bold text-sm tracking-wider text-white">
            DENEO<span className="text-gradient">.AI</span>
          </span>
        </Link>

        {/* Nav Links + Status */}
        <div className="flex items-center gap-8">
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href || location.pathname.startsWith(link.href + '/');
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-xs font-medium tracking-widest uppercase transition-colors duration-200 ${
                    isActive
                      ? 'text-cyan-accent'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <AIStatusIndicator compact />
        </div>
      </div>
    </motion.header>
  );
}