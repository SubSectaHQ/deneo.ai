import { stackUsage } from '@/lib/derive';

/**
 * The colophon — the stack stated as evidence rather than as a skill.
 *
 * A skills list is unfalsifiable: anyone can type React. This states how many of
 * the registered systems each technology is actually carried by, counted from the
 * project data, so every entry is traceable to shipped work and the ordering is a
 * fact rather than a preference. React on all seven and Stripe on three says
 * something a badge grid cannot.
 *
 * Deliberately one dense wrapping run of text, hairline-separated: no icons, no
 * proficiency bars, no cards. A bar chart of self-assessed skill is the canonical
 * portfolio tell, and a three-column list of technology names is the same tell
 * with the bars removed.
 */

/** "React on 7 of 7, Node.js on 6, PostgreSQL on 6" — built from the counts, never typed. */
function summarise(usage, systemCount) {
  return usage
    .slice(0, 3)
    .map(({ name, projectCount }) => `${name} on ${projectCount} of ${systemCount}`)
    .join(', ');
}

export default function StackEvidence({ projects }) {
  const usage = stackUsage(projects);
  const systemCount = projects?.length ?? 0;
  if (usage.length === 0 || systemCount === 0) return null;

  return (
    <div className="mt-16 rule-t pt-8 md:mt-24">
      <div className="flex items-baseline justify-between gap-6">
        {/* The heading is itself a count. Nothing here is a claim about ability. */}
        <h3 className="display-sub max-w-[30ch]">{summarise(usage, systemCount)}</h3>
        <span className="folio shrink-0">{usage.length} in use</span>
      </div>

      {/* A definition list set as running text rather than as rows: the term and
          its count share a baseline and the whole set wraps like a colophon.
          Each group is a dt/dd pair inside a div — the only wrapper a <dl> is
          allowed — and the separator is that div's left rule rather than a "·"
          glyph, so it stays a true hairline and adds no element to the tree. */}
      <dl className="mt-7 flex flex-wrap items-baseline gap-y-3">
        {usage.map(({ name, projectCount }, i) => {
          const isBackbone = projectCount === systemCount;
          return (
            <div
              key={name}
              className={`flex items-baseline gap-1.5 pr-4 ${i > 0 ? 'rule-l pl-4' : ''}`}
            >
              <dt
                className="text-[0.9375rem]"
                style={{
                  color: isBackbone ? 'var(--ink)' : 'var(--ink-2)',
                  fontVariationSettings: isBackbone
                    ? "'wdth' 100, 'wght' 650"
                    : "'wdth' 100, 'wght' 400",
                }}
              >
                {name}
              </dt>
              <dd className="folio" style={isBackbone ? { color: 'var(--signal)' } : undefined}>
                {projectCount}
              </dd>
            </div>
          );
        })}
      </dl>

      <p className="small-print mt-5">
        Counted from the {systemCount} systems in the register above. The figure after each name is
        the number of them it is used on.
      </p>
    </div>
  );
}
