import { facts, liveHost, NO_PUBLIC_URL } from '@/lib/derive';
import { PROJECT_SHOTS } from '@/lib/projectShots';

/**
 * The record ledger: the figures that describe this system, as a framed table.
 *
 * This file used to render project.status. Every project in the data carries
 * status 'active', so that section printed the word "Active" on all seven records
 * and told a visitor nothing they could not have assumed. It has been replaced by
 * the fields that actually differ between records — category, live host, and the
 * size of the record itself — every one of them counted by derive.js rather than
 * typed here. derive.test.mjs is what fails if status ever becomes meaningful.
 *
 * The cells are separated by a 1px grid gap over --rule rather than per-cell
 * borders, so the hairlines stay single-width at every breakpoint the column count
 * changes at, with no first-child exceptions to get wrong.
 */
export default function ProjectStatusBar({ project }) {
  const f = facts([project]);
  const host = liveHost(project);
  const shots = PROJECT_SHOTS[project.slug]?.length ?? 0;
  const pad = (n) => String(n).padStart(2, '0');

  const cells = [
    { label: 'Category', value: project.category ?? 'unfiled' },
    {
      label: 'Live at',
      value: host ?? NO_PUBLIC_URL,
      href: host ? project.url : null,
    },
    { label: 'Features', value: pad(f.features) },
    { label: 'Challenges', value: pad(f.challenges) },
    {
      label: 'Roadmap',
      value: pad(f.roadmapItems),
      note: f.inProgress > 0 ? `${f.inProgress} in progress` : null,
    },
    { label: 'Screenshots', value: pad(shots), note: shots === 0 ? 'none on file' : null },
  ];

  // The bottom padding is load-bearing: without it the table's own bottom border
  // and the top hairline of the next band stack into an unintended double rule.
  return (
    <div className="shell pb-12 md:pb-16">
      {/* The table carries no visible heading — it reads as a ledger directly
          under the masthead — so it needs a name of its own, or a screen reader
          reaches six unlabelled term/definition pairs with no context. */}
      <dl
        aria-label={`${project.title} — record figures`}
        className="grid grid-cols-2 gap-px border border-rule bg-rule md:grid-cols-3 lg:grid-cols-6"
      >
        {cells.map((cell) => (
          <div key={cell.label} className="bg-ground px-5 py-5">
            <dt className="folio">{cell.label}</dt>
            <dd className="mt-3 text-[1.0625rem] leading-tight text-ink">
              {cell.href ? (
                <a
                  href={cell.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rule-in pb-0.5 transition-colors duration-200 ease-register hover:text-signal focus-visible:text-signal"
                >
                  {cell.value}
                </a>
              ) : (
                cell.value
              )}
              {cell.note && <span className="small-print mt-1 block">{cell.note}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
