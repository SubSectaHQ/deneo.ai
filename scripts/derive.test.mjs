import { statSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const { SEED_PROJECTS } = await import('../src/lib/projectSeedData.js');
const { PROJECT_SHOTS } = await import('../src/lib/projectShots.js');

test('every public case study has a stable route, copy and a gallery', () => {
  const slugs = new Set(SEED_PROJECTS.map(p => p.slug));
  assert.equal(SEED_PROJECTS.length, 14);
  assert.equal(slugs.size, SEED_PROJECTS.length);
  assert.equal(SEED_PROJECTS.filter(p => p.url).length, 13);
  for (const p of SEED_PROJECTS) {
    assert.match(p.slug, /^[a-z0-9-]+$/);
    if (p.url) assert.equal(new URL(p.url).protocol, 'https:');
    for (const key of ['title','category','shortDesc','solution','problem','architecture']) assert.ok(p[key]?.trim(), p.slug + ' ' + key);
    assert.ok(p.features.length >= 3);
    assert.ok(PROJECT_SHOTS[p.slug]?.length >= 2, p.slug);
    assert.ok(p.tags.length);
  }
  const native = Object.values(PROJECT_SHOTS).flat().filter(s => s.kind === 'iPhone');
  assert.equal(native.length, 11);
  assert.equal(new Set(native.map(s => s.name)).size, native.length);
});

test('category does vary, so it is safe to use as the register meta', () => {
  const categories = new Set(SEED_PROJECTS.map((p) => p.category));
  assert.ok(categories.size >= 5, `expected varied categories, got ${categories.size}`);
});

test('every screenshot key resolves to a real optimised file', async () => {
  const shots = JSON.parse(
    await (await import('node:fs/promises')).readFile(
      new URL('../src/lib/shots.json', import.meta.url),
      'utf8',
    ),
  );
  for (const [slug, entries] of Object.entries(PROJECT_SHOTS)) {
    for (const e of entries) {
      const shot = shots[e.name];
      assert.ok(shot, `${slug}: missing shot manifest entry for ${e.name}`);
      // `src` is the field <Shot> actually renders. It was once omitted for 38 of
      // 39 entries: the files were on disk, they served 200 when requested, the
      // build passed and this test passed — and every screenshot on the site
      // rendered as <img src={undefined}>. Nothing else catches that.
      assert.equal(shot.src, `/shots/${e.name}.webp`, `${e.name}: wrong or missing src`);
      assert.ok(statSync(new URL('../public' + shot.src, import.meta.url)).size > 1024);
      assert.ok(e.caption && e.kind);
      if (e.kind === 'iPhone') assert.ok(shot.height > shot.width);
      assert.ok(shot.width > 0 && shot.height > 0, `${e.name}: no dimensions`);
      assert.ok(shot.lqip?.startsWith('data:image/'), `${e.name}: no placeholder`);
    }
  }
});

test('every project slug in the shot map exists in the project data', () => {
  const slugs = new Set(SEED_PROJECTS.map((p) => p.slug));
  for (const slug of Object.keys(PROJECT_SHOTS)) {
    assert.ok(slugs.has(slug), `PROJECT_SHOTS has unknown slug: ${slug}`);
  }
});

test('Emma Beyond Borders pairs a public travel site with local Studio captures', () => {
  const project = SEED_PROJECTS.find(p => p.slug === 'emma-beyond-borders');
  assert.equal(project.url, 'https://ebbtravel.com.au/');
  assert.ok(project.tags.includes('Websites') && project.tags.includes('Business software'));
  const shots = PROJECT_SHOTS[project.slug];
  assert.equal(shots[0].kind, 'Web');
  assert.equal(shots.filter(s => s.kind === 'Studio').length, 4);
  assert.equal(new Set(shots.map(s => s.name)).size, shots.length);
  assert.doesNotMatch(JSON.stringify({project, shots}), /@|\/admin/);
});

test('public projects have local captures for the promised workflows', () => {
  for (const [slug, kinds] of Object.entries({
    'rugby-league-takeover': ['Web', 'Command Centre'],
    'next-gen-beatbox': ['Web'],
    boblet: ['Web', 'Staff portal', 'iPhone'],
  })) {
    const project = SEED_PROJECTS.find(p => p.slug === slug);
    assert.equal(new URL(project.url).pathname, '/');
    const shots = PROJECT_SHOTS[slug];
    assert.equal(shots[0].kind, 'Web');
    for (const kind of kinds) assert.ok(shots.some(s => s.kind === kind));
    assert.doesNotMatch(JSON.stringify({project, shots}), /@|\/admin|\/login/);
  }
});
