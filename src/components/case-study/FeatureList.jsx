/**
 * The feature schedule, set as a definition list.
 *
 * Previously a three-up grid of bordered cards with a min-height, which forced
 * six items of wildly different length into six identical rectangles and left
 * ragged dead space in every one. A schedule of term-and-definition is what this
 * content actually is, so it is set as a <dl>: term in the left column, its
 * definition ranged beside it, rows separated by a dotted leader rule.
 *
 * The dots are the only place in the register where a rule is not solid. They
 * mark this list as a schedule rather than a sequence of clauses — the numbered
 * challenge clauses above it use solid hairlines.
 */
export default function FeatureList({ features = [], id, num }) {
  if (features.length === 0) return null;

  return (
    <section id={id} className="register-section md:scroll-mt-12" aria-labelledby={`${id}-heading`}>
      <div className="shell grid gap-y-6 py-12 md:grid-cols-[var(--rail)_minmax(0,1fr)] md:gap-x-8 md:py-20">
        <span className="folio folio-signal md:pt-2">{num}</span>

        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <h2 id={`${id}-heading`} className="display-sub">
              Features
            </h2>
            <span className="folio shrink-0">{String(features.length).padStart(2, '0')} entries</span>
          </div>

          <dl className="mt-8 border-t border-dotted border-rule-strong md:mt-10">
            {features.map((f, i) => (
              <div
                key={f.title ?? i}
                className="grid gap-x-8 gap-y-1 border-b border-dotted border-rule-strong py-5 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)]"
              >
                <dt className="flex items-baseline gap-3">
                  <span className="folio shrink-0">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-ink wd-normal text-[1.0625rem] leading-snug">{f.title}</span>
                </dt>
                <dd className="max-w-[62ch] text-[0.9375rem] leading-relaxed text-ink-2 md:pt-0.5">
                  {f.desc}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
