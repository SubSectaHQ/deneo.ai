/**
 * InteractiveGridField — an animated canvas "constellation" that drifts on its
 * own and reacts to the cursor (nearby nodes are pushed away, with brighter links
 * drawn to the pointer). Pure decoration, truth-safe.
 *
 * Mounted once site-wide as a fixed full-viewport background (`fixed` prop), it
 * shows on every page. Production-careful: DPR-aware, particle count scaled to the
 * viewport, paused only when the browser tab is hidden, and fully cleaned up on
 * unmount.
 */

import { useEffect, useRef } from 'react';

const LINK_DIST = 132;       // px: connect particles closer than this
const MOUSE_DIST = 190;      // px: connect particles to the cursor within this
const SPEED = 0.5;           // initial drift speed
const MIN_SPEED = 0.22;      // floor so the field never coasts to a stop
const MAX_SPEED = 1.15;      // ceiling so cursor pushes never run away

export default function InteractiveGridField({ className = '', fixed = false }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let raf = null;
    let running = false;
    const mouse = { x: -9999, y: -9999, active: false };

    const rand = (min, max) => Math.random() * (max - min) + min;

    const buildParticles = () => {
      // ~1 particle per 13k px², clamped — keeps big screens from over-drawing.
      const target = Math.round((width * height) / 13000);
      const count = Math.max(28, Math.min(target, 110));
      particles = Array.from({ length: count }, () => ({
        x: rand(0, width),
        y: rand(0, height),
        vx: rand(-SPEED, SPEED),
        vy: rand(-SPEED, SPEED),
        r: rand(0.8, 2.0),
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Soft cursor glow
      if (mouse.active) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, MOUSE_DIST);
        g.addColorStop(0, 'rgba(0,212,255,0.10)');
        g.addColorStop(1, 'rgba(0,212,255,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      // Particle-to-particle links
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.18;
            ctx.strokeStyle = `rgba(59,130,246,${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Particle-to-cursor links (brighter)
        if (mouse.active) {
          const dx = a.x - mouse.x;
          const dy = a.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < MOUSE_DIST) {
            const alpha = (1 - dist / MOUSE_DIST) * 0.5;
            ctx.strokeStyle = `rgba(0,212,255,${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // Particles
      for (const p of particles) {
        const near = mouse.active && Math.hypot(p.x - mouse.x, p.y - mouse.y) < MOUSE_DIST;
        ctx.fillStyle = near ? 'rgba(0,212,255,0.9)' : 'rgba(96,165,250,0.55)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    };

    const step = () => {
      for (const p of particles) {
        // Cursor pushes nearby particles away — the field "parts" around the pointer.
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < MOUSE_DIST && dist > 0.001) {
            const force = (1 - dist / MOUSE_DIST) * 0.6;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        // Keep a lively, bounded speed: never fully stops, never runs away.
        const sp = Math.hypot(p.vx, p.vy);
        if (sp < MIN_SPEED) {
          if (sp < 1e-4) {
            const a = Math.random() * Math.PI * 2;
            p.vx = Math.cos(a) * MIN_SPEED;
            p.vy = Math.sin(a) * MIN_SPEED;
          } else {
            const s = MIN_SPEED / sp;
            p.vx *= s; p.vy *= s;
          }
        } else if (sp > MAX_SPEED) {
          const s = MAX_SPEED / sp;
          p.vx *= s; p.vy *= s;
        }

        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges.
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;
      }
      draw();
      raf = requestAnimationFrame(step);
    };

    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(step);
    };
    const stop = () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = null;
    };

    // ---- Input + lifecycle ------------------------------------------------
    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mouse.active = x >= 0 && y >= 0 && x <= width && y <= height;
      mouse.x = x;
      mouse.y = y;
    };
    const onLeave = () => { mouse.active = false; mouse.x = -9999; mouse.y = -9999; };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    let ro;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resize);
      ro.observe(wrap);
    } else {
      window.addEventListener('resize', resize);
    }

    resize();
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseout', onLeave);
    document.addEventListener('visibilitychange', onVisibility);
    start();

    return () => {
      stop();
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseout', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`pointer-events-none ${fixed ? 'fixed' : 'absolute'} inset-0 ${className}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
