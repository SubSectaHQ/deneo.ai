import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import GlobalLayout from '@/components/layout/GlobalLayout';
import { trackPageView } from '@/lib/content';
import { useBrowser } from './useBrowser';
import { facts } from '@/lib/derive';
import { useSeo } from '@/lib/seo';

/**
 * 404 — a missing entry, stated the way the register states everything else.
 *
 * Two things were removed rather than restyled. First, the page ran a
 * `base44.auth.me()` query on every render purely to decide whether to show an
 * "Admin note" telling the reader to build the route in the Base44 Builder: an
 * authentication round-trip on the cheapest page on the site, in order to leak
 * an internal tool name to whoever mistyped a URL. Second, the gradient-clipped
 * numeral, which was the loudest piece of type on the whole site and carried no
 * information.
 *
 * What is left is the path that failed, the two places worth going instead, and
 * the search shortcut — which is the fastest of the three for anyone who knows
 * what they were looking for.
 */

const f = facts();
const isApple =
  typeof navigator !== 'undefined' && /mac|iphone|ipad|ipod/i.test(navigator.userAgent);

export default function PageNotFound() {
  const browser = useBrowser();
  const location = useLocation();
  const path = location.pathname;

  useSeo(path);

  // A 404 is the one page view genuinely worth recording: each one is a broken
  // link or a stale bookmark, and the path is in the event.
  useEffect(() => {
    trackPageView(path);
  }, [path]);

  return (
    <GlobalLayout>
      <div className="shell flex min-h-[70vh] flex-col justify-center py-20">
        <div className="rule-b flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pb-3">
          <p className="folio folio-signal">Error 404</p>
          <p className="folio">No entry at this address</p>
        </div>

        {/* The numeral is set at the register's own display scale rather than as a
            decorative slab: tabular figures, one hairline under it, nothing else. */}
        <p
          aria-hidden="true"
          className="display-hero mt-8 tabular-nums"
          style={{ fontSize: 'clamp(4.5rem, 18vw, 11rem)' }}
        >
          404
        </p>

        <h1 className="display-sub mt-8 max-w-[28ch]">
          Page not found
        </h1>

        <p className="mt-6 max-w-[54ch] text-[1.0625rem] leading-relaxed text-ink-2">
          This link may be out of date. You can browse all {f.systems} projects or return to the homepage.
        </p>

        <div className="mt-10 flex flex-wrap items-stretch gap-3">
          <Link
            to="/"
            className="folio flex items-center bg-signal px-5 py-3.5 transition-colors duration-150 ease-register hover:bg-signal-hi focus-visible:bg-signal-hi"
            /* --ink-on-signal is only ever correct on top of --signal, so it has no
               Tailwind token and is read from the variable directly. */
            style={{ color: 'var(--ink-on-signal)' }}
          >
            Back to home
          </Link>
          <Link
            to="/systems"
            className="folio flex items-center border border-rule px-5 py-3.5 transition-colors duration-150 ease-register hover:border-rule-strong hover:text-ink focus-visible:border-rule-strong focus-visible:text-ink"
          >
            All {f.systems} projects
          </Link>
        </div>

        <p className="small-print mt-8">
          Or press{' '}
          <kbd className="border border-rule px-1.5 py-0.5 font-mono text-[0.6875rem] text-ink-2">
            {browser && isApple ? '⌘' : 'Ctrl'} K
          </kbd>{' '}
          to search this site.
        </p>
      </div>
    </GlobalLayout>
  );
}
