export const wrap = (value, count) => ((value % count) + count) % count;

// Keep an unbounded position through the loop. Only the projection wraps.
export function cardPose(index, position, count, compact) {
  const half = count / 2;
  const delta = wrap(index - position + half, count) - half;
  const depth = Math.abs(delta);
  // Monotonic path: keep the front phones a full width apart when the
  // stacking order swaps. The outer phones travel more slowly into the fan.
  const x = delta * (compact ? 20 : 24) +
    47 * Math.sin(Math.max(-1, Math.min(1, delta / .64)) * Math.PI / 2);
  const recess = Math.hypot(depth, .2) - .2;
  const fade = Math.max(0, Math.min(1, (half - depth) / .85));
  return {
    transform: 'translate3d(' + x + '%, ' + recess*(compact ? 2 : 3) + '%, 0) rotate(' +
      delta*(compact ? 7 : 8) + 'deg) scale(' + (1-recess*.105) + ')',
    opacity: count < 3 ? 1 : fade*fade*(3-2*fade),
    shade: Math.min(.52, recess*.46),
    layer: count - Math.floor(depth + .5),
  };
}

// Use the tail of the gesture, including the release point. Ignore stale
// speed if the user pauses, and forget old samples on a direction change.
export function recordPoint(points, x, time) {
  const last = points.at(-1);
  const prior = points.at(-2);
  if (last && time < last.time) return;
  // Touch devices often repeat the final coordinate on pointerup one
  // frame after the last move. That delivery delay is not a deliberate hold.
  if (last && last.x === x && time - last.time <= 36) return;
  if (prior && (last.x - x) * (prior.x - last.x) < 0) {
    points.splice(0, points.length - 1);
  }
  if (last?.time === time) last.x = x;
  else points.push({x, time});
  while (points.length > 2 && time - points[1].time >= 85) points.shift();
}

export function releaseSpeed(points, stride) {
  const end = points.at(-1);
  let start = points[0];
  const before = points.at(-2);
  if (!before || end.time - before.time > 90) return 0;
  if (end.time - start.time > 115 && points.length > 2) start = points[1];
  const dt = Math.max(16, end.time - start.time);
  if (Math.abs(start.x - end.x) < 5) return 0;
  return (start.x - end.x) * 1000 / (stride * dt);
}

// Project in phone widths. Short flicks allow fine selection. A sustained
// fast throw can spin past the end of the deck and around again.
export function release(position, velocity, travel, moving = true) {
  const limit = Math.min(10, 1.6 + Math.abs(travel) * 7);
  const speed = Math.max(-limit, Math.min(limit, velocity));
  const magnitude = Math.abs(speed);
  const reach = moving ? .16 + .061 * magnitude : .14;
  const target = Math.round(position + speed * reach) || 0;
  const distance = target - position;
  const coast = moving && magnitude > 1.8 && distance * Math.sign(speed) > .55;
  return {
    target,
    // Cubic ease-out starts at exactly the release speed (3 * distance / duration).
    duration: coast ? 3 * distance / speed : 0,
  };
}

export function coastPosition(start, target, elapsed, duration) {
  const t = Math.min(1, Math.max(0, elapsed / duration));
  return target + (start - target) * (1 - t) ** 3;
}

// Analytic critically damped spring. Position and speed are in cards and
// cards per second, independent of the display refresh rate.
export function settle(position, speed, goal, dt) {
  const rate = 19;
  const offset = position - goal;
  const v = speed + rate * offset;
  const decay = Math.exp(-rate * dt);
  return {
    position: goal + (offset + v * dt) * decay,
    speed: (speed - rate * v * dt) * decay,
  };
}
