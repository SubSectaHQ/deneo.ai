import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { submitInquiry, trackContactStart, trackContactSubmit } from '@/lib/content';
import { facts } from '@/lib/derive';
import { CONTACT_EMAIL } from '@/lib/contact';
import { CalendarDays, FileText } from 'lucide-react';

/**
 * The four values are pinned by a CHECK constraint on inquiries.project_type, and
 * content.js coerces anything it does not recognise to 'other'. The labels are
 * free to change; the values are not.
 */
const PROJECT_TYPES = [
  { value: 'other', label: 'Website, app or other' },
  { value: 'automation', label: 'Software, SMS & email automation' },
  { value: 'event_tech', label: 'Events & ticketing' },
  { value: 'ai_system', label: 'Custom AI integrations' },
];

/* Mirrors the slice in content.js submitInquiry — the server truncates at 5000,
   so the counter states the real ceiling rather than a decorative one. */
const MAX_BRIEF = 5000;
const MIN_BRIEF = 20;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY = { name: '', email: '', organisation: '', projectType: '', requestedAt: '', brief: '' };

/** Fields in the order they are asked, which is also the order errors are focused in. */
const ORDER = ['name', 'email', 'requestedAt', 'projectType', 'brief'];

// A datetime-local value contains no offset. Queensland uses UTC+10 year-round.
const brisbaneTime = ms => new Date(ms + 10 * 3600000).toISOString().slice(0, 16);
function instant(value) {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return NaN;
  const ms = Date.parse(value + ':00+10:00');
  return Number.isFinite(ms) && brisbaneTime(ms) === value ? ms : NaN;
}
function localTime(value) {
  const ms = instant(value);
  if (!Number.isFinite(ms)) return '';
  const local = new Intl.DateTimeFormat('en-AU', {
    weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', timeZoneName: 'short',
  });
  return local.resolvedOptions().timeZone === 'Australia/Brisbane' ? '' : local.format(ms);
}
function prefix(review, value) {
  return review ? `[Review: ${review}]\nRequested: ${value.replace('T', ' ')} Brisbane (AEST, UTC+10)\n\n` : '';
}
const briefLimit = review => MAX_BRIEF - prefix(review, '2000-01-01T00:00').length;

function validate(v, review) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please enter your name.';
  if (!v.email.trim()) e.email = 'Please enter an email address.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'That address is missing an @ or a domain after it.';
  if (review && !Number.isFinite(instant(v.requestedAt))) {
    e.requestedAt = 'Choose your preferred date and time in Brisbane.';
  } else if (review && instant(v.requestedAt) <= Date.now()) {
    e.requestedAt = 'Please choose a future time in Brisbane.';
  }
  if (!review && !v.projectType) e.projectType = 'Choose the closest project type.';
  if (!v.brief.trim()) e.brief = review ? 'Tell me what you’d like to review.' : 'Tell me what you’d like to build.';
  else if (v.brief.length > briefLimit(review)) e.brief = 'Please shorten your message to leave room for the requested time.';
  else if (v.brief.trim().length < MIN_BRIEF) {
    e.brief = `Please add a few details (at least ${MIN_BRIEF} characters).`;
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
      return 'The form is currently unavailable. You can email me directly.';
    case 'invalid-inquiry':
      return 'The server rejected the brief before saving it.';
    default:
      return 'I couldn’t confirm that your request was saved.';
  }
}

