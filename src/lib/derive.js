/**
 * Every number the site states about itself, derived from the project data.
 *
 * The rule: no count is ever typed into JSX. A hand-typed figure is a claim that
 * silently goes stale — the site previously implied a status distinction across
 * seven projects that all carry status 'active', and a "live domains" figure is
 * only correct until a project ships. Deriving them means a copy change is a data
 * change, and a wrong number is a failing test rather than a lie on the page.
 *
 * See derive.test.mjs for the assertions that pin these.
 */

import { SEED_PROJECTS } from '@/lib/projectSeedData';
import { PROJECT_SHOTS } from '@/lib/projectShots';

const sum = (xs, f) => xs.reduce((n, x) => n + f(x), 0);

/** Facts about a set of projects. Pass live data when it is loaded. */
export function facts(projects = SEED_PROJECTS) {
  const roadmap = projects.flatMap((p) => p.roadmap ?? []);

  return {
    systems: projects.length,
    liveDomains: projects.filter((p) => Boolean(p.url)).length,
    features: sum(projects, (p) => p.features?.length ?? 0),
    challenges: sum(projects, (p) => p.challenges?.length ?? 0),
    roadmapItems: roadmap.length,
    inProgress: roadmap.filter((r) => r.status === 'in_progress').length,
    planned: roadmap.filter((r) => r.status === 'planned').length,
    categories: [...new Set(projects.map((p) => p.category).filter(Boolean))],
    screenshots: Object.values(PROJECT_SHOTS).reduce((n, s) => n + s.length, 0),
  };
}

/**
 * The stacks actually used, most-used first, with the count of projects using
 * each. This is the honest version of a "skills" list: it is evidence rather
 * than assertion, because every entry is traceable to shipped work.
 */
export function stackUsage(projects = SEED_PROJECTS) {
  const counts = new Map();
  for (const p of projects) {
    for (const t of p.techStack ?? []) counts.set(t, (counts.get(t) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([name, projectCount]) => ({ name, projectCount }))
    .sort((a, b) => b.projectCount - a.projectCount || a.name.localeCompare(b.name));
}

/** The hostname of a project's live URL, for display. Null when unshipped. */
export function liveHost(project) {
  if (!project?.url) return null;
  try {
    return new URL(project.url).hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
}

/**
 * The single phrasing for "this one is not on the public internet".
 *
 * It was being said four different ways across five files — "not deployed",
 * "not public", "No public URL on file for this build", "has no public address
 * yet" — which reads as four different facts rather than one. One project is
 * unshipped; it should be described identically everywhere it appears.
 */
export const NO_PUBLIC_URL = 'no public URL';

/** A project's live host, or the canonical unshipped phrasing. */
export const hostOrUnshipped = (project) => liveHost(project) ?? NO_PUBLIC_URL;

/**
 * The per-row meta line for the register. Deliberately NOT status: every project
 * carries 'active', so a status glyph would render identically on all seven rows.
 * Category and live host both vary, so they carry information.
 */
export function registerMeta(project) {
  return [project.category, hostOrUnshipped(project)].filter(Boolean);
}
