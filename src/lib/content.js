/**
 * Content access layer.
 *
 * The portfolio must render correctly with no backend at all — the seed data in
 * projectSeedData.js is the source of truth for shape and the guaranteed floor
 * for content. Reviewed case studies own their slugs. Supabase can publish additional projects.
 *
 * Callers get camelCase project objects either way, so no component needs to
 * know which path served the request.
 */

import { select, insert, beacon, isConfigured } from '@/api/supabase';
import { SEED_PROJECTS } from '@/lib/projectSeedData';

export { isConfigured };

const PROJECT_COLUMNS = [
  'slug', 'title', 'short_desc', 'status', 'category', 'url', 'color', 'sort_order',
  'tags', 'tech_stack', 'summary', 'problem', 'solution', 'architecture',
  'features', 'challenges', 'roadmap', 'gallery',
].join(',');

/** Map a `projects` row to the camelCase shape the components already use. */
const fromRow = (r) => ({
  id: r.slug,
  slug: r.slug,
  title: r.title,
  shortDesc: r.short_desc,
  status: r.status,
  category: r.category,
  url: r.url,
  color: r.color,
  order: r.sort_order,
  tags: r.tags ?? [],
  techStack: r.tech_stack ?? [],
  summary: r.summary,
  problem: r.problem,
  solution: r.solution,
  architecture: r.architecture,
  features: r.features ?? [],
  challenges: r.challenges ?? [],
  roadmap: r.roadmap ?? [],
  gallery: r.gallery ?? [],
});

const bySortOrder = (a, b) => (a.order ?? 0) - (b.order ?? 0);

export const seedProjects = () => [...SEED_PROJECTS].sort(bySortOrder);

/**
 * All published projects, ordered. Falls back to seed content on any failure so
 * the page never renders empty.
 */
export async function fetchProjects({ signal = undefined } = {}) {
  if (!isConfigured) return seedProjects();
  try {
    const rows = await select('projects', `select=${PROJECT_COLUMNS}&order=sort_order.asc`, { signal });
    if (!Array.isArray(rows) || rows.length === 0) return seedProjects();
    const reviewed = seedProjects();
    const known = new Set(reviewed.map(p => p.slug));
    return [...reviewed, ...rows.filter(r => !known.has(r.slug)).map(fromRow).sort(bySortOrder)];
  } catch {
    return seedProjects();
  }
}

/** One project by slug, or null if it genuinely does not exist. */
export async function fetchProject(slug, { signal = undefined } = {}) {
  const seed = SEED_PROJECTS.find((p) => p.slug === slug) ?? null;
  if (seed || !isConfigured) return seed;
  try {
    const rows = await select(
      'projects',
      `select=${PROJECT_COLUMNS}&slug=eq.${encodeURIComponent(slug)}&limit=1`,
      { signal },
    );
    return rows?.[0] ? fromRow(rows[0]) : seed;
  } catch {
    return seed;
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PROJECT_TYPES = ['ai_system', 'automation', 'event_tech', 'other'];

/**
 * Submit a contact enquiry. Throws on failure — the form surfaces a real error
 * rather than a false success, so nobody thinks they reached us when they didn't.
 */
export async function submitInquiry({ name, email, organisation, projectType, brief }) {
  const clean = {
    name: String(name ?? '').trim().slice(0, 120),
    email: String(email ?? '').trim().slice(0, 200),
    organisation: String(organisation ?? '').trim().slice(0, 200) || null,
    project_type: PROJECT_TYPES.includes(projectType) ? projectType : 'other',
    brief: String(brief ?? '').trim().slice(0, 5000),
  };

  if (!clean.name || !clean.brief || !EMAIL_RE.test(clean.email)) {
    throw new Error('invalid-inquiry');
  }
  if (!isConfigured) {
    throw new Error('contact-not-configured');
  }

  // The database row is the record of truth and the only thing the caller's success
  // state depends on. It is written first, and its failure is what surfaces to the
  // visitor.
  await insert('inquiries', clean, { returning: 'minimal' });

  // The email is a notification on top, so an enquiry does not sit unread in a
  // table nobody opens. Deliberately fire-and-forget: a mail provider that is
  // unconfigured, slow or down must never turn a stored enquiry into a visible
  // failure, and must never make the visitor wait.
  try {
    const notify = () => fetch('/api/notify-inquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: clean.name,
        email: clean.email,
        organisation: clean.organisation,
        projectType: clean.project_type,
        brief: clean.brief,
      }),
      keepalive: true,
    });
    void notify().then(r=>{if(r.status>=500)return notify()}).catch(()=>notify()).catch(()=>{});
  } catch {
    /* notification is best-effort */
  }

  return true;
}

const ALLOWED_EVENTS = ['page_view', 'project_view', 'contact_start', 'contact_submit', 'outbound_click'];

/** Record an analytics event. Never throws, never blocks. */
export function track(eventType, page, { projectSlug = undefined, target = undefined } = {}) {
  if (!ALLOWED_EVENTS.includes(eventType)) return;
  if (typeof page !== 'string' || !page.startsWith('/') || page.length > 256) return;

  beacon('analytics_events', {
    event_type: eventType,
    page,
    referrer: typeof document !== 'undefined' && /^https?:/.test(document.referrer) ? new URL(document.referrer).origin : null,
    project_slug: projectSlug ? String(projectSlug).slice(0, 120) : null,
    target: target ? String(target).slice(0, 128) : null,
  });
}

export const trackPageView = (page) => track('page_view', page);
export const trackProjectView = (slug) => track('project_view', `/systems/${slug}`, { projectSlug: slug });
export const trackCtaClick = (page, target) => track('outbound_click', page, { target });
export const trackContactStart = () => track('contact_start', '/contact');
export const trackContactSubmit = () => track('contact_submit', '/contact');
