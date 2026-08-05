import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { submitInquiry, trackContactStart, trackContactSubmit } from '@/lib/content';
import { facts } from '@/lib/derive';
import { CONTACT_EMAIL } from '@/lib/contact';

/**
 * THE ENQUIRY DOCKET.
 *
 * What was here: a five-step conversational wizard inside a fake macOS terminal
 * window — traffic-light dots, a `$` prompt, `transmit_inquiry.sh`, emoji-labelled
 * project types, and a glassy cyan panel. One question at a time meant a visitor
 * could not see what they had already answered, could not go back without losing
 * the field they were on, and could not paste a brief and leave. This is the form
 * that gets the owner work; costume was the wrong trade.
 *
 * It is now one ruled docket: five numbered rows, every field visible and
 * editable at once, validated on submit and re-validated live afterwards so a
 * corrected field stops complaining as you fix it.
 *
 * The submit path is unchanged and deliberately so: submitInquiry() throws rather
 * than resolving on failure, so a rejected write can never render as a success.
 * When it does throw, the answers stay in the form and the same text is offered
 * as a pre-filled mailto — nobody is ever left holding a brief with nowhere to
 * put it.
 */



/**
 * The four values are pinned by a CHECK constraint on inquiries.project_type, and
 * content.js coerces anything it does not recognise to 'other'. The labels are
 * free to change; the values are not.
 */
const PROJECT_TYPES = [
  { value: 'event_tech', label: 'Ticketing, door access, live event operations' },
  { value: 'automation', label: 'Automation and internal tooling' },
  { value: 'ai_system', label: 'An AI-assisted system' },
  { value: 'other', label: 'Something else' },
];

/* Mirrors the slice in content.js submitInquiry — the server truncates at 5000,
   so the counter states the real ceiling rather than a decorative one. */
const MAX_BRIEF = 5000;
const MIN_BRIEF = 20;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY = { name: '', email: '', organisation: '', projectType: '', brief: '' };

/** Fields in the order they are asked, which is also the order errors are focused in. */
const ORDER = ['name', 'email', 'projectType', 'brief'];

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Enter the name a reply should be addressed to.';
  if (!v.email.trim()) e.email = 'Enter an email address, or a reply has nowhere to go.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'That address is missing an @ or a domain after it.';
  if (!v.projectType) e.projectType = 'Pick the closest one — "Something else" is a real answer.';
  if (!v.brief.trim()) e.brief = 'Describe what the system has to do.';
  else if (v.brief.trim().length < MIN_BRIEF) {
    e.brief = `At least ${MIN_BRIEF} characters — enough to name the system or the problem.`;
  }
  return e;
}

/**
 * Why the write failed, stated accurately. A single "something went wrong" would
 * hide the one case a visitor can act on: a build with no backend configured, where
 * retrying will fail forever and email is the only path that works.
 */
function failureCopy(err) {
  switch (err?.message) {
    case 'contact-not-configured':
      return 'This build has no enquiry store attached, so nothing was written and retrying will not help.';
    case 'invalid-inquiry':
      return 'The server rejected the brief before saving it.';
    default:
      return 'The enquiry did not save. Nothing was sent.';
  }
}

