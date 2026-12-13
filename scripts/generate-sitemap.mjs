/**
 * Emits dist/sitemap.xml after the Vite build.
 *
 * Project routes come from the seed data, which is the guaranteed floor for
 * published projects — so the sitemap is correct even with no backend reachable.
 */

import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://www.deneo.ai';

const { SEED_PROJECTS } = await import(resolve(root, 'src/lib/projectSeedData.js'));

const today = new Date().toISOString().slice(0, 10);

const routes = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/systems', title: 'Projects',
    description: 'Explore websites, mobile apps, software for businesses and live event technology built by Dene in Brisbane.',
    priority: '0.9', changefreq: 'weekly' },
  { path: '/about', title: 'About Dene',
    description: 'Meet the Brisbane developer behind SubSecta, XertOS and canitick.it.',
    priority: '0.7', changefreq: 'monthly' },
  { path: '/contact', title: 'Start a project',
    description: 'Talk directly to Dene about a website, app or a system for your team.',
    priority: '0.7', changefreq: 'monthly' },
  ...SEED_PROJECTS.map((p) => ({
    title: p.title, description: p.shortDesc, slug: p.slug,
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

// Share previews must work for crawlers that never run React.
const { heroShot } = await import(resolve(root, 'src/lib/projectShots.js'));
const html = readFileSync(resolve(root, 'dist/index.html'), 'utf8');
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const output = resolve(root, 'dist/systems');
mkdirSync(output, {recursive:true});
for (const route of routes) {
  if (route.path === '/') continue;
  const title = escape(route.title + ' — DENEO.AI');
  const description = escape(route.description);
  const url = SITE + route.path;
  const cover = route.slug ? heroShot(route.slug) : null;
  const page = html.replace(/<title>.*?<\/title>/, () => '<title>' + title + '</title>')
    .replace(/(<link rel="canonical" href=")[^"]+"/, '$1' + url + '"')
    .replace(/(<meta\s+(?:name|property)="([^"]+)"\s+content=")[^"]*"/g, (match, prefix, key) => {
      const value = {
        description, 'og:description':description, 'twitter:description':description,
        'og:type':cover ? 'article' : 'website', 'og:title':title, 'twitter:title':title, 'og:url':url,
        ...(cover && {
          'og:image:alt':escape(cover.caption), 'og:image:width':'1440', 'og:image:height':'900',
          'og:image':SITE + '/shots/' + cover.name + '.webp',
          'twitter:image':SITE + '/shots/' + cover.name + '.webp',
        }),
      }[key];
      return value ? prefix + value + '"' : match;
    });
  writeFileSync(resolve(root, 'dist' + route.path + '.html'), page, 'utf8');
}
