import { useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Shot from '@/components/ui/Shot';
import { heroShot } from '@/lib/projectShots';
import { seedProjects } from '@/lib/content';
import { facts, liveHost } from '@/lib/derive';

/**
 * THE MASTHEAD — the front page of the register.
 *
 * What was here: an Instrument Serif line reading "I build software that runs
 * real operations", two of its words gradient-clipped cyan-to-indigo, over an
 * animated constellation canvas, beside a stack of translucent glass cards.
 * Nothing on that surface was checkable and nothing on it was evidence.
 *
 * What replaced it: the hardest real problem in the portfolio stated as the
 * masthead, resolved by the mechanism that actually solves it, with the live
 * hosts underneath as links a visitor can verify in one click, and the one
 * screenshot that exists for the featured entry.
 *
 * The featured entry is CANITICK.IT because it owns the concurrency failure the
 * masthead states — challenges[0] in projectSeedData.js. If that entry ever
 * leaves the data, FEATURED_SLUG stops resolving and the hero degrades to copy
 * without a screenshot rather than to a broken layout.
 */

const FEATURED_SLUG = 'ticketing-os';

/**
 * The masthead is the only place on the site where type is set large enough to
 * collide with the shell gutters, so the ceiling is lowered from the .display-hero
 * default of 9rem. Everything else about the class is inherited.
 *
 * Arithmetic, at the widest case: --measure is 78rem (1248px) and the lg gutter
 * is 3rem a side, so the well is 1152px. Archivo at wdth 92 averages ~0.58em per
 * cap. The longest line here is "the same seat." at 14 characters, which at
 * 7.5rem (120px) sets to ~974px of caps and appreciably less in lowercase — that
 * clears 1152px with room. At the 9rem default it would be ~1169px and would
 * break the line.
 *
 * Below 1280px the 10vw term governs and scales with the well, so the ratio
 * holds all the way down. useMastheadFits() is what catches this if the copy or
 * the measure changes.
 */
const MASTHEAD_SIZE = 'clamp(2.25rem, 10vw, 7.5rem)';

/**
 * Fails loudly in development when the masthead cannot be broken to fit its well.
 * Silent clipping is the failure mode that reaches production, because it only
 * appears at particular viewport widths that nobody happens to test at.
 */
function useMastheadFits(ref) {
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const node = ref.current;
    if (!node || typeof ResizeObserver === 'undefined') return;

    const check = () => {
      const el = ref.current;
      if (!el) return;
      const overflow = el.scrollWidth - el.clientWidth;
      if (overflow > 1) {
        console.error(
          `[hero] masthead overflows its well by ${overflow}px at ${window.innerWidth}px ` +
            `viewport (computed ${getComputedStyle(el).fontSize}). Shorten the longest ` +
            `word, lower the MASTHEAD_SIZE ceiling, or narrow the wdth axis.`,
        );
      }
    };

    // Archivo is a webfont: measuring before it lands measures the fallback stack.
    if (document.fonts?.ready) document.fonts.ready.then(check);
    const ro = new ResizeObserver(check);
    ro.observe(node);
    return () => ro.disconnect();
  }, [ref]);
}

