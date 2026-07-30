import { stackUsage } from '@/lib/derive';

/**
 * The stack, as evidence rather than assertion.
 *
 * A "skills" list is unfalsifiable — anyone can type React. This states how many
 * of the seven registered systems each technology is actually used on, derived
 * from the project data, so every entry is traceable to shipped work and the
 * ordering is a fact rather than a preference. React on all seven and Stripe on
 * three says something a badge grid cannot.
 *
 * Set as one dense ruled run of text on purpose: no icons, no proficiency bars,
 * no cards. A bar chart of self-assessed skill is the canonical portfolio tell.
 */
export default function StackEvidence({ projects, total }) {
  const usage = stackUsage(projects);
  if (usage.length === 0) return null;

  const systemCount = total ?? projects?.length ?? 0;

  return (
    <div className="mt-16 rule-t pt-8 md:mt-20">
      <div className="flex items-baseline justify-between gap-6">
        <h3 className="display-sub">Used on what</h3>
        <span className="folio shrink-0">{usage.length} technologies</span>
      </div>

      {/* A definition list: the technology is the term, the count of systems it
          appears on is the definition. Dotted leaders carry the eye across the
          gap the way a printed index does. */}
      <dl className="mt-8 grid gap-x-14 sm:grid-cols-2 lg:grid-cols-3">
        {usage.map(({ name, projectCount }) => {
          const isBackbone = systemCount > 0 && projectCount === systemCount;
          return (
            <div
              key={name}
              className="flex items-baseline gap-2 rule-b py-2.5"
            >
              <dt
                className="shrink-0 text-[0.9375rem]"
                style={{
                  color: isBackbone ? 'var(--ink)' : 'var(--ink-2)',
                  fontVariationSettings: isBackbone ? "'wdth' 100, 'wght' 600" : "'wdth' 100, 'wght' 400",
                }}
              >
                {name}
              </dt>
              {/* The leader. aria-hidden because a screen reader should hear
                  "React, 7 systems", not a row of full stops. */}
              <span
                aria-hidden="true"
                className="min-w-4 flex-1 translate-y-[-0.2em] border-b border-dotted border-rule"
              />
              <dd className="folio shrink-0" style={isBackbone ? { color: 'var(--signal)' } : undefined}>
                {projectCount} {projectCount === 1 ? 'system' : 'systems'}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
