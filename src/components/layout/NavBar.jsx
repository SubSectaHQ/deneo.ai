import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Projects', href: '/systems' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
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
        {/* Logo */}
         <Link to="/" className="flex items-center gap-2 group">
           <div className="w-6 h-6 rounded-sm bg-gradient-to-br from-[#3B82F6] to-[#00D4FF] flex items-center justify-center">
             <span className="text-[10px] font-black text-white font-mono">Ø</span>
           </div>
           <span className="hidden sm:inline font-mono text-[10px] tracking-[0.2em] uppercase text-[#475569] group-hover:text-[#94A3B8] transition-colors">Deneo</span>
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

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-[#94A3B8] hover:text-white transition-colors p-1"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Availability dot — desktop only */}
          <span className="hidden md:flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="text-xs text-[#475569]">Available</span>
          </span>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18 }}
          className="md:hidden glass border-b border-[rgba(59,130,246,0.12)] px-6 py-5 space-y-4"
        >
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href || location.pathname.startsWith(link.href + '/');
            return (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMenuOpen(false)}
                className={`block text-sm font-medium tracking-widest uppercase transition-colors duration-200 py-2 ${
                  isActive ? 'text-cyan-accent' : 'text-[#94A3B8]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-2 border-t border-[rgba(255,255,255,0.05)]">
            <span className="text-xs text-[#475569] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Available for projects
            </span>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}