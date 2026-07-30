import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import GlobalLayout from '@/components/layout/GlobalLayout';
import Register from '@/components/register/Register';
import Shot from '@/components/ui/Shot';
import { PROJECT_SHOTS, heroShot } from '@/lib/projectShots';
import { fetchProjects, seedProjects, trackPageView } from '@/lib/content';
import { facts, liveHost } from '@/lib/derive';
import { useSeo } from '@/lib/seo';

/**
 * THE INDEX — /systems.
 *
 * What was here: a header repeating the home page's own headline, a bespoke index
 * panel, then an alternating run of "featured" blocks and 2-and-3-up card grids in
 * which every project carried its own colour — emerald, violet, amber, rose, pink —
 * over gradient washes and blurred cards, each card topped with a status pill that
 * printed the word "active" seven times. 5,356px, and the only thing that varied
 * down the page was the hue.
 *
 * What replaced it:
 * - The register itself, imported rather than reinvented, so the index behaves
 *   identically here and on the home page and there is one implementation of the
 *   site's primary navigation.
 * - One entry per system underneath, each carrying the things that actually differ
 *   between them: the stack, the host it answers on, the first failure mode in its
 *   record, and the real screenshot — or, for the two with no capture at all, a
 *   note saying so and the architecture sentence in its place.
 *
 * The entries alternate recto/verso: odd ones sit on the raised ground with the
 * plate on the left, even ones on the page ground with the plate on the right. That
 * is the whole layout system — a ground shift and the hairline between them. There
 * is no per-project colour, because the design system has one accent and seven of
 * anything cannot each be the emphasis.
 */

/** The first sentence of the architecture note — the caption for a missing plate. */
const firstSentence = (text) => {
  const match = String(text ?? '').match(/^[^.!?]+[.!?]/);
  return match ? match[0].trim() : String(text ?? '').trim();
};

const pad = (n) => String(n).padStart(2, '0');

/**
 * One entry.
 *
 * The plate column is fixed at 22rem and the screenshots are all ~1024×472, so the
 * mount carries that exact ratio: nothing is cropped, and the slot cannot reflow
 * when the file lands. The two systems with no capture get a mount of the same
 * height holding the note and the architecture sentence, so the rhythm of the page
 * survives the absence rather than hiding it.
 */
