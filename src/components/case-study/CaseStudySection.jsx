/**
 * One numbered clause of the record.
 *
 * The folio rail is the clause-numbering column: the number hangs to the left of
 * the heading exactly as it would in a printed specification, and the anchor id
 * lets the contents strip at the top of the document address it.
 *
 * Body copy is held at 64ch. The previous version ran prose the full width of a
 * 5xl container, which is ~110 characters — roughly twice a comfortable measure.
 *
 * No scroll-triggered entrance. Every section of the old case study faded up on
 * view, which on a 5,000px document means the reader is never once looking at
 * settled type.
 */
/**
 * md:scroll-mt-12 is on every clause in this document, not just this one: html
 * sets scroll-padding-top: 4.5rem for the sticky masthead alone, and from md up
 * the contents strip sticks beneath it and eats another ~46px. Without the extra
 * margin an anchor from the contents strip lands the heading underneath the strip
 * that was just clicked.
 */
export default function CaseStudySection({ id, num, heading, meta, children, className = '' }) {
  return (
    <section id={id} className="register-section md:scroll-mt-12" aria-labelledby={`${id}-heading`}>
      <div className="shell grid gap-y-6 py-12 md:grid-cols-[var(--rail)_minmax(0,1fr)] md:gap-x-8 md:py-20">
        <span className="folio folio-signal md:pt-2">{num}</span>

        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <h2 id={`${id}-heading`} className="display-sub">
              {heading}
            </h2>
            {meta && <span className="folio shrink-0">{meta}</span>}
          </div>

          <div className={`mt-6 md:mt-8 ${className}`}>{children}</div>
        </div>
      </div>
    </section>
  );
}
