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
  assert.equal(SEED_PROJECTS.length, 11, '11 systems in the register');
  assert.equal(
    SEED_PROJECTS.filter((p) => Boolean(p.url)).length,
    8,
    '8 of 11 have a live domain; unshipped: aftermath-events, chookshed-studios, boblet',
  );
});

test('work counts', () => {
  assert.equal(sum(SEED_PROJECTS, (p) => p.features?.length ?? 0), 67);
  assert.equal(sum(SEED_PROJECTS, (p) => p.challenges?.length ?? 0), 23);
  assert.equal(roadmap.length, 26);
  assert.equal(roadmap.filter((r) => r.status === 'in_progress').length, 4);
  assert.equal(roadmap.filter((r) => r.status === 'planned').length, 22);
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
      const shot = shots[e.name];
      assert.ok(shot, `${slug}: missing shot manifest entry for ${e.name}`);
      // `src` is the field <Shot> actually renders. It was once omitted for 38 of
      // 39 entries: the files were on disk, they served 200 when requested, the
      // build passed and this test passed — and every screenshot on the site
      // rendered as <img src={undefined}>. Nothing else catches that.
      assert.equal(shot.src, `/shots/${e.name}.webp`, `${e.name}: wrong or missing src`);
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
