import { useBrowser } from '@/lib/useBrowser';
import { createContext, useContext, useEffect, useState } from 'react';
import { Pause, Play, Vibrate } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export const MotionContext = createContext({
  moving: false, tactile: false, toggle: () => {}, toggleTactile: () => {},
});

const preference = typeof window !== "undefined" && window.matchMedia('(prefers-reduced-motion: reduce)');
const supportsTouchFeedback = typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';

function enabled(key) {
  try { return localStorage.getItem(key) !== 'off'; } catch { return true; }
}

function remember(key, value) {
  try { localStorage.setItem(key, value ? 'on' : 'off'); } catch { /* private session */ }
}

// Give each new element one entrance. Without an observer all content remains visible.
function useEntrances(moving) {
  const { pathname, search } = useLocation();
  const filter = pathname === '/systems' ? search : '';
  useEffect(() => {
    if (!moving || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        target.classList.add('arrived');
      }
    }, { threshold: 0.04 });
    const children = document.querySelectorAll(
      '.project-link, .feature-list > div, .story, .invite, .next-case, .phone-show, .section-top, .studio-copy, .portrait, .index-row'
    );
    children.forEach(child => observer.observe(child));
    return () => {
      observer.disconnect();
      children.forEach(child => child.classList.remove("arrived"));
    };
  }, [moving, pathname, filter]);
}

export function useMotionSettings() {
  const browser = useBrowser();
  const [enabledMotion, setMoving] = useState(() => preference && !preference.matches && enabled('deneo-motion'));
  const [tactile, setTactile] = useState(() => supportsTouchFeedback && enabled('deneo-touch'));
  useEffect(() => {
    const update = () => setMoving(!preference.matches && enabled('deneo-motion'));
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);
  const moving = browser && enabledMotion;
  useEntrances(moving);
  return {
    moving, tactile,
    toggle() { remember('deneo-motion', !moving); setMoving(!moving); },
    toggleTactile() { remember('deneo-touch', !tactile); setTactile(!tactile); },
  };
}

export function MotionButton({ compact = false }) {
  const { moving, toggle } = useContext(MotionContext);
  const Icon = moving ? Pause : Play;
  const label = moving ? 'Pause site motion' : 'Play site motion';
  return <button type="button" className="motion-switch" aria-label={label} title={label} onClick={toggle}>
    <Icon size={14} fill="currentColor" aria-hidden="true"/>
    {!compact && (moving ? 'Pause motion' : 'Play motion')}
  </button>;
}

export function FeedbackButton() {
  const { tactile, toggleTactile } = useContext(MotionContext);
  const browser = useBrowser();
  if (!browser || !supportsTouchFeedback) return null;
  return <button type="button" className="motion-switch" aria-pressed={tactile} onClick={toggleTactile}>
    <Vibrate size={16} aria-hidden="true"/>Haptics
  </button>;
}

export function pulse(duration = 9) {
  try { navigator.vibrate?.(duration); } catch { /* feedback is optional */ }
}
