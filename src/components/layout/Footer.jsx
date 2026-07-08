import { Link, useLocation } from 'react-router-dom';

const isMac = typeof navigator !== 'undefined' && /mac|iphone|ipad|ipod/i.test(navigator.platform || navigator.userAgent);

const EXPLORE = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/systems' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  const location = useLocation();

  return (
    <footer className="relative z-10 mt-24 border-t border-white/[0.06]">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1.6fr_1fr_1fr] md:px-12">
        {/* Brand */}
        <div>
          <img
            src="https://media.base44.com/images/public/6a2115025d0d26c68b54b819/4be07ad1c_IMG_4693.png"
            alt="DENEO.AI"
            className="h-6 w-auto object-contain brightness-0 invert opacity-80"
          />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#64748B]">
            Software built around how people actually work — designed properly, end to end.
          </p>
          <div className="mt-6 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#475569]">
              Available for new projects
            </span>
          </div>
        </div>

        {/* Explore */}
        <div>
          <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.24em] text-[#475569]">Explore</p>
          <ul className="space-y-3">
            {EXPLORE.map((item) => {
              const isActive = item.to === '/'
                ? location.pathname === '/'
                : location.pathname === item.to || location.pathname.startsWith(item.to + '/');
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={isActive ? 'page' : undefined}
                    className={`text-sm transition-colors hover:text-cyan-300 ${
                      isActive ? 'text-cyan-accent' : 'text-[#94A3B8]'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.24em] text-[#475569]">Get in touch</p>
          <a
            href="mailto:hello@deneo.ai"
            className="text-sm text-[#94A3B8] transition-colors hover:text-cyan-300"
          >
            hello@deneo.ai
          </a>
          <p className="mt-4 font-mono text-[11px] text-[#475569]">
            Press{' '}
            <kbd className="rounded border border-[rgba(59,130,246,0.2)] bg-[rgba(59,130,246,0.06)] px-1.5 py-0.5 text-[#94A3B8]">
              {isMac ? '⌘' : 'Ctrl'} K
            </kbd>{' '}
            to search
          </p>
        </div>
      </div>

      <div className="border-t border-white/[0.05] px-6 py-6 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
          <span className="text-xs text-[#334155]">© 2026 DENEO.AI</span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#334155]">
            Designed &amp; built end to end
          </span>
        </div>
      </div>
    </footer>
  );
}
