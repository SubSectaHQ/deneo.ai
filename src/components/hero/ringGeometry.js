// One circuit of the three lobes. Each section makes half a turn in this
// time, returning the projected ellipse to exactly the same position.
export const PERIOD = 14000;
export const WIDTH = 680;
export const HEIGHT = 634;

const turn = 2 * Math.PI;
const ribs = Array.from({ length: 164 }, (_, i) => {
  const t = turn * i / 164;
  return { t, cos: Math.cos(t), depth: Math.sin(t) };
}).sort((a, b) => a.depth - b.depth);

// Project the two local axes of a tilted cross-section. The eigenvalues of
// A Aᵀ give the squared screen radii, so we can draw one smooth ellipse
// with uniform stroke width instead of rebuilding a polygon for each rib.
export function drawSculpture(ctx, elapsed) {
  const phase = turn * ((elapsed % PERIOD) / PERIOD);
  ctx.lineWidth = 2.35;
  for (const { t, cos, depth } of ribs) {
    const wave = 3 * t - phase;
    const twist = 1.5 * t + 0.35 - phase / 2 + 0.09 * Math.sin(phase) * Math.cos(2 * t);
    const s = Math.sin(twist);
    const c = Math.cos(twist);
    const lift = 48 * Math.sin(wave + 0.2);
    const x = 193 * cos;
    const y = 193 * depth * 0.71 + lift * 0.704;
    const cx = 334 + 0.91 * x + 0.415 * y;
    const cy = 316 - 0.415 * x + 0.91 * y;

    const ax = 116 * c * cos;
    const ay = 116 * (c * depth * 0.71 + s * 0.704);
    const bx = -48 * s * cos;
    const by = 48 * (-s * depth * 0.71 + c * 0.704);
    const xx = ax * ax + bx * bx;
    const yy = ay * ay + by * by;
    const xy = ax * ay + bx * by;
    const major = Math.sqrt((xx + yy + Math.hypot(xx - yy, 2 * xy)) / 2);
    const minor = Math.abs(ax * by - ay * bx) / major;
    const angle = Math.atan2(2 * xy, xx - yy) / 2 - Math.atan2(0.415, 0.91);

    const w = Math.hypot(0.91 * ax + 0.415 * ay, 0.91 * bx + 0.415 * by);
    const h = Math.hypot(0.91 * ay - 0.415 * ax, 0.91 * by - 0.415 * bx);
    const copper = ctx.createLinearGradient(cx - w, cy - h, cx + 0.52 * w, cy + h);
    const sheen = 0.22 + 0.12 * Math.sin(phase + t * 2);
    copper.addColorStop(0, '#ff7226');
    copper.addColorStop(sheen, '#ffe0b1');
    copper.addColorStop(sheen + 0.14, '#ff8a3b');
    copper.addColorStop(0.58, '#ff5011');
    copper.addColorStop(0.86, '#fe3606');
    copper.addColorStop(1, '#761405');
    ctx.fillStyle = depth > 0 ? '#1d0904' : '#130b08';
    ctx.beginPath();
    ctx.ellipse(cx, cy, major, minor, angle, 0, turn);
    ctx.fill();
    ctx.strokeStyle = copper;
    // A soft highlight travels across the ridges independently of the twist.
    const shimmer = Math.pow((1 + Math.cos(t * 2 + phase)) / 2, 5);
    ctx.globalAlpha = Math.min(1, 0.86 + 0.19 * depth + 0.19 * shimmer);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}