export default function HeroSectionNew({ projects }) {
  const list = useMemo(() => (projects?.length ? projects : seedProjects()), [projects]);
  const count = useMemo(() => facts(list), [list]);

  const featuredIndex = list.findIndex((p) => p.slug === FEATURED_SLUG);
  const featured = featuredIndex === -1 ? null : list[featuredIndex];
  const featuredHost = liveHost(featured);
  const shot = featured ? heroShot(featured.slug) : null;

  // Every other live host. The featured one has its own button, and the register
  // below links inward to the write-ups — this row is the only outbound path to
  // the running products, so it is not a restatement of the register.
  const alsoLive = list
    .filter((p) => p.slug !== FEATURED_SLUG)
    .map((p) => ({ title: p.title, url: p.url, host: liveHost(p) }))
    .filter((p) => p.host);

  const mastheadRef = useRef(null);
  useMastheadFits(mastheadRef);

  return (
    <section className="shell pb-8 pt-8 md:pb-10 md:pt-10" aria-labelledby="masthead">
      {/* The slug line. Entry number and category vary across the data; status is
          'active' on all seven and is deliberately absent. */}
      <div className="rule-b flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pb-3">
        {featured && (
          <p className="folio">
            Entry {String(featuredIndex + 1).padStart(2, '0')}
            <span className="text-ink-2"> — {featured.title}</span>
            {featured.category && <span> / {featured.category}</span>}
          </p>
        )}
        <p className="folio">
          {String(count.systems).padStart(2, '0')} systems
          <span className="px-2" aria-hidden="true">·</span>
          {String(count.liveDomains).padStart(2, '0')} live domains
        </p>
      </div>

      {/* The one dramatic type moment. It states the concurrency failure
          CANITICK.IT was built to survive, so it is checkable against the entry
          rather than being an assertion about craft. */}
      <h1
        id="masthead"
        ref={mastheadRef}
        className="display-hero mt-6 break-words"
        style={{ fontSize: MASTHEAD_SIZE }}
      >
        Two buyers tap
        <br className="hidden sm:inline" /> the same seat.
      </h1>

      {/* The only motion in the hero: the register's line being set, once, on
          load. Transform-only, so it composites and never triggers layout; the
          global reduced-motion rule collapses it to the finished state. */}
      <span
        aria-hidden="true"
        className="mt-6 block h-px origin-left animate-rule-draw bg-signal"
      />

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-12">
        <div>
          <p className="lede">
            CANITICK.IT holds that seat with a PostgreSQL advisory lock on a fixed TTL,
            then releases it if the Stripe payment never completes.
          </p>

          <p className="small-print mt-5 max-w-[58ch]">
            One of {count.challenges} failure modes written up across the {count.systems}{' '}
            systems here. {count.liveDomains} run on a domain of their own — ticketing,
            door scanning that keeps working when the venue wifi does not, photography
            client galleries, coaching programmes. One person wrote all {count.systems} — the
            PostgreSQL schema, the Stripe webhook handler, and the CANISCAN scanner
            the door staff hold.
          </p>

          <div className="mt-8 flex flex-wrap items-stretch gap-3">
            <Link
              to="/systems"
              /* Focus resolves to the same visual state as hover, not a description
                 of it — the outline ring comes from index.css on top. */
              className="folio flex items-center bg-signal px-5 py-3.5 transition-colors duration-150 ease-register hover:bg-signal-hi focus-visible:bg-signal-hi"
              /* --ink-on-signal deliberately has no Tailwind token: it is only ever
                 correct on top of --signal, so it is read from the var directly. */
              style={{ color: 'var(--ink-on-signal)' }}
            >
              Read all {count.systems} entries
            </Link>
            {featuredHost && (
              <a
                href={featured.url}
                target="_blank"
                rel="noopener noreferrer"
                className="folio group flex items-center gap-2 border border-rule px-5 py-3.5 transition-colors duration-150 ease-register hover:border-rule-strong hover:text-ink focus-visible:border-rule-strong focus-visible:text-ink"
                aria-label={`${featured.title} — opens ${featuredHost} in a new tab`}
              >
                Open {featuredHost}
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-150 ease-register group-hover:-translate-y-px group-hover:translate-x-px group-focus-visible:-translate-y-px group-focus-visible:translate-x-px"
                  aria-hidden="true"
                />
              </a>
            )}
          </div>
        </div>

        {/* The one screenshot on file for this entry. The mount carries the image's
            own 1024×472 ratio so nothing is cropped and the slot never reflows
            once the file lands. No mount is rendered if the shot is missing —
            a drawn stand-in would be a fabricated screenshot. */}
        {shot && (
          <figure className="m-0">
            <div className="mount aspect-[1024/472] overflow-hidden">
              <Shot
                name={shot.name}
                alt={`${featured.title} organiser portal: ${shot.caption}`}
                className="h-full w-full object-cover"
                eager
              />
            </div>
            <figcaption className="folio mt-3">
              {featuredHost} — {shot.caption}
            </figcaption>
          </figure>
        )}
      </div>

      {alsoLive.length > 0 && (
        <div className="rule-t mt-8 flex flex-wrap items-baseline gap-x-5 gap-y-2 pt-4">
          <p className="folio folio-signal">{alsoLive.length} more live domains</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {alsoLive.map((p) => (
              <li key={p.host}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="folio rule-in transition-colors duration-150 ease-register hover:text-ink focus-visible:text-ink"
                  aria-label={`${p.title} — opens ${p.host} in a new tab`}
                >
                  {p.host}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
