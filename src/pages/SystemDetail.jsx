import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import GlobalLayout from '@/components/layout/GlobalLayout';
import { fetchProject, fetchProjects, seedProjects, trackProjectView } from '@/lib/content';
import { facts } from '@/lib/derive';
import { projectJsonLd, useSeo } from '@/lib/seo';

import CaseStudyHero from '@/components/case-study/CaseStudyHero';
import ProjectStatusBar from '@/components/case-study/ProjectStatusBar';
import ProjectGallery from '@/components/case-study/ProjectGallery';
import CaseStudySection from '@/components/case-study/CaseStudySection';
import ChallengeList from '@/components/case-study/ChallengeList';
import FeatureList from '@/components/case-study/FeatureList';
import RoadmapList from '@/components/case-study/RoadmapList';
import TechStack from '@/components/case-study/TechStack';
import ProjectPager from '@/components/case-study/ProjectPager';

/**
 * ONE RECORD — the case study at /systems/:slug.
 *
 * This is the deepest content on the site, and it is set as what it is: a
 * technical document. The clauses are numbered, the numbers hang in the folio
 * rail, the contents strip at the top addresses each one by anchor, and the
 * screenshots are plates.
 *
 * What was removed:
 * - Seven per-project "RichMockup" components rendered above the fold. They were
 *   hand-drawn imitations of each product's interface. Two of these projects have
 *   no screenshot at all, and a drawn approximation of an unphotographed UI is a
 *   fabricated screenshot. The plates section now shows the real captures and says
 *   so plainly when there are none.
 * - Every whileInView fade-up. Seven of them fired down the page, so nothing was
 *   ever settled while you read it.
 * - The closing "Have a project worth building?" block, whose second line was
 *   gradient-clipped text.
 *
 * Ordering of the clauses is fixed, and the numbering is derived from which of
 * them the record actually has, so a project with no roadmap does not leave a gap
 * in the sequence.
 */

const PROSE = 'text-[1.0625rem] leading-[1.7] text-ink-2 max-w-[64ch]';

const CLAUSES = [
  { key: 'problem', label: 'The problem' },
  { key: 'solution', label: 'What was built' },
  { key: 'architecture', label: 'Architecture' },
  { key: 'challenges', label: 'What was hard' },
  { key: 'features', label: 'Features' },
  { key: 'roadmap', label: 'Roadmap' },
  { key: 'stack', label: 'Stack' },
];

/** Which clauses this record has content for, in document order. */
function clausePlan(project) {
  const has = {
    problem: Boolean(project.problem),
    solution: Boolean(project.solution),
    architecture: Boolean(project.architecture),
    challenges: (project.challenges ?? []).length > 0,
    features: (project.features ?? []).length > 0,
    roadmap: (project.roadmap ?? []).length > 0,
    stack: (project.techStack ?? []).length > 0,
  };

  const present = CLAUSES.filter((c) => has[c.key]);
  return present.map((c, i) => ({
    ...c,
    num: String(i + 1).padStart(2, '0'),
    id: `clause-${String(i + 1).padStart(2, '0')}`,
  }));
}

/**
 * The document's contents line — plain anchors, so it navigates with no JS at
 * all, plus a reading-position marker layered on top.
 *
 * On a record this long (the CANITICK.IT page runs past 4,000px) a static list of
 * seven anchors tells you what the document contains but never where in it you
 * are. The observer below marks the clause currently under the reading line, so
 * the strip doubles as a running head. That is information, not decoration, which
 * is the bar a non-hover interaction has to clear here.
 *
 * The marker reuses .rule-in's own mechanism — background-size on the label — so
 * the "current" state is drawn by exactly the same 240ms transition as hover, and
 * the global prefers-reduced-motion rule flattens it with no JS branch.
 *
 * Sticky only from md up. Below that the navbar (3.5rem) plus this strip would
 * take ~110px of permanent chrome off a phone viewport, which costs more reading
 * area than the position readout is worth.
 */
