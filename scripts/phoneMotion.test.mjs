import test from 'node:test';
import assert from 'node:assert/strict';
import {cardPose, settle, snapTarget, wrap} from '../src/components/phoneMotion.js';

test('the sixth app advances straight into the first and wraps behind the fan', () => {
  for (const compact of [true,false]) {
    for (let i=0; i<6; i++) {
      assert.deepEqual(cardPose(i, 6, 6, compact), cardPose(i, 0, 6, compact));
      assert.deepEqual(cardPose(i, -1, 6, compact), cardPose(i, 5, 6, compact));
    }
    assert.equal(cardPose(3, 0, 6, compact).opacity, 0);
    assert.equal(cardPose(0, 5.5, 6, compact).opacity, 1);
    assert.notEqual(cardPose(0, .12, 6, compact).transform, cardPose(0, 0, 6, compact).transform);
  }
});

test('short pulls cancel, quick flicks commit, and a long swipe moves one app', () => {
  assert.equal(snapTarget(0.25,0,0,38),0);
  assert.equal(snapTarget(0.25,0,2,38),1);
  assert.equal(snapTarget(0.02,0,2,3),0);
  assert.equal(snapTarget(5.67,5,0,98),6);
  assert.equal(wrap(snapTarget(-.22,0,-2,-34),6),5);
  assert.equal(snapTarget(3.91,3,9,380),4);
  assert.equal(snapTarget(.1,0,-2,16),0);
});

test('release settles consistently at 60 Hz and 120 Hz', () => {
  function run(hz) {
    let pose = {position:5.55, speed:1.2};
    for (let i=0;i<hz/2;i++) {
      pose = settle(pose.position, pose.speed, 6, 1/hz);
      assert.ok(pose.position<=6);
    }
    assert.ok(Math.abs(6-pose.position)<.001);
    return pose.position;
  }
  assert.ok(Math.abs(run(60)-run(120))<1e-10);
});
