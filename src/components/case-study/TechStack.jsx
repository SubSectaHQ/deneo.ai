import { facts, stackUsage } from '@/lib/derive';

/**
 * The stack, set as a ruled list with its reach across the register.
 *
 * A bordered pill per technology says only "React exists". The count beside each
 * name is the part a reader can act on: PostgreSQL carrying six of the seven
 * systems is evidence of depth in one thing, and a technology that appears here
 * and nowhere else says the opposite — both are facts, and both come from
 * stackUsage() rather than from a claim typed into this file.
 *
 * Ordered by reach, so the load-bearing technologies sort to the top.
 */
export default function TechStack({ techStack = [], id, num }) {
  if (techStack.length === 0) return null;

  const usage = new Map(stackUsage().map((s) => [s.name, s.projectCount]));
  const total = facts().systems;

  const rows = [...techStack]
    .map((name) => ({ name, projectCount: usage.get(name) ?? null }))
    .sort((a, b) => (b.projectCount ?? 0) - (a.projectCount ?? 0) || a.name.localeCompare(b.name));

  return (
    <section id={id} className="register-section md:scroll-mt-12" aria-labelledby={`${id}-heading`}>
      <div className="shell grid gap-y-6 py-12 md:grid-cols-[var(--rail)_minmax(0,1fr)] md:gap-x-8 md:py-20">
        <span className="folio folio-signal md:pt-2">{num}</span>

        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <h2 id={`${id}-heading`} className="display-sub">
              Stack
            </h2>
            <span className="folio shrink-0">{String(rows.length).padStart(2, '0')} entries</span>
          </div>

          <ul className="mt-8 rule-t md:mt-10">
            {rows.map(({ name, projectCount }) => (
              <li
                key={name}
                className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 rule-b py-4"
              >
                <span className="wd-normal text-[1.0625rem] text-ink">{name}</span>
                {projectCount !== null && (
                  <span className="small-print">
                    {projectCount === 1
                      ? 'this system only'
                      : `${projectCount} of ${total} systems`}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
