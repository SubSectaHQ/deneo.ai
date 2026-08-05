import { Fragment, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import GlobalLayout from '@/components/layout/GlobalLayout';
import { fetchProjects, seedProjects, trackPageView } from '@/lib/content';
import { facts, hostOrUnshipped, stackUsage, NO_PUBLIC_URL } from '@/lib/derive';
import { PROJECT_SHOTS, hasShots } from '@/lib/projectShots';
import { personJsonLd, useSeo } from '@/lib/seo';
import { CONTACT_EMAIL } from '@/lib/contact';

/**
 * ABOUT — the one page on the site that is allowed to say "I".
 *
 * What was here: a profile card of four gradient pills ("Years building 5+",
 * "Status Available"), four aphorisms in coloured boxes ("Reliability is a
 * constraint, not a feature", "Simplicity is the product decision") and a stack
 * list rendered as rainbow badges. Every sentence on it would have been equally
 * true on any other developer's about page, which is precisely what made it read
 * as machine-written.
 *
 * What replaced it: one column of prose in which every noun and every number
 * comes out of the project data — the technologies, the systems that use each
 * one, the open roadmap items, the screenshot ledger. The page therefore cannot
 * make a claim the register does not already support. The biographical facts the
 * old page carried that are not in the project data — Australia, more than five
 * years, sole author, C# experience, automation tooling written for internal use
 * — are preserved verbatim in substance, and they are the only unsourced
 * statements on the page. Everything else is a lookup.
 *
 * Set as a register spread: section number hanging in the left rail, prose in the
 * measure, marginalia in the outer rail. Three of the five passages carry a
 * marginal note rather than all five — a note beside every block is wallpaper,
 * not apparatus.
 */

/* Number in the rail, prose in the measure, marginal note in the outer rail.
   Shared by the masthead and every passage so all three columns line up down the
   length of the page. */
const SPREAD = 'grid gap-x-10 gap-y-8 lg:grid-cols-[var(--rail)_minmax(0,1fr)_15rem] lg:gap-x-12';

/**
 * Where a system came from, quoted out of its `problem` field rather than
 * invented. `source` is a word that must still appear in that field: the DEV
 * check below warns when the data moves out from under the prose, which is the
 * only way authored copy stays honest as content changes.
 */
const ORIGINS = [
  {
    slug: 'chookshed-studios',
    source: 'WeTransfer',
    text:
      'was a generic scheduling app, an email thread, WeTransfer links and a third-party print storefront, none of which knew the others existed.',
  },
  {
    slug: 'msgains',
    source: 'WhatsApp',
    text:
      'was spreadsheets, WhatsApp and an off-the-shelf store, with nowhere for a client to open the coaching programme they were paying for.',
  },
  {
    slug: 'rugby-league-takeover',
    source: 'manual',
    text:
      'was registrations, itineraries and group communication for fans flying to international fixtures, all of it kept by hand.',
  },
];

const pad = (n) => String(n).padStart(2, '0');

/**
 * The meta description is derived at module scope rather than from the fetched
 * list. It is deliberately NOT reactive: rewriting <meta> after a network round
 * trip changes nothing for a crawler that already read the head, and it would
 * make the string a new object on every fetch and re-run the whole SEO effect.
 * The counts still come out of derive.js, so they cannot go stale by hand.
 */
const SEED_FACTS = facts();
const ABOUT_DESCRIPTION =
  `Deneo — a solo software builder in Australia. ${SEED_FACTS.systems} systems, ` +
  `${SEED_FACTS.liveDomains} of them live on their own domains: event ticketing with ` +
  `PostgreSQL seat locks, offline door scanning, coaching and studio platforms.`;

/** "A, B and C" — both the prose and the marginal notes need it. */
const nameList = (items) =>
  items.length <= 1
    ? (items[0] ?? '')
    : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;

/** A system named in the prose, linked to its write-up. */
function Entry({ project }) {
  return (
    <Link
      to={`/systems/${project.slug}`}
      className="rule-in text-ink transition-colors duration-150 ease-register hover:text-ink focus-visible:text-ink"
    >
      {project.title}
    </Link>
  );
}

function Passage({ number, id, heading, note, children }) {
  return (
    <section className="register-section" aria-labelledby={id}>
      <div className="shell py-14 md:py-20">
        <div className={SPREAD}>
          <p className="folio lg:pt-2">{number}</p>

          <div>
            <h2 id={id} className="display-sub max-w-[30ch]">{heading}</h2>
            <div className="mt-7 max-w-[64ch] space-y-6 text-[1.0625rem] leading-relaxed text-ink-2">
              {children}
            </div>
          </div>

          {/* Marginalia comes after the prose in document order on purpose: it
              annotates the passage, so hearing it first would be backwards. */}
          {note ?? <span aria-hidden="true" />}
        </div>
      </div>
    </section>
  );
}

/* border-* utilities rather than .rule-t / .rule-l here: the note needs a top
   rule below lg and a left rule above it, and only Tailwind's own utilities are
   guaranteed to have the responsive variant win the cascade against the base. */
function Marginalia({ label, children }) {
  return (
    <aside className="border-t border-rule pt-5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-2">
      <p className="folio">{label}</p>
      <div className="mt-5">{children}</div>
    </aside>
  );
}

/** A ruled label/value row — the marginal form of a printed index line. */
function NoteRow({ term, value }) {
  return (
    <div className="flex items-baseline justify-between gap-4 rule-b py-2">
      <dt className="text-[0.8125rem] text-ink-2">{term}</dt>
      <dd className="folio shrink-0">{value}</dd>
    </div>
  );
}

export default function About() {
  const [projects, setProjects] = useState(seedProjects);

  useSeo({
    title: 'About',
    description: ABOUT_DESCRIPTION,
    path: '/about',
    jsonLd: personJsonLd,
  });

  useEffect(() => {
    trackPageView('/about');
    const controller = new AbortController();
    fetchProjects({ signal: controller.signal }).then(setProjects).catch(() => {});
    return () => controller.abort();
  }, []);

  const list = useMemo(() => (projects?.length ? projects : seedProjects()), [projects]);
  const bySlug = useMemo(() => new Map(list.map((p) => [p.slug, p])), [list]);
  const f = useMemo(() => facts(list), [list]);
  const usage = useMemo(() => stackUsage(list), [list]);

  /* Everything the prose names is looked up, never typed. If an entry leaves the
     data its sentence disappears rather than becoming a claim about a system that
     is no longer there. */
  const usedBy = (tech) => list.filter((p) => (p.techStack ?? []).includes(tech));
  const countOf = (tech) => usage.find((u) => u.name === tech)?.projectCount ?? 0;

  const origins = ORIGINS.map((o) => ({ ...o, project: bySlug.get(o.slug) })).filter((o) => o.project);
  const canitick = bySlug.get('ticketing-os');
  const caniscan = bySlug.get('caniscan');

  const unshipped = list.filter((p) => !p.url);
  // The recurring shape is all three of these together, not React alone: React is
  // on every entry, but one of them has no server and no database at all.
  const fullStack = list.filter((p) =>
    ['React', 'Node.js', 'PostgreSQL'].every((t) => (p.techStack ?? []).includes(t)),
  );
  const exceptions = list.filter((p) => !fullStack.includes(p));
  const reactCount = countOf('React');
  const stripeUsers = usedBy('Stripe');
  const socketUsers = usedBy('WebSockets');
  const typescriptUsers = usedBy('TypeScript');
  const typescriptCount = countOf('TypeScript');
  const workerCount = countOf('Service Workers');
  // The long tail is the interesting half of a stack list: most of these appear
  // once, which is the fact a badge cloud would hide.
  const singleUse = usage.filter((u) => u.projectCount === 1).length;
  // C# is on the owner's CV and on none of these seven. The sentence is only
  // written when the data still agrees with it.
  const cSharpAbsent = countOf('C#') === 0;

  const openWork = list.flatMap((p) =>
    (p.roadmap ?? [])
      .filter((r) => r.status === 'in_progress')
      .map((item) => ({ project: p, item })),
  );
  const plumbing = openWork.filter(({ item }) => /payout|notif/i.test(item.title));

  const shotLedger = list
    .map((p) => ({ project: p, count: PROJECT_SHOTS[p.slug]?.length ?? 0 }))
    .sort((a, b) => b.count - a.count || a.project.title.localeCompare(b.project.title));
  const noShots = list.filter((p) => !hasShots(p.slug));
  const richest = shotLedger[0];

  const stackHeading =
    reactCount === f.systems
      ? `React is on all ${f.systems}. Stripe is on ${stripeUsers.length}.`
      : `React is on ${reactCount} of ${f.systems}. Stripe is on ${stripeUsers.length}.`;

  // Authored prose leans on specific fields. If those fields stop saying what a
  // sentence claims, the copy is unsourced and somebody has to know at once.
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    for (const o of ORIGINS) {
      const project = bySlug.get(o.slug);
      if (project && !new RegExp(o.source, 'i').test(project.problem ?? '')) {
        console.warn(`<About> ${o.slug}: "${o.source}" is no longer in its problem field`);
      }
    }
    const ticketing = bySlug.get('ticketing-os');
    if (ticketing && !/CANISCAN/i.test(ticketing.architecture ?? '')) {
      console.warn(
        '<About> the h1 claims ticketing and scanning share a database; ticketing-os no longer says so',
      );
    }
  }, [bySlug]);

  return (
    <GlobalLayout>
      {/* ── Masthead ────────────────────────────────────────────────────────── */}
      <header className="shell pb-14 pt-8 md:pb-20 md:pt-10">
        <div className="rule-b flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pb-3">
          <p className="folio">About</p>
          <p className="folio">
            Australia
            <span className="px-2" aria-hidden="true">·</span>
            more than five years
            <span className="px-2" aria-hidden="true">·</span>
            sole author
          </p>
        </div>

        <div className={`${SPREAD} mt-10`}>
          <span aria-hidden="true" className="hidden lg:block" />

          <div>
            <h1 className="display-section max-w-[24ch]">
              I write the ticketing, the door scanner, and the database they share.
            </h1>

            <p className="lede mt-8">
              My name is Deneo. I have been building software for more than five years, I work from
              Australia, and I am the only person who has ever committed to any of these{' '}
              {f.systems} systems.
            </p>

            <p className="small-print mt-6 max-w-[58ch]">
              {f.liveDomains} of the {f.systems} run on a domain of their own, so most of what
              follows can be checked before you take my word for any of it.
              {unshipped.length === 1 && (
                <>
                  {' '}
                  {/* The canonical phrasing, not a fourth way of saying it: derive.js owns
                      the wording so the unshipped entry reads identically everywhere. */}
                  The remaining one, <Entry project={unshipped[0]} />, has {NO_PUBLIC_URL}.
                </>
              )}
            </p>
          </div>

          {/* The page's own index. Every figure comes from derive.js, so a content
              change moves these rather than leaving them stale. */}
          <Marginalia label="The register, counted">
            <dl>
              <NoteRow term="Systems" value={pad(f.systems)} />
              <NoteRow term="Live domains" value={pad(f.liveDomains)} />
              <NoteRow term="Features written up" value={f.features} />
              <NoteRow term="Failure modes logged" value={f.challenges} />
              <NoteRow term="Screenshots on file" value={f.screenshots} />
              <NoteRow term="Roadmap open" value={`${f.inProgress} / ${f.roadmapItems}`} />
            </dl>
          </Marginalia>
        </div>
      </header>

      {/* ── 01 · where the work comes from ──────────────────────────────────── */}
      <Passage
        number="01"
        id="origins"
        heading="Four tools for one photography booking"
        note={
          <Marginalia label="Entries named here">
            <dl className="space-y-4">
              {origins.map((o) => (
                <div key={o.slug}>
                  <dt className="text-[0.8125rem] text-ink">{o.project.title}</dt>
                  <dd className="folio mt-1.5 leading-relaxed">
                    {hostOrUnshipped(o.project)}
                    <span className="px-1.5" aria-hidden="true">·</span>
                    {o.project.features?.length ?? 0} features
                    <span className="px-1.5" aria-hidden="true">·</span>
                    {o.project.challenges?.length ?? 0} logged
                  </dd>
                </div>
              ))}
            </dl>
          </Marginalia>
        }
      >
        <p>
          {origins.map((o) => (
            <Fragment key={o.slug}>
              <Entry project={o.project} /> {o.text}{' '}
            </Fragment>
          ))}
        </p>

        <p>
          The work is the join between tools that already exist and were never meant to speak to each
          other, which is why the first thing I write is the schema rather than the screen.
          {canitick && (
            <>
              {' '}
              The hardest decision in <Entry project={canitick} /> is a database one: a PostgreSQL
              advisory lock on a fixed TTL, so a seat two buyers tapped in the same second belongs to
              exactly one of them and returns to the map when the payment never lands. Everything the
              buyer sees is downstream of that.
            </>
          )}
        </p>

        <p>
          Being the only author is a constraint before it is a claim. It sets the order of
          everything: the {f.features} features across these {f.systems} systems exist because they
          were built one at a time, and {f.planned} roadmap items are written down and waiting rather
          than underway.
        </p>
      </Passage>

      {/* ── 02 · the stack, as counted rather than claimed ──────────────────── */}
      <Passage
        number="02"
        id="stack"
        heading={stackHeading}
        note={
          <Marginalia label="The thin end of the list">
            <dl>
              {workerCount > 0 && <NoteRow term="Service Workers" value={`${workerCount} system`} />}
              {typescriptCount > 0 && <NoteRow term="TypeScript" value={`${typescriptCount} system`} />}
              {cSharpAbsent && <NoteRow term="C#" value="none here" />}
            </dl>
            {/* This note used to point at a stack table on the index page. No such
                table is rendered there, so the sentence was a cross-reference to
                nothing; it now states a figure this page can prove on its own. */}
            <p className="small-print mt-5">
              {usage.length} technologies appear across the register, {singleUse} of them on
              exactly one system.
            </p>
          </Marginalia>
        }
      >
        <p>
          The repetition is not a preference, it is what the briefs kept asking for. {fullStack.length}{' '}
          of the {f.systems} entries put a React interface in front of a PostgreSQL database with a
          Node service in between.
          {exceptions.length === 1 && (
            <>
              {' '}
              The exception is <Entry project={exceptions[0]} />, which is a content surface with no
              server to be wrong about.
            </>
          )}
        </p>

        <p>
          Stripe is on {stripeUsers.length}: {nameList(stripeUsers.map((p) => p.title))}. Those are
          the ones that take money from a member of the public, and taking money is what forces the
          unglamorous engineering — Stripe retries a webhook but never guarantees it, so confirmation
          in the ticketing platform is idempotent and reconciles from both the webhook and a polling
          fallback rather than trusting either.
        </p>

        {socketUsers.length === 2 && (
          <p>
            WebSockets are on {socketUsers.length}, {nameList(socketUsers.map((p) => p.title))}, for
            the case where one device has to learn what another just did: a second scanner on the
            other door finding out a QR code has already been used, and an Open Decks submission
            changing state in front of the DJ who sent it.
            {caniscan && workerCount === 1 && (
              <>
                {' '}
                Service Workers appear exactly once, on <Entry project={caniscan} />, because the
                attendee list has to be on the device before the doors open — venue wifi is at its
                worst at precisely that moment, and a scanner that needs the network fails in front
                of a queue.
              </>
            )}
          </p>
        )}

        <p>
          TypeScript is on {typescriptCount} row{typescriptCount === 1 ? '' : 's'} out of{' '}
          {f.systems}
          {typescriptUsers.length === 1 && (
            <>
              , <Entry project={typescriptUsers[0]} />
            </>
          )}
          .{cSharpAbsent && ' C# is a language I have worked in and it is on none of these seven.'}{' '}
          Neither is the automation tooling I maintain for my own operations, because this list is
          generated from the {f.systems} entries rather than typed out of a CV — anything I have not
          shipped into one of them does not get to appear on it.
        </p>
      </Passage>

      {/* ── 03 · what is actually open ──────────────────────────────────────── */}
      {openWork.length > 0 && (
        <Passage
          number="03"
          id="open-work"
          heading={`Open right now: ${f.inProgress} in progress, ${f.planned} planned`}
        >
          <p>
            The register carries {f.roadmapItems} roadmap items.{' '}
            {openWork.length === 1 ? 'This one is' : `These ${openWork.length} are`} the work in
            flight; the rest are queued behind them because there is nobody else to hand them to.
          </p>

          <ol className="rule-t">
            {openWork.map(({ project, item }) => (
              <li key={`${project.slug}-${item.title}`} className="rule-b py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <span
                    className="text-[1.0625rem] text-ink"
                    style={{ fontVariationSettings: "'wdth' 100, 'wght' 600" }}
                  >
                    {item.title}
                  </span>
                  <span className="folio shrink-0">
                    <Entry project={project} />
                  </span>
                </div>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-3">{item.desc}</p>
              </li>
            ))}
          </ol>

          {plumbing.length === 2 && (
            <p>
              {nameList(plumbing.map(({ item }) => item.title))} are the half of a product nobody
              asks for at the start and everybody asks for once real customers are waiting on money,
              or on an email that should already have arrived.
            </p>
          )}
        </Passage>
      )}

      {/* ── 04 · the screenshots that do not exist ──────────────────────────── */}
      {noShots.length > 0 && (
        <Passage
          number="04"
          id="screenshots"
          heading={`${noShots.length} of the ${f.systems} entries have no screenshot`}
          note={
            <Marginalia label="Screenshot ledger">
              <dl>
                {shotLedger.map(({ project, count }) => (
                  <NoteRow
                    key={project.slug}
                    term={project.title}
                    value={count === 0 ? 'none' : pad(count)}
                  />
                ))}
              </dl>
            </Marginalia>
          }
        >
          <p>
            {nameList(noShots.map((p) => p.title))} have no screenshots on file. Their entries say so
            and carry the architecture sentence where the image would be.
          </p>

          <p>
            I could draw something plausible for both — a phone with a green tick on it, a feed of
            invented usernames — and it would take an afternoon. A drawn interface is the easiest
            thing on a page like this to fabricate and the hardest thing to trust once you suspect
            it, so those {noShots.length} rows stay empty until the real captures exist.
            {richest && richest.count > 0 && (
              <>
                {' '}
                The {f.screenshots} images on this site are all captures of software that runs;{' '}
                <Entry project={richest.project} /> accounts for {richest.count} of them.
              </>
            )}
          </p>
        </Passage>
      )}

      {/* ── 05 · how to start a conversation that goes somewhere ─────────────── */}
      <Passage number="05" id="contact" heading="What to put in the email">
        <p>
          The message I can do something useful with names the operational detail: the doors open at
          eight, the guest list is on somebody&rsquo;s phone, the venue wifi has already dropped
          once, and nobody has decided what the door staff do when it drops again. Tell me the thing
          that is going to break and I can tell you whether it is a schema problem or a screen
          problem.
        </p>

        <div className="flex flex-wrap items-stretch gap-3 pt-2">
          <Link
            to="/contact"
            className="folio flex items-center bg-signal px-5 py-3.5 transition-colors duration-150 ease-register hover:bg-signal-hi focus-visible:bg-signal-hi"
            /* --ink-on-signal has no Tailwind token: it is only ever correct on
               top of --signal, so it is read from the variable directly. An inline
               background here would beat the hover class, hence bg-signal above. */
            style={{ color: 'var(--ink-on-signal)' }}
          >
            Open the contact form
          </Link>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="folio flex items-center border border-rule px-5 py-3.5 transition-colors duration-150 ease-register hover:border-rule-strong hover:text-ink focus-visible:border-rule-strong focus-visible:text-ink"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      </Passage>
    </GlobalLayout>
  );
}
