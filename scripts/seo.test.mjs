import assert from 'node:assert/strict';
import { test } from 'node:test';
import { paths, metadata, tags, SITE_URL } from '../src/lib/metadata.js';
import { services } from '../src/lib/services.js';
import { SEED_PROJECTS } from '../src/lib/projectSeedData.js';

test('indexable routes have unique, consistent canonical and social metadata', () => {
  const all = paths.map(path => metadata(path));
  for (const key of ['url','title','description']) {
    assert.equal(new Set(all.map(m=>m[key])).size,paths.length);
  }
  all.forEach((m,i) => {
    const path = paths[i];
    assert.equal(m.url,SITE_URL+path);
    assert.equal(tags(m)['og:url'],m.url);
    assert.equal(tags(m)['twitter:title'],m.title);
    assert.match(m.robots,/^index,/);
    assert.ok(m.description && m.image && m.alt);
    const graph=m.schema['@graph'];
    assert.ok(graph.some(node=>node['@id']===m.url+'#page'));
    if (path!=='/') assert.equal(graph.find(n=>n['@type']==='BreadcrumbList').itemListElement.at(-1).item,m.url);
    if (path.startsWith('/systems/')) assert.ok(graph.some(node=>node['@type']==='CreativeWork'));
  });
});

test('each service links to real examples and every project has a service', () => {
  for(const service of services) {
    assert.ok(metadata(service.path).schema['@graph'].some(n=>n['@type']==='Service'));
    assert.ok(service.projects.length >= 2);
    for(const slug of service.projects) assert.ok(paths.includes('/systems/'+slug),slug);
  }
  for(const p of SEED_PROJECTS) assert.ok(services.some(s=>s.projects.includes(p.slug)),p.slug);
});

test('private and missing pages do not claim a public canonical URL', () => {
  for (const path of ['/404','/missing','/systems/missing','/admin','/admin/inquiries']) {
    const meta=metadata(path);
    assert.match(meta.robots,/^noindex/);
    assert.equal(meta.url,undefined);
    assert.equal(meta.schema,undefined);
  }
});
