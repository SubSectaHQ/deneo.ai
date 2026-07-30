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
 * @param {string} name   Key into shots.json (the filename stem).
 * @param {string} alt    Required. These carry real information about the work.
 * @param {boolean} eager Set for the one screenshot above the fold.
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
      fetchPriority={eager ? 'high' : 'auto'}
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
