import { useEffect, useRef } from 'react';

export default function ScrollProgress() {
  const line = useRef(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = document.documentElement.scrollHeight - innerHeight;
      const progress = height > 0 ? Math.min(1, Math.max(0, scrollY / height)) : 0;
      line.current.style.transform = 'scaleX('+progress+')';
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(request);
    observer.observe(document.body);
    window.addEventListener('scroll', request, {passive:true});
    window.addEventListener('resize', request);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div aria-hidden="true" ref={line} style={{transition:'transform .12s ease-out'}}
    className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-px w-full origin-left bg-signal"/>;
}
