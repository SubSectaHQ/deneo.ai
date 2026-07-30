/**
 * TechBadge — one entry in a stack list.
 *
 * The old version carried a hardcoded map of fourteen brand hex values (React
 * cyan, PostgreSQL blue, Firebase amber…) and tinted each label with its vendor's
 * colour. Two problems: it smuggled a fifteen-colour palette into a system with
 * one accent, and it turned a list of evidence into a row of logos-without-logos
 * where the loudest colour won regardless of how much of the register used it.
 *
 * What actually distinguishes one entry from another is how many of the seven
 * systems run it. Pass `count` from derive.stackUsage() and the badge states it;
 * the number is the emphasis, so no colour has to be.
 */
export default function TechBadge({ tech, count, as: Tag = 'span', className = '' }) {
  if (!tech) return null;

  return (
    <Tag
      className={`inline-flex items-baseline gap-2 border border-rule px-2.5 py-1.5 transition-colors duration-150 ease-register hover:border-rule-strong ${className}`}
    >
      <span className="folio text-ink-2">{tech}</span>
      {/* Only shown when a count was supplied — a bare "×1" on every row would be
          noise, but it is the honest label when one project uses it. */}
      {typeof count === 'number' && (
        <span className="folio folio-signal">
          <span aria-hidden="true">×</span>
          <span className="sr-only"> used by </span>
          {count}
        </span>
      )}
    </Tag>
  );
}
