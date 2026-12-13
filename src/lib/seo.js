/**
 * Per-route document metadata for a client-rendered site.
 *
 * Without this every route shares index.html's tags, so /systems/caniscan and
 * /contact share one title, one description and one social preview. Crawlers
 * that execute JS and every link-unfurler that follows a redirect read these.
 */

import { useEffect } from 'react';

export const SITE_NAME = 'DENEO.AI';
export const SITE_URL = 'https://www.deneo.ai';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og.png?v=wordmark1`;

const setMeta = (selector, attr, value) => {
  if (!value) return;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    const [, kind, key] = selector.match(/\[(name|property)="([^"]+)"\]/) ?? [];
    if (!kind || !key) return;
    el.setAttribute(kind, key);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
};

const setLink = (rel, href) => {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

/** Replace the single JSON-LD block, or remove it when a route has no schema. */
const setJsonLd = (data) => {
  const id = 'deneo-jsonld';
  document.getElementById(id)?.remove();
  if (!data) return;
  const script = document.createElement('script');
  script.id = id;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
};

/**
 * @param {object} meta
 * @param {string} meta.title      Page title, without the site suffix.
 * @param {string} meta.description
 * @param {string} [meta.path]     Route path, for the canonical URL.
 * @param {string} [meta.image]    Absolute OG image URL.
 * @param {'website'|'article'} [meta.type]
 * @param {object|null} [meta.jsonLd]
 */
export function useSeo({ title, description, path, image, type = 'website', jsonLd = null }) {
  useEffect(() => {
    const fullTitle = title ? `${title} — ${SITE_NAME}` : `${SITE_NAME} — Systems Builder`;
    const url = `${SITE_URL}${path ?? window.location.pathname}`;
    const og = image ?? DEFAULT_OG_IMAGE;

    document.title = fullTitle;
    setMeta('meta[name="description"]', 'content', description);
    setLink('canonical', url);

    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[property="og:type"]', 'content', type);
    setMeta('meta[property="og:image"]', 'content', og);
    setMeta('meta[property="og:image:alt"]', 'content', fullTitle);
    setMeta('meta[property="og:image:width"]', 'content', image ? '1440' : '1200');
    setMeta('meta[property="og:image:height"]', 'content', image ? '900' : '630');

    setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'content', fullTitle);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('meta[name="twitter:image"]', 'content', og);

    setJsonLd(jsonLd);
  }, [title, description, path, image, type, jsonLd]);
}

/** Structured data describing the site owner — used on the home page. */
export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Dene',
  url: SITE_URL,
  jobTitle: 'Independent software developer',
  description:
    'Builds event platforms, ticketing systems, QR access control and business automation tooling end to end.',
  knowsAbout: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Event ticketing', 'Business automation'],
};

/** Structured data for a single case study. */
export const projectJsonLd = (project) => ({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: project.title,
  applicationCategory: 'BusinessApplication',
  description: project.shortDesc ?? project.summary ?? undefined,
  url: project.url ?? `${SITE_URL}/systems/${project.slug}`,
  author: { '@type': 'Person', name: 'Dene', url: SITE_URL },
});
