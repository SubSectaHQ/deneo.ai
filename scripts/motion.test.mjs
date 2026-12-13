import test from 'node:test';
import assert from 'node:assert/strict';
import { drawSculpture, WIDTH, HEIGHT, PERIOD } from '../src/components/hero/ringGeometry.js';

function frame(time) {
  const ribs = [];
  drawSculpture({
    beginPath() {}, fill() {}, stroke() {},
    createLinearGradient: () => ({ addColorStop() {} }),
    ellipse(...args) { ribs.push(args); },
  }, time);
  return ribs;
}

test('copper sculpture flows through a closed loop', () => {
  const start = frame(0);
  assert.ok(start.length > 0);
  assert.notDeepEqual(start, frame(PERIOD / 4));
  assert.deepEqual(start, frame(PERIOD));
  assert.deepEqual(frame(350), frame(PERIOD + 350));
});

test('each projected rib stays inside the canvas over one cycle', () => {
  for (let time = 0; time < PERIOD; time += 100) {
    for (const [x, y, a, b, angle] of frame(time)) {
      const c = Math.cos(angle);
      const s = Math.sin(angle);
      const dx = Math.hypot(a * c, b * s);
      const dy = Math.hypot(a * s, b * c);
      assert.ok(a >= b && b >= 0);
      assert.ok(x - dx > 1 && x + dx < WIDTH - 1);
      assert.ok(y - dy > 1 && y + dy < HEIGHT - 1);
    }
  }
});
