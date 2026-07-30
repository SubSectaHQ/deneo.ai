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
 * What replaced it: the two named products that make up one job — selling a
 * ticket and admitting the person holding it — with the live hosts underneath as
 * links a visitor can verify in one click, and the one screenshot that exists for
 * the featured entry.
 *
 * An earlier draft led on the concurrency failure instead ("Two buyers tap the
 * same seat."). It was the more arresting line, but it spent the largest type on
 * the site on a problem rather than on the work, so a visitor learned the scope
 * only on line two. The failure it named is still on the page, in the evidence
 * section where it can be read alongside its fix.
 *
 * The featured entry is CANITICK.IT because it is the first system in the
 * register. If that entry ever leaves the data, FEATURED_SLUG stops resolving and
 * the hero degrades to copy without a screenshot rather than to a broken layout.
 */

const FEATURED_SLUG = 'ticketing-os';

/**
 * Sized against the longest line the masthead actually carries, not against a
 * number that looked right. That line is "CANISCAN scans it at the door." — 30
 * characters, where the previous copy was 14, so the old 7.5rem ceiling would set
 * roughly 2,000px of caps into a 1,152px well.
 *
 * Archivo at wdth 92 averages ~0.58em per cap, so the binding constraint is the
 * 1024px breakpoint: a 928px well needs 30 x 0.58 x F <= 928, i.e. F <= 53px, and
 * 4.8vw gives 49px there. The DEV assertion below is the backstop if this copy or
 * the measure ever changes again.
 */
const MASTHEAD_SIZE = 'clamp(2rem, 4.8vw, 3.75rem)';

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

      {/* The one dramatic type moment.
          It leads with what the work IS, not with a failure it survived — a
          visitor should learn the scope on line one rather than line two. It
          still satisfies the copy law by naming two real products a visitor can
          open in one click, so it is checkable rather than a claim about craft.
          The two systems named are the two halves of one job: selling a ticket
          and admitting the person holding it. */}
      <h1
        id="masthead"
        ref={mastheadRef}
        className="display-hero mt-6 break-words"
        style={{ fontSize: MASTHEAD_SIZE }}
      >
        CANITICK sells the ticket.
        <br className="hidden sm:inline" /> CANISCAN scans it at the door.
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
            Two of the {count.systems} systems in this register.{' '}
            {count.liveDomains} of them run on a domain of their own.
          </p>

          <p className="small-print mt-5 max-w-[58ch]">
            The rest are a fitness platform, a community arts site, a photography studio
            from booking to final file, and two event sites. One person wrote all{' '}
            {count.systems} — the PostgreSQL schema, the Stripe webhook handler, and the
            scanner the door staff hold. Each one is written up with the engineering that
            decided it: {count.challenges} named failures, including the advisory lock that
            stops two buyers taking the same seat in the same second.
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
