/**
 * SpotlightCard — a hover surface with a cursor-following radial spotlight and a
 * subtle 3D tilt. Reusable wrapper: pass the surface classes via `className` and
 * your card markup as children.
 *
 * - Spotlight + tilt are driven by direct style writes (CSS vars + transform) so
 *   there's no per-frame React render.
 * - The glow overlay is pointer-events-none, so links/buttons underneath still work.
 * - prefers-reduced-motion → spotlight stays, tilt is disabled.
 */

import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function SpotlightCard({
  children,
  className = '',
  index = 0,
  tiltMax = 6,
  spotlight = 'rgba(0,212,255,0.18)',
}) {
  const reduce = useReducedMotion();
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = e.clientX - r.left;
    const py = e.clientY - r.top;
    el.style.setProperty('--mx', `${px}px`);
    el.style.setProperty('--my', `${py}px`);
    el.style.setProperty('--spot', '1');
    if (!reduce) {
      const rx = (0.5 - py / r.height) * (tiltMax * 2);
      const ry = (px / r.width - 0.5) * (tiltMax * 2);
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    }
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--spot', '0');
    el.style.transform = '';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ delay: index * 0.12, duration: 0.6 }}
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={`relative transition-all duration-200 ease-out will-change-transform group-card hover:border-cyan-400/40 hover:shadow-[0_0_32px_rgba(0,212,255,0.12)] ${className}`}
      >
        {/* Cursor spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: 'var(--spot, 0)',
            background: `radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), ${spotlight}, transparent 60%)`,
          }}
        />
        {children}
      </div>
    </motion.div>
  );
}