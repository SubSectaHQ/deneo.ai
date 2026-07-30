import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { seedProjects } from '@/lib/content';
import { facts, liveHost } from '@/lib/derive';
import StackEvidence from '@/components/sections/StackEvidence';

/**
 * The failure log — the home page's one deep proof section.
 *
 * It replaces six sections that asserted competence (a services grid, an icon
 * grid of "interface primitives", a set of engineering aphorisms and a generic
 * Visitor→Server→Storage diagram). None of them contained a fact. This one is
 * nothing but facts: three named failures out of the thirteen written up across
 * the register, each with the mechanism that actually fixed it and a link to the
 * system it happened in.
 *
 * The prose below is an expansion of specific `challenges` entries in the
 * project data, not free invention — `sources` names the entries it came from,
 * and the DEV check further down warns if the data no longer contains them, so
 * the copy cannot quietly become unsourced.
 */

const CASES = [
  {
    slug: 'ticketing-os',
    sources: ['Concurrent seat locking', 'Mobile checkout performance'],
    title: 'Two buyers can select the same seat at once',
    failure:
      'Seat state lives in a local reducer that reconciles selectively against the server, because re-rendering the whole map on every tap was too slow on a phone. That optimism is the bug: two buyers who tap the same seat in the same second are both told yes, and the second payment to land has nowhere to put its ticket.',
    fix:
      'Selecting a seat takes a PostgreSQL advisory lock keyed to that seat, held on the server rather than in the client’s optimistic copy. The lock has a TTL and releases if payment does not complete inside it, so an abandoned checkout hands the seat back to the map instead of stranding it.',
    mechanism: 'PostgreSQL advisory lock · seat-keyed · TTL release on abandoned checkout',
  },
  {
    slug: 'ticketing-os',
    sources: ['Payment failure recovery'],
    title: 'Stripe does not guarantee the webhook arrives',
    failure:
      'Ticket issuance depends on Stripe telling the server the payment succeeded. Stripe retries delivery but does not promise it, and the failure mode is a buyer who has been charged and has no ticket in their inbox.',
    fix:
      'Confirmation is idempotent and reached from two directions: the webhook when it arrives, and a polling reconcile against Stripe’s own payment state when it does not. Whichever path gets there first issues the ticket, and the other finds the work already done.',
    mechanism: 'Idempotent confirmation handler · webhook receipt + polling reconcile',
  },
  {
    slug: 'caniscan',
    sources: ['Conflict resolution on sync', 'Dataset freshness'],
    title: 'Two scanners accept the same ticket while offline',
    failure:
      'Venue wifi is at its worst exactly when the doors open, so scans are validated against an attendee list a service worker has cached on the device and recorded in IndexedDB. Offline, a scanner on the north door cannot see the one on the south door, so both will accept the same QR code.',
    fix:
      'Each device drains its queue on reconnect into a server-side constraint that accepts only the first write for a ticket and rejects the rest — the database settles the duplicate, not whichever device happened to reconnect first. A delta endpoint returns only records changed since that device’s cache timestamp, so a ticket bought after the doors opened still scans.',
    mechanism: 'Service worker cache · IndexedDB queue · first write wins, server-side',
  },
];

/** "CANITICK.IT and CANISCAN" — the systems these clauses came from, never typed. */
function nameSystems(titles) {
  if (titles.length < 2) return titles[0] ?? '';
  return `${titles.slice(0, -1).join(', ')} and ${titles[titles.length - 1]}`;
}

/* The clause grid and the prose pair are shared with the column header row, so
   the header labels stay aligned with the columns they name. */
const ROW = 'gap-x-8 gap-y-5 lg:grid-cols-[var(--rail)_minmax(0,1fr)]';
const PAIR = 'gap-y-7 lg:grid-cols-2 lg:gap-x-0';

