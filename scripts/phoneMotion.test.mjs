import test from 'node:test';
import assert from 'node:assert/strict';
import {cardPose, coastPosition, recordPoint, release, releaseSpeed, settle} from '../src/components/phoneMotion.js';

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

test('phones never reverse direction or overlap at the front change', () => {
  for (const compact of [true, false]) {
    const x = delta => parseFloat(cardPose(0, -delta, 6, compact).transform.split('(')[1]);
    for (let i=-298;i<299;i++) assert.ok(x(i/100) < x((i+1)/100));
    assert.ok(x(.5)-x(-.5)>107);
  }
});

test('slow pulls settle nearby, fast throws travel farther in either direction', () => {
  assert.equal(release(.22,0,.22).target,0);
  assert.equal(release(.22,2,.22).target,1);
  assert.equal(release(2.65,0,2.65).target,3);
  assert.equal(release(5.7,0,.7).target,6);
  assert.equal(release(.14,-2,.14).target,0);
  assert.equal(release(.12,18,.12).target,1);
  const targets = [0, 3, 5, 7, 10].map(v => release(1.4,v,1.4).target);
  assert.ok(targets.at(-1)>6);
  for (let i=1;i<targets.length;i++) assert.ok(targets[i]>targets[i-1]);
  assert.equal(release(-1.4,-10,-1.4).target,-targets.at(-1));
  assert.equal(release(1.4,20,1.4,false).duration,0);
});

test('speed follows the end of the gesture and falls to zero when held', () => {
  const points = [];
  for (const [x,t] of [[300,0],[260,20],[220,40],[180,60],[140,80],[100,100]]) {
    recordPoint(points,x,t);
  }
  assert.equal(releaseSpeed(points,200),10);
  recordPoint(points,140,120);
  recordPoint(points,180,140);
  assert.equal(releaseSpeed(points,200),-10);
  recordPoint(points,180,162);
  assert.equal(releaseSpeed(points,200),-10);
  recordPoint(points,180,360);
  assert.equal(releaseSpeed(points,200),0);
});

test('a throw decelerates continuously across wraps on 60 and 120 Hz screens', () => {
  const start=5.7;
  const {target,duration}=release(start,8,1.45);
  assert.ok(duration>1 && duration<2.6);
  const at = t => coastPosition(start,target,t,duration);
  assert.ok(Math.abs((at(.000001)-start)/.000001-8)<.001);
  for (const hz of [60,120]) {
    let last=8;
    for (let i=1; i<=Math.ceil(duration*hz); i++) {
      const speed = hz*(at(i/hz)-at((i-1)/hz));
      assert.ok(speed>=0 && speed<last);
      last=speed;
    }
    assert.ok(last<.01);
    assert.equal(at(duration+.1),target);
  }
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
