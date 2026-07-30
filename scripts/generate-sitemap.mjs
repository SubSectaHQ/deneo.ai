/**
 * Emits dist/sitemap.xml after the Vite build.
 *
 * Project routes come from the seed data, which is the guaranteed floor for
 * published projects — so the sitemap is correct even with no backend reachable.
 */

import { writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://www.deneo.ai';

const { SEED_PROJECTS } = await import(resolve(root, 'src/lib/projectSeedData.js'));

const today = new Date().toISOString().slice(0, 10);

const routes = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/systems', priority: '0.9', changefreq: 'weekly' },
  { path: '/about', priority: '0.7', changefreq: 'monthly' },
  { path: '/contact', priority: '0.7', changefreq: 'monthly' },
  ...SEED_PROJECTS.map((p) => ({
    path: `/systems/${p.slug}`,
    priority: '0.8',
    changefreq: 'monthly',
  })),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${SITE}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

writeFileSync(resolve(root, 'dist/sitemap.xml'), xml, 'utf8');
console.log(`sitemap.xml: ${routes.length} routes`);
