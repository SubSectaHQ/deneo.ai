/**
 * The clauses that carry the actual engineering.
 *
 * These are the best content on the site — "two buyers selecting the same seat
 * simultaneously", "Stripe webhook delivery is not guaranteed", "when two offline
 * devices scan the same ticket and both sync" — and they were previously set at
 * 14px inside amber-tinted boxes, smaller than the feature blurbs beside them.
 * Here they get the widest measure, the largest sub-heading, and a sub-clause
 * number of their own (04.1, 04.2 …) so they read as the substance of the record.
 *
 * Each desc in the data is written as failure-then-fix in one paragraph. Setting
 * those two halves apart is worth doing, so splitClause() finds the boundary —
 * but only when it can find it honestly. When it cannot, the paragraph is set
 * whole and unlabelled rather than being cut at a guess, because a "RESOLUTION"
 * label over a sentence that resolves nothing is a fabricated claim.
 */

/**
 * The remediation verbs that actually open the fix sentence across all 13
 * challenges in the data. A sentence starting with one of these is the point
 * where the clause turns from failure to fix.
 */
const RESOLUTION_OPENER =
  /^(solved|built|implemented|added|moved|enforced|introduced|replaced|rewrote|switched|split|removed|cached|queued)\b/i;

const SENTENCE = /[^.!?]+[.!?]+(?:\s+|$)/g;

/**
 * @returns {{failure: string, resolution: string} | null}
 * Offsets are used rather than re-joining the matched sentences, so a desc with a
 * trailing fragment or unusual punctuation can never lose text on the way through.
 */
export function splitClause(desc) {
  const text = String(desc ?? '');
  const sentences = text.match(SENTENCE);
  if (!sentences || sentences.length < 2) return null;

  let at = sentences.findIndex((s, i) => i > 0 && RESOLUTION_OPENER.test(s.trim()));
  // A two-sentence clause is failure-then-fix even when the fix sentence opens
  // with its subject rather than a verb ("All image URLs are server-generated
  // signed links…"). Longer clauses are left whole unless a verb is found.
  if (at === -1) at = sentences.length === 2 ? 1 : -1;
  if (at === -1) return null;

  const offset = sentences.slice(0, at).reduce((n, s) => n + s.length, 0);
  const failure = text.slice(0, offset).trim();
  const resolution = text.slice(offset).trim();
  if (!failure || !resolution) return null;

  return { failure, resolution };
}

export default function ChallengeList({ challenges = [], id, num }) {
  if (challenges.length === 0) return null;

  return (
    <section id={id} className="register-section md:scroll-mt-12" aria-labelledby={`${id}-heading`}>
      <div className="shell grid gap-y-6 py-12 md:grid-cols-[var(--rail)_minmax(0,1fr)] md:gap-x-8 md:py-20">
        <span className="folio folio-signal md:pt-2">{num}</span>

        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            {/* The one section heading set a step larger than the rest. Every other
                clause heading is .display-sub, so the size itself says where the
                substance of the record is, and the clause titles below can stay at
                .display-sub without competing with it. */}
            <h2 id={`${id}-heading`} className="display-section">
              What was hard
            </h2>
            <span className="folio shrink-0">
              {String(challenges.length).padStart(2, '0')} clauses
            </span>
          </div>

          <ol className="mt-8 md:mt-10">
            {challenges.map((c, i) => {
              const parts = splitClause(c.desc);
              return (
                <li
                  key={c.title ?? i}
                  className="grid gap-y-3 rule-t py-8 md:grid-cols-[var(--rail)_minmax(0,1fr)] md:gap-x-8 md:py-10"
                >
                  <span className="folio md:pt-2">
                    {num}.{i + 1}
                  </span>

                  <div className="min-w-0 max-w-[66ch]">
                    <h3 className="display-sub">{c.title}</h3>

                    {parts ? (
                      <dl className="mt-6 space-y-6">
                        <div>
                          <dt className="folio">Failure mode</dt>
                          <dd className="mt-2 text-[1.0625rem] leading-[1.7] text-ink-2">
                            {parts.failure}
                          </dd>
                        </div>
                        <div>
                          <dt className="folio folio-signal">Resolution</dt>
                          <dd className="mt-2 text-[1.0625rem] leading-[1.7] text-ink">
                            {parts.resolution}
                          </dd>
                        </div>
                      </dl>
                    ) : (
                      <p className="mt-6 text-[1.0625rem] leading-[1.7] text-ink-2">{c.desc}</p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
