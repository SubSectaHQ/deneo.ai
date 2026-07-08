import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, ArrowUpRight } from 'lucide-react';

const navLinks = [
  { label: 'Projects', href: '/systems' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const drawerLinks = [{ label: 'Home', href: '/' }, ...navLinks];

const isMac = typeof navigator !== 'undefined' && /mac|iphone|ipad|ipod/i.test(navigator.platform || navigator.userAgent);

export default function NavBar({ onOpenCommand }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const drawerId = 'mobile-nav-drawer';
  const drawerRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the mobile drawer on navigation.
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [menuOpen]);

  // Focus trap, Escape-to-close, and focus restoration for the mobile drawer.
  useEffect(() => {
    if (!menuOpen) return;

    const drawerNode = drawerRef.current;
    const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const getFocusable = () => Array.from(drawerNode?.querySelectorAll(focusableSelector) || []);

    const firstFocusable = getFocusable()[0];
    firstFocusable?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (event.key === 'Tab') {
        const focusable = getFocusable();
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      menuButtonRef.current?.focus();
    };
  }, [menuOpen]);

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
         <Link to="/" className="flex items-center group">
           <img
             src="https://media.base44.com/images/public/6a2115025d0d26c68b54b819/4be07ad1c_IMG_4693.png"
             alt="DENEO.AI"
             className="h-8 w-auto object-contain brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity duration-200"
           />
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
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-xs font-medium tracking-widest uppercase transition-colors duration-200 ${
                    isActive
                      ? 'text-cyan-accent'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-0.5 left-0 right-0 h-px bg-cyan-accent shadow-[0_0_8px_rgba(0,212,255,0.6)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Command menu trigger — desktop */}
          {onOpenCommand && (
            <button
              onClick={onOpenCommand}
              aria-label="Open command menu"
              className="hidden md:flex items-center gap-2 rounded-md border border-[rgba(59,130,246,0.18)]
                         bg-[rgba(59,130,246,0.05)] px-2.5 py-1.5 text-[#64748B]
                         hover:border-[rgba(0,212,255,0.4)] hover:text-cyan-accent transition-colors duration-200 group"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="font-mono text-[10px] tracking-widest uppercase">Search</span>
              <kbd className="font-mono text-[10px] tracking-widest rounded border border-[rgba(59,130,246,0.2)]
                              bg-[rgba(59,130,246,0.06)] px-1 leading-relaxed group-hover:border-[rgba(0,212,255,0.3)] transition-colors">
                {isMac ? '⌘' : 'Ctrl'} K
              </kbd>
            </button>
          )}

          {/* Command menu trigger — mobile */}
          {onOpenCommand && (
            <button
              onClick={onOpenCommand}
              aria-label="Open command menu"
              className="md:hidden text-[#94A3B8] hover:text-white transition-colors p-1"
            >
              <Search className="w-5 h-5" />
            </button>
          )}

          {/* Mobile menu button */}
          <button
            ref={menuButtonRef}
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-[#94A3B8] hover:text-white transition-colors p-1"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls={drawerId}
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
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id={drawerId}
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="md:hidden glass border-b border-[rgba(59,130,246,0.12)] px-6 py-5 space-y-1"
          >
            {drawerLinks.map((link) => {
              const isActive = link.href === '/'
                ? location.pathname === '/'
                : location.pathname === link.href || location.pathname.startsWith(link.href + '/');
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between text-sm font-medium tracking-widest uppercase transition-colors duration-200 py-3 ${
                    isActive ? 'text-cyan-accent' : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-cyan-accent" />}
                </Link>
              );
            })}

            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-white to-[#F0F4FF] px-5 py-3 text-sm font-semibold text-[#050A14]"
            >
              Start a conversation
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <div className="flex items-center gap-2 pt-4">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#475569]">
                Available for new projects
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}