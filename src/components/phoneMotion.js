export const wrap = (value, count) => ((value % count) + count) % count;

// Keep an unbounded position through the loop. Only the projection wraps.
export function cardPose(index, position, count, compact) {
  const half = count / 2;
  const delta = wrap(index - position + half, count) - half;
  const depth = Math.abs(delta);
  const gap = compact ? 35 : 48;
  // Separate the two leading phones as they exchange depth, then fan them
  // back together. Neither phone cuts through the other at the midpoint.
  const t = Math.max(0, 1 - Math.abs(2 * depth - 1));
  const arc = depth < 0.5 ? t + t*t - t*t*t : t*t*(3-2*t);
  const x = delta * gap + Math.sign(delta) * (56 - gap/2) * arc;
  const fade = Math.max(0, Math.min(1, (half - depth) / 0.78));
  return {
    transform: 'translate3d(' + x + '%, ' + depth*(compact ? 2 : 3) + '%, 0) rotate(' +
      delta*(compact ? 7 : 8) + 'deg) scale(' + (1-depth*0.09) + ')',
    opacity: count < 3 ? 1 : fade,
    shade: Math.min(.52, depth*.38),
    layer: count - Math.floor(depth + .5),
  };
}

// Each deliberate swipe advances one phone. Flicks may be short, but a
// nearly stationary finger should still be able to pull back and cancel.
export function snapTarget(position, origin, velocity, displacement) {
  const prediction = position + Math.max(-.32, Math.min(.32, velocity * .13));
  const flick = Math.abs(displacement) > 14 && Math.abs(velocity) >= 1.3;
  const nearest = Math.round(origin);
  const direction = Math.sign(velocity);
  if (flick && Math.sign(displacement) === direction) return nearest + direction;
  return Math.max(nearest - 1, Math.min(nearest + 1, Math.round(prediction))) || 0;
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
