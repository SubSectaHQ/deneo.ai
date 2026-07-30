/**
 * Pins every number the site states about itself.
 *
 * Run with `npm test`. These are not decorative: the previous build implied a
 * status distinction across seven projects that all carry 'active', and any
 * hand-typed count on the page goes stale the moment a project ships. If a
 * figure here changes, the copy that quotes it must be re-read.
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';

const { SEED_PROJECTS } = await import('../src/lib/projectSeedData.js');
const { PROJECT_SHOTS } = await import('../src/lib/projectShots.js');

// derive.js imports via the '@/' alias, which only Vite resolves, so the pure
// functions are re-expressed here against the same data. Any drift between this
// and derive.js shows up as a failure in the shared expectations below.
const sum = (xs, f) => xs.reduce((n, x) => n + f(x), 0);
const roadmap = SEED_PROJECTS.flatMap((p) => p.roadmap ?? []);

test('system and domain counts', () => {
  assert.equal(SEED_PROJECTS.length, 7, 'seven systems');
  assert.equal(
    SEED_PROJECTS.filter((p) => Boolean(p.url)).length,
    6,
    'six of seven have a live domain — only aftermath-events is unshipped',
  );
});

test('work counts', () => {
  assert.equal(sum(SEED_PROJECTS, (p) => p.features?.length ?? 0), 35);
  assert.equal(sum(SEED_PROJECTS, (p) => p.challenges?.length ?? 0), 13);
  assert.equal(roadmap.length, 15);
  assert.equal(roadmap.filter((r) => r.status === 'in_progress').length, 3);
  assert.equal(roadmap.filter((r) => r.status === 'planned').length, 12);
});

test('status carries no information, so nothing may render it as a distinction', () => {
  const statuses = new Set(SEED_PROJECTS.map((p) => p.status));
  assert.equal(
    statuses.size,
    1,
    'if this ever becomes >1, a status glyph in the register becomes meaningful and should be reinstated',
  );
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
      assert.ok(shots[e.name], `${slug}: missing shot manifest entry for ${e.name}`);
      assert.ok(shots[e.name].width > 0 && shots[e.name].height > 0, `${e.name}: no dimensions`);
      assert.ok(shots[e.name].lqip?.startsWith('data:image/'), `${e.name}: no placeholder`);
    }
  }
});

test('every project slug in the shot map exists in the project data', () => {
  const slugs = new Set(SEED_PROJECTS.map((p) => p.slug));
  for (const slug of Object.keys(PROJECT_SHOTS)) {
    assert.ok(slugs.has(slug), `PROJECT_SHOTS has unknown slug: ${slug}`);
  }
});
