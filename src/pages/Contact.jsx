import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import GlobalLayout from '@/components/layout/GlobalLayout';
import PremiumContactForm from '@/components/contact/PremiumContactForm';
import { seedProjects, trackPageView } from '@/lib/content';
import { facts } from '@/lib/derive';
import { useSeo } from '@/lib/seo';
import { CONTACT_EMAIL } from '@/lib/contact';

/**
 * THE ENQUIRY PAGE.
 *
 * What was here: "Let's start building." with "building." set in a blue-to-cyan
 * gradient clipped onto the text, floating over two blurred colour blobs. The
 * headline would have been equally true on any developer's site, which is exactly
 * the failure mode this rebuild exists to remove.
 *
 * Every figure below is derived. The named systems and the clauses describing them
 * are looked up by slug, so if a project leaves the register its sentence leaves
 * the page with it rather than becoming a claim about work that is no longer there.
 */



/* Written against real entries in projectSeedData.js. The clause is the sentence;
   the title beside it is read out of the data, never typed. */
const OPENERS = [
  { slug: 'ticketing-os', clause: 'takes the money and issues the ticket' },
  { slug: 'caniscan', clause: 'gets people through the door when the venue wifi has given up' },
  { slug: 'chookshed-studios', clause: 'runs a photography studio from booking to final file' },
];

const ORDINALS = [
  'zeroth', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth',
  'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth',
];
const ordinal = (n) => ORDINALS[n] ?? `number ${n}`;

export default function Contact() {
  const list = useMemo(() => seedProjects(), []);
  const f = useMemo(() => facts(list), [list]);

  // Slug lookup rather than typed titles: a project that leaves the data takes its
  // clause out of the lede with it instead of leaving a claim behind.
  const openers = useMemo(
    () =>
      OPENERS.map((o) => ({ ...o, project: list.find((p) => p.slug === o.slug) }))
        .filter((o) => o.project),
    [list],
  );

  useSeo({
    title: 'Enquiry',
    description:
      `Send a brief to the person who built all ${f.systems} systems in the register — ` +
      `CANITICK.IT, CANISCAN and ${f.systems - 2} more, ${f.liveDomains} of them live on ` +
      'their own domain.',
    path: '/contact',
  });

  useEffect(() => {
    trackPageView('/contact');
  }, []);

  return (
    <GlobalLayout>
      {/* ── Masthead ─────────────────────────────────────────────────────── */}
      <header className="shell pb-14 pt-28 md:pb-20 md:pt-36">
        <div className="rule-b flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pb-3">
          <p className="folio">Enquiry</p>
          <p className="folio">
            {String(f.systems).padStart(2, '0')} systems
            <span className="px-2" aria-hidden="true">·</span>
            {String(f.liveDomains).padStart(2, '0')} live domains
            <span className="px-2" aria-hidden="true">·</span>
            {String(f.inProgress).padStart(2, '0')} in progress
          </p>
        </div>

        {/* Capped at 3.5rem rather than the .display-hero ceiling of 9rem, for the
            same reason the systems index is: the home masthead is the only place
            type is set at full size, and a contact page shouting louder than the
            front door would be the wrong order of importance. */}
        <h1
          className="display-hero mt-6 break-words"
          style={{ fontSize: 'clamp(2rem, 5.5vw, 3.5rem)' }}
        >
          Tell me what the {ordinal(f.systems + 1)} system has to do.
        </h1>

        <div className="mt-8 grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
          <p className="lede">
            The register already holds {f.systems}.{' '}
            {openers.map((o, i) => (
              <span key={o.slug}>
                {i > 0 && (i === openers.length - 1 ? ', and ' : ', ')}
                <span className="text-ink">{o.project.title}</span> {o.clause}
              </span>
            ))}
            .
          </p>

          <p className="small-print max-w-[54ch]">
            {f.liveDomains} of the {f.systems} run on their own domain, and all{' '}
            {f.challenges} of the engineering failures behind them are written up under /systems.
            This form goes to the person who wrote both the code and those write-ups, and the
            reply comes back from the same desk.
          </p>
        </div>
      </header>

      {/* ── The docket, and the notes that go with it ─────────────────────── */}
      <div className="register-section">
        <div className="shell grid gap-16 py-16 md:py-20 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-20">
          <PremiumContactForm />

          <aside aria-labelledby="notes-heading" className="lg:pt-2">
            <h2 id="notes-heading" className="folio">Notes on this form</h2>

            <dl className="mt-8">
              <div className="rule-t py-6">
                <dt className="folio">Direct</dt>
                <dd className="mt-3">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="rule-in text-[0.9375rem] text-ink transition-colors duration-200 hover:text-signal"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <p className="small-print mt-3">
                    Reaches the same person the docket does. Nothing about the form is required —
                    a plain email carrying the same five answers works identically.
                  </p>
                </dd>
              </div>

              {/* Stating exactly what the form does with the data is both an honest
                  disclosure and the most on-brand thing this page can say: it is a
                  description of the schema it writes into. */}
              <div className="rule-t py-6">
                <dt className="folio">What is stored</dt>
                <dd className="small-print mt-3">
                  Five columns — name, email, organisation, project type, brief — written as one row
                  in the Postgres <code className="font-mono text-ink-2">inquiries</code> table. The
                  status and notes columns are admin-only and the row-level security policy rejects
                  any client that tries to set them. Nothing is forwarded to a CRM and there is no
                  mailing list attached.
                </dd>
              </div>

              <div className="rule-t rule-b py-6">
                <dt className="folio">Capacity</dt>
                <dd className="small-print mt-3">
                  I take a small number of builds at a time, and{' '}
                  {f.inProgress} roadmap items across the register are in progress right now with{' '}
                  {f.planned} more queued behind them. If the timing is wrong I will say so in the
                  reply rather than in six weeks.
                </dd>
              </div>
            </dl>

            <p className="mt-8">
              <Link
                to="/systems"
                className="rule-in text-[0.9375rem] text-ink-2 transition-colors duration-200 hover:text-ink"
              >
                {f.systems} write-ups, {f.challenges} named failures
              </Link>
            </p>
          </aside>
        </div>
      </div>
    </GlobalLayout>
  );
}
