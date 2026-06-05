/**
 * BackToTop — a floating button that fades in after scrolling and smoothly
 * returns the visitor to the top. Sits below the nav (z-40) and command menu.
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 10 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full
                     border border-cyan-400/30 bg-[rgba(9,13,24,0.82)] text-cyan-300 backdrop-blur-md
                     shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-colors duration-200
                     hover:border-cyan-400/60 hover:text-cyan-200 hover:shadow-[0_0_22px_rgba(0,212,255,0.28)]"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
