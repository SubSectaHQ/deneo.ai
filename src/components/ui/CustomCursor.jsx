import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isPointer, setIsPointer] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isCoarse, setIsCoarse] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches
  );
  const reduce = useReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(pointer: coarse)');
    const onChange = (e) => setIsCoarse(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reduce || isCoarse) return;

    let ringX = 0, ringY = 0;
    let curX = 0, curY = 0;
    let raf;

    const onMove = (e) => {
      curX = e.clientX;
      curY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${curX}px, ${curY}px)`;
      }

      const el = document.elementFromPoint(curX, curY);
      const clickable = el?.closest('a, button, [role="button"], input, textarea, select, label, [tabindex]');
      setIsPointer(!!clickable);
    };

    const lerp = () => {
      ringX += (curX - ringX) * 0.12;
      ringY += (curY - ringY) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px)`;
      }
      raf = requestAnimationFrame(lerp);
    };

    const onLeave = () => setIsHidden(true);
    const onEnter = () => setIsHidden(false);

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    raf = requestAnimationFrame(lerp);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      cancelAnimationFrame(raf);
    };
  }, [reduce, isCoarse]);

  if (reduce || isCoarse) return null;

  return (
    <>
      <style>{`* { cursor: none !important; }`}</style>

      {/* Inner dot — snaps instantly */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none will-change-transform"
        style={{
          marginLeft: '-3px',
          marginTop: '-3px',
          opacity: isHidden ? 0 : 1,
          transition: 'opacity 0.2s',
        }}
      >
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: isPointer ? '#00D4FF' : '#ffffff',
            transition: 'background 0.2s, transform 0.2s',
            transform: isPointer ? 'scale(1.5)' : 'scale(1)',
          }}
        />
      </div>

      {/* Outer ring — lags behind (lerp) */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9998] pointer-events-none will-change-transform"
        style={{
          marginLeft: isPointer ? '-20px' : '-16px',
          marginTop: isPointer ? '-20px' : '-16px',
          opacity: isHidden ? 0 : 1,
          transition: 'opacity 0.2s, margin 0.2s',
        }}
      >
        <div
          style={{
            width: isPointer ? 40 : 32,
            height: isPointer ? 40 : 32,
            borderRadius: '50%',
            border: `1px solid ${isPointer ? 'rgba(0,212,255,0.6)' : 'rgba(255,255,255,0.2)'}`,
            transition: 'width 0.25s ease, height 0.25s ease, border-color 0.25s ease',
          }}
        />
      </div>
    </>
  );
}