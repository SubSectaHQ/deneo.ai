/// <reference types="vite/client" />
import { useState } from 'react';
import SHOTS from '@/lib/shots.json';

/**
 * A product screenshot.
 *
 * These were previously ~680KB PNGs hotlinked from a third-party CDN with no
 * dimensions and no lazy loading, so a card showed a black rectangle until
 * megabytes had arrived. Now they are local WebP with intrinsic dimensions and
 * an inline blurred placeholder, so the slot is the right shape immediately and
 * fills in progressively.
 *
 * @param {{ name: string, alt: string, eager?: boolean, objectPosition?: string, className?: string }} props
 */
export default function Shot({ name, alt, className = '', objectPosition = 'top', eager = false }) {
  const shot = SHOTS[name];
  const [loaded, setLoaded] = useState(false);

  if (!shot) {
    if (import.meta.env.DEV) console.warn(`<Shot> unknown name: ${name}`);
    return null;
  }

  return (
    <img
      src={shot.src}
      alt={alt}
      width={shot.width}
      height={shot.height}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      onLoad={() => setLoaded(true)}
      className={`${className} ${loaded ? '' : 'blur-[6px]'} transition-[filter] duration-500 motion-reduce:transition-none`}
      style={{
        objectPosition,
        // The LQIP sits behind the real file, so the slot is never empty.
        backgroundImage: loaded ? undefined : `url(${shot.lqip})`,
        backgroundSize: 'cover',
        backgroundPosition: objectPosition,
      }}
    />
  );
}

/** Every screenshot key, for callers that render a set. */
export const shotKeys = Object.keys(SHOTS);
export { SHOTS };
