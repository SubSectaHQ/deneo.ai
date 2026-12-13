import { MoveHorizontal } from 'lucide-react';
import { memo, useContext, useLayoutEffect, useRef } from 'react';
import { MotionButton, MotionContext } from '@/components/layout/Motion';
import { drawSculpture, WIDTH, HEIGHT, PERIOD } from './ringGeometry.js';

function Sculpture() {
  const canvas = useRef(null);
  const time = useRef(0);
  const { moving } = useContext(MotionContext);

  useLayoutEffect(() => {
    const node = canvas.current;
    const ctx = node.getContext('2d');
    if (!ctx) return;
    let frame = 0;
    let previous = 0;
    let visible = true;
    let targetX = 0, targetY = 0, x = 0, y = 0;
    let scroll = 0, offset = 0;
    let drag = null, speed = 0;
    const wrap = n => (n % PERIOD + PERIOD) % PERIOD;
    const grab = e => {
      if (!e.isPrimary || e.button !== 0) return;
      node.setPointerCapture(e.pointerId);
      drag = { x: e.clientX, now: e.timeStamp };
      speed = 0;
    };
    const scrub = e => {
      if (!drag || !node.hasPointerCapture(e.pointerId) || !node.clientWidth) return;
      const delta = (e.clientX-drag.x) * PERIOD / node.clientWidth;
      time.current = wrap(time.current + delta);
      speed = Math.max(-28,Math.min(28,delta / Math.max(8,e.timeStamp-drag.now)));
      drag = { x:e.clientX, now:e.timeStamp };
      if (!moving) paint();
    };
    const drop = e => {
      if (!drag) return;
      if (e.timeStamp - drag.now > 90 || e.type === 'pointercancel') speed = 0;
      drag = null;
    };
    const hero = node.closest('.hero-section');

    const paint = () => {
      ctx.setTransform(node.width / WIDTH, 0, 0, node.height / HEIGHT, 0, 0);
      ctx.clearRect(0, 0, WIDTH, HEIGHT);
      ctx.translate(WIDTH/2 + x * 10, HEIGHT/2 + y * 9);
      ctx.rotate(x * 0.085 + offset * 0.15);
      ctx.scale(1 - offset * 0.08, 1 - offset * 0.08 - y * 0.025);
      ctx.translate(-WIDTH/2, -HEIGHT/2);
      drawSculpture(ctx, time.current + offset * 1300 + x * 390 - y * 180);
    };
    const resize = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      node.width = Math.round(node.clientWidth * ratio);
      node.height = Math.round(node.clientHeight * ratio);
      paint();
    };
    const tick = now => {
      const dt = previous ? Math.min(now - previous, 64) : 0;
      // Cap rendering on 120 Hz displays while keeping time independent of refresh rate.
      if (!previous || dt >= 15) {
        const ease = 1 - Math.exp(-dt / 160);
        x += (targetX - x) * ease;
        y += (targetY - y) * ease;
        offset += (scroll - offset) * ease;
        if (!drag) {
          speed *= Math.exp(-dt / 285);
          time.current = wrap(time.current + dt * (1+speed));
        }
        paint();
        previous = now;
      }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      previous = 0;
      if (moving && visible && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const point = e => {
      if (e.pointerType !== 'mouse') return;
      const rect = hero.getBoundingClientRect();
      targetX = 2 * (e.clientX - rect.left) / rect.width - 1;
      targetY = 2 * (e.clientY - rect.top) / rect.height - 1;
    };
    const reset = () => { targetX = targetY = 0; };
    const onScroll = () => { scroll = Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight)); };
    const size = new ResizeObserver(resize);
    node.addEventListener('pointerdown',grab);
    node.addEventListener('pointermove',scrub);
    node.addEventListener('lostpointercapture',drop);
    node.addEventListener('pointercancel',drop);
    size.observe(node);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, {rootMargin:'-80px 0px 0px'});
    observer.observe(node);
    resize();
    if (moving) {
      onScroll();
      sync();
      hero.addEventListener('pointermove', point);
      hero.addEventListener('pointerleave', reset);
      window.addEventListener('scroll', onScroll, { passive: true });
      document.addEventListener('visibilitychange', sync);
    }
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      node.removeEventListener('pointerdown',grab);
      node.removeEventListener('pointermove',scrub);
      node.removeEventListener('lostpointercapture',drop);
      node.removeEventListener('pointercancel',drop);
      size.disconnect();
      hero.removeEventListener('pointermove', point);
      hero.removeEventListener('pointerleave', reset);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [moving]);

  return <div className="sculpture">
    <canvas ref={canvas} width={WIDTH} height={HEIGHT} aria-hidden="true" />
    <div aria-hidden="true" className="spin-hint"><MoveHorizontal size={16}/> Drag to spin</div>
    <MotionButton compact />
  </div>;
}

export default memo(Sculpture);
