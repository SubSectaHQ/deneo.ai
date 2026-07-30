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
 * real operations", with two words gradient-clipped cyan-to-indigo, over an
 * animated constellation canvas, beside a stack of translucent glass cards.
 * Nothing on that surface was falsifiable and nothing on it was evidence.
 *
 * What replaced it: the hardest real problem in the portfolio, stated as the
 * masthead, resolved by the actual mechanism that solves it, with the live
 * domains listed underneath as links a visitor can check in one click. The only
 * image is the one screenshot that exists for CANITICK.IT.
 *
 * The featured entry is CANITICK.IT because it owns the concurrency problem that
 * the headline states — see challenges[0] in projectSeedData.js. If that entry is
 * ever removed from the data, FEATURED_SLUG below stops resolving and the hero
 * degrades to the copy without the screenshot rather than to a broken layout.
 */

const FEATURED_SLUG = 'ticketing-os';

/**
 * The masthead is the one place on the site where type is set large enough to
 * collide with the shell gutters, so the ceiling is lowered from the .display-hero
 * default of 9rem.
 *
 * Arithmetic, at the widest case: --measure is 78rem (1248px) and the lg gutter is
 * 3rem a side, so the well is 1152px. Archivo at wdth 92 averages ~0.58em per
 * cap; the longest line here is "the same seat." at 14 characters, which at 8rem
 * (128px) sets to ~1039px of caps and rather less in lowercase. That clears 1152px
 * with slack. At 9rem it would be ~1169px and would break the line.
 *
 * Below 1280px the 10vw term governs and scales with the well, so the ratio holds.
 * The dev assertion in useMastheadFits() is what catches this if the copy changes.
 */
const MASTHEAD_SIZE = 'clamp(2.25rem, 10vw, 8rem)';

/**
 * Fails loudly in development if the masthead cannot be broken to fit its well.
 * A silently clipped or hyphen-broken headline is the failure mode that survives
 * to production, because it only appears at particular viewport widths.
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
            `viewport (computed ${getComputedStyle(el).fontSize}). Shorten the longest word, ` +
            `lower the MASTHEAD_SIZE ceiling, or narrow the wdth axis.`,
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
  const f = useMemo(() => facts(list), [list]);

  const featured = list.find((p) => p.slug === FEATURED_SLUG) ?? null;
  const shot = featured ? heroShot(featured.slug) : null;

  // Every live domain except the featured one, which already has its own button.
  const alsoLive = list
    .filter((p) => p.slug !== FEATURED_SLUG && p.url)
    .map((p) => ({ title: p.title, url: p.url, host: liveHost(p) }))
    .filter((p) => p.host);

  const mastheadRef = useRef(null);
  useMastheadFits(mastheadRef);

  return (
    <section className="shell pb-8 pt-8 md:pb-12 md:pt-12" aria-labelledby="masthead">
      {/* Masthead slug line. Category and live-domain count both vary across the
          data, so both carry information; status does not and is not shown. */}
      <div className="rule-b flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pb-3">
        <p className="folio">
          Entry 01
          {featured ? <span className="text-ink-2"> — {featured.title}</span> : null}
          {featured?.category ? <span> / {featured.category}</span> : null}
        </p>
        <p className="folio">
          {String(f.systems).padStart(2, '0')} systems
          <span className="px-2" aria-hidden="true">·</span>
          {String(f.liveDomains).padStart(2, '0')} live domains
          <span className="px-2" aria-hidden="true">·</span>
          {f.challenges} write-ups
        </p>
      </div>

      {/* The one dramatic type moment. The line states the actual concurrency
          failure CANITICK.IT was built to survive, so it is checkable against
          the entry rather than being a claim about craft. */}
      <h1
        id="masthead"
        ref={mastheadRef}
        className="display-hero mt-6 break-words md:mt-8"
        style={{ fontSize: MASTHEAD_SIZE }}
      >
        Two buyers tap
        <br className="hidden sm:block" /> the same seat.
      </h1>

      {/* The only motion in the hero: the register's line being set. Animates
          transform only, and the global reduced-motion rule collapses it to the
          finished state rather than to nothing. */}
      <span
        aria-hidden="true"
        className="mt-6 block h-px origin-left animate-rule-draw bg-signal md:mt-8"
      />

      <div className="mt-8 grid gap-10 md:mt-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-12">
        <div>
          <p className="lede">
            CANITICK.IT holds that seat with a PostgreSQL advisory lock on a fixed TTL,
            then releases it if the Stripe payment never completes.
          </p>

          <p className="small-print mt-5 max-w-[58ch]">
            One of {f.challenges} failure modes written up across the {f.systems} systems in
            this register. {f.liveDomains} of them run on a domain of their own: event
            ticketing, door scanning that works when the venue wifi does not, photography
            client galleries, coaching programmes. Schema, Stripe integration and the
            scanner the door staff actually hold — one person wrote all of it.
          </p>

          <div className="mt-8 flex flex-wrap items-stretch gap-3">
            <Link
              to="/systems"
              className="folio flex items-center bg-signal px-5 py-3.5 transition-colors duration-150 ease-register hover:bg-signal-hi"
              /* --ink-on-signal has no Tailwind colour token; the var is the source of truth. */
              style={{ color: 'var(--ink-on-signal)' }}
            >
              Read all {f.systems} entries
            </Link>
            {featured?.url && (
              <a
                href={featured.url}
                target="_blank"
                rel="noopener noreferrer"
                className="folio group flex items-center gap-2 border border-rule px-5 py-3.5 transition-colors duration-150 ease-register hover:border-rule-strong hover:text-ink"
                aria-label={`${featured.title} — opens ${liveHost(featured)} in a new tab`}
              >
                Open {liveHost(featured)}
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-150 ease-register group-hover:-translate-y-px group-hover:translate-x-px"
                  aria-hidden="true"
                />
              </a>
            )}
          </div>
        </div>

        {/* One real screenshot, the only one on file for this entry. The mount is
            set to the image's own 1024×472 ratio so nothing is cropped and the
            slot never shifts once the file lands. */}
        {shot ? (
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
              {liveHost(featured)} — {shot.caption}
            </figcaption>
          </figure>
        ) : null}
      </div>

      {/* Evidence rather than assertion: the remaining live hosts, each a link a
          visitor can check without leaving a trail through the site first. */}
      {alsoLive.length > 0 && (
        <div className="rule-t mt-10 flex flex-wrap items-baseline gap-x-5 gap-y-2 pt-4">
          <p className="folio folio-signal">Also live</p>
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
