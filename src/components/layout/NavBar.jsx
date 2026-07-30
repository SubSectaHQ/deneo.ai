import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';

/**
 * The masthead rule.
 *
 * Previously a glass bar with a blurred translucent background that slid over
 * content on scroll, so mid-page the nav sat on top of half-legible text. Now it
 * is opaque with a single hairline under it: it is a rule across the top of the
 * page, and content passes under an opaque surface rather than a frosted one.
 *
 * The focus-trap, Escape-to-close, scroll-lock and focus-restoration behaviour of
 * the mobile drawer is unchanged — it was already correct.
 */

const navLinks = [
  { label: 'Systems', href: '/systems' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const drawerLinks = [{ label: 'Index', href: '/' }, ...navLinks];

// navigator.platform is deprecated and lies in several browsers; the userAgent
// test is the pragmatic one, and Ctrl is the safer default when unsure.
const isApple = typeof navigator !== 'undefined' && /mac|iphone|ipad|ipod/i.test(navigator.userAgent);

export default function NavBar({ onOpenCommand }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const drawerId = 'mobile-nav-drawer';
  const drawerRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const drawerNode = drawerRef.current;
    const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const getFocusable = () => Array.from(drawerNode?.querySelectorAll(focusableSelector) || []);

    getFocusable()[0]?.focus();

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
    <header className="sticky top-0 z-50 bg-ground rule-b">
      <div className="shell flex h-14 items-center justify-between gap-6">
        {/* The wordmark is set, not an image. A 149KB PNG of the word "DENEO.AI"
            was previously loaded from a third-party CDN and then inverted in CSS. */}
        <Link to="/" className="folio-signal folio shrink-0 text-[0.8125rem] tracking-[0.22em]" aria-label="DENEO.AI — index">
          DENEO<span className="text-ink">.AI</span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <nav className="hidden items-center md:flex" aria-label="Main">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href || location.pathname.startsWith(link.href + '/');
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`folio px-4 py-2 transition-colors duration-150 hover:text-ink ${
                    isActive ? 'text-ink' : ''
                  }`}
                >
                  {/* The active marker is a printed rule under the label, drawn at
                      full width — not an animated spring that chases the cursor. */}
                  <span className={isActive ? 'border-b border-signal pb-1' : 'pb-1'}>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {onOpenCommand && (
            <>
              <button
                type="button"
                onClick={onOpenCommand}
                aria-label="Search — open command menu"
                className="hidden items-center gap-2 border border-rule px-2.5 py-1.5 transition-colors duration-150 hover:border-rule-strong hover:text-ink md:flex"
              >
                <Search className="h-3 w-3" aria-hidden="true" />
                <span className="folio">Search</span>
                <kbd className="folio border-l border-rule pl-2">{isApple ? '⌘' : 'Ctrl'} K</kbd>
              </button>

              <button
                type="button"
                onClick={onOpenCommand}
                aria-label="Search — open command menu"
                className="p-2 text-ink-3 transition-colors hover:text-ink md:hidden"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          )}

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 text-ink-3 transition-colors hover:text-ink md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls={drawerId}
          >
            {menuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id={drawerId}
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          className="bg-ground rule-t md:hidden"
        >
          <div className="shell py-2">
            {drawerLinks.map((link, i) => {
              const isActive = link.href === '/'
                ? location.pathname === '/'
                : location.pathname === link.href || location.pathname.startsWith(link.href + '/');
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className="flex items-baseline gap-4 py-4 rule-b"
                >
                  <span className="folio w-6">{String(i + 1).padStart(2, '0')}</span>
                  <span
                    className="flex-1 text-2xl"
                    style={{
                      color: isActive ? 'var(--ink)' : 'var(--ink-3)',
                      fontVariationSettings: isActive ? "'wdth' 112, 'wght' 650" : "'wdth' 90, 'wght' 500",
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {link.label}
                  </span>
                  {isActive && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal" />}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