/** One numbered row of the docket. The number is decorative; the label carries the name. */
function DocketRow({ n, children }) {
  return (
    <div className="grid gap-x-8 rule-t py-5 md:grid-cols-[var(--rail)_minmax(0,1fr)]">
      <span aria-hidden="true" className="folio hidden md:block md:pt-2">{n}</span>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/* Shared so a text input and a textarea are unmistakably the same object: a
   recessed well with a hairline edge that goes signal under the cursor. The
   global focus-visible ring in index.css is left intact on top of it. */
const FIELD =
  'mt-2 block w-full rounded-lg border border-rule bg-ground-inset px-4 py-3 text-[1rem] text-ink ' +
  'transition-colors duration-200 ease-register hover:border-rule-strong focus:border-signal';

const LABEL = 'folio transition-colors duration-200 ease-register group-focus-within:text-signal';

const ERROR = 'mt-3 block text-[0.8125rem] leading-snug text-signal';

export default function PremiumContactForm({ review, changeMode }) {
  const uid = useId();
  const f = facts();

  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState(/** @type {Partial<ReturnType<typeof validate>>} */ ({}));
  const [submitting, setSubmitting] = useState(false);
  const [failure, setFailure] = useState(null);
  const [done, setDone] = useState(null);
  const timeLabel = review && localTime(values.requestedAt);
  const maxBrief = briefLimit(review);
  const request = prefix(review, values.requestedAt);
  const projectType = review ? 'other' : values.projectType;

  // Validation is silent until the first submit, then live: a field that is being
  // corrected should stop complaining while you correct it, not after you leave it.
  const submitted = useRef(false);
  const started = useRef(false);

  const refs = {
    name: useRef(null),
    email: useRef(null),
    requestedAt: useRef(null),
    projectType: useRef(null),
    brief: useRef(null),
  };
  const doneRef = useRef(null);
  const failureRef = useRef(null);

  const switchForm = (wantsReview) => {
    if (wantsReview === Boolean(review) || submitting) return;
    submitted.current = false;
    setErrors({});
    setFailure(null);
    changeMode(wantsReview);
  };

  const set = (field) => (event) => {
    if (submitting) return;
    const next = { ...values, [field]: event.target.value };
    setValues(next);
    if (!started.current) {
      started.current = true;
      trackContactStart();
    }
    if (submitted.current) setErrors(validate(next, review));
  };

  /**
   * The escape hatch. If the write fails, the visitor's own words are already
   * encoded into a mailto so the fallback costs them nothing to retype. Bodies are
   * clipped because mailto: URLs are length-limited in several mail clients and a
   * truncated draft is recoverable in a way a dropped one is not.
   */
  const mailtoHref = useMemo(() => {
    const lines = [
      request.trim() || undefined,
      values.name && `Name: ${values.name}`,
      values.email && `Email: ${values.email}`,
      values.organisation && `Organisation: ${values.organisation}`,
      !review && values.projectType ? `Type: ${PROJECT_TYPES.find((t) => t.value === values.projectType)?.label}` : undefined,
      '',
      values.brief,
    ].filter((l) => l !== undefined && l !== null);
    const subject = review ? '15-minute review request' : 'Project quote request';
    const body = lines.join('\n').slice(0, 1500).replace(/[\uD800-\uDFFF]/gu, '');
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [values, review, request]);

  const onSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;
    submitted.current = true;

    const found = validate(values, review);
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
        projectType,
        brief: request + values.brief.trim(),
      });
      trackContactSubmit();
      setDone({ review, time: values.requestedAt.replace('T', ' '), email: values.email.trim() });
    } catch (err) {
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
            {done.review ? 'Review requested.' : 'Quote request received.'}
          </h2>
          <p className="mt-5 max-w-[52ch] text-[1.0625rem] leading-relaxed text-ink-2 break-words">
            {done.review
              ? `You requested ${done.time} Brisbane time (UTC+10). The call is pending until I confirm it by email at ${done.email}.`
              : `I’ll review your brief and reply to ${done.email}.`}{' '}
            To add anything, email{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="rule-in text-ink transition-colors duration-200 hover:text-signal"
            >
              {CONTACT_EMAIL}
            </a>.
          </p>
          <p className="mt-8">
            <Link
              to="/systems"
              className="rule-in text-[0.9375rem] text-ink-2 transition-colors duration-200 hover:text-ink"
            >
              Explore all {f.systems} projects
            </Link>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="enquiry-heading">
      <div role="group" aria-label="Enquiry type" className="review-modes">
        <button type="button" disabled={submitting} aria-pressed={!review} onClick={() => switchForm(false)}>
          <FileText size={17} aria-hidden="true"/> Get a quote
        </button>
        <button type="button" disabled={submitting} aria-pressed={Boolean(review)} onClick={() => switchForm(true)}>
          <CalendarDays size={17} aria-hidden="true"/> Free 15-min review
        </button>
      </div>
      <h2 id="enquiry-heading" className="display-sub max-w-[22ch]">
        {review === 'hire' ? 'AV hire review' : review === 'gym' ? 'Gym systems review' : review ? 'Request a time' : 'Your brief'}
      </h2>

      <form method="post" onSubmit={onSubmit} noValidate className="brief-form">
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
          {review ? <div className="group">
            <label htmlFor={`${uid}-time`} className={LABEL}>Preferred time · Brisbane (UTC+10)</label>
            <input
              id={`${uid}-time`}
              ref={refs.requestedAt}
              type="datetime-local"
              name="requestedAt"
              min={brisbaneTime(Date.now() + 60000)}
              value={values.requestedAt}
              onChange={set('requestedAt')}
              aria-required="true"
              aria-invalid={errors.requestedAt ? 'true' : undefined}
              aria-describedby={errors.requestedAt ? `${uid}-time-hint ${uid}-time-err` : `${uid}-time-hint`}
              className={FIELD}
            />
            <p id={`${uid}-time-hint`} className="small-print">
              The time is provisional until I confirm by email.
              <span className="review-local" aria-live="polite">{timeLabel && `Your local time · ${timeLabel}`}</span>
            </p>
            {errors.requestedAt && <span id={`${uid}-time-err`} className={ERROR}>{errors.requestedAt}</span>}
          </div> : <fieldset
            className="group min-w-0"
            aria-invalid={errors.projectType ? 'true' : undefined}
            aria-describedby={errors.projectType ? `${uid}-type-err` : undefined}
          >
            <legend className={LABEL}>What are you planning?</legend>
            <div className="type-options">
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
          </fieldset>}
        </DocketRow>

        <DocketRow n="05">
          <div className="group">
            <label htmlFor={`${uid}-brief`} className={LABEL}>{review ? 'What should we review?' : 'The brief'}</label>
            <p id={`${uid}-brief-hint`} className="small-print mt-3 max-w-[58ch]">
              {review === 'hire' ? 'What happens when someone changes an order after packing starts?'
                : review === 'gym' ? 'What happens when a booking changes just before a class?'
                : review ? 'Which task takes up too much of your team’s time?'
                : 'Who will use it? What do you want them to be able to do?'}
            </p>
            <textarea
              id={`${uid}-brief`}
              ref={refs.brief}
              name="brief"
              rows={4}
              placeholder={review ? 'One example is…' : 'I’d like to build…'}
              maxLength={maxBrief}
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
              {values.brief.length} / {maxBrief}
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
                <p className="folio folio-signal">Please check your request</p>
                <p className="mt-3 max-w-[54ch] text-[0.9375rem] leading-relaxed text-ink">
                  {failureCopy(failure)} Your answers are still here.
                </p>
                <p className="mt-3 max-w-[54ch] text-[0.9375rem] leading-relaxed text-ink-2">
                  You can{' '}
                  <a
                    href={mailtoHref}
                    className="rule-in text-ink transition-colors duration-200 hover:text-signal"
                  >
                    open an email draft to {CONTACT_EMAIL}
                  </a>{' '}
                  — check the details before sending, especially for longer messages.
                </p>
              </div>
            )}

            <p className="review-privacy">
              I’ll use your details to respond to this request. Leave out passwords and private customer details.{' '}
              <Link to="/privacy" target="_blank" rel="noopener noreferrer">Privacy notice</Link>
            </p>
            {/* Never disabled on incomplete input: a dead button explains nothing.
                It submits, validation runs, and the caret lands on what is wrong. */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <button
                type="submit"
                disabled={submitting}
                aria-busy={submitting || undefined}
                className="cta disabled:cursor-not-allowed disabled:bg-ink-3"
              >
                {submitting ? 'Sending' : failure ? 'Try again' : review ? 'Request a time' : 'Request a quote'}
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