function ContentsStrip({ plan }) {
  const [current, setCurrent] = useState(null);

  // Keyed on the id list rather than the array: clausePlan() builds a fresh array
  // on every render of the page, so depending on `plan` itself would tear down and
  // rebuild the observer continuously.
  const ids = plan.map((c) => c.id).join(',');

  useEffect(() => {
    const order = ids ? ids.split(',') : [];
    const els = order.map((id) => document.getElementById(id)).filter(Boolean);
    if (els.length === 0) return undefined;

    const intersecting = new Set();

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) intersecting.add(e.target.id);
          else intersecting.delete(e.target.id);
        }
        // The topmost clause still inside the band is the one being read. When
        // the band is empty — between clauses, or past the last one — the marker
        // holds rather than flickering off.
        const next = order.find((id) => intersecting.has(id));
        if (next) setCurrent(next);
      },
      // A reading band that starts below the sticky chrome and ends just past
      // halfway down the viewport, so a clause claims the marker when its heading
      // reaches the top of the reading area, not when its last line leaves.
      { rootMargin: '-136px 0px -45% 0px' },
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);

  if (plan.length < 2) return null;

  // -mb-px pulls the following section up so the strip's bottom hairline and that
  // section's top hairline land on the same pixel rather than stacking into a 2px
  // band. Both are rgba, so they composite to about --rule-strong: one heavier
  // rule under the running head, which is what a running head should sit on.
  return (
    <nav
      aria-label="Contents"
      className="register-section rule-b -mb-px bg-ground md:sticky md:top-14 md:z-40"
    >
      {/* Horizontal scroll rather than wrap: wrapping seven clauses to two lines
          on a phone doubles the strip's height. The overflow is scoped to this
          element, so the page body never scrolls sideways. */}
      <div className="shell flex items-baseline gap-x-6 overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {plan.map((clause) => {
          const active = clause.id === current;
          return (
            <a
              key={clause.id}
              href={`#${clause.id}`}
              aria-current={active ? 'location' : undefined}
              className={`folio inline-flex shrink-0 items-baseline gap-2 transition-colors duration-200 ease-register hover:text-ink focus-visible:text-ink ${
                active ? 'text-ink' : ''
              }`}
            >
              <span className={active ? 'folio-signal' : ''}>{clause.num}</span>
              <span className="rule-in pb-0.5" style={active ? { backgroundSize: '100% 1px' } : undefined}>
                {clause.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}

function LoadingRecord() {
  return (
    <div className="shell py-16" aria-busy="true">
      <p className="folio">Loading record</p>
      <div className="mt-10 animate-pulse space-y-6">
        <div className="h-16 w-3/4 bg-ground-raised md:h-24" />
        <div className="h-4 w-full max-w-[60ch] bg-ground-raised" />
        <div className="h-4 w-4/5 max-w-[52ch] bg-ground-raised" />
        <div className="mt-12 grid grid-cols-2 gap-px border border-rule bg-rule lg:grid-cols-6">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="h-24 bg-ground" />
          ))}
        </div>
        <div className="mount aspect-[16/10]" />
      </div>
    </div>
  );
}

/**
 * A real 404, not a dead end: the slug that failed is quoted back, and every slug
 * that does resolve is listed as a link. Seed data is used for that list because
 * it is the guaranteed floor — it is available synchronously and cannot itself be
 * the thing that failed.
 */
