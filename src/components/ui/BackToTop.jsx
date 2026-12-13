import { MotionContext } from '../layout/Motion';
import { useContext, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/**
 * Return to the top of a long document.
 *
 * Was a 44px cyan circle with a backdrop blur and two stacked shadows, one of
 * them a cyan glow. It is now a square with a hairline, like everything else.
 *
 * Behaviour changes worth noting:
 * - The scroll listener called setState on every scroll event. It now writes only
 *   when the threshold is actually crossed, so scrolling a 4,700px page no longer
 *   schedules a render per frame.
 * - The smooth scroll is skipped under prefers-reduced-motion, where a 4,000px
 *   animated jump is precisely the thing being opted out of.
 * - Focus moves to the top of the document afterwards. Previously it was left on
 *   a button that unmounts the moment the scroll completes, stranding keyboard
 *   focus on a detached element.
 */
export default function BackToTop() {
  const { moving } = useContext(MotionContext);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 700;
      setShow((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toTop = () => {
    const reduce = !moving || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    document.getElementById('main-content')?.focus({ preventScroll: true });
  };

  if (!show) return null;

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 flex h-10 w-10 items-center justify-center border border-rule-strong bg-ground text-ink-3 transition-colors duration-150 ease-register hover:border-signal hover:text-signal focus-visible:border-signal focus-visible:text-signal"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
