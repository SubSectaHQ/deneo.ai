import { useEffect } from 'react';

// Immediately signals complete — no fake loading theatre
export default function BootSequence({ onComplete }) {
  useEffect(() => {
    const t = setTimeout(() => onComplete?.(), 80);
    return () => clearTimeout(t);
  }, []);

  return null;
}