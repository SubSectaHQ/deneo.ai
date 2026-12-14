import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { SITE_URL, paths, metadata, tags } from '../src/lib/metadata.js';
import { PROJECT_SHOTS } from '../src/lib/projectShots.js';
import { renderer } from './renderer.mjs';

process.env.NODE_ENV = 'production';
const render = await renderer();
const template = readFileSync('dist/index.html','utf8');
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('"','&quot;')
  .replaceAll('<','&lt;').replaceAll('>','&gt;');

function head(path) {
  const m = metadata(path);
  const lines = ['<title>'+esc(m.title)+'</title>'];
  if (m.url) lines.push('<link data-seo rel="canonical" href="'+esc(m.url)+'"/>');
  for (const [key, value] of Object.entries(tags(m))) {
    const attr = key.startsWith('og:') ? 'property' : 'name';
    lines.push('<meta data-seo '+attr+'="'+key+'" content="'+esc(value)+'"/>');
  }
  if (m.schema) lines.push('<script data-seo type="application/ld+json">'+
    JSON.stringify(m.schema).replaceAll('<','\\u003c')+'</script>');
  return lines.join('\n    ');
}

const entries = [];
function emit(path, body) {
  const file = 'dist'+(path==='/'?'/index':path)+'.html';
  mkdirSync(dirname(file),{recursive:true});
  const html = template.replace('<!-- public-metadata -->',()=>head(path))
    .replace('<div id="root"></div>',()=>'<div id="root" data-path="'+path+'">'+body+'</div>');
  writeFileSync(file, html);
}
for (const path of paths) {
  const body = render(path);
  if ((body.match(/<h1[ >]/g) ?? []).length !== 1 || !body.includes('<main') || !body.includes('href="/contact"')) {
    throw Error('Incomplete public HTML for '+path);
  }
  emit(path,body);
  const images = (PROJECT_SHOTS[path.split('/')[2]] ?? [])
    .map(s=>'<image:image><image:loc>'+SITE_URL+'/shots/'+esc(s.name)+'.webp</image:loc></image:image>');
  entries.push('<url><loc>'+SITE_URL+path+'</loc>'+images.join('')+'</url>');
}
// No build-time lastmod. A deployment alone doesn't mean the page has changed.
writeFileSync('dist/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ...entries,'</urlset>','',
].join('\n'));
emit('/404',render('/404'));
emit('/client','');
for (const suffix of ['', '/desk', '/legacy', '/analytics', '/clients', '/invoices', '/inquiries']) emit('/admin'+suffix,'');
console.log('Rendered '+entries.length+' public pages and generated sitemap.xml');
