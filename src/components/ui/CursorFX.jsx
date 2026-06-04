import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

// Particle trail
function TrailParticle({ x, y, age }) {
  const opacity = Math.max(0, 1 - age / 12);
  const scale = Math.max(0.1, 1 - age / 14);
  return (
    <div
      className="pointer-events-none fixed top-0 left-0 z-[9998]"
      style={{
        transform: `translate(${x - 2}px, ${y - 2}px)`,
        opacity,
        transition: 'opacity 0.05s',
      }}
    >
      <div
        style={{
          width: 4,
          height: 4,
          borderRadius: '50%',
          background: age < 4
            ? 'rgba(0,212,255,0.9)'
            : age < 8
            ? 'rgba(59,130,246,0.6)'
            : 'rgba(59,130,246,0.2)',
          transform: `scale(${scale})`,
          boxShadow: age < 6
            ? '0 0 6px rgba(0,212,255,0.8)'
            : 'none',
        }}
      />
    </div>
  );
}

export default function CursorFX() {
  const [trail, setTrail] = useState([]);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const counterRef = useRef(0);

  // Smooth ring follows cursor with spring lag
  const springX = useSpring(mouseX, { stiffness: 180, damping: 22, mass: 0.6 });
  const springY = useSpring(mouseY, { stiffness: 180, damping: 22, mass: 0.6 });

  useEffect(() => {
    // Hide default cursor
    document.body.style.cursor = 'none';

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      counterRef.current += 1;
      if (counterRef.current % 2 !== 0) return; // skip every other frame

      setTrail((prev) => [
        { id: Date.now() + Math.random(), x: e.clientX, y: e.clientY, age: 0 },
        ...prev.slice(0, 14),
      ]);
    };

    const onEnterLink = (e) => {
      if (
        e.target.closest('a, button, [role="button"], input, textarea, select, label')
      ) setHovered(true);
    };
    const onLeaveLink = () => setHovered(false);
    const onDown = () => setClicked(true);
    const onUp = () => setClicked(false);

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onEnterLink);
    window.addEventListener('mouseout', onLeaveLink);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      document.body.style.cursor = '';
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onEnterLink);
      window.removeEventListener('mouseout', onLeaveLink);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [mouseX, mouseY]);

  // Age the trail particles
  useEffect(() => {
    const id = setInterval(() => {
      setTrail((prev) =>
        prev
          .map((p) => ({ ...p, age: p.age + 1 }))
          .filter((p) => p.age < 15)
      );
    }, 40);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {/* Trail particles */}
      {trail.map((p) => (
        <TrailParticle key={p.id} x={p.x} y={p.y} age={p.age} />
      ))}

      {/* Dot — sits exactly on cursor */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          animate={{
            scale: clicked ? 0.4 : hovered ? 1.8 : 1,
            background: hovered
              ? 'rgba(0,212,255,1)'
              : 'rgba(255,255,255,0.95)',
          }}
          transition={{ duration: 0.12 }}
          style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            boxShadow: hovered
              ? '0 0 12px rgba(0,212,255,0.9)'
              : '0 0 6px rgba(255,255,255,0.5)',
          }}
        />
      </motion.div>

      {/* Ring — lags behind with spring */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998]"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          animate={{
            scale: clicked ? 0.6 : hovered ? 1.5 : 1,
            borderColor: hovered
              ? 'rgba(0,212,255,0.9)'
              : 'rgba(59,130,246,0.6)',
            boxShadow: hovered
              ? '0 0 16px rgba(0,212,255,0.35)'
              : '0 0 8px rgba(59,130,246,0.2)',
          }}
          transition={{ duration: 0.18 }}
          style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            border: '1.5px solid rgba(59,130,246,0.6)',
          }}
        />
      </motion.div>
    </>
  );
}