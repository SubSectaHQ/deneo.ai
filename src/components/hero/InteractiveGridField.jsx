/**
 * InteractiveGridField — an animated canvas "constellation" background.
 *
 * Nodes drift continuously, link to nearby neighbours, and react to the cursor:
 * nearby nodes are pushed away, bright links are drawn to the pointer, and the
 * whole field parallaxes slightly with cursor position for depth. Two depth
 * layers (near = larger/brighter/more parallax, far = smaller/dimmer) give it a
 * 3D feel. Pure decoration, truth-safe.
 *
 * Mounted once site-wide as a fixed full-viewport background (`fixed` prop).
 * Production-careful: DPR-aware, particle count scaled to the viewport, paused
 * only when the tab is hidden, fully cleaned up on unmount.
 */

import { useEffect, useRef } from 'react';

const LINK_DIST = 138;       // px: connect particles closer than this
const MOUSE_DIST = 200;      // px: cursor interaction radius
const SPEED = 0.42;          // initial drift speed
const MIN_SPEED = 0.16;      // floor so the field never coasts to a stop
const MAX_SPEED = 1.0;       // ceiling so cursor pushes never run away
const MAX_PARALLAX = 16;     // px: max whole-field shift from cursor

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
    const par = { x: 0, y: 0 };       // current eased parallax offset
    const parTarget = { x: 0, y: 0 };

    const rand = (min, max) => Math.random() * (max - min) + min;

    const buildParticles = () => {
      // ~1 particle per 12k px², clamped — keeps big screens from over-drawing.
      const target = Math.round((width * height) / 12000);
      const count = Math.max(30, Math.min(target, 120));
      particles = Array.from({ length: count }, () => {
        const depth = rand(0.45, 1); // 1 = near, 0.45 = far
        return {
          x: rand(0, width),
          y: rand(0, height),
          vx: rand(-SPEED, SPEED) * depth,
          vy: rand(-SPEED, SPEED) * depth,
          r: depth * 1.6 + 0.5,
          depth,
          // draw coords (with parallax), filled each frame
          dx: 0,
          dy: 0,
        };
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Resolve parallax-applied draw coordinates once per frame.
      for (const p of particles) {
        p.dx = p.x + par.x * p.depth;
        p.dy = p.y + par.y * p.depth;
      }

      // Soft cursor glow
      if (mouse.active) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, MOUSE_DIST);
        g.addColorStop(0, 'rgba(0,212,255,0.12)');
        g.addColorStop(1, 'rgba(0,212,255,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      // Particle-to-particle links
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.dx - b.dx;
          const dy = a.dy - b.dy;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.2;
            ctx.strokeStyle = `rgba(59,130,246,${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.dx, a.dy);
            ctx.lineTo(b.dx, b.dy);
            ctx.stroke();
          }
        }

        // Particle-to-cursor links (brighter)
        if (mouse.active) {
          const dx = a.dx - mouse.x;
          const dy = a.dy - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < MOUSE_DIST) {
            const alpha = (1 - dist / MOUSE_DIST) * 0.55;
            ctx.strokeStyle = `rgba(0,212,255,${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.dx, a.dy);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // Particles
      for (const p of particles) {
        const near = mouse.active && Math.hypot(p.dx - mouse.x, p.dy - mouse.y) < MOUSE_DIST;
        const baseAlpha = 0.28 + p.depth * 0.5;
        ctx.fillStyle = near ? 'rgba(0,212,255,0.95)' : `rgba(120,180,255,${baseAlpha})`;
        ctx.beginPath();
        ctx.arc(p.dx, p.dy, p.r, 0, Math.PI * 2);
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
      // Ease the whole-field parallax toward the cursor-derived target.
      if (mouse.active && width > 0 && height > 0) {
        parTarget.x = ((mouse.x - width / 2) / (width / 2)) * MAX_PARALLAX;
        parTarget.y = ((mouse.y - height / 2) / (height / 2)) * MAX_PARALLAX;
      } else {
        parTarget.x = 0;
        parTarget.y = 0;
      }
      par.x += (parTarget.x - par.x) * 0.05;
      par.y += (parTarget.y - par.y) * 0.05;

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
        const lo = MIN_SPEED * p.depth;
        const hi = MAX_SPEED;
        const sp = Math.hypot(p.vx, p.vy);
        if (sp < lo) {
          if (sp < 1e-4) {
            const a = Math.random() * Math.PI * 2;
            p.vx = Math.cos(a) * lo;
            p.vy = Math.sin(a) * lo;
          } else {
            const s = lo / sp;
            p.vx *= s; p.vy *= s;
          }
        } else if (sp > hi) {
          const s = hi / sp;
          p.vx *= s; p.vy *= s;
        }

        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges (with margin for parallax).
        const m = 24;
        if (p.x < -m) p.x = width + m;
        if (p.x > width + m) p.x = -m;
        if (p.y < -m) p.y = height + m;
        if (p.y > height + m) p.y = -m;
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
