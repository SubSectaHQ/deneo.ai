import { Link } from 'react-router-dom';
import { seedProjects, trackCtaClick } from '@/lib/content';
import { facts } from '@/lib/derive';
import { CONTACT_EMAIL } from '@/lib/contact';

/**
 * THE CLOSING BLOCK.
 *
 * What was here: "Have a project worth building?" over a diagonal cyan-to-indigo
 * wash, a dense glowing grid, a gradient hairline, a white gradient pill button
 * with a white glow, and a magnetic-cursor wrapper. The heading was a question a
 * landing-page generator emits verbatim, and the section carried no fact at all.
 *
 * The replacement earns its place by being an availability notice. It states what
 * is currently open across the register — read out of the roadmap data, never
 * typed — which is simultaneously the evidence that the work is real and the
 * honest reason only a small number of new projects can start at once. If the
 * roadmap changes, this block changes with it.
 */



export default function PremiumCTASection({ projects }) {
  const list = projects?.length ? projects : seedProjects();
  const f = facts(list);

  // Every roadmap entry actually under way, paired with the system it belongs to.
  const inFlight = list.flatMap((p) =>
    (p.roadmap ?? [])
      .filter((r) => r.status === 'in_progress')
      .map((r) => ({ key: `${p.slug}-${r.title}`, project: p, item: r })),
  );

  const systemsTouched = new Set(inFlight.map((x) => x.project.slug)).size;

  const track = (target) => () => {
    // window.location is the only reliable page identity here: this block is shared
    // and the caller does not tell it which route it is sitting on.
    trackCtaClick(typeof window === 'undefined' ? '/' : window.location.pathname, target);
  };

  return (
    <section className="register-section" aria-labelledby="cta-heading">
      <div className="shell py-16 md:py-24">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <p className="folio">Availability</p>

            <h2 id="cta-heading" className="display-section mt-6 max-w-[20ch]">
              {inFlight.length > 0
                ? `Work is open on ${systemsTouched} of the ${f.systems} systems right now.`
                : `Nothing is mid-build across the ${f.systems} systems right now.`}
            </h2>

            <p className="lede mt-8 max-w-[56ch]">
              {inFlight.length > 0 ? (
                <>
                  That is the honest reason I take a small number of new builds at a time, with{' '}
                  {f.planned} further items queued behind the ones below. If yours is next, the
                  first message that helps most names what must not go wrong — a seat sold to two
                  buyers at once, a scanner saying yes to the same QR code at two doors — before it
                  names features.
                </>
              ) : (
                <>
                  All {f.roadmapItems} roadmap items across the register are queued rather than
                  under way, so there is room to start something. The first message that helps most
                  names what must not go wrong before it names features.
                </>
              )}
            </p>

            <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-5">
              <Link
                to="/contact"
                onClick={track('contact')}
                className="bg-signal px-8 py-4 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-[color:var(--ink-on-signal)] transition-colors duration-200 ease-register hover:bg-signal-hi"
              >
                Send a brief
              </Link>

              <p className="small-print">
                Or write to{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  onClick={track('email')}
                  className="rule-in text-ink-2 transition-colors duration-200 hover:text-ink"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </div>

          {/* The evidence column: the actual open items, each linking to the system
              it belongs to. A list of three real names beats any claim about pace. */}
          {inFlight.length > 0 && (
            <div className="lg:pt-1">
              <div className="rule-b flex items-baseline justify-between gap-4 pb-3">
                <p className="folio">In progress</p>
                <p className="folio">{String(inFlight.length).padStart(2, '0')} of {f.roadmapItems}</p>
              </div>

              <ul>
                {inFlight.map(({ key, project, item }) => (
                  <li key={key} className="rule-b">
                    <Link
                      to={`/systems/${project.slug}`}
                      className="group block py-5 transition-colors duration-200 ease-register"
                    >
                      <span className="folio block transition-colors duration-200 ease-register group-hover:text-signal group-focus-visible:text-signal">
                        {project.title}
                      </span>
                      <span className="mt-2.5 block text-[0.9375rem] leading-snug text-ink-2 transition-colors duration-200 ease-register group-hover:text-ink group-focus-visible:text-ink">
                        {item.title}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <p className="small-print mt-5">
                {f.planned} more planned, listed in full on each system's record.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
