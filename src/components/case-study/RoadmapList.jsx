import { facts } from '@/lib/derive';

/**
 * The roadmap — and the only place on the site where a status marker is allowed.
 *
 * Project status is 'active' on all seven records, so a project status glyph
 * states the same word seven times. Roadmap status does not: across the register
 * it splits 12 planned to 3 in progress, and within a record it separates the
 * work that is underway from the work that is only intended. A two-state marker
 * here carries information, so here is where it is spent.
 *
 * Filled square = in progress. Hollow square = planned. Anything else that
 * arrives from the database keeps its own label and the hollow marker rather than
 * being silently folded into 'planned'.
 */
const LABELS = { in_progress: 'In progress', planned: 'Planned', completed: 'Completed' };

const labelFor = (status) => LABELS[status] ?? String(status ?? 'unstated').replace(/_/g, ' ');

export default function RoadmapList({ roadmap = [], id, num }) {
  if (roadmap.length === 0) return null;

  const { inProgress, planned } = facts([{ roadmap }]);

  // In-progress first: what is actually being worked on is the more informative
  // half of this list. Array.prototype.sort is stable, so the authored order is
  // preserved inside each group.
  const ordered = [...roadmap].sort(
    (a, b) => Number(b.status === 'in_progress') - Number(a.status === 'in_progress'),
  );

  return (
    <section id={id} className="register-section md:scroll-mt-12" aria-labelledby={`${id}-heading`}>
      <div className="shell grid gap-y-6 py-12 md:grid-cols-[var(--rail)_minmax(0,1fr)] md:gap-x-8 md:py-20">
        <span className="folio folio-signal md:pt-2">{num}</span>

        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <h2 id={`${id}-heading`} className="display-sub">
              Roadmap
            </h2>
            <span className="folio shrink-0">
              {inProgress} in progress · {planned} planned
            </span>
          </div>

          <ul className="mt-8 rule-t md:mt-10">
            {ordered.map((item, i) => {
              const active = item.status === 'in_progress';
              return (
                <li
                  key={item.title ?? i}
                  className="grid grid-cols-[0.5rem_minmax(0,1fr)] items-start gap-x-4 gap-y-2 rule-b py-5 md:grid-cols-[0.5rem_minmax(0,1fr)_8rem] md:gap-x-6"
                >
                  <span
                    aria-hidden="true"
                    className={`mt-2 block h-2 w-2 shrink-0 ${
                      active ? 'bg-signal' : 'border border-rule-strong'
                    }`}
                  />

                  <div className="min-w-0">
                    <h3 className={`text-[1.0625rem] leading-snug ${active ? 'text-ink' : 'text-ink-2'}`}>
                      {item.title}
                    </h3>
                    {item.desc && (
                      <p className="mt-1 max-w-[60ch] text-[0.9375rem] leading-relaxed text-ink-3">
                        {item.desc}
                      </p>
                    )}
                  </div>

                  <span
                    className={`folio col-start-2 md:col-start-3 md:pt-1 md:text-right ${
                      active ? 'folio-signal' : ''
                    }`}
                  >
                    {labelFor(item.status)}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