function Clause({ entry, project, index }) {
  const host = liveHost(project);

  return (
    <li className="group relative rule-t">
      {/* Vertical signal rule at the clause edge. Transform-only, and driven by
          focus-within as well as hover so keyboard users get the same state. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 top-0 w-px origin-top scale-y-0 bg-signal transition-transform duration-300 ease-register group-hover:scale-y-100 group-focus-within:scale-y-100"
      />

      <div className={`grid ${ROW} py-10 md:py-14`}>
        <span
          aria-hidden="true"
          className="font-mono text-[1.625rem] leading-none tabular-nums text-ink-3 transition-colors duration-300 ease-register group-hover:text-signal group-focus-within:text-signal"
        >
          {String(index + 1).padStart(2, '0')}
        </span>

        <div>
          <div className="flex flex-col gap-3 pb-7 md:flex-row md:items-baseline md:justify-between md:gap-8">
            <h3 className="display-sub max-w-[34ch]">{entry.title}</h3>
            <p className="folio shrink-0 md:text-right">
              <Link
                to={`/systems/${project.slug}`}
                className="rule-in text-ink-2 transition-colors duration-200 hover:text-ink focus-visible:text-ink"
              >
                {project.title}
              </Link>
              {host && <span className="text-ink-3"> · {host}</span>}
            </p>
          </div>

          <div className={`grid ${PAIR}`}>
            <div className="lg:pr-10">
              <span className="folio mb-3 block lg:hidden">Failure</span>
              <p className="text-[1.0625rem] leading-relaxed text-ink">{entry.failure}</p>
            </div>

            <div className="lg:rule-l lg:pl-10">
              <span className="folio mb-3 block lg:hidden">Fix</span>
              <p className="text-[1.0625rem] leading-relaxed text-ink-2">{entry.fix}</p>
              <p className="folio mt-5 leading-relaxed">{entry.mechanism}</p>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function HowItBroke({ projects }) {
  const list = projects?.length ? projects : seedProjects();
  const bySlug = useMemo(() => new Map(list.map((p) => [p.slug, p])), [list]);
  const f = useMemo(() => facts(list), [list]);

  // The prose above quotes named challenge entries. If the data stops carrying
  // them, this copy is no longer sourced and somebody needs to know at once.
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    for (const c of CASES) {
      const titles = (bySlug.get(c.slug)?.challenges ?? []).map((x) => x.title);
      const missing = c.sources.filter((t) => !titles.includes(t));
      if (missing.length) {
        console.warn(`<HowItBroke> ${c.slug}: no longer in the data — ${missing.join(', ')}`);
      }
    }
  }, [bySlug]);

  const cases = CASES.filter((c) => bySlug.has(c.slug));
  if (cases.length === 0) return null;

  const systemsNamed = nameSystems([...new Set(cases.map((c) => bySlug.get(c.slug).title))]);

  return (
    <section className="register-section" aria-labelledby="failures-heading">
      <div className="shell py-16 md:py-24">
        <div className="flex items-baseline justify-between gap-6">
          <h2 id="failures-heading" className="display-section max-w-[24ch]">
            What broke in {systemsNamed}, and what fixed it
          </h2>
          <span className="folio shrink-0">
            {String(cases.length).padStart(2, '0')} of {f.challenges} logged
          </span>
        </div>

        <p className="lede mt-8 max-w-[62ch]">
          The {f.systems} systems in the register carry {f.challenges} written-up failures between
          them. The {cases.length} below are the ones that decided an architecture rather than an
          interface, and each links to the system it happened in.
        </p>

        {/* Column header, stated once. Repeating "failure / fix" on every clause
            would be wallpaper; below lg the columns stack and each clause labels
            its own halves instead. */}
        <div className={`mt-14 hidden pb-3 lg:grid ${ROW}`} aria-hidden="true">
          <span />
          <div className={`grid ${PAIR}`}>
            <span className="folio lg:pr-10">The failure</span>
            <span className="folio lg:pl-10">The fix, and the mechanism</span>
          </div>
        </div>

        {/* Each clause carries its own top rule, so the list only needs to close
            itself at the foot. */}
        <ol className="mt-14 rule-b lg:mt-0">
          {cases.map((entry, i) => (
            <Clause
              key={`${entry.slug}-${entry.title}`}
              entry={entry}
              project={bySlug.get(entry.slug)}
              index={i}
            />
          ))}
        </ol>

        <StackEvidence projects={list} />
      </div>
    </section>
  );
}