/** One numbered row of the docket. The number is decorative; the label carries the name. */
function DocketRow({ n, children }) {
  return (
    <div className="grid gap-x-8 gap-y-4 rule-t py-8 md:grid-cols-[var(--rail)_minmax(0,1fr)] md:py-9">
      <span aria-hidden="true" className="folio md:pt-2">{n}</span>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/* Shared so a text input and a textarea are unmistakably the same object: a
   recessed well with a hairline edge that goes signal under the cursor. The
   global focus-visible ring in index.css is left intact on top of it. */
const FIELD =
  'mt-4 block w-full border border-rule bg-ground-inset px-4 py-3 text-[1rem] text-ink ' +
  'transition-colors duration-200 ease-register hover:border-rule-strong focus:border-signal';

const LABEL = 'folio transition-colors duration-200 ease-register group-focus-within:text-signal';

const ERROR = 'mt-3 block text-[0.8125rem] leading-snug text-signal';

export default function PremiumContactForm() {
  const uid = useId();
  const f = facts();

  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [failure, setFailure] = useState(null);
  const [done, setDone] = useState(false);

  // Validation is silent until the first submit, then live: a field that is being
  // corrected should stop complaining while you correct it, not after you leave it.
  const submitted = useRef(false);
  const started = useRef(false);

  const refs = {
    name: useRef(null),
    email: useRef(null),
    projectType: useRef(null),
    brief: useRef(null),
  };
  const doneRef = useRef(null);
  const failureRef = useRef(null);

  const set = (field) => (event) => {
    const next = { ...values, [field]: event.target.value };
    setValues(next);
    if (!started.current) {
      started.current = true;
      trackContactStart();
    }
    if (submitted.current) setErrors(validate(next));
  };

  /**
   * The escape hatch. If the write fails, the visitor's own words are already
   * encoded into a mailto so the fallback costs them nothing to retype. Bodies are
   * clipped because mailto: URLs are length-limited in several mail clients and a
   * truncated draft is recoverable in a way a dropped one is not.
   */
  const mailtoHref = useMemo(() => {
    const lines = [
      values.name && `Name: ${values.name}`,
      values.organisation && `Organisation: ${values.organisation}`,
      values.projectType && `Type: ${PROJECT_TYPES.find((t) => t.value === values.projectType)?.label}`,
      '',
      values.brief,
    ].filter((l) => l !== undefined && l !== false && l !== null);
    const subject = values.name ? `Project brief — ${values.name}` : 'Project brief';
    const body = lines.join('\n').slice(0, 1500);
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [values]);

  const onSubmit = async (event) => {
    event.preventDefault();
    submitted.current = true;

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      // Send the caret to the first thing that is wrong, in reading order.
      refs[ORDER.find((k) => found[k])]?.current?.focus();
      return;
    }

    setSubmitting(true);
    setFailure(null);
    try {
      // Only these five fields are sent. `status` and `notes` are admin columns and
      // the row-level security policy rejects a client that tries to set them.
      await submitInquiry({
        name: values.name,
        email: values.email,
        organisation: values.organisation,
        projectType: values.projectType,
        brief: values.brief,
      });
      trackContactSubmit();
      setDone(true);
    } catch (err) {
      console.error('Inquiry submission failed', err);
      setFailure(err);
    } finally {
      setSubmitting(false);
    }
  };

  /**
   * Both outcomes replace or interrupt the thing the visitor was operating, so
   * both take focus. A live region alone announces the text but leaves the caret
   * on a control that no longer exists, and the next Tab starts again from the top
   * of the document.
   */
  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  useEffect(() => {
    if (failure) failureRef.current?.focus();
  }, [failure]);

  if (done) {
    return (
      <section aria-labelledby="enquiry-heading">
        {/* role="status" rather than alert: this is a completed action being
            confirmed, not an interruption. */}
        <div role="status" ref={doneRef} tabIndex={-1} className="rule-t rule-b py-12">
          <p className="folio folio-signal">Received</p>
          <h2 id="enquiry-heading" className="display-sub mt-5 break-words">
            Your brief is saved under {values.email}.
          </h2>
          <p className="mt-5 max-w-[52ch] text-[1.0625rem] leading-relaxed text-ink-2">
            I read every one of these myself — there is no triage queue and nobody else has the
            inbox. If you want to add to it, reply to{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="rule-in text-ink transition-colors duration-200 hover:text-signal"
            >
              {CONTACT_EMAIL}
            </a>{' '}
            and it reaches the same place.
          </p>
          <p className="mt-8">
            <Link
              to="/systems"
              className="rule-in text-[0.9375rem] text-ink-2 transition-colors duration-200 hover:text-ink"
            >
              Read the {f.systems} write-ups in the meantime
            </Link>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="enquiry-heading">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 id="enquiry-heading" className="display-sub max-w-[22ch]">
          Five questions, and I read the answers myself
        </h2>
        <span className="folio shrink-0">Docket 01 — 05</span>
      </div>

      <form onSubmit={onSubmit} noValidate className="mt-10 rule-b">
        <DocketRow n="01">
          <div className="group">
            <label htmlFor={`${uid}-name`} className={LABEL}>Your name</label>
            <input
              id={`${uid}-name`}
              ref={refs.name}
              type="text"
              name="name"
              autoComplete="name"
              maxLength={120}
              value={values.name}
              onChange={set('name')}
              aria-required="true"
              aria-invalid={errors.name ? 'true' : undefined}
              aria-describedby={errors.name ? `${uid}-name-err` : undefined}
              className={FIELD}
            />
            {errors.name && <span id={`${uid}-name-err`} className={ERROR}>{errors.name}</span>}
          </div>
        </DocketRow>

        <DocketRow n="02">
          <div className="group">
            <label htmlFor={`${uid}-email`} className={LABEL}>Email</label>
            <input
              id={`${uid}-email`}
              ref={refs.email}
              type="email"
              name="email"
              autoComplete="email"
              inputMode="email"
              maxLength={200}
              value={values.email}
              onChange={set('email')}
              aria-required="true"
              aria-invalid={errors.email ? 'true' : undefined}
              aria-describedby={errors.email ? `${uid}-email-err` : undefined}
              className={FIELD}
            />
            {errors.email && <span id={`${uid}-email-err`} className={ERROR}>{errors.email}</span>}
          </div>
        </DocketRow>

        <DocketRow n="03">
          <div className="group">
            <span className="flex flex-wrap items-baseline gap-x-3">
              <label htmlFor={`${uid}-org`} className={LABEL}>Organisation</label>
              <span className="folio opacity-60">optional</span>
            </span>
            <input
              id={`${uid}-org`}
              type="text"
              name="organisation"
              autoComplete="organization"
              maxLength={200}
              value={values.organisation}
              onChange={set('organisation')}
              className={FIELD}
            />
          </div>
        </DocketRow>

        <DocketRow n="04">
          {/* A fieldset rather than a div with role=radiogroup: native radios give
              arrow-key roving and a single tab stop for free, and the legend is the
              group's accessible name without any wiring. */}
          <fieldset
            className="group min-w-0"
            aria-invalid={errors.projectType ? 'true' : undefined}
            aria-describedby={errors.projectType ? `${uid}-type-err` : undefined}
          >
            <legend className={LABEL}>What kind of system</legend>
            <div className="mt-4 space-y-1">
              {PROJECT_TYPES.map((opt, i) => (
                /* The marker and the text are direct siblings of the input, not
                   nested inside a wrapper: peer-* compiles to a sibling combinator,
                   so a wrapper would silently break every checked and focus state. */
                <label key={opt.value} className="flex cursor-pointer items-start gap-3 py-2">
                  <input
                    ref={i === 0 ? refs.projectType : undefined}
                    type="radio"
                    name="projectType"
                    value={opt.value}
                    checked={values.projectType === opt.value}
                    onChange={set('projectType')}
                    className="peer sr-only"
                  />
                  {/* A filled square, not a dot: radius is 0 everywhere in this system. */}
                  <span
                    aria-hidden="true"
                    className="mt-[0.4375rem] h-2.5 w-2.5 shrink-0 border border-rule-strong transition-colors duration-150 ease-register peer-checked:border-signal peer-checked:bg-signal peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-signal peer-focus-visible:[outline-offset:3px]"
                  />
                  <span className="text-[0.9375rem] leading-relaxed text-ink-2 transition-colors duration-150 ease-register peer-checked:text-ink">
                    {opt.label}
                  </span>
                </label>
              ))}
            </div>
            {errors.projectType && (
              <span id={`${uid}-type-err`} className={ERROR}>{errors.projectType}</span>
            )}
          </fieldset>
        </DocketRow>

        <DocketRow n="05">
          <div className="group">
            <label htmlFor={`${uid}-brief`} className={LABEL}>The brief</label>
            <p id={`${uid}-brief-hint`} className="small-print mt-3 max-w-[58ch]">
              The most useful version names what must not go wrong before it names features —
              a seat sold to two buyers at once, a scanner that says yes to the same QR code at
              two doors, a payment that took the money and issued no ticket. Up to{' '}
              {MAX_BRIEF.toLocaleString('en-GB')} characters.
            </p>
            <textarea
              id={`${uid}-brief`}
              ref={refs.brief}
              name="brief"
              rows={8}
              maxLength={MAX_BRIEF}
              value={values.brief}
              onChange={set('brief')}
              aria-required="true"
              aria-invalid={errors.brief ? 'true' : undefined}
              aria-describedby={
                errors.brief ? `${uid}-brief-hint ${uid}-brief-err` : `${uid}-brief-hint`
              }
              className={`${FIELD} resize-y leading-relaxed`}
            />
            <span className="folio mt-3 block text-right" aria-hidden="true">
              {values.brief.length} / {MAX_BRIEF}
            </span>
            {errors.brief && <span id={`${uid}-brief-err`} className={ERROR}>{errors.brief}</span>}
          </div>
        </DocketRow>

        <div className="grid gap-x-8 gap-y-6 rule-t py-8 md:grid-cols-[var(--rail)_minmax(0,1fr)]">
          <span aria-hidden="true" className="folio md:pt-2">Send</span>
          <div className="min-w-0">
            {failure && (
              <div
                role="alert"
                ref={failureRef}
                tabIndex={-1}
                className="mb-7 border-l-2 border-signal pl-5"
              >
                <p className="folio folio-signal">Not saved</p>
                <p className="mt-3 max-w-[54ch] text-[0.9375rem] leading-relaxed text-ink">
                  {failureCopy(failure)} Your answers are still in the form below.
                </p>
                <p className="mt-3 max-w-[54ch] text-[0.9375rem] leading-relaxed text-ink-2">
                  Try again, or{' '}
                  <a
                    href={mailtoHref}
                    className="rule-in text-ink transition-colors duration-200 hover:text-signal"
                  >
                    send the same text to {CONTACT_EMAIL}
                  </a>{' '}
                  — the draft is already filled in for you.
                </p>
              </div>
            )}

            {/* Never disabled on incomplete input: a dead button explains nothing.
                It submits, validation runs, and the caret lands on what is wrong. */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <button
                type="submit"
                disabled={submitting}
                aria-busy={submitting || undefined}
                className="bg-signal px-8 py-4 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-[color:var(--ink-on-signal)] transition-colors duration-200 ease-register hover:bg-signal-hi disabled:cursor-not-allowed disabled:bg-ink-3"
              >
                {submitting ? 'Sending' : failure ? 'Try again' : 'Send the brief'}
              </button>

              <p className="small-print">
                Or write to{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="rule-in text-ink-2 transition-colors duration-200 hover:text-ink"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>

            {Object.keys(errors).length > 0 && (
              <p role="alert" className="mt-6 text-[0.8125rem] text-signal">
                {Object.keys(errors).length === 1
                  ? 'One answer needs fixing above.'
                  : `${Object.keys(errors).length} answers need fixing above.`}
              </p>
            )}
          </div>
        </div>
      </form>
    </section>
  );
}
