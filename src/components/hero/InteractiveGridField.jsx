/**
 * InteractiveGridField — an animated canvas "constellation" background.
 *
 * Nodes drift continuously, link to nearby neighbours, and react to the cursor:
 * nearby nodes are pushed away, bright links are drawn to the pointer, the whole
 * field parallaxes with cursor position for depth, and clicking sends out a
 * ripple. Two depth layers (near = larger/brighter/more parallax, far = dimmer)
 * give a 3D feel. Pure decoration, truth-safe.
 *
 * Mounted once site-wide as a fixed full-viewport background (`fixed` prop).
 * DPR-aware, particle count scaled to the viewport, paused only when the tab is
 * hidden, fully cleaned up on unmount.
 */

import { useEffect, useRef } from 'react';

const LINK_DIST = 140;       // px: connect particles closer than this
const MOUSE_DIST = 210;      // px: cursor interaction radius
const SPEED = 0.6;           // initial drift speed
const MIN_SPEED = 0.34;      // floor so the field is always visibly drifting
const MAX_SPEED = 1.6;       // ceiling so cursor pushes never run away
const MAX_PARALLAX = 18;     // px: max whole-field shift from cursor
const RIPPLE_RADIUS = 240;   // px: click impulse radius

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
    const par = { x: 0, y: 0 };
    const parTarget = { x: 0, y: 0 };

    const rand = (min, max) => Math.random() * (max - min) + min;

    const buildParticles = () => {
      const target = Math.round((width * height) / 12000);
      const count = Math.max(30, Math.min(target, 120));
      particles = Array.from({ length: count }, () => {
        const depth = rand(0.45, 1); // 1 = near, 0.45 = far
        return {
          x: rand(0, width),
          y: rand(0, height),
          vx: rand(-SPEED, SPEED) * depth || MIN_SPEED,
          vy: rand(-SPEED, SPEED) * depth || MIN_SPEED,
          r: depth * 1.7 + 0.5,
          depth,
          dx: 0,
          dy: 0,
        };
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.dx = p.x + par.x * p.depth;
        p.dy = p.y + par.y * p.depth;
      }

      if (mouse.active) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, MOUSE_DIST);
        g.addColorStop(0, 'rgba(0,212,255,0.13)');
        g.addColorStop(1, 'rgba(0,212,255,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.dx - b.dx;
          const dy = a.dy - b.dy;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.22;
            ctx.strokeStyle = `rgba(59,130,246,${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.dx, a.dy);
            ctx.lineTo(b.dx, b.dy);
            ctx.stroke();
          }
        }

        if (mouse.active) {
          const dx = a.dx - mouse.x;
          const dy = a.dy - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < MOUSE_DIST) {
            const alpha = (1 - dist / MOUSE_DIST) * 0.6;
            ctx.strokeStyle = `rgba(0,212,255,${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.dx, a.dy);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        const near = mouse.active && Math.hypot(p.dx - mouse.x, p.dy - mouse.y) < MOUSE_DIST;
        const baseAlpha = 0.3 + p.depth * 0.5;
        ctx.fillStyle = near ? 'rgba(0,212,255,0.95)' : `rgba(125,185,255,${baseAlpha})`;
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
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < MOUSE_DIST && dist > 0.001) {
            const force = (1 - dist / MOUSE_DIST) * 0.7;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        const lo = MIN_SPEED * (0.6 + p.depth * 0.4);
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
        } else if (sp > MAX_SPEED) {
          const s = MAX_SPEED / sp;
          p.vx *= s; p.vy *= s;
        }

        p.x += p.vx;
        p.y += p.vy;

        const m = 28;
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
    const setMouseFromEvent = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };
    const onMove = (e) => setMouseFromEvent(e);
    const deactivate = () => { mouse.active = false; mouse.x = -9999; mouse.y = -9999; };

    // Click sends a ripple: nearby nodes get an outward impulse.
    const onDown = (e) => {
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      for (const p of particles) {
        const dx = p.x - cx;
        const dy = p.y - cy;
        const dist = Math.hypot(dx, dy);
        if (dist < RIPPLE_RADIUS && dist > 0.001) {
          const impulse = (1 - dist / RIPPLE_RADIUS) * 6;
          p.vx += (dx / dist) * impulse;
          p.vy += (dy / dist) * impulse;
        }
      }
    };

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
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('blur', deactivate);
    document.addEventListener('mouseleave', deactivate);
    document.addEventListener('visibilitychange', onVisibility);
    start();

    return () => {
      stop();
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('blur', deactivate);
      document.removeEventListener('mouseleave', deactivate);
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
