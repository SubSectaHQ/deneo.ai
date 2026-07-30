import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { liveHost, facts, NO_PUBLIC_URL } from '@/lib/derive';

/**
 * The masthead of one record in the register.
 *
 * What was here: a status badge (identical on all seven projects), a second copy
 * of that same badge inside a translucent blurred "System Blueprint" panel, a
 * four-up icon grid whose "Workflow" cell rendered features[0].title as though it
 * were metadata, and a cyan-to-emerald diagonal wash over an animated grid.
 *
 * A record header only has to state which record this is and what it is for. The
 * figures that describe it are set as a real table underneath, in the ledger.
 *
 * The title is capped well below the .display-hero ceiling of 9rem: the longest,
 * "AFTERMATH EVENTS WEBSITE", is 24 characters, and at 9rem it cannot break
 * inside the 1152px well without hyphenating. h1 carries text-wrap: balance from
 * index.css, so at the 5.25rem cap the long titles set as two even lines.
 */
export default function CaseStudyHero({ project, projects = [] }) {
  const host = liveHost(project);
  const tags = project.tags ?? [];

  // Position in the register and the register's shipping figures, both read off
  // the loaded set. Passing undefined lets facts() fall back to its seed-data
  // default, which is the correct floor — a count is never typed into this file.
  const loaded = projects.length > 0;
  const f = facts(loaded ? projects : undefined);
  const index = loaded ? projects.findIndex((p) => p.slug === project.slug) : -1;
  const total = loaded ? projects.length : 0;

  return (
    <section className="shell pb-12 pt-8 md:pb-16 md:pt-10" aria-labelledby="record-title">
      <div className="flex items-baseline justify-between gap-6 rule-b pb-4">
        <Link
          to="/systems"
          className="group folio inline-flex items-center gap-2 transition-colors duration-200 ease-register hover:text-ink-2 focus-visible:text-ink-2"
        >
          <ArrowLeft
            aria-hidden="true"
            className="h-3 w-3 transition-transform duration-200 ease-register group-hover:-translate-x-1 group-focus-visible:-translate-x-1"
          />
          <span className="rule-in pb-0.5">All systems</span>
        </Link>

        {index >= 0 && total > 0 && (
          <span className="folio shrink-0">
            Record {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        )}
      </div>

      <h1
        id="record-title"
        className="display-hero mt-10 md:mt-16"
        style={{ fontSize: 'clamp(2.25rem, 7.5vw, 5.25rem)' }}
      >
        {project.title}
      </h1>

      {project.summary && (
        <p className="mt-8 max-w-[64ch] text-[1.0625rem] leading-[1.7] text-ink-2 md:text-[1.1875rem]">
          {project.summary}
        </p>
      )}

      <div className="mt-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
        {host ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-baseline gap-2 text-[1.0625rem] text-ink transition-colors duration-200 ease-register hover:text-signal focus-visible:text-signal"
          >
            <span className="rule-in pb-1">{host}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 shrink-0 self-center transition-transform duration-200 ease-register group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5"
            />
          </a>
        ) : (
          /* Both figures are counted, not asserted: "the 1 of 7" was typed here
             and would have gone silently wrong the day this project shipped. */
          <span className="small-print max-w-[54ch]">
            {f.liveDomains} of {f.systems} systems in the register answer on a live
            domain. {project.title} is not one of them — {NO_PUBLIC_URL}.
          </span>
        )}

        {tags.length > 0 && <span className="folio">{tags.join(' · ')}</span>}
      </div>
    </section>
  );
}
