import { memo } from 'react';

// Project elliptical cross-sections of a twisted ring from back to front.
// A static SVG keeps the first frame sharp at any scale and needs no animation loop.
function Sculpture() {
  const lines = [];
  const turn = 2 * Math.PI;
  for (let i = 0; i < 164; i++) {
    const t = i * turn / 164;
    const twist = t * 1.5 + 0.35;
    const depth = Math.sin(t);
    const points = [];
    for (let j = 0; j < 80; j++) {
      const u = j * turn / 80;
      const a = Math.sin(u) * 116;
      const b = Math.cos(u) * 48;
      const radius = 193 + a * Math.cos(twist) - b * Math.sin(twist);
      const height = a * Math.sin(twist) + b * Math.cos(twist) + 48 * Math.sin(3*t + 0.2);
      const x = radius * Math.cos(t);
      const y = radius * depth * 0.71 + height * 0.704;
      points.push((320 + 0.91*x + 0.415*y).toFixed(1) + ',' + (272 - 0.415*x + 0.91*y).toFixed(1));
    }
    lines.push({depth, d: 'M' + points.join('L') + 'Z'});
  }
  lines.sort((a,b) => a.depth - b.depth);
  return <svg className="sculpture" viewBox="-14 -44 680 634" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="copper" x2="0.76" y2="1">
        <stop stopColor="#ffba82" />
        <stop offset=".36" stopColor="#ff6023" />
        <stop offset=".74" stopColor="#ff4305" />
        <stop offset="1" stopColor="#a32404" />
      </linearGradient>
    </defs>
    {lines.map(({d, depth},i) => <path key={i} d={d} fill="#0a0a09" stroke="url(#copper)" strokeWidth="1.95" strokeOpacity={0.76+0.24*depth}/>)}
  </svg>;
}

export default memo(Sculpture);