function RecordNotFound({ slug }) {
  const known = seedProjects();

  return (
    <div className="shell py-20 md:py-32">
      <p className="folio folio-signal">404</p>
      <h1 className="display-section mt-6">No record on file for &ldquo;{slug}&rdquo;</h1>
      <p className={`${PROSE} mt-8`}>
        The register holds {facts(known).systems} systems. Every one of them is at
        /systems/ followed by one of these:
      </p>
      <ul className="mt-8 rule-t">
        {known.map((p) => (
          <li key={p.slug} className="rule-b">
            <Link
              to={`/systems/${p.slug}`}
              className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-4 transition-colors duration-200 ease-register hover:text-signal focus-visible:text-signal"
            >
              <span className="wd-normal text-[1.0625rem] text-ink">{p.slug}</span>
              <span className="folio">{p.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SystemDetail() {
  const { slug } = useParams();

  // Seed-first. The local data is the guaranteed floor for every record, so a
  // known slug renders complete on the first paint and live data upgrades it in
  // place — no skeleton, no layout shift, and nothing to see if the backend is
  // slow or down. Only a slug we have never heard of has to wait, because for
  // that one the fetch is the only thing that can tell 404 from "not seeded yet".
  const seedRecord = useMemo(() => seedProjects().find((p) => p.slug === slug) ?? null, [slug]);

  const [project, setProject] = useState(seedRecord);
  const [projects, setProjects] = useState(seedProjects);
  const [loading, setLoading] = useState(!seedRecord);

  useEffect(() => {
    const controller = new AbortController();
    let live = true;

    setProject(seedRecord);
    setLoading(!seedRecord);

    // Both requests are wanted: the record itself, and the ordered set the pager
    // and the "Record 03 / 07" folio need. fetchProjects falls back to seed data
    // on any failure, so a dead backend costs the page nothing.
    Promise.all([
      fetchProject(slug, { signal: controller.signal }),
      fetchProjects({ signal: controller.signal }),
    ])
      .then(([record, all]) => {
        if (!live) return;
        setProject(record);
        setProjects(all);
        setLoading(false);
        if (record) trackProjectView(slug);
      })
      // Neither fetch rejects today — both swallow failures and return seed data.
      // The catch is here so that if one ever does, the page falls back to the
      // record it can serve offline instead of sitting on the skeleton forever.
      .catch(() => {
        if (!live) return;
        const all = seedProjects();
        setProjects(all);
        setProject(all.find((p) => p.slug === slug) ?? null);
        setLoading(false);
      });

    return () => {
      live = false;
      controller.abort();
    };
  }, [slug, seedRecord]);

  // Memoised because useSeo depends on this object's identity: rebuilt every
  // render, it would tear down and re-append the JSON-LD script on every render.
  const jsonLd = useMemo(() => (project ? projectJsonLd(project) : null), [project]);

  // While the record is in flight neither field is set, so the document keeps the
  // site defaults rather than briefly titling itself "Loading".
  useSeo({
    title: project?.title ?? (loading ? undefined : 'Record not found'),
    description:
      project?.shortDesc ??
      (loading ? undefined : `No system in the DENEO.AI register matches the slug ${slug}.`),
    path: `/systems/${slug}`,
    type: 'article',
    jsonLd,
  });

  if (loading) {
    return (
      <GlobalLayout>
        <LoadingRecord />
      </GlobalLayout>
    );
  }

  if (!project) {
    return (
      <GlobalLayout>
        <RecordNotFound slug={slug} />
      </GlobalLayout>
    );
  }

  const plan = clausePlan(project);
  const clause = (key) => plan.find((c) => c.key === key);
  const register = facts(projects.length ? projects : seedProjects());
  const others = Math.max(register.systems - 1, 0);

  const problem = clause('problem');
  const solution = clause('solution');
  const architecture = clause('architecture');
  const challenges = clause('challenges');
  const features = clause('features');
  const roadmap = clause('roadmap');
  const stack = clause('stack');

  return (
    <GlobalLayout>
      <article>
        <CaseStudyHero project={project} projects={projects} />

        <ProjectStatusBar project={project} />

        <ContentsStrip plan={plan} />

        <ProjectGallery project={project} id="plates" />

        {problem && (
          <CaseStudySection id={problem.id} num={problem.num} heading={problem.label}>
            <p className={PROSE}>{project.problem}</p>
          </CaseStudySection>
        )}

        {solution && (
          <CaseStudySection id={solution.id} num={solution.num} heading={solution.label}>
            <p className={PROSE}>{project.solution}</p>
          </CaseStudySection>
        )}

        {architecture && (
          <CaseStudySection id={architecture.id} num={architecture.num} heading={architecture.label}>
            <p className={PROSE}>{project.architecture}</p>
          </CaseStudySection>
        )}

        {challenges && (
          <ChallengeList id={challenges.id} num={challenges.num} challenges={project.challenges} />
        )}

        {features && (
          <FeatureList id={features.id} num={features.num} features={project.features} />
        )}

        {roadmap && <RoadmapList id={roadmap.id} num={roadmap.num} roadmap={project.roadmap} />}

        {stack && <TechStack id={stack.id} num={stack.num} techStack={project.techStack} />}

        <section className="register-section" aria-labelledby="closing-heading">
          <div className="shell grid gap-y-8 py-16 md:grid-cols-[var(--rail)_minmax(0,1fr)] md:gap-x-8 md:py-24">
            <span className="folio md:pt-2">End of record</span>

            <div className="min-w-0">
              <h2 id="closing-heading" className="display-section">
                Read the other {others} records
              </h2>
              {/* Deliberately no claim about live hosts here: aftermath-events has
                  no public URL, so "with the host where it runs" would be false for
                  one of the seven. The clause counts are true of the set as loaded,
                  and the two examples are quoted from the records themselves rather
                  than summarised into a claim. */}
              <p className={`${PROSE} mt-8`}>
                {register.challenges} clauses across the register are written this way —
                the failure first, then the mechanism. PostgreSQL advisory locks against
                two buyers holding one seat on CANITICK.IT; a local scan queue on CANISCAN
                for the nights the venue wifi does not hold.
              </p>

              <div className="mt-10 flex flex-wrap items-baseline gap-x-10 gap-y-4">
                <Link
                  to="/systems"
                  className="text-[1.0625rem] text-ink transition-colors duration-200 ease-register hover:text-signal focus-visible:text-signal"
                >
                  <span className="rule-in pb-1">The full index</span>
                </Link>
                <Link
                  to="/contact"
                  className="text-[1.0625rem] text-ink transition-colors duration-200 ease-register hover:text-signal focus-visible:text-signal"
                >
                  <span className="rule-in pb-1">Send a brief</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <ProjectPager slug={project.slug} projects={projects} />
      </article>
    </GlobalLayout>
  );
}
