import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import GlobalLayout from '@/components/layout/GlobalLayout';
import { trackPageView } from '@/lib/content';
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

const isApple =
  typeof navigator !== 'undefined' && /mac|iphone|ipad|ipod/i.test(navigator.userAgent);

/* Counted once at module scope, not per render. The description in particular has
   to be a stable reference: useSeo lists it in its dependency array, so building
   the string inside the component would re-run the whole head-rewriting effect on
   every render for a value that never changes. */
const f = facts();
const NOT_FOUND_DESCRIPTION =
  `No entry exists at this address. The register indexes ${f.systems} systems; ` +
  'the index and the full list are one click away.';

export default function PageNotFound() {
  const location = useLocation();
  const path = location.pathname;

  useSeo({ title: 'Page not found', description: NOT_FOUND_DESCRIPTION, path });

  /* useSeo writes a canonical <link> pointing at whatever URL was mistyped, which
     would invite a crawler to index an infinite family of dead addresses. There is
     no noindex option in useSeo and seo.js is not this file's to change, so the
     directive is added here and removed on unmount — a stale noindex left behind on
     a real route would be far worse than the problem it fixes. */
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, follow';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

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
          Nothing is filed under{' '}
          {/* The failed path is the one genuinely useful fact on this page, so it is
              set in mono and allowed to wrap rather than being truncated. */}
          <span className="break-all font-mono text-[0.8em] text-signal">{path}</span>
        </h1>

        <p className="mt-6 max-w-[54ch] text-[1.0625rem] leading-relaxed text-ink-2">
          Either the address was mistyped or it used to exist and does not any more. The register
          currently holds {f.systems} systems, {f.liveDomains} of them on their own domain.
        </p>

        <div className="mt-10 flex flex-wrap items-stretch gap-3">
          <Link
            to="/"
            className="folio flex items-center bg-signal px-5 py-3.5 transition-colors duration-150 ease-register hover:bg-signal-hi focus-visible:bg-signal-hi"
            /* --ink-on-signal is only ever correct on top of --signal, so it has no
               Tailwind token and is read from the variable directly. */
            style={{ color: 'var(--ink-on-signal)' }}
          >
            Back to the index
          </Link>
          <Link
            to="/systems"
            className="folio flex items-center border border-rule px-5 py-3.5 transition-colors duration-150 ease-register hover:border-rule-strong hover:text-ink focus-visible:border-rule-strong focus-visible:text-ink"
          >
            All {f.systems} entries
          </Link>
        </div>

        <p className="small-print mt-8">
          Or press{' '}
          <kbd className="border border-rule px-1.5 py-0.5 font-mono text-[0.6875rem] text-ink-2">
            {isApple ? '⌘' : 'Ctrl'} K
          </kbd>{' '}
          to search this site.
        </p>
      </div>
    </GlobalLayout>
  );
}