function Entry({ project, index }) {
  const shots = PROJECT_SHOTS[project.slug] ?? [];
  const shot = heroShot(project.slug);
  const host = liveHost(project);
  const challenges = project.challenges ?? [];
  const challenge = challenges[0];
  const stack = (project.techStack ?? []).join(' · ');

  // Verso pages take the plate on the left. Order is applied only at lg, where the
  // three columns exist; below that everything stacks in document order and the
  // title still comes first for a screen reader.
  const verso = index % 2 === 0;

  return (
    <section
      id={project.slug}
      aria-labelledby={`${project.slug}-title`}
      className={`rule-t ${verso ? 'bg-ground-raised' : ''}`}
    >
      <div
        className={`shell grid gap-x-8 gap-y-6 py-8 lg:py-10 ${
          verso
            ? 'lg:grid-cols-[var(--rail)_22rem_minmax(0,1fr)]'
            : 'lg:grid-cols-[var(--rail)_minmax(0,1fr)_22rem]'
        }`}
      >
        <p className="folio flex items-baseline gap-3 lg:order-1 lg:block">
          <span className="folio-signal">{pad(index + 1)}</span>
          <span className="lg:mt-3 lg:block">{project.category}</span>
        </p>

        <div className={`min-w-0 ${verso ? 'lg:order-3' : 'lg:order-2'}`}>
          <h2 id={`${project.slug}-title`} className="display-sub">
            <Link
              to={`/systems/${project.slug}`}
              className="rule-in pb-1 transition-colors duration-200 ease-register hover:text-signal focus-visible:text-signal"
            >
              {project.title}
            </Link>
          </h2>

          <p className="mt-4 max-w-[62ch] text-[0.9375rem] leading-relaxed text-ink-2">
            {project.shortDesc}
          </p>

          {challenge && (
            <p className="small-print mt-4">
              <span className="folio folio-signal">
                {pad(challenges.length)} failure mode{challenges.length === 1 ? '' : 's'}
              </span>
              <span className="px-2.5 text-ink-3" aria-hidden="true">—</span>
              {challenge.title}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <span className="folio">{stack}</span>

            {host ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group folio inline-flex items-baseline gap-1.5 text-ink-2 transition-colors duration-200 ease-register hover:text-signal focus-visible:text-signal"
                aria-label={`${project.title} — opens ${host} in a new tab`}
              >
                <span className="rule-in pb-0.5">{host}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3 w-3 shrink-0 self-center transition-transform duration-200 ease-register group-hover:-translate-y-px group-hover:translate-x-px group-focus-visible:-translate-y-px group-focus-visible:translate-x-px"
                />
              </a>
            ) : (
              <span className="folio">No public URL on file</span>
            )}

            {shots.length > 0 && (
              <span className="folio">
                {pad(shots.length)} screenshot{shots.length === 1 ? '' : 's'}
              </span>
            )}
          </div>
        </div>

        <div className={verso ? 'lg:order-2' : 'lg:order-3'}>
          {shot ? (
            <div className="mount aspect-[1024/472] overflow-hidden">
              <Shot
                name={shot.name}
                alt={`${project.title} — ${shot.caption}`}
                className="h-full w-full object-cover"
              />
            </div>
          ) : (
            /* Not a drawn stand-in. A fabricated screenshot of a UI nobody
               captured is the single most recognisable mark of machine authorship,
               so the absence is stated and the architecture sentence stands in. */
            <div className="mount ruled flex aspect-[1024/472] flex-col justify-between p-5">
              <p className="folio">No screenshot on file</p>
              <p className="small-print">{firstSentence(project.architecture)}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default function Systems() {
  const [projects, setProjects] = useState(seedProjects);

  const count = useMemo(() => facts(projects), [projects]);

  // Derived rather than asserted: which system has no public URL, how many carry a
  // capture, and which record runs longest. Each of those is a sentence on this
  // page, and each becomes wrong the moment the data moves unless it is computed.
  const unshipped = projects.find((p) => !p.url) ?? null;
  const withShots = projects.filter((p) => (PROJECT_SHOTS[p.slug] ?? []).length > 0).length;
  const withoutShots = projects.length - withShots;

  const deepest = useMemo(() => {
    const weight = (p) =>
      (p.challenges?.length ?? 0) + (p.features?.length ?? 0) + (p.roadmap?.length ?? 0);
    return projects.reduce((best, p) => (weight(p) > weight(best) ? p : best), projects[0]);
  }, [projects]);

  useSeo({
    title: 'Systems',
    description:
      `${count.systems} systems built solo: ticketing, door scanning, studio, coaching and ` +
      `community platforms. ${count.liveDomains} run on a domain of their own, each entry ` +
      `listing its stack and the failure it had to survive.`,
    path: '/systems',
  });

  useEffect(() => {
    trackPageView('/systems');
    const controller = new AbortController();
    fetchProjects({ signal: controller.signal }).then(setProjects).catch(() => {});
    return () => controller.abort();
  }, []);

  return (
    <GlobalLayout>
      <section className="shell pb-12 pt-8" aria-labelledby="index-heading">
        <div className="rule-b flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pb-3">
          <p className="folio">Systems index</p>
          <p className="folio">
            {pad(count.systems)} systems
            <span className="px-2" aria-hidden="true">·</span>
            {pad(count.liveDomains)} live domains
            <span className="px-2" aria-hidden="true">·</span>
            {pad(count.screenshots)} screenshots
          </p>
        </div>

        {/* Both halves of this line are checkable against records 01 and 02 below.
            The cap is 3.5rem rather than the .display-hero ceiling: the masthead on
            the home page is the only place type is set at full size, and an index
            that shouted louder than the front page would be the wrong order. */}
        <h1
          id="index-heading"
          className="display-hero mt-6 break-words"
          style={{ fontSize: 'clamp(2rem, 5.5vw, 3.5rem)' }}
        >
          From a Stripe webhook that may never arrive to a door scanner with no signal.
        </h1>

        <div className="mt-8 grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
          <p className="lede">
            Both are records below. CANITICK.IT reconciles a payment it was never told
            about; CANISCAN checks a ticket against the attendee list held in IndexedDB on
            the device at the door.
          </p>

          <p className="small-print max-w-[54ch]">
            {count.systems} systems, {count.challenges} failure modes written up,{' '}
            {count.features} features on file. {count.liveDomains} answer on a domain of
            their own
            {unshipped && <> — {unshipped.title} is the one that does not</>}.{' '}
            {count.screenshots} screenshots exist, across {withShots} of the {count.systems};
            the other {withoutShots} say so rather than showing a drawing of a screen nobody
            captured.
          </p>
        </div>
      </section>

      <Register
        projects={projects}
        heading={`${count.systems} systems, ${count.liveDomains} on domains of their own`}
      />

      {projects.map((project, i) => (
        <Entry key={project.slug} project={project} index={i} />
      ))}

      {/* Guarded on deepest: fetchProjects falls back to seed data and cannot return
          an empty list today, but the closing block is the one place that indexes
          into the set rather than mapping over it. */}
      {deepest && (
      <section className="register-section" aria-labelledby="closing-heading">
        <div className="shell grid gap-y-6 py-12 md:grid-cols-[var(--rail)_minmax(0,1fr)] md:gap-x-8">
          <span className="folio md:pt-2">End of index</span>

          <div className="min-w-0">
            <h2 id="closing-heading" className="display-sub">
              {deepest.title} is the longest record here
            </h2>
            <p className="small-print mt-4 max-w-[64ch]">
              {deepest.challenges?.length ?? 0} failure modes,{' '}
              {deepest.features?.length ?? 0} features and {deepest.roadmap?.length ?? 0}{' '}
              roadmap items, each set as a numbered clause with the mechanism that closed it.
            </p>

            <div className="mt-8 flex flex-wrap items-baseline gap-x-10 gap-y-4">
              <Link
                to={`/systems/${deepest.slug}`}
                className="text-[1.0625rem] text-ink transition-colors duration-200 ease-register hover:text-signal focus-visible:text-signal"
              >
                <span className="rule-in pb-1">Read {deepest.title}</span>
              </Link>
              <Link
                to="/contact"
                className="text-[1.0625rem] text-ink transition-colors duration-200 ease-register hover:text-signal focus-visible:text-signal"
              >
                <span className="rule-in pb-1">Send a brief</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      )}
    </GlobalLayout>
  );
}
