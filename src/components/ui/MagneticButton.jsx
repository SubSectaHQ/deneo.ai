/**
 * MagneticButton — wraps a button/link so it drifts toward the cursor while
 * hovered, easing back on leave. Driven by direct transform writes (no per-frame
 * React render). Pass `w-full sm:w-auto` via className to keep it full-width on
 * mobile and content-width on larger screens.
 */

import { useRef } from 'react';

export default function MagneticButton({ children, strength = 0.3, className = '' }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const mx = e.clientX - (r.left + r.width / 2);
    const my = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${(mx * strength).toFixed(2)}px, ${(my * strength).toFixed(2)}px)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  return (
    <span
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`inline-flex transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </span>
  );
}
