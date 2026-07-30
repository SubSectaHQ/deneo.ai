/**
 * SectionHeading — the one section header in the system.
 *
 * There were two: this file and components/ds/SectionHeader.jsx. They took
 * different props, set different type, and animated differently, which is the
 * mechanical reason the old site's sections never lined up with each other.
 * ds/SectionHeader is deleted; this is the survivor.
 *
 * It sets the register's header row: a hanging folio number in the rail, the
 * heading, an optional right-aligned count, and an optional lede. That is exactly
 * the arrangement the case-study sections (ChallengeList, RoadmapList, TechStack)
 * already hand-build, so adopting this changes nothing visually and stops the
 * next section from inventing a fourth variant.
 *
 * No entrance animation. The previous version fired a whileInView fade-up on
 * every heading on every page, which is motion that no user asked for and that
 * delays the one thing a reader is trying to reach.
 *
 * Props
 *   num      folio marker for the rail — '03', 'A', anything short
 *   title    the heading text
 *   id       anchor id; the heading itself gets `${id}-heading` for aria-labelledby
 *   meta     right-aligned mono fact (a derived count, a hostname). Never a status.
 *   lede     one supporting sentence
 *   as       'h2' (default) or 'h3' — headings must descend in order
 *   size     'sub' (default, .display-sub) or 'section' (.display-section)
 */
export default function SectionHeading({
  num,
  title,
  id,
  meta,
  lede,
  as: Tag = 'h2',
  size = 'sub',
  className = '',
}) {
  return (
    <div
      className={`grid gap-y-4 md:grid-cols-[var(--rail)_minmax(0,1fr)] md:gap-x-8 ${className}`}
    >
      {/* The rail column is always present on desktop so headings align down the
          page whether or not a given section is numbered. */}
      <span className="folio folio-signal md:pt-2">{num}</span>

      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <Tag
            id={id ? `${id}-heading` : undefined}
            className={size === 'section' ? 'display-section' : 'display-sub'}
          >
            {title}
          </Tag>
          {meta && <span className="folio shrink-0">{meta}</span>}
        </div>

        {lede && <p className="lede mt-5">{lede}</p>}
      </div>
    </div>
  );
}
